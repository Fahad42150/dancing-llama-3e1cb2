import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const SITE_ORIGIN = 'https://www.fjxstudio.com';
const CHILD_SIZE = 1000;
const EXCLUDED_DIRS = new Set([
  '.git', 'node_modules', 'dist', 'src', 'scripts', '.github',
  'supabase', 'coverage', 'artifacts', '.vercel',
]);

function walk(dir, output = []) {
  if (!fs.existsSync(dir)) return output;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && EXCLUDED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, output);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) output.push(full);
  }
  return output;
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/gi, '&').replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>').trim();
}

function getLink(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const relValue = (tag.match(/\brel\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
    if (!relValue.toLowerCase().split(/\s+/).includes(rel)) continue;
    return decodeHtml((tag.match(/\bhref\s*=\s*["']([^"']+)["']/i) || [])[1] || '');
  }
  return '';
}

function robotsAllowIndexing(html) {
  const metas = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metas) {
    const name = (tag.match(/\bname\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
    if (!['robots', 'googlebot', 'bingbot'].includes(name.toLowerCase())) continue;
    const content = (tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
    if (/(?:^|[,\s])(?:noindex|none)(?:$|[,\s])/i.test(content)) return false;
  }
  return true;
}

function normalizeDate(value) {
  const match = String(value || '').match(/^(\d{4}-\d{2}-\d{2})/);
  if (!match) return '';
  const date = new Date(match[1] + 'T00:00:00Z');
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== match[1] ? '' : match[1];
}

function metadataModifiedDate(html) {
  const candidates = [];
  const modifiedMeta = html.match(/<meta\b[^>]*(?:property|name)\s*=\s*["'](?:article:modified_time|last-modified)["'][^>]*>/gi) || [];
  for (const tag of modifiedMeta) {
    const value = (tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i) || [])[1];
    if (value) candidates.push(value);
  }
  for (const match of html.matchAll(/"dateModified"\s*:\s*"([^"]+)"/gi)) candidates.push(match[1]);
  return candidates.map(normalizeDate).filter(Boolean).sort().at(-1) || '';
}

function gitModifiedDates() {
  try {
    const log = execFileSync('git', ['log', '--format=__COMMIT__:%cs', '--name-only', '--all'], {
      cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    });
    const dates = new Map();
    let currentDate = '';
    for (const line of log.split(/\r?\n/)) {
      if (line.startsWith('__COMMIT__:')) {
        currentDate = normalizeDate(line.slice('__COMMIT__:'.length));
      } else if (line.trim() && currentDate && !dates.has(line.trim())) {
        dates.set(line.trim().replace(/\\/g, '/'), currentDate);
      }
    }
    return dates;
  } catch {
    return new Map();
  }
}

function redirectedPaths() {
  const paths = new Set();
  const add = (from, status) => {
    if (!from || !status || status === '200') return;
    paths.add(from);
  };

  const redirectsFile = path.join(PUBLIC_DIR, '_redirects');
  if (fs.existsSync(redirectsFile)) {
    for (const line of fs.readFileSync(redirectsFile, 'utf8').split(/\r?\n/)) {
      const fields = line.trim().split(/\s+/);
      if (fields.length >= 3) add(fields[0], fields[2].replace(/!$/, ''));
    }
  }

  const netlify = path.join(ROOT, 'netlify.toml');
  if (fs.existsSync(netlify)) {
    const content = fs.readFileSync(netlify, 'utf8');
    for (const block of content.split(/\[\[redirects\]\]/i).slice(1)) {
      const from = (block.match(/^\s*from\s*=\s*["']([^"']+)["']/m) || [])[1];
      const status = (block.match(/^\s*status\s*=\s*["']?(\d{3})/m) || [])[1] || '301';
      add(from, status);
    }
  }
  return paths;
}

function matchesRedirect(urlPath, rules) {
  for (const rule of rules) {
    if (rule === urlPath) return true;
    if (rule.includes('*')) {
      const escaped = rule.split('*').map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*');
      if (new RegExp('^' + escaped + '$').test(urlPath)) return true;
    }
  }
  return false;
}

function xmlEscape(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function makeUrlEntry(item) {
  return '  <url>\n    <loc>' + xmlEscape(item.url) + '</loc>' +
    (item.lastmod ? '\n    <lastmod>' + item.lastmod + '</lastmod>' : '') +
    '\n  </url>';
}

function validateXml(xml, label) {
  if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    throw new Error(label + ' is missing its XML declaration.');
  }
  if ((xml.match(/<urlset\b/g) || []).length !== 1 ||
      !/<urlset\b[^>]*>[\s\S]*<\/urlset>\s*$/.test(xml)) {
    throw new Error(label + ' is not a well-formed URL set.');
  }
  if (/<(?:changefreq|priority)>/i.test(xml)) {
    throw new Error(label + ' contains deprecated changefreq or priority fields.');
  }
  for (const value of xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)) {
    if (!normalizeDate(value[1])) throw new Error(label + ' contains an invalid lastmod: ' + value[1]);
  }
}

const gitDates = gitModifiedDates();
const redirects = redirectedPaths();
const htmlFiles = [...new Set(walk(ROOT))];
const byCanonical = new Map();
let skipped = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  if (!robotsAllowIndexing(html)) { skipped++; continue; }
  const canonical = getLink(html, 'canonical');
  if (!canonical) { skipped++; continue; }

  let parsed;
  try { parsed = new URL(canonical); } catch { skipped++; continue; }
  if (parsed.origin !== SITE_ORIGIN || parsed.search || parsed.hash) { skipped++; continue; }
  if (!parsed.pathname.startsWith('/') || matchesRedirect(parsed.pathname, redirects)) { skipped++; continue; }

  const relative = path.relative(ROOT, file).split(path.sep).join('/');
  const lastmod = gitDates.get(relative) || metadataModifiedDate(html);
  const existing = byCanonical.get(parsed.href);
  if (!existing || (!existing.lastmod && lastmod)) {
    byCanonical.set(parsed.href, { url: parsed.href, lastmod });
  }
}

const entries = [...byCanonical.values()].sort((a, b) => a.url.localeCompare(b.url));
if (!entries.length) throw new Error('No canonical, indexable pages were found; refusing to write an empty sitemap.');

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
const childNames = [];
for (let offset = 0; offset < entries.length; offset += CHILD_SIZE) {
  const index = Math.floor(offset / CHILD_SIZE) + 1;
  const name = 'sitemap-' + index + '.xml';
  childNames.push(name);
  const childEntries = entries.slice(offset, offset + CHILD_SIZE);
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    childEntries.map(makeUrlEntry).join('\n') + '\n</urlset>\n';
  validateXml(xml, name);
  fs.writeFileSync(path.join(PUBLIC_DIR, name), xml);
}

for (const name of fs.readdirSync(PUBLIC_DIR)) {
  if (/^sitemap-\d+\.xml$/i.test(name) && !childNames.includes(name)) {
    fs.rmSync(path.join(PUBLIC_DIR, name));
  }
}

const indexXml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  childNames.map((name) => '  <sitemap>\n    <loc>' + SITE_ORIGIN + '/' + name +
    '</loc>\n  </sitemap>').join('\n') + '\n</sitemapindex>\n';

if (!/<sitemapindex\b[^>]*>[\s\S]*<\/sitemapindex>\s*$/.test(indexXml)) {
  throw new Error('Generated sitemap index is invalid.');
}
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap_index.xml'), indexXml);
// Keep the established sitemap.xml endpoint working as an identical index document.
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), indexXml);

const allUrls = [];
for (const name of childNames) {
  const xml = fs.readFileSync(path.join(PUBLIC_DIR, name), 'utf8');
  validateXml(xml, name);
  allUrls.push(...[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]));
}
if (allUrls.length !== entries.length || new Set(allUrls).size !== allUrls.length) {
  throw new Error('Sitemap validation failed: URL count mismatch or duplicate canonical URLs.');
}
console.log('[sitemap] Generated ' + entries.length + ' unique canonical, indexable URLs across ' +
  childNames.length + ' child sitemap(s); ' + skipped + ' non-indexable or non-canonical HTML files skipped.');
console.log('[sitemap] ' + entries.filter((item) => item.lastmod).length +
  ' URLs have a verified content-modification date; ' +
  entries.filter((item) => !item.lastmod).length + ' omit lastmod because no reliable date is available.');
