import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const excluded = new Set(['node_modules', '.git', 'dist', '.vercel']);
const files = [];
function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!excluded.has(entry.name)) walk(path.join(dir, entry.name));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      files.push(path.join(dir, entry.name));
    }
  }
}
walk(root);
let updated = 0;
for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('/fjx-international-controls.js')) continue;
  if (!/<\/body>/i.test(html)) continue;
  html = html.replace(/<\/body>/i, '  <script defer src="/fjx-international-controls.js"></script>\n</body>');
  fs.writeFileSync(file, html);
  updated += 1;
}
console.log(`Added global international controls to ${updated} HTML entry points.`);
