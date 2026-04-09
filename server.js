const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = 3002;
const MIME = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css' };

http.createServer((req, res) => {
  const filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'text/plain' });
    res.end(data);
  });
}).listen(PORT, () => console.log(`\n  🎮 Sort Quest → http://localhost:${PORT}\n`));
