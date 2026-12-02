import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public");
const base = "https://www.fjxstudio.com";

const pages = [
  {
    slug: "wordpress-website-management",
    title: "WordPress Website Management & Support | FJX Studio",
    description: "Remote WordPress website management support for maintenance, content updates, performance checks, plugin administration and troubleshooting.",
    heading: "WordPress Website Management & Support",
    intro: "Keep your WordPress website organized, current and easier to maintain. FJX Studio provides remote administrative and website support for businesses that need dependable help with routine WordPress tasks.",
    sections: [
      ["Website maintenance and updates", "Routine content and page updates, approved theme and plugin updates, basic site checks and maintenance coordination."],
      ["Plugin and configuration support", "Plugin installation and configuration assistance, settings checks, compatibility review and documentation of requested changes."],
      ["Content and page management", "Publish or revise supplied website content, update images and links, format pages and keep key information consistent."],
      ["Performance and troubleshooting", "Basic performance checks, issue reproduction, broken-link checks and coordination of fixes for common WordPress problems."],
      ["Security and backup coordination", "Routine security hygiene checks, backup-status verification and coordination with your hosting or technical team when specialist work is required."]
    ],
    links: [["WordPress store management","/woocommerce-wordpress-store-management/"],["eCommerce website management","/ecommerce-website-management-services/"],["Contact FJX Studio","/#contact"]]
  },
  {
    slug: "service-areas",
    title: "Service Areas | Remote Support Across the USA & Canada | FJX Studio",
    description: "Explore FJX Studio's remote eCommerce, virtual assistant, website and store management support for businesses serving the United States and Canada.",
    heading: "Service Areas",
    intro: "FJX Studio provides remote operational support to businesses serving customers across the United States and Canada. Work is delivered remotely, with scope, working hours, access and communication agreed for each engagement.",
    sections: [
      ["United States", "Explore remote support for businesses across the United States, including eCommerce store administration, product catalog support, team-store operations and virtual assistant services."],
      ["Canada", "Explore remote support for Canadian businesses, including online store maintenance, catalog updates, order administration and day-to-day virtual assistant support."],
      ["Remote-first delivery", "Service-area pages describe the markets we support; they do not imply a physical office or in-person availability in every listed city. Projects are scoped around your systems, time zone and business requirements."]
    ],
    links: [["USA service areas","/usa-service-areas/"],["Canada service areas","/canada-service-areas/"],["Contact FJX Studio","/#contact"]]
  },
  {
    slug: "virtual-assistant-for-coaches",
    title: "Virtual Assistant for Coaches | Client & Business Administration | FJX Studio",
    description: "Virtual assistant support for coaches, including scheduling, client onboarding, CRM updates, inbox administration, content operations and follow-up.",
    heading: "Virtual Assistant for Coaches",
    intro: "Spend more time coaching and less time coordinating the work around your practice. FJX Studio provides remote administrative support for independent coaches and coaching businesses, using your approved processes and communication guidelines.",
    sections: [
      ["Scheduling and inbox support", "Organize calendars, coordinate appointments, manage routine inbox tasks and prepare approved scheduling replies."],
      ["Client onboarding and follow-up", "Maintain onboarding checklists, organize client information, track next steps and send approved reminders."],
      ["CRM and records administration", "Update contact records, maintain pipeline notes, organize forms and keep client administration consistent."],
      ["Content and program operations", "Format supplied materials, schedule approved content, organize resources and assist with routine program administration."],
      ["Clear boundaries and approvals", "We support administration and implementation of materials you provide. Coaching, therapy, consulting and professional advice remain your responsibility."]
    ],
    links: [["Virtual assistant for coaching & consulting","/virtual-assistant-for-coaching-consulting/"],["Virtual assistant services","/virtual-assistant-services/"],["Contact FJX Studio","/#contact"]]
  },
  {
    slug: "embroidery-store-management",
    title: "Embroidery Store Management & Administrative Support | FJX Studio",
    description: "Remote embroidery store management support for product catalogs, digitized artwork coordination, order administration, product updates and customer follow-up.",
    heading: "Embroidery Store Management",
    intro: "Keep embroidery product listings, artwork details and order information organized with remote administrative support from FJX Studio. We work from your supplied product data, approved artwork and documented shop procedures.",
    sections: [
      ["Product catalog administration", "Organize product titles, descriptions, sizes, colors, pricing fields, images and product options using approved source information."],
      ["Artwork and decoration coordination", "Track supplied embroidery files, placement notes, stitch or decoration details and approval status. Technical digitizing and production decisions remain with your specialist team."],
      ["Order and customer administration", "Maintain order details, customer records, status notes and routine follow-up using your approved workflow."],
      ["Store content and maintenance", "Update product pages, collections, images and store information, and check that listings remain consistent."],
      ["Workflow and quality checks", "Use checklists to flag missing product data, artwork approvals or order details before they create avoidable delays."]
    ],
    links: [["Embroidery business virtual assistant","/embroidery-business-virtual-assistant/"],["Apparel store management","/apparel-store-management/"],["Contact FJX Studio","/#contact"]]
  },
  {
    slug: "screen-printing-store-management",
    title: "Screen Printing Store Management & Support | FJX Studio",
    description: "Remote screen printing store management support for product catalogs, artwork coordination, order administration, store updates and customer records.",
    heading: "Screen Printing Store Management",
    intro: "Support your screen printing business with organized online store and administrative workflows. FJX Studio helps maintain product information, coordinate supplied artwork details and keep routine order records up to date.",
    sections: [
      ["Online store and catalog updates", "Maintain product titles, descriptions, images, sizes, colors, variants and approved pricing information."],
      ["Artwork and job information", "Organize supplied artwork files, print-location notes, garment details, job references and approval status for your production team's review."],
      ["Order administration", "Update order records, track agreed status information, organize customer details and coordinate routine follow-up."],
      ["Store content maintenance", "Publish approved page edits, update collections and product details, and check key storefront information."],
      ["Documented handoffs", "Keep requested changes and missing information visible so your team can approve artwork, pricing and production decisions."]
    ],
    links: [["Screen printing shop virtual assistant","/screen-printing-shop-virtual-assistant/"],["InkSoft store management","/inksoft-store-management/"],["Contact FJX Studio","/#contact"]]
  }
];

const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const template = (page) => {
  const canonical = base + "/" + page.slug + "/";
  const sections = page.sections.map(([heading, body]) => `<article class="item"><h2>${esc(heading)}</h2><p>${esc(body)}</p></article>`).join("\n");
  const links = page.links.map(([label, href]) => `<a href="${esc(href)}">${esc(label)}</a>`).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="FJX Studio">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<style>
:root{color-scheme:light;--ink:#202326;--muted:#626b70;--lime:#9FE870;--pale:#f4f8e9;--line:#e6e9e2}
*{box-sizing:border-box}body{margin:0;font-family:Inter,Arial,sans-serif;color:var(--ink);line-height:1.7;background:#fff}a{color:inherit}
.wrap{width:min(1100px,calc(100% - 40px));margin:auto}.top{padding:20px 0;border-bottom:1px solid var(--line)}
.brand{font-weight:800;font-size:23px;text-decoration:none}.brand span{color:#82a92b}
.hero{padding:68px 0 58px;background:linear-gradient(135deg,#fff 55%,var(--pale))}
.eyebrow{font-size:13px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#63831e}
h1{font-size:clamp(36px,6vw,58px);line-height:1.1;letter-spacing:-.04em;max-width:950px;margin:15px 0}
.lead{font-size:19px;color:var(--muted);max-width:900px}
.cta{display:inline-block;margin-top:18px;padding:13px 22px;background:var(--lime);border-radius:10px;text-decoration:none;font-weight:800;color:#17210f}
.section{padding:54px 0}.section h2{font-size:27px;line-height:1.25}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}
.item{padding:22px;border:1px solid var(--line);border-radius:15px;background:#fff}.item h2{margin:0 0 8px;font-size:19px}.item p{margin:0;color:var(--muted)}
.band{background:#f7f8f5}.links{display:flex;flex-wrap:wrap;gap:18px}.links a{font-weight:700;color:#426d26}
.foot{padding:28px 0;border-top:1px solid var(--line);color:var(--muted);font-size:14px}
@media(max-width:600px){.hero{padding:48px 0}.section{padding:38px 0}}
</style>
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":page.title,"description":page.description,"url":canonical,"isPartOf":{"@type":"WebSite","name":"FJX Studio","url":base+"/"}})}</script>
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="/">FJX <span>Studio</span></a></div></header>
<main>
<section class="hero"><div class="wrap"><div class="eyebrow">FJX Studio · Remote business support</div><h1>${esc(page.heading)}</h1><p class="lead">${esc(page.intro)}</p><a class="cta" href="/#contact">Discuss your requirements</a></div></section>
<section class="section"><div class="wrap"><h2>How we can help</h2><div class="grid">${sections}</div></div></section>
<section class="section band"><div class="wrap"><h2>Related services and resources</h2><nav class="links">${links}</nav></div></section>
</main>
<footer class="foot"><div class="wrap"><a href="/">FJX Studio</a> · Remote eCommerce, website and virtual assistant support · <a href="/#contact">Contact</a></div></footer>
</body>
</html>`;
};

for (const page of pages) {
  const dir = path.join(root, page.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), template(page), "utf8");
}

const sitemapPath = path.join(root, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  let sitemap = fs.readFileSync(sitemapPath, "utf8");
  const today = new Date().toISOString().slice(0, 10);
  for (const page of pages) {
    const url = base + "/" + page.slug + "/";
    if (!sitemap.includes("<loc>" + url + "</loc>")) {
      sitemap = sitemap.replace("</urlset>", `<url><loc>${url}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>`);
    }
  }
  fs.writeFileSync(sitemapPath, sitemap, "utf8");
}
console.log("Activated " + pages.length + " destination pages and updated sitemap.xml.");
