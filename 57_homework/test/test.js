import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createAppServer } from '../src/server.js';

const server = createAppServer();
let baseUrl;

before(async () => {
    await new Promise((resolve) => {
        server.listen(0, '127.0.0.1', resolve);
    });

    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
    await new Promise((resolve, reject) => {
        server.close((error) => {
            if (error) reject(error);
            else resolve();
        });
    });
});

test('GET / повинен повертати головну сторінку', async () => {
    const response = await fetch(`${baseUrl}/`);

    assert.equal(response.status, 200);

    const html = await response.text();

    assert.match(html, /Home/);
    assert.match(html, /Welcome to the Home Page/);
});

test('GET /about повинен повертати сторінку About', async () => {
    const response = await fetch(`${baseUrl}/about`);

    assert.equal(response.status, 200);

    const html = await response.text();

    assert.match(html, /About/);
    assert.match(html, /Learn more about us/);
});

test('GET /contact повинен повертати сторінку Contact', async () => {
    const response = await fetch(`${baseUrl}/contact`);

    assert.equal(response.status, 200);

    const html = await response.text();

    assert.match(html, /Contact/);
    assert.match(html, /Get in touch/);
});

test('Невідомий маршрут повинен повертати 404', async () => {
    const response = await fetch(`${baseUrl}/unknown`);

    assert.equal(response.status, 404);

    const html = await response.text();

    assert.match(html, /Page Not Found/);
});

test('POST /submit повинен приймати коректну форму', async () => {
    const response = await fetch(`${baseUrl}/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            name: 'John',
            email: 'john@example.com'
        })
    });

    assert.equal(response.status, 200);

    const html = await response.text();

    assert.match(html, /Form Submitted/);
    assert.match(html, /Name: John/);
    assert.match(html, /Email: john@example.com/);
});

test('POST /submit повинен відхиляти порожні поля', async () => {
    const response = await fetch(`${baseUrl}/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'name=&email='
    });

    assert.equal(response.status, 400);

    const html = await response.text();

    assert.match(html, /Invalid form data/);
});

test('POST /submit повинен відхиляти неправильний Content-Type', async () => {
    const response = await fetch(`${baseUrl}/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: 'John',
            email: 'john@example.com'
        })
    });

    assert.equal(response.status, 400);
});

test('POST /submit повинен екранувати HTML-код', async () => {
    const response = await fetch(`${baseUrl}/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            name: '<script>alert(1)</script>',
            email: 'john@example.com'
        })
    });

    assert.equal(response.status, 200);

    const html = await response.text();

    assert.doesNotMatch(html, /<script>/);
    assert.match(html, /&lt;script&gt;/);
});

test('POST /submit повинен відхиляти тіло більше 1 MB', async () => {
    const largeBody = 'a'.repeat(1024 * 1024 + 1);

    const response = await fetch(`${baseUrl}/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: largeBody
    });

    assert.equal(response.status, 413);

    const html = await response.text();

    assert.match(html, /Payload Too Large/);
});

test('HTTP-відповіді повинні містити необхідні заголовки', async () => {
    const response = await fetch(`${baseUrl}/`);

    assert.match(
        response.headers.get('content-type'),
        /text\/html; charset=utf-8/
    );

    assert.equal(
        response.headers.get('x-content-type-options'),
        'nosniff'
    );

    assert.ok(Number(response.headers.get('content-length')) > 0);
});