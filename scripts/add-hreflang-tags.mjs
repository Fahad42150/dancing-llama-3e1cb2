import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const homepage = 'https://www.fjxstudio.com/';
const usaPage = 'https://www.fjxstudio.com/virtual-assistant-usa/';
const canadaPage = 'https://www.fjxstudio.com/virtual-assistant-canada/';

const canadianRegions = new Set([
  'alberta', 'british-columbia', 'manitoba', 'new-brunswick',
  'newfoundland-and-labrador', 'northwest-territories', 'nova-scotia',
  'nunavut', 'ontario', 'prince-edward-island', 'quebec', 'saskatchewan', 'yukon',
]);
const europeCountryCodes = new Map([
  ['albania', 'AL'], ['andorra', 'AD'], ['austria', 'AT'], ['belarus', 'BY'],
  ['belgium', 'BE'], ['bosnia-and-herzegovina', 'BA'], ['bulgaria', 'BG'],
  ['croatia', 'HR'], ['czechia', 'CZ'], ['denmark', 'DK'], ['estonia', 'EE'],
  ['finland', 'FI'], ['france', 'FR'], ['germany', 'DE'], ['greece', 'GR'],
  ['hungary', 'HU'], ['iceland', 'IS'], ['ireland', 'IE'], ['italy', 'IT'],
  ['latvia', 'LV'], ['liechtenstein', 'LI'], ['lithuania', 'LT'],
  ['luxembourg', 'LU'], ['malta', 'MT'], ['moldova', 'MD'], ['monaco', 'MC'],
  ['montenegro', 'ME'], ['netherlands', 'NL'], ['north-macedonia', 'MK'],
  ['norway', 'NO'], ['poland', 'PL'], ['portugal', 'PT'], ['romania', 'RO'],
  ['russia', 'RU'], ['san-marino', 'SM'], ['serbia', 'RS'], ['slovakia', 'SK'],
  ['slovenia', 'SI'], ['spain', 'ES'], ['sweden', 'SE'], ['switzerland', 'CH'],
  ['ukraine', 'UA'], ['united-kingdom', 'GB'], ['vatican-city', 'VA'],
]);

const usRegions = new Set([
  'alabama', 'alaska', 'arizona', 'arkansas', 'california', 'colorado',
  'connecticut', 'delaware', 'district-of-columbia', 'florida', 'georgia',
  'hawaii', 'idaho', 'illinois', 'indiana', 'iowa', 'kansas', 'kentucky',
  'louisiana', 'maine', 'maryland', 'massachusetts', 'michigan', 'minnesota',
  'mississippi', 'missouri', 'montana', 'nebraska', 'nevada', 'new-hampshire',
  'new-jersey', 'new-mexico', 'new-york', 'north-carolina', 'north-dakota',
  'ohio', 'oklahoma', 'oregon', 'pennsylvania', 'rhode-island',
  'south-carolina', 'south-dakota', 'tennessee', 'texas', 'utah', 'vermont',
  'virginia', 'washington', 'west-virginia', 'wisconsin', 'wyoming',
]);

function collectHtml(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectHtml(full);
    return entry.isFile() && entry.name.toLowerCase().endsWith('.html') ? [full] : [];
  });
}

function getMarket(relativePath) {
  const normalized = relativePath.split(path.sep).join('/').toLowerCase();
  const parts = normalized.split('/');
  const serviceAreasIndex = parts.indexOf('service-areas');
  if (serviceAreasIndex >= 0) {
    const region = parts[serviceAreasIndex + 1];
    if (canadianRegions.has(region)) return 'CA';
    if (usRegions.has(region)) return 'US';
  }

  if (normalized === 'virtual-assistant-usa/index.html' ||
      normalized === 'usa-service-areas/index.html' ||
      /(^|\/)[^/]*(?:-usa|usa-)[^/]*\/index\.html$/.test(normalized) ||
      normalized.includes('freelancer-in-usa') ||
      normalized.includes('image-design-services-usa') ||
      normalized.includes('usa-ecommerce')) return 'US';

  if (normalized === 'virtual-assistant-canada/index.html' ||
      normalized === 'canada-service-areas/index.html' ||
      /(^|\/)[^/]*(?:-canada|canada-)[^/]*\/index\.html$/.test(normalized)) return 'CA';

  return 'BOTH';
}

function desiredLinks(relativePath, canonical) {
  const normalized = relativePath.split(path.sep).join('/').toLowerCase();
  const europeMatch = normalized.match(/^europe\/([^/]+)\/([^/]+)\/index\.html$/);
  if (europeMatch) {
    const serviceSlug = europeMatch[2];
    const regionalAlternates = [];
    for (const [countrySlug, countryCode] of europeCountryCodes) {
      const sibling = path.join(publicDir, 'europe', countrySlug, serviceSlug, 'index.html');
      if (fs.existsSync(sibling)) {
        regionalAlternates.push([
          'en-' + countryCode,
          'https://www.fjxstudio.com/europe/' + countrySlug + '/' + serviceSlug + '/',
        ]);
      }
    }
    if (!regionalAlternates.some(([, href]) => href === canonical)) {
      const countryCode = europeCountryCodes.get(europeMatch[1]);
      if (countryCode) regionalAlternates.push(['en-' + countryCode, canonical]);
    }
    return [...regionalAlternates, ['x-default', canonical]];
  }

  if (normalized === 'index.html') {
    return [
      ['en-US', usaPage],
      ['en-CA', canadaPage],
      ['x-default', homepage],
    ];
  }
  if (normalized === 'virtual-assistant-usa/index.html' ||
      normalized === 'virtual-assistant-canada/index.html') {
    return [
      ['en-US', usaPage],
      ['en-CA', canadaPage],
      ['x-default', homepage],
    ];
  }

  const market = getMarket(relativePath);
  if (market === 'US') return [['en-US', canonical], ['x-default', canonical]];
  if (market === 'CA') return [['en-CA', canonical], ['x-default', canonical]];
  return [
    ['en', canonical],
    ['x-default', canonical],
  ];
}

function updateFile(file) {
  let html = fs.readFileSync(file, 'utf8');
  const canonicalMatch = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i);
  if (!canonicalMatch || !/<\/head>/i.test(html)) return false;

  const relativePath = path.relative(publicDir, file);
  const canonical = canonicalMatch[1];
  const links = desiredLinks(relativePath, canonical)
    .map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}" />`)
    .join('\n');

  html = html.replace(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=["'][^"']+["'])[^>]*>\s*/gi, '');
  const freshCanonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i);
  if (!freshCanonical) return false;
  html = html.replace(freshCanonical[0], `${freshCanonical[0]}
${links}`);
  fs.writeFileSync(file, html);
  return true;
}

let updated = 0;
const rootHtmlFiles = fs.readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.html') && entry.name !== 'index.html' && !/^yandex_|^cd91a0d7e7a6ba0e/i.test(entry.name))
  .map((entry) => path.join(root, entry.name));
const externalHtmlFiles = ['packages', 'portfolio', 'privacy-policy', 'usa-canada-team-store-setup-management']
  .flatMap((directory) => collectHtml(path.join(root, directory)));
const htmlFiles = [...rootHtmlFiles, ...externalHtmlFiles, ...collectHtml(publicDir)];
for (const file of htmlFiles) {
  if (fs.existsSync(file) && updateFile(file)) updated += 1;
}
console.log(`Added/normalized hreflang tags on ${updated} canonical HTML pages.`);
