import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const PYTHON = process.env.PYTHON ?? 'python3';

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
  return sourceFile.startsWith(PUBLIC_DIR + path.sep)
    ? path.relative(PUBLIC_DIR, sourceFile)
    : path.basename(sourceFile);
}

function getCanonical(html) {
  return html.match(/<link\\b(?=[^>]*\\brel=["']canonical["'])(?=[^>]*\\bhref=["']([^"']+)["'])[^>]*>/i)?.[1] ?? null;
}

function getExistingAlternates(html) {
  return [...html.matchAll(/<link\\b(?=[^>]*\\brel=["']alternate["'])(?=[^>]*\\bhreflang=["']([^"']+)["'])(?=[^>]*\\bhref=["']([^"']+)["'])[^>]*>/gi)]
    .map((match) => [match[1], match[2]]);
}

function setHtmlLanguage(html, locale) {
  const lang = locale.code;
  if (/<html\\b[^>]*\\blang=["'][^"']*["']/i.test(html)) {
    html = html.replace(/(<html\\b[^>]*\\blang=["'])[^"']*(["'])/i, `$1${lang}$2`);
  } else {
    html = html.replace(/<html\\b/i, `<html lang="${lang}"`);
  }
  if (locale.rtl) {
    html = html.replace(/<html\\b([^>]*)>/i, (tag) => /\\bdir=/.test(tag)
      ? tag.replace(/\\bdir=["'][^"']*["']/i, 'dir="rtl"')
      : tag.replace(/>$/, ' dir="rtl">'));
  }
  return html;
}

function localizedUrl(canonical, locale) {
  const url = new URL(canonical);
  const pathname = url.pathname;
  url.pathname = `/${locale.code}${pathname === '/' ? '/' : pathname}`;
  url.search = '';
  url.hash = '';
  return url.toString();
}

function localizeInternalLinks(html, sourceCanonical, locale) {
  const sourceOrigin = new URL(sourceCanonical).origin;
  return html.replace(/\\b(href|action)=("|')([^"']*)\\2/gi, (whole, attr, quote, value) => {
    if (!value || value.startsWith('#') || /^(mailto:|tel:|javascript:|data:)/i.test(value)) return whole;
    try {
      const target = new URL(value, sourceCanonical);
      if (target.origin !== sourceOrigin) return whole;
      if (/\\.(?:css|js|mjs|png|jpe?g|gif|svg|webp|ico|pdf|xml|txt|json|woff2?|ttf|eot|mp4|webm)$/i.test(target.pathname)) return whole;
      if (/^\\/(?:assets|images|fonts|api|_)/i.test(target.pathname)) return whole;
      if (!target.pathname.startsWith(`/${locale.code}/`)) {
        target.pathname = `/${locale.code}${target.pathname === '/' ? '/' : target.pathname}`;
      }
      const nextValue = target.toString().replace(/&/g, '&amp;').replace(/"/g, '&quot;');
      return `${attr}="${nextValue}"`;
    } catch {
      return whole;
    }
  });
}

function addAlternates(html, sourceCanonical, localeUrls, existingAlternates, localizedCanonical = null) {
  const canonical = localizedCanonical ?? sourceCanonical;
  const links = new Map([['en', sourceCanonical]]);
  for (const [language, href] of existingAlternates) {
    if (language !== 'x-default') links.set(language, href);
  }
  for (const [code, href] of Object.entries(localeUrls)) links.set(code, href);
  links.set('x-default', sourceCanonical);

  const linkMarkup = [...links.entries()]
    .map(([language, href]) => `<link rel="alternate" hreflang="${language}" href="${href}" />`)
    .join('\\n');
  html = html.replace(/<link\\b(?=[^>]*\\brel=["']alternate["'])(?=[^>]*\\bhreflang=["'][^"']+["'])[^>]*>\\s*/gi, '');
  const canonicalTag = /<link\\b(?=[^>]*\\brel=["']canonical["'])(?=[^>]*\\bhref=["'][^"']+["'])[^>]*>/i;
  if (localizedCanonical) html = html.replace(canonicalTag, `<link rel="canonical" href="${canonical}" />`);
  return html.replace(canonicalTag, (tag) => `${tag}\\n${linkMarkup}`);
}

function setSocialCanonical(html, canonical) {
  return html.replace(/(<meta\\b[^>]*\\bproperty=["']og:url["'][^>]*\\bcontent=["'])[^"']*(["'][^>]*>)/i, `$1${canonical}$2`);
}

function translateWithArgos(locale, pages) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fjx-argos-'));
  const inputPath = path.join(tempDir, 'input.json');
  const outputPath = path.join(tempDir, 'output.json');
  fs.writeFileSync(inputPath, JSON.stringify(pages.map(({ html }) => html)));
  try {
    const result = spawnSync(PYTHON, [
      path.join(ROOT, 'scripts', 'translate-with-argos.py'),
      '--target', locale.code,
      '--input', inputPath,
      '--output', outputPath,
    ], { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`Argos translation failed for ${locale.code} (exit ${result.status}).`);
    const translated = JSON.parse(fs.readFileSync(outputPath, 'utf8'));
    if (!Array.isArray(translated) || translated.length !== pages.length) {
      throw new Error(`Translation result count mismatch for ${locale.code}.`);
    }
    return translated;
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

const discoveredPages = getSourcePages().map((file) => {
  const html = fs.readFileSync(file, 'utf8');
  return { file, html, canonical: getCanonical(html), relativePath: getRelativeOutputPath(file) };
}).filter((page) => page.canonical && /<\\/head>/i.test(page.html));

if (!discoveredPages.length) {
  console.log('No canonical HTML pages found for offline translation.');
  process.exit(0);
}

console.log(`Preparing ${discoveredPages.length} HTML pages for offline Argos translation.`);
let translatedCount = 0;
for (const locale of LOCALES) {
  console.log(`Translating into ${locale.name} (${locale.code}) using local Argos models...`);
  const translated = translateWithArgos(locale, discoveredPages);
  for (let index = 0; index < discoveredPages.length; index += 1) {
    const page = discoveredPages[index];
    const targetFile = path.join(PUBLIC_DIR, locale.code, page.relativePath);
    const targetCanonical = localizedUrl(page.canonical, locale);
    const localeUrls = Object.fromEntries(LOCALES.map((item) => [
      item.code, localizedUrl(page.canonical, item),
    ]));
    let output = translated[index];
    output = setHtmlLanguage(output, locale);
    output = localizeInternalLinks(output, page.canonical, locale);
    output = setSocialCanonical(output, targetCanonical);
    output = addAlternates(output, page.canonical, localeUrls, getExistingAlternates(page.html), targetCanonical);
    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, output);
    translatedCount += 1;
  }
}

// Add reciprocal hreflang references to English pages only after all locale
// pages have been generated successfully.
for (const page of discoveredPages) {
  const localeUrls = Object.fromEntries(LOCALES.map((locale) => [
    locale.code, localizedUrl(page.canonical, locale),
  ]));
  const html = addAlternates(
    fs.readFileSync(page.file, 'utf8'),
    page.canonical,
    localeUrls,
    getExistingAlternates(page.html),
  );
  fs.writeFileSync(page.file, html);
}

const sitemapFile = path.join(PUBLIC_DIR, 'sitemap.xml');
if (fs.existsSync(sitemapFile)) {
  let sitemap = fs.readFileSync(sitemapFile, 'utf8');
  const existingUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\\/loc>/gi)].map((match) => match[1]));
  const localizedEntries = [];
  for (const page of discoveredPages) {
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

console.log(`Generated ${translatedCount} localized HTML pages across ${LOCALES.length} languages with local Argos models.`);
