// Podgląd lokalny używa plików i nagłówków przygotowanych do publikacji.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { pipeline } = require('node:stream');
const { buildSite } = require('./build-site.cjs');
const config = require('../vercel.json');
const formConfig = require('../api/form-config.js');
const root = buildSite();
const envFile = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4', '.woff2': 'font/woff2'
};
const headerRules = config.headers.map(rule => ({ match: new RegExp('^' + rule.source + '$'), headers: rule.headers }));

const server = http.createServer(async (req, res) => {
  if (req.url === '/api/form-config') return formConfig(req, res);
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  const file = path.resolve(root, pathname === '/' ? 'index.html' : '.' + pathname);
  if (!file.startsWith(root + path.sep) || /[\\:\0]/.test(pathname)) {
    res.writeHead(400).end();
    return;
  }
  for (const rule of headerRules) {
    if (rule.match.test(pathname)) {
      for (const { key, value } of rule.headers) res.setHeader(key, value);
    }
  }
  const stat = await fs.promises.stat(file).catch(() => null);
  if (!stat?.isFile()) {
    res.writeHead(404).end();
    return;
  }
  const type = types[path.extname(file)] || 'application/octet-stream';
  res.setHeader('Content-Type', type);
  let streamOptions;
  let length = stat.size;
  if (type === 'video/mp4') {
    res.setHeader('Accept-Ranges', 'bytes');
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    if (range) {
      const start = Number(range[1]);
      const end = range[2] ? Math.min(Number(range[2]), stat.size - 1) : stat.size - 1;
      if (start > end || !Number.isSafeInteger(start) || !Number.isSafeInteger(end)) {
        res.writeHead(416, { 'Content-Range': 'bytes */' + stat.size }).end();
        return;
      }
      streamOptions = { start, end };
      length = end - start + 1;
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + stat.size);
      res.statusCode = 206;
    }
  }
  res.setHeader('Content-Length', length);
  if (req.method === 'HEAD') res.end();
  else pipeline(fs.createReadStream(file, streamOptions), res, () => {});
});

server.listen(Number(process.env.PORT || 4173), '127.0.0.1', () => {
  console.log('Podgląd: http://127.0.0.1:' + server.address().port + '/');
});
module.exports = server;
