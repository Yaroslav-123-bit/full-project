import { createServer } from 'node:http';
import { handleRoutes } from './routes.js';
import { pathToFileURL } from 'node:url';

export function createAppServer() {
    return createServer((req, res) => {
        try {
            handleRoutes(req, res);
        } catch (error) {
            console.error('Server error:', error);

            if (!res.headersSent) {
                const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>500 - Server Error</title>
</head>
<body>
    <h1>500 - Server Error</h1>
    <p>Server Error</p>
</body>
</html>`;

                res.writeHead(500, {
                    'Content-Type': 'text/html; charset=utf-8',
                    'Content-Length': Buffer.byteLength(html),
                    'X-Content-Type-Options': 'nosniff'
                });

                res.end(html);
            } else if (!res.writableEnded) {
                res.end();
            }
        }
    });
}

const PORT = Number(process.env.PORT) || 3000;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const server = createAppServer();

    server.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
}