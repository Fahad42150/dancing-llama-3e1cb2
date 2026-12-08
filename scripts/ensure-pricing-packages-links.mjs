import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const BUTTON = '<a class="fjx-view-pricing-packages" href="/packages/">View Pricing Packages <span aria-hidden="true">→</span></a>';
const STYLE = '<style id="fjx-view-pricing-packages-style">\n' +
'/* Match the homepage Pricing component\\x27s secondary CTA on generated/static pages. */\n' +
'.fjx-view-pricing-packages{display:inline-flex!important;align-items:center!important;gap:8px!important;margin-top:16px!important;padding:14px 24px!important;border:1px solid #a3a3a3!important;border-radius:12px!important;background:#fff!important;color:#1f1f1f!important;text-decoration:none!important;font-family:Inter,system-ui,sans-serif!important;font-size:16px!important;font-weight:600!important;line-height:1.5!important;transition:background-color .2s,border-color .2s,color .2s!important}\n' +
'.fjx-view-pricing-packages:hover{border-color:#7bd44a!important;background:#f4fcef!important;color:#1f1f1f!important}\n' +
'.fjx-view-pricing-packages:focus-visible{outline:3px solid #9FE870!important;outline-offset:3px!important}\n' +
'.fjx-view-pricing-packages span{font-size:18px!important;line-height:1!important}\n' +
'@media(max-width:640px){.fjx-view-pricing-packages{padding:12px 18px!important;font-size:15px!important}}\n' +
'</style>';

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
    if (!/(?:starting at|starting price|hourly support|clear pricing|pricing for)/i.test(section)) return section;
    const packageLink = /<a\b(?=[^>]*href=["']\/packages\/?["'])[^>]*>[\s\S]*?<\/a>/i;
    pricingUpdated += 1;
    if (packageLink.test(section)) return section.replace(packageLink, BUTTON);
    return section.replace(/<\/section>\s*$/i, BUTTON + '</section>');
  });

  const hasPricingButton = /class=["'][^"']*fjx-view-pricing-packages/.test(html);
  if (hasPricingButton) {
    html = html.replace(/<style id="fjx-view-pricing-packages-style">[\s\S]*?<\/style>/i, '');
    html = html.replace(/<\/head>/i, STYLE + '\n</head>');
  }

  if (html !== original) await fs.writeFile(file, html, 'utf8');
}

await walk(ROOT);
console.log('[pricing-packages-links] Added footer links to ' + footerUpdated + ' pages and standardized pricing buttons on ' + pricingUpdated + ' pages.');
