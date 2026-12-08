import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const CTA_CLASS = 'mt-4 inline-flex items-center gap-2 rounded-xl border border-charcoal-300 bg-white px-6 py-3.5 font-semibold text-charcoal-800 transition-colors hover:border-parrot-500 hover:bg-parrot-50';
const BUTTON = '<a class="' + CTA_CLASS + '" href="/packages/" data-fjx-pricing-packages-cta="true">View Pricing Packages <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></a>';

let footerUpdated = 0;
let pricingSectionsUpdated = 0;
let pricingSectionsAlreadyCorrect = 0;

async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(file);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html') && !entry.name.toLowerCase().startsWith('yandex_')) {
      await updateFile(file);
    }
  }
}

function findMatchingClose(html, tagName, openingEnd) {
  const tagPattern = new RegExp('<\\/?' + tagName + '\\b[^>]*>', 'gi');
  tagPattern.lastIndex = openingEnd;
  let depth = 1;
  let match;
  while ((match = tagPattern.exec(html))) {
    if (match[0].startsWith('</')) depth -= 1;
    else if (!match[0].endsWith('/>')) depth += 1;
    if (depth === 0) return { start: match.index, end: tagPattern.lastIndex };
  }
  return null;
}

function isPricingContainer(openingTag, innerHtml) {
  const attrs = [...openingTag.matchAll(/\b(id|class)\s*=\s*(["'])(.*?)\2/gi)];
  const values = attrs.map(match => match[3].toLowerCase());
  const namedPricing = values.some(value =>
    /(?:^|[\s_-])pricing(?:$|[\s_-])/.test(value) ||
    /(?:^|[\s_-])price-section(?:$|[\s_-])/.test(value) ||
    /^(?:price|pricing)$/.test(value)
  );
  if (namedPricing) return true;

  return /(?:starting at|starting price|hourly rate|hourly support)/i.test(innerHtml) &&
    /(?:\$|usd|per hour|\/\s*hour)/i.test(innerHtml);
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

  const containers = [];
  const openingPattern = /<(section|div)\b[^>]*>/gi;
  let opening;
  while ((opening = openingPattern.exec(html))) {
    const tagName = opening[1].toLowerCase();
    const close = findMatchingClose(html, tagName, openingPattern.lastIndex);
    if (!close) continue;
    const inner = html.slice(openingPattern.lastIndex, close.start);
    if (isPricingContainer(opening[0], inner)) {
      containers.push({ start: opening.index, contentStart: openingPattern.lastIndex, closeStart: close.start, end: close.end });
    }
  }

  // Keep only outermost pricing containers to avoid duplicate buttons in nested wrappers.
  const outermost = containers.filter(container =>
    !containers.some(other => other.start < container.start && other.end >= container.end)
  );

  for (const container of outermost.reverse()) {
    const inner = html.slice(container.contentStart, container.closeStart);
    const existingCtas = [...inner.matchAll(/<a\b(?=[^>]*href=["']\/packages\/?["'])[^>]*>[\s\S]*?<\/a>/gi)];
    const hasCorrectCta = /data-fjx-pricing-packages-cta=["']true["']/.test(inner);
    if (hasCorrectCta) {
      pricingSectionsAlreadyCorrect += 1;
      continue;
    }

    if (existingCtas.length) {
      const first = existingCtas[0][0];
      const updatedInner = inner.replace(first, BUTTON);
      html = html.slice(0, container.contentStart) + updatedInner + html.slice(container.closeStart);
    } else {
      html = html.slice(0, container.closeStart) + BUTTON + html.slice(container.closeStart);
    }
    pricingSectionsUpdated += 1;
  }

  if (html !== original) await fs.writeFile(file, html, 'utf8');
}

await walk(ROOT);
console.log('[pricing-packages-links] Added footer links to ' + footerUpdated +
  ' pages; updated ' + pricingSectionsUpdated + ' pricing sections; ' +
  pricingSectionsAlreadyCorrect + ' already had the correct CTA.');
