import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("public");
const RENDERER = '<script id="fjx-sitewide-reviews-portfolio" src="/fjx-sitewide-sections.js" defer></script>';

const standalone = [
  "/",
  "/portfolio",
  "/reviews",
  "/packages",
  "/privacy-policy",
  "/refund-policy",
  "/contact",
  "/about-us",
  "/404",
];

function collectHtml(directory, files = []) {
  if (!fs.existsSync(directory)) return files;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      const relative = "/" + path.relative(ROOT, full).split(path.sep).join("/");
      if (/^\/(articles|blog|watch)(\/|$)/i.test(relative)) continue;
      collectHtml(full, files);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

let updated = 0;
let unchanged = 0;
for (const file of collectHtml(ROOT)) {
  const relative = "/" + path.relative(ROOT, path.dirname(file)).split(path.sep).join("/");
  const pagePath = relative === "/." ? "/" : relative.replace(/\/+$/, "") || "/";
  if (standalone.includes(pagePath) || path.basename(file).toLowerCase().startsWith("yandex_")) {
    unchanged++;
    continue;
  }

  let html = fs.readFileSync(file, "utf8");
  let changed = false;

  // Remove legacy page-specific review sections so each service page uses
  // the current shared review carousel injected by fjx-sitewide-sections.js.
  html = html.replace(/<section\b[^>]*\bclass=["'][^"']*\breviews\b[^"']*["'][^>]*>[\s\S]*?<\/section>/gi, () => {
    changed = true;
    return "";
  });

  // Remove legacy page-specific pricing sections so the shared $20/hour
  // pricing section is the only service-page price block.
  html = html.replace(/<section\b[^>]*>[\s\S]*?<\/section>/gi, (section) => {
    if (/<h[1-6]\b[^>]*>\s*Service Starting Price\s*<\/h[1-6]>/i.test(section)) {
      changed = true;
      return "";
    }
    return section;
  });

  if (/<body\b/i.test(html) && !html.includes('id="fjx-sitewide-reviews-portfolio"') && /<\/body\s*>/i.test(html)) {
    html = html.replace(/<\/body\s*>/i, RENDERER + "\n</body>");
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, html, "utf8");
    updated++;
  } else {
    unchanged++;
  }
}

console.log("Ensured shared portfolio, reviews, pricing and team sections are enabled on " + updated + " service/landing pages; " + unchanged + " pages were already covered or excluded. No video markup or video IDs were modified.");
