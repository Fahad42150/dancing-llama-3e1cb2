import fs from "node:fs";
import path from "node:path";

const targetDir = path.resolve(process.argv[2] || "public");
const homepagePath = path.resolve("index.html");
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
  const regex = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html))) {
    try { blocks.push({ raw: match[0], data: JSON.parse(match[1]), index: match.index }); }
    catch { /* Preserve malformed existing JSON-LD without editing it. */ }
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
    const name = (tag.match(/\bname=["']([^"']+)["']/i) || [])[1];
    if (name?.toLowerCase() !== key.toLowerCase()) continue;
    return (tag.match(/\bcontent=["']([^"']*)["']/i) || [])[1] || "";
  }
  return "";
}

function canonicalUrl(html, file) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of tags) {
    if (!/\brel=["']canonical["']/i.test(tag)) continue;
    const href = (tag.match(/\bhref=["']([^"']+)["']/i) || [])[1];
    if (href) return new URL(href, baseUrl).href;
  }
  const relative = path.relative(targetDir, path.dirname(file)).split(path.sep).join("/");
  return baseUrl + (relative ? "/" + relative + "/" : "/");
}

function getH1(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  return match ? textOnly(match[1]) : "";
}

function tokenize(value) {
  return new Set(String(value || "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ")
    .split(/\s+/).filter(token => token.length > 2 && !stopWords.has(token)));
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
  if (Array.isArray(value)) {
    for (const item of value) collectNodes(item, predicate, found);
    return found;
  }
  if (predicate(value)) found.push(value);
  if (value["@graph"]) collectNodes(value["@graph"], predicate, found);
  return found;
}

if (!fs.existsSync(homepagePath)) throw new Error("Root index.html is required as the read-only Organization schema source.");
const homepage = fs.readFileSync(homepagePath, "utf8");
const organization = readJsonLd(homepage).flatMap(block => collectNodes(block.data, node =>
  (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).includes("Organization")
))[0];
if (!organization) throw new Error("Existing Organization schema not found; no page schema was changed.");

const countries = new Set(["United States", "Canada"]);
const areaServed = (organization.areaServed || []).filter(area =>
  (area["@type"] === "Country" && countries.has(area.name)) ||
  (area["@type"] === "AdministrativeArea" && countries.has(area.containedInPlace?.name))
);
const knowledge = Array.isArray(organization.knowsAbout) ? organization.knowsAbout : [];
if (!areaServed.some(area => area["@type"] === "Country" && area.name === "United States") ||
    !areaServed.some(area => area["@type"] === "Country" && area.name === "Canada")) {
  throw new Error("Existing Organization schema must contain both United States and Canada.");
}

let eligible = 0, added = 0, enriched = 0, preserved = 0, excluded = 0;
const changed = [];

for (const file of walk(targetDir)) {
  const relative = path.relative(targetDir, path.dirname(file)).split(path.sep).join("/");
  const segments = relative.split("/").filter(Boolean);
  if (!relative || segments.some(segment => excludedSegments.has(segment.toLowerCase()))) {
    excluded++;
    continue;
  }

  const original = fs.readFileSync(file, "utf8");
  let html = original;
  const h1 = getH1(html);
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const pageTitle = titleMatch ? textOnly(titleMatch[1]).replace(/\s*\|\s*FJX Studio$/i, "") : "";
  const description = getMeta(html, "description").replace(/&amp;/g, "&").trim();
  if (!h1 || !pageTitle || !description) { excluded++; continue; }

  const pageUrl = canonicalUrl(html, file);
  const mainMatch = html.match(/<main\b[\s\S]*?<\/main>/i);
  const pageText = textOnly(mainMatch ? mainMatch[0] : html);
  const topics = relevantTopics(knowledge, [pageTitle, h1, description, pageText.slice(0, 14000)].join(" "));
  if (!topics.length) { excluded++; continue; }
  eligible++;

  const blocks = readJsonLd(html);
  const serviceNodes = blocks.flatMap(block => collectNodes(block.data, node =>
    (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).includes("Service")
  ));

  if (serviceNodes.length) {
    let changedExisting = false;
    for (const node of serviceNodes) {
      const mergedAreas = [...(Array.isArray(node.areaServed) ? node.areaServed : node.areaServed ? [node.areaServed] : [])];
      const areaNames = new Set(mergedAreas.map(area => typeof area === "string" ? area : area.name));
      for (const area of areaServed) if (!areaNames.has(area.name)) mergedAreas.push(area);
      if (JSON.stringify(node.areaServed || []) !== JSON.stringify(mergedAreas)) {
        node.areaServed = mergedAreas;
        changedExisting = true;
      }

      const mergedTopics = [...(Array.isArray(node.knowsAbout) ? node.knowsAbout : node.knowsAbout ? [node.knowsAbout] : [])];
      const topicNames = new Set(mergedTopics.map(item => typeof item === "string" ? item : item.name));
      for (const topic of topics) if (!topicNames.has(topic)) mergedTopics.push(topic);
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
      const containsOrganization = block && collectNodes(block.data, node =>
        (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]).includes("Organization")
      ).length;
      if (block && !containsOrganization) {
        html = html.slice(0, block.index) +
          '<script type="application/ld+json">' + JSON.stringify(block.data) + '</script>' +
          html.slice(block.index + block.raw.length);
        enriched++;
        changed.push(relative);
      } else {
        preserved++;
      }
    } else {
      preserved++;
    }
  } else {
    const schema = {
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
    const tag = '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>';
    html = html.replace(/<\/head>/i, tag + "\n</head>");
    added++;
    changed.push(relative);
  }

  if (html !== original) fs.writeFileSync(file, html, "utf8");
}

console.log("[service-schema] Target: " + targetDir);
console.log("[service-schema] Eligible service pages: " + eligible);
console.log("[service-schema] Added: " + added + "; enriched existing Service schema: " + enriched + "; preserved existing Service schema: " + preserved + "; excluded: " + excluded);
console.log("[service-schema] Existing Organization schema was read-only; index.html was not modified.");
if (changed.length) console.log("[service-schema] Changed pages (first 40): " + changed.slice(0, 40).join(", "));
