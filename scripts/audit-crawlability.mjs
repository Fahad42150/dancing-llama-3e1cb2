import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const ORIGIN = "https://www.fjxstudio.com";
const SITEMAP_FILE = path.join(PUBLIC, "sitemap.xml");
const SITEMAP_INDEX_FILE = path.join(PUBLIC, "sitemap_index.xml");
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

function redirectedPaths() {
  const paths = new Set();
  const add = (from, status) => {
    if (from && Number(status) >= 300) paths.add(from);
  };
  const redirectsFile = path.join(PUBLIC, "_redirects");
  if (fs.existsSync(redirectsFile)) {
    for (const line of fs.readFileSync(redirectsFile, "utf8").split(/\r?\n/)) {
      const fields = line.trim().split(/\s+/);
      if (fields.length >= 3) add(fields[0], fields[2].replace(/!$/, ""));
    }
  }
  const netlifyFile = path.join(ROOT, "netlify.toml");
  if (fs.existsSync(netlifyFile)) {
    for (const block of fs.readFileSync(netlifyFile, "utf8").split(/\[\[redirects\]\]/i).slice(1)) {
      const from = block.match(/^\s*from\s*=\s*["']([^"']+)["']/m)?.[1];
      const status = block.match(/^\s*status\s*=\s*["']?(\d{3})/m)?.[1] || "200";
      add(from, status);
    }
  }
  return paths;
}
const redirectRules = redirectedPaths();
function isRedirectedPath(urlPath) {
  for (const rule of redirectRules) {
    if (rule === urlPath) return true;
    if (rule.includes("*")) {
      const escaped = rule.split("*").map(part => part.replace(/[.*+?^$|(){}[\]\\]/g, "\\if (!fs.existsSync(ROBOTS_FILE)) throw new Error("Missing public/robots.txt.");")).join(".*");
      if (new RegExp("^" + escaped + "$").test(urlPath)) return true;
    }
  }
  return false;
}

if (!fs.existsSync(ROBOTS_FILE)) throw new Error("Missing public/robots.txt.");
if (!fs.existsSync(SITEMAP_FILE)) throw new Error("Missing public/sitemap.xml.");
if (!fs.existsSync(SITEMAP_INDEX_FILE)) throw new Error("Missing public/sitemap_index.xml.");
const robots = fs.readFileSync(ROBOTS_FILE, "utf8");
if (!/^\s*User-agent:\s*\*\s*$/im.test(robots) || !/^\s*Allow:\s*\/\s*$/im.test(robots)) {
  throw new Error("robots.txt must explicitly allow general crawling.");
}
const googleGroup = (robots.match(/(?:^|\n)User-agent:\s*Googlebot\s*\n((?:(?!\s*\n).*(?:\n|$))*)/i) || [])[1] || "";
if (/^\s*Disallow:\s*\/\s*$/im.test(googleGroup)) {
  throw new Error("robots.txt blocks Googlebot from the whole site.");
}
const sitemapDirective = robots.match(/^\s*Sitemap:\s*(\S+)\s*$/im)?.[1];
if (sitemapDirective !== ORIGIN + "/sitemap_index.xml") {
  throw new Error("robots.txt must declare https://www.fjxstudio.com/sitemap_index.xml.");
}

const indexXml = fs.readFileSync(SITEMAP_INDEX_FILE, "utf8");
if (!/<sitemapindex\b/i.test(indexXml) || !/<\/sitemapindex>/i.test(indexXml)) {
  throw new Error("sitemap_index.xml is missing its sitemapindex root element.");
}
const childLocs = [...indexXml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
  .map(match => decodeXml(match[1].trim()));
if (!childLocs.length) throw new Error("sitemap_index.xml does not reference any child sitemaps.");
const childXml = childLocs.map(loc => {
  let parsed;
  try { parsed = new URL(loc); } catch { throw new Error("Invalid child sitemap URL: " + loc); }
  if (parsed.origin !== ORIGIN || parsed.search || parsed.hash) {
    throw new Error("Non-canonical child sitemap URL: " + loc);
  }
  const file = path.join(PUBLIC, decodeURIComponent(parsed.pathname.replace(/^\/+/, "")));
  if (!fs.existsSync(file)) throw new Error("Missing child sitemap file: " + loc);
  return fs.readFileSync(file, "utf8");
});
const blocks = childXml.flatMap((xml, index) => {
  if (!/<urlset\b/i.test(xml) || !/<\/urlset>/i.test(xml)) {
    throw new Error("Child sitemap is missing its urlset root element: " + childLocs[index]);
  }
  return [...xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)].map(match => match[1]);
});
if (!blocks.length || blocks.length > childLocs.length * 50000) {
  throw new Error("Sitemap index must contain valid child sitemaps with URL entries.");
}
for (const xml of childXml) {
  if (/<(?:changefreq|priority)>/i.test(xml)) throw new Error("Sitemap contains deprecated changefreq or priority fields.");
  for (const match of xml.matchAll(/<lastmod>([\s\S]*?)<\/lastmod>/gi)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(match[1].trim()) ||
        Number.isNaN(Date.parse(match[1].trim() + "T00:00:00Z"))) {
      throw new Error("Sitemap contains an invalid lastmod date: " + match[1]);
    }
  }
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
      const parsed = new URL(normalized);
      if (parsed.origin === ORIGIN && !isRedirectedPath(parsed.pathname)) expectedCanonicals.add(normalized);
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
