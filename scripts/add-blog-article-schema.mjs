import fs from "node:fs";
import path from "node:path";

const targetDir = path.resolve(process.argv[2] || "public");
const baseUrl = "https://www.fjxstudio.com";
const sitemapPath = path.join(targetDir, "sitemap.xml");

function readJsonLd(html) {
  const blocks = [];
  const regex = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html))) {
    try { blocks.push({ data: JSON.parse(match[1]) }); } catch { /* preserve malformed blocks */ }
  }
  return blocks;
}
function collectNodes(value, predicate, found = []) {
  if (!value || typeof value !== "object") return found;
  if (Array.isArray(value)) { for (const item of value) collectNodes(item, predicate, found); return found; }
  if (predicate(value)) found.push(value);
  for (const [key, child] of Object.entries(value)) if (key !== "@context") collectNodes(child, predicate, found);
  return found;
}
function textOnly(value) {
  return String(value || "").replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ")
    .replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
}
function metaContent(html, key, attribute = "name") {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const attrMatch = tag.match(/\b(name|property)\s*=\s*["']([^"']+)["']/i);
    const contentMatch = tag.match(/\bcontent\s*=\s*["']([^"']*)["']/i);
    if (attrMatch && attrMatch[1].toLowerCase() === attribute.toLowerCase() &&
        attrMatch[2].toLowerCase() === key.toLowerCase()) return contentMatch?.[1] || "";
  }
  return "";
}
function canonical(html, fallback) {
  const tag = (html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i) || [])[0];
  const href = tag && (tag.match(/\bhref=["']([^"']+)["']/i) || [])[1];
  return href ? new URL(href, baseUrl).href : fallback;
}
function readSitemap() {
  if (!fs.existsSync(sitemapPath)) throw new Error("sitemap.xml is required for a complete blog/article audit.");
  const xml = fs.readFileSync(sitemapPath, "utf8"), map = new Map();
  for (const match of xml.matchAll(/<url>([\s\S]*?)<\/url>/gi)) {
    const loc = (match[1].match(/<loc>\s*([^<]+)\s*<\/loc>/i) || [])[1];
    if (!loc) continue;
    const lastmod = (match[1].match(/<lastmod>\s*([^<]+)\s*<\/lastmod>/i) || [])[1];
    map.set(new URL(loc.trim()).pathname, lastmod || null);
  }
  return map;
}
function dateFromMeta(meta) {
  const match = meta.match(/(?:published\s*)?([A-Z][a-z]+\s+\d{1,2},\s+\d{4})/i);
  if (!match) return null;
  const date = new Date(match[1]);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
}
function authorFromMeta(meta) {
  const match = meta.match(/(?:By\s+)?([^·|]+?)\s*[·|]\s*(?:Published\s*)?[A-Z][a-z]+\s+\d{1,2},\s+\d{4}/i);
  const name = match?.[1]?.trim();
  return name ? { "@type": "Organization", "name": name } : null;
}
function addJsonLd(html, schema) {
  return html.replace(/<\/head>/i, '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>\n</head>');
}

const pages = readSitemap();
const targets = [...pages.entries()].filter(([pathname]) =>
  /^\/blog\/[^/]+\/?$/.test(pathname) || pathname === "/blog/" || pathname === "/articles/"
);
let added = 0, preserved = 0, skipped = 0;
const changed = [];

for (const [pathname, lastmod] of targets) {
  const slug = pathname.replace(/^\/|\/$/g, "");
  const file = path.join(targetDir, slug, "index.html");
  if (!fs.existsSync(file)) { skipped++; continue; }
  const original = fs.readFileSync(file, "utf8");
  const h1 = (original.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
  const title = (original.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
  const description = metaContent(original, "description");
  if (!h1 || !title || !description) { skipped++; continue; }

  const pageUrl = canonical(original, baseUrl + pathname);
  const headline = textOnly(h1);
  const pageTitle = textOnly(title).replace(/\s*\|\s*FJX Studio$/i, "");
  const isBlogIndex = pathname === "/blog/";
  const isArticlesIndex = pathname === "/articles/";
  const blocks = readJsonLd(original);
  const existingTypes = blocks.flatMap(block => collectNodes(block.data, node => {
    const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
    return types.some(type => ["Article", "BlogPosting", "Blog", "CollectionPage"].includes(type));
  }));
  if (existingTypes.length) { preserved++; continue; }

  let schema;
  if (isBlogIndex) {
    schema = { "@context": "https://schema.org", "@type": "Blog", "@id": pageUrl + "#blog",
      "name": headline || pageTitle, "description": description, "url": pageUrl,
      "publisher": { "@id": "https://www.fjxstudio.com/#business" } };
  } else if (isArticlesIndex) {
    schema = { "@context": "https://schema.org", "@type": "CollectionPage", "@id": pageUrl + "#webpage",
      "name": headline || pageTitle, "description": description, "url": pageUrl,
      "publisher": { "@id": "https://www.fjxstudio.com/#business" } };
  } else {
    const main = (original.match(/<main\b[\s\S]*?<\/main>/i) || [null, original])[0];
    const metaLine = textOnly((main.match(/<p\b[^>]*class=["'][^"']*\bmeta\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i) || [])[1] || "");
    const datePublished = dateFromMeta(metaLine);
    const author = authorFromMeta(metaLine) || { "@type": "Organization", "name": "FJX Studio Editorial Team" };
    const image = metaContent(original, "og:image", "property");
    schema = { "@context": "https://schema.org", "@type": "BlogPosting",
      "@id": pageUrl.replace(/#.*$/, "") + "#article", "headline": headline || pageTitle,
      "description": description, "author": author,
      "publisher": { "@id": "https://www.fjxstudio.com/#business" },
      "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl }, "url": pageUrl,
      ...(datePublished ? { "datePublished": datePublished } : {}),
      ...(datePublished && lastmod && /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? { "dateModified": lastmod } : {}),
      ...(image ? { "image": image } : {}) };
  }
  const updated = addJsonLd(original, schema);
  if (updated !== original) { fs.writeFileSync(file, updated, "utf8"); added++; changed.push(pathname); }
}
console.log("[article-schema] Sitemap blog/article URLs checked: " + targets.length);
console.log("[article-schema] Added: " + added + "; existing Article/Blog schema preserved: " + preserved + "; missing page/metadata: " + skipped);
console.log("[article-schema] Existing homepage Organization schema was not modified.");
if (changed.length) console.log("[article-schema] Added schema to: " + changed.join(", "));
