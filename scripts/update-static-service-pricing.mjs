import fs from "node:fs";
import path from "node:path";

const scanRoots = [path.resolve("public"), path.resolve("dist")];
let scanned = 0;
let updated = 0;
let unchanged = 0;
const remainingOldRates = new Set();

function collectHtml(directory, files = []) {
  if (!fs.existsSync(directory)) return files;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) collectHtml(file, files);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) files.push(file);
  }
  return files;
}

function normalizePricingSection(section) {
  return section
    .replace(/(<span\b[^>]*>\s*)\$30(?:\.00)?(\s*<\/span>)/gi, (_match, before, after) => before + "$20" + after)
    .replace(/(<strong\b[^>]*>\s*)\$30(?:\.00)?(?:\s*USD\s*\/\s*hour)?(\s*<\/strong>)/gi, (_match, before, after) => before + "$20 USD / hour" + after)
    .replace(/\$30(?:\.00)?(?=\s*(?:USD\s*\/\s*hour|\/\s*hour))/gi, "$20")
    .replace(/\\$30(?:\\.00)?(?=\\s*<small\\b)/gi, "$20")
    .replace(/Base rate:\s*US\$30(?:\.00)?\s*\/\s*hour/gi, "Base rate: US$20/hour");
}

function isPricingPage(file) {
  return /(^|[\\/])pricing[\\/]index\.html$/i.test(file.replace(/\\/g, "/"));
}

for (const root of scanRoots) {
  for (const file of collectHtml(root)) {
    scanned += 1;
    const original = fs.readFileSync(file, "utf8");
    let html = original;

    html = html.replace(
      /(<section\b[^>]*(?:id|class)=["'][^"']*(?:fjx-price-section|fjx-service-price)[^"']*["'][^>]*>[\s\S]*?<\/section>)/gi,
      (section) => normalizePricingSection(section)
    );

    if (isPricingPage(file)) {
      html = html
        .replace(/\$30(?=\s*(?:USD|\/|<\/))/gi, "$20")
        .replace(/"price"\s*:\s*"30\.00"/gi, '"price":"20.00"');
    }

    if (html !== original) {
      fs.writeFileSync(file, html, "utf8");
      updated += 1;
    } else unchanged += 1;

    const sections = [...html.matchAll(/<section\b[^>]*(?:id|class)=["'][^"']*(?:fjx-price-section|fjx-service-price)[^"']*["'][^>]*>[\s\S]*?<\/section>/gi)];
    if (sections.some(([section]) => /\$30(?:\.00)?/i.test(section))) remainingOldRates.add(file);
    if (isPricingPage(file) && (/\$30/i.test(html) || /"price"\s*:\s*"30\.00"/i.test(html))) remainingOldRates.add(file);
  }
}

console.log("Site-wide hourly pricing normalization: scanned " + scanned + " HTML files across public/ and dist/; updated " + updated + "; unchanged " + unchanged + ".");
if (remainingOldRates.size) {
  console.error("Old $30 starting rates remain in " + remainingOldRates.size + " pricing file(s): " + [...remainingOldRates].slice(0, 20).join(", "));
  process.exitCode = 1;
} else {
  console.log("Pricing audit passed: no $30 starting rates remain in service pricing sections or /pricing/.");
}
