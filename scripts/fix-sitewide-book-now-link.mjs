import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const excluded = new Set([".git", "node_modules", "dist", ".vercel"]);
const bookingUrl = "https://calendar.app.google/rcBrto9c1AcELdXE8";
let filesScanned = 0;
let linksUpdated = 0;

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!excluded.has(entry.name)) walk(path.join(directory, entry.name));
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
    const file = path.join(directory, entry.name);
    filesScanned += 1;
    const html = fs.readFileSync(file, "utf8");
    const updated = html.replace(
      /(<a\b(?=[^>]*\bid=["']fjx-book-now-sitewide["'])[^>]*\bhref=["'])[^"']*(["'])/gi,
      (match, prefix, suffix) => prefix + bookingUrl + suffix
    );
    if (updated !== html) {
      fs.writeFileSync(file, updated, "utf8");
      linksUpdated += 1;
    }
  }
}

walk(root);
console.log("[Book Now link] Scanned " + filesScanned + " HTML files; normalized " + linksUpdated + " floating buttons.");
if (linksUpdated === 0) {
  throw new Error("No sitewide floating Book Now buttons were found; refusing a silent no-op.");
}
