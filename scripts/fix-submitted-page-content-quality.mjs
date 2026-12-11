import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const submittedPaths = [
  "europe/estonia/email-management",
  "europe/czechia/email-management",
  "europe/netherlands/email-management",
  "europe/united-kingdom/email-management",
  "europe/ireland/email-management",
  "europe/latvia/email-management",
  "europe/san-marino/email-management",
  "europe/slovenia/email-management",
  "europe/vatican-city/email-management",
  "europe/finland/email-management",
  "europe/slovakia/email-management",
  "europe/luxembourg/email-management",
  "europe/norway/email-management",
  "europe/poland/email-management",
  "europe/iceland/email-management",
  "europe/montenegro/email-management",
  "europe/bulgaria/email-management",
  "europe/ukraine/email-management",
  "europe/moldova/email-management",
  "europe/sweden/email-management",
  "europe/north-macedonia/email-management",
  "europe/liechtenstein/email-management",
  "europe/russia/email-management",
  "europe/spain/email-management",
  "europe/malta/email-management",
  "europe/serbia/email-management",
  "europe/portugal/email-management",
  "europe/hungary/email-management",
  "europe/albania/email-management",
  "europe/bosnia-and-herzegovina/email-management",
  "europe/germany/email-management",
  "europe/switzerland/email-management",
  "europe/belgium/email-management",
  "europe/italy/email-management",
  "europe/france/email-management",
  "europe/greece/email-management",
  "europe/andorra/email-management",
  "europe/belarus/email-management",
  "europe/romania/email-management",
  "europe/denmark/email-management",
  "virtual-assistant-for-saas-companies",
  "inksoft-support-services-usa",
  "bookkeeping-payroll-recordkeeping-support-usa",
  "packages",
  "best-webstore-customer-service-virtual-assistant-services-usa-canada",
  "shopify-assistant-support-coordinator-canada",
  "quickbooks-bookkeeping-setup-migration-usa",
  "blog/personal-assistant-business",
  "blog/freelance-va",
  "best-assistant-inventory-manager-job-description-services-usa-canada",
  "printavo-print-shop-order-setup-quoting-production-management-canada",
  "blog/personal-assistant-for-personal-life",
  "best-cortana-website-services-usa-canada",
  "blog/virtual-assistant-from-home",
  "inksoft-assistant-support-coordinator-canada",
  "printavo-shipping-labels-fulfillment-usa",
  "best-virtual-assistant-become-a-virtual-assistant-usa-canada",
  "blog/be-a-virtual-assistant-online",
  "virtual-assistant-lead-generation-crm-management-usa",
  "best-virtual-office-assistant-websites-services-usa-canada",
  "printavo-artwork-approval-usa",
  "blog/virtual-assistant-services-company",
  "blog/reva-virtual-assistant",
  "blog/virtualstafffinder",
  "blog/best-online-assistant",
  "blog/virtual-amazon-assistant",
  "blog/social-media-virtual-assistant-rates",
  "embroidery-store-management",
  "blog/hos-virtual-assistant",
  "virtual-assistant-for-coaches",
  "best-virtual-assistant-virtual-assistant-for-coaches-usa-canada",
  "blog/seek-virtual-assistant",
  "blog/visual-remote-assistant",
  "blog/worldwide101-virtual-assistant",
  "blog/easy-va-outsourcing",
  "blog/remote-real-estate-assistant",
  "blog/outsourced-doers-virtual-assistant",
  "blog/pepper-virtual-assistants",
  "blog/odesk-virtual-assistant",
  "blog/financial-virtual-assistant",
  "blog/weekend-virtual-assistant",
  "blog/va-va-virtual-assistant",
  "blog/become-a-personal-assistant-online",
  "blog/part-time-remote-assistant",
  "blog/samsung-virtual-assistant",
  "us/tennessee-tn-us",
  "us/north-carolina-nc-us/virtual-assistant-services",
  "us/south-carolina-sc-us/virtual-assistant-services",
  "us/new-hampshire-nh-us/virtual-assistant-services",
  "service-areas/new-brunswick/fredericton-ecommerce-virtual-assistant",
  "service-areas/ontario/london-ecommerce-virtual-assistant",
  "best-top-10-virtual-assistant-websites-services-usa-canada",
  "blog/woocommerce-inventory-order-management-guide"
];

function resolvePage(slug) {
  const candidates = [
    path.join(publicDir, slug, "index.html"),
    path.join(root, slug, "index.html"),
    path.join(publicDir, slug + ".html"),
    path.join(root, slug + ".html")
  ];
  return candidates.find(file => fs.existsSync(file) && fs.statSync(file).isFile()) || null;
}

function removeSectionContaining(html, marker) {
  let changed = false;
  let searchFrom = 0;
  while (true) {
    const markerIndex = html.indexOf(marker, searchFrom);
    if (markerIndex < 0) break;
    const start = html.lastIndexOf("<section", markerIndex);
    const end = html.indexOf("</section>", markerIndex);
    if (start < 0 || end < 0) {
      searchFrom = markerIndex + marker.length;
      continue;
    }
    html = html.slice(0, start) + html.slice(end + "</section>".length);
    changed = true;
    searchFrom = start;
  }
  return { html, changed };
}

function replaceSectionContaining(html, marker, replacement) {
  const markerIndex = html.indexOf(marker);
  if (markerIndex < 0) return { html, changed: false };
  const start = html.lastIndexOf("<section", markerIndex);
  const end = html.indexOf("</section>", markerIndex);
  if (start < 0 || end < 0) return { html, changed: false };
  return {
    html: html.slice(0, start) + replacement + html.slice(end + "</section>".length),
    changed: true
  };
}

function normalizeText(value) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function removeRepeatedMainParagraphs(html) {
  const mainStart = html.search(/<main\b/i);
  if (mainStart < 0) return { html, removed: 0 };
  const close = html.indexOf("</main>", mainStart);
  if (close < 0) return { html, removed: 0 };
  const main = html.slice(mainStart, close + 7);
  const seen = new Set();
  let removed = 0;
  const cleaned = main.replace(/<p\b[^>]*>[\s\S]*?<\/p>/gi, paragraph => {
    const normalized = normalizeText(paragraph);
    if (normalized.length < 100) return paragraph;
    if (seen.has(normalized)) {
      removed++;
      return "";
    }
    seen.add(normalized);
    return paragraph;
  });
  return { html: html.slice(0, mainStart) + cleaned + html.slice(close + 7), removed };
}

function improveGermanyEmailPage(html) {
  const title = "Email Management Services in Germany | FJX Studio";
  const description = "Remote email management for businesses serving Germany: inbox organization, inquiry triage, approved draft replies and follow-up tracking.";
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + title + "</title>");
  html = html.replace(/<meta name="description"[^>]*>/i, '<meta name="description" content="' + description + '">');
  html = html.replace(/<meta property="og:title"[^>]*>/i, '<meta property="og:title" content="' + title + '">');
  html = html.replace(/<meta property="og:description"[^>]*>/i, '<meta property="og:description" content="' + description + '">');
  html = html.replace(/<meta name="twitter:title"[^>]*>/i, '<meta name="twitter:title" content="' + title + '">');
  html = html.replace(/<meta name="twitter:description"[^>]*>/i, '<meta name="twitter:description" content="' + description + '">');

  html = removeSectionContaining(html, "Local Workflow Considerations for Germany").html;
  html = html.replace(/<p\b[^>]*>Primary search topic:[\s\S]*?<\/p>/i, "");

  const tools = [
    ["Microsoft 365 and Outlook", "Organize mailbox folders, shared-mailbox queues, priority rules and draft replies using your existing account permissions."],
    ["Google Workspace and Gmail", "Apply labels and filters, maintain follow-up lists and prepare approved drafts in the mailboxes your team assigns."],
    ["Microsoft Teams and Slack", "Route internal requests to the right owner and record decisions or escalations without treating chat as a substitute for mailbox approval."],
    ["Trello and task trackers", "Turn approved email actions into assigned tasks with owners, due dates and completion notes."]
  ];
  const platformSection = '<section class="section band"><div class="wrap"><h2>Email, Collaboration and Task Tools</h2>' +
    '<p class="muted">FJX Studio works in the tools your business already uses. Access is limited to the agreed mailboxes, folders, channels and task boards.</p>' +
    '<div class="grid">' + tools.map(([name, detail]) => '<article class="item"><h3>' + name + '</h3><p class="muted">' + detail + '</p></article>').join("") + '</div></div></section>';
  html = replaceSectionContaining(html, "Platforms and Tools Relevant to German Businesses", platformSection).html;

  const countryNote = '<p class="muted">FJX Studio provides remote email administration for businesses serving Germany. This page does not imply a local office or native-language response coverage. A fluent German-speaking reviewer designated by your business should approve customer-facing wording unless language coverage is separately confirmed.</p>';
  html = html.replace(/(messages involving contracts, legal issues, tax, complaints or sensitive customer data should be escalated to your designated staff\.<\/p>)/i, "$1" + countryNote);
  return html;
}

function improvePayrollPage(html) {
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    "<title>Payroll Bookkeeping and Recordkeeping Support in the United States | FJX Studio</title>"
  );
  html = html.replace(
    /Payroll Bookkeeping and Recordkeeping Support in United States/g,
    "Payroll Bookkeeping and Recordkeeping Support in the United States"
  );
  html = html.replace(
    /businesses serving customers in United States/g,
    "businesses serving customers in the United States"
  );
  html = html.replace(
    /Remote service for businesses serving customers in United States\./g,
    "Remote administrative support for businesses in the United States."
  );

  const processSection = '<section class="section band"><div class="wrap"><h2>How payroll recordkeeping support works</h2><div class="grid">' +
    '<article class="item"><h3>1. Confirm the source records</h3><p class="muted">Identify the payroll provider, pay-period reports, approved journal-entry format, bank records and the person responsible for review.</p></article>' +
    '<article class="item"><h3>2. Organize and prepare records</h3><p class="muted">File payroll summaries, enter client-approved figures into the designated accounting workflow, compare payroll withdrawals with source reports and maintain an exception list.</p></article>' +
    '<article class="item"><h3>3. Reconcile the handoff</h3><p class="muted">Provide the organized period records and unresolved differences to the owner, payroll provider or qualified accountant for review and sign-off.</p></article>' +
    '</div></div></section>';
  const process = replaceSectionContaining(html, "How FJX Studio supports your workflow", processSection);
  html = process.html;

  const faqSection = '<section class="section band"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' +
    '<article class="item"><h3>Can you organize payroll reports and records?</h3><p class="muted">Yes. FJX Studio can organize payroll summaries, pay-run reports, employer contribution records and supporting documents supplied by your payroll provider.</p></article>' +
    '<article class="item"><h3>Can you prepare payroll journal-entry information?</h3><p class="muted">We can format and enter figures from approved payroll reports using your accountant\'s or bookkeeper\'s instructions. The responsible professional reviews and approves the accounting treatment.</p></article>' +
    '<article class="item"><h3>Do you calculate payroll, taxes or employee deductions?</h3><p class="muted">No. Payroll calculations, tax treatment, filings, remittances and employment decisions remain with your payroll provider, employer and qualified advisers.</p></article>' +
    '<article class="item"><h3>Can you match payroll withdrawals to bank activity?</h3><p class="muted">We can compare supplied payroll reports with bank transactions, document matches and flag differences for the authorized reviewer.</p></article>' +
    '</div></div></section>';
  const faq = replaceSectionContaining(html, "Frequently asked questions", faqSection);
  html = faq.html;

  html = html.replace(
    /FJX Studio is an independent service provider\. Platform names are used only to identify the tools relevant to the requested services\.[\s\S]*?agreed for each project\./i,
    "FJX Studio provides administrative payroll recordkeeping support. Payroll calculations, tax filings, remittances, employment decisions and final accounting sign-off remain with your payroll provider, employer and qualified advisers."
  );
  return html;
}

function improveCoachServicePage(html) {
  const serviceSection = '<section class="section band"><div class="wrap"><h2>Virtual assistant support for coaching businesses</h2><p class="lead">Administrative support around the coaching program, while the coach retains responsibility for coaching, client outcomes and professional advice.</p><div class="grid">' +
    '<article class="item"><h3>Session scheduling and reminders</h3><p class="muted">Coordinate discovery calls, session calendars, rescheduling and reminders using the coach\'s approved availability and communication templates.</p></article>' +
    '<article class="item"><h3>Client onboarding and program access</h3><p class="muted">Maintain onboarding checklists, welcome materials, course access status and routine setup follow-ups without making suitability or coaching decisions.</p></article>' +
    '<article class="item"><h3>CRM and client record administration</h3><p class="muted">Update approved client details, pipeline stages, task notes and follow-up dates in the coach\'s designated CRM.</p></article>' +
    '<article class="item"><h3>Email and client communication</h3><p class="muted">Prepare routine scheduling and program-administration messages from approved templates; escalate sensitive concerns or requests for coaching advice.</p></article>' +
    '<article class="item"><h3>Course and content operations</h3><p class="muted">Upload coach-approved resources, organize lesson files, prepare newsletters and maintain a content calendar for review before publishing.</p></article>' +
    '<article class="item"><h3>Progress tracking and handoffs</h3><p class="muted">Maintain task lists, identify incomplete onboarding steps and provide a concise weekly summary of open items and decisions needed from the coach.</p></article>' +
    '</div></div></section>';
  html = replaceSectionContaining(html, "Virtual Assistant for Coaches services", serviceSection).html;

  const processSection = '<section class="section"><div class="wrap"><h2>How coaching-business administration is organized</h2><div class="grid">' +
    '<article class="item"><h3>1. Map the client journey</h3><p class="muted">Document inquiry, booking, onboarding, program access, session reminders and offboarding steps, including the system used at each stage.</p></article>' +
    '<article class="item"><h3>2. Agree privacy and decision boundaries</h3><p class="muted">Set client-data permissions, approved message templates, payment-status visibility and the issues that must go directly to the coach.</p></article>' +
    '<article class="item"><h3>3. Maintain the workflow</h3><p class="muted">Complete assigned administrative tasks, update the CRM and task tracker, and report exceptions or client concerns for the coach to resolve.</p></article>' +
    '</div></div></section>';
  html = replaceSectionContaining(html, "How FJX Studio supports your workflow", processSection).html;

  const faqSection = '<section class="section band"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' +
    '<article class="item"><h3>Can a virtual assistant coach my clients?</h3><p class="muted">No. FJX Studio provides administrative coordination only. Coaching, therapeutic services, professional advice and client-outcome decisions remain with the qualified practitioner.</p></article>' +
    '<article class="item"><h3>Can you manage session scheduling and onboarding?</h3><p class="muted">Yes. We can coordinate calendars, reminders, welcome materials, access checklists and routine follow-ups using your approved process.</p></article>' +
    '<article class="item"><h3>Can you manage client payments or refunds?</h3><p class="muted">We can organize payment-status information supplied by your system and route questions. Payment authorization, refunds and financial decisions remain with your authorized staff.</p></article>' +
    '<article class="item"><h3>How is client information protected?</h3><p class="muted">Use named accounts, least-privilege access, multifactor authentication and the privacy procedures approved by your business. Sensitive client concerns are escalated to the coach.</p></article>' +
    '</div></div></section>';
  html = replaceSectionContaining(html, "Frequently asked questions", faqSection).html;
  return html;
}

function improveWebstoreCustomerServicePage(html) {
  const serviceSection = '<section class="section band"><div class="wrap"><h2>Webstore customer support tasks</h2><p class="lead">Remote customer-service administration for online stores, using your helpdesk, order system and approved response policies.</p><div class="grid">' +
    '<article class="item"><h3>Inbox and ticket triage</h3><p class="muted">Sort email, live-chat and helpdesk requests by topic, urgency and order reference; assign each case to the right queue.</p></article>' +
    '<article class="item"><h3>Order status and delivery questions</h3><p class="muted">Check the order information and tracking details available to your team, prepare approved updates and flag delayed or missing shipments.</p></article>' +
    '<article class="item"><h3>Product and store questions</h3><p class="muted">Use approved product information to answer routine questions about sizes, options, availability and ordering steps; escalate unclear specifications.</p></article>' +
    '<article class="item"><h3>Returns and complaint coordination</h3><p class="muted">Record return or exchange requests, collect required details and route refund, replacement, policy and complaint decisions to authorized staff.</p></article>' +
    '<article class="item"><h3>Response templates and knowledge base</h3><p class="muted">Maintain client-approved replies, help articles and escalation notes so recurring questions receive consistent handling.</p></article>' +
    '<article class="item"><h3>Queue reporting and handoffs</h3><p class="muted">Track open cases, response status, recurring issues and unresolved exceptions in a shared support report.</p></article>' +
    '</div></div></section>';
  html = replaceSectionContaining(html, "what support can include", serviceSection).html;

  const processSection = '<section class="section band"><div class="wrap"><h2>How webstore customer support is organized</h2><div class="grid">' +
    '<article class="item"><h3>1. Set response rules</h3><p class="muted">Agree response windows, channels, tone, approved templates, customer-data access and the issues that must be escalated.</p></article>' +
    '<article class="item"><h3>2. Work from the order and helpdesk records</h3><p class="muted">Use the available order context, tracking data and customer history to categorize requests and prepare accurate, approved responses.</p></article>' +
    '<article class="item"><h3>3. Close or escalate each case</h3><p class="muted">Record the outcome, next owner and follow-up date. Refunds, compensation, policy exceptions and technical decisions stay with authorized staff.</p></article>' +
    '</div></div></section>';
  html = replaceSectionContaining(html, "A clear, repeatable operating process", processSection).html;

  const faqSection = '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' +
    '<article class="item"><h3>Which customer channels can you support?</h3><p class="muted">The scope can include assigned email inboxes, live chat and helpdesk queues where your platform and permissions support the workflow.</p></article>' +
    '<article class="item"><h3>Can you issue refunds or approve replacements?</h3><p class="muted">No. We can record requests and prepare the case for review. Refunds, replacements, credits and policy exceptions require your authorized approval.</p></article>' +
    '<article class="item"><h3>Can you answer product and order questions?</h3><p class="muted">Routine questions can be handled using current product information, order records and response templates supplied or approved by your team. Unclear or sensitive cases are escalated.</p></article>' +
    '<article class="item"><h3>How do you measure customer support quality?</h3><p class="muted">Useful measures include queue volume, response time against the agreed window, first-response accuracy, unresolved cases, repeat contacts and escalation completeness.</p></article>' +
    '</div><p class="muted">Coverage hours, response expectations, platform access and service levels are confirmed before work begins.</p></div></section>';
  html = replaceSectionContaining(html, "Frequently asked questions", faqSection).html;
  return html;
}

function improveSubmittedBlogPage(html, slug) {
  html = html.replace(/<section class="fjx-price-section">[\s\S]*?<\/section>/i, "");
  const isCareer = /freelance-va|virtual-assistant-from-home|be-a-virtual-assistant-online|become-a-personal-assistant-online|personal-assistant-business/.test(slug);
  const isProviderResearch = /reva-virtual-assistant|virtualstafffinder|hos-virtual-assistant|seek-virtual-assistant|worldwide101|easy-va-outsourcing|outsourced-doers|pepper-virtual-assistants|odesk-virtual-assistant|va-va-virtual-assistant/.test(slug);
  const isDeviceOrAi = /samsung-virtual-assistant/.test(slug);
  const isPersonalAssistance = /personal-assistant-for-personal-life/.test(slug);
  let heading = "Discuss Your Business Support Needs";
  let copy = "Need help with eCommerce operations or recurring business administration? Share your platform, task list and required workflow. FJX Studio provides scoped remote support for businesses serving the USA and Canada; deliverables and access permissions are agreed before work begins.";
  if (isCareer) {
    heading = "Looking for business support rather than a job listing?";
    copy = "This article provides general career guidance and is not a job vacancy or recruitment offer. If you run a business and need remote eCommerce or administrative support, share your task list and current workflow with FJX Studio.";
  } else if (isProviderResearch) {
    heading = "Need a different kind of remote support?";
    copy = "This article is an independent evaluation guide and does not imply affiliation with or endorsement of the named provider. If your business needs remote eCommerce or administrative support, share the tasks, platforms and approval process you want to delegate.";
  } else if (isDeviceOrAi) {
    heading = "Need remote business administration?";
    copy = "This article is informational and does not offer Samsung device support or product troubleshooting. FJX Studio provides remote eCommerce and business administration support; share your platform and task requirements if you need that separate service.";
  } else if (isPersonalAssistance) {
    heading = "Need business administration support?";
    copy = "This article discusses personal and household assistance. FJX Studio focuses on remote eCommerce and business administration for companies, not personal household or lifestyle assistance. Contact us only if you need support for a business workflow.";
  }
  const contact = '<section id="contact" class="contact-section"><div class="wrap"><div class="contact-intro"><div class="contact-kicker">FJX Studio · Remote support</div><h2>' + heading + '</h2><p>' + copy + '</p></div><div class="contact-grid"><a class="contact-card" href="mailto:sales@fjxstudio.com?subject=Business%20Support%20Inquiry%20-%20FJX%20Studio"><span class="contact-icon contact-icon-dark">@</span><h3>Email Us</h3><p>Send your project details and requirements to our team.</p><span class="contact-action">sales@fjxstudio.com</span></a><div class="contact-card contact-details"><span class="contact-icon">i</span><h3>Business Details</h3><p><strong>Email:</strong> sales@fjxstudio.com</p><p><strong>Markets:</strong> USA &amp; Canada</p></div></div></div></section>';
  const oldCopy = "Contact FJX Studio about virtual assistance, eCommerce operations or administrative support for businesses serving the USA and Canada.";
  const result = replaceSectionContaining(html, oldCopy, contact);
  html = result.html;
  return html;
}

function improveAssistantWebsiteGuidePage(html, slug) {
  const config = {
    "best-cortana-website-services-usa-canada": {
      title: "Cortana Website Searches: Product Support vs Website Administration | FJX Studio",
      h1: "Cortana Website Searches: Product Support or Website Administration?",
      description: "Clarify whether a Cortana website search means product information, account help or website administration, and understand which provider can address each need.",
      heading: "Need help maintaining your business website?",
      copy: "Share your website platform, the pages or content that need attention and the administrative tasks you want to delegate. FJX Studio can assess remote website-content and eCommerce administration work. We do not provide Microsoft Cortana product support, troubleshooting or integrations."
    },
    "best-virtual-office-assistant-websites-services-usa-canada": {
      title: "How to Evaluate Virtual Office Assistant Websites | FJX Studio",
      h1: "Evaluating Virtual Office Assistant Service Websites",
      description: "Compare virtual office assistant websites by office-administration scope, scheduling, inbox support, coverage, access controls and service continuity.",
      heading: "Need remote office administration support?",
      copy: "This guide provides an evaluation framework, not a tested provider ranking or endorsement. FJX Studio can assess remote eCommerce and business administration tasks such as inbox coordination, scheduling, records and follow-up tracking."
    },
    "best-top-10-virtual-assistant-websites-services-usa-canada": {
      title: "How to Compare Virtual Assistant Websites: A Shortlist Checklist | FJX Studio",
      h1: "How to Compare and Shortlist Virtual Assistant Websites",
      description: "A practical checklist for comparing virtual assistant websites by service model, task fit, security, coverage, pricing transparency and trial results.",
      heading: "Need remote business support?",
      copy: "This article explains how to evaluate provider websites; it is not a verified top-ten ranking, independent provider test or endorsement. If your business needs remote eCommerce or administrative support, share your task list and platform requirements with FJX Studio."
    }
  };
  const item = config[slug];
  if (!item) return html;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + item.title + "</title>");
  html = html.replace(/<meta name="description"[^>]*>/i, '<meta name="description" content="' + item.description + '">');
  html = html.replace(/<meta property="og:title"[^>]*>/i, '<meta property="og:title" content="' + item.title + '">');
  html = html.replace(/<meta property="og:description"[^>]*>/i, '<meta property="og:description" content="' + item.description + '">');
  html = html.replace(/<meta name="twitter:title"[^>]*>/i, '<meta name="twitter:title" content="' + item.title + '">');
  html = html.replace(/<meta name="twitter:description"[^>]*>/i, '<meta name="twitter:description" content="' + item.description + '">');
  html = html.replace(/<h1>[^<]*<\/h1>/i, "<h1>" + item.h1 + "</h1>");
  html = html.replace(/<section class="[^"]*price[^"]*"[^>]*>[\s\S]*?<\/section>/i, "");

  const contact = '<section id="contact" class="contact-section"><div class="wrap"><div class="contact-intro"><div class="contact-kicker">FJX Studio · Remote support</div><h2>' + item.heading + '</h2><p>' + item.copy + '</p></div><div class="contact-grid"><a class="contact-card" href="mailto:sales@fjxstudio.com?subject=Website%20and%20Business%20Support%20Inquiry%20-%20FJX%20Studio"><span class="contact-icon contact-icon-dark">@</span><h3>Email Us</h3><p>Send your project details and requirements to our team.</p><span class="contact-action">sales@fjxstudio.com</span></a><div class="contact-card contact-details"><span class="contact-icon">i</span><h3>Business Details</h3><p><strong>Email:</strong> sales@fjxstudio.com</p><p><strong>Markets:</strong> USA &amp; Canada</p></div></div></div></section>';
  const oldCopy = "Contact FJX Studio about virtual assistance, eCommerce operations or administrative support for businesses serving the USA and Canada.";
  html = replaceSectionContaining(html, oldCopy, contact).html;

  const schemaMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  if (schemaMatch) {
    try {
      const schema = JSON.parse(schemaMatch[1]);
      schema.headline = item.h1;
      schema.description = item.description;
      schema.dateModified = "2026-12-11";
      schema.mainEntityOfPage = "https://www.fjxstudio.com/" + slug + "/";
      html = html.replace(schemaMatch[0], '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>');
    } catch {
      // Leave the existing structured data intact if it cannot be parsed safely.
    }
  }
  return html;
}


function improveCareerLandingPage(html) {
  const title = "How to Become a Virtual Assistant: Skills, Portfolio and First Steps | FJX Studio";
  const description = "A practical career guide to becoming a virtual assistant, choosing a service niche, building tool skills, creating work samples and starting with a clearly scoped project.";
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + title + "</title>");
  html = html.replace(/<meta name="description"[^>]*>/i, '<meta name="description" content="' + description + '">');
  html = html.replace(/<meta property="og:title"[^>]*>/i, '<meta property="og:title" content="' + title + '">');
  html = html.replace(/<meta property="og:description"[^>]*>/i, '<meta property="og:description" content="' + description + '">');
  html = html.replace(/<meta name="twitter:title"[^>]*>/i, '<meta name="twitter:title" content="' + title + '">');
  html = html.replace(/<meta name="twitter:description"[^>]*>/i, '<meta name="twitter:description" content="' + description + '">');
  html = html.replace(/<h1>Best Become a Virtual Assistant for Businesses in the USA &amp; Canada<\/h1>/i, "<h1>How to Become a Virtual Assistant</h1>");
  html = html.replace(/<p class="lead">[\s\S]*?<\/p>/i, '<p class="lead">Build a practical remote-assistant career by choosing a focused service, learning the tools used for that work, preparing credible samples and setting clear client expectations. This page is career guidance, not a job vacancy or recruitment offer from FJX Studio.</p>');

  const careerSection = '<section class="section"><div class="wrap"><h2>Skills and work samples for a virtual assistant career</h2><p class="lead">Start with a small set of services you can demonstrate accurately. A focused offer is easier for a client to understand and easier for you to deliver consistently.</p><div class="grid">' +
    '<article class="item"><h3>Choose a service niche</h3><p class="muted">Select tasks such as spreadsheet cleanup, inbox organization, product data entry, calendar coordination, CRM updates or customer-support administration. Describe the result rather than claiming to do everything.</p></article>' +
    '<article class="item"><h3>Learn the relevant tools</h3><p class="muted">Practice the email, spreadsheet, calendar, task-management, eCommerce or CRM tools needed for your chosen service. Learn permissions, version history and safe file handling.</p></article>' +
    '<article class="item"><h3>Create a sample portfolio</h3><p class="muted">Use fictional data to show a cleaned spreadsheet, product listing, inbox triage plan, task tracker or documented procedure. Never publish confidential client work without permission.</p></article>' +
    '<article class="item"><h3>Communicate and manage deadlines</h3><p class="muted">Practice concise progress updates, asking clarifying questions, recording blockers and confirming when a task is complete.</p></article>' +
    '<article class="item"><h3>Set scope and client boundaries</h3><p class="muted">Agree deliverables, hours, revisions, payment terms, confidentiality, access permissions and which decisions require client approval.</p></article>' +
    '<article class="item"><h3>Protect client information</h3><p class="muted">Use named accounts, multifactor authentication and least-privilege access. Do not request or share primary passwords or authentication codes.</p></article>' +
    '</div></div></section>';
  html = replaceSectionContaining(html, "Become a Virtual Assistant services", careerSection).html;

  const planSection = '<section class="section band"><div class="wrap"><h2>A practical first-project plan</h2><div class="grid">' +
    '<article class="item"><h3>1. Define one service offer</h3><p class="muted">Write a short description of the task, the input you need, the output you will deliver and the tools you can use confidently.</p></article>' +
    '<article class="item"><h3>2. Prepare a small work sample</h3><p class="muted">Create a fictional example and a checklist that demonstrates accuracy, naming conventions, handoffs and quality checks.</p></article>' +
    '<article class="item"><h3>3. Start with a bounded paid task</h3><p class="muted">Agree a small scope, deadline, communication method and review process. Ask for feedback and improve your procedure before expanding the service.</p></article>' +
    '</div><p class="muted">This guide does not advertise current employment, guarantee client work or provide a professional certification.</p></div></section>';
  html = replaceSectionContaining(html, "How FJX Studio supports your workflow", planSection).html;

  const faqSection = '<section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">' +
    '<article class="item"><h3>Do I need experience to become a virtual assistant?</h3><p class="muted">You need demonstrable ability for the tasks you offer. Practice projects and honest work samples can help show basic competence, even when you are new to paid client work.</p></article>' +
    '<article class="item"><h3>Which skills should I learn first?</h3><p class="muted">Clear writing, spreadsheet accuracy, organization, deadline management, file handling and secure account practices are useful foundations. Add platform-specific skills based on your chosen niche.</p></article>' +
    '<article class="item"><h3>Should I offer every virtual assistant service?</h3><p class="muted">No. Start with a narrow set of tasks you can deliver well, then expand after building relevant experience and repeatable procedures.</p></article>' +
    '<article class="item"><h3>Is this a FJX Studio job listing?</h3><p class="muted">No. This page provides general career guidance and does not advertise a current vacancy or recruitment program.</p></article>' +
    '</div></div></section>';
  html = replaceSectionContaining(html, "Frequently asked questions", faqSection).html;

  html = html.replace(/<section class="[^"]*price[^"]*"[^>]*>[\s\S]*?<\/section>/i, "");
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    '<script type="application/ld+json">' + JSON.stringify({
      "@context":"https://schema.org",
      "@type":"Article",
      "headline":"How to Become a Virtual Assistant: Skills, Portfolio and First Steps",
      "description":description,
      "datePublished":"2026-11-23",
      "dateModified":"2026-12-11",
      "author":{"@type":"Organization","name":"FJX Studio"},
      "publisher":{"@type":"Organization","name":"FJX Studio"},
      "mainEntityOfPage":"https://www.fjxstudio.com/best-virtual-assistant-become-a-virtual-assistant-usa-canada/"
    }) + '</script>');
  return html;
}

function addInventoryRoleGuide(html) {
  if (html.includes("Inventory assistant manager: responsibilities and qualifications")) return html;
  const mainStart = html.search(/<main\b/i);
  const firstSectionEnd = html.indexOf("</section>", mainStart);
  if (mainStart < 0 || firstSectionEnd < 0) return html;
  const section = '<section class="section band"><div class="wrap"><h2>Inventory assistant manager: responsibilities and qualifications</h2>' +
    '<p class="lead">An inventory assistant manager supports the inventory lead by keeping stock records, replenishment information and routine team handoffs accurate. The role is administrative and operational; purchasing authority, supplier commitments and final stock policy remain with the business.</p>' +
    '<div class="grid">' +
    '<article class="item"><h3>Typical responsibilities</h3><p class="muted">Maintain SKU and product records, review stock reports, record approved adjustments, prepare cycle-count sheets, track expected receipts and organize low-stock or discrepancy follow-ups.</p></article>' +
    '<article class="item"><h3>Useful skills and tools</h3><p class="muted">Attention to detail, spreadsheet accuracy, clear written communication, organized documentation and familiarity with the business\'s inventory or eCommerce platform are useful foundations.</p></article>' +
    '<article class="item"><h3>Controls and approvals</h3><p class="muted">Use a documented source of truth, named account permissions and an approval trail. Escalate unexplained variances, write-offs, purchasing decisions and supplier disputes to the inventory manager.</p></article>' +
    '</div></div></section>';
  return html.slice(0, firstSectionEnd + "</section>".length) + section + html.slice(firstSectionEnd + "</section>".length);
}

let found = 0;
let missing = [];
let removedIllustrative = 0;
let removedRepeatedParagraphs = 0;
let changed = 0;

for (const slug of submittedPaths) {
  const file = resolvePage(slug);
  if (!file) {
    missing.push("/" + slug + "/");
    continue;
  }
  found++;
  let html = fs.readFileSync(file, "utf8");
  let dirty = false;

  for (const marker of ["ILLUSTRATIVE SERVICE", "Illustrative workflow for"]) {
    const result = removeSectionContaining(html, marker);
    html = result.html;
    if (result.changed) {
      removedIllustrative++;
      dirty = true;
    }
  }

  const deduped = removeRepeatedMainParagraphs(html);
  html = deduped.html;
  if (deduped.removed) {
    removedRepeatedParagraphs += deduped.removed;
    dirty = true;
  }

  if (slug === "europe/germany/email-management") {
    const next = improveGermanyEmailPage(html);
    if (next !== html) dirty = true;
    html = next;
  }

  if (slug === "bookkeeping-payroll-recordkeeping-support-usa") {
    const next = improvePayrollPage(html);
    if (next !== html) dirty = true;
    html = next;
  }

  if (slug === "best-virtual-assistant-virtual-assistant-for-coaches-usa-canada") {
    const next = improveCoachServicePage(html);
    if (next !== html) dirty = true;
    html = next;
  }

  if (slug === "best-webstore-customer-service-virtual-assistant-services-usa-canada") {
    const next = improveWebstoreCustomerServicePage(html);
    if (next !== html) dirty = true;
    html = next;
  }

  if (slug.startsWith("blog/")) {
    const next = improveSubmittedBlogPage(html, slug);
    if (next !== html) dirty = true;
    html = next;
  }

  if ([
    "best-cortana-website-services-usa-canada",
    "best-virtual-office-assistant-websites-services-usa-canada",
    "best-top-10-virtual-assistant-websites-services-usa-canada"
  ].includes(slug)) {
    const next = improveAssistantWebsiteGuidePage(html, slug);
    if (next !== html) dirty = true;
    html = next;
  }

  if (slug === "best-virtual-assistant-become-a-virtual-assistant-usa-canada") {
    const next = improveCareerLandingPage(html);
    if (next !== html) dirty = true;
    html = next;
  }

  if (slug === "best-assistant-inventory-manager-job-description-services-usa-canada") {
    const next = addInventoryRoleGuide(html);
    if (next !== html) dirty = true;
    html = next;
  }

  if (dirty) {
    fs.writeFileSync(file, html, "utf8");
    changed++;
  }
}

console.log("[submitted-content-quality] " + JSON.stringify({
  submittedUrls: submittedPaths.length,
  pagesFound: found,
  pagesMissing: missing.length,
  pagesChanged: changed,
  illustrativeSectionsRemoved: removedIllustrative,
  repeatedMainParagraphsRemoved: removedRepeatedParagraphs,
  missingExamples: missing.slice(0, 12)
}));
