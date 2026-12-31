import fs from "node:fs";
import path from "node:path";

const targetDir = path.resolve(process.argv[2] || "public");
const homepagePath = path.resolve("index.html");
const baseUrl = "https://www.fjxstudio.com";
const excludedPaths = [
  /^\/$/, /^\/services\/?$/, /^\/reviews(?:\/|$)/, /^\/pricing(?:\/|$)/,
  /^\/packages?(?:\/|$)/, /^\/blog(?:\/|$)/, /^\/portfolio(?:\/|$)/,
  /^\/about(?:-us)?\/?$/, /^\/contact(?:\/|$)/, /^\/team\/?$/,
  /^\/privacy-policy\/?$/, /^\/refund-policy\/?$/, /^\/terms(?:\/|$)/,
  /^\/video-watch(?:\/|$)/
];
const stopWords = new Set([
  "and", "for", "the", "with", "from", "into", "your", "our", "service",
  "services", "support", "management", "business", "online", "remote",
  "usa", "canada", "united", "states", "america", "assistance"
]);

function readJsonLd(html) {
  const blocks = [];
  const regex = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html))) {
    try { blocks.push({ raw: match[0], data: JSON.parse(match[1]), index: match.index }); }
    catch { /* Malformed blocks are preserved; valid Service blocks are handled separately. */ }
  }
  return blocks;
}

function collectNodes(value, predicate, found = []) {
  if (!value || typeof value !== "object") return found;
  if (Array.isArray(value)) {
    for (const item of value) collectNodes(item, predicate, found);
    return found;
  }
  if (predicate(value)) found.push(value);
  for (const [key, child] of Object.entries(value)) {
    if (key !== "@context") collectNodes(child, predicate, found);
  }
  return found;
}

function textOnly(value) {
  return String(value || "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer\b[\s\S]*?<\/footer>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ")
    .replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"')
    .replace(/\s+/g, " ").trim();
}

function getMeta(html, key) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    if ((tag.match(/\bname=["']([^"']+)["']/i) || [])[1]?.toLowerCase() !== key.toLowerCase()) continue;
    return (tag.match(/\bcontent=["']([^"']*)["']/i) || [])[1] || "";
  }
  return "";
}

function getCanonical(html, fallback) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of tags) {
    if (!/\brel=["']canonical["']/i.test(tag)) continue;
    const href = (tag.match(/\bhref=["']([^"']+)["']/i) || [])[1];
    if (href) return new URL(href, baseUrl).href;
  }
  return fallback;
}

function getH1(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  return match ? textOnly(match[1]) : "";
}

function tokens(value) {
  return new Set(String(value || "").toLowerCase().replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ").split(/\s+/)
    .filter(token => token.length > 2 && !stopWords.has(token)));
}

function relevantTopics(knowledge, sourceText) {
  const source = tokens(sourceText);
  const scored = knowledge.map(topic => {
    const words = [...tokens(topic)];
    const hits = words.filter(word => source.has(word)).length;
    return { topic, score: words.length ? hits / words.length : 0, hits };
  }).filter(item => item.hits > 0)
    .sort((a, b) => b.score - a.score || b.hits - a.hits);
  const strong = scored.filter(item => item.score >= (tokens(item.topic).size <= 2 ? 1 : 0.5));
  return (strong.length ? strong : scored.slice(0, 3)).slice(0, 15).map(item => item.topic);
}

function walkSitemapPages() {
  const sitemapPath = path.join(targetDir, "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) throw new Error("Cannot audit all service pages: sitemap.xml is missing from " + targetDir);
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const urls = [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(match => match[1].trim());
  const pages = [];
  for (const url of urls) {
    const parsed = new URL(url);
    if (parsed.hostname !== "www.fjxstudio.com" && parsed.hostname !== "fjxstudio.com") continue;
    const pathname = decodeURIComponent(parsed.pathname).replace(/\/+/g, "/");
    if (excludedPaths.some(pattern => pattern.test(pathname))) continue;
    const clean = pathname.replace(/^\/|\/$/g, "");
    const file = path.join(targetDir, clean, "index.html");
    if (fs.existsSync(file)) pages.push({ file, pathname, url });
  }
  return pages;
}

if (!fs.existsSync(homepagePath)) throw new Error("Root index.html is required as the read-only Organization schema source.");
const homepage = fs.readFileSync(homepagePath, "utf8");
const homepageBlocks = readJsonLd(homepage);
const organization = homepageBlocks.flatMap(block => collectNodes(block.data, node =>
  (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).includes("Organization")
))[0];
if (!organization) throw new Error("Existing Organization schema not found; no service-page changes were made.");

const countryNames = new Set(["United States", "Canada"]);
const areaServed = (organization.areaServed || []).filter(area =>
  (area["@type"] === "Country" && countryNames.has(area.name)) ||
  (area["@type"] === "AdministrativeArea" && countryNames.has(area.containedInPlace?.name))
);
for (const country of countryNames) {
  if (!areaServed.some(area => area["@type"] === "Country" && area.name === country)) {
    throw new Error("Existing Organization schema is missing the " + country + " country entry.");
  }
}
const knowledge = Array.isArray(organization.knowsAbout) ? organization.knowsAbout : [];
const pages = walkSitemapPages();
let added = 0, updated = 0, alreadyCorrect = 0, skipped = 0;
const changed = [];

for (const page of pages) {
  const original = fs.readFileSync(page.file, "utf8");
  let html = original;
  const h1 = getH1(html);
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const pageTitle = titleMatch ? textOnly(titleMatch[1]) : "";
  const description = getMeta(html, "description").replace(/&amp;/g, "&").trim();
  if (!h1 || !pageTitle || !description) { skipped++; continue; }

  const canonical = getCanonical(html, page.url);
  const main = (html.match(/<main\b[\s\S]*?<\/main>/i) || [null, html])[0];
  const pageText = textOnly(main).slice(0, 16000);
  const topics = relevantTopics(knowledge, [pageTitle, h1, description, pageText].join(" "));
  const blocks = readJsonLd(html);
  const serviceNodes = blocks.flatMap(block => collectNodes(block.data, node =>
    (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).includes("Service")
  ));

  if (serviceNodes.length) {
    let touched = false;
    for (const node of serviceNodes) {
      const existingAreas = Array.isArray(node.areaServed) ? node.areaServed : node.areaServed ? [node.areaServed] : [];
      const names = new Set(existingAreas.map(item => typeof item === "string" ? item : item.name));
      const mergedAreas = [...existingAreas];
      for (const area of areaServed) if (!names.has(area.name)) mergedAreas.push(area);
      if (JSON.stringify(node.areaServed || []) !== JSON.stringify(mergedAreas)) {
        node.areaServed = mergedAreas;
        touched = true;
      }

      // knowsAbout is an Organization property, not a Service property.
      // Attach page-relevant topics to the provider Organization entity instead.
      if (topics.length) {
        const provider = node.provider && typeof node.provider === "object" && !Array.isArray(node.provider)
          ? node.provider
          : { "@type": "Organization", "@id": "https://www.fjxstudio.com/#business" };
        if (!provider["@type"]) provider["@type"] = "Organization";
        if (!provider["@id"]) provider["@id"] = "https://www.fjxstudio.com/#business";
        if (!provider.name) provider.name = organization.name || "FJX Studio";
        if (!provider.url) provider.url = organization.url || baseUrl + "/";
        const existingTopics = Array.isArray(provider.knowsAbout) ? provider.knowsAbout : provider.knowsAbout ? [provider.knowsAbout] : [];
        const topicNames = new Set(existingTopics.map(item => typeof item === "string" ? item : item.name));
        const mergedTopics = [...existingTopics];
        for (const topic of topics) if (!topicNames.has(topic)) mergedTopics.push(topic);
        if (JSON.stringify(provider.knowsAbout || []) !== JSON.stringify(mergedTopics) || node.provider !== provider) {
          provider.knowsAbout = mergedTopics;
          node.provider = provider;
          touched = true;
        }
      }
      // Remove the invalid property if an earlier generator placed it on Service.
      if (Object.prototype.hasOwnProperty.call(node, "knowsAbout")) {
        delete node.knowsAbout;
        touched = true;
      }
      if (!node.name) { node.name = h1; touched = true; }
      if (!node.serviceType) { node.serviceType = h1; touched = true; }
      if (!node.description) { node.description = description; touched = true; }
      if (!node.url) { node.url = canonical; touched = true; }
      if (!node.provider) { node.provider = { "@id": "https://www.fjxstudio.com/#business" }; touched = true; }
    }

    if (touched) {
      // Serialize the JSON-LD block containing Service nodes. Other graph nodes,
      // including Organization nodes, retain their original property values.
      const block = blocks.find(item => collectNodes(item.data, node => serviceNodes.includes(node)).length);
      html = html.slice(0, block.index) +
        '<script type="application/ld+json">' + JSON.stringify(block.data) + '</script>' +
        html.slice(block.index + block.raw.length);
      updated++;
      changed.push(page.pathname);
    } else alreadyCorrect++;
  } else {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": canonical.replace(/#.*$/, "") + "#service",
      "name": h1,
      "serviceType": h1,
      "description": description,
      "url": canonical,
      "provider": {
        "@type": "Organization",
        "@id": "https://www.fjxstudio.com/#business",
        "name": organization.name || "FJX Studio",
        "url": organization.url || baseUrl + "/",
        ...(topics.length ? { "knowsAbout": topics } : {})
      },
      "areaServed": areaServed
    };
    const tag = '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>';
    html = html.replace(/<\/head>/i, tag + "\n</head>");
    added++;
    changed.push(page.pathname);
  }

  if (html !== original) fs.writeFileSync(page.file, html, "utf8");
}

console.log("[service-schema] Sitemap service-page audit target: " + targetDir);
console.log("[service-schema] Sitemap service pages found: " + pages.length);
console.log("[service-schema] Added: " + added + "; updated existing Service schema: " + updated +
  "; already correct: " + alreadyCorrect + "; skipped due to missing page metadata: " + skipped);
console.log("[service-schema] Existing homepage Organization schema was read-only; index.html was not modified.");
if (changed.length) console.log("[service-schema] Changed page paths (" + changed.length + "): " + changed.join(", "));
