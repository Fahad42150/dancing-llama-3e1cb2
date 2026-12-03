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
    detail: {"heading":"WordPress, Shopify and Custom Website Design & Development Services","intro":"Looking for a business website designer, WordPress developer or Shopify website developer? FJX Studio scopes website design and development around the platform, page types and functionality your business actually needs—not a one-size-fits-all template.","items":[["WordPress website design and development","Business website design, custom WordPress page layouts, Gutenberg blocks, Elementor page builds, theme customization, service pages, contact forms, blog templates, responsive CSS fixes and WordPress content management."],["Shopify, Wix, Squarespace and Webflow websites","Shopify theme sections and storefront pages; Wix and Squarespace business websites; Webflow CMS collections, landing pages and responsive layouts. Work is limited to features supported by your plan, theme and platform."],["Custom website and web application development","Requirements-led development for custom websites, customer portals, admin dashboards, booking or quote-request workflows, database-backed web apps and API-connected business tools. Software scope, integrations and ongoing support are defined before development."],["Website functionality and technical implementation","Navigation, forms, reusable page sections, CMS structures, analytics tags supplied by the client, third-party app integrations, browser/mobile checks and agreed launch support."]]},
    name: "Website Design and Development",
    short: "Custom website design and development for businesses that need a clear, responsive and easy-to-manage online presence.",
    audience: "small businesses, service providers, retailers and growing brands",
    platforms: ["WordPress","Webflow","Wix","Squarespace","Shopify","Custom-built websites","Custom web applications","Business dashboards and portals"],
    metaDescription: "Website design, custom software and web app development for WordPress, Webflow, Wix, Squarespace and Shopify businesses.",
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
    detail: {"heading":"Shopify, WooCommerce, Amazon and Marketplace Product Upload Services","intro":"Need a Shopify product upload specialist, WooCommerce product listing service or bulk marketplace listing assistant? FJX Studio can add, import, edit and quality-check product catalog records using your approved spreadsheets, supplier files, product images and account access.","items":[["Shopify product upload and product listing","Create or update Shopify products with SEO product titles, descriptions, vendor, product type, tags, collections, prices, compare-at prices, images, image alt text, options, variants, SKUs, barcodes, inventory and metafields when supplied. Handle Shopify CSV imports and carefully test field mapping before large batches."],["WooCommerce product upload and variable products","Add simple, variable and grouped WooCommerce products; configure attributes, variations, categories, tags, regular and sale prices, SKU, stock status, weight, dimensions, shipping class, featured images and product galleries. Use WooCommerce CSV imports for bulk product upload and updates."],["Amazon Seller Central and Walmart Marketplace listings","Prepare Amazon product detail records and category-specific flat-file uploads with product titles, bullet points, descriptions, browse nodes, variation relationships, identifiers and image references. Prepare Walmart Seller Center item setup templates and catalog updates subject to category, identifier and seller-account requirements."],["eBay, Etsy and BigCommerce product listings","Create or revise eBay Seller Hub listings with titles, item specifics, categories, variations, condition, photos, price and quantity; prepare Etsy product listings with titles, descriptions, tags, attributes and variations; manage BigCommerce product records, options, categories and bulk CSV updates."],["Product data cleanup and bulk import","Format Excel, Google Sheets and CSV files; map supplier columns to platform fields; organize product images; check missing descriptions, duplicate records, invalid SKUs and inconsistent variants; and provide an exceptions list before publishing unresolved data."]]},
    name: "Online Store Products Upload and Update",
    short: "Accurate online store product uploads and listing updates, including product details, images, categories, variants and approved changes.",
    audience: "eCommerce businesses, online retailers, wholesalers and growing product brands",
    platforms: ["Shopify","WooCommerce","Amazon Seller Central","eBay Seller Hub","Etsy","Walmart Marketplace","BigCommerce","Wix Stores","Custom product catalog software","Marketplace integrations","Multichannel listing tools"],
    metaDescription: "Shopify, WooCommerce, Amazon, eBay and Etsy product uploads, marketplace listings, bulk CSV updates and custom catalog software.",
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
    detail: {"heading":"Shopify SKU Management, WooCommerce Variations and Marketplace Inventory Data","intro":"FJX Studio provides SKU upload and cleanup for eCommerce catalogs where product codes, variants, barcodes and stock records need to remain consistent. Work follows your approved SKU rules and source-of-truth spreadsheet or inventory system.","items":[["Shopify SKU and barcode updates","Enter and bulk update variant SKUs, barcode/GTIN/UPC values, inventory quantities, inventory tracking settings and product identifiers using Shopify Admin or supported CSV workflows. Check that each code is assigned to the correct size, colour, pack or product variant."],["WooCommerce SKU and variation management","Maintain product SKUs, variation-level identifiers, attributes, stock quantities, stock status, backorders, dimensions and shipping fields for simple and variable products. Review duplicate or blank SKU values and check parent product/variation mapping."],["Amazon, eBay and Walmart catalog identifiers","Prepare and maintain marketplace identifiers such as seller SKUs, ASIN relationships, UPC/GTIN/EAN values, variation attributes, item specifics and inventory quantities in the applicable Seller Central, eBay or Walmart templates. Marketplace identifier rules and category restrictions apply."],["Bulk SKU upload, migration and reconciliation","Clean and map SKU lists in Excel, Google Sheets and CSV; compare source and destination records; identify duplicates, missing codes and mismatched variants; and prepare controlled imports or migration batches."],["Custom SKU and inventory software","Document SKU logic and map product identifiers between a custom catalog, PIM, ERP, warehouse or inventory application and connected sales channels. API-based synchronization and automation require a separate technical scope and supported access."]]},
    name: "Online Store SKU Upload, Update and Management",
    short: "Structured SKU entry, product identifier cleanup and catalog maintenance for online stores with changing products and variants.",
    audience: "online retailers, distributors, wholesalers and multi-SKU product catalogs",
    platforms: ["Shopify","WooCommerce","Amazon Seller Central","eBay Seller Hub","Walmart Marketplace","BigCommerce","Custom inventory and SKU software","Marketplace integrations","Product information management (PIM) tools"],
    metaDescription: "SKU upload and inventory management for Shopify, WooCommerce, Amazon and eBay, with marketplace syncing and custom catalog software.",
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
    detail: {"heading":"Shopify Store Setup, WooCommerce Website Design and eCommerce Store Development","intro":"From a new Shopify store setup to a WooCommerce online shop build, FJX Studio plans the storefront structure, catalog foundation and launch requirements around your products and sales workflow.","items":[["Shopify store setup and theme customization","Configure store navigation, homepage sections, product and collection templates, menus, essential pages, theme settings, apps and supplied brand assets. Set up product options and collections and prepare payment, shipping and tax settings using instructions and access approved by the store owner."],["WooCommerce store development","Set up WooCommerce on WordPress, configure shop pages, product categories, simple and variable products, attributes, shipping zones, payment gateways, tax settings and essential plugins. Theme, hosting and plugin compatibility are reviewed as part of the agreed scope."],["BigCommerce, Wix Stores, Squarespace Commerce and OpenCart","Build or configure storefront pages, category structures, product options, navigation, checkout-related settings and supported integrations on the selected platform. Available functions depend on platform plans, extensions and account permissions."],["Store design, product pages and conversion paths","Customize responsive homepages, collection/category pages, product detail layouts, promotional banners, trust content, navigation and contact paths so shoppers can find products and understand the offer."],["Custom eCommerce software and marketplace integrations","Scope custom storefront features, product configurators, vendor portals, B2B quote workflows, marketplace feeds, inventory connections and API integrations where the selected services provide supported endpoints."]]},
    name: "Online Shop Store Setup, Design, Development and Build",
    short: "End-to-end online shop setup and build support, from storefront structure and design through product organization and launch checks.",
    audience: "new online sellers, retailers, makers and businesses moving into eCommerce",
    platforms: ["Shopify","WooCommerce","BigCommerce","Wix Stores","Squarespace Commerce","OpenCart","Custom eCommerce software","Marketplace integrations","Custom storefronts"],
    metaDescription: "Build Shopify, WooCommerce and BigCommerce stores with custom eCommerce software, marketplace integrations and product setup.",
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
    detail: {"heading":"WordPress Website Redesign, Shopify Theme Updates and Website Fix Services","intro":"If your current website looks dated, has broken layouts or needs new service pages, FJX Studio can update or redesign the existing site while treating content, functionality and URL continuity as explicit project requirements.","items":[["WordPress redesign and page updates","Refresh WordPress themes and page layouts; update Elementor or Gutenberg sections; revise headers, footers, menus, service pages, blog templates, images, forms and supplied content; and check responsive behavior."],["Shopify theme redesign and storefront updates","Update Shopify theme sections, homepage layout, navigation, collection pages, product templates, banners, app blocks and Liquid/CSS styling within the active theme and platform capabilities."],["Wix, Squarespace and Webflow website refresh","Revise Wix and Squarespace page sections, mobile layouts and content; update Webflow CMS templates, collection content, interactions and responsive styling while preserving agreed page paths."],["Website bug fixes, content and SEO maintenance","Address scoped display issues, broken links, image sizing, heading hierarchy, page titles, meta descriptions, image alt text, internal links and outdated business information. SEO changes are implemented without promising rankings."],["Custom web application and feature updates","Improve agreed dashboard screens, portal workflows, forms, API-connected features and custom website modules. Changes are assessed against the existing codebase, hosting, security and integration dependencies."]]},
    name: "Website Update and Redesign",
    short: "Website updates and redesign support to refresh page layouts, improve content clarity, fix presentation issues and keep business information current.",
    audience: "business owners, service companies, online retailers and organizations with existing websites",
    platforms: ["WordPress","Webflow","Wix","Squarespace","Shopify","Custom-built websites","Custom web applications","Business dashboards and portals"],
    metaDescription: "Website redesign, custom software and web app updates for WordPress, Webflow, Wix, Squarespace and Shopify sites.",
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
    detail: {"heading":"Online Store Development, eCommerce Website Setup and Custom Store Features","intro":"FJX Studio helps businesses launch or rebuild an online store with a platform-specific setup plan, product catalog structure, responsive storefront design and agreed launch checks.","items":[["Shopify online store development","Build Shopify storefronts with theme setup, homepage design, navigation, collections, product templates, menus, policy pages, apps and supplied product content. Customize theme sections and Liquid/CSS features where included in scope."],["WooCommerce online shop design and setup","Develop a WordPress WooCommerce store with shop and product pages, categories, variable products, attributes, cart and checkout configuration, payment/shipping settings and plugin setup compatible with the chosen hosting."],["BigCommerce, Wix and Squarespace online stores","Configure storefront layouts, product catalogs, category navigation, product options, essential pages and supported payment or shipping integrations for the selected platform."],["eCommerce catalog, marketplace and multichannel setup","Prepare product data structures for Shopify, WooCommerce, Amazon Seller Central, eBay, Etsy or Walmart Marketplace; plan catalog fields, identifiers, category mapping and supported channel connections."],["Custom eCommerce software and integrations","Define custom B2B ordering, wholesale pricing, vendor dashboards, product configurators, customer portals, inventory tools, product feeds and API connections as separate deliverables with agreed acceptance criteria."]]},
    name: "Online Store Setup, Design, Development and Build",
    short: "Online store setup and development for businesses preparing a new eCommerce storefront or rebuilding an existing shopping experience.",
    audience: "eCommerce startups, established retailers, product brands and wholesale businesses",
    platforms: ["Shopify","WooCommerce","BigCommerce","Wix Stores","Squarespace Commerce","OpenCart","Custom eCommerce software","Marketplace integrations","Custom storefronts"],
    metaDescription: "Online store setup for Shopify, WooCommerce and BigCommerce with custom software features, product catalogs and marketplace integrations.",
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
    detail: {"heading":"Shopify Price Updates, Supplier Product Data and Marketplace Catalog Maintenance","intro":"Keep product prices, supplier information and marketplace listings aligned with approved source data. FJX Studio handles structured catalog updates and reports exceptions instead of guessing missing prices, costs or product specifications.","items":[["Shopify product price and inventory updates","Apply approved regular prices, compare-at prices, sale prices, cost-per-item values, SKU changes, inventory quantities and product status updates through Shopify Admin or supported CSV imports. Check variant-level pricing where products have multiple options."],["WooCommerce pricing and supplier field maintenance","Update regular and sale prices, SKU, stock status, stock quantity, product attributes, weights, dimensions, vendor or supplier references and variable-product records using approved spreadsheets and WooCommerce tools."],["Amazon, eBay, Etsy and Walmart marketplace changes","Prepare permitted price, quantity, listing-detail and item-specific updates in Amazon Seller Central, eBay Seller Hub, Etsy and Walmart Seller Center using each marketplace's available bulk templates and account permissions."],["Supplier price lists, cost sheets and product data cleanup","Process supplier Excel/CSV files, map supplier part numbers and product codes, update approved cost and retail price fields, normalize product names and attributes, and flag discontinued items, missing costs or conflicting records."],["Marketplace feeds and custom catalog synchronization","Plan data mapping between supplier feeds, ERP/PIM or custom inventory software and connected stores. Automated price or stock sync, scheduled feeds and API integrations require separate testing, credentials and technical scope."]]},
    name: "Online Shop Pricing, Products and Supplier Updates",
    short: "Online shop administration for approved price changes, product data updates, supplier information and catalog corrections.",
    audience: "online retailers, wholesalers, distributors and businesses working with multiple suppliers",
    platforms: ["Shopify","WooCommerce","Amazon Seller Central","eBay Seller Hub","Etsy","Walmart Marketplace","BigCommerce","Custom catalog management software","Marketplace integrations","Multichannel inventory tools"],
    metaDescription: "Product pricing, supplier updates and marketplace catalog management for Shopify, WooCommerce, Amazon and eBay, plus custom catalog tools.",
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
  },
  {
    "slug": "ai-automation-agency",
    "name": "AI Automation Agency",
    "audience": "small and mid-sized businesses, SaaS companies, eCommerce operators, professional service firms and multi-location organizations",
    "metaDescription": "AI automation agency for business process automation, custom AI workflows, CRM integration, lead routing and eCommerce automation in",
    "keywords": [
      "AI automation agency",
      "AI workflow automation services",
      "business process automation company",
      "hire AI automation agency",
      "custom AI automation consulting",
      "AI automation for small businesses",
      "CRM and lead automation",
      "eCommerce workflow automation"
    ],
    "platforms": [
      "OpenAI API",
      "Anthropic Claude API",
      "Zapier",
      "Make",
      "n8n",
      "Microsoft Power Automate",
      "HubSpot",
      "Salesforce",
      "Shopify Flow",
      "Google Workspace",
      "Slack",
      "Airtable",
      "Notion",
      "REST APIs and webhooks"
    ],
    "detail": {
      "heading": "AI Workflow Design, Integration and Business Process Automation",
      "intro": "Map repetitive work, connect approved systems and introduce AI assistance where it improves speed or consistency without removing necessary human control.",
      "items": [
        [
          "AI-assisted lead intake and CRM automation",
          "Capture enquiries from website forms and approved channels, classify intent, summarize requests and route qualified leads into HubSpot or Salesforce with clear ownership and follow-up rules."
        ],
        [
          "eCommerce and order operations automation",
          "Connect Shopify or WooCommerce events to internal task queues, customer notifications and reporting. Automate routine status updates and exception routing while keeping refunds, pricing and fulfillment decisions with authorized staff."
        ],
        [
          "Customer support triage and knowledge workflows",
          "Classify incoming support messages, retrieve approved knowledge-base content and draft response suggestions for review in Zendesk, Gorgias or shared inboxes."
        ],
        [
          "Document, spreadsheet and reporting workflows",
          "Extract structured fields from approved documents, validate records against defined rules and prepare summaries using Airtable, Google Sheets or Microsoft 365."
        ],
        [
          "API integrations, monitoring and handover",
          "Connect supported applications through APIs, webhooks or automation platforms; document permissions, error handling, audit trails, fallback steps and maintenance responsibilities."
        ]
      ]
    },
    "cards": [
      [
        "AI workflow automation consulting",
        "Audit repetitive, high-volume processes and prioritize workflows by business impact, complexity and operational risk."
      ],
      [
        "Custom AI assistants and agent workflows",
        "Configure bounded AI-assisted tasks for classification, summarization, drafting and knowledge retrieval, with human approval for sensitive or consequential actions."
      ],
      [
        "Zapier, Make, n8n and Power Automate integrations",
        "Connect business apps using supported connectors, APIs and webhooks, with validation and exception handling."
      ],
      [
        "CRM, sales and lead automation",
        "Connect website forms, HubSpot or Salesforce records, task assignment, reminders and reporting to reduce manual sales administration."
      ],
      [
        "Industry-specific process automation",
        "Design workflows for eCommerce, real estate, SaaS, agencies, logistics, manufacturing and professional services based on documented operating procedures."
      ]
    ],
    "steps": [
      [
        "Map the process and success measure",
        "Review the current workflow, tools, data sources, permissions, exceptions and the operational result you want to improve."
      ],
      [
        "Design and build a controlled workflow",
        "Choose suitable automation tools, configure integrations and define validation, fallback and human-approval points."
      ],
      [
        "Test, document and improve",
        "Run agreed test cases, hand over workflow documentation and review performance against the baseline."
      ]
    ],
    "faqs": [
      [
        "What does an AI automation agency build?",
        "Work can include lead intake, CRM updates, support triage, document processing, eCommerce operations and reporting workflows. Scope depends on your systems, data and approval requirements."
      ],
      [
        "Do you build custom AI agents or use Zapier and Make?",
        "Both approaches can be considered. We select APIs, Zapier, Make, n8n or Power Automate based on workflow complexity, reliability, permissions and maintainability."
      ],
      [
        "Can you automate Shopify and HubSpot workflows?",
        "Yes, where the required events, APIs or supported connectors are available. Platform capabilities and access are confirmed before implementation."
      ],
      [
        "Will AI make decisions without staff review?",
        "Human review remains part of workflows for pricing, refunds, financial approvals, sensitive customer matters and other decisions requiring authorized staff."
      ]
    ]
  },
  {
    "slug": "custom-apparel-webstore-development",
    "name": "Custom Apparel Webstore Development",
    "audience": "screen printers, embroidery shops, apparel decorators, team dealers, schools, sports clubs, uniform suppliers and promotional merchandise businesses",
    "metaDescription": "Custom apparel webstore development for InkSoft, Shopify and WooCommerce team stores, spirit wear, uniforms and branded merchandise in",
    "keywords": [
      "custom apparel webstore development",
      "InkSoft webstore development",
      "team store website development",
      "apparel eCommerce website design",
      "hire apparel webstore developer",
      "custom team store development quote",
      "online store for screen printing business",
      "spirit wear fundraising webstore"
    ],
    "platforms": [
      "InkSoft",
      "Shopify",
      "WooCommerce",
      "Printavo",
      "OrderMyGear",
      "Chipply",
      "DecoNetwork",
      "Printful",
      "Printify",
      "Custom storefronts",
      "Supported payment and shipping integrations"
    ],
    "detail": {
      "heading": "Apparel Storefront Design, Catalog Configuration and Group Ordering",
      "intro": "Build a storefront around apparel products, decoration methods, customer groups and the operational steps behind each order.",
      "items": [
        [
          "InkSoft storefront setup and design",
          "Plan InkSoft store pages, navigation, product categories, product presentation and supplied artwork for decorators, team dealers, schools and branded merchandise programs."
        ],
        [
          "Shopify and WooCommerce apparel stores",
          "Develop apparel storefronts with product collections, size and colour variants, product detail pages, custom theme sections and supported apps or integrations."
        ],
        [
          "Team, school and fundraising stores",
          "Organize team shops, spirit-wear collections, club merchandise, school fundraising campaigns and employee stores with clear product choices and campaign information."
        ],
        [
          "Decoration and product catalog workflows",
          "Structure screen printing, embroidery, DTF, DTG, sublimation and promotional product catalogs with approved artwork, garment details, decoration placement and variant information."
        ],
        [
          "Store updates and launch checks",
          "Review mobile shopping journeys, product imagery, size/color options, content, navigation and agreed order flows before launch or campaign opening."
        ]
      ]
    },
    "cards": [
      [
        "Custom apparel storefront design",
        "Create branded storefront layouts for apparel decorators, schools, clubs, teams and promotional product companies."
      ],
      [
        "InkSoft store setup and configuration",
        "Configure agreed store structure, categories, product content, supplied artwork and catalog details within InkSoft's available features."
      ],
      [
        "Shopify and WooCommerce apparel development",
        "Build apparel product pages, collections, variant selectors and custom theme sections for the selected commerce platform."
      ],
      [
        "Team shops and fundraising campaigns",
        "Organize team apparel, school spirit wear, club merchandise, fundraising products and employee uniform programs."
      ],
      [
        "Catalog uploads and ongoing updates",
        "Maintain product descriptions, images, SKUs, sizes, colours, client-approved pricing and campaign content."
      ]
    ],
    "steps": [
      [
        "Define the apparel business model",
        "Confirm whether the store serves retail buyers, teams, schools, decorators, corporate clients or fundraising campaigns."
      ],
      [
        "Design the catalog and storefront",
        "Select the platform, map product categories and variants, prepare supplied artwork and build the agreed customer journey."
      ],
      [
        "Review products and prepare launch",
        "Check product information, mobile layouts, store content and agreed ordering steps before handover."
      ]
    ],
    "faqs": [
      [
        "Can you build an InkSoft webstore for a screen printing business?",
        "Yes. We can scope InkSoft storefront setup, design, catalog organization and product uploads based on your account access, artwork and store requirements."
      ],
      [
        "Do you develop Shopify apparel stores too?",
        "Yes. Shopify and WooCommerce apparel storefronts can include collections, product detail pages, size and colour variants, theme customization and supported apps."
      ],
      [
        "Can you create team stores for schools and sports clubs?",
        "Yes. Store structures can be planned for school spirit wear, team uniforms, club merchandise, booster fundraising and employee apparel programs."
      ],
      [
        "Do you provide physical printing or fulfillment?",
        "FJX Studio provides webstore and digital operations services. Physical production, decoration, inventory, shipping and fulfillment remain with the client's selected suppliers and team."
      ]
    ]
  },
  {
    "slug": "local-seo-subscription-service",
    "name": "Local SEO Subscription Service",
    "audience": "local service businesses, clinics, home-service contractors, professional practices, retailers, restaurants, multi-location brands and franchise operators",
    "metaDescription": "Local SEO subscription service for Google Business Profile management, local landing pages, citations and monthly SEO support in",
    "keywords": [
      "local SEO services",
      "monthly local SEO subscription",
      "Google Business Profile management",
      "local SEO agency",
      "hire local SEO company",
      "local SEO monthly packages and pricing",
      "Google Maps optimization",
      "multi-location local SEO"
    ],
    "platforms": [
      "Google Business Profile",
      "Google Search Console",
      "Google Analytics 4",
      "Google Tag Manager",
      "BrightLocal",
      "Whitespark",
      "Semrush",
      "Ahrefs",
      "Local Falcon",
      "WordPress",
      "Shopify"
    ],
    "detail": {
      "heading": "Monthly Local Search Optimization and Business Profile Management",
      "intro": "A recurring local SEO program should make business information clearer, service pages more relevant and reporting easier to act on.",
      "items": [
        [
          "Google Business Profile maintenance",
          "Review eligible business categories, services, hours, contact details, photos, updates and profile completeness with client approval and account access."
        ],
        [
          "Local keyword and competitor research",
          "Map service-plus-location search themes, identify relevant local competitors and prioritize pages around the locations and services the business genuinely serves."
        ],
        [
          "Location and service-page optimization",
          "Improve title tags, headings, service descriptions, internal links, local context and conversion paths on existing pages or agreed new landing pages."
        ],
        [
          "Citation and business information checks",
          "Review key directory listings for business name, address, phone and website consistency, document discrepancies and coordinate approved corrections."
        ],
        [
          "Reviews, reporting and monthly priorities",
          "Provide review-response drafts, monitor agreed search metrics and summarize completed tasks, changes and next-month priorities. We never buy or fabricate reviews."
        ]
      ]
    },
    "cards": [
      [
        "Google Business Profile support",
        "Maintain eligible profiles, business details, services, photos and approved updates with clear client review."
      ],
      [
        "Local keyword mapping",
        "Research service, city and neighborhood search intent and map relevant phrases to the right landing pages."
      ],
      [
        "Local landing page optimization",
        "Improve location and service pages with distinct, useful content instead of duplicating the same page across cities."
      ],
      [
        "Citation consistency checks",
        "Review business listings and identify inconsistent details that may confuse customers or search engines."
      ],
      [
        "Monthly reporting and action plan",
        "Track agreed Search Console, analytics and local ranking indicators, then report completed work and next priorities."
      ]
    ],
    "steps": [
      [
        "Set the local SEO baseline",
        "Confirm eligible business locations, service areas, core services, current profiles, website access and target outcomes."
      ],
      [
        "Work through the monthly plan",
        "Complete agreed profile, content, technical and citation tasks, documenting changes and items that need client approval."
      ],
      [
        "Review performance and prioritize",
        "Share a monthly summary of work, search trends and practical next steps. Rankings and leads are not guaranteed."
      ]
    ],
    "faqs": [
      [
        "What is included in a local SEO subscription?",
        "A recurring scope can include Google Business Profile maintenance, local keyword research, service-page improvements, citation checks, review-response drafts and monthly reporting."
      ],
      [
        "Can you guarantee a Google Maps top-three position?",
        "No. Local rankings vary by searcher location, competition, relevance and other factors. We do not guarantee map-pack positions, traffic or lead volume."
      ],
      [
        "Do you create Google reviews for clients?",
        "No. We can help organize a review-request process and draft responses, but reviews must come from genuine customers and cannot be bought or fabricated."
      ],
      [
        "Can you manage SEO for multiple locations?",
        "Yes, where each location is genuine and eligible. Each location page needs useful, distinct information rather than copied city-name substitutions."
      ]
    ]
  },
  {
    "slug": "virtual-assistant-subscription-agency",
    "name": "Virtual Assistant Subscription Agency",
    "audience": "eCommerce brands, apparel decorators, print shops, real estate teams, consultants, agencies, SaaS companies and growing small businesses",
    "metaDescription": "Virtual assistant subscription agency for recurring eCommerce, InkSoft, customer support and business administration in",
    "keywords": [
      "virtual assistant subscription agency",
      "monthly virtual assistant services",
      "eCommerce virtual assistant subscription",
      "hire virtual assistant monthly",
      "virtual assistant agency packages",
      "dedicated eCommerce VA retainer",
      "remote administrative assistant subscription",
      "outsourced back office support"
    ],
    "platforms": [
      "Shopify",
      "InkSoft",
      "WooCommerce",
      "Amazon Seller Central",
      "eBay Seller Hub",
      "Walmart Marketplace",
      "Printavo",
      "OrderMyGear",
      "Chipply",
      "Gorgias",
      "Zendesk",
      "HubSpot",
      "Google Workspace",
      "Microsoft 365",
      "Slack",
      "Asana",
      "ClickUp"
    ],
    "detail": {
      "heading": "Monthly Virtual Assistant Coverage for eCommerce and Business Operations",
      "intro": "A useful VA subscription defines recurring responsibilities, task limits, response windows, escalation rules and a clear record of completed work.",
      "items": [
        [
          "eCommerce store administration",
          "Maintain approved Shopify, WooCommerce and marketplace product records, collections, images, variants, order information and catalog updates."
        ],
        [
          "InkSoft and apparel business operations",
          "Assist screen printers, embroidery shops and team dealers with InkSoft product uploads, store content, artwork coordination, team-store updates and administrative order checks."
        ],
        [
          "Customer inbox and CRM administration",
          "Organize support queues, tag and route enquiries, update HubSpot records and prepare response drafts in Gorgias, Zendesk or approved shared inboxes."
        ],
        [
          "Research, data entry and back-office tasks",
          "Maintain spreadsheets, prepare research summaries, update records, organize documents and complete repeatable administrative tasks from documented instructions."
        ],
        [
          "Website content and project coordination",
          "Update approved website content, track tasks in Asana or ClickUp, maintain checklists and coordinate handoffs with your internal team."
        ]
      ]
    },
    "cards": [
      [
        "Monthly task planning",
        "Define recurring tasks, priorities, expected volumes, response windows and the person who approves exceptions."
      ],
      [
        "Store and marketplace support",
        "Handle agreed catalog, listing, product image, order-information and routine store-administration tasks."
      ],
      [
        "Customer and CRM administration",
        "Organize inboxes, update CRM records, route enquiries and prepare approved customer-response drafts."
      ],
      [
        "Industry-specific operational support",
        "Support print shops, apparel decorators, team dealers, real estate teams, agencies, SaaS and professional service businesses with documented workflows."
      ],
      [
        "Reporting and continuity",
        "Provide task logs, open-item lists and regular check-ins so recurring work remains visible and transferable."
      ]
    ],
    "steps": [
      [
        "Onboard and document tasks",
        "Review platforms, task volume, instructions, security permissions, escalation contacts and approval responsibilities."
      ],
      [
        "Assign recurring support",
        "Set up the monthly task queue, communication channels, priorities and reporting cadence."
      ],
      [
        "Review workload and adjust scope",
        "Track completed work and outstanding tasks, then agree any changes to coverage or monthly capacity."
      ]
    ],
    "faqs": [
      [
        "What does a virtual assistant subscription include?",
        "A subscription covers a defined set of recurring administrative tasks, hours or capacity, response windows and reporting. The exact package is agreed before work starts."
      ],
      [
        "Can your virtual assistants support InkSoft and Shopify?",
        "Yes. Support can include approved product uploads, catalog updates, store content, order administration and routine platform tasks, subject to access and platform permissions."
      ],
      [
        "Can I hire a dedicated virtual assistant monthly?",
        "A recurring arrangement can be scoped for consistent task coverage. Whether it is dedicated or shared depends on the agreed workload and service plan."
      ],
      [
        "Do you provide customer support in French?",
        "French-language workflows can be discussed for Canadian clients. The client must provide approved translations, terminology and escalation guidance where specialist language is required."
      ]
    ]
  },
  {
    "slug": "ecommerce-landing-page-agency",
    "name": "E-commerce Landing Page Agency",
    "audience": "Shopify brands, DTC retailers, subscription businesses, apparel stores, beauty and wellness brands, electronics sellers, home goods companies and B2B eCommerce teams",
    "metaDescription": "E-commerce landing page agency for Shopify and WooCommerce landing page design, development, redesign and conversion improvements in",
    "keywords": [
      "ecommerce landing page agency",
      "Shopify landing page design agency",
      "eCommerce landing page development",
      "hire ecommerce landing page agency",
      "Shopify landing page design quote",
      "conversion focused product landing page",
      "WooCommerce sales landing page",
      "landing page redesign and CRO"
    ],
    "platforms": [
      "Shopify",
      "Shopify Liquid",
      "WooCommerce",
      "WordPress",
      "Webflow",
      "Unbounce",
      "Instapage",
      "Leadpages",
      "Klaviyo",
      "Mailchimp",
      "Google Analytics 4",
      "Google Tag Manager",
      "Meta Pixel",
      "Google Ads"
    ],
    "detail": {
      "heading": "Campaign Landing Page Design, Storefront Development and Conversion Improvements",
      "intro": "Build campaign pages that align the offer, product information, creative assets, analytics and store checkout path.",
      "items": [
        [
          "Shopify landing page design and development",
          "Create campaign and product landing pages using Shopify themes, sections and Liquid where appropriate, with clear product information, responsive layouts and supported app integrations."
        ],
        [
          "WooCommerce and WordPress sales pages",
          "Build WooCommerce product-focused landing pages and WordPress campaign pages with structured content, product links, forms and supported plugins."
        ],
        [
          "Webflow and dedicated landing page platforms",
          "Design and develop pages in Webflow, Unbounce, Instapage or Leadpages when the campaign requires a separate landing page environment."
        ],
        [
          "Campaign content and merchandising",
          "Organize headlines, product benefits, images, comparison content, FAQs, client-supplied proof, offers and calls to action for launches and promotions."
        ],
        [
          "Analytics, testing and ongoing updates",
          "Implement agreed GA4, GTM and advertising-pixel events where access is supplied; update page content and test approved variations without promising conversion outcomes."
        ]
      ]
    },
    "cards": [
      [
        "Campaign strategy and page structure",
        "Map the campaign audience, offer, product, traffic source and desired action before designing the page."
      ],
      [
        "Landing page design",
        "Create branded, mobile-first layouts with clear hierarchy, product imagery, benefit sections, FAQs and calls to action."
      ],
      [
        "Platform-specific development",
        "Build within Shopify, WooCommerce, WordPress, Webflow or a dedicated landing page platform based on your current stack."
      ],
      [
        "Landing page redesign and updates",
        "Improve existing campaign pages, update product details, refresh creative and maintain seasonal or promotional content."
      ],
      [
        "Analytics and conversion review",
        "Check agreed tracking events, forms, links and shopping paths; use available data to prioritize future tests."
      ]
    ],
    "steps": [
      [
        "Review offer and traffic source",
        "Confirm the product, audience, campaign objective, advertising source, platform, assets and required tracking."
      ],
      [
        "Design and implement the page",
        "Build the approved structure and content in the selected platform, with responsive behavior and clear calls to action."
      ],
      [
        "Test, launch and iterate",
        "Review links, forms, analytics events and mobile layouts, then plan updates based on campaign data."
      ]
    ],
    "faqs": [
      [
        "What does an eCommerce landing page agency do?",
        "An eCommerce landing page agency plans, designs and develops campaign pages for product launches, paid advertising, promotions and collection campaigns, then helps maintain and improve them."
      ],
      [
        "Can you build landing pages directly in Shopify?",
        "Yes. We can work with Shopify themes, sections and Liquid-based customization within the selected theme and project scope."
      ],
      [
        "Do you also update existing landing pages?",
        "Yes. Work can include new page builds, redesigns, product and offer updates, seasonal refreshes and ongoing maintenance."
      ],
      [
        "Can you guarantee a higher conversion rate?",
        "No. Conversion results depend on the offer, traffic quality, price, product, audience and checkout experience. We focus on implementation quality and measurable testing rather than guaranteed outcomes."
      ]
    ]
  }
,
];

function buildPage(service, country) {
  const slug = service.slug + "-" + country.code;
  const url = baseUrl + "/" + slug + "/";
  const other = countries.find(c => c.code !== country.code);
  const otherUrl = baseUrl + "/" + service.slug + "-" + other.code + "/";
  const title = service.name + " in " + country.name;
  const pageTitle = title + " | FJX Studio";
  const marketCopy = ({"ai-automation-agency":{"usa":"For US companies, common starting points include lead capture, HubSpot or Salesforce updates, Shopify order workflows and support triage across distributed teams. FJX Studio maps each process before selecting an automation platform and keeps staff approval in place for consequential actions.","canada":"For Canadian companies, workflows can be scoped for teams operating across provinces, including English/French content routing where supplied and approved. Data access, retention and privacy expectations are documented with the client; regulatory advice is outside the service scope."},"custom-apparel-webstore-development":{"usa":"US apparel projects often center on InkSoft team stores, school spirit-wear fundraising, screen-printing catalogs, embroidery shops, employee uniform programs and promotional merchandise storefronts. Store structure is planned around decoration methods, group ordering and campaign deadlines.","canada":"Canadian apparel projects can include InkSoft team stores, school and club merchandise, uniform programs and promotional products for customers across provinces. English/French storefront content, regional shipping details and product variants are planned where required and supplied by the client."},"local-seo-subscription-service":{"usa":"US local SEO work is planned around genuine business locations and service areas, using city/state and ZIP-code search language, eligible Google Business Profiles and location-specific service information. We do not create fake addresses or promise map-pack positions.","canada":"Canadian local SEO work can reflect city, province and postal-code terminology, genuine service areas and English/French customer journeys where a business serves those audiences. Each location page must describe a real service area or eligible business location."},"virtual-assistant-subscription-agency":{"usa":"US subscriptions can be organized around recurring Shopify, InkSoft, marketplace, customer inbox and back-office task queues, with response windows agreed to fit the client's operating hours. Task ownership, approvals and escalation paths are documented at onboarding.","canada":"Canadian subscriptions can cover recurring store operations, customer administration and back-office tasks across provinces. Response windows and provincial holiday coverage are agreed in advance; French-language tasks require client-approved terminology and translations."},"ecommerce-landing-page-agency":{"usa":"US campaign pages can be scoped for Shopify product launches, paid-search landing pages, Meta advertising campaigns, seasonal promotions, bundles and direct-to-consumer offers. Page content is aligned with the traffic source, product availability and checkout journey.","canada":"Canadian campaign pages can account for CAD price presentation, province-aware shipping information, seasonal offers and English/French page variants where required and supplied. The build is tailored to the Canadian store's theme, checkout and campaign requirements."}}[service.slug] || {})[country.code] || ("FJX Studio provides remote " + service.name.toLowerCase() + " support for " + service.audience + " serving customers across " + country.name + ". Work is scoped around your platform, supplied information, approvals and business requirements.");
  const description = (service.metaDescription || (service.name + " services for businesses in " + country.name)) + " Serving businesses in " + country.name + ".";
  const lead = marketCopy;
  const locationCopy = country.locationNote + " " + country.locations + ". These are example search areas, not FJX Studio office addresses; support is delivered remotely.";
  const cards = (service.cards || []).map(([h,p]) => '<article class="item"><h3>' + esc(h) + '</h3><p class="muted">' + esc(p) + '</p></article>').join("");
  const detailItems = (service.detail?.items || []).map(([h,p]) => '<article class="item"><h3>' + esc(h) + '</h3><p class="muted">' + esc(p) + '</p></article>').join("");
  const detailSection = service.detail ? '<section class="section band"><div class="wrap"><h2>' + esc(service.detail.heading || service.name) + '</h2><p class="lead">' + esc(service.detail.intro || "") + '</p><div class="grid">' + detailItems + '</div></div></section>' : "";
  const steps = (service.steps || []).map(([h,p],i) => '<div class="item"><h3>' + (i+1) + '. ' + esc(h) + '</h3><p class="muted">' + esc(p) + '</p></div>').join("");
  const faqs = (service.faqs || []).map(([q,a]) => '<div class="item"><h3>' + esc(q) + '</h3><p class="muted">' + esc(a) + '</p></div>').join("");
  const image = reference.match(/<figure class="hero-image">[\s\S]*?<\/figure>/i)?.[0] || "";
  const media = image ? '<div class="hero-media-grid">' + image + '</div>' : "";
  const main = [
    '<main>',
    '<section class="hero"><div class="wrap"><div class="eyebrow">' + esc(service.name + " · " + country.label) + '</div><h1>' + esc(title) + '</h1><p class="lead">' + esc(lead) + '</p><a class="cta" href="#contact">Discuss Your Requirements</a>' + media + '</div></section>',
    '<section class="section"><div class="wrap"><h2>' + esc(service.name) + '</h2><p class="lead">' + esc(description) + '</p><div class="grid">' + cards + '</div></div></section>',
    detailSection,
    '<section class="section band"><div class="wrap"><h2>How FJX Studio supports your workflow</h2><div class="grid">' + steps + '</div></div></section>',
    '<section class="section"><div class="wrap"><h2>Platforms and marketplaces supported</h2><p class="lead">FJX Studio can assist with the platforms most relevant to this service, subject to your account access, platform rules and project scope.</p><div class="links">' + (service.platforms || []).map(p => '<span class="service-card">' + esc(p) + '</span>').join('') + '</div><p class="muted">Custom software, web applications, dashboards, marketplace integrations, product feeds and API connections can be scoped to the project. Marketplace category approvals, seller account eligibility, API/import limits and third-party app subscriptions remain subject to each provider’s requirements.</p></div></section>',
    '<section class="section"><div class="wrap"><h2>Location-based service coverage</h2><p class="lead">' + esc(locationCopy) + '</p><p class="muted">City and postal-code references help describe the market areas this remote service can support. They do not imply a local office, physical presence or guaranteed in-person availability.</p></div></section>',
    '<section class="section band"><div class="wrap"><h2>Search intent and service terms</h2><p class="lead">This page addresses core service searches, specific project requirements and commercial searches from buyers comparing providers.</p><div class="links">' + (service.keywords || []).map(k => '<span class="service-card">' + esc(k + " " + country.label) + '</span>').join("") + '</div></div></section>',
    '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' + faqs + '</div><p class="muted">FJX Studio is an independent service provider. Project scope, platform access, supplied assets and approval responsibilities are agreed before work begins.</p><a class="cta" href="#contact">Request a Consultation</a></div></section>',
    '<section class="section band"><div class="wrap"><h2>Explore related services</h2><div class="links"><a href="' + otherUrl + '">' + esc(service.name + " — " + other.label) + '</a><a href="/services/">All FJX Studio services</a><a href="/inksoft-store-management/">InkSoft Store Management</a></div></div></section>',
    '</main>'
  ].join("\n");
  const faqSchema = (service.faqs || []).map(([q,a]) => ({ "@type":"Question", name:q, acceptedAnswer:{ "@type":"Answer", text:a } }));
  const schema = { "@context":"https://schema.org", "@graph":[
    { "@type":"Service", name:title, serviceType:service.name, description, url, provider:{ "@type":"ProfessionalService", name:"FJX Studio", url:baseUrl+"/" }, areaServed:{ "@type":"Country", name:country.name } },
    { "@type":"FAQPage", mainEntity:faqSchema }
  ]};
  let html = reference;
  const replace = (re,value) => { html = html.replace(re,value); };
  replace(/<title>[\s\S]*?<\/title>/, "<title>"+esc(pageTitle)+"</title>");
  replace(/<meta name="description"[^>]*>/, '<meta name="description" content="'+esc(description.slice(0,158))+'">');
  html = html.replace("</head>", '<meta name="keywords" content="'+esc((service.keywords || []).concat([service.name + " " + country.label, "hire " + service.name.toLowerCase() + " " + country.label, service.name.toLowerCase() + " pricing " + country.label]).join(", "))+'">\\n</head>');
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
