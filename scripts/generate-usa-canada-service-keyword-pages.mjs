import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve("public");
const referencePath = path.join(publicDir, "inksoft-store-management", "index.html");
const servicesPath = path.join(publicDir, "services", "index.html");
const sitemapPath = path.join(publicDir, "sitemap.xml");
const baseUrl = "https://www.fjxstudio.com";
if (!fs.existsSync(referencePath)) throw new Error("Service-page reference not found: " + referencePath);
const reference = fs.readFileSync(referencePath, "utf8");
const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const countries = [
  { code: "usa", name: "United States", label: "USA", hreflang: "en-US", locale: "en_US",
    locations: "New York, NY (10001); Los Angeles, CA (90012); Chicago, IL (60601); Houston, TX (77002); Miami, FL (33130); Dallas, TX (75201)",
    locationNote: "Examples of relevant US city and ZIP-code search areas include" },
  { code: "canada", name: "Canada", label: "Canada", hreflang: "en-CA", locale: "en_CA",
    locations: "Toronto, ON (M5H); Vancouver, BC (V6B); Montreal, QC (H3B); Calgary, AB (T2P); Ottawa, ON (K1P); Edmonton, AB (T5J)",
    locationNote: "Examples of relevant Canadian city and forward-sortation-area search areas include" }
];

const services = [
  {
    slug: "website-design-and-development",
    name: "Website Design and Development",
    short: "Custom website design and development for businesses that need a clear, responsive and easy-to-manage online presence.",
    audience: "small businesses, service providers, retailers and growing brands",
    platforms: ["WordPress","Webflow","Wix","Squarespace","Shopify","Custom-built websites","Custom web applications","Business dashboards and portals"],
    metaDescription: "Website design and development for US and Canadian businesses using WordPress, Webflow, Wix, Squarespace and Shopify. Responsive pages, forms and SEO setup.",
    cards: [
      ["Responsive website design", "Design responsive WordPress, Webflow, Wix, Squarespace or Shopify pages with clear navigation, mobile layouts, contact forms and conversion-focused calls to action."],
      ["Website development", "Develop WordPress pages and blocks, Webflow CMS layouts, Wix or Squarespace sections, and Shopify theme sections or storefront features within the agreed platform scope."],
      ["Landing pages and content", "Create service, campaign and information pages with a logical hierarchy and search-friendly page content."],
      ["Custom software and web applications", "Scope custom business websites, web applications, customer portals, admin dashboards, API connections and database-backed workflows when an off-the-shelf CMS is not the right fit."],
      ["Quality checks and handover", "Review links, forms, responsive layouts and key page elements, then provide an organized handover."]
    ],
    steps: [
      ["Discovery and scope", "Confirm the audience, goals, required pages, preferred platform, supplied content and project milestones."],
      ["Design and build", "Prepare the agreed page layouts and implement the approved design and functionality."],
      ["Review and launch support", "Check the completed work with you, address agreed revisions and coordinate launch handover."]
    ],
    faqs: [
      ["Can you design a website for a small business?", "Yes. The project can be scoped around a small-business website, service pages, contact paths and the content you need customers to find."],
      ["Will the website work on mobile devices?", "Responsive behavior is included in the design and review process. Final checks cover common desktop, tablet and mobile layouts."],
      ["Can you update an existing website instead of building a new one?", "Yes. Existing-site updates, redesigns and new builds can be scoped separately after reviewing the current website and platform."]
    ]
  },
  {
    slug: "online-store-products-upload-update",
    name: "Online Store Products Upload and Update",
    short: "Accurate online store product uploads and listing updates, including product details, images, categories, variants and approved changes.",
    audience: "eCommerce businesses, online retailers, wholesalers and growing product brands",
    platforms: ["Shopify","WooCommerce","Amazon Seller Central","eBay Seller Hub","Etsy","Walmart Marketplace","BigCommerce","Wix Stores","Custom product catalog software","Marketplace integrations","Multichannel listing tools"],
    metaDescription: "Upload and update products on Shopify, WooCommerce, Amazon, eBay, Etsy and Walmart. Product titles, images, variants, SKUs, CSV imports and SEO details.",
    cards: [
      ["Bulk product uploads", "Upload products individually or in bulk to Shopify and WooCommerce; prepare Amazon Seller Central flat files, eBay listings, Etsy listings or Walmart Marketplace catalog data where account/category requirements allow."],
      ["Product descriptions and attributes", "Enter product titles, SEO descriptions, bullet points, tags, product types, vendor/brand, attributes, weights and category fields using your approved product data."],
      ["Images and product organization", "Upload and order product photos, add image alt text where supported, assign Shopify collections or WooCommerce categories, and map Amazon/eBay/Etsy listing images to the correct items."],
      ["Listing corrections and updates", "Edit Shopify and WooCommerce listings, revise Amazon/eBay/Etsy product details, update variants and approved price or stock fields, and correct catalog errors."],
      ["Marketplace and custom catalog workflows", "Prepare multichannel product data for supported marketplaces and connect catalog workflows with approved apps, feeds or custom software where APIs and platform permissions allow."]
    ],
    steps: [
      ["Review product source files", "Check spreadsheets, image folders, category rules, required fields and any existing product conventions."],
      ["Upload and update listings", "Enter the approved information, organize products and flag missing or conflicting source data."],
      ["Quality-check the catalog", "Review a sample or agreed set of listings for accuracy, formatting, images and required fields."]
    ],
    faqs: [
      ["Can you upload products in bulk?", "Yes. Bulk uploads can be planned around the platform's import tools, the quality of the source data and the number of products."],
      ["Can you update existing product listings?", "Yes. Work can include descriptions, titles, images, categories, attributes and other client-approved listing changes."],
      ["Do I need to provide product images and information?", "Please provide the product data and assets you own or are authorized to use. Missing information can be listed for your review."]
    ]
  },
  {
    slug: "online-store-sku-upload-update-management",
    name: "Online Store SKU Upload, Update and Management",
    short: "Structured SKU entry, product identifier cleanup and catalog maintenance for online stores with changing products and variants.",
    audience: "online retailers, distributors, wholesalers and multi-SKU product catalogs",
    platforms: ["Shopify","WooCommerce","Amazon Seller Central","eBay Seller Hub","Walmart Marketplace","BigCommerce","Custom inventory and SKU software","Marketplace integrations","Product information management (PIM) tools"],
    metaDescription: "Shopify, WooCommerce, Amazon and eBay SKU upload and catalog management. Update variant SKUs, barcodes, inventory fields and bulk CSV product data.",
    cards: [
      ["SKU creation from your rules", "Apply your approved SKU format and naming rules to product records; confirm any new code conventions before entry."],
      ["SKU uploads and bulk edits", "Import SKU, barcode/GTIN/UPC and variant identifiers from Excel or CSV; map values to Shopify variants, WooCommerce variations and marketplace listing records."],
      ["Variant and inventory references", "Set or correct variant-level SKUs for size, color and pack options; reconcile parent/child relationships and variation attributes in Shopify, WooCommerce and supported marketplace templates."],
      ["Catalog checks and exception lists", "Identify missing, duplicated or inconsistent identifiers and return exceptions for your approval."],
      ["Custom SKU and inventory tools", "Maintain SKU rules in custom spreadsheets, catalog databases or approved inventory software, and map product identifiers between connected marketplaces where supported."]
    ],
    steps: [
      ["Document SKU conventions", "Review your existing codes, product/variant structure, source spreadsheet and rules for new identifiers."],
      ["Update product records", "Enter approved SKU values and map them to the correct products, options and variants."],
      ["Validate and report", "Check agreed records for duplicates, blanks and mismatches, then summarize exceptions and completed updates."]
    ],
    faqs: [
      ["Can you update thousands of SKUs?", "Large catalog projects can be scoped in batches. Feasibility and turnaround depend on source-file quality, platform import limits and the number of variants."],
      ["Will you invent SKU codes for my products?", "Only when you provide or approve the SKU format and generation rules. FJX Studio will not silently change your product identification system."],
      ["Can you manage SKU updates for size and color variants?", "Yes. Variant-level SKU maintenance can be included when the platform and source data support the required product-option structure."]
    ]
  },
  {
    slug: "online-shop-store-setup-design-development-create-build",
    name: "Online Shop Store Setup, Design, Development and Build",
    short: "End-to-end online shop setup and build support, from storefront structure and design through product organization and launch checks.",
    audience: "new online sellers, retailers, makers and businesses moving into eCommerce",
    platforms: ["Shopify","WooCommerce","BigCommerce","Wix Stores","Squarespace Commerce","OpenCart","Custom eCommerce software","Marketplace integrations","Custom storefronts"],
    metaDescription: "Build an online store with Shopify, WooCommerce, BigCommerce, Wix or Squarespace. Store design, product setup, collections, payments and launch checks.",
    cards: [
      ["Store platform and structure", "Configure Shopify, WooCommerce, BigCommerce, Wix Stores, Squarespace Commerce or OpenCart foundations, including menus, collections/categories, policy pages and storefront settings."],
      ["Theme and storefront design", "Customize a Shopify theme, WordPress WooCommerce theme, BigCommerce storefront or Wix/Squarespace store design using your brand assets and approved layout."],
      ["Products and store settings", "Add sample or supplied catalog items, configure product options and collections, and assist with shipping zones, tax settings and payment-provider setup under your account authorization."],
      ["Pre-launch review", "Check core pages, product presentation, navigation and test workflows before the store is handed over."],
      ["Custom eCommerce features and integrations", "Plan custom checkout-adjacent workflows, product configurators, customer portals, marketplace connections or API-based features subject to platform capabilities and security requirements."]
    ],
    steps: [
      ["Plan the store", "Confirm platform, catalog size, brand assets, store structure, required integrations and launch priorities."],
      ["Configure and build", "Set up the storefront, apply the approved design and add the agreed pages, products and settings."],
      ["Test and hand over", "Review the agreed customer journey, record outstanding decisions and provide a launch handover."]
    ],
    faqs: [
      ["Can you set up a new online store from scratch?", "Yes. New-store projects can include the storefront foundation, theme configuration, core pages, product setup and launch preparation."],
      ["Can you work with my existing eCommerce platform?", "Projects can be assessed for supported platforms such as Shopify and WooCommerce, along with other systems where access and requirements permit."],
      ["Will you configure payment and shipping settings?", "FJX Studio can assist with setup using settings and instructions you approve. Account ownership, financial decisions and final activation remain with you."]
    ]
  },
  {
    slug: "website-update-redesign",
    name: "Website Update and Redesign",
    short: "Website updates and redesign support to refresh page layouts, improve content clarity, fix presentation issues and keep business information current.",
    audience: "business owners, service companies, online retailers and organizations with existing websites",
    platforms: ["WordPress","Webflow","Wix","Squarespace","Shopify","Custom-built websites","Custom web applications","Business dashboards and portals"],
    metaDescription: "Update or redesign WordPress, Webflow, Wix, Squarespace and Shopify websites. Refresh layouts, fix pages, improve mobile design and preserve URLs.",
    cards: [
      ["Visual redesign and layout refresh", "Improve page hierarchy, spacing, typography, imagery and calls to action while respecting your brand."],
      ["Content and page updates", "Revise supplied text, service details, images, links, banners and other website content."],
      ["Responsive and usability fixes", "Review mobile layouts, navigation, readability and common display issues across screen sizes."],
      ["Technical and quality review", "Check broken links, page titles, metadata and agreed functionality before updates are finalized."],
      ["Custom feature updates", "Maintain agreed custom website functionality, web application screens, customer portals, dashboards and API-connected features alongside CMS or storefront updates."]
    ],
    steps: [
      ["Review the current website", "Identify the pages, issues, content gaps and design changes included in the requested scope."],
      ["Apply approved changes", "Update the agreed layouts, content and page elements while preserving required URLs and existing functionality."],
      ["Test and sign off", "Review desktop and mobile presentation, confirm links and collect your approval for the completed changes."]
    ],
    faqs: [
      ["Can you redesign my website without changing its URLs?", "Yes. URL preservation can be included as a project requirement. Any unavoidable routing change will be identified and approved before implementation."],
      ["Can you update only selected pages?", "Yes. A focused update can cover one page, a group of service pages or a wider website refresh."],
      ["Can you improve mobile responsiveness?", "Yes. Responsive layout checks and agreed fixes can be included in the redesign or update scope."]
    ]
  },
  {
    slug: "online-store-setup-design-development-create-build",
    name: "Online Store Setup, Design, Development and Build",
    short: "Online store setup and development for businesses preparing a new eCommerce storefront or rebuilding an existing shopping experience.",
    audience: "eCommerce startups, established retailers, product brands and wholesale businesses",
    platforms: ["Shopify","WooCommerce","BigCommerce","Wix Stores","Squarespace Commerce","OpenCart","Custom eCommerce software","Marketplace integrations","Custom storefronts"],
    metaDescription: "Set up and build Shopify, WooCommerce, BigCommerce, Wix and OpenCart stores. Theme design, product catalog, collections, shipping and payment setup.",
    cards: [
      ["Store setup and navigation", "Configure the store foundation, menus, collections, product categories and essential customer-facing pages."],
      ["Storefront design and customization", "Apply an approved theme or design direction, with consistent branding and clear shopping paths."],
      ["Catalog and product configuration", "Add supplied product data, images, options and variants using the agreed catalog structure."],
      ["Launch readiness checks", "Review key store pages, product display, navigation and agreed test scenarios before handover."],
      ["Custom store software and marketplace connections", "Scope custom storefront features, product configurators, vendor portals, marketplace feeds and API integrations where the selected systems provide supported access."]
    ],
    steps: [
      ["Requirements and platform review", "Confirm business model, catalog needs, preferred platform, integrations and launch requirements."],
      ["Build the store experience", "Configure the storefront and implement the agreed pages, design elements and product structure."],
      ["Review and prepare launch", "Test the agreed customer journey, resolve scoped issues and document items requiring your approval."]
    ],
    faqs: [
      ["What is included in online store development?", "Scope can include storefront setup, theme customization, core pages, catalog configuration and launch checks, depending on your requirements."],
      ["Can you help with an existing store rebuild?", "Yes. Existing stores can be reviewed for redesign or rebuild work, with URL preservation and redirects treated as explicit requirements."],
      ["Do you provide ongoing store maintenance?", "Ongoing product, content and catalog maintenance can be scoped as a separate recurring service."]
    ]
  },
  {
    slug: "online-shop-pricing-products-supplier-update-add-fixes",
    name: "Online Shop Pricing, Products and Supplier Updates",
    short: "Online shop administration for approved price changes, product data updates, supplier information and catalog corrections.",
    audience: "online retailers, wholesalers, distributors and businesses working with multiple suppliers",
    platforms: ["Shopify","WooCommerce","Amazon Seller Central","eBay Seller Hub","Etsy","Walmart Marketplace","BigCommerce","Custom catalog management software","Marketplace integrations","Multichannel inventory tools"],
    metaDescription: "Update product prices, supplier details and catalog data on Shopify, WooCommerce, Amazon, eBay and Walmart. Bulk CSV edits, SKU and inventory corrections.",
    cards: [
      ["Product pricing updates", "Apply approved regular, sale and wholesale price changes in Shopify, WooCommerce, Amazon Seller Central, eBay and Walmart Marketplace using your dated CSV or spreadsheet."],
      ["Supplier and vendor data", "Update vendor/brand, supplier SKU, cost and source references in Shopify or WooCommerce fields, product metafields or approved catalog sheets; update marketplace attributes where the platform permits."],
      ["Product details and catalog fixes", "Fix product titles, descriptions, images, category mappings, variants, SKU/barcode fields, inventory quantities and listing attributes across supported stores and marketplaces."],
      ["Change checks and reporting", "Compare updated records against source files and report missing values, conflicts or items needing approval."],
      ["Marketplace feeds and custom catalog software", "Coordinate approved product, price and stock data across connected marketplaces, inventory tools, supplier feeds or custom catalog software; integration scope depends on available APIs and data formats."]
    ],
    steps: [
      ["Collect approved source data", "Review supplier sheets, price lists, product records, effective dates and the fields to be updated."],
      ["Apply product and pricing changes", "Update the agreed catalog fields using your approved values and platform permissions."],
      ["Reconcile and report exceptions", "Check updated records against the source, flag discrepancies and provide a completion summary."]
    ],
    faqs: [
      ["Can you update prices across a large product catalog?", "Yes. Batch pricing updates can be scoped around your source file, platform import options, product count and approval process."],
      ["Can you update supplier information too?", "Yes. Supplier and vendor fields can be maintained when the platform exposes those fields and you provide the approved information."],
      ["Will you decide my product prices or supplier costs?", "No. You provide or approve all pricing and supplier values. FJX Studio handles the agreed administrative updates."]
    ]
  }
];

function buildPage(service, country) {
  const slug = service.slug + "-" + country.code;
  const url = baseUrl + "/" + slug + "/";
  const other = countries.find(c => c.code !== country.code);
  const otherUrl = baseUrl + "/" + service.slug + "-" + other.code + "/";
  const title = service.name + " in " + country.name;
  const pageTitle = title + " | FJX Studio";
  const description = service.metaDescription + " Serving businesses in " + country.name + ".";
  const lead = "FJX Studio provides remote " + service.name.toLowerCase() + " support for " + service.audience + " serving customers across " + country.name + ". Work is scoped around your platform, supplied information, approvals and business requirements.";
  const locationCopy = country.locationNote + " " + country.locations + ". These are example search areas, not FJX Studio office addresses; support is delivered remotely.";
  const cards = service.cards.map(([h,p]) => '<article class="item"><h3>' + esc(h) + '</h3><p class="muted">' + esc(p) + '</p></article>').join("");
  const steps = service.steps.map(([h,p],i) => '<div class="item"><h3>' + (i+1) + '. ' + esc(h) + '</h3><p class="muted">' + esc(p) + '</p></div>').join("");
  const faqs = service.faqs.map(([q,a]) => '<div class="item"><h3>' + esc(q) + '</h3><p class="muted">' + esc(a) + '</p></div>').join("");
  const image = reference.match(/<figure class="hero-image">[\s\S]*?<\/figure>/i)?.[0] || "";
  const media = image ? '<div class="hero-media-grid">' + image + '</div>' : "";
  const main = [
    '<main>',
    '<section class="hero"><div class="wrap"><div class="eyebrow">' + esc(service.name + " · " + country.label) + '</div><h1>' + esc(title) + '</h1><p class="lead">' + esc(lead) + '</p><a class="cta" href="#contact">Discuss Your Requirements</a>' + media + '</div></section>',
    '<section class="section"><div class="wrap"><h2>' + esc(service.name) + '</h2><p class="lead">' + esc(description) + '</p><div class="grid">' + cards + '</div></div></section>',
    '<section class="section band"><div class="wrap"><h2>How FJX Studio supports your workflow</h2><div class="grid">' + steps + '</div></div></section>',
    '<section class="section"><div class="wrap"><h2>Platforms and marketplaces supported</h2><p class="lead">FJX Studio can assist with the platforms most relevant to this service, subject to your account access, platform rules and project scope.</p><div class="links">' + service.platforms.map(p => '<span class="service-card">' + esc(p) + '</span>').join('') + '</div><p class="muted">Custom software, web applications, dashboards, marketplace integrations, product feeds and API connections can be scoped to the project. Marketplace category approvals, seller account eligibility, API/import limits and third-party app subscriptions remain subject to each provider’s requirements.</p></div></section>',
    '<section class="section"><div class="wrap"><h2>Location-based service coverage</h2><p class="lead">' + esc(locationCopy) + '</p><p class="muted">City and postal-code references help describe the market areas this remote service can support. They do not imply a local office, physical presence or guaranteed in-person availability.</p></div></section>',
    '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faqs + '</div><p class="muted">FJX Studio is an independent service provider. Project scope, platform access, supplied assets and approval responsibilities are agreed before work begins.</p><a class="cta" href="#contact">Request a Consultation</a></div></section>',
    '<section class="section band"><div class="wrap"><h2>Explore related services</h2><div class="links"><a href="' + otherUrl + '">' + esc(service.name + " — " + other.label) + '</a><a href="/services/">All FJX Studio services</a><a href="/inksoft-store-management/">InkSoft Store Management</a></div></div></section>',
    '</main>'
  ].join("\n");
  const faqSchema = service.faqs.map(([q,a]) => ({ "@type":"Question", name:q, acceptedAnswer:{ "@type":"Answer", text:a } }));
  const schema = { "@context":"https://schema.org", "@graph":[
    { "@type":"Service", name:title, serviceType:service.name, description, url, provider:{ "@type":"ProfessionalService", name:"FJX Studio", url:baseUrl+"/" }, areaServed:{ "@type":"Country", name:country.name } },
    { "@type":"FAQPage", mainEntity:faqSchema }
  ]};
  let html = reference;
  const replace = (re,value) => { html = html.replace(re,value); };
  replace(/<title>[\s\S]*?<\/title>/, "<title>"+esc(pageTitle)+"</title>");
  replace(/<meta name="description"[^>]*>/, '<meta name="description" content="'+esc(description.slice(0,158))+'">');
  replace(/<link rel="canonical"[^>]*>/, '<link rel="canonical" href="'+url+'">');
  replace(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="'+esc(pageTitle)+'">');
  replace(/<meta property="og:description"[^>]*>/, '<meta property="og:description" content="'+esc(description.slice(0,158))+'">');
  replace(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="'+url+'">');
  replace(/<meta name="twitter:title"[^>]*>/, '<meta name="twitter:title" content="'+esc(pageTitle)+'">');
  replace(/<meta name="twitter:description"[^>]*>/, '<meta name="twitter:description" content="'+esc(description.slice(0,158))+'">');
  replace(/<meta property="og:locale"[^>]*>/, '<meta property="og:locale" content="'+country.locale+'">');
  html = html.replace("</head>", '<link rel="alternate" hreflang="'+country.hreflang+'" href="'+url+'"><link rel="alternate" hreflang="'+other.hreflang+'" href="'+otherUrl+'"><link rel="alternate" hreflang="x-default" href="'+url+'">\n</head>');
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">'+JSON.stringify(schema)+'</script>');
  html = html.replace(/<main>[\s\S]*?<\/main>/, main);
  html = html.replace(/<p class="fjx-reviews-intro">[\s\S]*?<\/p>/, '<p class="fjx-reviews-intro">Selected public client feedback for FJX Studio’s website and eCommerce support services.</p>');
  return { slug, url, html, title };
}

const pages = [];
for (const service of services) for (const country of countries) {
  const page = buildPage(service,country);
  const dir = path.join(publicDir,page.slug);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,"index.html"),page.html,"utf8");
  pages.push(page);
}
if (fs.existsSync(sitemapPath)) {
  let sitemap = fs.readFileSync(sitemapPath,"utf8");
  for (const page of pages) {
    const loc = "<loc>"+page.url+"</loc>";
    if (!sitemap.includes(loc)) sitemap = sitemap.replace("</urlset>","  <url><loc>"+page.url+"</loc><changefreq>monthly</changefreq><priority>0.82</priority></url>\n</urlset>");
  }
  fs.writeFileSync(sitemapPath,sitemap,"utf8");
}
if (fs.existsSync(servicesPath)) {
  let html = fs.readFileSync(servicesPath,"utf8");
  const marker = "<!-- fjx-usa-canada-keyword-service-pages -->";
  const links = pages.map(p => '<a class="service-card" href="/'+p.slug+'/"><span><strong>'+esc(p.title)+'</strong></span><span class="arrow" aria-hidden="true">→</span></a>').join("");
  const section = marker+'<section class="section"><div class="wrap"><h2>Website and eCommerce Services — USA &amp; Canada</h2><p class="lead">Explore website design, custom software, web applications, online store setup, marketplace product uploads, catalog and SKU management, supplier updates and eCommerce integrations for businesses in the United States and Canada.</p><div class="grid">'+links+'</div></div></section>';
  if (html.includes(marker)) {
    const start = html.indexOf(marker), sectionStart = html.indexOf("<section",start), end = html.indexOf("</section>",sectionStart);
    if (sectionStart >= 0 && end >= 0) html = html.slice(0,start)+section+html.slice(end+"</section>".length);
  } else html = html.replace("</main>",section+"</main>");
  fs.writeFileSync(servicesPath,html,"utf8");
}
console.log("Generated "+pages.length+" USA and Canada website/eCommerce keyword service pages.");
