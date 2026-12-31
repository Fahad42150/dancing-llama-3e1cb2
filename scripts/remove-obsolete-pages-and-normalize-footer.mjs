import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve(process.argv[2] || "public");
const removedSlugs = new Set(["best-virtual-assistant-belay-virtual-assistant-usa-canada","best-virtual-assistant-myoutdesk-pricing-usa-canada","best-virtual-assistant-myoutdesk-virtual-assistant-usa-canada","best-virtual-assistant-wishup-virtual-assistant-usa-canada","best-virtual-assistant-fancy-hands-virtual-assistant-usa-canada","best-websites-like-fancy-hands-services-usa-canada","best-sites-like-fancy-hands-services-usa-canada","best-virtual-assistant-time-etc-virtual-assistant-usa-canada","best-virtual-assistant-byron-virtual-assistant-usa-canada","best-virtual-assistant-wing-virtual-assistant-usa-canada","best-virtual-assistant-cyberbacker-virtual-assistant-usa-canada","best-virtual-assistant-pineapple-virtual-assistant-usa-canada","best-virtual-assistant-sphere-rocket-virtual-assistant-usa-canada","best-virtual-assistant-boldly-virtual-assistant-usa-canada","best-virtual-assistant-posh-virtual-assistant-usa-canada","best-virtual-assistant-moneypenny-virtual-assistant-usa-canada","best-virtual-assistant-the-room-virtual-assistant-usa-canada","best-virtual-assistant-ymii-virtual-assistant-usa-canada","best-virtual-assistant-woodbows-virtual-assistant-usa-canada","best-virtual-assistant-virtalent-virtual-assistant-usa-canada","best-virtual-assistant-zirtual-virtual-assistant-usa-canada","best-virtual-assistant-shepherd-virtual-assistant-usa-canada","best-virtual-assistant-viva-virtual-assistant-usa-canada","best-virtual-assistant-bruntwork-virtual-assistant-usa-canada","best-virtual-assistant-brivity-virtual-assistant-usa-canada","best-virtual-assistant-upwork-virtual-assistant-usa-canada","best-virtual-assistant-fiverr-virtual-assistant-usa-canada","best-fiverr-virtual-assistant-services-usa-canada","best-peopleperhour-virtual-assistant-services-usa-canada","best-virtual-assistant-indeed-virtual-assistant-usa-canada","best-virtual-assistant-amex-virtual-assistant-usa-canada","best-virtual-assistant-hp-virtual-assistant-usa-canada","best-virtual-assistant-apple-virtual-assistant-usa-canada","best-virtual-assistant-microsoft-virtual-assistant-usa-canada","best-virtual-assistant-google-virtual-assistant-usa-canada","best-google-assistant-website-services-usa-canada","best-google-assistant-open-website-services-usa-canada","best-google-assistant-website-integration-services-usa-canada","best-google-sites-help-guide-services-usa-canada","best-real-green-customer-assistant-website-services-usa-canada"]);
const footerReplacement = "We design, build, and manage stunning eCommerce experiences for the USA and Canadian markets. Supporting eCommerce businesses since 2014 across Shopify, WooCommerce, InkSoft, and more.";

for (const slug of removedSlugs) {
  fs.rmSync(path.join(publicDir, slug), { recursive: true, force: true });
}

function walkHtml(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(fullPath, files);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) files.push(fullPath);
  }
  return files;
}

let footerFilesUpdated = 0;
let linksRemoved = 0;

for (const file of walkHtml(publicDir)) {
  let html = fs.readFileSync(file, "utf8");
  const before = html;

  html = html.replace(/<a\b[^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>/gi, (anchor, href) => {
    try {
      const pathname = new URL(href, "https://www.fjxstudio.com").pathname.replace(/^\/+|\/+$/g, "");
      if (removedSlugs.has(pathname)) {
        linksRemoved += 1;
        return "";
      }
    } catch {}
    return anchor;
  });

  // Route legacy footer Reviews links to the dedicated reviews page on every static page.
  html = html.replace(/<a\b([^>]*\bhref=["'](?:#testimonials|\/#testimonials)["'][^>]*)>([\s\S]*?)<\/a>/gi, (anchor, attributes, label) => {
    if (!/reviews/i.test(label.replace(/<[^>]*>/g, ""))) return anchor;
    return anchor.replace(/href=(["'])(?:#testimonials|\/#testimonials)\1/i, 'href="/reviews/"');
  });

  html = html.replace(/<footer\b[\s\S]*?<\/footer>/gi, (footer) => {
    const withUpdatedCopy = footer.replace(
      /(<p\b(?=[^>]*\bclass=["'][^"']*\bfjx-footer-copy\b[^"']*["'])[^>]*>)[\s\S]*?(<\/p>)/gi,
      (_match, openingTag, closingTag) => openingTag + footerReplacement + closingTag,
    );
    return withUpdatedCopy.replace(
      /(?:©\s*)?(?:<span\b[^>]*data-fjx-copyright-year[^>]*>)?\d{4}(?:<\/span>)?(?:\s*[-–]\s*\d{4})?\s+FJX Studio\.\s*All rights reserved\.?/gi,
      `© <span data-fjx-copyright-year>${new Date().getUTCFullYear()}</span> FJX Studio. All rights reserved.`,
    );
  });

  if (!html.includes('id="fjx-utc-copyright-year"')) {
    html = html.replace(
      /<\/body>/i,
      '<script id="fjx-utc-copyright-year">(function(){function sync(){var year=String(new Date().getUTCFullYear());document.querySelectorAll("[data-fjx-copyright-year]").forEach(function(node){if(node.textContent!==year)node.textContent=year;});}sync();document.addEventListener("visibilitychange",function(){if(!document.hidden)sync();});window.setInterval(sync,60000);})();</script></body>',
    );
  }
  if (html !== before) {
    fs.writeFileSync(file, html, "utf8");
    if (html.includes(footerReplacement)) footerFilesUpdated += 1;
  }
}

const sitemapPath = path.join(publicDir, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  let sitemap = fs.readFileSync(sitemapPath, "utf8");
  sitemap = sitemap.replace(/<url\b[^>]*>[\s\S]*?<\/url>/gi, (block) => {
    const loc = (block.match(/<loc>([\s\S]*?)<\/loc>/i) || [])[1];
    if (!loc) return block;
    try {
      const pathname = new URL(loc.trim()).pathname.replace(/^\/+|\/+$/g, "");
      return removedSlugs.has(pathname) ? "" : block;
    } catch {
      return block;
    }
  });
  fs.writeFileSync(sitemapPath, sitemap, "utf8");
}

console.log("[cleanup] Removed " + removedSlugs.size + " retired URL directories; normalized footer copy in " + footerFilesUpdated + " HTML file(s); removed " + linksRemoved + " internal link(s).");
