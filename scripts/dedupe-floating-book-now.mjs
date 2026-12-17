import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const excluded = new Set([".git", "node_modules", "dist", ".vercel"]);
const runtime = `<script id="fjx-floating-book-now-dedupe-v3">
(function () {
  var bookingUrl = "https://calendar.app.google/rcBrto9c1AcELdXE8";
  function keepOne() {
    var candidates = Array.prototype.slice.call(document.querySelectorAll("a"))
      .filter(function (link) {
        if ((link.textContent || "").replace(/\\s+/g, " ").trim().toLowerCase() !== "book now") return false;
        return window.getComputedStyle(link).position === "fixed";
      });
    if (!candidates.length) return;
    var keeper = candidates.find(function (link) {
      return link.id === "fjx-book-now-sitewide";
    });
    if (!keeper) {
      candidates.sort(function (a, b) {
        var leftA = parseFloat(window.getComputedStyle(a).left);
        var leftB = parseFloat(window.getComputedStyle(b).left);
        return (Number.isFinite(leftA) ? leftA : 999999) - (Number.isFinite(leftB) ? leftB : 999999);
      });
      keeper = candidates[0];
    }
    keeper.id = "fjx-book-now-sitewide";
    keeper.href = bookingUrl;
    keeper.style.setProperty("background-color", "#9FE870", "important");
    candidates.forEach(function (link) {
      if (link !== keeper) link.remove();
    });
  }
  keepOne();
  new MutationObserver(keepOne).observe(document.documentElement, { childList: true, subtree: true });
})();
</script>`;

let scanned = 0;
let injected = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!excluded.has(entry.name)) walk(path.join(dir, entry.name));
      continue;
    }
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".html")) continue;
    const file = path.join(dir, entry.name);
    let html = fs.readFileSync(file, "utf8");
    scanned += 1;
    if (html.includes('id="fjx-floating-book-now-dedupe-v3"')) continue;
    if (!/<\/body\s*>/i.test(html)) continue;
    html = html.replace(/<\/body\s*>/i, runtime + "\n</body>");
    fs.writeFileSync(file, html, "utf8");
    injected += 1;
  }
}
walk(root);
console.log("[Book Now dedupe] Scanned " + scanned + " HTML files; installed duplicate protection on " + injected + " pages.");
if (injected === 0 && scanned === 0) throw new Error("No HTML pages were found for Book Now duplicate protection.");
