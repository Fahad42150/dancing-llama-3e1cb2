import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public");
const sitemapPath = path.join(root, "sitemap.xml");
const base = "https://www.fjxstudio.com";
const shopTemplate = fs.readFileSync(path.join(root, "shopify-virtual-assistant-usa", "index.html"), "utf8");
const dataTemplate = fs.readFileSync(path.join(root, "ecommerce-data-entry-services", "index.html"), "utf8");

const states = [
["Alabama","AL","apparel sellers, school merchandise and regional online retailers","seasonal product uploads, variant details and routine order-status records"],
["Alaska","AK","specialty retailers, outdoor brands and remote customer markets","product availability details, shipping information and order tracking updates"],
["Arizona","AZ","home goods, apparel brands and growing direct-to-consumer stores","catalog refreshes, product variants, collection edits and inventory records"],
["Arkansas","AR","independent retailers, apparel sellers and small ecommerce teams","structured product entry, website content edits and order administration"],
["California","CA","fashion, beauty, lifestyle brands and multi-channel retailers","large catalog updates, product descriptions, collection organization and stock records"],
["Colorado","CO","outdoor equipment, active lifestyle brands and specialty stores","seasonal assortment changes, product options and storefront maintenance"],
["Connecticut","CT","specialty retail, home products and established small businesses","accurate product records, repeat catalog maintenance and order logs"],
["Delaware","DE","independent retailers, online boutiques and growing businesses","product information updates, order notes and recurring store administration"],
["Florida","FL","apparel, beauty, home, leisure and seasonal ecommerce businesses","seasonal product launches, promotion details and customer order updates"],
["Georgia","GA","apparel brands, specialty goods and regional online retailers","SKU entry, product categories, variants and order follow-up records"],
["Hawaii","HI","specialty goods, apparel, locally made products and tourism retail","clear product details, availability information and customer-facing order updates"],
["Idaho","ID","outdoor goods, specialty retail and independent online stores","catalog upkeep, inventory records and repeat order administration"],
["Illinois","IL","wholesale, consumer products and multi-category retailers","bulk product data, SKU changes, spreadsheet imports and order records"],
["Indiana","IN","manufacturing-led retailers, sports apparel and specialty stores","product attributes, approved pricing edits and website content updates"],
["Iowa","IA","agriculture-related retail, home products and independent ecommerce brands","spreadsheet-based product entry, inventory data and order follow-through"],
["Kansas","KS","specialty retail, apparel, home goods and small online businesses","catalog imports, product details, stock records and routine order updates"],
["Kentucky","KY","apparel, gifts, specialty food and regional ecommerce retailers","product options, seasonal catalog changes and order administration"],
["Louisiana","LA","apparel, gifts, specialty food and event-related retail","time-sensitive product edits, order notes and campaign-related content updates"],
["Maine","ME","outdoor products, specialty food, home goods and independent retailers","product page maintenance, shipping details and inventory records"],
["Maryland","MD","consumer goods, specialty retailers and service businesses with online sales","order administration, product data maintenance and approved content changes"],
["Massachusetts","MA","education-related retail, technology products and specialty ecommerce","detailed product attributes, listing consistency and documented order workflows"],
["Michigan","MI","automotive accessories, apparel, home goods and specialty retail","product variations, SKU and stock updates, order notes and catalog cleanup"],
["Minnesota","MN","consumer products, outdoor goods, apparel and multi-category ecommerce","consistent product information, collection updates and inventory administration"],
["Mississippi","MS","independent retailers, apparel sellers and local product brands","product uploads, website edits, order status records and spreadsheet updates"],
["Missouri","MO","home products, apparel, gifts and specialty online retailers","catalog revisions, category organization and order follow-up"],
["Montana","MT","outdoor goods, specialty retail, apparel and independent brands","accurate product details, availability records and order information"],
["Nebraska","NE","agriculture-related products, specialty retail and growing online stores","product data entry, catalog upkeep and recurring website changes"],
["Nevada","NV","apparel, beauty, events and direct-to-consumer brands","campaign product updates, collection changes and order administration"],
["New Hampshire","NH","outdoor products, specialty goods and independent online retailers","product descriptions, variants, approved price changes and order records"],
["New Jersey","NJ","wholesale, consumer goods, apparel and multi-channel retailers","bulk catalog edits, order updates and website content maintenance"],
["New Mexico","NM","artisan goods, apparel, specialty food and independent retailers","product descriptions, variant data, stock notes and order communications"],
["New York","NY","fashion, beauty, home goods and direct-to-consumer brands","frequent product launches, collection edits and storefront content updates"],
["North Carolina","NC","apparel, home goods, specialty manufacturing and online retail","product updates, order processing support and website maintenance"],
["North Dakota","ND","specialty retail, workwear, outdoor goods and independent ecommerce","product records, order notes and delivery information"],
["Ohio","OH","manufacturing, consumer goods, apparel and multi-location retailers","structured catalog updates, bulk data cleanup and order administration"],
["Oklahoma","OK","apparel, specialty retail, home products and small online brands","product page maintenance, inventory records and order workflows"],
["Oregon","OR","outdoor products, sustainable goods, apparel and independent brands","product descriptions, variants, collections and order communications"],
["Pennsylvania","PA","wholesale, specialty food, apparel and established retailers","product data, approved pricing changes, order records and website content"],
["Rhode Island","RI","independent boutiques, specialty goods and apparel businesses","catalog accuracy, product details and recurring order administration"],
["South Carolina","SC","apparel, home products, gifts and regional online retailers","seasonal listings, product options and routine storefront updates"],
["South Dakota","SD","specialty retail, outdoor goods, workwear and independent ecommerce","product records, inventory notes and order tracking information"],
["Tennessee","TN","apparel, music merchandise, gifts and growing online retailers","new product uploads, collection updates and customer order records"],
["Texas","TX","apparel, beauty, home goods and large online retail operations","high-volume product data, SKU variations, inventory updates and order queues"],
["Utah","UT","outdoor brands, active lifestyle products and specialty ecommerce","seasonal catalog changes, product variants and storefront content"],
["Vermont","VT","specialty food, artisan goods, outdoor products and independent retailers","detailed product descriptions, availability fields and catalog maintenance"],
["Virginia","VA","consumer goods, apparel, specialty retail and online businesses","product listing updates, order administration and website content changes"],
["Washington","WA","technology accessories, outdoor goods, lifestyle brands and ecommerce retailers","product catalog changes, inventory records and repeat order workflows"],
["West Virginia","WV","independent retailers, apparel sellers and specialty product businesses","product entry, stock information and practical daily store administration"],
["Wisconsin","WI","consumer goods, outdoor products, apparel and specialty retailers","catalog organization, variant details and order record maintenance"],
["Wyoming","WY","outdoor goods, specialty retail and independent online stores","product availability, listing accuracy and order status updates"]
];

const esc = (s) => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const replace = (html, re, value, label) => {
  if (!re.test(html)) throw new Error("Could not locate " + label + " in page template");
  return html.replace(re, value);
};
function updateHead(template, title, description, url, keywords, serviceType, state) {
  let html = template;
  html = replace(html, /<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>", "title");
  html = replace(html, /<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">', "meta description");
  html = replace(html, /<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + url + '">', "canonical");
  html = html.replace(/<meta name="keywords" content="[^"]*">/, '<meta name="keywords" content="' + esc(keywords) + '">');
  html = html.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">');
  html = html.replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(description) + '">');
  html = html.replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + url + '">');
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">');
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(description) + '">');
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify({"@context":"https://schema.org","@type":"Service","name":title,"serviceType":serviceType,"description":description,"url":url,"provider":{"@type":"Organization","@id":base+"/#business","name":"FJX Studio","url":base+"/"},"areaServed":{"@type":"AdministrativeArea","name":state}}) + '</script>');
  return html;
}
function makeFaq(state, kind, context) {
  if (kind === "shopify") return [
    ["What Shopify tasks can FJX Studio handle for " + state + " businesses?","Remote support can include product uploads, titles and descriptions, images, SKUs, variants, collections, approved inventory edits, order-status records and routine website updates. The exact task list and access permissions are agreed before work starts."],
    ["Can you update Shopify products and inventory?","Yes. We can enter supplied product information and make authorized stock-record updates using your source files and documented procedures. Physical stock counts and replenishment decisions remain with your team."],
    ["Can a Shopify VA help with order updates?","We can maintain agreed order records, update status fields where authorized, organize tracking information and flag exceptions. Refunds, payment decisions and sensitive customer actions require your approval."],
    ["Do you provide remote Shopify store support in " + state + "?","FJX Studio provides remote support to businesses operating in or serving " + state + ". Engagement scope, communication, access and working arrangements are confirmed during project setup."]
  ];
  return [
    ["What data entry work can FJX Studio provide in " + state + "?","Services can include product and SKU entry, spreadsheet updates, database maintenance, CRM record cleanup, order information, inventory fields, document processing and data quality checks based on your source information."],
    ["Can you work with Excel and CSV files?","Yes. We can work from structured Excel or CSV files, agreed templates and field instructions, then prepare or enter records using the agreed workflow."],
    ["How do you maintain data accuracy?","We confirm required fields and formatting rules, compare entries with the supplied source, identify missing or conflicting information and flag exceptions rather than guessing."],
    ["Do you offer remote data entry support for " + state + " businesses?","Yes. FJX Studio provides remote data entry support for businesses operating in or serving " + state + ". Project volume, access, turnaround expectations and review procedures are agreed before work begins."]
  ];
}
function page(template, state, kind) {
  const [name, code, niche, tasks] = state;
  const slug = name.toLowerCase().replaceAll(" ","-") + "-" + code.toLowerCase() + "-us";
  const baseSlug = kind === "shopify"
    ? "shopify-online-shop-store-virtual-assistant-va-products-upload-website-update-order-inventory-update"
    : "data-entry-services";
  const urlPath = "/" + baseSlug + "/" + slug + "/";
  const url = base + urlPath;
  const title = kind === "shopify"
    ? "Shopify Online Store Virtual Assistant in " + name + " (" + code + ") | FJX Studio"
    : "Data Entry Services in " + name + " (" + code + ") | FJX Studio";
  const description = kind === "shopify"
    ? "Shopify online store virtual assistant for " + name + " businesses. FJX Studio supports product uploads, website updates, order administration and inventory record updates, including " + tasks + "."
    : "Remote data entry services for " + name + " businesses. FJX Studio handles product and SKU data, Excel and CSV updates, inventory and order records, database cleanup and " + tasks + ".";
  const keywords = kind === "shopify"
    ? "Shopify online shop, Shopify online store, Shopify virtual assistant, Shopify VA, product upload, website update, order update, inventory update, " + name + " " + code + " USA"
    : "data entry services, online data entry, ecommerce data entry, product data entry, Excel data entry, database updates, " + name + " " + code + " USA";
  const faq = makeFaq(name, kind);
  const faqHtml = faq.map(([q,a]) => '<article class="item"><h3>' + esc(q) + '</h3><p class="muted">' + esc(a) + '</p></article>').join("");
  let main;
  if (kind === "shopify") {
    main = '<main>' +
      '<section class="hero"><div class="wrap"><div class="eyebrow">Remote Shopify store support · ' + esc(name + ", " + code + ", USA") + '</div><h1>Shopify Online Store Virtual Assistant for ' + esc(name) + ' Businesses</h1><p class="lead">FJX Studio provides remote Shopify online shop and store virtual assistant support for businesses in ' + esc(name) + '. Delegate product uploads, listing details, website updates, order administration and inventory record updates using your approved instructions. We can help organize ' + esc(niche) + ' with a consistent, documented workflow.</p><a class="cta" href="#contact">Discuss Your Shopify Requirements</a></div></section>' +
      '<section class="section"><div class="wrap"><h2>Shopify product uploads and catalog updates in ' + esc(name) + '</h2><p class="lead">Add and maintain product titles, descriptions, images, SKUs, variants, sizes, colors, tags, categories and supplied attributes. For businesses working with ' + esc(niche) + ', we follow your catalog standards and flag missing information for review.</p><div class="grid"><article class="item"><h3>Product listing and uploads</h3><p class="muted">Enter supplied product details, images, options and listing fields in the agreed Shopify workflow.</p></article><article class="item"><h3>SKU and variant management</h3><p class="muted">Maintain product identifiers, size and color options, variant relationships and catalog details from your source files.</p></article><article class="item"><h3>Collections and categories</h3><p class="muted">Organize products into approved collections, categories and tags to keep store navigation consistent.</p></article></div></div></section>' +
      '<section class="section band"><div class="wrap"><h2>Shopify website updates and store maintenance</h2><p class="lead">Keep product pages and storefront information current with approved text changes, image placement, formatting, collection edits and routine content maintenance. Theme development, custom coding and complex integrations are scoped separately.</p></div></section>' +
      '<section class="section"><div class="wrap"><h2>Shopify order and inventory updates</h2><p class="lead">Assist with authorized inventory record changes, stock fields, order detail checks, status tracking and tracking-note administration. Physical stock counts, fulfillment decisions, refunds, payment actions and customer exceptions remain under your business control unless explicitly approved and scoped.</p></div></section>' +
      '<section class="section band"><div class="wrap"><h2>How Shopify virtual assistant support works</h2><div class="grid"><article class="item"><h3>1. Confirm your workflow</h3><p class="muted">We review product volume, source data, platforms, permissions, priorities and reporting needs.</p></article><article class="item"><h3>2. Complete approved updates</h3><p class="muted">We follow your product standards and task instructions, check completed changes and escalate unclear records.</p></article><article class="item"><h3>3. Report progress</h3><p class="muted">You receive an agreed task summary with completed updates, exceptions and items requiring approval.</p></article></div></div></section>' +
      '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faqHtml + '</div><p class="muted">FJX Studio provides remote Shopify VA support. Service scope, access permissions, working arrangements and approvals are confirmed before work begins.</p><a class="cta" href="#contact">Ask About Shopify Support</a></div></section>' +
      '<section class="section band"><div class="wrap"><h2>Explore related FJX Studio services</h2><div class="links"><a href="/shopify-virtual-assistant-usa/">Shopify Virtual Assistant USA</a><a href="/shopify-store-management/">Shopify Store Management</a><a href="/ecommerce-product-upload-services/">eCommerce Product Upload Services</a><a href="/ecommerce-order-management/">eCommerce Order Management</a><a href="/ecommerce-inventory-management/">eCommerce Inventory Management</a></div></div></section></main>';
  } else {
    main = '<main>' +
      '<section class="hero"><div class="wrap"><div class="eyebrow">Remote data entry and administration · ' + esc(name + ", " + code + ", USA") + '</div><h1>Data Entry Services for Businesses in ' + esc(name) + '</h1><p class="lead">FJX Studio provides remote data entry services for ' + esc(name) + ' businesses that need accurate, organized digital records. We support product information, SKUs, spreadsheets, inventory fields, order data, database records and document processing, with workflows suited to ' + esc(niche) + '.</p><a class="cta" href="#contact">Discuss Your Data Entry Project</a></div></section>' +
      '<section class="section"><div class="wrap"><h2>Online and eCommerce data entry services in ' + esc(name) + '</h2><p class="lead">From new product records to recurring spreadsheet maintenance, we work from your source files, field definitions and review rules. Our support can include ' + esc(tasks) + '.</p><div class="grid"><article class="item"><h3>Product data entry</h3><p class="muted">Enter titles, descriptions, attributes, specifications, categories and other supplied listing information.</p></article><article class="item"><h3>SKU and variant entry</h3><p class="muted">Maintain product identifiers, sizes, colors, options and variant relationships from approved source data.</p></article><article class="item"><h3>Excel and CSV data entry</h3><p class="muted">Update spreadsheets, structure rows and columns, standardize formatting and prepare files for agreed imports.</p></article><article class="item"><h3>Inventory and order records</h3><p class="muted">Enter supplied stock quantities, availability fields, order details and internal tracking information.</p></article><article class="item"><h3>Database and CRM updates</h3><p class="muted">Maintain agreed records, correct formatting issues and identify duplicate or incomplete entries for review.</p></article><article class="item"><h3>Data cleanup and quality checks</h3><p class="muted">Check records against source information, flag missing fields and report inconsistent or conflicting values.</p></article></div></div></section>' +
      '<section class="section band"><div class="wrap"><h2>Data entry support shaped around your business</h2><p class="lead">Whether your team manages ' + esc(niche) + ', we can follow your naming conventions, templates, field requirements and approval process. We do not invent missing data or change business-critical information without authorization.</p></div></section>' +
      '<section class="section"><div class="wrap"><h2>Our data entry quality process</h2><div class="grid"><article class="item"><h3>1. Review source information</h3><p class="muted">Confirm source files, required fields, formatting rules and validation requirements.</p></article><article class="item"><h3>2. Enter and verify records</h3><p class="muted">Complete agreed updates and compare entries with supplied source material or templates.</p></article><article class="item"><h3>3. Flag exceptions</h3><p class="muted">Report missing, duplicate or conflicting information for your team to review.</p></article></div></div></section>' +
      '<section class="section band"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faqHtml + '</div><p class="muted">Project volume, source data, access permissions, turnaround expectations and review procedures are agreed before work begins.</p><a class="cta" href="#contact">Discuss Your Data Entry Requirements</a></div></section>' +
      '<section class="section"><div class="wrap"><h2>Explore related FJX Studio services</h2><div class="links"><a href="/ecommerce-data-entry-services/">eCommerce Data Entry Services USA</a><a href="/ecommerce-product-upload-services/">eCommerce Product Upload Services</a><a href="/ecommerce-store-management/">eCommerce Store Management</a><a href="/ecommerce-virtual-assistant/">eCommerce Virtual Assistant</a></div></div></section></main>';
  }
  let html = updateHead(template, title, description, url, keywords, kind === "shopify" ? "Shopify virtual assistant, product catalog uploads, website updates, order administration and inventory records" : "Remote data entry, eCommerce product data, spreadsheet and database administration", name);
  html = replace(html, /<main>[\s\S]*?<\/main>/, main, "main content");
  // Update contact copy and email subject while retaining the existing template contact/footer components.
  html = html.replace(/<h2>Let's Build Your Store Together<\/h2>/, "<h2>Let's Discuss Your " + (kind === "shopify" ? "Shopify Store" : "Data Entry") + " Project</h2>");
  html = html.replace(/<h2>Let's Discuss Your Project<\/h2>/, "<h2>Let's Discuss Your " + (kind === "shopify" ? "Shopify Store" : "Data Entry") + " Project</h2>");
  html = html.replace(/<p>Tell us about your platform,[\s\S]*?<\/p>/, "<p>Tell us about your " + (kind === "shopify" ? "Shopify store, product catalog, website updates, order and inventory tasks" : "data entry volume, source files, fields, spreadsheets and review workflow") + " in " + esc(name) + ". We'll review the requirements and agree a practical scope.</p>");
  html = html.replace(/<p>FJX Studio provides remote ecommerce data entry services to businesses serving USA\.[\s\S]*?<\/p>/, "<p>FJX Studio provides remote " + (kind === "shopify" ? "Shopify virtual assistant support" : "data entry services") + " to businesses operating in or serving " + esc(name) + ". Project scope, access and approvals are agreed before work begins.</p>");
  return {url, html};
}

let sitemap = fs.readFileSync(sitemapPath, "utf8");
let count = 0;
const urls = [];
for (const state of states) {
  for (const kind of ["shopify","data-entry"]) {
    const result = page(kind === "shopify" ? shopTemplate : dataTemplate, state, kind);
    const relative = result.url.replace(base + "/", "");
    const out = path.join(root, relative, "index.html");
    fs.mkdirSync(path.dirname(out), {recursive:true});
    fs.writeFileSync(out, result.html, "utf8");
    urls.push(result.url);
    const loc = "<loc>" + result.url + "</loc>";
    if (!sitemap.includes(loc)) sitemap = sitemap.replace("</urlset>", "  <url><loc>" + result.url + "</loc><changefreq>monthly</changefreq><priority>0.75</priority></url>\n</urlset>");
    count++;
  }
}
fs.writeFileSync(sitemapPath, sitemap, "utf8");
if (count !== 100 || new Set(urls).size !== 100) throw new Error("Expected 100 unique state pages, generated " + count);
console.log("[generate-shopify-and-data-entry-state-pages] Generated 100 pages with unique state-specific meta descriptions and copy using existing service page templates.");
