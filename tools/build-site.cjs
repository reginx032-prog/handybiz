const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const root = fs.realpathSync(path.resolve(__dirname, '..'));
const origin = 'https://www.handybiz.pl';
const publicDocs = ['robots.txt', 'sitemap.xml', 'llms.txt', 'og-image.png'];
const media = /\.(?:png|jpe?g|webp|svg|mp4|woff2?)$/i;

// Fail the build without printing the matching content.
const privateContent = [
  /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk_live_[A-Za-z0-9]{16,})/,
  /\b(?:password|client_secret|refresh_token|smtp_password)["']?\s*[:=]\s*["'][^"'$\s]{4,}["']/i,
  /\b(?:api[_-]?key|access[_-]?(?:token|key)|secret|passwd|web3forms_access_key)["']?\s*[:=]\s*["'][a-z\d_.\-/+=]{8,}["']/i,
  /\b[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\b/i,
  /\b(?:sk-(?:proj-)?[\w-]{24,}|xox[baprs]-[\w-]{12,}|AIza[\w-]{35})\b/,
  /(?:file:\/\/\/|[a-z]:[\\/]+Users[\\/]|codex-clipboard-|<\|(?:im_start|im_end)\|>|<\/?(?:user|assistant|system|developer)>)/i,
  /^\s*(?:#{1,3}\s*)?(?:my request|user|system|developer|asystent)\s*:\s+/im,
  /^(?:\s*<(?:environment_context|send_user_message_question_reply)>|\s*(?:assistant|użytkownik|chatgpt)\s*:\s)/im,
];

function validatePage(name, html, titles, descriptions) {
  const expected = origin + '/' + (name === 'index.html' ? '' : name);
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
  if (!title || titles.has(title) || (html.match(/<h1\b/gi) || []).length !== 1 ||
      !/<meta name="description" content="[^"]+"/i.test(html)) {
    throw new Error('Review title, description or heading in ' + name);
  }
  titles.add(title);
  const description = html.match(/<meta name="description" content="([^"]+)"/i)[1].trim();
  if (!description || descriptions.has(description)) throw new Error('Review description in ' + name);
  descriptions.add(description);
  if (!html.includes('rel="canonical" href="' + expected + '"') ||
      !html.includes('property="og:url" content="' + expected + '"')) {
    throw new Error('Inconsistent page URL in ' + name);
  }
  const schema = html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/i);
  let graph;
  try {
    graph = JSON.parse(schema?.[1])['@graph'];
  } catch {
    throw new Error('Invalid structured data in ' + name);
  }
  const page = graph?.find(node => node['@id'] === expected + '#webpage');
  if (page?.url !== expected || page.description !== description || page.name !== title) {
    throw new Error('Missing page entity in ' + name);
  }
  if (/\son\w+\s*=\s*["']|(?:src|href)=["']\s*javascript:|<input[^>]+name=["']access_key/i.test(html)) {
    throw new Error('Review executable markup or embedded form identifiers in ' + name);
  }
}

function publicFiles() {
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  const pages = new Set();
  for (const [, location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(location);
    const page = url.pathname.slice(1) || 'index.html';
    if (url.origin !== origin || url.search || url.hash || pages.has(page) || !/^[\w-]+\.html$/.test(page)) {
      throw new Error('Invalid or duplicate public page in sitemap');
    }
    pages.add(page);
  }
  if (!pages.has('index.html')) throw new Error('The sitemap must include the home page');
  const files = new Set([...pages, ...publicDocs]);
  const titles = new Set();
  const descriptions = new Set();

  function include(reference, parent) {
    const url = new URL(reference, origin + '/' + parent);
    if (url.origin !== origin) return;
    const name = decodeURIComponent(url.pathname.slice(1)) || 'index.html';
    if (files.has(name)) return;
    const rootAsset = /^[\w .-]+$/.test(name) && (media.test(name) || /\.(?:css|js)$/.test(name));
    const nestedAsset = /^assets\/(?:[\w .-]+\/)*[\w .-]+$/.test(name) && media.test(name);
    if (!rootAsset && !nestedAsset) throw new Error('Unlisted resource in ' + parent + ': ' + name);
    files.add(name);
  }

  // The iterator also visits stylesheets discovered while reading another file.
  for (const name of files) {
    const source = fs.realpathSync(path.join(root, name));
    if (!source.startsWith(root + path.sep) || !fs.statSync(source).isFile()) throw new Error('Invalid public file: ' + name);
    if (!/\.(?:html|css|js|xml|txt|svg)$/.test(name)) continue;
    const raw = fs.readFileSync(source, 'utf8');
    const text = name.endsWith('.svg') ? raw.replace(/data:image\/[\w.+-]+;base64,[\w+/=\s]+/g, '') : raw;
    if (privateContent.some(pattern => pattern.test(text))) throw new Error('Review possible private content in ' + name);
    if (!/\.(?:html|css)$/.test(name)) continue;
    const content = raw.replace(/<!--[^]*?-->/g, '').replace(/\/\*[^]*?\*\//g, '');
    if (name.endsWith('.html')) {
      validatePage(name, content, titles, descriptions);
      for (const [, ref] of content.matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]+)"/gi)) {
        include(ref, name);
      }
      for (const [, reference] of content.matchAll(/\s(?:href|src|poster)=["']([^"']*)["']/gi)) include(reference, name);
      for (const [, list] of content.matchAll(/\ssrcset=["']([^"']+)["']/gi)) {
        for (const item of list.split(',')) include(item.trim().split(/\s+/)[0], name);
      }
    }
    for (const [, reference] of content.matchAll(/url\(\s*["']?([^'"()\s]+)["']?\s*\)/gi)) include(reference, name);
  }
  return files;
}

function buildSite() {
  if (process.env.VERCEL_ENV === 'production' && !require('../api/form-config.js').getFormId()) {
    throw new Error('Set WEB3FORMS_ACCESS_KEY in Vercel before publishing');
  }
  const files = publicFiles();
  const versions = new Map();
  for (const file of files) {
    if (!/\.(?:css|js)$/.test(file)) continue;
    const bytes = fs.readFileSync(path.join(root, file));
    const digest = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    versions.set(file, file.replace(/\.(css|js)$/, '.' + digest + '.$1'));
  }
  const output = path.join(root, 'dist');
  if (fs.existsSync(output)) {
    if (fs.realpathSync(output) !== output || !fs.statSync(output).isDirectory()) throw new Error('Invalid dist directory');
    fs.rmSync(output, { recursive: true });
  }
  for (const name of files) {
    const target = path.join(output, versions.get(name) || name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const source = path.join(root, name);
    if (name.endsWith('.html')) {
      const html = fs.readFileSync(source, 'utf8').replace(
        /\b(src|href)="([\w-]+\.(?:css|js))(?:\?[^"]*)?"/g,
        (_, attr, file) => `${attr}="${versions.get(file)}"`
      );
      fs.writeFileSync(target, html);
    } else {
      fs.copyFileSync(source, target);
    }
  }
  console.log('Built ' + files.size + ' public files in dist');
  return output;
}

module.exports = { buildSite, publicFiles, privateContent };
if (require.main === module) buildSite();
