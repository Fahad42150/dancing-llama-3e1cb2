import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve("public");
const baseUrl = "https://www.fjxstudio.com";
const templatePath = path.join(publicDir, "ecommerce-store-management", "index.html");
const sitemapPath = path.join(publicDir, "sitemap.xml");

const states = [
  ["alabama","Alabama","AL","school spirit wear, team apparel and community fundraising stores","Several small organizations may share a retailer's catalog, so approved artwork, size options, ordering windows and product ownership need to stay distinct."],
  ["alaska","Alaska","AK","outdoor goods, specialty retailers and remote customer groups","Customers may be spread across distant communities, making clear availability, shipping information, order notes and realistic fulfillment updates especially important."],
  ["arizona","Arizona","AZ","home goods, apparel, event merchandise and growing online retailers","Seasonal collections and changing product options make consistent catalog maintenance, stock checks and timely storefront edits valuable."],
  ["arkansas","Arkansas","AR","local retailers, apparel sellers and small ecommerce teams","A small team may handle sales, fulfillment and administration together, so repeatable product and order workflows help reduce missed updates."],
  ["california","California","CA","direct-to-consumer brands, lifestyle products and multi-channel retailers","Large or frequently changing catalogs benefit from clear product identifiers, coordinated channel updates and a documented source of truth for inventory."],
  ["colorado","Colorado","CO","outdoor equipment, active-lifestyle brands and specialty stores","Seasonal assortments and product options can change quickly, making accurate variants, stock notes and collection updates important."],
  ["connecticut","Connecticut","CT","specialty retail, home products and established small businesses","Repeat catalog maintenance works best with clear approval steps, consistent product fields and a reliable record of completed changes."],
  ["delaware","Delaware","DE","independent retailers, online boutiques and growing service-led businesses","Smaller teams can benefit from practical product data routines, organized order notes and a clear handoff for website changes."],
  ["florida","Florida","FL","apparel, beauty, home, leisure and seasonal ecommerce businesses","Seasonal promotions and changing product ranges make it important to align stock records, product pages, offer dates and order communications."],
  ["georgia","Georgia","GA","apparel brands, specialty food, beauty and regional online retailers","A varied catalog needs consistent categories, product options, SKU records and order follow-up procedures."],
  ["hawaii","Hawaii","HI","specialty goods, apparel, locally made products and tourism-related retail","Clear product details, availability notes, delivery expectations and customer updates can support buyers ordering locally or from the mainland."],
  ["idaho","Idaho","ID","outdoor goods, specialty retail, apparel and independent online stores","Focused product ranges still need dependable image matching, accurate options, current stock fields and tidy order records."],
  ["illinois","Illinois","IL","wholesale, consumer products, apparel and multi-category retailers","Broader catalogs often require bulk data checks, SKU consistency, structured product attributes and careful order administration."],
  ["indiana","Indiana","IN","manufacturing-led retailers, sports apparel and specialty stores","Product specifications, variants, pricing instructions and order notes should remain aligned as products are added or revised."],
  ["iowa","Iowa","IA","agriculture-related retail, home products and independent ecommerce brands","Spreadsheet-based product information and recurring order records benefit from consistent formatting and repeatable update checks."],
  ["kansas","Kansas","KS","specialty retail, apparel, home goods and small online businesses","A practical catalog process helps keep product uploads, stock values, pricing fields and order updates organized."],
  ["kentucky","Kentucky","KY","apparel, gifts, specialty food and regional ecommerce retailers","Custom products and seasonal collections need clear product options, source data and customer-facing order information."],
  ["louisiana","Louisiana","LA","apparel, gifts, specialty food and event-related retail","Campaigns and event deadlines can create bursts of product and order changes that benefit from an agreed update queue."],
  ["maine","Maine","ME","outdoor products, specialty food, home goods and independent retailers","Curated catalogs rely on accurate product descriptions, current availability, clear delivery information and organized order notes."],
  ["maryland","Maryland","MD","consumer goods, specialty retailers and businesses with structured approval processes","Product and order administration benefits from role-based access, documented changes and clear escalation for sensitive decisions."],
  ["massachusetts","Massachusetts","MA","education-related retail, technology products, apparel and specialty ecommerce","Detailed product attributes and organized order workflows help teams maintain consistency across specialist product ranges."],
  ["michigan","Michigan","MI","automotive accessories, apparel, home goods and specialty retail","Product compatibility details, options, SKU changes and stock records need careful handling to avoid confusing similar items."],
  ["minnesota","Minnesota","MN","consumer products, outdoor goods, apparel and multi-category ecommerce","Seasonal products and varied collections benefit from consistent product data, inventory reviews and order tracking notes."],
  ["mississippi","Mississippi","MS","independent retailers, apparel sellers and local product brands","Straightforward procedures for product uploads, website edits and order updates can make daily store administration easier to manage."],
  ["missouri","Missouri","MO","home products, apparel, gifts and specialty online retailers","Catalog revisions and order follow-ups need a clear record of approved product information and current customer-facing details."],
  ["montana","Montana","MT","outdoor goods, specialty retail, apparel and independent brands","Remote shopping makes accurate product specifications, availability information and fulfillment communication particularly useful."],
  ["nebraska","Nebraska","NE","agriculture-related products, specialty retail and growing online stores","Structured product data, spreadsheet cleanup and consistent order administration help keep a growing catalog manageable."],
  ["nevada","Nevada","NV","apparel, beauty, events, hospitality retail and direct-to-consumer brands","Promotional campaigns and event-led product drops can require coordinated updates to listings, stock fields and order notes."],
  ["new-hampshire","New Hampshire","NH","outdoor products, specialty goods and independent online retailers","A focused product range still needs accurate variants, clear descriptions, current prices and dependable order records."],
  ["new-jersey","New Jersey","NJ","wholesale, consumer goods, apparel and multi-channel retailers","Large product lists and multiple sales channels call for consistent SKU rules, bulk update checks and coordinated order administration."],
  ["new-mexico","New Mexico","NM","artisan goods, apparel, specialty food and independent retailers","Distinctive product ranges need accurate descriptions, option details, image matching and stock information that reflects approved source data."],
  ["new-york","New York","NY","fashion, beauty, home goods, specialty retail and direct-to-consumer brands","Frequent product launches and collection edits benefit from disciplined SKU control, timely listing changes and organized order queues."],
  ["north-carolina","North Carolina","NC","apparel, home goods, specialty manufacturing and online retail","Product additions and repeat orders are easier to coordinate when listing details, variants and order status fields follow a consistent process."],
  ["north-dakota","North Dakota","ND","specialty retail, workwear, outdoor goods and independent ecommerce","Clear product records, order notes and delivery information support stores serving customers across a wide geographic area."],
  ["ohio","Ohio","OH","manufacturing, consumer goods, apparel and multi-location retailers","Broad product ranges benefit from repeatable catalog imports, standardized identifiers and reliable order administration."],
  ["oklahoma","Oklahoma","OK","apparel, specialty retail, home products and small online brands","Keeping product pages, inventory records and order workflows aligned helps small teams manage routine store changes."],
  ["oregon","Oregon","OR","outdoor products, sustainable goods, apparel and independent brands","Product stories, material details, variants and changing collections need careful content and catalog maintenance."],
  ["pennsylvania","Pennsylvania","PA","wholesale, specialty food, apparel and established retailers","Documented review steps help coordinate product data, pricing changes, inventory records and order updates."],
  ["rhode-island","Rhode Island","RI","independent boutiques, specialty goods and apparel businesses","Focused catalogs and small teams benefit from accurate product pages, clean SKU records and straightforward order tracking."],
  ["south-carolina","South Carolina","SC","apparel, home goods, gifts and seasonal retail","Seasonal collections and promotions require timely product edits, accurate options and order information that matches the current offer."],
  ["south-dakota","South Dakota","SD","outdoor goods, specialty retail, apparel and independent ecommerce","Accurate listings and dependable order records help maintain customer confidence when shoppers rely on online product information."],
  ["tennessee","Tennessee","TN","music merchandise, apparel, gifts and direct-to-consumer brands","Product drops and changing collections need clear variant setup, SKU updates and order follow-up around launch periods."],
  ["texas","Texas","TX","apparel, consumer goods, wholesale and high-volume online retailers","Large catalogs and busy order queues benefit from bulk product workflows, SKU discipline and consistent inventory checks."],
  ["utah","Utah","UT","active lifestyle, outdoor goods, beauty and growing ecommerce brands","Fast-changing product collections benefit from accurate variants, approved inventory updates and repeatable catalog reviews."],
  ["vermont","Vermont","VT","specialty food, outdoor goods, artisan products and independent stores","Curated products need clear descriptions, accurate options, careful image selection and current fulfillment information."],
  ["virginia","Virginia","VA","consumer products, apparel, professional services and online retailers","Structured catalog and order workflows help teams manage product updates while keeping approvals and access responsibilities clear."],
  ["washington","Washington","WA","technology accessories, outdoor products, apparel and direct-to-consumer brands","Detailed specifications, product options and recurring inventory changes call for careful data checks and organized order records."],
  ["west-virginia","West Virginia","WV","independent retailers, outdoor goods, apparel and specialty stores","A straightforward remote workflow can help maintain product records, order notes and routine website content without adding complexity."],
  ["wisconsin","Wisconsin","WI","manufacturing, food products, outdoor goods and specialty retail","Product attributes, pricing instructions, catalog organization and order records need consistent handling as ranges evolve."],
  ["wyoming","Wyoming","WY","outdoor goods, apparel, specialty retail and independent ecommerce","Clear product and fulfillment information supports remote shoppers while stores manage catalog edits and order tracking."]
];

const services = [
  {
    slug: "online-store-shop-inventory-update",
    key: "inventory",
    title: "Online Store Shop Inventory Updates",
    short: "Inventory update",
    keyword: "online store inventory updates",
    description: "Maintain approved stock quantities, product availability, inventory records and change logs across your online store.",
    cards: [
      ["Stock quantity updates","Enter approved on-hand quantities, available-to-sell values and stock corrections from your inventory sheet or designated system of record."],
      ["Product availability checks","Review whether product and variant availability matches the values supplied by your team, and flag items that appear inconsistent."],
      ["Inventory spreadsheet maintenance","Organize stock lists, SKU references, location fields and update dates in Excel, Google Sheets or supported CSV workflows."],
      ["Low-stock and exception reporting","Prepare a review list for low-stock items, missing quantities, duplicate identifiers and records that need a manager's decision."]
    ],
    faq: [
      ["Can you update stock quantities in my online store?","Yes. FJX Studio can enter stock quantities and availability values supplied or approved by your team, subject to platform access and your change-control process."],
      ["Can you manage inventory for product variations?","We can maintain inventory fields for sizes, colors, models and other variants when each option has a clear SKU or product reference."],
      ["Can you work from an Excel or CSV inventory file?","Yes. We can review column structure, match product identifiers and prepare supported imports. Conflicting or missing quantities are flagged rather than estimated."],
      ["Do you make purchasing or replenishment decisions?","No. Your business retains control of purchasing, supplier commitments, stock adjustments and final inventory decisions. We perform the agreed administrative updates."]
    ]
  },
  {
    slug: "online-store-shop-products-add-update",
    key: "products",
    title: "Online Store Shop Products Add & Update",
    short: "Product add & update",
    keyword: "online store product additions and updates",
    description: "Add products, update listings, maintain descriptions and images, organize categories and check product data before publication.",
    cards: [
      ["New product entry","Create product records from your approved product sheets, including titles, descriptions, categories, images, attributes and required identifiers."],
      ["Existing listing updates","Revise supplied product copy, images, prices, tags, collections and specifications while following your brand and publishing guidelines."],
      ["Product options and variations","Organize sizes, colors, materials, dimensions and other selectable options so customers can distinguish the correct product version."],
      ["Catalog quality review","Check for missing fields, repeated products, inconsistent formatting, mismatched images and incomplete product information before publishing."]
    ],
    faq: [
      ["Can you add new products to Shopify or WooCommerce?","Yes. We can add products to supported stores using the information, images, pricing and publishing instructions approved by your team."],
      ["Can you update existing product descriptions and images?","Yes. We can edit supplied copy, upload approved images, update product attributes and organize collections or categories within the agreed scope."],
      ["Can you upload products in bulk?","Where the platform supports it, we can prepare or process bulk imports using your approved spreadsheet or CSV mapping, then report exceptions."],
      ["Who approves product claims and prices?","Your business supplies and approves product claims, specifications, prices and commercial terms. We do not invent product facts or set prices independently."]
    ]
  },
  {
    slug: "online-store-shop-sku-update-addition",
    key: "sku",
    title: "Online Store Shop SKU Update & Addition",
    short: "SKU update & addition",
    keyword: "online store SKU updates and additions",
    description: "Create and maintain SKU references, product identifiers, variant mapping and catalog records for accurate store administration.",
    cards: [
      ["New SKU assignment","Enter SKU codes supplied or approved by your business and connect each identifier to the correct product or variation."],
      ["SKU corrections and updates","Apply authorized SKU corrections, document changed references and flag duplicate or conflicting identifiers before publishing."],
      ["Variant and barcode mapping","Maintain relationships among product options, SKUs, barcodes and vendor references where those fields are supported."],
      ["SKU spreadsheet cleanup","Review product identifier sheets for blanks, duplicate values, inconsistent formats and mismatches between parent products and variants."]
    ],
    faq: [
      ["Can you add SKUs to new products?","Yes. We can enter SKU values provided by your team and associate them with the intended products and variants."],
      ["Can you create a SKU naming convention?","We can help document and apply a naming format approved by your business. The business owner should approve the convention before identifiers are assigned."],
      ["Can you update SKUs without changing product listings?","Where the platform permits, SKU fields can be updated as a defined catalog task. We first confirm the affected products and any connected integrations."],
      ["Can you check duplicate SKUs and variant mismatches?","Yes. We can compare supplied records, identify duplicate identifiers or inconsistent variant mappings and prepare an exception list for review."]
    ]
  },
  {
    slug: "online-store-shop-orders-update-entry",
    key: "orders",
    title: "Online Store Shop Orders Update & Entry",
    short: "Orders update & entry",
    keyword: "online store order updates and entry",
    description: "Enter order information, maintain order records, update approved statuses and tracking details, and organize exception follow-up.",
    cards: [
      ["Order entry and record updates","Enter order details from authorized sources and maintain agreed customer, item, reference and internal note fields."],
      ["Status and tracking maintenance","Update order statuses and tracking references from verified fulfillment information supplied by your team or carrier workflow."],
      ["Order queue organization","Sort assigned orders by status, date, fulfillment stage or exception type to make the next required action visible."],
      ["Exception and follow-up logs","Record missing details, address questions, stock conflicts and delayed shipment issues for review by the responsible team member."]
    ],
    faq: [
      ["Can you enter orders into an online store?","We can enter or update order records where the platform and workflow allow it, using authorized order information and your documented procedures."],
      ["Can you update order status and tracking numbers?","Yes. We can enter verified status and tracking information supplied by your fulfillment process and flag records that do not reconcile."],
      ["Can you process refunds or cancel orders?","Refunds, cancellations, payment actions and other consequential decisions require explicit authorization from your business and must follow platform procedures."],
      ["Can you prepare order reports?","We can maintain order logs and prepare summaries of assigned order statuses, pending actions and exceptions using the data available to your team."]
    ]
  }
];

const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const statePath = (state) => "/us/" + state[0] + "-" + state[2].toLowerCase() + "-us/";
const servicePath = (state, service) => statePath(state) + service.slug + "/";
const platformLinks = [
  ["Shopify","/shopify-store-management/"],
  ["WooCommerce","/woocommerce-wordpress-store-management/"],
  ["InkSoft","/inksoft-store-management/"],
  ["Amazon","/amazon-virtual-assistant-usa-canada/"],
  ["Etsy","/etsy-shop-setup-product-upload-usa-canada/"],
  ["eCommerce catalog management","/ecommerce-online-store-product-catalog-management/"]
];

function updateHead(source, title, description, canonical, serviceType, faqItems) {
  let html = source;
  const replace = (pattern, value, label) => {
    if (!pattern.test(html)) throw new Error("Template is missing " + label);
    html = html.replace(pattern, value);
  };
  replace(/<title>[\s\S]*?<\/title>/i, "<title>" + esc(title) + "</title>", "title");
  replace(/<meta\s+name=["']description["'][^>]*>/i, '<meta name="description" content="' + esc(description) + '">', "description");
  replace(/<meta\s+name=["']robots["'][^>]*>/i, '<meta name="robots" content="index,follow,max-image-preview:large">', "robots directive");
  replace(/<link\s+rel=["']canonical["'][^>]*>/i, '<link rel="canonical" href="' + canonical + '">', "canonical link");
  for (const [key, value] of [["og:title", title], ["og:description", description], ["og:url", canonical], ["twitter:title", title], ["twitter:description", description]]) {
    const pattern = new RegExp('<meta[^>]*(?:property|name)="' + key + '"[^>]*>', "i");
    replace(pattern, '<meta ' + (key.startsWith("og:") ? "property" : "name") + '="' + key + '" content="' + esc(value) + '">', key);
  }
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType,
    description,
    url: canonical,
    provider: { "@type": "Organization", "@id": baseUrl + "/#business", name: "FJX Studio", url: baseUrl + "/" },
    areaServed: { "@type": "Country", name: "United States" }
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer }
    }))
  };
  const blocks = [...html.matchAll(/<script type=["']application\/ld\+json["']>[\s\S]*?<\/script>/gi)];
  if (blocks.length) html = html.replace(blocks[0][0], '<script type="application/ld+json">' + JSON.stringify(serviceSchema) + '</script>');
  else html = html.replace(/<\/head>/i, '<script type="application/ld+json">' + JSON.stringify(serviceSchema) + '</script></head>');
  const refreshedBlocks = [...html.matchAll(/<script type=["']application\/ld\+json["']>[\s\S]*?<\/script>/gi)];
  if (faqItems.length && refreshedBlocks.length > 1) html = html.replace(refreshedBlocks[1][0], '<script type="application/ld+json">' + JSON.stringify(faqSchema) + '</script>');
  else if (faqItems.length) html = html.replace(/<\/head>/i, '<script type="application/ld+json">' + JSON.stringify(faqSchema) + '</script></head>');
  return html;
}

function marketplaceSection(state, service, countryScope = false) {
  const audience = countryScope ? 'US businesses' : state[1] + ' businesses';
  const intro = service.key === "inventory"
    ? "Freelance marketplaces also show demand for stock maintenance, inventory spreadsheet work and store administration. These listings can help buyers understand common task scopes and compare providers."
    : service.key === "products"
      ? "Freelance marketplaces commonly group product uploads, listing maintenance, store setup and product research as separate eCommerce tasks. Buyers can compare scope, platform experience and review history."
      : service.key === "sku"
        ? "Product data and catalog projects on freelance marketplaces often include SKU entry, variation setup, product uploads and data cleanup. A clear brief should define the identifier rules before work starts."
        : "Freelance marketplaces commonly list store management, order administration, product uploads and fulfillment coordination. Buyers should check permissions, exception handling and approval boundaries before hiring.";
  return '<section class="section band"><div class="wrap"><h2>Comparing eCommerce support marketplaces</h2><p class="lead">' + esc(intro + " For " + audience + ", compare providers against the actual platform, catalog size, order volume and approval workflow rather than choosing on price alone.") + '</p><div class="grid"><article class="item"><h3>Fiverr eCommerce management</h3><p class="muted">Fiverr has an eCommerce Management category that includes store management, product upload, product research, store setup and consultation services.</p><a href="https://www.fiverr.com/categories/business/ecommerce-management" target="_blank" rel="noopener noreferrer">Browse Fiverr eCommerce services</a></article><article class="item"><h3>Upwork eCommerce management</h3><p class="muted">Upwork groups projects around eCommerce management, store management, product research, supplier and vendor sourcing, and product upload.</p><a href="https://www.upwork.com/services/ecommerce-management" target="_blank" rel="noopener noreferrer">Browse Upwork eCommerce services</a></article></div><p class="muted">Fiverr and Upwork are independent marketplaces. FJX Studio is not affiliated with or endorsed by either platform, and marketplace listings are not FJX Studio service listings.</p></div></section>';
}

function relatedLinks(state, service) {
  const links = services.filter((item) => item.slug !== service.slug).map((item) => '<a href="' + servicePath(state, item) + '">' + esc(item.short) + ' in ' + esc(state[1]) + '</a>');
  links.unshift('<a href="' + statePath(state) + '">All online store services in ' + esc(state[1]) + '</a>');
  links.push('<a href="/ecommerce-store-management/">eCommerce store management</a>');
  links.push('<a href="/ecommerce-inventory-management/">eCommerce inventory management</a>');
  return '<section class="section band"><div class="wrap"><h2>Related online store services</h2><div class="links">' + links.join("") + '</div></div></section>';
}

function servicePage(template, state, service) {
  const title = service.short + " Services in " + state[1] + " (" + state[2] + ") | FJX Studio";
  const description = service.description + " Remote support for " + state[1] + " businesses in " + state[3] + ".";
  const canonical = baseUrl + servicePath(state, service);
  const intro = "FJX Studio provides remote " + service.keyword + " support for businesses serving " + state[1] + ". " + state[4] + " We work from your approved source files, platform permissions and documented procedures; your team retains control of commercial decisions and final approvals.";
  const cards = service.cards.map(([heading, copy]) => '<article class="item"><h3>' + esc(heading) + '</h3><p class="muted">' + esc(copy) + '</p></article>').join("");
  const faqs = service.faq.map(([question, answer]) => [question.replaceAll("{state}", state[1]), answer]);
  const faqHtml = faqs.map(([question, answer]) => '<article class="item"><h3>' + esc(question) + '</h3><p class="muted">' + esc(answer) + '</p></article>').join("");
  const platformHtml = platformLinks.map(([label, href]) => '<a href="' + href + '">' + esc(label) + '</a>').join("");
  const main = [
    '<main>',
    '<section class="hero"><div class="wrap"><div class="eyebrow">FJX Studio · Remote eCommerce support · ' + esc(state[1] + " (" + state[2] + ")") + '</div><h1>' + esc(service.short + " Services in " + state[1]) + '</h1><p class="lead">' + esc(intro) + '</p><a class="cta" href="#contact">Discuss Your Store Workflow</a><div class="hero-media-grid"><figure class="hero-image"><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&amp;fit=crop&amp;w=1400&amp;q=80" alt="' + esc(service.short + " support for online stores serving " + state[1]) + '" width="1400" height="800" loading="eager" fetchpriority="high" decoding="async"></figure><div class="hero-video-card"><iframe src="https://www.youtube-nocookie.com/embed/SjJHmcJUK7c" title="FJX Studio eCommerce support overview" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></div></div></section>',
    '<section class="section"><div class="wrap"><h2>' + esc(service.short + " for " + state[1] + " online retailers") + '</h2><p class="lead">' + esc("Businesses in " + state[1] + " working across " + state[3] + " may need a dependable way to handle " + service.keyword + ". " + state[4] + " FJX Studio can take on defined administrative tasks using your approved records and review process.") + '</p><div class="grid">' + cards + '</div></div></section>',
    '<section class="section band"><div class="wrap"><h2>A controlled workflow for accurate updates</h2><div class="grid"><article class="item"><h3>1. Confirm the source of truth</h3><p class="muted">' + esc("We identify the platform, product or order references, source files and authorized person for " + state[1] + " store updates.") + '</p></article><article class="item"><h3>2. Apply the approved changes</h3><p class="muted">We follow the agreed field rules, access permissions and publishing instructions. Missing or conflicting data is sent back for clarification.</p></article><article class="item"><h3>3. Review and report exceptions</h3><p class="muted">We check the assigned records, summarize completed work and identify items that still need your decision.</p></article></div></div></section>',
    '<section class="section"><div class="wrap"><h2>Platforms and store systems</h2><p class="lead">Depending on your account access and current workflow, tasks may involve Shopify, WooCommerce, InkSoft, Amazon, Etsy and related product or order spreadsheets. We confirm platform fit and permissions before starting.</p><div class="links">' + platformHtml + '</div></div></section>',
    marketplaceSection(state, service),
    '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faqHtml + '</div><p class="muted">FJX Studio provides remote support to businesses serving ' + esc(state[1]) + '. This page describes a service area, not a claim of a local office or in-person team. Scope, source data, permissions and approval responsibilities are agreed before work begins.</p><a class="cta" href="#contact">Request a Consultation</a></div></section>',
    relatedLinks(state, service),
    '</main>'
  ].join("\n");
  let html = updateHead(template, title, description, canonical, service.title, faqs);
  if (!/<main>[\s\S]*?<\/main>/i.test(html)) throw new Error("Template has no main element");
  html = html.replace(/<main>[\s\S]*?<\/main>/i, main);
  return { path: path.join(publicDir, servicePath(state, service).replace(/^\/|\/$/g, ""), "index.html"), url: canonical, html };
}

function statePage(template, state) {
  const title = "Online Store Management Services in " + state[1] + " (" + state[2] + ") | FJX Studio";
  const description = "Explore remote online store inventory updates, product additions, SKU maintenance and order entry support for businesses serving " + state[1] + ".";
  const canonical = baseUrl + statePath(state);
  const faq = [
    ["What online store services are available for " + state[1] + " businesses?","FJX Studio offers remote administrative support for inventory updates, product additions and edits, SKU maintenance, and order entry or record updates, subject to an agreed scope."],
    ["Which eCommerce platforms can you support?","Project fit can include Shopify, WooCommerce, InkSoft and selected marketplace workflows. We confirm platform access, available fields and the requested tasks before work begins."],
    ["Do you have a physical office in " + state[1] + "?","This is a remote service-area page for businesses serving " + state[1] + ". It does not represent a local office or an on-site service location."],
    ["Can I hire FJX Studio for recurring store administration?","Yes. We can discuss recurring product, inventory, SKU or order administration and agree on task volume, source data, reporting and approval responsibilities."]
  ];
  const cards = services.map((service) => '<article class="item"><h3>' + esc(service.title) + '</h3><p class="muted">' + esc(service.description) + '</p><a href="' + servicePath(state, service) + '">Explore ' + esc(service.short.toLowerCase()) + ' in ' + esc(state[1]) + '</a></article>').join("");
  const main = '<main><section class="hero"><div class="wrap"><div class="eyebrow">FJX Studio · United States service areas · ' + esc(state[2]) + '</div><h1>Online Store Management Services in ' + esc(state[1]) + '</h1><p class="lead">' + esc("Explore remote eCommerce administration for businesses serving " + state[1] + ". " + state[4] + " Choose focused help with inventory records, product listings, SKU data or order administration.") + '</p><a class="cta" href="#contact">Discuss Your Store Requirements</a></div></section><section class="section"><div class="wrap"><h2>Online store support for ' + esc(state[1]) + ' businesses</h2><p class="lead">' + esc("FJX Studio helps online retailers and product-based businesses keep store administration organized. Work can be scoped around " + state[3] + ". We use your approved product data, inventory values, SKU rules and order procedures; we do not make purchasing, pricing, refund or other commercial decisions on your behalf.") + '</p><div class="grid">' + cards + '</div></div></section><section class="section band"><div class="wrap"><h2>Platforms and working files</h2><p class="lead">Store administration may involve Shopify, WooCommerce, InkSoft, Amazon and Etsy workflows, together with Excel, Google Sheets and supported CSV imports. We confirm the platform and permissions for each project.</p><div class="links">' + platformLinks.map(([label,href])=>'<a href="'+href+'">'+esc(label)+'</a>').join("") + '</div></div></section>' + marketplaceSection(state, services[0]) + '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faq.map(([q,a])=>'<article class="item"><h3>'+esc(q)+'</h3><p class="muted">'+esc(a)+'</p></article>').join("") + '</div><p class="muted">FJX Studio provides remote support. The state name identifies the intended service area and does not imply a physical office in ' + esc(state[1]) + '.</p></div></section><section class="section band"><div class="wrap"><h2>Explore other US state service areas</h2><p class="muted">Visit the <a href="/us/">United States online store services overview</a> to find the state page relevant to your business.</p></div></section></main>';
  let html = updateHead(template, title, description, canonical, "Remote online store administration and eCommerce support", faq);
  html = html.replace(/<main>[\s\S]*?<\/main>/i, main);
  return { path: path.join(publicDir, statePath(state).replace(/^\/|\/$/g, ""), "index.html"), url: canonical, html };
}

function usaPage(template) {
  const title = "Online Store Inventory, Product, SKU & Order Support Across the USA | FJX Studio";
  const description = "Find online store inventory updates, product additions, SKU maintenance and order entry support for businesses across all 50 US states.";
  const canonical = baseUrl + "/us/";
  const faq = [
    ["Which US states are covered?","The service-area directory includes all 50 US states. FJX Studio provides remote support to businesses serving those states; state pages do not imply local offices."],
    ["What online store tasks can FJX Studio support?","The directory covers inventory record updates, product additions and listing edits, SKU creation or maintenance, and order entry or status updates."],
    ["Which platforms are considered?","Depending on the project, workflows may involve Shopify, WooCommerce, InkSoft, Amazon, Etsy and approved spreadsheet or CSV processes."],
    ["Are Fiverr and Upwork part of FJX Studio?","No. Fiverr and Upwork are independent freelance marketplaces. They are referenced as external resources for comparing common eCommerce service categories."]
  ];
  const stateCards = states.map((state) => '<article class="item"><h3>' + esc(state[1] + " (" + state[2] + ")") + '</h3><p class="muted">' + esc(state[3] + ". " + state[4]) + '</p><a href="' + statePath(state) + '">Explore online store services in ' + esc(state[1]) + '</a></article>').join("");
  const serviceCards = services.map((service) => '<article class="item"><h3>' + esc(service.title) + '</h3><p class="muted">' + esc(service.description) + '</p><a href="' + statePath(states[4]) + service.slug + '/">View California example</a></article>').join("");
  const main = '<main><section class="hero"><div class="wrap"><div class="eyebrow">FJX Studio · United States service directory</div><h1>Online Store Inventory, Product, SKU &amp; Order Support Across the USA</h1><p class="lead">Explore remote eCommerce store administration for businesses in all 50 US states. Find focused information about inventory updates, product additions, SKU maintenance and order entry, with state-specific workflows and practical service details.</p><a class="cta" href="#states">Choose Your State</a></div></section><section class="section"><div class="wrap"><h2>Online store services for US businesses</h2><p class="lead">Product-based businesses need accurate listings, dependable stock records, consistent product identifiers and clear order information. FJX Studio provides remote administrative support using the data and approvals supplied by each client.</p><div class="grid">' + serviceCards + '</div></div></section><section class="section band" id="states"><div class="wrap"><h2>Browse online store services by state</h2><p class="lead">Select a state to review its service-area information and the four dedicated online store support pages.</p><div class="grid">' + stateCards + '</div></div></section>' + marketplaceSection(null, services[0], true) + '<section class="section"><div class="wrap"><h2>Platforms and workflows</h2><p class="lead">Support may include Shopify, WooCommerce, InkSoft, Amazon, Etsy, product spreadsheets and supported CSV workflows. The exact scope depends on the platform, access permissions and source information supplied by your business.</p><div class="links">' + platformLinks.map(([label,href])=>'<a href="'+href+'">'+esc(label)+'</a>').join("") + '</div></div></section><section class="section band"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faq.map(([q,a])=>'<article class="item"><h3>'+esc(q)+'</h3><p class="muted">'+esc(a)+'</p></article>').join("") + '</div></div></section></main>';
  let html = updateHead(template, title, description, canonical, "United States online store administration service directory", faq);
  html = html.replace(/<main>[\s\S]*?<\/main>/i, main);
  return { path: path.join(publicDir, "us", "index.html"), url: canonical, html };
}

if (!fs.existsSync(templatePath)) throw new Error("Missing existing FJX Studio template: " + templatePath);
if (!fs.existsSync(sitemapPath)) throw new Error("Missing XML sitemap: " + sitemapPath);

const template = fs.readFileSync(templatePath, "utf8");
const outputs = [usaPage(template)];
for (const state of states) {
  outputs.push(statePage(template, state));
  for (const service of services) outputs.push(servicePage(template, state, service));
}

let sitemap = fs.readFileSync(sitemapPath, "utf8");
for (const output of outputs) {
  fs.mkdirSync(path.dirname(output.path), { recursive: true });
  fs.writeFileSync(output.path, output.html, "utf8");
  const loc = "<loc>" + output.url + "</loc>";
  if (!sitemap.includes(loc)) {
    sitemap = sitemap.replace("</urlset>", "  <url><loc>" + output.url + "</loc><lastmod>" + new Date().toISOString().slice(0,10) + "</lastmod><changefreq>monthly</changefreq><priority>" + (output.url === baseUrl + "/us/" ? "0.9" : "0.7") + "</priority></url>\n</urlset>");
  }
}
fs.writeFileSync(sitemapPath, sitemap, "utf8");

const directorySection = '<section class="section band"><div class="wrap"><h2>Browse online store support by US state</h2><p class="muted">Explore state-specific information about inventory updates, product additions, SKU maintenance and order administration.</p><a href="/us/">View all 50 US state service areas</a></div></section>';
for (const pageName of ["ecommerce-store-management", "ecommerce-inventory-management", "ecommerce-online-store-product-catalog-management", "ecommerce-order-management"]) {
  const pagePath = path.join(publicDir, pageName, "index.html");
  if (!fs.existsSync(pagePath)) continue;
  let pageHtml = fs.readFileSync(pagePath, "utf8");
  if (!pageHtml.includes('href="/us/"')) {
    pageHtml = pageHtml.replace(/<\/main>/i, directorySection + "</main>");
    fs.writeFileSync(pagePath, pageHtml, "utf8");
  }
}

const expected = 1 + 50 + 50 * 4;
if (outputs.length !== expected) throw new Error("Expected " + expected + " pages, generated " + outputs.length);
console.log("[us-state-online-store-pages] Generated " + outputs.length + " unique USA, state and service pages; sitemap updated.");
