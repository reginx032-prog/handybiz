const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const root = fs.realpathSync(path.resolve(__dirname, '..'));
const origin = 'https://www.handybiz.pl';
const publicDocs = ['robots.txt', 'sitemap.xml', 'llms.txt', 'og-image.png', 'handybiz-mark-cut.png', 'assets/fonts/OFL.txt',
  'site-chat.css', 'site-chat.js', 'chat-answers.js'];
const media = /\.(?:png|jpe?g|webp|svg|mp4|woff2?)$/i;
const inquiryPages = ['index.html', 'kontakt.html', 'bezplatna-konsultacja.html'];
const submissionUrl = 'https://api.web3forms.com/submit';
// Pin the public Web3Forms recipient. All other identifiers still go through the private content scan.
const recipientHash = 'd377e655ea2dabbd46f5e29f4678dd91f4312bb22b0757e38439273775bc0f8f';

function checkRecipient(name, html) {
  if (!inquiryPages.includes(name)) return html;
  const forms = [...html.matchAll(/<form\b([^>]*)>([^]*?)<\/form>/gi)];
  const [, attributes = '', fields = ''] = forms[0] || [];
  const input = fields.match(/<input type="hidden" name="access_key" value="([a-f0-9-]{36})">/i);
  if (forms.length !== 1 || !attributes.includes('data-inquiry-form method="post" action="' + submissionUrl + '"') ||
      !input || createHash('sha256').update(input[1]).digest('hex') !== recipientHash ||
      (html.match(/\bname=["']access_key["']/gi) || []).length !== 1) {
    throw new Error('Review Web3Forms recipient in ' + name);
  }
  return html.replace(input[0], '');
}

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
  if (/\son\w+\s*=\s*["']|(?:src|href)=["']\s*javascript:/i.test(html)) {
    throw new Error('Review executable markup in ' + name);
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
  if (inquiryPages.some(name => !pages.has(name))) throw new Error('Missing inquiry page in sitemap');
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
    const text = name.endsWith('.svg') ? raw.replace(/data:image\/[\w.+-]+;base64,[\w+/=\s]+/g, '') : checkRecipient(name, raw);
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

function versionedName(file, bytes) {
  const digest = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  return file.slice(0, -path.extname(file).length) + '.' + digest + path.extname(file);
}

function details(html) {
  const plain = text => text.replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return Array.from(html.matchAll(/<details\b[^>]*>\s*<summary>([^]*?)<\/summary>([^]*?)<\/details>/g),
    ([, title, answer]) => ({ title: plain(title), text: plain(answer) }));
}

// Only service descriptions, FAQ answers and agent profiles enter the chat index.
function chatKnowledge(files) {
  const entries = [];
  for (const file of files) {
    if (!/^(?:oferta-[a-z-]+|bezplatna-konsultacja)\.html$/.test(file)) continue;
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    for (const [, section, content] of html.matchAll(/<section\b[^>]*\bid="(faq|zakres|przyklady)"[^>]*>([^]*?)<\/section>/g)) {
      for (const item of details(content)) entries.push({ ...item, url: file + '#' + section });
    }
    for (const [, id, profile] of html.matchAll(/<article class="agents-profile" id="(agent-[a-z]+)"[^>]*>([^]*?)<\/article>/g)) {
      const title = profile.match(/<h3[^>]*>([^<]+)<\/h3>/)?.[1];
      const text = profile.match(/<\/ul>\s*<p>([^<]+)<\/p>/)?.[1];
      if (!title || !text) throw new Error('Review profile ' + id);
      entries.push({ title, text, url: file + '#' + id });
    }
  }
  return entries;
}

// Keep the machine-readable answers in sync with the published, visible FAQ.
function withQuestions(html) {
  const faq = html.match(/<section\b[^>]*\bid="faq"[^>]*>([^]*?)<\/section>/)?.[1];
  if (!faq) return html;
  const questions = details(faq).map(({ title, text }) => ({
    '@type': 'Question', name: title, acceptedAnswer: { '@type': 'Answer', text }
  }));
  if (!questions.length || questions.length !== (faq.match(/<details\b/g) || []).length ||
      questions.some(q => !q.name || !q.acceptedAnswer.text)) throw new Error('Review FAQ markup');
  return html.replace(/(<script type="application\/ld\+json">)([^]*?)(<\/script>)/, (_, open, data, close) => {
    const schema = JSON.parse(data);
    const page = schema['@graph'].find(node => node['@id'].endsWith('#webpage'));
    page.hasPart = questions;
    return open + JSON.stringify(schema).replaceAll('<', '\\u003c') + close;
  });
}

function withChat(name, html, chat) {
  if (name !== 'index.html' && /<form\b/i.test(html)) return html;
  return html
    .replace('</head>', '  <link rel="stylesheet" href="site-chat.css">\n</head>')
    .replace('</body>', () => chat + '\n</body>');
}

function buildSite() {
  const files = publicFiles();
  const versions = new Map();
  const styles = new Map();
  const chat = fs.readFileSync(path.join(root, 'partials/chat.html'), 'utf8');
  const knowledge = JSON.stringify(chatKnowledge(files));
  if (privateContent.some(pattern => pattern.test(chat) || pattern.test(knowledge))) throw new Error('Review chat content');
  versions.set('chat-data.json', versionedName('chat-data.json', knowledge));
  // Hash assets first so a font or image change also invalidates the stylesheet.
  for (const file of files) {
    const versionedMedia = media.test(file) && /^(?:assets\/(?:fonts|agents|responsive|partners)\/|handybiz-hand-white\.)/.test(file);
    if (versionedMedia || file.endsWith('.js')) {
      versions.set(file, versionedName(file, fs.readFileSync(path.join(root, file))));
    }
  }
  for (const file of files) {
    if (!file.endsWith('.css')) continue;
    const css = fs.readFileSync(path.join(root, file), 'utf8').replace(
      /url\(\s*(['"]?)([\w./-]+)\1\s*\)/g,
      (match, quote, src) => versions.has(src) ? 'url(' + versions.get(src) + ')' : match
    );
    styles.set(file, css);
    versions.set(file, versionedName(file, css));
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
    if (styles.has(name)) {
      fs.writeFileSync(target, styles.get(name));
    } else if (name.endsWith('.html')) {
      const html = withChat(name, withQuestions(fs.readFileSync(source, 'utf8')), chat)
        .replace(/href="index\.html(?=[#"])/g, 'href="/')
        .replace(/\b(src|href|poster|data-answers|data-knowledge)="([\w./-]+)(?:\?[^"]*)?"/g,
          (match, attr, src) => versions.has(src) ? attr + '="' + versions.get(src) + '"' : match)
        .replace(/\bsrcset="([^"]+)"/g, (_, list) =>
          'srcset="' + list.replace(/[\w./-]+(?=\s+\d+[wx])/g, src => versions.get(src) || src) + '"');
      fs.writeFileSync(target, html);
    } else {
      fs.copyFileSync(source, target);
    }
  }
  fs.writeFileSync(path.join(output, versions.get('chat-data.json')), knowledge);
  console.log('Built ' + (files.size + 1) + ' public files in dist');
  return output;
}

module.exports = { buildSite, publicFiles, privateContent, checkRecipient, withQuestions, chatKnowledge, withChat };
if (require.main === module) buildSite();
