const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.json': 'application/json',
    '.mp4': 'video/mp4'
};

const server = http.createServer((req, res) => {
    let reqUrl = req.url.split('?')[0];

    // Clean URL routing: /walls -> walls.html, /fetr -> fetr.html, etc.
    if (reqUrl === '/') {
        reqUrl = '/index.html';
    } else if (!path.extname(reqUrl)) {
        if (fs.existsSync(path.join(PUBLIC_DIR, reqUrl + '.html'))) {
            reqUrl = reqUrl + '.html';
        } else if (fs.existsSync(path.join(PUBLIC_DIR, reqUrl, 'index.html'))) {
            reqUrl = path.join(reqUrl, 'index.html');
        }
    }

    const filePath = path.join(PUBLIC_DIR, reqUrl);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end('<h1>404 Not Found</h1>');
            } else {
                res.writeHead(500);
                res.end(`Server Error: ${err.code}`);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log(`Available pages:`);
    console.log(` - Main Page:  http://localhost:${PORT}/`);
    console.log(` - Fetr:       http://localhost:${PORT}/fetr`);
    console.log(` - Walls:      http://localhost:${PORT}/walls`);
    console.log(` - Club:       http://localhost:${PORT}/huboxdesignclub`);
});
