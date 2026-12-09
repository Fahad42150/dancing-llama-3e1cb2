import fs from "node:fs";
import path from "node:path";
const config = JSON.parse(fs.readFileSync(new URL("./europe-localization-config.json", import.meta.url), "utf8"));

const ROOT = path.resolve("public");
const SITEMAP = path.join(ROOT, "sitemap.xml");
const today = new Date().toISOString().slice(0, 10);
let clusters = 0;
let localizedPages = 0;
let sitemap = fs.readFileSync(SITEMAP, "utf8");

function pagePath(country, locale, service) {
  return path.join(ROOT, "europe", country, ...(locale ? [locale] : []), service, "index.html");
}
function pageUrl(country, locale, service) {
  return config.origin + "/europe/" + country + "/" + (locale ? locale + "/" : "") + service + "/";
}
function writeAlternates(file, links) {
  let html = fs.readFileSync(file, "utf8");
  const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i);
  if (!canonical || !/<\/head>/i.test(html)) throw new Error("Missing canonical or </head> in " + file);
  const tags = links.map(([locale, url]) => '<link rel="alternate" hreflang="' + locale + '" href="' + url + '" />').join("\n");
  html = html.replace(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=["'][^"']+["'])[^>]*>\s*/gi, "");
  const currentCanonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i);
  html = html.replace(currentCanonical[0], currentCanonical[0] + "\n" + tags);
  fs.writeFileSync(file, html);
}
for (const [country, locales] of Object.entries(config.countries)) {
  for (const service of config.services) {
    const englishFile = pagePath(country, null, service);
    if (!fs.existsSync(englishFile)) continue;
    const englishUrl = pageUrl(country, null, service);
    const available = locales.filter(locale => fs.existsSync(pagePath(country, locale, service)));
    if (available.length === 0) continue;
    const links = [["en", englishUrl], ...available.map(locale => [locale, pageUrl(country, locale, service)]), ["x-default", englishUrl]];
    writeAlternates(englishFile, links);
    for (const locale of available) {
      const file = pagePath(country, locale, service);
      const html = fs.readFileSync(file, "utf8");
      const lang = html.match(/<html\b[^>]*\blang=["']([^"']+)["']/i)?.[1];
      if (lang !== locale) throw new Error("Expected <html lang=\"" + locale + "\"> in " + file + "; found " + (lang || "no lang attribute"));
      const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i)?.[1];
      if (canonical !== pageUrl(country, locale, service)) throw new Error("Localized canonical mismatch in " + file);
      writeAlternates(file, links);
      localizedPages++;
      const loc = pageUrl(country, locale, service);
      if (!sitemap.includes("<loc>" + loc + "</loc>")) {
        sitemap = sitemap.replace("</urlset>", "<url><loc>" + loc + "</loc><lastmod>" + today + "</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>\n</urlset>");
      }
    }
    clusters++;
  }
}
fs.writeFileSync(SITEMAP, sitemap, "utf8");
console.log("[europe-hreflang] " + clusters + " reciprocal language clusters; " + localizedPages + " translated pages validated.");
