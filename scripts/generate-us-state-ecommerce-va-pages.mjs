import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve("public");
const sitemapPath = path.join(publicDir, "sitemap.xml");
const baseUrl = "https://www.fjxstudio.com";
const ecomTemplatePath = path.join(publicDir, "ecommerce-store-management", "index.html");
const vaTemplatePath = path.join(publicDir, "virtual-assistant-usa", "index.html");

const states = [
["alabama","Alabama","AL","school spirit wear, regional retailers and service businesses","Keep seasonal product launches, school or team merchandise, and repeat customer orders organized across the catalog."],
["alaska","Alaska","AK","specialty retailers, outdoor brands and distributed customer groups","Make product availability, shipping details, order status and customer-facing website information clear for customers ordering across long distances."],
["arizona","Arizona","AZ","home goods, apparel brands, event merchandise and growing online retailers","Coordinate frequent catalog changes, product variants and order follow-ups while keeping storefront information current."],
["arkansas","Arkansas","AR","local retailers, apparel sellers and small business ecommerce teams","Maintain accurate product records and order queues when the same team handles sales, fulfillment and daily administration."],
["california","California","CA","direct-to-consumer brands, lifestyle products and multi-channel retailers","Keep large or frequently changing catalogs consistent across product pages, collections, inventory records and customer order updates."],
["colorado","Colorado","CO","outdoor equipment, active lifestyle brands and specialty stores","Manage seasonal assortment changes, product options, stock updates and website content as collections rotate."],
["connecticut","Connecticut","CT","specialty retail, home products and established small businesses","Support repeat catalog maintenance and order administration with clear approval steps and a dependable update log."],
["delaware","Delaware","DE","independent retailers, online boutiques and growing service-led businesses","Keep product information, order notes and website updates coordinated without adding unnecessary steps to a small operation."],
["florida","Florida","FL","apparel, beauty, home, leisure and seasonal ecommerce businesses","Prepare seasonal product updates, manage order status changes and keep promotions or website details aligned with the current offer."],
["georgia","Georgia","GA","apparel brands, specialty food, beauty and regional online retailers","Organize product categories, variants, SKU data and order follow-ups across a mix of recurring and newly added products."],
["hawaii","Hawaii","HI","specialty goods, apparel, locally made products and tourism-related retail","Keep product descriptions, stock information, delivery expectations and order communications accurate for local and remote buyers."],
["idaho","Idaho","ID","outdoor goods, specialty retail, apparel and independent online stores","Maintain a clean product catalog and consistent order records while the business balances online sales with other daily operations."],
["illinois","Illinois","IL","wholesale, consumer products, apparel and multi-category retailers","Coordinate larger product lists, SKU changes, bulk data updates and order administration across related product categories."],
["indiana","Indiana","IN","manufacturing-led retailers, sports apparel and specialty stores","Keep product attributes, pricing instructions, order notes and website content aligned as products are added or revised."],
["iowa","Iowa","IA","agriculture-related retail, home products and independent ecommerce brands","Handle structured product data, spreadsheet updates and order follow-through with a practical, repeatable workflow."],
["kansas","Kansas","KS","specialty retail, apparel, home goods and small online businesses","Organize catalog imports, product details, inventory records and routine order updates so store information stays usable."],
["kentucky","Kentucky","KY","apparel, gifts, specialty food and regional ecommerce retailers","Maintain clear product options and order records for stores with recurring collections, custom items or seasonal promotions."],
["louisiana","Louisiana","LA","apparel, gifts, specialty food and event-related retail","Coordinate time-sensitive product changes, order notes and customer updates around launches, campaigns and seasonal demand."],
["maine","Maine","ME","outdoor products, specialty food, home goods and independent retailers","Keep product pages, shipping information, inventory notes and order communications consistent for a focused product range."],
["maryland","Maryland","MD","professional services with online sales, consumer goods and specialty retailers","Support structured order administration, product data maintenance and content updates with clear access and approval boundaries."],
["massachusetts","Massachusetts","MA","education-related retail, technology products, apparel and specialty ecommerce","Maintain detailed product attributes, website content and order workflows where accuracy and documented handoffs matter."],
["michigan","Michigan","MI","automotive accessories, apparel, home goods and specialty retail","Coordinate product variations, SKU and stock updates, order tracking notes and recurring catalog cleanup."],
["minnesota","Minnesota","MN","consumer products, outdoor goods, apparel and multi-category ecommerce","Keep product information consistent across collections and support routine order and inventory administration."],
["mississippi","Mississippi","MS","independent retailers, apparel sellers and local product brands","Create a straightforward process for product uploads, website edits, order status updates and spreadsheet maintenance."],
["missouri","Missouri","MO","home products, apparel, gifts and specialty online retailers","Manage catalog revisions, category organization and order follow-ups without losing track of the latest approved product information."],
["montana","Montana","MT","outdoor goods, specialty retail, apparel and independent brands","Keep online product details, inventory records and customer order information clear for customers who rely on remote shopping."],
["nebraska","Nebraska","NE","agriculture-related products, specialty retail and growing online stores","Support practical catalog upkeep, product data entry, order administration and routine website changes."],
["nevada","Nevada","NV","apparel, beauty, events, hospitality retail and direct-to-consumer brands","Coordinate campaign-driven product updates, collection changes and order follow-ups while keeping storefront details current."],
["new-hampshire","New Hampshire","NH","outdoor products, specialty goods and independent online retailers","Maintain product descriptions, variants, pricing updates and order records through a clear, manageable workflow."],
["new-jersey","New Jersey","NJ","wholesale, consumer goods, apparel and multi-channel retailers","Keep product records, bulk catalog edits, order updates and website content synchronized across busy store operations."],
["new-mexico","New Mexico","NM","artisan goods, apparel, specialty food and independent retailers","Present product details clearly and maintain accurate variants, inventory notes and order communications for distinctive product ranges."],
["new-york","New York","NY","fashion, beauty, home goods, specialty retail and direct-to-consumer brands","Manage frequent product launches, collection edits, order status changes and website content across fast-moving catalogs."],
["north-carolina","North Carolina","NC","apparel, home goods, specialty manufacturing and online retail","Coordinate product updates, order processing support and website maintenance for brands balancing new products with repeat orders."],
["north-dakota","North Dakota","ND","specialty retail, workwear, outdoor goods and independent ecommerce","Keep product records, order notes and delivery information organized with reliable administrative handoffs."],
["ohio","Ohio","OH","manufacturing, consumer goods, apparel and multi-location retailers","Support structured product catalog updates, bulk data cleanup and order administration across broad product ranges."],
["oklahoma","Oklahoma","OK","apparel, specialty retail, home products and small online brands","Maintain product pages, inventory records and order workflows while keeping routine website updates moving."],
["oregon","Oregon","OR","outdoor products, sustainable goods, apparel and independent brands","Keep product descriptions, variants, collections and order communications aligned as product ranges evolve."],
["pennsylvania","Pennsylvania","PA","wholesale, specialty food, apparel and established retailers","Organize product data, pricing changes, order records and website content using documented review steps."],
["rhode-island","Rhode Island","RI","independent boutiques, specialty goods and apparel businesses","Maintain focused catalogs, update product pages and track routine order tasks with a clear and responsive workflow."],
["south-carolina","South Carolina","SC","apparel, home goods, gifts and seasonal retail","Coordinate seasonal catalog changes, product details, order updates and promotional website content."],
["south-dakota","South Dakota","SD","outdoor goods, specialty retail, apparel and independent ecommerce","Keep product listings and order administration organized with accurate source data and clear customer-facing information."],
["tennessee","Tennessee","TN","music merchandise, apparel, gifts and direct-to-consumer brands","Support product drops, variant maintenance, order follow-ups and website content updates around changing collections."],
["texas","Texas","TX","apparel, consumer goods, wholesale and high-volume online retailers","Coordinate broad product catalogs, bulk uploads, SKU changes, order queues and Shopify or WordPress website updates."],
["utah","Utah","UT","active lifestyle, outdoor goods, beauty and growing ecommerce brands","Maintain fast-changing product collections, inventory notes and order administration through repeatable operating procedures."],
["vermont","Vermont","VT","specialty food, outdoor goods, artisan products and independent stores","Keep product descriptions, variants, fulfillment details and order communications accurate for curated product ranges."],
["virginia","Virginia","VA","consumer products, apparel, professional services and online retailers","Support catalog maintenance, order administration and website content changes with clear access and approval controls."],
["washington","Washington","WA","technology accessories, outdoor products, apparel and direct-to-consumer brands","Coordinate detailed product data, inventory updates, order status communication and recurring website maintenance."],
["west-virginia","West Virginia","WV","independent retailers, outdoor goods, apparel and specialty stores","Keep product records, order notes and routine website content organized with a straightforward remote support process."],
["wisconsin","Wisconsin","WI","manufacturing, food products, outdoor goods and specialty retail","Maintain product attributes, pricing changes, catalog organization and order records across ongoing store operations."],
["wyoming","Wyoming","WY","outdoor goods, apparel, specialty retail and independent ecommerce","Keep product and fulfillment information clear while handling catalog edits, order tracking notes and recurring website updates."]
];

const ecomTasks = [
["Product catalog management","Product creation and editing, titles, descriptions, images, categories, collections, tags, SKUs, attributes, variants, pricing fields and approved bulk imports."],
["Order management support","Order queue review, status and tracking updates, fulfillment coordination, exception notes, customer follow-up drafts and returns or cancellation administration within your instructions."],
["Shopify store updates","Shopify product edits, collection organization, navigation and page content changes, inventory record updates and routine storefront checks."],
["WordPress and WooCommerce updates","WordPress page and post edits, WooCommerce product maintenance, category changes, image replacement and routine content updates."],
["Catalog quality checks","Check supplied product data for missing fields, inconsistent options, duplicate records, image mismatches and unclear prices before changes are published."],
["Ongoing store administration","Recurring product uploads, spreadsheet updates, order logs, product page reviews and documented handoffs for your internal team."]
];
const vaTasks = [
["Ecommerce virtual assistant","Product uploads, product listing edits, SKU and variant entry, collection updates, inventory records and routine online store administration."],
["Order processing assistant","Order list maintenance, status changes, tracking updates, fulfillment follow-up and escalation of exceptions using your written process."],
["Shopify and WooCommerce VA","Product page updates, category and collection organization, store content edits and routine checks in Shopify, WordPress and WooCommerce."],
["WordPress website assistant","Page and post publishing, formatting, image uploads, link checks and routine website content maintenance in your existing WordPress workflow."],
["Data entry and spreadsheet support","Product data entry, Excel and Google Sheets updates, data cleanup, SKU lists, order logs and organized task reporting."],
["Administrative virtual assistant","Inbox or task-list support, research, document organization, recurring checklists and follow-up coordination within an agreed scope."]
];

const esc = (v) => String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const replaceRequired = (html, pattern, value, label) => {
  if (!pattern.test(html)) throw new Error("Missing " + label + " in reference template");
  return html.replace(pattern, value);
};
const areaUrl = (state, slug) => baseUrl + "/service-areas/" + state[0] + "/" + slug + "/";

function head(html, title, description, url, schema, faqSchema) {
  html = replaceRequired(html, /<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>", "title");
  html = replaceRequired(html, /<meta name="description"[^>]*>/, '<meta name="description" content="' + esc(description) + '">', "description");
  html = replaceRequired(html, /<link rel="canonical"[^>]*>/, '<link rel="canonical" href="' + url + '">', "canonical");
  for (const [key, value] of [["og:title",title],["og:description",description],["og:url",url],["twitter:title",title],["twitter:description",description]]) {
    const re = new RegExp('<meta (?:property|name)="' + key.replace(":","\\:") + '"[^>]*>');
    html = replaceRequired(html, re, '<meta ' + (key.startsWith("og:") ? "property" : "name") + '="' + key + '" content="' + esc(value) + '">', key);
  }
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)];
  if (!blocks.length) throw new Error("No JSON-LD schema blocks found");
  html = html.replace(blocks[0][0], '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>');
  if (faqSchema && blocks.length > 1) html = html.replace(blocks[1][0], '<script type="application/ld+json">' + JSON.stringify(faqSchema) + '</script>');
  return html;
}

function ecomPage(state, template) {
  const name = state[1], code = state[2], angle = state[3], workflow = state[4];
  const slug = "ecommerce-store-management-" + code.toLowerCase();
  const url = areaUrl(state, slug);
  const title = "eCommerce Store Management in " + name + " | Product & Order Support | FJX Studio";
  const description = "eCommerce store management for " + name + " businesses: product catalog updates, order management, Shopify store support and WordPress or WooCommerce website updates.";
  const intro = "FJX Studio provides remote eCommerce store management support for businesses serving " + name + ". Delegate product catalog maintenance, order updates, Shopify administration and WordPress or WooCommerce website changes through a clearly scoped workflow.";
  const cards = ecomTasks.map((t) => '<div class="item"><h3>' + esc(t[0]) + '</h3><p class="muted">' + esc(t[1]) + '</p></div>').join("");
  const faq = [
    ["What eCommerce store management tasks can you handle in " + name + "?", "We can maintain product listings and catalog data, update order records and tracking information, make agreed Shopify changes, and update WordPress or WooCommerce pages and products. Exact tasks are confirmed before access is provided."],
    ["Can you add products and manage a large product catalog?", "Yes. We can add or edit products individually or work from an approved spreadsheet or import file where the platform supports it. You provide or approve product names, descriptions, images, SKUs, prices, variants and inventory values."],
    ["Do you manage orders and customer updates?", "We can support order administration, status and tracking updates, fulfillment coordination and prepared customer follow-ups. Refunds, cancellations, payment decisions and sensitive exceptions follow your explicit authorization and platform procedures."],
    ["Can you update Shopify and WordPress websites?", "Yes. We can discuss Shopify storefront tasks and WordPress or WooCommerce page, product, category and content updates. The available scope depends on your current setup, permissions and the specific change requested."],
    ["Is this an in-person service in " + name + "?", "FJX Studio provides remote support to businesses serving " + name + ". The state reference describes the service area, not a local office or an on-site service promise."]
  ];
  const faqHtml = faq.map(([q,a]) => '<div class="item"><h3>' + esc(q) + '</h3><p class="muted">' + esc(a) + '</p></div>').join("");
  const main = [
    '<main>',
    '<section class="hero"><div class="wrap"><div class="eyebrow">Remote eCommerce operations support · ' + esc(name) + '</div><h1>' + esc("eCommerce Store Management in " + name) + '</h1><p class="lead">' + esc(intro) + '</p><a class="cta" href="#contact">Discuss Your Store</a><div class="hero-media-grid"><figure class="hero-image"><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80" alt="Online shopping and eCommerce order management" width="1400" height="800" loading="eager" fetchpriority="high" decoding="async"></figure><div class="hero-video-card"><iframe src="https://www.youtube-nocookie.com/embed/SjJHmcJUK7c" title="FJX Studio service overview video" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></div></div></section>',
    '<section class="section"><div class="wrap"><h2>Product catalog, order and website support for ' + esc(name) + '</h2><p class="lead">' + esc("For " + angle + ", routine store work often spans product data, order records and website content. " + workflow + " FJX Studio helps keep those tasks organized using the information and approval rules your business supplies.") + '</p><div class="grid">' + cards + '</div></div></section>',
    '<section class="section band"><div class="wrap"><h2>How eCommerce store management works</h2><div class="grid"><div class="item"><h3>1. Review the store and task list</h3><p class="muted">We confirm your platform, product volume, order workflow, access level, priorities and required turnaround.</p></div><div class="item"><h3>2. Work from approved source data</h3><p class="muted">You provide product details, images, SKUs, prices, stock values, order rules, website copy and approval contacts. Unclear records are flagged.</p></div><div class="item"><h3>3. Update, verify and report</h3><p class="muted">We complete the agreed changes, check affected product or order records and provide a concise completion update with unresolved questions.</p></div></div></div></section>',
    '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faqHtml + '</div><p class="muted">FJX Studio provides remote service support. Project scope, platform permissions, source data and approval responsibilities are agreed before work begins.</p><a class="cta" href="#contact">Request a Consultation</a></div></section>',
    '<section class="section band"><div class="wrap"><h2>Need recurring eCommerce virtual assistant support?</h2><p class="muted">Explore <a href="/ecommerce-virtual-assistant/">eCommerce virtual assistant services</a> for recurring product, order, data entry and store administration tasks.</p></div></section>',
    '<section class="section band"><div class="wrap"><h2>Platform-specific store management</h2><p class="muted">Explore support for your current platform:</p><div class="links"><a href="/shopify-store-management/">Shopify Store Management</a><a href="/woocommerce-wordpress-store-management/">WooCommerce &amp; WordPress Store Management</a><a href="/inksoft-store-management/">InkSoft Store Management</a></div></div></section>',
    '<section class="section band"><div class="wrap"><h2>Explore related services</h2><div class="links"><a href="/ecommerce-store-management/">eCommerce Store Management</a><a href="/ecommerce-virtual-assistant/">eCommerce Virtual Assistant</a><a href="/inksoft-product-catalog-management/">Product Catalog Management</a><a href="/services/">All FJX Studio Services</a></div></div></section>',
    '</main>'
  ].join("\n");
  let html = head(template, title, description, url, {"@context":"https://schema.org","@type":"Service","name":title,"serviceType":"eCommerce store management, product catalog management and order administration","description":description,"url":url,"provider":{"@type":"Organization","@id":baseUrl+"/#business","name":"FJX Studio","url":baseUrl+"/"},"areaServed":{"@type":"AdministrativeArea","name":name}});
  html = replaceRequired(html, /<main>[\s\S]*?<\/main>/, main, "eCommerce main content");
  return {url, html};
}


function dedicatedEcommerceVaPage(state, template) {
  const name = state[1], angle = state[3], workflow = state[4];
  const slug = "ecommerce-store-management-product-catalog-add-order-updates-website-updates-shopify-wordpress-dedicated-virtual-assistant-va-" + state[2].toLowerCase();
  const url = areaUrl(state, slug);
  const title = "Dedicated eCommerce Virtual Assistant in " + name + " | Catalog, Orders & Website Updates | FJX Studio";
  const description = "Dedicated remote eCommerce virtual assistant support for " + name + " businesses: add products, manage catalogs, update orders and maintain Shopify, WordPress and WooCommerce websites.";
  const intro = "FJX Studio provides dedicated remote virtual assistant support for eCommerce operations serving " + name + ". Get structured help adding products, maintaining catalog details, updating order records and making approved Shopify, WordPress and WooCommerce website changes.";
  const tasks = [
    ["Product catalog additions and edits","Create and update product listings from approved source data, including product titles, descriptions, images, categories, collections, tags, SKUs, attributes, variants and pricing fields."],
    ["Product data and catalog management","Maintain spreadsheets, product imports, SKU lists, variant details and inventory records. Flag missing or conflicting information for review rather than guessing."],
    ["Order updates and administration","Review order queues, update permitted status and tracking fields, record fulfillment notes, prepare customer follow-ups and escalate exceptions under your documented rules."],
    ["Shopify store assistance","Add and edit Shopify products, organize collections, update storefront content and navigation, and maintain approved inventory and product information."],
    ["WordPress and WooCommerce website updates","Edit WordPress pages and posts, maintain WooCommerce products and categories, replace images, format content and complete routine website updates."],
    ["Dedicated ongoing virtual assistant support","Follow recurring checklists, maintain task logs, report completed work and coordinate handoffs around your priorities, access permissions and approval process."]
  ];
  const cards = tasks.map((t) => '<div class="item"><h3>' + esc(t[0]) + '</h3><p class="muted">' + esc(t[1]) + '</p></div>').join("");
  const faq = [
    ["What does a dedicated eCommerce virtual assistant do for a " + name + " business?", "A dedicated remote assistant can add and edit products, maintain catalog data, update order records, support Shopify and WordPress or WooCommerce website changes, and keep recurring task logs. The exact workload and schedule are agreed before work begins."],
    ["Can you add products and manage product catalog details?", "Yes. We can create and edit listings from information you approve, including titles, descriptions, images, categories, SKUs, variants, attributes and pricing fields. Bulk imports are used only where your platform and source file support them."],
    ["Can the virtual assistant update order status and tracking?", "We can maintain permitted order fields, tracking details, fulfillment notes and follow-up records using your workflow. Refunds, cancellations, payment decisions and sensitive exceptions remain subject to your explicit authorization."],
    ["Do you provide Shopify and WordPress website updates?", "Yes. The agreed scope can include Shopify products, collections and storefront content, plus WordPress page and post edits and WooCommerce product or category maintenance."],
    ["Is the service available in person in " + name + "?", "FJX Studio provides remote support to businesses serving " + name + ". The state reference identifies the service area; it does not represent a local office or promise on-site service."],
    ["How is dedicated virtual assistant work managed?", "We agree on responsibilities, platform permissions, source data, communication channels, task priorities, reporting and escalation rules. Your business retains approval over publishing decisions and sensitive account actions."]
  ];
  const faqHtml = faq.map(([q,a]) => '<div class="item"><h3>' + esc(q) + '</h3><p class="muted">' + esc(a) + '</p></div>').join("");
  const main = [
    '<main>',
    '<section class="hero"><div class="wrap"><div class="eyebrow">Dedicated remote eCommerce VA support · ' + esc(name) + '</div><h1>' + esc("Dedicated eCommerce Virtual Assistant for " + name + " Businesses") + '</h1><p class="lead">' + esc(intro) + '</p><a class="cta" href="#contact">Discuss Dedicated Support</a><div class="hero-media-grid"><figure class="hero-image"><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80" alt="eCommerce product and order administration" width="1400" height="800" loading="eager" fetchpriority="high" decoding="async"></figure><div class="hero-video-card"><iframe src="https://www.youtube-nocookie.com/embed/SjJHmcJUK7c" title="FJX Studio service overview video" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></div></div></section>',
    '<section class="section"><div class="wrap"><h2>Product catalog, order and website tasks handled by your remote VA</h2><p class="lead">' + esc("For " + angle + ", store administration can involve frequent product changes, order records and customer-facing website content. " + workflow + " A dedicated virtual assistant can follow your documented process and keep recurring work visible.") + '</p><div class="grid">' + cards + '</div></div></section>',
    '<section class="section band"><div class="wrap"><h2>How dedicated eCommerce VA support works</h2><div class="grid"><div class="item"><h3>1. Define responsibilities</h3><p class="muted">We confirm platforms, expected task volume, working arrangements, access levels, priorities and reporting needs.</p></div><div class="item"><h3>2. Follow your approved workflow</h3><p class="muted">You provide product data, order rules, website content, publishing instructions and escalation contacts. Unclear or sensitive actions are referred for approval.</p></div><div class="item"><h3>3. Complete and report tasks</h3><p class="muted">The assistant updates agreed records, checks completed changes and shares progress, outstanding questions and handoff notes.</p></div></div></div></section>',
    '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faqHtml + '</div><p class="muted">FJX Studio provides remote virtual assistant support. Workload, availability, platform access and approval responsibilities are agreed before engagement.</p><a class="cta" href="#contact">Request a Consultation</a></div></section>',
    '<section class="section band"><div class="wrap"><h2>Explore related FJX Studio services</h2><div class="links"><a href="/ecommerce-virtual-assistant/">eCommerce Virtual Assistant</a><a href="/ecommerce-store-management/">eCommerce Store Management</a><a href="/shopify-store-management/">Shopify Store Management</a><a href="/woocommerce-wordpress-store-management/">WooCommerce &amp; WordPress Store Management</a></div></div></section>',
    '</main>'
  ].join("\n");
  const faqSchema = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faq.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))};
  let html = head(template, title, description, url, {"@context":"https://schema.org","@type":"Service","name":title,"serviceType":"Dedicated eCommerce virtual assistant, product catalog management, order administration and website updates","description":description,"url":url,"provider":{"@type":"Organization","@id":baseUrl+"/#business","name":"FJX Studio","url":baseUrl+"/"},"areaServed":{"@type":"AdministrativeArea","name":name}}, faqSchema);
  html = replaceRequired(html, /<main>[\s\S]*?<\/main>/, main, "dedicated eCommerce virtual assistant main content");
  return {url, html};
}

function vaPage(state, template) {
  const name = state[1], code = state[2], angle = state[3], workflow = state[4];
  const slug = "best-virtual-assistant-" + code.toLowerCase();
  const url = areaUrl(state, slug);
  const title = "Best Virtual Assistant Services in " + name + " | Remote VA Support | FJX Studio";
  const description = "Compare virtual assistant support for " + name + " businesses. FJX Studio offers remote ecommerce, product listing, order administration, WordPress and Shopify website assistance.";
  const intro = "Need a virtual assistant for your " + name + " business? FJX Studio provides remote ecommerce and business administration support, including product listing, order updates, website content maintenance, spreadsheet work and recurring task coordination.";
  const taskCards = vaTasks.map((t) => '<div class="item"><h3>' + esc(t[0]) + '</h3><p class="muted">' + esc(t[1]) + '</p></div>');
  const faq = [
    ["What can a virtual assistant do for a " + name + " business?", "A remote VA can help with product uploads, order administration, website updates, spreadsheet maintenance, research, document organization and recurring operational checklists. We agree the task list and approval limits before starting."],
    ["Can your virtual assistant manage Shopify and WordPress?", "We can discuss Shopify store tasks and WordPress or WooCommerce website updates, including product edits, page content, images, categories and routine maintenance. Access and scope depend on your existing setup."],
    ["Can I hire an ecommerce virtual assistant for product and order tasks?", "Yes. Product listing, SKU and variant entry, catalog cleanup, order status updates, tracking notes and fulfillment follow-up can be scoped as one-time or recurring tasks."],
    ["How do you communicate with clients in " + name + "?", "We agree on communication channels, task priorities, working-hour overlap, deadlines, reporting frequency and escalation contacts during onboarding. No response-time or time-zone coverage is assumed until agreed."],
    ["Does FJX Studio claim to be the number-one or top-ranked VA in " + name + "?", "No. “Best virtual assistant” is a common comparison and search phrase used on this page to describe buyer intent, not a claim of ranking, award, independent endorsement or guaranteed outcome. We encourage clients to compare scope, relevant experience, communication and data-handling practices."]
  ];
  const faqHtml = faq.map(([q,a]) => '<div class="item"><h3>' + esc(q) + '</h3><p class="muted">' + esc(a) + '</p></div>').join("");
  const main = [
    '<main>',
    '<section class="hero"><div class="wrap"><div class="eyebrow">FJX Studio · Remote virtual assistant support</div><h1>' + esc("Virtual Assistant Services for " + name + " Businesses") + '</h1><p class="lead">' + esc(intro) + '</p><a class="cta" href="#contact">Discuss Your Requirements</a><a class="cta secondary" href="mailto:sales@fjxstudio.com?subject=' + encodeURIComponent("Virtual Assistant Services | " + name) + '">Email FJX Studio</a></div></section>',
    '<section class="section"><div class="wrap"><h2>Virtual assistant support for businesses in ' + esc(name) + '</h2><p class="lead">' + esc("Businesses working in " + angle + " often need help keeping routine digital operations moving. " + workflow + " A remote assistant can follow your documented process, maintain task records and escalate decisions that require your approval.") + '</p></div></section>',
    '<section class="section band"><div class="wrap"><h2>Ecommerce virtual assistant and product listing support</h2><p class="lead">Delegate product creation and edits, product descriptions, image uploads, SKU and variant data, collections, inventory records and routine catalog checks. Work is completed from the product information and publishing rules you approve.</p><div class="grid">' + taskCards.slice(0,2).join("") + '</div></div></section>',
    '<section class="section"><div class="wrap"><h2>Shopify, WordPress and website administration</h2><p class="lead">Get help with Shopify product and collection updates, WordPress page and post publishing, WooCommerce product maintenance, image placement, formatting and routine content changes. We work within your current platform and agreed access permissions.</p><div class="grid">' + taskCards.slice(2,4).join("") + '</div></div></section>',
    '<section class="section band"><div class="wrap"><h2>Data entry, order updates and recurring admin</h2><p class="lead">Use a virtual assistant for spreadsheet updates, order logs, SKU lists, task tracking, document organization and follow-up coordination. Your team retains control of financial decisions, customer exceptions and final approvals.</p><div class="grid">' + taskCards.slice(4).join("") + '</div></div></section>',
    '<section class="section"><div class="wrap"><h2>Remote collaboration built around your process</h2><p class="lead">We confirm the task list, platforms, permissions, communication channel, working-hour overlap, deadlines, review process and escalation rules before work begins. Start with a defined task set and expand only when the workflow is clear.</p></div></section>',
    '<section class="section band"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faqHtml + '</div><a class="cta" href="#contact">Ask About This Service</a></div></section>',
    '<section class="section"><div class="wrap"><h2>Explore related FJX Studio services</h2><div class="links"><a href="/ecommerce-virtual-assistant/">eCommerce Virtual Assistant</a><a href="/ecommerce-store-management/">eCommerce Store Management</a><a href="/inksoft-store-management/">InkSoft Store Management</a><a href="/shopify-store-management/">Shopify Store Management</a></div></div></section>',
    '</main>'
  ].join("\n");
  const faqSchema = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faq.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))};
  let html = head(template, title, description, url, {"@context":"https://schema.org","@type":"Service","name":title,"serviceType":"Remote virtual assistant and ecommerce administrative support","description":description,"url":url,"provider":{"@type":"Organization","@id":baseUrl+"/#business","name":"FJX Studio","url":baseUrl+"/"},"areaServed":{"@type":"AdministrativeArea","name":name}}, faqSchema);
  html = replaceRequired(html, /<main>[\s\S]*?<\/main>/, main, "virtual assistant main content");
  return {url, html};
}

for (const p of [ecomTemplatePath, vaTemplatePath, sitemapPath]) {
  if (!fs.existsSync(p)) throw new Error("Required input file not found: " + p);
}
const ecomTemplate = fs.readFileSync(ecomTemplatePath, "utf8");
const vaTemplate = fs.readFileSync(vaTemplatePath, "utf8");
let sitemap = fs.readFileSync(sitemapPath, "utf8");
let count = 0;
for (const state of states) {
  for (const page of [ecomPage(state, ecomTemplate), vaPage(state, vaTemplate), dedicatedEcommerceVaPage(state, ecomTemplate)]) {
    const slug = page.url.split("/").filter(Boolean).at(-1);
    const dir = path.join(publicDir, "service-areas", state[0], slug);
    fs.mkdirSync(dir, {recursive:true});
    fs.writeFileSync(path.join(dir, "index.html"), page.html, "utf8");
    const loc = "<loc>" + page.url + "</loc>";
    if (!sitemap.includes(loc)) {
      sitemap = sitemap.replace("</urlset>", "  <url><loc>" + page.url + "</loc><changefreq>monthly</changefreq><priority>0.75</priority></url>\n</urlset>");
    }
    count++;
  }
}
fs.writeFileSync(sitemapPath, sitemap, "utf8");
if (count !== 150) throw new Error("Expected 150 pages, generated " + count);
console.log("[us-state-ecommerce-va-pages] Generated 150 pages (50 eCommerce + 50 virtual assistant + 50 dedicated eCommerce VA) using the existing service templates.");
