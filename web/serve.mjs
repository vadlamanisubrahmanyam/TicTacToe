// Tiny static server for local testing: node serve.mjs [port]  (serves web/index.html directly, no build needed)
import http from 'http';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const file = join(dirname(fileURLToPath(import.meta.url)), 'index.html');
const port = +process.argv[2] || 5180;
http.createServer((q, r) => {
  try { r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); r.end(readFileSync(file)); }
  catch (e) { r.writeHead(500); r.end(String(e)); }
}).listen(port, () => console.log('Tic Tac Toe on http://localhost:' + port));
