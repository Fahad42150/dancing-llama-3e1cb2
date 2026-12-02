import fs from "node:fs";
import path from "node:path";

const publicRoot = path.resolve("public");
const excludedDirectories = new Set([
  "articles", "blog", "portfolio", "pricing",
  "canada-service-areas", "usa-service-areas",
]);

const logos = [
  "/images/client-logos/6971452cbfff2456b5c4248e.webp",
  "/images/client-logos/854221473_39756464777285055_7813622393921323408_n.jfif",
  "/images/client-logos/header-logo.webp",
  "/images/client-logos/images (1).webp",
  "/images/client-logos/images.jfif",
  "/images/client-logos/images.webp",
];

const section = `
<section id="fjx-client-trust-section" class="fjx-client-trust" aria-labelledby="fjx-client-trust-title">
  <div class="fjx-client-trust__inner">
    <p class="fjx-client-trust__eyebrow">Our client partners</p>
    <h2 id="fjx-client-trust-title">Trusted by Our Clients</h2>
    <p class="fjx-client-trust__intro">We value the businesses that choose FJX Studio for their eCommerce and operational support.</p>
  </div>
  <div class="fjx-client-trust__marquee" aria-label="Client partner logos">
    <div class="fjx-client-trust__track">
      ${[...logos, ...logos].map((src) => `<div class="fjx-client-trust__logo"><img src="${src}" alt="Client partner logo" loading="lazy" decoding="async"></div>`).join("\n      ")}
    </div>
  </div>
</section>
<style id="fjx-client-trust-styles">
.fjx-client-trust{padding:54px 0;background:#fff;border-top:1px solid #e8ece5;border-bottom:1px solid #e8ece5;overflow:hidden}
.fjx-client-trust *{box-sizing:border-box}
.fjx-client-trust__inner{width:min(1100px,calc(100% - 40px));margin:0 auto;text-align:center}
.fjx-client-trust__eyebrow{margin:0 0 8px;color:#63831e;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.fjx-client-trust h2{margin:0;color:#202326;font-size:clamp(26px,3.5vw,36px);line-height:1.2;letter-spacing:-.03em}
.fjx-client-trust__intro{max-width:620px;margin:12px auto 28px;color:#626b70;font-size:15px;line-height:1.7}
.fjx-client-trust__marquee{width:100%;overflow:hidden}
.fjx-client-trust__track{display:flex;width:max-content;align-items:center;animation:fjx-client-logo-scroll 32s linear infinite;will-change:transform}
.fjx-client-trust__marquee:hover .fjx-client-trust__track{animation-play-state:paused}
.fjx-client-trust__logo{display:flex;flex:0 0 176px;height:92px;align-items:center;justify-content:center;padding:14px 22px}
.fjx-client-trust__logo img{display:block;max-width:100%;max-height:62px;width:auto;height:auto;object-fit:contain}
@keyframes fjx-client-logo-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media(min-width:760px){.fjx-client-trust__logo{flex-basis:208px;height:104px;padding:14px 28px}}
@media(max-width:520px){.fjx-client-trust{padding:42px 0}.fjx-client-trust__logo{flex-basis:148px;height:84px;padding:12px 18px}}
@media(prefers-reduced-motion:reduce){.fjx-client-trust__track{animation:none;flex-wrap:wrap;justify-content:center;width:100%}.fjx-client-trust__logo{flex:1 1 140px}}
</style>`;

function collectHtmlFiles(directory) {
  const found = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (excludedDirectories.has(entry.name)) continue;
    const child = path.join(directory, entry.name);
    const indexFile = path.join(child, "index.html");
    if (fs.existsSync(indexFile)) found.push(indexFile);
    found.push(...collectHtmlFiles(child));
  }
  return found;
}

const sectionPattern = /<section\b[^>]*id=["']fjx-client-trust-section["'][\s\S]*?<\/section>/i;
const stylesPattern = /<style\b[^>]*id=["']fjx-client-trust-styles["'][^>]*>[\s\S]*?<\/style>/i;
const sectionMarkup = section.match(/<section[\s\S]*?<\/section>/i)[0];
const styleMarkup = section.match(/<style[\s\S]*?<\/style>/i)[0];
const pricingPattern = /<section\b[^>]*class=["'][^"']*\bfjx-price-section\b[^"']*["'][^>]*>[\s\S]*?<\/section>/i;

let updated = 0;
let skipped = 0;
for (const file of collectHtmlFiles(publicRoot)) {
  let html = fs.readFileSync(file, "utf8");
  const relativePath = path.relative(publicRoot, file).toLowerCase();
  const isServicePage = /(^|[/_-])services?([/_.-]|$)|inksoft|ecommerce|e-commerce|virtual-assistant|store-management|store-manager/.test(relativePath);
  const existingSection = sectionPattern.exec(html);

  if (existingSection) {
    html = html.replace(sectionPattern, sectionMarkup);
    if (stylesPattern.test(html)) html = html.replace(stylesPattern, styleMarkup);
    else html = html.replace("</head>", styleMarkup + "\n</head>");
    fs.writeFileSync(file, html);
    updated += 1;
    continue;
  }

  const pricingMatch = pricingPattern.exec(html);
  let insertionPoint = pricingMatch ? pricingMatch.index + pricingMatch[0].length : -1;

  if (insertionPoint < 0 && isServicePage) {
    const mainClose = html.lastIndexOf("</main>");
    const bodyClose = html.lastIndexOf("</body>");
    insertionPoint = mainClose >= 0 ? mainClose : bodyClose;
  }

  if (insertionPoint < 0) {
    skipped += 1;
    continue;
  }

  html = html.slice(0, insertionPoint) + "\n" + section + html.slice(insertionPoint);
  if (!stylesPattern.test(html)) html = html.replace("</head>", styleMarkup + "\n</head>");
  fs.writeFileSync(file, html);
  updated += 1;
}

console.log(`Updated the Trusted by Our Clients marquee on ${updated} service pages; ${skipped} non-service pages were skipped.`);
