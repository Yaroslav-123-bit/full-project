import {
    handleHome,
    handleAbout,
    handleContact,
    handleSubmit,
    handleNotFound
} from './handlers.js';

import { URL } from 'node:url';

export function handleRoutes(req, res) {
    const parsedUrl = new URL(req.url, 'http://localhost');
    const pathname = parsedUrl.pathname;

    if (req.method === 'GET') {
        switch (pathname) {
            case '/':
                handleHome(req, res);
                break;

            case '/about':
                handleAbout(req, res);
                break;

            case '/contact':
                handleContact(req, res);
                break;

            default:
                handleNotFound(req, res);
        }

        return;
    }

    if (req.method === 'POST' && pathname === '/submit') {
        handleSubmit(req, res);
        return;
    }

    handleNotFound(req, res);
}