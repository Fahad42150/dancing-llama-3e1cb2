import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("public");
const TEMPLATE = path.join(ROOT, "ecommerce-store-management", "index.html");
const SERVICES = path.join(ROOT, "services", "index.html");
const SITEMAP = path.join(ROOT, "sitemap.xml");
const ORIGIN = "https://www.fjxstudio.com";
const COUNTRY = {
  name: "Germany",
  slug: "germany",
  language: "German",
  market: "German online retailers, e-commerce brands, marketplace sellers and small and mid-sized businesses",
  localContext: "German-language product information, EUR price fields, VAT-related source records supplied by the client, German customer correspondence and marketplace-specific listing requirements.",
  trustNote: "FJX Studio provides remote operational and administrative support to businesses serving Germany. We do not imply a German office, local staff or existing German client portfolio."
};

const services = [
  {
    slug: "ecommerce-management",
    name: "E-commerce Management",
    title: "E-commerce Management Services in Germany | FJX Studio",
    description: "Remote e-commerce management support in Germany for Shopify, Shopware, WooCommerce and marketplace operations, including catalog, order and storefront administration.",
    h1: "E-commerce Management Services for Businesses in Germany",
    intro: "FJX Studio provides remote e-commerce operations support for German online retailers that need help keeping storefronts, product records and routine marketplace tasks organized. We work within your existing tools, documented procedures and approval rules rather than asking you to adopt a new system.",
    primary: "E-Commerce Management Services Germany",
    secondary: ["E-Commerce Betreuung", "E-Commerce Dienstleister", "Online-Shop Verwaltung", "E-Commerce Operations Support", "Shopverwaltung auslagern"],
    platforms: ["Shopware", "Shopify", "WooCommerce", "Magento / Adobe Commerce", "Amazon Seller Central", "eBay.de", "OTTO Market", "Kaufland.de"],
    local: "For German stores, the workflow can account for German-language product fields, EUR price updates, VAT-related data supplied by the client, shipping-status communication and marketplace-specific listing templates. OTTO Market and Kaufland.de are included only when the client already has an eligible seller account and the task is supported by the platform.",
    cards: [
      ["Storefront administration", "Maintain approved page content, collections, product visibility, navigation details and routine store updates across the agreed German-market storefront."],
      ["Catalog and listing operations", "Update supplied German product titles, descriptions, attributes, images, SKUs and variants in the store or marketplace fields available to your team."],
      ["Order and customer workflow support", "Organize order information, status checks, customer inquiry queues and exception lists for review by your authorized staff."],
      ["Operational checks and reporting", "Use checklists to review agreed records, flag missing information and provide concise progress reports for recurring tasks."]
    ],
    steps: [
      ["Review your German sales channels", "Confirm whether your workflow uses Shopware, Shopify, WooCommerce, Amazon.de, eBay.de, OTTO Market or Kaufland.de, and identify the records FJX Studio may access."],
      ["Agree fields, approvals and handoffs", "Document the source of truth for product data, EUR prices, stock values, order statuses and customer communications before updates begin."],
      ["Run the agreed operations checklist", "Complete authorized updates, check the affected records and escalate pricing, tax, fulfillment or customer decisions that require your approval."]
    ],
    faqs: [
      ["Can FJX Studio manage a German online shop remotely?", "Yes. FJX Studio can provide remote administrative support for a business operating an online shop in Germany. Access, working hours, task volume and approval responsibilities are agreed before work begins."],
      ["Which German e-commerce platforms can you support?", "Projects may involve Shopware, Shopify, WooCommerce, Magento / Adobe Commerce and seller platforms such as Amazon.de, eBay.de, OTTO Market or Kaufland.de. The exact scope depends on your account and available platform features."],
      ["Can you make pricing, VAT or fulfillment decisions?", "We can enter client-approved values and organize records. Your business or qualified adviser remains responsible for pricing, tax treatment, legal compliance, payment decisions and fulfillment commitments."]
    ]
  },
  {
    slug: "product-catalog-management",
    name: "Product Catalog Management",
    title: "Product Catalog Management Germany | FJX Studio",
    description: "Product catalog management for German online shops: German product data, SKU and variant updates, listing uploads and catalog quality checks across Shopware, Shopify and marketplaces.",
    h1: "Product Catalog Management Services in Germany",
    intro: "Keep your German online-shop catalog complete, consistent and easier to maintain. FJX Studio supports product data entry, listing creation, SKU and variant updates, image organization and bulk catalog maintenance using the source files and product rules your team approves.",
    primary: "Product Catalog Management Germany",
    secondary: ["Produktdatenpflege", "Artikelpflege Onlineshop", "Produktdatenmanagement", "Produktkatalog pflegen", "Produktdaten eingeben lassen"],
    platforms: ["Shopware", "Shopify", "WooCommerce", "Magento / Adobe Commerce", "Amazon Seller Central", "OTTO Market", "Kaufland.de", "Akeneo or other client PIM tools"],
    local: "Catalog work for Germany can include German-language titles and descriptions, product attributes, size and color variants, manufacturer identifiers, EUR price fields and category mapping for the sales channels you use. We work from manufacturer or client-approved data and flag missing specifications rather than inventing product claims.",
    cards: [
      ["German product data entry", "Enter and format product names, descriptions, bullet points, attributes and category details from approved German or translated source material."],
      ["SKU, EAN and variant maintenance", "Update client-supplied SKUs, EAN/GTIN identifiers, sizes, colors, parent-child relationships and variant attributes in the correct catalog records."],
      ["Product images and media", "Upload, rename and organize supplied product images, gallery assets and supporting documents according to your naming and image rules."],
      ["Bulk uploads and catalog cleanup", "Prepare spreadsheet imports, identify missing fields, duplicate records and inconsistent attributes, and return exceptions for approval."]
    ],
    steps: [
      ["Map your catalog structure", "Review the Shopware, Shopify, WooCommerce, marketplace or PIM fields, source spreadsheets, category rules and required German-language attributes."],
      ["Prepare and enter approved product data", "Organize titles, descriptions, images, identifiers, variants and EUR price values using the supplied source of truth."],
      ["Quality-check affected listings", "Check required fields, variant relationships, images and category assignments, then share a list of completed records and unresolved exceptions."]
    ],
    faqs: [
      ["Can you maintain a large German product catalog?", "Yes. Large catalogs can be handled in agreed batches. Feasibility and turnaround depend on product count, variant complexity, source-file quality and platform import limits."],
      ["Can you write German product descriptions?", "We can format or prepare product copy from manufacturer information and client-approved claims. Native-language review should be completed by your German-speaking reviewer when wording, regulated claims or technical specifications require it."],
      ["Can you update EANs and product variants?", "Yes, when the client supplies or approves the identifiers and variant mapping. We flag missing or conflicting EAN, SKU, size and color data rather than guessing."]
    ]
  },
  {
    slug: "order-management",
    name: "Order Management",
    title: "E-commerce Order Management Germany | FJX Studio",
    description: "Remote e-commerce order management support in Germany for order checks, status updates, exception tracking and marketplace administration across Shopware, Shopify and seller channels.",
    h1: "E-commerce Order Management Services in Germany",
    intro: "FJX Studio helps German online retailers organize the administrative work around incoming orders. Support can include order-data checks, status monitoring, exception lists, customer follow-ups and handoffs to your warehouse or fulfillment partner, while your team retains control of payments, refunds and dispatch decisions.",
    primary: "E-commerce Order Management Germany",
    secondary: ["Auftragsbearbeitung", "Bestellmanagement", "Bestellabwicklung Online-Shop", "Auftragsverwaltung", "Bestellstatus Verwaltung"],
    platforms: ["Shopware", "Shopify", "WooCommerce", "Billbee", "JTL-Wawi", "plentymarkets", "Amazon Seller Central", "eBay.de"],
    local: "German-market workflows may involve order references, customer correspondence in German, EUR order totals, shipping-carrier status information and handoffs to fulfillment teams. Billbee, JTL-Wawi and plentymarkets are relevant options where they are already part of your business workflow.",
    cards: [
      ["Order data review", "Check agreed order fields, customer details, item quantities, shipping information and missing data against the source order."],
      ["Status monitoring and updates", "Maintain approved order statuses and tracking references in the store or operations tool, following your documented rules."],
      ["Exception and return coordination", "Organize delayed-order, address, stock, return and customer-query exceptions and route decisions to the responsible team member."],
      ["Fulfillment handoff records", "Prepare order lists, dispatch notes and handoff summaries for your warehouse, 3PL or shipping partner without making dispatch commitments."]
    ],
    steps: [
      ["Document the order lifecycle", "Map order sources, payment-confirmation signals, picking and packing handoffs, shipping status fields and escalation contacts."],
      ["Process permitted administrative tasks", "Review records, update approved statuses and organize customer or warehouse follow-ups using the access level you authorize."],
      ["Reconcile open exceptions", "Share outstanding orders, missing details, delayed shipments and decisions that need your team's review."]
    ],
    faqs: [
      ["Can you process orders from German marketplaces?", "We can assist with supported administrative order tasks in accounts such as Amazon Seller Central and eBay.de, subject to permissions and marketplace rules."],
      ["Do you handle customer payments or refunds?", "No. FJX Studio can organize order information and prepare exception notes, but payment handling, refund approval and financial decisions remain with your authorized business team."],
      ["Can you work with Billbee or JTL-Wawi?", "We can assess administrative workflows in Billbee and JTL-Wawi when your business already uses them and provides the required access and instructions."]
    ]
  },
  {
    slug: "online-store-management",
    name: "Online Store Management",
    title: "Online Store Management Services Germany | FJX Studio",
    description: "Online store management in Germany for storefront content, product updates, promotions and routine administration on Shopware, Shopify and WooCommerce.",
    h1: "Online Store Management Services in Germany",
    intro: "FJX Studio provides ongoing online-shop administration for businesses serving customers in Germany. We help maintain store content, product presentation, category pages and approved updates so your internal team can focus on merchandising, sales and customer relationships.",
    primary: "Online Store Management Services Germany",
    secondary: ["Onlineshop Betreuung", "Onlineshop Verwaltung", "Shopmanagement", "Shop Pflege Service", "Online-Shop pflegen lassen"],
    platforms: ["Shopware", "Shopify", "WooCommerce", "Magento / Adobe Commerce", "Wix eCommerce", "plentymarkets"],
    local: "For German storefronts, page maintenance can include German-language content supplied or approved by your team, EUR promotional prices, seasonal campaign details, shipping information and product availability messaging. Changes that affect legal notices, tax settings or consumer terms require your review and approval.",
    cards: [
      ["Store content maintenance", "Update approved homepage sections, banners, category descriptions, navigation labels and customer-facing information."],
      ["Product and collection updates", "Maintain product details, images, variants, categories and availability messages using the current catalog source."],
      ["Promotion and campaign administration", "Schedule or enter approved campaign content, promotional codes and merchandising changes within your platform permissions."],
      ["Routine store checks", "Review agreed pages and workflows, identify broken or inconsistent content and send a clear issue list to your team."]
    ],
    steps: [
      ["Review your existing shop", "Confirm the platform, theme, key pages, recurring update requests, language workflow and approval contacts."],
      ["Create a store maintenance checklist", "Agree how product changes, promotions, shipping messages and content revisions are submitted and approved."],
      ["Maintain and report", "Complete scheduled updates, review affected pages and provide a summary of completed work and items awaiting approval."]
    ],
    faqs: [
      ["Can you manage an existing Shopware store?", "Yes. We can assess recurring content and catalog administration in an existing Shopware store, based on your account permissions and agreed scope."],
      ["Do you redesign or rebuild the whole store?", "This page focuses on ongoing administration and maintenance. A redesign, migration or custom development project would need a separate scope."],
      ["Can you update German-language store content?", "We can publish and format text that you supply or approve. Native German proofreading and legal review should be provided by your designated reviewer."]
    ]
  },
  {
    slug: "ecommerce-virtual-assistant",
    name: "E-commerce Virtual Assistant",
    title: "E-commerce Virtual Assistant Germany | FJX Studio",
    description: "Hire remote e-commerce virtual assistant support for German online retailers. Product uploads, order administration, catalog updates and marketplace task coordination.",
    h1: "E-commerce Virtual Assistant Services for Germany",
    intro: "German online retailers can use FJX Studio for remote e-commerce virtual assistant support across recurring back-office tasks. We help organize product uploads, store administration, order information, customer-message queues and marketplace updates under your instructions.",
    primary: "E-commerce Virtual Assistant Germany",
    secondary: ["Virtuelle Assistenz E-Commerce", "E-Commerce Assistenz", "Online-Shop Assistenz", "Virtuelle Mitarbeiter E-Commerce", "E-Commerce Backoffice Unterstützung"],
    platforms: ["Shopify", "Shopware", "WooCommerce", "Amazon Seller Central", "eBay.de", "OTTO Market", "Google Workspace", "Microsoft 365"],
    local: "Support can be aligned to German business hours by prior agreement and may include German customer-message sorting where you provide approved response templates or a German-speaking reviewer. We do not claim native German-language service unless that capability is separately confirmed.",
    cards: [
      ["Product and catalog assistance", "Upload supplied product details, images, SKUs, attributes and variants to the store or marketplace accounts in scope."],
      ["Order and customer administration", "Organize order records, track status questions, sort incoming customer messages and route cases requiring your decision."],
      ["Marketplace and store tasks", "Complete repeatable listing checks, content updates and data-entry tasks in the platforms you authorize."],
      ["Task tracking and reporting", "Maintain a shared task list, record blockers and send regular progress summaries so work remains visible."]
    ],
    steps: [
      ["List the recurring tasks", "Identify the platforms, weekly workload, task priorities, time-zone expectations and escalation rules."],
      ["Set up secure working access", "Use individual permissions and approved collaboration tools; do not share owner passwords or unnecessary customer data."],
      ["Start with a controlled task batch", "Complete a small agreed batch, review accuracy and adjust the checklist before increasing recurring volume."]
    ],
    faqs: [
      ["Can I hire a remote e-commerce virtual assistant in Germany?", "FJX Studio offers remote support to businesses operating in Germany. The service is delivered remotely, with responsibilities and communication windows agreed before engagement."],
      ["Can your assistant work with Shopware and Amazon.de?", "We can assess administrative tasks in Shopware and Amazon Seller Central, along with other supported platforms, based on account access and the requested workflow."],
      ["Can you respond to German customer emails?", "We can sort, tag and prepare responses using client-approved templates. Customer-facing German replies should be reviewed by a qualified German-speaking team member unless native-language coverage is expressly agreed."]
    ]
  },
  {
    slug: "freelance-ecommerce-services",
    name: "Freelance E-commerce Services",
    title: "Freelance E-commerce Support for Germany | FJX Studio",
    description: "Freelance e-commerce operations support for German online shops: catalog maintenance, product uploads, marketplace administration and store task assistance.",
    h1: "Freelance E-commerce Support for German Businesses",
    intro: "If your German online shop needs flexible help without adding a permanent role, FJX Studio can scope remote freelance support around defined e-commerce tasks. Start with a one-time catalog cleanup or arrange recurring assistance for store and marketplace administration.",
    primary: "Freelance E-commerce Specialist Germany",
    secondary: ["E-Commerce Freelancer", "Freelancer Onlineshop Betreuung", "Shopify Freelancer", "Produktdatenpflege Freelancer", "Amazon Seller Central Unterstützung"],
    platforms: ["Shopware", "Shopify", "WooCommerce", "Amazon Seller Central", "eBay.de", "Kaufland.de", "Trello", "Asana"],
    local: "Freelance support can be organized around German-market product data, EUR price files, marketplace listing fields and the tools already used by your business. FJX Studio is a remote service provider, not a German staffing agency or local freelance marketplace.",
    cards: [
      ["Project-based catalog work", "Scope product uploads, SKU cleanup, variant mapping, listing edits and image organization as a defined project."],
      ["Store administration overflow", "Take on agreed recurring store tasks during seasonal peaks, product launches or internal team capacity gaps."],
      ["Marketplace listing assistance", "Prepare and update supported listing fields in seller accounts using client-approved product information."],
      ["Flexible ongoing support", "Agree a weekly or monthly task scope with clear deliverables, access permissions and review points."]
    ],
    steps: [
      ["Define the deliverable", "Share the platform, product or order volume, source files, deadlines and examples of the required output."],
      ["Confirm scope and access", "Agree the task list, review process, permissions, communication channel and any work that remains with your internal team."],
      ["Deliver and review", "Complete the agreed batch, provide an update summary and confirm any follow-on tasks separately."]
    ],
    faqs: [
      ["Can I hire FJX Studio for a one-time e-commerce project?", "Yes. Project-based work can cover a defined catalog, listing, data-cleanup or store-administration task, subject to an agreed scope."],
      ["Is FJX Studio a freelancer marketplace in Germany?", "No. FJX Studio provides remote services directly; it is not a marketplace that lists or matches independent German freelancers."],
      ["Can freelance support become ongoing?", "Yes. If the initial task is a fit, recurring support can be arranged with a documented workload, schedule and review process."]
    ]
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    title: "Social Media Management Services Germany | FJX Studio",
    description: "Remote social media management support for German businesses: content scheduling, Instagram and Facebook page administration, LinkedIn updates and community task coordination.",
    h1: "Social Media Management Services for Businesses in Germany",
    intro: "FJX Studio supports German businesses with the operational side of social media: organizing content calendars, preparing approved posts, scheduling updates and keeping routine page administration on track. Your team retains control of brand voice, claims, approvals and customer-sensitive replies.",
    primary: "Social Media Management Services Germany",
    secondary: ["Social Media Betreuung", "Social Media Management Agentur", "Instagram Betreuung", "Facebook Seitenbetreuung", "Social Media Content Planung"],
    platforms: ["Instagram", "Facebook", "LinkedIn", "YouTube", "TikTok", "Google Business Profile", "Pinterest", "Xing"],
    local: "German retail research by the IHK-ibi Handel study identifies Google Business Profile, Instagram and Facebook among widely used business communication and marketing channels; email marketing and WhatsApp also appear in the mix. Channel selection should follow your audience rather than a generic platform checklist. We can coordinate content in your approved German-language workflow.",
    cards: [
      ["Content calendar administration", "Organize campaign dates, post topics, supplied creative assets, captions and approval status in a shared calendar."],
      ["Post preparation and scheduling", "Format approved copy and media for the selected channels and schedule posts using the tools and permissions available."],
      ["Page and community administration", "Monitor assigned inboxes and comment queues, categorize routine messages and escalate complaints or sensitive matters."],
      ["Activity summaries", "Collect available post and account metrics and prepare a simple report against the goals your team sets."]
    ],
    steps: [
      ["Choose channels for your German audience", "Review your current audience and business goals before prioritizing Instagram, Facebook, LinkedIn, YouTube, TikTok or Google Business Profile."],
      ["Agree brand and approval rules", "Document language, tone, content sources, prohibited claims, response boundaries and who approves posts before publication."],
      ["Schedule, monitor and report", "Prepare approved content, maintain the calendar and summarize activity while escalating customer or reputation issues."]
    ],
    faqs: [
      ["Which social platforms should a German business prioritize?", "It depends on the audience. IHK-ibi retail research highlights Google Business Profile, Instagram and Facebook as important channels, while LinkedIn, YouTube, TikTok and others may suit specific sectors."],
      ["Can you create German social media posts?", "We can format and schedule copy and creative assets supplied or approved by your team. Native German copywriting and proofreading should be assigned to a qualified German-language reviewer."],
      ["Do you run paid advertising campaigns?", "This page covers organic content operations and page administration. Paid media buying, budget decisions and campaign optimization require a separately agreed scope."]
    ]
  },
  {
    slug: "bookkeeping-services",
    name: "Bookkeeping Services",
    title: "Bookkeeping Support Services Germany | FJX Studio",
    description: "Remote bookkeeping administration for German businesses: receipt organization, invoice data entry and preparation of records for review in DATEV, Lexware Office and sevdesk.",
    h1: "Bookkeeping Support Services for Businesses in Germany",
    intro: "FJX Studio can help German businesses organize routine bookkeeping administration, including invoice data entry, receipt sorting, document naming and preparation of records for review by the business or its appointed German tax professional. We clearly separate administrative support from regulated tax advice and reserved accounting services.",
    primary: "Bookkeeping Services Germany",
    secondary: ["Buchhaltungsservice", "vorbereitende Buchhaltung", "Belegerfassung", "Rechnungsverwaltung", "Buchhaltungsunterstützung"],
    platforms: ["DATEV Unternehmen online", "Lexware Office", "sevdesk", "Microsoft Excel", "Google Sheets", "Client-approved document storage"],
    local: "German bookkeeping workflows often involve invoices, receipts, supplier records, payment references and documentation prepared for a Steuerberater or other qualified professional. FJX Studio can organize source documents and enter data within an agreed administrative scope; the client and qualified German adviser determine tax coding, VAT treatment, filing and statutory compliance.",
    cards: [
      ["Receipt and invoice organization", "Sort supplied purchase and sales documents by date, supplier, reference and agreed folder structure."],
      ["Bookkeeping data entry", "Enter approved document details into client-authorized tools or spreadsheets and flag missing or inconsistent information."],
      ["Accounts payable and receivable administration", "Maintain invoice trackers, due-date lists and payment-status notes for review by your authorized finance team."],
      ["Preparation for professional review", "Organize supporting records and exception lists for handoff to your German tax adviser or qualified accounting professional."]
    ],
    steps: [
      ["Confirm the permitted bookkeeping scope", "Identify the tasks, software, document types and responsibilities that can legally be handled as administrative support."],
      ["Organize documents and source records", "Apply your naming rules, enter supplied details and keep a traceable list of missing documents or unclear transactions."],
      ["Prepare a review-ready handoff", "Provide organized records and unresolved questions to the client or their appointed German tax professional for review and decisions."]
    ],
    faqs: [
      ["Can FJX Studio provide bookkeeping support in Germany?", "We can assess administrative tasks such as document organization, invoice data entry and record preparation. The exact scope must comply with German legal requirements and the applicable limits on bookkeeping assistance."],
      ["Can you work in DATEV, Lexware Office or sevdesk?", "We can assess permitted data-entry and document-organization tasks in the tools your business already uses, subject to access, training and the agreed scope."],
      ["Do you provide German tax advice or file VAT returns?", "No. FJX Studio does not present this service as German tax advice or a substitute for a Steuerberater. Tax classification, VAT advice, statutory accounts and tax filings must be handled by appropriately qualified professionals."]
    ]
  },
  {
    slug: "accounting-support",
    name: "Accounting Support",
    title: "Accounting Administrative Support Germany | FJX Studio",
    description: "Accounting administration support for German companies: invoice records, reconciliations preparation, document control and finance workflow assistance with DATEV and Lexware Office.",
    h1: "Accounting Administrative Support for German Businesses",
    intro: "FJX Studio provides remote administrative assistance around finance records and accounting workflows for businesses in Germany. We can organize source documents, maintain invoice trackers, prepare reconciliation support files and coordinate information for your internal finance team or appointed Steuerberater.",
    primary: "Accounting Support Services Germany",
    secondary: ["Buchhaltungsunterstützung", "Rechnungswesen Unterstützung", "Kreditorenbuchhaltung Unterstützung", "Debitorenbuchhaltung Unterstützung", "Finanzadministration"],
    platforms: ["DATEV Unternehmen online", "Lexware Office", "sevdesk", "Excel", "Google Sheets", "Microsoft 365"],
    local: "For German businesses, financial administration may involve supplier invoices, customer invoices, open-item lists, bank transaction references and organized documents for professional review. We can maintain administrative records based on client instructions but do not determine German tax treatment, prepare statutory financial statements or provide regulated tax consulting.",
    cards: [
      ["Invoice administration", "Maintain supplier and customer invoice trackers, document references, due dates and approval statuses."],
      ["Reconciliation preparation", "Organize bank or payment exports with supporting invoices and flag unmatched or unclear entries for authorized review."],
      ["Finance document control", "Maintain consistent folders, naming conventions, supporting documents and audit-trail notes for the records in scope."],
      ["Month-end support files", "Prepare checklists, outstanding-document lists and handoff summaries for the client's finance lead or qualified adviser."]
    ],
    steps: [
      ["Map your finance workflow", "Identify source systems, document owners, review steps, reporting periods and the tasks that are within the permitted administrative scope."],
      ["Maintain records from approved sources", "Update trackers and organize documents without making accounting judgments or changing source values without approval."],
      ["Escalate and hand over", "List unmatched transactions, missing invoices and approval questions for the authorized accountant or tax adviser."]
    ],
    faqs: [
      ["What is the difference between bookkeeping and accounting support?", "This service focuses on administrative finance workflow assistance, such as invoice tracking, document organization and reconciliation preparation. It does not replace professional accounting or tax advice."],
      ["Can you help with accounts payable and receivable records?", "We can maintain administrative trackers and organize supporting documents using client-approved information. Payment release, credit decisions and accounting treatment remain with authorized staff."],
      ["Can you prepare German statutory accounts or tax filings?", "No. Statutory accounts, tax filings, tax advice and reserved professional activities must be handled by appropriately qualified German professionals."]
    ]
  },
  {
    slug: "inventory-updates",
    name: "Inventory Updates",
    title: "Inventory Update Services Germany | FJX Studio",
    description: "Inventory update support for German online retailers: stock quantity edits, SKU and variant corrections and product availability updates across Shopware, Shopify and marketplaces.",
    h1: "Inventory Update Services for German Online Stores",
    intro: "Keep stock information aligned across your German online shop and sales channels. FJX Studio supports client-approved inventory updates, SKU corrections, variant-level stock changes and availability checks using your designated source of truth.",
    primary: "Inventory Update Services Germany",
    secondary: ["Bestandsdatenpflege", "Lagerbestandsaktualisierung", "Produktbestände aktualisieren", "Lagerbestand pflegen", "Shopware Bestandspflege"],
    platforms: ["Shopware", "Shopify", "WooCommerce", "JTL-Wawi", "Billbee", "plentymarkets", "Amazon Seller Central", "Kaufland.de"],
    local: "German multichannel sellers may maintain stock records in JTL-Wawi, Billbee or plentymarkets and publish availability to Shopware, Shopify or marketplaces. FJX Studio can apply approved quantities and status changes, while your business retains responsibility for physical stock counts, safety stock rules and overselling decisions.",
    cards: [
      ["Stock quantity updates", "Enter approved quantity changes in the correct product, variant or location records."],
      ["SKU and variant corrections", "Update client-supplied SKU, EAN, size and color references and flag duplicate or mismatched records."],
      ["Availability and status changes", "Maintain in-stock, out-of-stock, backorder or discontinued status fields according to your rules."],
      ["Cross-channel update checks", "Compare selected store and marketplace records against the designated source and report discrepancies."]
    ],
    steps: [
      ["Identify the inventory source of truth", "Confirm whether quantities come from JTL-Wawi, Billbee, plentymarkets, a warehouse export or an approved spreadsheet."],
      ["Apply authorized changes", "Update the specified records and channels using the agreed field mapping and platform permissions."],
      ["Check and report differences", "Review sample records or agreed batches and flag synchronization delays, duplicate SKUs and unexpected stock values."]
    ],
    faqs: [
      ["Can you update inventory across multiple German sales channels?", "We can assist with approved updates across supported accounts and tools. Automated synchronization depends on the integrations already configured and is not assumed as part of manual update support."],
      ["Can you work with JTL-Wawi or Billbee?", "We can assess data-entry and stock-record tasks in JTL-Wawi or Billbee when those tools are already part of your workflow and access is provided."],
      ["Do you perform physical stock counts?", "No. FJX Studio provides remote administrative inventory support. Physical counts, warehouse handling and final stock adjustments based on warehouse reality remain with your team or logistics partner."]
    ]
  },
  {
    slug: "inventory-management-support",
    name: "Inventory Management Support",
    title: "Inventory Management Support Germany | FJX Studio",
    description: "Inventory management administration for German e-commerce businesses: stock monitoring, discrepancy reports, reorder-list preparation and multichannel record support.",
    h1: "Inventory Management Support for German E-commerce Businesses",
    intro: "FJX Studio helps German online retailers keep inventory information organized across stores, marketplaces and back-office tools. Support can include stock monitoring, discrepancy reporting, low-stock lists and administrative coordination with your warehouse or fulfillment partner.",
    primary: "Inventory Management Support Germany",
    secondary: ["Lagerverwaltung Unterstützung", "Warenbestandsverwaltung", "Bestandsverwaltung Online-Shop", "Multichannel Bestandsverwaltung", "Lagerbestand Verwaltung"],
    platforms: ["JTL-Wawi", "plentymarkets", "Billbee", "Xentral", "Shopware", "Shopify", "Amazon Seller Central", "Excel"],
    local: "For German multichannel operations, the inventory workflow may connect an ERP or merchandise-management tool such as JTL-Wawi, plentymarkets or Xentral with Shopware, Shopify and marketplace accounts. We work from the system your team identifies as authoritative and do not make procurement or warehouse decisions independently.",
    cards: [
      ["Stock monitoring and exception lists", "Review agreed stock reports, identify negative or unusually low quantities and prepare exceptions for your team's review."],
      ["Reorder-list preparation", "Organize product identifiers, current stock, client-defined thresholds and supplier references into a reorder worksheet."],
      ["Multichannel record coordination", "Compare selected product and stock fields across the store, marketplace and back-office tools in scope."],
      ["Warehouse and supplier follow-up", "Maintain administrative follow-up lists for stock discrepancies, expected receipts and missing supplier information."]
    ],
    steps: [
      ["Map systems and ownership", "Identify the master inventory system, connected sales channels, warehouse contacts and the person authorized to approve stock changes."],
      ["Review agreed reports", "Use supplied exports and client-defined thresholds to prepare low-stock, discrepancy and pending-receipt lists."],
      ["Coordinate follow-up and closeout", "Track responses, record approved corrections and provide a summary of unresolved inventory issues."]
    ],
    faqs: [
      ["Can you support multichannel inventory management in Germany?", "Yes. We can provide remote administrative support around selected records in JTL-Wawi, plentymarkets, Xentral, Billbee, Shopware, Shopify and marketplaces where the client has access."],
      ["Can you decide when my business should reorder stock?", "We can prepare reorder lists using thresholds and rules you provide. Purchasing decisions, supplier commitments and stock policies remain with your business."],
      ["Can you connect my ERP and online store?", "This page covers inventory administration and reporting. New integrations, API connections and automated synchronization require a separate technical assessment."]
    ]
  },
  {
    slug: "email-management",
    name: "Email Management",
    title: "Email Management Services Germany | FJX Studio",
    description: "Remote email management for German businesses: inbox organization, customer inquiry triage, follow-up tracking and administrative email support with Outlook and Gmail.",
    h1: "Email Management Services for Businesses in Germany",
    intro: "FJX Studio helps business owners and e-commerce teams keep busy inboxes organized. We can sort incoming messages, apply labels, maintain follow-up lists, prepare draft replies from approved templates and route customer or supplier questions to the right person.",
    primary: "Email Management Services Germany",
    secondary: ["E-Mail Management", "E-Mail Verwaltung", "E-Mail Assistenz", "Postfach Verwaltung", "E-Mail Organisation"],
    platforms: ["Microsoft 365", "Outlook", "Google Workspace", "Gmail", "Microsoft Teams", "Slack", "Trello"],
    local: "Email workflows for German businesses can include German-language subject lines and message categories, supplier correspondence, order questions, appointment requests and follow-up tracking. We can prepare drafts from your approved templates; messages involving contracts, legal issues, tax, complaints or sensitive customer data should be escalated to your designated staff.",
    cards: [
      ["Inbox organization", "Create agreed folders, labels, rules and priority categories to make incoming messages easier to review."],
      ["Inquiry triage", "Sort customer, supplier and internal messages by topic, urgency and required owner using your escalation rules."],
      ["Drafts and follow-up tracking", "Prepare draft responses from approved templates, maintain due-date lists and flag unanswered threads."],
      ["Calendar and task coordination", "Convert approved email requests into calendar or task entries and share concise daily or weekly summaries."]
    ],
    steps: [
      ["Set access and privacy boundaries", "Agree mailbox permissions, data minimization, confidentiality rules, escalation categories and messages that must never be handled without approval."],
      ["Create the inbox workflow", "Define folders, labels, priority rules, response templates, task owners and expected check-in times."],
      ["Review the queue and report", "Organize messages, prepare permitted drafts and report urgent, sensitive or unresolved threads to your team."]
    ],
    faqs: [
      ["Can you manage a German business inbox remotely?", "Yes. FJX Studio can provide remote inbox administration using Microsoft 365, Outlook, Google Workspace or Gmail, subject to secure access and an agreed workflow."],
      ["Will you send emails on my behalf?", "Only if you explicitly authorize sending and provide approved templates and escalation rules. Otherwise, we organize messages and prepare drafts for your review."],
      ["Can you handle German customer correspondence?", "We can sort and prepare correspondence from approved templates. Native German responses and legally sensitive communications should be reviewed by a qualified German-speaking team member."]
    ]
  },
  {
    slug: "general-virtual-assistant",
    name: "General Virtual Assistant",
    title: "General Virtual Assistant Services Germany | FJX Studio",
    description: "General virtual assistant services for German businesses: remote administration, scheduling, research, document organization and business support.",
    h1: "General Virtual Assistant Services for German Businesses",
    intro: "FJX Studio provides remote general virtual assistant support for business owners and teams working with customers, suppliers and partners in Germany. Delegate repeatable administrative tasks such as scheduling, document organization, online research, spreadsheet updates and task coordination.",
    primary: "Virtual Assistant Services Germany",
    secondary: ["Virtuelle Assistenz Deutschland", "Büroassistenz", "Remote Assistenz", "Administrative Unterstützung", "Virtuelle Büroassistenz"],
    platforms: ["Microsoft 365", "Google Workspace", "Outlook", "Gmail", "Microsoft Teams", "Zoom", "Trello", "Asana", "Notion"],
    local: "Support can be organized around Central European working hours by agreement and the administrative routines used by German small businesses. Tasks involving German-language legal, tax, HR or regulated professional advice are routed to your qualified local adviser rather than answered as professional guidance.",
    cards: [
      ["Calendar and appointment administration", "Organize meeting requests, calendar entries, reminders and agenda documents using your scheduling rules."],
      ["Documents and spreadsheet support", "Format documents, maintain trackers, organize shared folders and update records from client-approved information."],
      ["Research and information gathering", "Collect publicly available business information, prepare comparison sheets and summarize findings for your review."],
      ["Task and team coordination", "Maintain task boards, follow up on agreed action items and prepare concise progress summaries for your team."]
    ],
    steps: [
      ["Identify tasks to delegate", "List recurring activities, deadlines, preferred working hours, software and the decisions that must stay with your team."],
      ["Agree access and communication", "Set least-privilege access, shared task lists, confidentiality expectations and the channel for urgent questions."],
      ["Start with a reviewed task list", "Complete an initial batch, invite feedback and refine the recurring checklist based on your team's preferences."]
    ],
    faqs: [
      ["Can I hire a virtual assistant for my German business?", "FJX Studio provides remote administrative support to businesses serving Germany. The engagement is scoped around your tasks, time-zone needs and communication process."],
      ["Which tools can your virtual assistant use?", "Common workflows can use Microsoft 365, Google Workspace, Outlook, Gmail, Teams, Zoom, Trello, Asana and Notion, depending on your existing setup."],
      ["Can you provide German legal, tax or HR advice?", "No. General administrative support does not replace qualified German legal, tax, payroll or HR professionals. Questions requiring regulated advice are escalated to your appointed adviser."]
    ]
  }
];

const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const slugTitle = value => value.split("-").map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
const card = (heading, copy) => '<article class="item"><h3>' + esc(heading) + '</h3><p class="muted">' + esc(copy) + '</p></article>';
const grid = items => '<div class="grid">' + items.map(item => card(item[0], item[1])).join("") + '</div>';
const linkCards = services.map(service => '<a class="service-card" href="/europe/germany/' + service.slug + '/"><span>' + esc(service.name + " in Germany") + '</span><span class="arrow" aria-hidden="true">→</span></a>').join("");
const relatedLinks = services.map(service => '<a href="/europe/germany/' + service.slug + '/">' + esc(service.name + ' Germany') + '</a>').join("");

function pageMain(service) {
  const keywordList = [service.primary, ...service.secondary].map(esc).join(", ");
  const platformList = service.platforms.map(p => '<li>' + esc(p) + '</li>').join("");
  const faqs = service.faqs.map(([q, a]) => card(q, a)).join("");
  const related = services.filter(s => s.slug !== service.slug).slice(0, 6)
    .map(s => '<a class="service-card" href="/europe/germany/' + s.slug + '/"><span>' + esc(s.name + ' in Germany') + '</span><span class="arrow" aria-hidden="true">→</span></a>').join("");
  return '<main>' +
    '<section class="hero"><div class="wrap"><div class="eyebrow">Remote business support · Germany</div><h1>' + esc(service.h1) + '</h1><p class="lead">' + esc(service.intro) + '</p><a class="cta" href="#contact">Discuss Your Requirements</a></div></section>' +
    '<section class="section"><div class="wrap"><h2>' + esc(service.name) + ' for the German Market</h2><p class="lead">' + esc(service.local) + '</p>' + grid(service.cards) + '</div></section>' +
    '<section class="section band"><div class="wrap"><h2>Platforms and Tools Relevant to German Businesses</h2><p class="muted">We work with the systems your business already uses. The exact deliverables depend on account permissions, available platform features and the approved project scope.</p><div class="grid">' + service.platforms.map(p => card(p, 'Support is limited to the features and administrative workflows available in your existing ' + p + ' account.')).join("") + '</div></div></section>' +
    '<section class="section"><div class="wrap"><h2>How Our ' + esc(service.name) + ' Support Works</h2>' + grid(service.steps) + '</div></section>' +
    '<section class="section band"><div class="wrap"><h2>Local Workflow Considerations for Germany</h2><p class="muted">' + esc(COUNTRY.localContext) + '</p><p class="muted">' + esc(service.local) + '</p><p class="muted">' + esc(COUNTRY.trustNote) + '</p></div></section>' +
    '<section class="section"><div class="wrap"><h2>Frequently Asked Questions</h2><div class="grid">' + faqs + '</div><p class="muted">Primary search topic: ' + esc(service.primary) + '. Related search phrases include ' + keywordList + '.</p><a class="cta" href="#contact">Request a Service Discussion</a></div></section>' +
    '<section class="section band"><div class="wrap"><h2>Explore Other FJX Studio Services in Germany</h2><p class="muted">If your workflow spans more than one area, explore the related country-specific service pages.</p><div class="grid">' + related + '</div></div></section>' +
    '<section aria-label="About FJX Studio" style="padding:44px 0;border-top:1px solid #e6e9e2;background:#fff"><div style="width:min(1100px,calc(100% - 40px));margin:0 auto"><p style="margin:0 0 8px;color:#63831e;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase">About FJX Studio</p><h2 style="margin:0 0 12px;color:#202326;font-size:clamp(24px,3vw,32px);line-height:1.2">Remote e-commerce and business operations support</h2><p style="margin:0;color:#626b70;line-height:1.75">FJX Studio provides remote operational and administrative support. For businesses serving Germany, project scope, communication windows, platform permissions and approval responsibilities are agreed before work begins.</p></div></section>' +
    '</main>';
}

function updateMeta(html, service, canonical) {
  const replacements = [
    [/<title>[\s\S]*?<\/title>/i, '<title>' + esc(service.title) + '</title>'],
    [/<meta name="description" content="[^"]*">/i, '<meta name="description" content="' + esc(service.description) + '">'],
    [/<link rel="canonical" href="[^"]*">/i, '<link rel="canonical" href="' + canonical + '">'],
    [/<meta property="og:title" content="[^"]*">/i, '<meta property="og:title" content="' + esc(service.title) + '">'],
    [/<meta property="og:description" content="[^"]*">/i, '<meta property="og:description" content="' + esc(service.description) + '">'],
    [/<meta property="og:url" content="[^"]*">/i, '<meta property="og:url" content="' + canonical + '">'],
    [/<meta name="twitter:title" content="[^"]*">/i, '<meta name="twitter:title" content="' + esc(service.title) + '">'],
    [/<meta name="twitter:description" content="[^"]*">/i, '<meta name="twitter:description" content="' + esc(service.description) + '">']
  ];
  for (const [pattern, replacement] of replacements) html = html.replace(pattern, replacement);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name + " in Germany",
    "serviceType": service.name,
    "description": service.description,
    "url": canonical,
    "provider": { "@type": "ProfessionalService", "name": "FJX Studio", "url": ORIGIN + "/" },
    "areaServed": { "@type": "Country", "name": "Germany" }
  };
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>');
  html = html.replace(/<main>[\s\S]*?<\/main>/i, pageMain(service));
  html = html.replace(/<div class="eyebrow">InkSoft-focused eCommerce support · USA &amp; Canada<\/div>/g, '<div class="eyebrow">Remote business support · Germany</div>');
  html = html.replace(/Markets:<\/strong> USA &amp; Canada/g, 'Markets:</strong> Germany (remote support)');
  html = html.replace(/Remote support for USA &amp; Canadian markets/g, 'Remote support for businesses serving Germany');
  html = html.replace(/for the USA and Canada/g, 'for businesses serving Germany');
  html = html.replace(/USA &amp; Canada/g, 'Germany');
  html = html.replace(/United States and Canada/g, 'Germany');
  html = html.replace(/United States or Canada/g, 'Germany');
  html = html.replace(/US and Canadian businesses/g, 'businesses serving Germany');
  html = html.replace(/US and Canadian markets/g, 'businesses serving Germany');
  html = html.replace(/<html lang="en">/i, '<html lang="en">');
  return html;
}

if (!fs.existsSync(TEMPLATE)) throw new Error("Missing FJX Studio reference page: " + TEMPLATE);
if (!fs.existsSync(SERVICES)) throw new Error("Missing FJX Studio service directory: " + SERVICES);
if (!fs.existsSync(SITEMAP)) throw new Error("Missing sitemap: " + SITEMAP);
const template = fs.readFileSync(TEMPLATE, "utf8");
const sitemap = fs.readFileSync(SITEMAP, "utf8");
let generated = 0;
for (const service of services) {
  const canonical = ORIGIN + "/europe/" + COUNTRY.slug + "/" + service.slug + "/";
  const destination = path.join(ROOT, "europe", COUNTRY.slug, service.slug, "index.html");
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  const html = updateMeta(template, service, canonical);
  fs.writeFileSync(destination, html, "utf8");
  generated++;
}

let directory = fs.readFileSync(SERVICES, "utf8");
const sectionId = "fjx-europe-germany-service-cards";
const directorySection = '<section id="' + sectionId + '" class="section band"><div class="wrap"><p class="eyebrow">European service pages</p><h2>Remote Services for Businesses in Germany</h2><p class="lead">Explore individual FJX Studio service pages for German-market e-commerce operations, bookkeeping administration, social media and virtual assistant support.</p><div class="grid">' + linkCards + '</div></div></section>';
if (directory.includes('id="' + sectionId + '"')) {
  directory = directory.replace(new RegExp('<section id="' + sectionId + '"[\\\\s\\\\S]*?<\\\\/section>', "i"), directorySection);
} else {
  directory = directory.replace(/<\/main>/i, directorySection + "\n</main>");
}
fs.writeFileSync(SERVICES, directory, "utf8");

let nextSitemap = sitemap;
const today = new Date().toISOString().slice(0, 10);
for (const service of services) {
  const loc = ORIGIN + "/europe/" + COUNTRY.slug + "/" + service.slug + "/";
  if (!nextSitemap.includes("<loc>" + loc + "</loc>")) {
    nextSitemap = nextSitemap.replace("</urlset>", '<url><loc>' + loc + '</loc><lastmod>' + today + '</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>\n</urlset>');
  }
}
fs.writeFileSync(SITEMAP, nextSitemap, "utf8");

console.log("[europe-country-service-pages] Generated " + generated + " Germany pages, added service-directory cards and updated sitemap.");
