import fs from "node:fs";
import path from "node:path";

const publicRoot = path.resolve("public");
const excludedDirectories = new Set([
  "articles", "blog", "portfolio", "pricing", "services",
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
    <div class="fjx-client-trust__logos">
      ${logos.map((src) => `<div class="fjx-client-trust__logo"><img src="${src}" alt="Client partner logo" loading="lazy" decoding="async"></div>`).join("\n      ")}
    </div>
  </div>
</section>
<style id="fjx-client-trust-styles">
.fjx-client-trust{padding:54px 0;background:#fff;border-top:1px solid #e8ece5;border-bottom:1px solid #e8ece5}
.fjx-client-trust *{box-sizing:border-box}
.fjx-client-trust__inner{width:min(1100px,calc(100% - 40px));margin:0 auto;text-align:center}
.fjx-client-trust__eyebrow{margin:0 0 8px;color:#63831e;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.fjx-client-trust h2{margin:0;color:#202326;font-size:clamp(26px,3.5vw,36px);line-height:1.2;letter-spacing:-.03em}
.fjx-client-trust__intro{max-width:620px;margin:12px auto 28px;color:#626b70;font-size:15px;line-height:1.7}
.fjx-client-trust__logos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:center}
.fjx-client-trust__logo{display:flex;min-width:0;height:92px;align-items:center;justify-content:center;padding:14px 18px;border:1px solid #e8ece5;border-radius:14px;background:#fff}
.fjx-client-trust__logo img{display:block;max-width:100%;max-height:62px;width:auto;height:auto;object-fit:contain}
@media(min-width:760px){.fjx-client-trust__logos{grid-template-columns:repeat(6,minmax(0,1fr));gap:16px}.fjx-client-trust__logo{height:104px}}
@media(max-width:520px){.fjx-client-trust{padding:42px 0}.fjx-client-trust__logos{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.fjx-client-trust__logo{height:84px;padding:12px}}
</style>`;

function collectHtmlFiles(directory) {
  const found = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (excludedDirectories.has(entry.name)) continue;
    const indexFile = path.join(directory, entry.name, "index.html");
    if (fs.existsSync(indexFile)) found.push(indexFile);
    found.push(...collectHtmlFiles(path.join(directory, entry.name)));
  }
  return found;
}

let updated = 0;
let skipped = 0;
for (const file of collectHtmlFiles(publicRoot)) {
  let html = fs.readFileSync(file, "utf8");
  if (html.includes('id="fjx-client-trust-section"')) {
    skipped += 1;
    continue;
  }
  const pricingSection = /<section\\b[^>]*class=["'][^"']*\\bfjx-price-section\\b[^"']*["'][^>]*>[\\s\\S]*?<\\/section>/i;
  const match = pricingSection.exec(html);
  if (!match) continue;
  const insertionPoint = match.index + match[0].length;
  html = html.slice(0, insertionPoint) + "\\n" + section + html.slice(insertionPoint);
  fs.writeFileSync(file, html);
  updated += 1;
}

console.log(`Added the Trusted by Our Clients section to ${updated} service pages; ${skipped} already had it.`);
