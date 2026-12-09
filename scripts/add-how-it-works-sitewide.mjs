import fs from "node:fs";
import path from "node:path";

const marker = 'id="fjx-how-it-works"';
const section = `
<section id="fjx-how-it-works" class="fjx-how-it-works" aria-labelledby="fjx-how-title">
  <div class="fjx-how-inner">
    <p class="fjx-how-eyebrow">A straightforward process</p>
    <h2 id="fjx-how-title">How It Works</h2>
    <p class="fjx-how-intro">From the first conversation to dependable day-to-day support, we make getting started with FJX Studio clear and simple.</p>
    <div class="fjx-how-grid">
      <article class="fjx-how-card"><span class="fjx-how-number">01</span><div><h3>Discover</h3><p>Tell us about your business, your goals and the support you need. We learn about your workflow, platforms and priorities.</p></div></article>
      <article class="fjx-how-card"><span class="fjx-how-number">02</span><div><h3>Plan</h3><p>We discuss the scope, agree on the tasks and outline a practical approach that fits your requirements.</p></div></article>
      <article class="fjx-how-card"><span class="fjx-how-number">03</span><div><h3>Get to Work</h3><p>Our team carries out the agreed eCommerce, online store or virtual assistant tasks with clear communication along the way.</p></div></article>
      <article class="fjx-how-card"><span class="fjx-how-number">04</span><div><h3>Review &amp; Support</h3><p>We review completed work with you, make agreed refinements and provide ongoing support according to your project arrangement.</p></div></article>
    </div>
    <div class="fjx-how-cta"><div><h3>Ready to talk about your project?</h3><p>Share what you need and we’ll help you plan the next step.</p></div><div class="fjx-how-actions"><a class="fjx-how-button" href="/contact/">Get in Touch</a><a class="fjx-how-link" href="https://calendar.app.google/S23mhjJCcXo7M2HE7" target="_blank" rel="noopener noreferrer">Book a Consultation</a></div></div>
  </div>
</section>
<style>
.fjx-how-works{width:100%;padding:clamp(46px,6vw,76px) 20px;background:#f4fcef;color:#171717;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}
.fjx-how-inner{width:min(1120px,100%);margin:0 auto}
.fjx-how-eyebrow{margin:0 0 10px;color:#5c8e2b;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.fjx-how-works h2{margin:0;color:#171717;font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;font-size:clamp(28px,4vw,40px);font-weight:800;letter-spacing:-.035em;line-height:1.15}
.fjx-how-intro{max-width:720px;margin:14px 0 30px;color:#525a50;font-size:16px;line-height:1.7}
.fjx-how-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.fjx-how-card{display:flex;flex-direction:column;gap:18px;min-width:0;padding:22px;border:1px solid #e1ead9;border-radius:16px;background:#fff;box-shadow:0 7px 22px rgba(23,23,23,.035)}
.fjx-how-number{display:grid;width:42px;height:42px;place-items:center;border-radius:12px;background:#b7e43b;color:#17210f;font-size:14px;font-weight:850}
.fjx-how-card h3{margin:0 0 8px;color:#171717;font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;font-size:18px;font-weight:800}
.fjx-how-card p{margin:0;color:#596158;font-size:14px;line-height:1.7}
.fjx-how-cta{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:22px;padding:24px;border-radius:16px;background:#202326;color:#fff}
.fjx-how-cta h3{margin:0 0 6px;color:#fff;font-size:19px;font-weight:800}
.fjx-how-cta p{margin:0;color:#e1e5dc;font-size:14px;line-height:1.6}
.fjx-how-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.fjx-how-button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:12px 18px;border-radius:11px;background:#b7e43b;color:#17210f!important;font-size:14px;font-weight:800;text-decoration:none}
.fjx-how-link{color:#fff!important;font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:4px}
@media(max-width:900px){.fjx-how-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.fjx-how-works{padding:42px 16px}.fjx-how-grid{grid-template-columns:1fr}.fjx-how-card{padding:19px}.fjx-how-cta{align-items:flex-start;flex-direction:column;padding:20px}.fjx-how-actions{align-items:flex-start;flex-direction:column;gap:13px}}
@media(prefers-reduced-motion:reduce){.fjx-how-works *{scroll-behavior:auto!important;transition:none!important}}
</style>`;

function collectHtml(directory, files = []) {
  if (!fs.existsSync(directory)) return files;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) collectHtml(file, files);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) files.push(file);
  }
  return files;
}

function insertBeforeFooter(html, block) {
  const footer = /<footer\b/i.exec(html);
  if (footer) return html.slice(0, footer.index) + block + "\n" + html.slice(footer.index);
  const mainClose = html.toLowerCase().lastIndexOf("</main>");
  if (mainClose >= 0) return html.slice(0, mainClose) + block + "\n" + html.slice(mainClose);
  return html.replace(/<\/body\s*>/i, block + "\n</body>");
}

let updated = 0;
for (const file of collectHtml(path.resolve("public"))) {
  let html = fs.readFileSync(file, "utf8");
  if (!/<\/body\s*>/i.test(html)) continue;
  const start = html.indexOf('<section id="fjx-how-it-works"');
  if (start >= 0) {
    const sectionEnd = html.indexOf("</section>", start);
    const styleEnd = html.indexOf("</style>", sectionEnd);
    const blockEnd = styleEnd >= 0 ? styleEnd + "</style>".length : sectionEnd + "</section>".length;
    if (blockEnd > start) html = html.slice(0, start) + html.slice(blockEnd);
  }
  html = insertBeforeFooter(html, section);
  fs.writeFileSync(file, html, "utf8");
  updated += 1;
}

const homepage = path.resolve("index.html");
if (fs.existsSync(homepage)) {
  let html = fs.readFileSync(homepage, "utf8");
  const runtime = `
<script>
(function () {
  var sectionMarkup = ${JSON.stringify(section)};
  function place() {
    var root = document.getElementById("root");
    if (!root || root.querySelector("#fjx-how-it-works")) return !!(root && root.querySelector("#fjx-how-it-works"));
    var template = document.createElement("template");
    template.innerHTML = sectionMarkup.trim();
    if (!template.content.firstElementChild) return false;
    var target = root.querySelector("#services, [id*='services'], #fjx-global-reviews, #contact, footer");
    root.insertBefore(template.content, target || null);
    return true;
  }
  var root = document.getElementById("root");
  if (!root) return;
  // React owns #root and can replace its children after this script runs.
  // Observe first, then insert only after React has rendered real page content.
  // Keep observing so a later React remount cannot permanently remove this section.
  var observer = new MutationObserver(function () {
    place();
  });
  observer.observe(root, { childList: true, subtree: true });
  function placeAfterRender() {
    if (root.firstElementChild) place();
  }
  placeAfterRender();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", placeAfterRender, { once: true });
  }
})();
</script>`;
  if (!html.includes("fjx-how-it-works-homepage-runtime")) {
    html = html.replace("</body>", '<!-- fjx-how-it-works-homepage-runtime -->\\n' + runtime + "\n</body>");
    fs.writeFileSync(homepage, html, "utf8");
  }
}
console.log("[how-it-works] Added the shared How It Works section to " + updated + " static HTML pages and enabled it on the React homepage.");
