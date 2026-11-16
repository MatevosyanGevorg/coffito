import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const port = Number(process.argv[2] ?? 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};
const publicFile = /^(?:\/(?:index|404)\.html|\/coffee\/(?:[a-z-]+\/)?index\.html|\/site\/(?:site\.css|site\.js|motion\.js|entrance\.js|cart\.js)|\/canvas\/(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+)$/i;
const missing = (await readFile(join(root, '404.html'), 'utf8')).replace('<head>', '<head><base href="/">');

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
    const type = types[extname(file)];
    if (type && publicFile.test(file) && !file.split('/').includes('..')) {
      const content = await readFile(join(root, file));
      response.writeHead(200, { 'Content-Type': type, 'Content-Length': content.length });
      response.end(request.method === 'HEAD' ? undefined : content);
      return;
    }
  } catch (error) {
    if (!['ENOENT', 'ENOTDIR'].includes(error.code) && !(error instanceof URIError)) {
      response.writeHead(500).end();
      return;
    }
  }
  response.writeHead(404, { 'Content-Type': types['.html'] });
  response.end(request.method === 'HEAD' ? undefined : missing);
});

server.listen(port, '127.0.0.1', () => {
  console.log('Coffito: http://127.0.0.1:' + server.address().port + '/');
});
