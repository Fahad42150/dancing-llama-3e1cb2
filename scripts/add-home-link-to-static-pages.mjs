import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const STYLE = [
  '.fjx-home-menu-link{display:inline-block;margin-left:24px;padding:8px 0;color:inherit;text-decoration:none;font:600 15px/1.3 Arial,sans-serif;white-space:nowrap}',
  '.fjx-home-menu-link:hover{color:#63831e}',
  '.fjx-generated-header{padding:20px 0;border-bottom:1px solid var(--line,#e6e9e2);background:#fff}',
  '.fjx-generated-header .wrap{width:min(1100px,calc(100% - 40px));margin:auto}'
].join('');

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html') && entry.name.toLowerCase() !== 'index.html' && !entry.name.toLowerCase().startsWith('yandex_')) await update(full);
  }
}

async function update(file) {
  let html = await fs.readFile(file, 'utf8');
  if (!/<body\\b/i.test(html) || /class=[\"'][^\"']*\\bfjx-home-menu-link\\b/i.test(html)) return;
  if (!html.includes('.fjx-home-menu-link{')) html = html.replace(/<\\/head>/i, '<style>' + STYLE + '</style></head>');
  const link = '<a class="fjx-home-menu-link" href="/" aria-label="Home">Home</a>';
  if (/<header\\b/i.test(html)) {
    if (/<a\\b[^>]*class=[\"'][^\"']*\\bbrand\\b[^\"']*[\"'][^>]*>[\\s\\S]*?<\\/a>/i.test(html)) {
      html = html.replace(/(<a\\b[^>]*class=[\"'][^\"']*\\bbrand\\b[^\"']*[\"'][^>]*>[\\s\\S]*?<\\/a>)/i, '$1' + link);
    } else {
      html = html.replace(/(<header\\b[^>]*>)/i, '$1' + link);
    }
  } else {
    const header = '<header class="top fjx-generated-header"><div class="wrap"><a class="brand" href="/">FJX <span>Studio</span></a>' + link + '</div></header>';
    html = html.replace(/<body\\b[^>]*>/i, '$&' + header);
  }
  await fs.writeFile(file, html);
}

await walk(ROOT);
