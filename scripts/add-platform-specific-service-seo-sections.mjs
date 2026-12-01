import fs from "node:fs";
import path from "node:path";

const publicDir = path.resolve("public");
const sitemapPath = path.join(publicDir, "sitemap.xml");
const marker = "<!-- fjx-service-specific-platform-seo-section -->";
const excluded = new Set(["", "services", "about-us", "pricing", "contact", "privacy-policy", "terms-of-service"]);
const serviceSlugPattern = /ecommerce|e-commerce|store|shop|product|catalog|listing|sku|inventory|supplier|marketplace|inksoft|chipply|ordermygear|orgdermygear|printavo|teesom|shopvox|commonsku|yoprint|deconetwork|cazrom|print-shop|screen-printing|embroidery|artwork|apparel|team|virtual-assistant|freelancer|customer-support|customer-service|live-chat|email-support|social-media|canva|graphic|design|website|web-development|bookkeep|account|quickbooks|xero|invoice|payroll|fractional|tax|crm|lead-generation|appointment|recruit|human-resources|real-estate|property-management|email-management|email-marketing|constant-contact|business-process|outsourcing|data-entry|operations|admin-support|remote-administrative|sports-marketing|digital-marketing|video-editing|video-editor|medical-office|medical-virtual|ai-workflow|ai-chatbot|automation|embroidery-order|financial-client|screen-printing-artwork|marketing-campaign/i;
const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const textOnly = (s) => String(s || "").replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

function contentFor(slug, title) {
  const s = slug.toLowerCase();
  let intro, tasks, platforms, workflow;

  if (/inksoft|chipply|ordermygear|printavo|teesom|printavo|shopvox|commonsku|sage|esp|yoprint|deconetwork/.test(s)) {
    const platform = /inksoft/.test(s) ? "InkSoft" : /chipply/.test(s) ? "Chipply" : /ordermygear|order-my-gear/.test(s) ? "OrderMyGear (OMG)" : /printavo/.test(s) ? "Printavo" : /teesom/.test(s) ? "Teesom" : /shopvox/.test(s) ? "shopVOX" : /commonsku/.test(s) ? "commonsku" : /deconetwork/.test(s) ? "DecoNetwork" : /yoprint/.test(s) ? "YoPrint" : /sage|esp/.test(s) ? "SAGE and ESP+" : "print-shop management software";
    intro = "This service is built around the actual records and production steps used by " + platform + " customers. FJX Studio can assist with the platform-specific setup, catalog, artwork, order or workflow tasks listed below using your supplied data, approved instructions and authorized account access.";
    tasks = [
      [platform + " setup and account configuration", "Organize store or shop settings, user-provided business details, customer-facing content, product structures, permissions and agreed configuration fields. Account ownership, subscriptions and final business approvals remain with you."],
      [platform + " product catalog and data entry", "Enter and update product names, descriptions, garment or promotional-product details, supplier references, sizes, colors, variants, images, categories, pricing fields and other supported catalog attributes."],
      ["Artwork, decoration and product options", "Organize supplied logos and artwork files, decoration locations, print or embroidery options, personalization fields, mockup references, size charts and product-specific instructions where the platform supports them."],
      ["Orders, quotes and production workflow records", "Maintain approved customer, quote, order, job, due-date, status, purchase-order and production-note information; prepare records for review and flag missing specifications rather than guessing."],
      ["Store maintenance and data quality checks", "Review product presentation, duplicate or incomplete records, catalog consistency, order notes and requested content changes; provide an exceptions list for unresolved items."]
    ];
    platforms = [platform, "Shopify", "WooCommerce", "Printful", "Printify", "Excel", "Google Sheets", "CSV imports"];
    workflow = "Work is checked against the client's source files, approved production rules and the capabilities available in the connected account.";
  } else if (/product|catalog|listing|upload|sku|inventory|supplier|pricing|marketplace|amazon|etsy|ebay|walmart|tiktok-shop/.test(s)) {
    intro = "This service covers hands-on product listing and catalog operations—not just basic data entry. FJX Studio can prepare, upload, revise and quality-check product records using supplier spreadsheets, product URLs, image folders and marketplace templates you provide.";
    tasks = [
      ["Shopify product listing and bulk upload", "Create or update Shopify products with SEO-focused titles, descriptions, vendor, product type, tags, collections, product status, media, image alt text, options, size/color/material variants, variant SKUs, barcodes, prices, compare-at prices, cost per item, inventory by location and supported metafields/metaobjects. Prepare Shopify CSV imports or Matrixify jobs, map supplier columns, preserve handles and validate sample imports before bulk publishing."],
      ["WooCommerce product upload and variable products", "Add simple, variable, grouped and external products; configure global or product-level attributes, variation combinations, categories, tags, regular and sale prices, SKU, GTIN/UPC, stock status, backorders, weight, dimensions, shipping class, featured images, galleries and downloadable fields when relevant. Prepare WooCommerce CSV imports/exports, map columns and validate a sample batch before larger updates."],
      ["Amazon, eBay, Etsy and Walmart marketplace listings", "Prepare Amazon Seller Central parent/child variations, browse-node and product-type attributes, bullet points, search terms, images, offer prices and category-specific flat files; update eBay Seller Hub titles, item specifics, variation specifics, condition, pricing and quantities; create Etsy titles, tags, attributes, personalization and shipping details; and prepare Walmart Seller Center item setup, identifiers, shelf descriptions, variant groups and inventory data subject to category and seller-account requirements."],
      ["SKU, barcode, pricing and inventory maintenance", "Create or update parent and variant SKUs; map UPC, EAN, GTIN and manufacturer part numbers; maintain product cost, regular price, sale price, compare-at price, wholesale or tier pricing, MAP fields where applicable, tax class, stock quantity, low-stock status and backorder settings. Reconcile duplicate identifiers, mismatched variant codes and conflicting supplier values before import."],
      ["Supplier product data, images and SEO listing optimization", "Transfer approved supplier/manufacturer data from XLSX, CSV, PDF, product URLs or vendor catalogs; map brand, MPN, model, material, dimensions, weight, color, size, compatibility, attributes and shipping fields. Upload and order product images, galleries, swatches and descriptive alt text; prepare search-focused product titles, feature bullets, descriptions, tags, categories, URL handles and supported SEO fields. Check image quality, duplicate listings, missing attributes, broken links and import errors before publishing."]
    ];
    platforms = ["Shopify", "WooCommerce", "Amazon Seller Central", "eBay Seller Hub", "Etsy", "Walmart Seller Center", "BigCommerce", "Wix Stores", "TikTok Shop", "Google Merchant Center", "CSV / Excel", "Matrixify (Shopify)"];
    workflow = "Marketplace listing fields, category templates, identifier rules, API access and bulk-import limits vary by channel; account eligibility and final listing approval remain with the seller.";
  } else if (/shopify|woocommerce|bigcommerce|store-setup|store-build|online-store|online-shop|ecommerce-store|store-design|store-management|store-redesign/.test(s)) {
    intro = "This service focuses on building and maintaining the selected commerce platform, including storefront structure, catalog configuration, theme work and the operational settings needed for the agreed customer journey.";
    tasks = [
      ["Shopify store setup and theme customization", "Configure Shopify themes, homepage sections, navigation, menus, collections, product templates, policy pages, apps, product options and supplied brand assets; implement agreed Liquid, CSS or theme-section adjustments."],
      ["WooCommerce and WordPress online store development", "Configure WooCommerce shop pages, simple and variable products, attributes, categories, payment and shipping extensions, tax settings, checkout presentation and compatible WordPress themes or plugins."],
      ["BigCommerce, Wix Stores and Squarespace Commerce", "Set up storefront pages, product categories, navigation, product options, content sections and supported payment, shipping or marketing integrations according to the selected plan and installed extensions."],
      ["Product catalog, checkout and store operations", "Organize products, collections, filters, variants, inventory fields, shipping information, discount content, order workflows and customer-facing store information within the platform's available controls."],
      ["Custom eCommerce features and marketplace connections", "Scope custom product configurators, wholesale/B2B quote forms, vendor portals, customer dashboards, marketplace feeds and API-connected workflows as defined technical deliverables."]
    ];
    platforms = ["Shopify", "WooCommerce", "WordPress", "BigCommerce", "Wix Stores", "Squarespace Commerce", "OpenCart", "Magento / Adobe Commerce", "Custom eCommerce software", "Marketplace integrations"];
    workflow = "Theme, checkout, payment, shipping, tax, app and integration capabilities depend on platform plans, extensions, hosting and account permissions.";
  } else if (/website|web-design|web-development|redesign|landing-page|wordpress|webflow|wix|squarespace/.test(s)) {
    intro = "This service is tailored to the existing website, content management system and functionality in scope. Work can cover new page builds, redesigns, CMS content, responsive fixes and agreed integrations while preserving important URLs and existing site behavior where possible.";
    tasks = [
      ["WordPress website design and development", "Build or update WordPress pages, Gutenberg blocks, Elementor layouts, menus, headers, footers, forms, blog templates, theme settings and approved plugin configurations."],
      ["Shopify, Webflow, Wix and Squarespace website updates", "Customize Shopify theme sections and storefront pages; update Webflow CMS collections and responsive layouts; revise Wix pages and content; and maintain Squarespace page sections and navigation."],
      ["Responsive page design and landing pages", "Create service pages, campaign landing pages, contact forms, calls to action, mobile layouts, image placements and accessible content hierarchy based on supplied brand assets."],
      ["Custom web applications and business portals", "Scope customer portals, booking or quote-request workflows, admin dashboards, database-backed web apps and API-connected business tools with agreed requirements and acceptance criteria."],
      ["Website content, technical checks and handover", "Update page copy, images, internal links, metadata and supplied analytics tags; review forms and navigation; and document unresolved issues before launch."]
    ];
    platforms = ["WordPress", "Elementor", "WooCommerce", "Shopify", "Webflow", "Wix", "Squarespace", "HTML", "CSS", "JavaScript", "Custom web applications"];
    workflow = "Hosting, theme licenses, plugins, third-party services, source-code access and migration requirements are reviewed before implementation.";
  } else if (/bookkeep|account|quickbooks|xero|invoice|payroll|fractional-cfo|controller|tax|accounts-payable|accounts-receivable/.test(s)) {
    intro = "This service provides platform-specific bookkeeping and finance administration support using records and instructions supplied by your business. It is focused on accurate data entry, document organization and reconciliation preparation—not independent tax, audit, legal or investment advice.";
    tasks = [
      ["QuickBooks Online bookkeeping administration", "Enter approved invoices, bills, expenses, vendors, customers, products/services and transaction details; organize attachments; and prepare bank-feed or reconciliation items for review."],
      ["Xero and cloud accounting data entry", "Maintain contact records, sales invoices, bills, expense entries, reference numbers, tracking categories and supporting documents in Xero where access and workflow permit."],
      ["Accounts payable, receivable and invoice processing", "Record supplier bills, customer invoices, due dates, payment references, aging information and follow-up notes; organize documents and flag discrepancies for an authorized reviewer."],
      ["Payroll administration and timesheet records", "Organize employee details, approved hours, timesheets, payroll inputs, leave records and supporting documents for processing by the client's authorized payroll professional."],
      ["Reconciliation preparation and monthly reporting support", "Match supplied statements to recorded transactions, organize exceptions, identify missing documentation and prepare schedules or reports for owner/accountant review."]
    ];
    platforms = ["QuickBooks Online", "Xero", "Excel", "Google Sheets", "Dext", "Hubdoc", "Gusto", "ADP", "Wagepoint", "FreshBooks"];
    workflow = "Financial access is permission-based. A qualified accountant or tax professional should review accounting treatments, payroll filings, tax returns and statutory submissions.";
  } else if (/social-media|instagram|facebook|tiktok|linkedin|youtube|pinterest|social-media-management|content-creation/.test(s)) {
    intro = "This service covers channel-specific social media administration and creative operations, from preparing platform-sized assets to scheduling approved posts and maintaining publishing calendars.";
    tasks = [
      ["Instagram content and Reels administration", "Prepare feed posts, carousel assets, Stories, Reels captions, hashtag sets, profile updates and publishing schedules using client-approved media and brand guidelines."],
      ["Facebook Page and Meta Business Suite support", "Organize Facebook Page posts, Reels, event updates, inbox handoffs, page information and Meta Business Suite scheduling where account roles permit."],
      ["TikTok, YouTube and short-form video publishing", "Prepare vertical video titles, captions, descriptions, thumbnails, hashtags and upload details; organize YouTube Shorts and TikTok publishing calendars."],
      ["LinkedIn and Pinterest business content", "Format LinkedIn company updates, document posts and page information; prepare Pinterest Pins, board descriptions and destination links for approved campaigns."],
      ["Content calendar and performance reporting", "Maintain posting calendars, asset trackers, approved copy, campaign links and basic platform analytics summaries; flag comments or customer issues requiring owner response."]
    ];
    platforms = ["Instagram", "Facebook", "Meta Business Suite", "TikTok", "LinkedIn", "YouTube", "Pinterest", "Canva", "CapCut", "Buffer", "Later", "Hootsuite"];
    workflow = "Publishing access, music rights, advertising permissions, platform policies and approval responsibilities are confirmed before scheduling or posting.";
  } else if (/email-marketing|mailchimp|klaviyo|constant-contact|brevo|email-campaign/.test(s)) {
    intro = "This service supports the practical setup and administration of email marketing platforms, including contact-list organization, campaign production, template updates and approved automation workflows.";
    tasks = [
      ["Mailchimp campaign setup", "Prepare email campaigns, audience segments, signup forms, tags, templates, subject lines, preview text, links and test sends using approved content."],
      ["Klaviyo eCommerce email flows", "Maintain approved Shopify-connected segments and flows such as welcome, browse/cart abandonment, post-purchase and win-back sequences where integration data is available."],
      ["Constant Contact and Brevo email operations", "Update contact lists, campaign layouts, signup forms, scheduled sends, unsubscribe handling and campaign records in the selected platform."],
      ["Email template and content production", "Format responsive email sections, product blocks, images, buttons, footers and tracked links; check rendering and links before client approval."],
      ["List hygiene and campaign reporting", "Organize consent-based lists, identify duplicates and invalid records, maintain suppression preferences and summarize delivery, open, click and bounce metrics."]
    ];
    platforms = ["Mailchimp", "Klaviyo", "Constant Contact", "Brevo", "HubSpot", "ActiveCampaign", "Shopify Email", "Campaign Monitor"];
    workflow = "Email marketing must use permission-based contacts and comply with applicable anti-spam and privacy requirements; the client approves audience, claims and final sends.";
  } else if (/graphic|canva|logo|mascot|artwork|design|video-edit|presentation/.test(s)) {
    intro = "This service is focused on deliverables for the named design task, with file formats, dimensions, brand rules and intended publishing channels confirmed before production.";
    tasks = [
      ["Canva design and branded templates", "Create or update editable Canva layouts for social posts, presentations, flyers, banners, product graphics, worksheets and reusable brand templates."],
      ["Social media and eCommerce creative assets", "Prepare platform-sized post graphics, story layouts, thumbnails, product feature images, promotional banners and marketplace image sets from supplied brand assets."],
      ["Logo, mascot and apparel artwork preparation", "Develop or refine approved visual directions, team or brand marks, print-ready artwork layouts, color variations and transparent-background exports where included in scope."],
      ["Video editing and short-form content", "Edit supplied footage into vertical or horizontal clips, add captions, cutdowns, title cards, transitions and export settings for the target channel."],
      ["File organization and export quality checks", "Deliver agreed editable/source files and export formats, check dimensions and legibility, and organize versions for handoff."]
    ];
    platforms = ["Canva", "Adobe Photoshop", "Adobe Illustrator", "Figma", "CapCut", "Adobe Premiere Pro", "Instagram", "YouTube", "TikTok"];
    workflow = "Original artwork, fonts, stock assets, music and brand materials must be supplied or licensed for the intended commercial use.";
  } else if (/virtual-assistant|administrative-assistant|executive-assistant|remote-assistant|personal-assistant/.test(s)) {
    intro = "This virtual assistant service is structured around the recurring administrative work and software used by the named business type. FJX Studio can provide remote task execution, record maintenance and workflow coordination using your procedures and authorized accounts.";
    tasks = [
      ["Inbox, calendar and appointment administration", "Organize business inboxes, label and route messages, prepare draft replies from approved templates, schedule meetings, maintain calendars, send reminders and track follow-up actions."],
      ["Document preparation and data entry", "Update spreadsheets, CRM records, forms, contact lists, reports, proposals, meeting notes and shared folders; format documents and maintain consistent file naming."],
      ["Customer, client and team coordination", "Maintain client records, onboarding checklists, service requests, task assignments and follow-up logs; route sensitive or decision-based matters to the responsible team member."],
      ["Research, reporting and project tracking", "Research permitted business information, compile source-linked summaries, maintain project boards, track deadlines and prepare recurring status reports."],
      ["Process documentation and recurring operations", "Follow SOPs, update task checklists, maintain shared knowledge bases and identify incomplete information or process exceptions for approval."]
    ];
    platforms = ["Google Workspace", "Microsoft 365", "Gmail", "Outlook", "Google Calendar", "Calendly", "Slack", "Zoom", "Asana", "Trello", "ClickUp", "Monday.com", "Notion", "Airtable"];
    workflow = "Task access, response authority, confidentiality requirements and approval boundaries are agreed before work begins; financial, legal and regulated decisions remain with the client's authorized professionals.";
  } else if (/customer-support|customer-service|live-chat|email-support|outsourced-customer-support|help-desk|technical-support/.test(s)) {
    intro = "This customer support service covers the specific service channel and ticket workflow named on the page. FJX Studio can help manage incoming requests, organize cases, use approved response macros and escalate issues according to your support policy.";
    tasks = [
      ["Help desk ticket and email support", "Review incoming tickets, categorize requests, apply tags and priorities, use approved macros, update case notes and maintain ticket status through resolution or escalation."],
      ["Live chat and customer messaging", "Handle routine live-chat and website inquiries, collect order or account details through approved verification steps, provide documented information and transfer complex cases."],
      ["eCommerce order and returns support", "Check order status, shipment tracking, delivery exceptions, return requests, exchange details and refund status in connected store or carrier systems; process changes only with client authorization."],
      ["Customer account and knowledge-base updates", "Maintain customer records, contact details, FAQ entries, saved replies, help-center articles and escalation notes to keep support information consistent."],
      ["Service-level tracking and quality review", "Monitor assigned queues, response-time targets, unresolved tickets, repeat issues and customer feedback; prepare handover summaries and recurring support reports."]
    ];
    platforms = ["Zendesk", "Gorgias", "Freshdesk", "Help Scout", "Intercom", "HubSpot Service Hub", "Shopify Inbox", "Re:amaze", "LiveChat", "Tidio", "Gmail", "Outlook"];
    workflow = "Refunds, account access changes, payment disputes, warranty decisions and policy exceptions are handled only under the client's written authorization and escalation rules.";
  } else if (/crm|lead-generation|appointment|sales-operations|recruit|hr|real-estate|property-management/.test(s)) {
    intro = "This service focuses on accurate business-system administration and follow-up coordination using your CRM stages, data definitions, scripts and approval rules.";
    tasks = [
      ["CRM contact and company data management", "Create or update contact records, company details, lead sources, tags, custom fields, lifecycle stages, notes and duplicate records using approved data."],
      ["Pipeline, deal and task administration", "Maintain deal stages, task owners, follow-up dates, meeting notes, reminders and status fields; flag missing information and overdue records."],
      ["Lead research and list preparation", "Collect business contact details from permitted sources, validate fields, organize prospect lists and document source URLs or research notes."],
      ["Appointment and calendar coordination", "Schedule approved meetings, update invitations, prepare agendas, maintain shared calendars and communicate changes using client-approved templates."],
      ["Reporting and data quality", "Prepare CRM exports, pipeline summaries, lead-source reports and data-cleanup logs for review by the sales or operations owner."]
    ];
    platforms = ["HubSpot", "Salesforce", "Zoho CRM", "Pipedrive", "Monday.com", "Airtable", "Google Workspace", "Microsoft 365", "Calendly"];
    workflow = "CRM fields, outreach permissions, data privacy rules and sales decisions remain controlled by the client.";
  } else if (/ai-workflow|ai-chatbot|automation/.test(s)) {
    intro = "This service covers practical AI workflow and chatbot implementation for defined business processes. FJX Studio can help configure approved tools, connect business data and test repeatable automations with human review points.";
    tasks = [
      ["AI chatbot setup and knowledge-base preparation", "Organize approved FAQs, service information, product data and support policies; configure conversation intents, fallback responses, lead capture and escalation paths for the selected chatbot platform."],
      ["Business process automation", "Map repetitive steps such as form intake, lead routing, appointment requests, order notifications and task creation; configure triggers, actions, filters and error handling for agreed workflows."],
      ["AI-assisted content and data workflows", "Set up controlled drafting, summarization, classification or data extraction workflows using approved source material, validation rules and human approval before external publishing."],
      ["CRM, help desk and store integrations", "Connect supported forms, CRM records, help desk tickets, spreadsheets and eCommerce events using native integrations, APIs or automation connectors where access permits."],
      ["Testing, documentation and handover", "Test normal and exception scenarios, document connected apps and permissions, record usage limits and provide a handover checklist for ongoing monitoring."]
    ];
    platforms = ["Zapier", "Make", "n8n", "OpenAI API", "ChatGPT", "HubSpot", "Salesforce", "Shopify", "Google Sheets", "Airtable", "Intercom", "Zendesk"];
    workflow = "AI outputs require human review for accuracy and suitability. API availability, data permissions, usage costs and third-party plan limits are confirmed before deployment.";
  } else if (/digital-marketing|marketing-campaign|sports-marketing/.test(s)) {
    intro = "This service supports channel-specific digital marketing execution and campaign administration. Deliverables are tied to the channels, audience, creative assets and reporting goals agreed for the project.";
    tasks = [
      ["Campaign planning and channel coordination", "Organize campaign calendars, audience segments, offer details, landing-page links, creative requirements and publishing schedules for the selected channels."],
      ["Meta and social campaign administration", "Prepare approved Facebook and Instagram campaign assets, copy variations, destination URLs and campaign naming; support Ads Manager setup and reporting when authorized."],
      ["Google Ads and search campaign support", "Organize campaign structures, ad copy, keyword groups, extensions, landing-page references and search-term reports for review by the account owner."],
      ["Sports team, club and league marketing", "Prepare season announcements, registration campaigns, sponsor promotions, event reminders, team-store promotions and community engagement content for sports organizations."],
      ["Performance tracking and reporting", "Maintain UTM links, campaign trackers and platform export summaries; organize spend, reach, clicks, leads and conversion data for client review."]
    ];
    platforms = ["Google Ads", "Google Analytics 4", "Google Tag Manager", "Meta Ads Manager", "Facebook", "Instagram", "TikTok", "LinkedIn", "Mailchimp", "Canva", "Looker Studio"];
    workflow = "Ad spend, targeting, audience permissions, claims and final campaign launches require client approval and authorized advertising-account access.";
  } else if (/video-editing|video-editor|short-form-video|business-video/.test(s)) {
    intro = "This service is for editing and repurposing supplied footage into platform-ready business and social video assets, with format, duration, captions and delivery specifications agreed before editing.";
    tasks = [
      ["Short-form video editing for Reels, TikTok and Shorts", "Create vertical 9:16 edits from supplied footage, select agreed clips, add captions, hooks, titles, transitions and end cards, and export platform-ready files."],
      ["YouTube and business video editing", "Edit longer videos, product explainers, testimonials, training clips and company updates with clean cuts, audio leveling, titles and branded lower thirds."],
      ["Video repurposing and content cutdowns", "Convert approved long-form recordings, webinars, podcasts or product videos into multiple short clips with platform-specific framing and captions."],
      ["Captions, subtitles and visual assets", "Add supplied or reviewed captions, subtitles, logo placement, thumbnails, simple motion graphics and calls to action using approved brand assets."],
      ["Export, file naming and delivery checks", "Check aspect ratio, resolution, audio, safe areas, spelling, file size and naming conventions; deliver agreed MP4 and editable project files when included."]
    ];
    platforms = ["Adobe Premiere Pro", "CapCut", "Canva", "DaVinci Resolve", "YouTube", "Instagram Reels", "TikTok", "Facebook", "LinkedIn"];
    workflow = "The client supplies footage and confirms music, stock media, fonts and talent permissions for the intended commercial channels.";
  } else if (/medical-office|medical-virtual|healthcare|financial-client/.test(s)) {
    intro = "This service provides administrative coordination for the named professional-services environment using client-approved procedures and role-based access. It does not replace licensed clinical, financial or regulated professional judgment.";
    tasks = [
      ["Client, patient or case administration", "Maintain approved contact records, intake status, appointment details, document checklists and follow-up queues; route clinical, financial or sensitive decisions to authorized staff."],
      ["Scheduling, reminders and inbox coordination", "Manage approved calendar entries, appointment reminders, shared inbox labels, document requests and routine status updates using client-approved templates."],
      ["Document and data processing", "Enter information from authorized forms, organize files, update spreadsheets and prepare records for review while following the client's privacy and retention procedures."],
      ["Practice and business software support", "Assist with approved administrative workflows in scheduling, CRM, accounting or practice-management tools without changing clinical records or making professional determinations."],
      ["Quality checks and exception reporting", "Check records for missing fields, duplicate entries and pending tasks; maintain exception logs and escalate urgent or ambiguous items."]
    ];
    platforms = ["Google Workspace", "Microsoft 365", "Calendly", "HubSpot", "Salesforce", "QuickBooks Online", "Xero", "Practice-management software", "Excel", "Google Sheets"];
    workflow = "Access to protected health, financial or other sensitive records is limited to the minimum authorized scope and applicable client security, privacy and compliance procedures.";
  } else if (/embroidery-order|screen-printing-artwork|orgdermygear|cazrom/.test(s)) {
    intro = "This service supports decorated-apparel and promotional-products workflows, including order records, artwork coordination, product setup and production handoffs in the systems used by the shop.";
    tasks = [
      ["Embroidery and screen-print order administration", "Organize customer details, garment styles, quantities, sizes, colors, decoration methods, placements, due dates and production notes from approved order specifications."],
      ["Artwork and digitizing file coordination", "Collect and label supplied vector artwork, stitch files, print separations, mockups and approval proofs; track revisions and flag missing or unsuitable files for production review."],
      ["Product and supplier catalog updates", "Maintain garment and promotional-product details, supplier SKUs, color/size options, pricing references, availability and product images using approved vendor data."],
      ["Quotes, job tickets and production tracking", "Prepare quote and job information, update order stages, record customer approvals and coordinate handoffs between sales, artwork, production and fulfillment."],
      ["Storefront and team-store support", "Update online catalog records, group/team store products, personalization fields and order information in the connected platform where supported."]
    ];
    platforms = ["InkSoft", "Printavo", "OrderMyGear", "Chipply", "DecoNetwork", "shopVOX", "YoPrint", "Teesom", "SAGE", "ESP+", "SanMar", "S&S Activewear", "alphabroder"];
    workflow = "Production specifications, artwork suitability, supplier availability and final pricing are confirmed by the client or production team before orders are released.";
  } else if (/remote-administrative|administrative-support|financial-client|freelancer-in-usa/.test(s)) {
    intro = "This service provides remote administrative support for the business functions named on this page, with recurring tasks, communication rules and escalation responsibilities defined before work starts.";
    tasks = [
      ["Email, calendar and document administration", "Organize inboxes, draft routine replies from approved templates, schedule meetings, format documents and maintain shared folders and naming conventions."],
      ["Data entry and business record updates", "Maintain contact lists, spreadsheets, CRM fields, order records, task trackers and status logs using source data and field rules supplied by the client."],
      ["Customer and vendor coordination", "Send approved follow-ups, track requests, organize vendor information, maintain onboarding checklists and route decisions to the responsible manager."],
      ["Research and recurring task management", "Compile source-linked research, maintain SOP checklists, track due dates and prepare daily or weekly work summaries."],
      ["Quality assurance and handover", "Review completed entries, identify missing details, maintain exception lists and provide clear handoff notes for open tasks."]
    ];
    platforms = ["Google Workspace", "Microsoft 365", "Gmail", "Outlook", "Google Sheets", "Excel", "Slack", "Zoom", "Asana", "Trello", "ClickUp", "Monday.com", "Notion"];
    workflow = "Task scope, confidentiality, data access and approval limits are agreed with the client; regulated decisions and financial authorization remain with the client's designated professionals.";
  } else {
    intro = "This service is organized around the specific operational tasks named on this page. FJX Studio works from your existing tools, documented process, source information and approval rules rather than applying a generic workflow.";
    tasks = [
      ["Platform setup and account-specific configuration", "Review the selected software, account roles, business settings, existing records and required workflow before making approved changes."],
      ["Data entry, updates and record maintenance", "Enter or revise the specific customer, product, content, project or operational records relevant to this service, using the source files and field rules you provide."],
      ["Workflow coordination and quality checks", "Maintain task statuses, supporting documents, checklists, due dates and handoff notes; verify completed records and flag missing or inconsistent information."],
      ["Reporting, documentation and handover", "Prepare progress summaries, exception lists, organized exports and process notes so your team can review completed work and outstanding decisions."]
    ];
    platforms = ["Google Workspace", "Microsoft 365", "Excel", "Google Sheets", "Airtable", "Notion", "Trello", "Asana", "Monday.com"];
    workflow = "The exact platforms and deliverables are confirmed against the page's service scope, account permissions and the tools already used by your business.";
  }

  const sectionTitle = title + ": Platform-Specific Services and Deliverables";
  const cards = tasks.map(([h,p]) => '<article class="item"><h3>' + esc(h) + '</h3><p class="muted">' + esc(p) + '</p></article>').join("");
  const chips = platforms.map(p => '<span class="service-card">' + esc(p) + '</span>').join("");
  return marker + '<section class="section band fjx-platform-seo"><div class="wrap"><h2>' + esc(sectionTitle) + '</h2><p class="lead">' + esc(intro) + '</p><div class="grid">' + cards + '</div><h3>Platforms, software and marketplaces relevant to this service</h3><div class="links">' + chips + '</div><p class="muted">' + esc(workflow) + ' Work is limited to available platform features, client-authorized access, supplied or approved data, and the agreed project scope.</p></div></section>';
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && entry.name === "index.html") out.push(full);
  }
  return out;
}

if (!fs.existsSync(sitemapPath)) throw new Error("Sitemap not found: " + sitemapPath);
const sitemap = fs.readFileSync(sitemapPath, "utf8");
const slugs = new Set([...sitemap.matchAll(/<loc>https?:\/\/[^<]+?\/([^/<]+)\/?<\/loc>/g)].map(m => m[1]).filter(s => !excluded.has(s)));
let updated = 0, skipped = 0;
for (const file of walk(publicDir)) {
  const relative = path.relative(publicDir, path.dirname(file)).split(path.sep).join("/");
  if (!slugs.has(relative) || !serviceSlugPattern.test(relative)) continue;
  if (/^(how-to-|what-is-|.*-vs-.*|.*-best-practices$|.*-trends$|.*-news$|.*-reviews$|.*-alternatives$|.*-guide$|.*-examples$|.*-requirements$|.*-comparison$)/i.test(relative)) continue;
  let html = fs.readFileSync(file, "utf8");
  if (html.includes(marker)) { skipped++; continue; }
  if (/-(usa|canada)$/.test(relative)) { skipped++; continue; }
  const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
  const titleTag = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
  const pageTitle = textOnly(h1 || titleTag || relative.replaceAll("-", " "));
  const section = contentFor(relative, pageTitle);
  const close = html.toLowerCase().lastIndexOf("</main>");
  if (close < 0) { skipped++; continue; }
  html = html.slice(0, close) + section + html.slice(close);
  fs.writeFileSync(file, html);
  updated++;
}
console.log("FJX platform-specific service SEO sections: " + updated + " pages updated; " + skipped + " skipped.");
