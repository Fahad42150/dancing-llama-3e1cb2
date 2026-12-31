import fs from "node:fs";
import path from "node:path";

const targetDir = path.resolve(process.argv[2] || "public");
const siteRoot = path.resolve(".");
const homepagePath = path.join(siteRoot, "index.html");
const baseUrl = "https://www.fjxstudio.com";
const excludedSegments = new Set([
  "about-us", "services", "contact", "reviews", "team", "pricing",
  "pricing-packages", "packages", "privacy-policy", "refund-policy",
  "terms", "blog", "blogs", "articles", "portfolio", "video-watch"
]);
const stopWords = new Set([
  "and", "for", "the", "with", "from", "into", "your", "our", "service",
  "services", "support", "management", "business", "online", "remote",
  "usa", "canada", "united", "states", "america", "assistance"
]);

function readJsonLd(html) {
  const blocks = [];
  const regex = /<script\\b[^>]*type=["']application\\/ld\\+json["'][^>]*>([\\s\\S]*?)<\\/script>/gi;
  let match;
  while ((match = regex.exec(html))) {
    try { blocks.push({ raw: match[0], data: JSON.parse(match[1]), index: match.index }); }
    catch { /* Leave malformed existing structured data untouched. */ }
  }
  return blocks;
}

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.isFile() && entry.name.toLowerCase() === "index.html") files.push(full);
  }
  return files;
}

function textOnly(value) {
  return String(value || "")
    .replace(/<script\\b[\\s\\S]*?<\\/script>/gi, " ")
    .replace(/<style\\b[\\s\\S]*?<\\/style>/gi, " ")
    .replace(/<nav\\b[\\s\\S]*?<\\/nav>/gi, " ")
    .replace(/<footer\\b[\\s\\S]*?<\\/footer>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ")
    .replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"')
    .replace(/\\s+/g, " ").trim();
}

function metaContent(html, name) {
  const escaped = name.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&");
  const patterns = [
    new RegExp('<meta\\\\s+name=["\\\\']' + escaped + '["\\\\']\\\\s+content=["\\\\']([^"\\\\']*)["\\\\']', "i"),
    new RegExp('<meta\\\\s+content=["\\\\']([^"\\\\']*)["\\\\']\\\\s+name=["\\\\']' + escaped + '["\\\\']', "i")
  ];
  for (const pattern of patterns) { const m = html.match(pattern); if (m) return m[1]; }
  return "";
}

function canonicalUrl(html, file) {
  const match = html.match(/<link\\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i)
    || html.match(/<link\\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/i);
  if (match) return new URL(match[1], baseUrl).href;
  const relative = path.relative(targetDir, path.dirname(file)).split(path.sep).join("/");
  return baseUrl + (relative ? "/" + relative + "/" : "/");
}

function getH1(html) {
  const match = html.match(/<h1\\b[^>]*>([\\s\\S]*?)<\\/h1>/i);
  return match ? textOnly(match[1]) : "";
}

function tokenize(value) {
  return new Set(String(value || "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ")
    .split(/\\s+/).filter(token => token.length > 2 && !stopWords.has(token)));
}

function relevantTopics(knowledge, sourceText) {
  const sourceTokens = tokenize(sourceText);
  const ranked = [];
  for (const topic of knowledge) {
    const words = [...tokenize(topic)];
    if (!words.length) continue;
    const overlap = words.filter(word => sourceTokens.has(word)).length / words.length;
    const threshold = words.length <= 2 ? 1 : 0.67;
    if (overlap >= threshold) ranked.push({ topic, score: overlap, length: words.length });
  }
  return ranked.sort((a, b) => b.score - a.score || b.length - a.length)
    .slice(0, 15).map(item => item.topic);
}

function collectNodes(value, predicate, found = []) {
  if (!value || typeof value !== "object") return found;
  if (Array.isArray(value)) { for (const item of value) collectNodes(item, predicate, found); return found; }
  if (predicate(value)) found.push(value);
  if (value["@graph"]) collectNodes(value["@graph"], predicate, found);
  return found;
}

if (!fs.existsSync(homepagePath)) throw new Error("Cannot find root index.html to read the existing Organization schema.");
const homepage = fs.readFileSync(homepagePath, "utf8");
const orgBlocks = readJsonLd(homepage);
const organization = orgBlocks.flatMap(block => collectNodes(block.data, node =>
  (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).includes("Organization")
))[0];
if (!organization) throw new Error("Existing Organization schema was not found; no service schema changes were made.");

const servedCountries = new Set(["United States", "Canada"]);
const areaServed = (organization.areaServed || []).filter(area => {
  if (area["@type"] === "Country") return servedCountries.has(area.name);
  return area["@type"] === "AdministrativeArea" &&
    servedCountries.has(area.containedInPlace?.name);
});
const knowledge = Array.isArray(organization.knowsAbout) ? organization.knowsAbout : [];
if (!areaServed.some(area => area.name === "United States") ||
    !areaServed.some(area => area.name === "Canada")) {
  throw new Error("The existing Organization schema does not contain both USA and Canada coverage.");
}

let eligible = 0;
let added = 0;
let enriched = 0;
let alreadyComplete = 0;
let excluded = 0;
const changed = [];

for (const file of walk(targetDir)) {
  const relative = path.relative(targetDir, path.dirname(file)).split(path.sep).join("/");
  const segments = relative.split("/").filter(Boolean);
  if (!relative || segments.some(segment => excludedSegments.has(segment.toLowerCase()))) {
    excluded++;
    continue;
  }

  let html = fs.readFileSync(file, "utf8");
  const h1 = getH1(html);
  const titleMatch = html.match(/<title[^>]*>([\\s\\S]*?)<\\/title>/i);
  const pageTitle = titleMatch ? textOnly(titleMatch[1]).replace(/\\s*\\|\\s*FJX Studio$/i, "") : "";
  const description = metaContent(html, "description").replace(/&amp;/g, "&").trim();
  if (!h1 || !pageTitle || !description) { excluded++; continue; }

  const pageUrl = canonicalUrl(html, file);
  const pageText = textOnly((html.match(/<main\\b[\\s\\S]*?<\\/main>/i) || [null, html])[1]);
  const sourceText = [pageTitle, h1, description, pageText.slice(0, 14000)].join(" ");
  const topics = relevantTopics(knowledge, sourceText);
  if (!topics.length) { excluded++; continue; }
  eligible++;

  const blocks = readJsonLd(html);
  const serviceNodes = blocks.flatMap(block => collectNodes(block.data, node =>
    (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).includes("Service")
  ));

  if (serviceNodes.length) {
    let changedExisting = false;
    for (const node of serviceNodes) {
      const mergedAreas = [...(node.areaServed || [])];
      const areaKeys = new Set(mergedAreas.map(area => typeof area === "string" ? area : area.name));
      for (const area of areaServed) {
        if (!areaKeys.has(area.name)) mergedAreas.push(area);
      }
      if (JSON.stringify(node.areaServed || []) !== JSON.stringify(mergedAreas)) {
        node.areaServed = mergedAreas;
        changedExisting = true;
      }
      const mergedTopics = [...(node.knowsAbout || [])];
      const topicSet = new Set(mergedTopics.map(item => typeof item === "string" ? item : item.name));
      for (const topic of topics) if (!topicSet.has(topic)) mergedTopics.push(topic);
      if (JSON.stringify(node.knowsAbout || []) !== JSON.stringify(mergedTopics)) {
        node.knowsAbout = mergedTopics;
        changedExisting = true;
      }
      if (!node.provider) node.provider = { "@id": "https://www.fjxstudio.com/#business" };
      if (!node.url) node.url = pageUrl;
      if (!node.name) node.name = h1;
    }

    if (changedExisting) {
      const block = blocks.find(item => collectNodes(item.data, node => serviceNodes.includes(node)).length);
      // Only rewrite a JSON-LD block containing Service nodes and no Organization node.
      if (block && !collectNodes(block.data, node =>
        (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).includes("Organization")
      ).length) {
        html = html.slice(0, block.index) +
          '<script type="application/ld+json">' + JSON.stringify(block.data) + '</script>' +
          html.slice(block.index + block.raw.length);
        enriched++;
        changed.push(relative);
      } else {
        // Avoid rewriting any existing Organization schema; preserve this page as-is.
        alreadyComplete++;
      }
    } else {
      alreadyComplete++;
    }
  } else {
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": pageUrl.replace(/#.*$/, "") + "#service",
      "name": h1,
      "serviceType": h1,
      "description": description,
      "url": pageUrl,
      "provider": { "@id": "https://www.fjxstudio.com/#business" },
      "areaServed": areaServed,
      "knowsAbout": topics
    };
    const tag = '<script type="application/ld+json">' + JSON.stringify(serviceSchema) + '</script>';
    html = html.replace(/<\\/head>/i, tag + "\\n</head>");
    added++;
    changed.push(relative);
  }

  if (html !== fs.readFileSync(file, "utf8")) fs.writeFileSync(file, html, "utf8");
}

console.log("[service-schema] Target: " + targetDir);
console.log("[service-schema] Eligible service pages: " + eligible);
console.log("[service-schema] Added: " + added + "; enriched existing Service schema: " + enriched + "; already complete/preserved: " + alreadyComplete + "; excluded: " + excluded);
console.log("[service-schema] Organization schema source was read-only: index.html was not modified.");
if (changed.length) console.log("[service-schema] Changed pages (first 30): " + changed.slice(0, 30).join(", "));
