'use strict';

// Web3Forms accepts submissions from browsers. Only the public form ID belongs here.
function getFormId() {
  const id = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  return /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id) ? id : null;
}

function formConfig(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.method !== 'GET') return res.writeHead(405, { Allow: 'GET' }).end('{}');
  if (req.headers['sec-fetch-site'] === 'cross-site') return res.writeHead(403).end('{}');
  const formId = getFormId();
  if (!formId) return res.writeHead(503).end('{}');
  res.end(JSON.stringify({ formId }));
}

module.exports = formConfig;
module.exports.getFormId = getFormId;
