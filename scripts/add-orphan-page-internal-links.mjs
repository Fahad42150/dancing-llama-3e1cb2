import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve("public");
const REGION_ROOT = path.join(ROOT, "service-areas");
const CANADIAN_REGIONS = new Set([
  "alberta", "british-columbia", "manitoba", "new-brunswick",
  "newfoundland-and-labrador", "northwest-territories", "nova-scotia",
  "nunavut", "ontario", "prince-edward-island", "quebec",
  "saskatchewan", "yukon"
]);
const GENERAL_SLUGS = [
  "fractional-cfo-services", "magento-inventory-order-management", "orgdermygear",
  "inksoft-va", "ecommerce-account-management-services", "build-orgdermygear-store",
  "virtual-assistant-for-food-and-beverage", "full-service-payroll-services",
  "inksoft-products-addition", "hockey-team-logo-design",
  "virtual-assistant-for-consumer-packaged-goods",
  "orgdermygear-store-setup-and-product-catalog-management", "setup-ordermygear-store",
  "virtual-assistant-for-health-and-wellness", "build-chipply-store",
  "best-ordermygear-product-upload-service-services-usa-canada",
  "ecommerce-catalog-product-management", "inventory-consulting-services",
  "esports-team-logo-design", "multichannel-ecommerce-inventory-management",
  "fractional-controller-services", "ecommerce-management-services",
  "bigcommerce-inventory-management", "setup-products-in-cazrom",
  "best-ordermygear-store-management-product-upload-services-services-usa-canada",
  "cazrom-virtual-assitant", "shopify-inventory-management",
  "full-service-accounting-services", "ecommerce-operations-management",
  "lacrosse-team-logo-design", "ecommerce-fulfillment-shipping-support",
  "virtual-assistant-for-churches", "virtual-assistant-for-private-healthcare",
  "best-ordermygear-store-setup-service-services-usa-canada",
  "shopify-store-management-services", "tax-services", "inksoft-catalog-update",
  "financial-client-services-assistant", "virtual-assistant-for-nonprofit-organizations"
];

const esc = (value) => String(value).replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
function plainText(value) {
  return value.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ").replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
}
async function walkHtml(dir) {
  const found = [];
  let entries = [];
  try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return found; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...await walkHtml(full));
    else if (entry.isFile() && entry.name.toLowerCase() === "index.html") found.push(full);
  }
  return found;
}
async function pageLabel(file, fallback) {
  const html = await fs.readFile(file, "utf8");
  const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return plainText(h1?.[1] || title?.[1] || fallback).replace(/\s*\|\s*FJX Studio\s*$/i, "") || fallback;
}
async function buildRegionGroups() {
  const groups = new Map();
  let regions = [];
  try { regions = await fs.readdir(REGION_ROOT, { withFileTypes: true }); } catch { return groups; }
  for (const regionEntry of regions) {
    if (!regionEntry.isDirectory()) continue;
    const region = regionEntry.name.toLowerCase();
    const country = CANADIAN_REGIONS.has(region) ? "canada" : "usa";
    const regionDir = path.join(REGION_ROOT, region);
    const files = await walkHtml(regionDir);
    const matching = files.filter((file) => {
      const relative = path.relative(regionDir, path.dirname(file)).split(path.sep);
      if (relative.length !== 1) return false;
      const slug = relative[0].toLowerCase();
      return slug.startsWith("inksoft-webtore-store-setup")
        || slug.startsWith("ecommerce-store-management")
        || slug.startsWith("best-virtual-assistant")
        || slug.endsWith("team-store-management");
    });
    if (!matching.length) continue;
    const items = [];
    for (const file of matching) {
      const slug = path.basename(path.dirname(file));
      const href = "/" + path.relative(ROOT, path.dirname(file)).split(path.sep).join("/") + "/";
      items.push({ href, label: await pageLabel(file, slug.replaceAll("-", " ")) });
    }
    items.sort((a, b) => a.label.localeCompare(b.label));
    if (!groups.has(country)) groups.set(country, new Map());
    groups.get(country).set(region, items);
  }
  return groups;
}
function sectionMarkup(id, heading, intro, groups) {
  const groupMarkup = [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))
    .map(([region, items]) => {
      const regionLabel = region.split("-").map(x => x.charAt(0).toUpperCase() + x.slice(1)).join(" ");
      const cards = items.map(item =>
        '<a class="service-card" href="' + esc(item.href) + '"><span>' + esc(item.label) +
        '</span><span class="arrow" aria-hidden="true">→</span></a>'
      ).join("");
      return '<section class="fjx-orphan-region"><h3>' + esc(regionLabel) +
        '</h3><div class="grid">' + cards + '</div></section>';
    }).join("\n");
  return '<section id="' + esc(id) + '" class="section band fjx-orphan-directory"><div class="wrap">' +
    '<p class="eyebrow">Explore by location</p><h2>' + esc(heading) + '</h2><p class="lead">' +
    esc(intro) + '</p>' + groupMarkup + '</div></section>';
}
async function inject(file, marker, markup) {
  let html;
  try { html = await fs.readFile(file, "utf8"); }
  catch { console.warn("[orphan-links] Missing hub:", file); return false; }
  const idValue = marker.match(/id=["']([^"']+)["']/i)?.[1];
  let cleaned = false;
  if (idValue) {
    html = html.replace(/<[^>]+>/g, (tag) => {
      let seen = false;
      const idAttribute = new RegExp("\\bid=[\"']" + idValue + "[\"']", "gi");
      return tag.replace(idAttribute, (match) => {
        if (seen) { cleaned = true; return ""; }
        seen = true;
        return match;
      });
    });
  }
  if (html.includes(marker)) {
    if (cleaned) await fs.writeFile(file, html, "utf8");
    return cleaned;
  }
  const section = markup;
  if (/<\/main>/i.test(html)) html = html.replace(/<\/main>/i, section + "\n</main>");
  else if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, section + "\n</body>");
  else html += section;
  await fs.writeFile(file, html, "utf8");
  return true;
}

const regionGroups = await buildRegionGroups();
let totalRegionLinks = 0;
for (const [country, groups] of regionGroups) {
  for (const items of groups.values()) totalRegionLinks += items.length;
  const target = path.join(ROOT, country === "canada" ? "canada-service-areas/index.html" : "usa-service-areas/index.html");
  const heading = country === "canada" ? "Additional Canadian Province Service Pages" : "Additional USA State Service Pages";
  const intro = country === "canada"
    ? "Browse additional remote store-management, InkSoft setup, eCommerce administration and virtual assistant service pages by province."
    : "Browse additional remote store-management, InkSoft setup, eCommerce administration and virtual assistant service pages by state.";
  await inject(target, 'id="fjx-orphan-links-' + country + '"',
    sectionMarkup("fjx-orphan-links-" + country, heading, intro, groups));
}

const generalItems = [];
let generalCount = 0;
for (const slug of GENERAL_SLUGS) {
  const candidates = [path.join(ROOT, slug, "index.html"), path.join(ROOT, slug + ".html")];
  let file = null;
  for (const candidate of candidates) {
    try { await fs.access(candidate); file = candidate; break; } catch {}
  }
  if (!file) { console.warn("[orphan-links] General service page not found:", slug); continue; }
  generalItems.push({ href: "/" + slug + "/", label: await pageLabel(file, slug.replaceAll("-", " ")) });
  generalCount++;
}
const generalGroups = new Map([["Specialist services and platform support", generalItems]]);
const generalMarkup = sectionMarkup(
  "fjx-orphan-links-general", "Additional Specialist Services",
  "Explore specialist eCommerce, inventory, accounting, platform and industry support services from FJX Studio.",
  generalGroups
);
await inject(path.join(ROOT, "services/index.html"), 'id="fjx-orphan-links-general"', generalMarkup);

console.log("[orphan-links] Added " + totalRegionLinks + " location-page links across USA/Canada hubs and " + generalCount + " specialist service links to /services/.");
