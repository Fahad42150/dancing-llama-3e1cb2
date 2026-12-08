import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const excluded = new Set(['node_modules', '.git', 'dist', '.vercel']);
const htmlFiles = [];
function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!excluded.has(entry.name)) walk(path.join(dir, entry.name));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      htmlFiles.push(path.join(dir, entry.name));
    }
  }
}
walk(root);

let updated = 0;
for (const file of htmlFiles) {
  let html = fs.readFileSync(file, 'utf8');
  if (!/<\\/body>/i.test(html)) continue;
  let changed = false;

  if (/<head(?:\\s[^>]*)?>/i.test(html) && !html.includes('/fjx-sitewide-theme.css')) {
    html = html.replace(/<head((?:\\s[^>]*)?)>/i, '<head$1>\\n  <link rel="stylesheet" href="/fjx-sitewide-theme.css">');
    changed = true;
  }

  const scripts = ['/fjx-international-controls.js', '/fjx-international-experience.js'];
  const missing = scripts.filter((src) => !html.includes(src));
  if (missing.length) {
    const tags = missing.map((src) => '  <script defer src="' + src + '"></script>').join('\\n');
    html = html.replace(/<\\/body>/i, tags + '\\n</body>');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, html);
    updated += 1;
  }
}
console.log('Applied the shared FJX theme and international page tools to ' + updated + ' HTML entry points.');
