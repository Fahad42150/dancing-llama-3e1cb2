import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const BUTTON = '<a class="fjx-view-pricing-packages" href="/packages/">View Pricing Packages <span aria-hidden="true">→</span></a>';
const STYLE = `<style id="fjx-view-pricing-packages-style">
.fjx-view-pricing-packages{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:10px!important;margin:14px 0 0!important;padding:13px 20px!important;border:1px solid #cbd4c3!important;border-radius:11px!important;background:#fff!important;color:#202326!important;text-decoration:none!important;font-size:14px!important;font-weight:800!important;line-height:1.25!important}
.fjx-view-pricing-packages:hover{background:#eff8e7!important;border-color:#9fe870!important;color:#17210f!important}
.fjx-view-pricing-packages:focus-visible{outline:3px solid #679d37!important;outline-offset:3px!important}
</style>`;

let footerUpdated = 0;
let pricingUpdated = 0;

async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html') && !entry.name.toLowerCase().startsWith('yandex_')) await updateFile(file);
  }
}

async function updateFile(file) {
  let html = await fs.readFile(file, 'utf8');
  const original = html;
  const footerMatch = html.match(/<footer\b[\s\S]*?<\/footer>/i);
  if (footerMatch && !/href=["']\/packages\/?["']/i.test(footerMatch[0])) {
    let footer = footerMatch[0];
    const navMatch = footer.match(/<ul\b[^>]*>[\s\S]*?<\/ul>/i);
    if (navMatch) footer = footer.replace(navMatch[0], navMatch[0].replace(/<\/ul>/i, '<li><a href="/packages/">Pricing Packages</a></li></ul>'));
    else footer = footer.replace(/<\/footer>/i, '<div class="fjx-pricing-packages-footer-link"><a href="/packages/">Pricing Packages</a></div></footer>');
    html = html.replace(footerMatch[0], footer);
    footerUpdated += 1;
  }

  const pricingPattern = /<section\b(?=[^>]*(?:id|class)=["'][^"']*(?:pricing|price)[^"']*["'])[^>]*>[\s\S]*?<\/section>/gi;
  html = html.replace(pricingPattern, (section) => {
    if (/href=["']\/packages\/?["']/i.test(section) || !/(?:starting at|starting price|hourly support|clear pricing|pricing for)/i.test(section)) return section;
    pricingUpdated += 1;
    return section.replace(/<\/section>\s*$/i, BUTTON + '</section>');
  });

  if (html !== original && !html.includes('id="fjx-view-pricing-packages-style"')) html = html.replace(/<\/head>/i, STYLE + '\n</head>');
  if (html !== original) await fs.writeFile(file, html, 'utf8');
}

await walk(ROOT);
console.log(`[pricing-packages-links] Added footer links to ${footerUpdated} pages and pricing-section buttons to ${pricingUpdated} pages.`);
