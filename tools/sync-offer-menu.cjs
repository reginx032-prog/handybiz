const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const template = fs.readFileSync(path.join(root, 'partials', 'offer-menu.html'), 'utf8').trim();
const markup = template.split(/\r?\n/).map(line => '          ' + line).join('\n');
const region = /(<div class="offer-dropdown" id="offer-menu"[^>]*>)[^]*?(\r?\n        <\/div>)/;
for (const page of fs.readdirSync(root).filter(name => name.endsWith('.html'))) {
  const file = path.join(root, page);
  const html = fs.readFileSync(file, 'utf8');
  if (!region.test(html)) throw Error('Missing menu in ' + page);
  const updated = html.replace(region, (_, start, end) => start + '\n' + markup + end);
  if (updated !== html) fs.writeFileSync(file, updated);
}
