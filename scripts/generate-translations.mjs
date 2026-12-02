import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY;
const API_URL = 'https://translation.googleapis.com/language/translate/v2';
const BATCH_CHAR_LIMIT = 28000;
const BATCH_PAGE_LIMIT = 8;
const CONCURRENCY = 2;

const LOCALES = [
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'es', name: 'Spanish' },
  { code: 'it', name: 'Italian' },
  { code: 'nl', name: 'Dutch' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ar', name: 'Arabic', rtl: true },
  { code: 'hi', name: 'Hindi' },
  { code: 'ur', name: 'Urdu', rtl: true },
];

function walkHtml(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (LOCALES.some(({ code }) => entry.name.toLowerCase() === code)) return [];
      return walkHtml(fullPath);
    }
    return entry.isFile() && entry.name.toLowerCase().endsWith('.html') ? [fullPath] : [];
  });
}

function getSourcePages() {
  const rootPages = fs.readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.html'))
    .filter((entry) => entry.name === 'index.html')
    .map((entry) => path.join(ROOT, entry.name));
  return [...new Set([...rootPages, ...walkHtml(PUBLIC_DIR)])];
}

function getRelativeOutputPath(sourceFile) {
  if (sourceFile.startsWith(PUBLIC_DIR + path.sep)) {
    return path.relative(PUBLIC_DIR, sourceFile);
  }
  return path.basename(sourceFile);
}

function getCanonical(html) {
  return html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i)?.[1] ?? null;
}

function getExistingAlternates(html) {
  return [...html.matchAll(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=["']([^"']+)["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/gi)]
    .map((match) => [match[1], match[2]]);
}

function setHtmlLanguage(html, locale) {
  const lang = locale.code;
  if (/<html\b[^>]*\blang=["'][^"']*["']/i.test(html)) {
    html = html.replace(/(<html\b[^>]*\blang=["'])[^"']*(["'])/i, `$1${lang}$2`);
  } else {
    html = html.replace(/<html\b/i, `<html lang="${lang}"`);
  }
  if (locale.rtl) {
    html = html.replace(/<html\b([^>]*)>/i, (tag) => /\bdir=/.test(tag)
      ? tag.replace(/\bdir=["'][^"']*["']/i, 'dir="rtl"')
      : tag.replace(/>$/, ' dir="rtl">'));
  }
  return html;
}

function localizedUrl(canonical, locale) {
  const url = new URL(canonical);
  const pathname = url.pathname === '/' ? '/' : url.pathname;
  url.pathname = `/${locale.code}${pathname === '/' ? '/' : pathname}`;
  url.search = '';
  url.hash = '';
  return url.toString();
}

function localizeInternalLinks(html, sourceCanonical, locale) {
  const sourceOrigin = new URL(sourceCanonical).origin;
  return html.replace(/\b(href|action)=("([^"]*)"|'([^']*)')/gi, (whole, attr, quoted, doubleValue, singleValue) => {
    const value = doubleValue ?? singleValue ?? '';
    if (!value || value.startsWith('#') || /^(mailto:|tel:|javascript:|data:)/i.test(value)) return whole;
    try {
      const target = new URL(value, sourceCanonical);
      if (target.origin !== sourceOrigin) return whole;
      if (/\.(?:css|js|mjs|png|jpe?g|gif|svg|webp|ico|pdf|xml|txt|json|woff2?|ttf|eot|mp4|webm)$/i.test(target.pathname)) return whole;
      if (/^\/(?:assets|images|fonts|api|_)/i.test(target.pathname)) return whole;
      if (!target.pathname.startsWith(`/${locale.code}/`)) {
        target.pathname = `/${locale.code}${target.pathname === '/' ? '/' : target.pathname}`;
      }
      const nextValue = target.toString();
      return `${attr}="${nextValue.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`;
    } catch {
      return whole;
    }
  });
}

function addAlternates(html, sourceCanonical, localeUrls, existingAlternates, localizedCanonical = null) {
  const canonical = localizedCanonical ?? sourceCanonical;
  const links = new Map();
  links.set('en', sourceCanonical);
  for (const [language, href] of existingAlternates) {
    if (language !== 'x-default') links.set(language, href);
  }
  for (const [code, href] of Object.entries(localeUrls)) links.set(code, href);
  links.set('x-default', sourceCanonical);

  const linkMarkup = [...links.entries()]
    .map(([language, href]) => `<link rel="alternate" hreflang="${language}" href="${href}" />`)
    .join('\n');

  html = html.replace(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=["'][^"']+["'])[^>]*>\s*/gi, '');
  const canonicalTag = /<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["'][^"']+["'])[^>]*>/i;
  if (localizedCanonical) {
    html = html.replace(canonicalTag, `<link rel="canonical" href="${canonical}" />`);
  }
  return html.replace(canonicalTag, (tag) => `${tag}\n${linkMarkup}`);
}

function setSocialCanonical(html, canonical) {
  return html.replace(/(<meta\b[^>]*\bproperty=["']og:url["'][^>]*\bcontent=["'])[^"']*(["'][^>]*>)/i, `$1${canonical}$2`);
}

async function translateBatch(locale, pages) {
  const body = new URLSearchParams();
  body.set('source', 'en');
  body.set('target', locale.code);
  body.set('format', 'html');
  for (const page of pages) body.append('q', page.html);

  let response;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    response = await fetch(`${API_URL}?key=${encodeURIComponent(API_KEY)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    if (response.ok) break;
    if (![429, 500, 502, 503, 504].includes(response.status) || attempt === 4) {
      const detail = await response.text();
      throw new Error(`Google Translation API ${response.status}: ${detail.slice(0, 500)}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 1000 * (2 ** attempt)));
  }

  const payload = await response.json();
  const translations = payload.data?.translations ?? [];
  if (translations.length !== pages.length) {
    throw new Error(`Translation response count mismatch for ${locale.code}: expected ${pages.length}, received ${translations.length}`);
  }
  return translations.map((item) => item.translatedText);
}

function makeBatches(pages) {
  const batches = [];
  let batch = [];
  let chars = 0;
  for (const page of pages) {
    const size = page.html.length;
    if (size > BATCH_CHAR_LIMIT) {
      console.warn(`Skipping oversized page (${size} chars): ${page.relativePath}`);
      continue;
    }
    if (batch.length && (batch.length >= BATCH_PAGE_LIMIT || chars + size > BATCH_CHAR_LIMIT)) {
      batches.push(batch);
      batch = [];
      chars = 0;
    }
    batch.push(page);
    chars += size;
  }
  if (batch.length) batches.push(batch);
  return batches;
}

async function runWithConcurrency(items, worker, limit) {
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      await worker(items[index], index);
    }
  });
  await Promise.all(workers);
}

if (!API_KEY) {
  console.log('Skipping multilingual page generation: GOOGLE_TRANSLATE_API_KEY is not configured.');
  process.exit(0);
}

const discoveredPages = getSourcePages().map((file) => {
  const html = fs.readFileSync(file, 'utf8');
  const canonical = getCanonical(html);
  return { file, html, canonical, relativePath: getRelativeOutputPath(file) };
}).filter((page) => page.canonical && /<\/head>/i.test(page.html));
const sourcePages = discoveredPages.filter((page) => page.html.length <= BATCH_CHAR_LIMIT);
const skippedPages = discoveredPages.length - sourcePages.length;
if (skippedPages) console.warn(`Skipping ${skippedPages} oversized HTML pages (> ${BATCH_CHAR_LIMIT} chars) to avoid broken translations.`);

if (!sourcePages.length) {
  console.log('No canonical HTML pages found for translation.');
  process.exit(0);
}

let translatedCount = 0;
for (const locale of LOCALES) {
  const batches = makeBatches(sourcePages);
  console.log(`Translating ${sourcePages.length} pages into ${locale.name} (${locale.code}) in ${batches.length} batches...`);
  await runWithConcurrency(batches, async (batch) => {
    const translated = await translateBatch(locale, batch);
    for (let index = 0; index < batch.length; index += 1) {
      const page = batch[index];
      const targetFile = path.join(PUBLIC_DIR, locale.code, page.relativePath);
      const targetCanonical = localizedUrl(page.canonical, locale);
      const localeUrls = Object.fromEntries(LOCALES.map((item) => [
        item.code,
        localizedUrl(page.canonical, item),
      ]));
      const existingAlternates = getExistingAlternates(page.html);
      let output = translated[index];
      output = setHtmlLanguage(output, locale);
      output = localizeInternalLinks(output, page.canonical, locale);
      output = setSocialCanonical(output, targetCanonical);
      output = addAlternates(output, page.canonical, localeUrls, existingAlternates, targetCanonical);
      fs.mkdirSync(path.dirname(targetFile), { recursive: true });
      fs.writeFileSync(targetFile, output);
      translatedCount += 1;
    }
  }, CONCURRENCY);
}

// Add reciprocal language references to the English source pages only after
// successful translation generation, so no hreflang points to missing pages.
for (const page of sourcePages) {
  let html = fs.readFileSync(page.file, 'utf8');
  const localeUrls = Object.fromEntries(LOCALES.map((locale) => [
    locale.code,
    localizedUrl(page.canonical, locale),
  ]));
  html = addAlternates(html, page.canonical, localeUrls, getExistingAlternates(html));
  fs.writeFileSync(page.file, html);
}

const sitemapFile = path.join(PUBLIC_DIR, 'sitemap.xml');
if (fs.existsSync(sitemapFile)) {
  let sitemap = fs.readFileSync(sitemapFile, 'utf8');
  const existingUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\\/loc>/gi)].map((match) => match[1]));
  const localizedEntries = [];
  for (const page of sourcePages) {
    for (const locale of LOCALES) {
      const url = localizedUrl(page.canonical, locale);
      if (!existingUrls.has(url)) localizedEntries.push(`<url><loc>${url}</loc></url>`);
    }
  }
  if (localizedEntries.length) {
    sitemap = sitemap.replace(/<\\/urlset>\\s*$/i, `${localizedEntries.join('\\n')}\\n</urlset>`);
    fs.writeFileSync(sitemapFile, sitemap);
  }
}

console.log(`Generated ${translatedCount} localized HTML pages across ${LOCALES.length} languages.`);
