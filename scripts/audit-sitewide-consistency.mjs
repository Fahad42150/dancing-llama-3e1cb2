import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const expectedFooterCopy = "We design, build, and manage stunning eCommerce experiences for the USA and Canadian markets. Supporting eCommerce businesses since 2014 across Shopify, WooCommerce, InkSoft, and more.";
const countryCodes = new Map([
  ["albania","AL"],["andorra","AD"],["austria","AT"],["belarus","BY"],["belgium","BE"],
  ["bosnia-and-herzegovina","BA"],["bulgaria","BG"],["croatia","HR"],["czechia","CZ"],
  ["denmark","DK"],["estonia","EE"],["finland","FI"],["france","FR"],["germany","DE"],
  ["greece","GR"],["hungary","HU"],["iceland","IS"],["ireland","IE"],["italy","IT"],
  ["latvia","LV"],["liechtenstein","LI"],["lithuania","LT"],["luxembourg","LU"],
  ["malta","MT"],["moldova","MD"],["monaco","MC"],["montenegro","ME"],["netherlands","NL"],
  ["north-macedonia","MK"],["norway","NO"],["poland","PL"],["portugal","PT"],["romania","RO"],
  ["russia","RU"],["san-marino","SM"],["serbia","RS"],["slovakia","SK"],["slovenia","SI"],
  ["spain","ES"],["sweden","SE"],["switzerland","CH"],["ukraine","UA"],
  ["united-kingdom","GB"],["vatican-city","VA"]
]);

function collectHtml(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full, files);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html") &&
      !/^(?:yandex_|cd91a0d7e7a6ba0e)/i.test(entry.name)) files.push(full);
  }
  return files;
}
function canonicalOf(html) {
  const tag = html.match(/<link\\b(?=[^>]*\\brel=["']canonical["'])[^>]*>/i)?.[0] || "";
  return tag.match(/\\bhref=["']([^"']+)["']/i)?.[1] || "";
}

const files = [
  ...collectHtml(publicDir),
  ...["packages/index.html","portfolio/index.html","privacy-policy/index.html","usa-canada-team-store-setup-management/index.html"]
    .map(relative => path.join(root, relative)).filter(file => fs.existsSync(file))
];
const problems = [];
const canonicalGroups = new Map();
let europePages = 0;
let headerCount = 0;
let footerCount = 0;

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  if (!/<body\\b/i.test(html)) continue;
  const relative = path.relative(publicDir, file).split(path.sep).join("/");
  if (!/<header\\b[^>]*class=["'][^"']*\\bfjx-global-header\\b/i.test(html)) {
    problems.push("Missing shared header: " + path.relative(root, file));
  } else headerCount++;
  if (!/<footer\\b[^>]*class=["'][^"']*\\bfjx-global-footer\\b/i.test(html)) {
    problems.push("Missing shared footer: " + path.relative(root, file));
  } else footerCount++;
  if (!html.includes(expectedFooterCopy)) {
    problems.push("Outdated/missing approved footer copy: " + path.relative(root, file));
  }

  const canonical = canonicalOf(html);
  if (canonical) {
    if (!canonicalGroups.has(canonical)) canonicalGroups.set(canonical, []);
    canonicalGroups.get(canonical).push(path.relative(root, file));
  }

  const europeMatch = relative.match(/^europe\\/([^/]+)\\/([^/]+)\\/index\\.html$/i);
  if (europeMatch) {
    europePages++;
    const countrySlug = europeMatch[1].toLowerCase();
    const serviceSlug = europeMatch[2].toLowerCase();
    const code = countryCodes.get(countrySlug);
    if (!code) {
      problems.push("Unmapped Europe country slug: " + countrySlug);
      continue;
    }
    const expectedHref = "https://www.fjxstudio.com/europe/" + countrySlug + "/" + serviceSlug + "/";
    const alternateTags = [...html.matchAll(/<link\\b[^>]*rel=["']alternate["'][^>]*>/gi)].map(match => match[0]);
    const hasSelf = alternateTags.some(tag =>
      new RegExp('hreflang=["'] + 'en-' + code + '["']', "i").test(tag) &&
      tag.includes(expectedHref)
    );
    if (!hasSelf) problems.push("Missing self hreflang en-" + code + ": " + path.relative(root, file));
    if (!alternateTags.some(tag => /hreflang=["']x-default["']/i.test(tag) && tag.includes(expectedHref))) {
      problems.push("Missing self x-default hreflang: " + path.relative(root, file));
    }
    for (const tag of alternateTags) {
      const href = tag.match(/\\bhref=["']([^"']+)["']/i)?.[1];
      if (!href || !href.includes("/europe/")) continue;
      let targetPath;
      try {
        const url = new URL(href);
        const match = url.pathname.match(/^\\/europe\\/([^/]+)\\/([^/]+)\\/?$/i);
        if (!match) continue;
        targetPath = path.join(publicDir, "europe", match[1], match[2], "index.html");
      } catch { continue; }
      if (!fs.existsSync(targetPath)) problems.push("Broken Europe hreflang target " + href + " from " + path.relative(root, file));
    }
  }
}

const duplicateCanonicals = [...canonicalGroups.entries()].filter(([, pages]) => pages.length > 1);
console.log("[sitewide-consistency-audit] " + JSON.stringify({
  pagesChecked: files.length,
  sharedHeaders: headerCount,
  sharedFooters: footerCount,
  europePagesChecked: europePages,
  duplicateCanonicalGroups: duplicateCanonicals.length,
  criticalIssueCount: problems.length
}));
if (duplicateCanonicals.length) {
  for (const [canonical, pages] of duplicateCanonicals.slice(0, 20)) {
    console.warn("[sitewide-consistency-audit] Duplicate canonical " + canonical + ": " + pages.join(", "));
  }
}
if (problems.length) {
  console.error("[sitewide-consistency-audit] " + problems.slice(0, 40).join("\\n"));
  throw new Error("Sitewide consistency audit failed with " + problems.length + " issue(s).");
}
console.log("[sitewide-consistency-audit] All non-homepage pages use the approved shared header/footer and Europe hreflang structure.");
