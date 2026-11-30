import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const STYLE = \`
.fjx-home-link{position:absolute;top:12px;right:16px;z-index:1001;display:inline-flex;align-items:center;justify-content:center;padding:9px 16px;border:1px solid #d8dfd1;border-radius:10px;background:#fff;color:#202326;font:700 14px/1.2 Arial,sans-serif;text-decoration:none;white-space:nowrap}
.fjx-home-link.fjx-before-book{right:145px}
.fjx-home-link:hover{background:#f4f8e9;border-color:#9fe870}
.fjx-generated-header{position:relative;min-height:56px;padding:10px 0;border-bottom:1px solid #e6e9e2;background:#fff}
\`;

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html') && !entry.name.toLowerCase().startsWith('yandex_')) {
      await update(full);
    }
  }
}

async function update(file) {
  let html = await fs.readFile(file, 'utf8');
  if (!/<body\b/i.test(html) || /class=["'][^"']*\bfjx-home-link\b/i.test(html)) return;

  const hasExplicitHome = /<header\b[\s\S]*?<a\b[^>]*>\s*Home\s*<\/a>/i.test(html);
  if (hasExplicitHome) return;

  if (!html.includes('.fjx-home-link{')) {
    html = html.replace(/<\/head>/i, \`<style>\${STYLE}</style></head>\`);
  }

  if (/<header\b/i.test(html)) {
    const beforeBook = /<header\b[\s\S]*?calendar\.app\.google/i.test(html);
    const classes = beforeBook ? 'fjx-home-link fjx-before-book' : 'fjx-home-link';
    html = html.replace(/(<header\b[^>]*>)/i, \`$1<a class="\${classes}" href="/" aria-label="Go to homepage">Home</a>\`);
  } else {
    html = html.replace(/<body\b[^>]*>/i, match => \`\${match}<header class="fjx-generated-header"><a class="fjx-home-link" href="/" aria-label="Go to homepage">Home</a></header>\`);
  }
  await fs.writeFile(file, html);
}

await walk(ROOT);
