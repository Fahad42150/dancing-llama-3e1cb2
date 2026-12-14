import fs from "node:fs";
import path from "node:path";

const scanRoots = [path.resolve("public"), path.resolve("dist")];
let scanned = 0;
let updated = 0;
let unchanged = 0;

function collectHtml(directory, files = []) {
  if (!fs.existsSync(directory)) return files;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) collectHtml(file, files);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) files.push(file);
  }
  return files;
}

for (const root of scanRoots) for (const file of collectHtml(root)) {
  scanned += 1;
  const original = fs.readFileSync(file, "utf8");
  let html = original;
  html = html.replace(
    /(<section\b[^>]*(?:id|class)=["'][^"']*(?:fjx-price-section|fjx-service-price)[^"']*["'][^>]*>[\s\S]*?<\/section>)/gi,
    (section) => section
      .replace(/(<span>\s*)\$30(?:\.00)?(\s*<\/span>)/gi, (_match, before, after) => before + "$20" + after)
      .replace(/(<strong>\s*)\$30(?:\.00)?(?:\s*USD\s*\/\s*hour)?(\s*<\/strong>)/gi, (_match, before, after) => before + "$20 USD / hour" + after)
      .replace(/Base rate:\s*US\$30(?:\.00)?\s*\/\s*hour/gi, "Base rate: US$20/hour")
  );
  if (html !== original) {
    fs.writeFileSync(file, html, "utf8");
    updated += 1;
  } else unchanged += 1;
}
console.log("Final site-wide pricing normalization: scanned " + scanned + " HTML files across public/ and dist/; updated " + updated + "; unchanged " + unchanged + ".");
