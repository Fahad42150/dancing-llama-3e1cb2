import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const BUTTON = '<div class="fjx-price-more-wrap"><a class="fjx-price-cta fjx-price-more" href="/packages/">View More Pricing →</a></div>';
const STYLE = `<style id="fjx-view-pricing-packages-style">
.fjx-price-more-wrap{margin-top:12px}
.fjx-price-more{display:inline-block;margin-top:0!important}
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
  // The homepage pricing section is intentionally excluded.
  if (path.relative(ROOT, file).toLowerCase() === 'index.html') return;

  let html = await fs.readFile(file, 'utf8');
  const original = html;
  const footerMatch = html.match(/<footer\\b[\\s\\S]*?<\\/footer>/i);
  if (footerMatch && !/href=["']\\/packages\\/?["']/i.test(footerMatch[0])) {
    let footer = footerMatch[0];
    const navMatch = footer.match(/<ul\\b[^>]*>[\\s\\S]*?<\\/ul>/i);
    if (navMatch) footer = footer.replace(navMatch[0], navMatch[0].replace(/<\\/ul>/i, '<li><a href="/packages/">Pricing Packages</a></li></ul>'));
    else footer = footer.replace(/<\\/footer>/i, '<div class="fjx-pricing-packages-footer-link"><a href="/packages/">Pricing Packages</a></div></footer>');
    html = html.replace(footerMatch[0], footer);
    footerUpdated += 1;
  }

  const pricingPattern = /<section\\b(?=[^>]*(?:id|class)=["'][^"']*(?:pricing|price)[^"']*["'])[^>]*>[\\s\\S]*?<\\/section>/gi;
  html = html.replace(pricingPattern, (originalSection) => {
    if (!/(?:starting at|starting price|hourly support|clear pricing|pricing for)/i.test(originalSection)) return originalSection;

    let section = originalSection
      .replace(/<div class="fjx-price-more-wrap">[\\s\\S]*?<\\/div>/gi, '')
      .replace(/<a\\b(?=[^>]*class=["'][^"']*fjx-view-pricing-packages[^"']*["'])[^>]*>[\\s\\S]*?<\\/a>/gi, '');

    const discussLink = /<a\\b(?=[^>]*(?:class=["'][^"']*fjx-price-cta[^"']*["']|>Discuss Your Requirements))[^>]*>[\\s\\S]*?<\\/a>/i;
    if (discussLink.test(section)) {
      section = section.replace(discussLink, (link) => link + BUTTON);
      pricingUpdated += 1;
      return section;
    }

    // For older pricing layouts, place the new CTA directly inside the pricing card.
    const cardClose = section.search(/<\\/div>\\s*<\\/div>\\s*<\\/section>\\s*$/i);
    if (cardClose >= 0) {
      section = section.replace(/<\\/section>\\s*$/i, BUTTON + '</section>');
      pricingUpdated += 1;
    }
    return section;
  });

  if (html !== original) {
    html = html.replace(/<style id="fjx-view-pricing-packages-style">[\\s\\S]*?<\\/style>/i, '');
    if (html.includes('fjx-price-more')) html = html.replace(/<\\/head>/i, STYLE + '\\n</head>');
    await fs.writeFile(file, html, 'utf8');
  }
}

await walk(ROOT);
console.log(`[pricing-packages-links] Added footer links to ${footerUpdated} pages and pricing-section buttons to ${pricingUpdated} pages.`);
