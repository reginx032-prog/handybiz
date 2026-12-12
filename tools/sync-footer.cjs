// Update the static footer on every content page: node tools/sync-footer.cjs
// The published HTML works without client-side JavaScript or a template runtime.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const footer = fs.readFileSync(path.join(root, 'partials/footer.html'), 'utf8').trim();
let updated = 0;
for (const file of fs.readdirSync(root).filter(name => name.endsWith('.html'))) {
  const filePath = path.join(root, file);
  const source = fs.readFileSync(filePath, 'utf8');
  if (!/<footer\b/i.test(source)) continue; // Skip redirect-only pages.
  const pageFooter = file === 'blog.html'
    ? footer.replace('href="blog.html"', 'href="blog.html" aria-current="page"')
    : footer;
  let next = source.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/i, pageFooter);
  if (!/href="site-footer\.css(?:\?[^"]*)?"/i.test(next)) {
    next = next.replace('</head>', '  <link rel="stylesheet" href="site-footer.css?v=20261125-wysuwanie">\n</head>');
  }
  if (next !== source) {
    fs.writeFileSync(filePath, next);
    updated++;
  }
}
console.log(`Updated footers: ${updated}`);
