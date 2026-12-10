import { parse } from 'node:querystring';
import {
    createPage,
    escapeHtml,
    sendHtml
} from './utils.js';

const MAX_BODY_SIZE = 1024 * 1024; // 1 MB

export function handleHome(req, res) {
    sendHtml(res, 200, createPage('Home', 'Welcome to the Home Page'));
}

export function handleAbout(req, res) {
    sendHtml(res, 200, createPage('About', 'Learn more about us'));
}

export function handleContact(req, res) {
    sendHtml(res, 200, createPage('Contact', 'Get in touch'));
}

export function handleNotFound(req, res) {
    sendHtml(res, 404, createPage('404 - Page Not Found', 'Page Not Found'));
}

export function handleBadRequest(res) {
    sendHtml(res, 400, createPage('400 - Bad Request', 'Invalid form data'));
}

export function handlePayloadTooLarge(res) {
    sendHtml(res, 413, createPage('413 - Payload Too Large', 'Request body is too large'));
}

export function handleServerError(res) {
    if (!res.headersSent) {
        sendHtml(res, 500, createPage('500 - Server Error', 'Server Error'));
    } else if (!res.writableEnded) {
        res.end();
    }
}

export function handleSubmit(req, res) {
    const chunks = [];
    let bodySize = 0;
    let responseSent = false;

    req.on('data', (chunk) => {
        if (responseSent) return;

        bodySize += chunk.length;

        if (bodySize > MAX_BODY_SIZE) {
            responseSent = true;
            chunks.length = 0;
            handlePayloadTooLarge(res);
            return;
        }

        chunks.push(chunk);
    });

    req.on('end', () => {
        if (responseSent) return;

        try {
            const contentType = req.headers['content-type'] || '';

            if (!contentType.toLowerCase().startsWith('application/x-www-form-urlencoded')) {
                handleBadRequest(res);
                return;
            }

            const body = Buffer.concat(chunks).toString('utf8');
            const formData = parse(body);

            const name = String(formData.name || '').trim();
            const email = String(formData.email || '').trim();

            if (!name || !email || Array.isArray(formData.name) || Array.isArray(formData.email)) {
                handleBadRequest(res);
                return;
            }

            const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Form Submitted</title>
</head>
<body>
    <h1>Form Submitted</h1>
    <p>Name: ${escapeHtml(name)}</p>
    <p>Email: ${escapeHtml(email)}</p>
</body>
</html>`;

            sendHtml(res, 200, html);
        } catch (error) {
            console.error('Form processing error:', error);
            handleServerError(res);
        }
    });

    req.on('error', (error) => {
        console.error('Request error:', error);

        if (!responseSent) {
            responseSent = true;
            handleServerError(res);
        }
    });
}