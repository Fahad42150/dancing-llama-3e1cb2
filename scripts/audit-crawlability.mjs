import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const ORIGIN = "https://www.fjxstudio.com";
const SITEMAP_FILE = path.join(PUBLIC, "sitemap.xml");
const ROBOTS_FILE = path.join(PUBLIC, "robots.txt");
const EXTRA_HTML = [
  "index.html",
  "reviews/index.html",
  "portfolio/index.html",
  "privacy-policy/index.html",
  "usa-canada-team-store-setup-management/index.html",
];

function collectIndexHtml(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectIndexHtml(full, files);
    else if (entry.isFile() && entry.name.toLowerCase() === "index.html") files.push(full);
  }
  return files;
}
function decodeXml(value) {
  return value.replace(/&amp;/g, "&").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}
function normalizeUrl(value) {
  const url = new URL(value, ORIGIN);
  url.hash = "";
  return url.href;
}
function getCanonical(html) {
  const tag = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i)?.[0];
  if (!tag) return "";
  return tag.match(/\bhref=["']([^"']+)["']/i)?.[1]?.replace(/&amp;/g, "&").trim() || "";
}
function isNoindex(html) {
  const robots = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map(match => match[0])
    .find(tag => /\bname=["']robots["']/i.test(tag));
  return robots ? /\bcontent=["'][^"']*noindex/i.test(robots) : false;
}
function resolvePage(url) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(url).pathname); }
  catch { return null; }
  const relative = pathname.replace(/^\/+/, "");
  const candidates = pathname === "/"
    ? [path.join(ROOT, "index.html")]
    : [
        path.join(PUBLIC, relative, "index.html"),
        path.join(ROOT, relative, "index.html"),
        path.join(PUBLIC, relative + ".html"),
        path.join(ROOT, relative + ".html"),
      ];
  return candidates.find(file => fs.existsSync(file) && fs.statSync(file).isFile()) || null;
}

if (!fs.existsSync(ROBOTS_FILE)) throw new Error("Missing public/robots.txt.");
if (!fs.existsSync(SITEMAP_FILE)) throw new Error("Missing public/sitemap.xml.");
const robots = fs.readFileSync(ROBOTS_FILE, "utf8");
if (!/^\s*User-agent:\s*\*\s*$/im.test(robots) || !/^\s*Allow:\s*\/\s*$/im.test(robots)) {
  throw new Error("robots.txt must explicitly allow general crawling.");
}
const googleGroup = (robots.match(/(?:^|\n)User-agent:\s*Googlebot\s*\n((?:(?!\s*\n).*(?:\n|$))*)/i) || [])[1] || "";
if (/^\s*Disallow:\s*\/\s*$/im.test(googleGroup)) {
  throw new Error("robots.txt blocks Googlebot from the whole site.");
}
const sitemapDirective = robots.match(/^\s*Sitemap:\s*(\S+)\s*$/im)?.[1];
if (sitemapDirective !== ORIGIN + "/sitemap.xml") {
  throw new Error("robots.txt must declare https://www.fjxstudio.com/sitemap.xml.");
}

const sitemap = fs.readFileSync(SITEMAP_FILE, "utf8");
if (!/<urlset\b/i.test(sitemap) || !/<\/urlset>/i.test(sitemap)) {
  throw new Error("sitemap.xml is missing its urlset root element.");
}
const blocks = [...sitemap.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)].map(match => match[1]);
if (!blocks.length || blocks.length > 50000) {
  throw new Error("Sitemap must contain between 1 and 50,000 URL entries.");
}

const sitemapUrls = new Set();
const problems = [];
let unresolvedUrls = 0;
let sitemapNoindex = 0;
for (const block of blocks) {
  const rawLoc = block.match(/<loc>([\s\S]*?)<\/loc>/i)?.[1];
  if (!rawLoc) {
    problems.push("Sitemap URL entry is missing <loc>.");
    continue;
  }
  const loc = decodeXml(rawLoc.trim());
  let parsed;
  try { parsed = new URL(loc); }
  catch {
    problems.push("Invalid sitemap URL: " + loc);
    continue;
  }
  if (parsed.origin !== ORIGIN || parsed.protocol !== "https:" || parsed.search || parsed.hash) {
    problems.push("Non-canonical sitemap URL: " + loc);
    continue;
  }
  const normalized = normalizeUrl(loc);
  if (sitemapUrls.has(normalized)) {
    problems.push("Duplicate sitemap URL: " + loc);
    continue;
  }
  sitemapUrls.add(normalized);
  const pageFile = resolvePage(loc);
  if (!pageFile) {
    unresolvedUrls++;
    problems.push("Sitemap URL has no matching static HTML page: " + loc);
    continue;
  }
  const html = fs.readFileSync(pageFile, "utf8");
  if (isNoindex(html)) {
    sitemapNoindex++;
    problems.push("Noindex page is included in sitemap: " + loc);
  }
  const canonical = getCanonical(html);
  if (!canonical || normalizeUrl(canonical) !== normalized) {
    problems.push("Sitemap URL does not match page canonical: " + loc);
  }
}

const expectedPages = [...collectIndexHtml(PUBLIC), ...collectIndexHtml(path.join(ROOT, 'reviews/page'))];
for (const relative of EXTRA_HTML) {
  const file = path.join(ROOT, relative);
  if (fs.existsSync(file) && !expectedPages.includes(file)) expectedPages.push(file);
}
const expectedCanonicals = new Set();
let noindexPages = 0;
for (const file of expectedPages) {
  const html = fs.readFileSync(file, "utf8");
  if (isNoindex(html)) {
    noindexPages++;
    continue;
  }
  const canonical = getCanonical(html);
  if (canonical) {
    try {
      const normalized = normalizeUrl(canonical);
      if (new URL(normalized).origin === ORIGIN) expectedCanonicals.add(normalized);
    } catch {
      problems.push("Invalid canonical URL in " + path.relative(ROOT, file));
    }
  }
}
const reviewHtmlFiles = [path.join(ROOT, 'reviews/index.html'), ...collectIndexHtml(path.join(ROOT, 'reviews/page'))];
const oversizedReviewPages = reviewHtmlFiles
  .filter(file => fs.existsSync(file))
  .map(file => ({ file, bytes: fs.statSync(file).size }))
  .filter(item => item.bytes > 1_800_000);
for (const item of oversizedReviewPages) {
  problems.push("Review HTML exceeds the 1.8 MB safety budget for Googlebot: " +
    path.relative(ROOT, item.file) + " (" + item.bytes + " bytes).");
}
const missingFromSitemap = [...expectedCanonicals].filter(url => !sitemapUrls.has(url));
if (missingFromSitemap.length) {
  problems.push(missingFromSitemap.length + " indexable canonical page(s) are missing from sitemap. Examples: " + missingFromSitemap.slice(0, 10).join(", "));
}

console.log("[crawlability-audit] " + JSON.stringify({
  robotsAllowsGeneralCrawling: true,
  googlebotExplicitlyAllowed: !/^\s*Disallow:\s*\/\s*$/im.test(googleGroup),
  sitemapUrls: sitemapUrls.size,
  expectedIndexableCanonicalPages: expectedCanonicals.size,
  missingFromSitemap: missingFromSitemap.length,
  noindexPagesExcluded: noindexPages,
  noindexPagesInSitemap: sitemapNoindex,
  reviewHtmlPages: reviewHtmlFiles.length,
  oversizedReviewPages: oversizedReviewPages.length,
  unresolvedSitemapUrls: unresolvedUrls,
  criticalIssueCount: problems.length,
}));
if (problems.length) {
  console.error("[crawlability-audit] " + problems.slice(0, 30).join("\n[crawlability-audit] "));
  throw new Error("Crawlability audit failed with " + problems.length + " issue(s).");
}
console.log("[crawlability-audit] All sitemap URLs resolve to matching, indexable canonical HTML pages.");
