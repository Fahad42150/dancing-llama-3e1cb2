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

  if (slug === "bookkeeping-payroll-recordkeeping-support-usa") {
    const next = improvePayrollPage(html);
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
