import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const files = [];

function collect(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html") && !/^(?:cd91a0d7e7a6ba0e|yandex_cd91a0d7e7a6ba0e)\.html$/i.test(entry.name)) files.push(file);
  }
}
collect(publicDir);
collect(path.join(root, "reviews", "page"));
const rootIndex = path.join(root, "index.html");
if (fs.existsSync(rootIndex)) files.push(rootIndex);
for (const relative of [
  "reviews/index.html",
  "portfolio/index.html",
  "privacy-policy/index.html",
  "usa-canada-team-store-setup-management/index.html",
]) {
  const file = path.join(root, relative);
  if (fs.existsSync(file) && !files.includes(file)) files.push(file);
}

const issues = [];
const totals = {
  pages: files.length, missingTitle: 0, missingDescription: 0, missingViewport: 0,
  missingCanonical: 0, missingH1: 0, multipleH1: 0, duplicateIds: 0,
  images: 0, imagesMissingAlt: 0, imagesMissingDimensions: 0,
  videos: 0, videosMissingTitle: 0, videosMissingLazy: 0, videosWithoutResponsivePattern: 0, emptyMediaFrames: 0, imagesMissingSource: 0,
  localMediaMissing: 0, pagesWithHorizontalOverflowRisk: 0,
  duplicateTitles: 0, duplicateDescriptions: 0, duplicateCanonicals: 0,
  jsonLdBlocks: 0, pagesWithJsonLd: 0, invalidJsonLd: 0, canonicalHostMismatch: 0
};

const titleIndex = new Map();
const descriptionIndex = new Map();
const canonicalIndex = new Map();
const schemaTypeCounts = new Map();
const imageDimensionSrcCounts = new Map();

function add(file, code, detail) {
  issues.push({ page: path.relative(root, file).split(path.sep).join("/"), code, detail });
}
function count(html, re) { return (html.match(re) || []).length; }
function attr(tag, name) {
  const attrs = [...tag.matchAll(/([^\s=]+)\s*=\s*(["'])(.*?)\2/gi)];
  const match = attrs.find(item => item[1].toLowerCase() === name.toLowerCase());
  return match ? match[3].trim() : null;
}
function plain(html) {
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/gi, " ").replace(/&[a-z0-9#]+;/gi, " ")
    .replace(/\s+/g, " ").trim();
}
function mediaExists(src, file) {
  if (!src || /^(?:https?:|data:|blob:|#|\/\/)/i.test(src)) return true;
  const clean = src.split(/[?#]/)[0];
  const target = clean.startsWith("/")
    ? path.join(publicDir, clean.replace(/^\/+/, ""))
    : path.resolve(path.dirname(file), clean);
  return fs.existsSync(target);
}
function responsiveVideo(html, iframe) {
  const src = attr(iframe, "src") || "";
  if (!/youtube|youtu\.be|vimeo|wistia/i.test(src)) return true;
  const start = Math.max(0, html.indexOf(iframe) - 900);
  const end = Math.min(html.length, html.indexOf(iframe) + iframe.length + 300);
  const context = html.slice(start, end);
  return /aspect-ratio\s*:\s*16\s*\/\s*9|padding-top\s*:\s*56\.25%|position\s*:\s*absolute|width\s*=\s*["']100%["']|width\s*:\s*100%/i.test(context) ||
    /aspect-ratio\s*:\s*16\s*\/\s*9|padding-top\s*:\s*56\.25%|iframe\s*\{[^}]*position\s*:\s*absolute/i.test(html);
}

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const title = (html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "";
  const description = (html.match(/<meta\b[^>]*(?:name|property)=["'](?:description|og:description)["'][^>]*>/i) || [])[0];
  const descriptionText = description ? attr(description, "content") || "" : "";
  const canonical = (html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i) || [])[1] || "";
  const normalizedTitle = plain(title).toLocaleLowerCase();
  const normalizedDescription = descriptionText.replace(/\s+/g, " ").trim().toLocaleLowerCase();
  const normalizedCanonical = canonical.trim().replace(/\/$/, "").toLocaleLowerCase();
  if (normalizedTitle) {
    if (!titleIndex.has(normalizedTitle)) titleIndex.set(normalizedTitle, []);
    titleIndex.get(normalizedTitle).push(file);
  }
  if (normalizedDescription) {
    if (!descriptionIndex.has(normalizedDescription)) descriptionIndex.set(normalizedDescription, []);
    descriptionIndex.get(normalizedDescription).push(file);
  }
  if (normalizedCanonical) {
    if (!canonicalIndex.has(normalizedCanonical)) canonicalIndex.set(normalizedCanonical, []);
    canonicalIndex.get(normalizedCanonical).push(file);
    try {
      if (new URL(canonical).origin !== "https://www.fjxstudio.com") {
        totals.canonicalHostMismatch++;
        add(file, "canonical-host-mismatch", canonical);
      }
    } catch {
      totals.canonicalHostMismatch++;
      add(file, "invalid-canonical-url", canonical);
    }
  }
  const jsonLdScripts = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonLdScripts.length) totals.pagesWithJsonLd++;
  for (const block of jsonLdScripts) {
    totals.jsonLdBlocks++;
    try {
      const parsed = JSON.parse(block[1]);
      if (!parsed || typeof parsed !== "object" || !parsed["@context"]) {
        throw new Error("JSON-LD must be an object or array with @context.");
      }
      const nodes = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
      for (const node of nodes) {
        const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
        for (const type of types.filter(Boolean)) schemaTypeCounts.set(type, (schemaTypeCounts.get(type) || 0) + 1);
      }
    } catch (error) {
      totals.invalidJsonLd++;
      add(file, "invalid-jsonld", String(error.message || error));
    }
  }
  const h1 = count(html, /<h1\b/gi);
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(m => m[1]);
  const duplicate = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]);
  const iframes = [...html.matchAll(/<iframe\b[^>]*>/gi)].map(m => m[0]);
  const text = plain((html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i) || [])[1] || html);
  const relative = path.relative(root, file).split(path.sep).join("/");
  const isWatch = relative.includes("/watch/");
  const isService = !isWatch && /public\//.test(relative) && !/(?:blog|articles|portfolio|watch|services)\//.test(relative);

  if (!title.trim()) { totals.missingTitle++; add(file, "missing-title", "Page has no document title."); }
  if (!description || !attr(description, "content")) { totals.missingDescription++; add(file, "missing-meta-description", "Add a unique, useful meta description."); }
  if (!/name=["']viewport["']/i.test(html)) { totals.missingViewport++; add(file, "missing-viewport", "Mobile viewport meta tag is missing."); }
  if (!/rel=["']canonical["']/i.test(html)) { totals.missingCanonical++; add(file, "missing-canonical", "Canonical URL is missing."); }
  if (h1 === 0) { totals.missingH1++; add(file, "missing-h1", "Page needs one clear primary heading."); }
  if (h1 > 1) { totals.multipleH1++; add(file, "multiple-h1", "Found " + h1 + " H1 headings; confirm a single page-level heading."); }
  if (duplicate.length) { totals.duplicateIds++; add(file, "duplicate-ids", duplicate.join(", ")); }

  for (const img of images) {
    totals.images++;
    const src = attr(img, "src");
    const alt = attr(img, "alt");
    if (!src) { totals.imagesMissingSource++; add(file, "image-missing-source", "Image element has no src attribute."); }
    if (alt === null) { totals.imagesMissingAlt++; add(file, "image-missing-alt", src || "Image without src"); }
    if (!/\bwidth=/i.test(img) || !/\bheight=/i.test(img)) {
      totals.imagesMissingDimensions++;
      const dimensionKey = src || "Image without src";
      imageDimensionSrcCounts.set(dimensionKey, (imageDimensionSrcCounts.get(dimensionKey) || 0) + 1);
      add(file, "image-missing-dimensions", src || "Image without intrinsic dimensions; review layout shift.");
    }
    if (src && !mediaExists(src, file)) { totals.localMediaMissing++; add(file, "missing-local-media", src); }
  }
  // Count only truly empty media containers. Populated wrappers may contain
  // nested same-tag elements, so broad non-greedy matching creates false positives.
  const emptyMediaFrames = [...html.matchAll(/<div\b(?=[^>]*\bclass=[\"'][^\"']*(?:video|media|embed)[^\"']*[\"'])[^>]*>\s*<\/div>/gi)];
  for (const frame of emptyMediaFrames) {
    totals.emptyMediaFrames++;
    add(file, "empty-media-frame", frame[0].slice(0, 180));
  }
  for (const iframe of iframes) {
    totals.videos++;
    if (!attr(iframe, "title")) { totals.videosMissingTitle++; add(file, "video-missing-title", attr(iframe, "src") || "iframe without title"); }
    if (!attr(iframe, "loading")) { totals.videosMissingLazy++; add(file, "video-missing-loading", attr(iframe, "src") || "iframe without loading strategy"); }
    if (!responsiveVideo(html, iframe)) { totals.videosWithoutResponsivePattern++; add(file, "video-responsive-wrapper", attr(iframe, "src") || "Video embed may not have a responsive 16:9 wrapper."); }
  }
  if (/width\s*:\s*100vw/i.test(html) && !/overflow-x\s*:\s*(?:hidden|clip)/i.test(html)) {
    totals.pagesWithHorizontalOverflowRisk++;
    add(file, "possible-horizontal-overflow", "100vw layout found without an explicit horizontal overflow safeguard.");
  }
  if (isService && text.split(/\s+/).filter(Boolean).length < 220) {
    add(file, "short-service-copy", "Service page has fewer than 220 visible words; review whether the page answers buyer questions adequately.");
  }
}

function duplicateGroups(index) {
  return [...index.entries()]
    .filter(([, pages]) => pages.length > 1)
    .map(([value, pages]) => ({ value, pages: pages.map((file) => path.relative(root, file).split(path.sep).join("/")), count: pages.length }));
}
const duplicateTitleGroups = duplicateGroups(titleIndex);
const duplicateDescriptionGroups = duplicateGroups(descriptionIndex);
const duplicateCanonicalGroups = duplicateGroups(canonicalIndex);
totals.duplicateTitles = duplicateTitleGroups.length;
totals.duplicateDescriptions = duplicateDescriptionGroups.length;
totals.duplicateCanonicals = duplicateCanonicalGroups.length;
for (const group of duplicateTitleGroups) for (const page of group.pages) add(path.join(root, page), "duplicate-title", group.value);
for (const group of duplicateDescriptionGroups) for (const page of group.pages) add(path.join(root, page), "duplicate-meta-description", group.value);
for (const group of duplicateCanonicalGroups) for (const page of group.pages) add(path.join(root, page), "duplicate-canonical", group.value);

const report = { generatedAt: new Date().toISOString(), totals, schemaTypeCounts: Object.fromEntries(schemaTypeCounts), issueCount: issues.length, issues };
const out = path.join(root, ".page-quality-audit.json");
fs.writeFileSync(out, JSON.stringify(report, null, 2) + "\n");
console.log("[page-quality-audit] " + JSON.stringify(totals));
const metadataIssues = issues.filter((issue) => ["missing-title", "missing-meta-description", "missing-viewport", "missing-canonical", "missing-h1", "multiple-h1"].includes(issue.code));
console.log("[page-quality-audit] metadata issue details " + JSON.stringify(metadataIssues));
console.log("[page-quality-audit] duplicate title groups " + JSON.stringify(duplicateTitleGroups.slice(0, 20)));
for (let i = 0; i < Math.min(50, duplicateDescriptionGroups.length); i += 5) {
  console.log("[page-quality-audit] duplicate description groups " + (i + 1) + "-" + Math.min(i + 5, duplicateDescriptionGroups.length) + " " + JSON.stringify(duplicateDescriptionGroups.slice(i, i + 5)));
}
console.log("[page-quality-audit] duplicate canonical groups " + JSON.stringify(duplicateCanonicalGroups.slice(0, 20)));
console.log("[page-quality-audit] schema types " + JSON.stringify(Object.fromEntries(schemaTypeCounts)) + "; invalid JSON-LD blocks: " + totals.invalidJsonLd);
const imageDimensionExamples = issues.filter((issue) => issue.code === "image-missing-dimensions").slice(0, 25);
console.log("[page-quality-audit] image dimension examples " + JSON.stringify(imageDimensionExamples));
const topImageDimensionSources = [...imageDimensionSrcCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 50).map(([src, count]) => ({ src, count }));
console.log("[page-quality-audit] unique images missing dimensions " + imageDimensionSrcCounts.size + "; most common sources " + JSON.stringify(topImageDimensionSources));
console.log("[page-quality-audit] duplicate ID pages " + JSON.stringify(issues.filter((issue) => issue.code === "duplicate-ids")));
console.log("[page-quality-audit] " + issues.length + " review item(s); full report written to .page-quality-audit.json");
