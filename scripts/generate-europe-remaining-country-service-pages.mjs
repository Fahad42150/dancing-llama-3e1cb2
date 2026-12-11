import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("public");
const ORIGIN = "https://www.fjxstudio.com";
const SERVICES_DIR = path.join(ROOT, "services", "index.html");
const SITEMAP = path.join(ROOT, "sitemap.xml");

const countries = [
  ["Albania","albania","Albanian","Shopify, WooCommerce, Amazon, eBay, local courier and payment workflows","menaxhim e-commerce;asistent virtual;menaxhim i dyqanit online","EUR and ALL pricing records, Albanian-language product fields and local delivery handoffs"],
  ["Andorra","andorra","Catalan, Spanish and French","Shopify, WooCommerce, Amazon, eBay and cross-border EU marketplace workflows","gestió del comerç electrònic;asistent virtual;gestión de tienda online","EUR pricing, Catalan, Spanish and French content variants, and cross-border fulfilment coordination"],
  ["Austria","austria","German","Shopify, WooCommerce, Amazon.at, willhaben, OTTO and Austrian Post workflows","E-Commerce Betreuung;Onlineshop Verwaltung;virtuelle Assistenz","German-language product records, EUR pricing, Austrian delivery workflows and marketplace-specific listing fields"],
  ["Belarus","belarus","Belarusian and Russian","Shopify, WooCommerce, local marketplace and client-approved payment or delivery tools","управление интернет-магазином;электронная коммерция;виртуальный помощник","Local-language catalog fields, currency and delivery records supplied by the client, and platform availability checks"],
  ["Belgium","belgium","Dutch, French and German","Shopify, WooCommerce, Amazon.com.be, bol, Magento and bpost workflows","beheer webshop;gestion e-commerce;virtuele assistent;assistant virtuel","Dutch- and French-language storefront variants, EUR records, Belgian delivery options and multilingual customer-message routing"],
  ["Bosnia and Herzegovina","bosnia-and-herzegovina","Bosnian, Croatian and Serbian","Shopify, WooCommerce, regional marketplaces, local courier and payment workflows","upravljanje web trgovinom;e-trgovina;virtualni asistent","Local-language product data, BAM and EUR source records where applicable, and regional delivery coordination"],
  ["Bulgaria","bulgaria","Bulgarian","Shopify, WooCommerce, eMAG, OLX, local courier and payment workflows","управление на онлайн магазин;електронна търговия;виртуален асистент","Bulgarian-language product fields, BGN and EUR transition-aware source records, and local courier status coordination"],
  ["Croatia","croatia","Croatian","Shopify, WooCommerce, eKupi, Njuškalo, Amazon and local courier workflows","upravljanje web trgovinom;upravljanje e-trgovinom;virtualni asistent","Croatian-language catalog records, EUR pricing, local delivery status fields and marketplace listing requirements"],
  ["Czechia","czechia","Czech","Shopify, WooCommerce, Shoptet, Heureka, Alza, Zásilkovna and Balíkovna workflows","správa e-shopu;správa produktového katalogu;virtuální asistent","Czech-language product attributes, CZK and EUR source records, local comparison-shopping feeds and parcel handoffs"],
  ["Denmark","denmark","Danish","Shopify, WooCommerce, Amazon, PriceRunner, eBay and PostNord workflows","webshop administration;produktkatalog administration;virtuel assistent","Danish-language product content, DKK and EUR source records, Nordic delivery workflows and local marketplace data"],
  ["Estonia","estonia","Estonian","Shopify, WooCommerce, Kaup24, Hansapost, Amazon and Omniva workflows","e-poe haldamine;e-kaubandus;virtuaalne assistent","Estonian-language product data, EUR pricing, parcel-locker delivery status and Baltic marketplace workflows"],
  ["Finland","finland","Finnish and Swedish","Shopify, WooCommerce, Verkkokauppa.com, Tori, Amazon and Posti workflows","verkkokaupan hallinta;tuotetietojen hallinta;virtuaaliassistentti","Finnish- and Swedish-language catalog variants, EUR pricing, Posti delivery statuses and Nordic customer-service queues"],
  ["Greece","greece","Greek","Shopify, WooCommerce, Skroutz, BestPrice, Public and ACS workflows","διαχείριση ηλεκτρονικού καταστήματος;διαχείριση προϊόντων;εικονικός βοηθός","Greek-language product fields, EUR pricing, local comparison-shopping feeds and courier status coordination"],
  ["Hungary","hungary","Hungarian","Shopify, WooCommerce, Árukereső, eMAG, Jófogás and Foxpost workflows","webáruház kezelés;termékkatalógus kezelés;virtuális asszisztens","Hungarian-language product records, HUF and EUR source values, parcel-locker updates and local marketplace listing fields"],
  ["Iceland","iceland","Icelandic","Shopify, WooCommerce, local retail platforms, Amazon and Íslandspóstur workflows","rekstur netverslunar;vöruskrárstjórnun;raðaðstoð","Icelandic-language catalog fields, ISK and EUR source records, import-related product data and local delivery handoffs"],
  ["Ireland","ireland","English and Irish","Shopify, WooCommerce, Amazon.ie, eBay, Etsy, An Post and DPD workflows","ecommerce management Ireland;online shop management;virtual assistant services","English-language product records, EUR pricing, Irish delivery workflows and marketplace operations for local and cross-border sales"],
  ["Italy","italy","Italian","Shopify, WooCommerce, Amazon.it, eBay.it, ePrice, Subito and Poste Italiane workflows","gestione e-commerce;gestione catalogo prodotti;assistente virtuale","Italian-language product data, EUR pricing, marketplace listing attributes and local carrier status coordination"],
  ["Latvia","latvia","Latvian","Shopify, WooCommerce, 220.lv, 1a.lv, Amazon and Omniva workflows","interneta veikala pārvaldība;e-komercija;virtuālais asistents","Latvian-language catalog fields, EUR pricing, parcel-locker delivery records and Baltic marketplace administration"],
  ["Liechtenstein","liechtenstein","German","Shopify, WooCommerce, Amazon, Swiss marketplaces and Swiss Post workflows","E-Commerce Betreuung;Onlineshop Verwaltung;virtuelle Assistenz","German-language product data, CHF and EUR source records, cross-border customs documentation supplied by the client and Swiss delivery handoffs"],
  ["Lithuania","lithuania","Lithuanian","Shopify, WooCommerce, Pigu.lt, Varle.lt, Amazon and Omniva workflows","internetinės parduotuvės valdymas;el. prekyba;virtualus asistentas","Lithuanian-language catalog data, EUR pricing, parcel-locker updates and Baltic marketplace workflows"],
  ["Luxembourg","luxembourg","French, German and Luxembourgish","Shopify, WooCommerce, Amazon, Cdiscount, eBay and Post Luxembourg workflows","gestion e-commerce;E-Commerce Betreuung;gestion boutique en ligne","Multilingual French- and German-language content, EUR pricing and cross-border Benelux delivery coordination"],
  ["Malta","malta","Maltese and English","Shopify, WooCommerce, Amazon, eBay, local retail platforms and MaltaPost workflows","ġestjoni tal-kummerċ elettroniku;ecommerce management;assistent virtwali","Maltese- and English-language product content, EUR pricing, island delivery information and imported-product catalog records"],
  ["Moldova","moldova","Romanian and Russian","Shopify, WooCommerce, local marketplaces, courier and payment workflows","administrare magazin online;gestionare comerț electronic;asistent virtual","Romanian- and Russian-language product data, MDL and EUR source records and local courier handoffs"],
  ["Monaco","monaco","French","Shopify, WooCommerce, Amazon, Cdiscount, eBay and French Riviera delivery workflows","gestion e-commerce;gestion boutique en ligne;assistant virtuel","French-language product records, EUR pricing and cross-border fulfilment coordination with nearby French and Italian markets"],
  ["Montenegro","montenegro","Montenegrin, Serbian and English","Shopify, WooCommerce, regional marketplaces, local courier and payment workflows","upravljanje internet prodavnicom;e-trgovina;virtuelni asistent","Local-language catalog records, EUR pricing and regional delivery and payment administration"],
  ["Netherlands","netherlands","Dutch","Shopify, WooCommerce, bol, Amazon.nl, Marktplaats, Lightspeed and PostNL workflows","webshopbeheer;productgegevens beheren;virtuele assistent","Dutch-language product data, EUR pricing, bol and marketplace listing fields, and PostNL delivery-status coordination"],
  ["North Macedonia","north-macedonia","Macedonian and Albanian","Shopify, WooCommerce, regional marketplaces, local courier and payment workflows","управување со веб-продавница;е-трговија;виртуелен асистент","Macedonian- and Albanian-language catalog fields, MKD and EUR source records and regional delivery coordination"],
  ["Norway","norway","Norwegian","Shopify, WooCommerce, FINN, Prisjakt, Amazon and Posten workflows","nettbutikk administrasjon;produktkatalog;virtuell assistent","Norwegian-language product data, NOK and EUR source records, local delivery workflows and marketplace listing requirements"],
  ["Poland","poland","Polish","Shopify, WooCommerce, Allegro, Empik, Ceneo, BaseLinker, InPost and DPD workflows","obsługa sklepu internetowego;zarządzanie katalogiem produktów;wirtualna asystentka","Polish-language product data, PLN and EUR source records, Allegro listing fields, InPost parcel-locker updates and order handoffs"],
  ["Portugal","portugal","Portuguese","Shopify, WooCommerce, Worten, FNAC, OLX, Amazon.es and CTT workflows","gestão de loja online;gestão de catálogo de produtos;assistente virtual","Portuguese-language catalog fields, EUR pricing, Worten and FNAC listing workflows and CTT delivery coordination"],
  ["Romania","romania","Romanian","Shopify, WooCommerce, eMAG, Altex, OLX, SmartBill and Fan Courier workflows","administrare magazin online;management e-commerce;asistent virtual","Romanian-language product data, RON and EUR source records, eMAG listing attributes and local courier status updates"],
  ["Russia","russia","Russian","Shopify where available, WooCommerce, Ozon, Wildberries, Yandex Market and client-approved local systems","управление интернет-магазином;управление каталогом товаров;виртуальный помощник","Russian-language product fields, RUB and client-supplied currency records, marketplace-specific listing requirements and availability checks for each tool"],
  ["San Marino","san-marino","Italian","Shopify, WooCommerce, Amazon.it, eBay.it and Italian carrier workflows","gestione e-commerce;gestione negozio online;assistente virtuale","Italian-language catalog records, EUR pricing and cross-border delivery coordination with Italian service providers"],
  ["Serbia","serbia","Serbian","Shopify, WooCommerce, Ananas, KupujemProdajem, eMAG regional tools and Post Express workflows","upravljanje internet prodavnicom;e-trgovina;virtuelni asistent","Serbian-language product data, RSD and EUR source records, marketplace listing fields and local courier coordination"],
  ["Slovakia","slovakia","Slovak","Shopify, WooCommerce, Heureka, Alza, Mall, Packeta and Slovak Post workflows","správa e-shopu;správa produktového katalógu;virtuálny asistent","Slovak-language product fields, EUR pricing, comparison-shopping feeds and parcel-pickup delivery status"],
  ["Slovenia","slovenia","Slovenian","Shopify, WooCommerce, Mimovrste, Ceneje, Amazon and Pošta Slovenije workflows","upravljanje spletne trgovine;upravljanje kataloga izdelkov;virtualni asistent","Slovenian-language product data, EUR pricing, local comparison-shopping feeds and delivery handoffs"],
  ["Spain","spain","Spanish, Catalan, Basque and Galician","Shopify, WooCommerce, Amazon.es, Miravia, El Corte Inglés, PcComponentes and Correos workflows","gestión de tienda online;gestión de catálogo de productos;asistente virtual","Spanish-language product fields with regional language variants where supplied, EUR pricing, marketplace listing rules and Correos delivery updates"],
  ["Sweden","sweden","Swedish","Shopify, WooCommerce, CDON, Amazon.se, Prisjakt, Klarna and PostNord workflows","hantering av webbutik;produkthantering;virtuell assistent","Swedish-language product records, SEK and EUR source values, Klarna-related administrative records and PostNord delivery status"],
  ["Switzerland","switzerland","German, French and Italian","Shopify, WooCommerce, Galaxus, Digitec, Ricardo, Brack and Swiss Post workflows","E-Commerce Betreuung;gestion e-commerce;gestione e-commerce;virtuelle Assistenz","German-, French- and Italian-language catalog variants, CHF pricing, Swiss marketplace listing fields and cross-border customs data supplied by the client"],
  ["Ukraine","ukraine","Ukrainian","Shopify, WooCommerce, Rozetka, Prom.ua, Epicentr and Nova Poshta workflows","управління інтернет-магазином;електронна комерція;віртуальний асистент","Ukrainian-language product records, UAH and EUR source values, marketplace listing fields and Nova Poshta delivery-status coordination"],
  ["United Kingdom","united-kingdom","English","Shopify, WooCommerce, Amazon.co.uk, eBay, Etsy, TikTok Shop, Royal Mail and Evri workflows","ecommerce management UK;product catalogue management;virtual assistant services","UK English product records, GBP pricing, UK marketplace listing fields, VAT-related source data supplied by the client and domestic carrier updates"],
  ["Vatican City","vatican-city","Italian","Shopify, WooCommerce, Amazon.it, eBay.it and Italian-language retail workflows","gestione e-commerce;gestione catalogo prodotti;assistente virtuale","Italian-language product information, EUR pricing and cross-border fulfilment workflows coordinated through Italian service providers"]
].map(([name, slug, language, platforms, terms, context]) => ({
  name, slug, language, adjective: language.split(" and ")[0].split(",")[0], platforms, terms: terms.split(";"), context
}));

const serviceNames = {
  "ecommerce-management": "E-commerce Management",
  "product-catalog-management": "Product Catalog Management",
  "order-management": "Order Management",
  "online-store-management": "Online Store Management",
  "ecommerce-virtual-assistant": "E-commerce Virtual Assistant",
  "freelance-ecommerce-services": "Freelance E-commerce Services",
  "social-media-management": "Social Media Management",
  "bookkeeping-services": "Bookkeeping Services",
  "accounting-support": "Accounting Support",
  "inventory-updates": "Inventory Updates",
  "inventory-management-support": "Inventory Management Support",
  "email-management": "Email Management",
  "general-virtual-assistant": "General Virtual Assistant"
};
const slugs = Object.keys(serviceNames);
const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const replaceAllLiteral = (value, from, to) => value.split(from).join(to);

function localizePageOriginal(source, country, serviceSlug) {
  const service = serviceNames[serviceSlug];
  const canonical = ORIGIN + "/europe/" + country.slug + "/" + serviceSlug + "/";
  let html = source;

  const replacements = [
    ["English businesses", "businesses in " + country.name],
    ["English online shops", "online shops in " + country.name],
    ["English market", country.name + " market"],
    ["German online retailers", "online retailers in " + country.name],
    ["German businesses", "businesses in " + country.name],
    ["German-market", country.name + " market"],
    ["German-language", "country-specific"],
    ["German language", "the language used by your team"],
    ["Can you handle German customer correspondence?", "Can you help organize customer correspondence for businesses serving " + country.name + "?"],
    ["Native German", "Native-language"],
    ["German-speaking team member", "qualified language reviewer"],
    ["Germany (remote support)", country.name + " (remote support)"],
    ["Germany", country.name],
    ["German", country.adjective],
    ["Deutschland", country.name]
  ];
  for (const [from, to] of replacements) html = replaceAllLiteral(html, from, to);

  // Remove Germany-only systems and replace them with tools relevant to the target market.
  const localPlatforms = country.platforms;
  const replacementPlatform = country.platforms.split(",")[0].trim();
  for (const brand of ["Shopware","OTTO Market","Kaufland.de","Billbee","JTL-Wawi","plentymarkets","Xentral","willhaben","eBay.de","Amazon.de"]) {
    html = replaceAllLiteral(html, brand, replacementPlatform);
  }

  const title = service + " Services in " + country.name + " | FJX Studio";
  const description = "Remote " + service.toLowerCase() + " support for businesses in " + country.name + ". " +
    service + ", e-commerce administration and virtual business support using your existing platforms and approved workflows.";
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + esc(title) + "</title>");
  html = html.replace(/<meta name="description" content="[^"]*">/i, '<meta name="description" content="' + esc(description) + '">');
  html = html.replace(/<meta property="og:title" content="[^"]*">/i, '<meta property="og:title" content="' + esc(title) + '">');
  html = html.replace(/<meta property="og:description" content="[^"]*">/i, '<meta property="og:description" content="' + esc(description) + '">');
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/i, '<meta name="twitter:title" content="' + esc(title) + '">');
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/i, '<meta name="twitter:description" content="' + esc(description) + '">');
  html = html.replace(/<link rel="canonical" href="[^"]*">/i, '<link rel="canonical" href="' + canonical + '">');
  html = html.replace(/<meta property="og:url" content="[^"]*">/i, '<meta property="og:url" content="' + canonical + '">');

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service + " in " + country.name,
    "serviceType": service,
    "description": description,
    "url": canonical,
    "provider": {"@type":"ProfessionalService","name":"FJX Studio","url":ORIGIN + "/"},
    "areaServed": {"@type":"Country","name":country.name}
  };
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
    '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>');

  const terms = country.terms.map(term => esc(term + " " + country.name)).join(" · ");
  const platformCards = localPlatforms.split(",").map(name => name.trim()).filter(Boolean);
  const platformSection = '<section class="section band"><div class="wrap"><h2>Platforms and Tools for Businesses in ' + esc(country.name) + '</h2>' +
    '<p class="muted">We can work within the store and marketplace accounts your business already uses. The agreed task list depends on your subscription, account permissions and available platform features.</p>' +
    '<div class="grid">' + platformCards.map(name => '<article class="item"><h3>' + esc(name) + '</h3><p class="muted">Administrative support for approved product, catalog, order or storefront tasks in your existing ' + esc(name) + ' account.</p></article>').join("") + '</div></div></section>';
  html = html.replace(/<section class="section band"><div class="wrap"><h2>Platforms and Tools Relevant to German Businesses<\/h2>[\s\S]*?<\/section>/i, platformSection);
  const localSection = '<section class="section band" aria-label="Local operating context"><div class="wrap">' +
    '<h2>Local e-commerce workflows in ' + esc(country.name) + '</h2>' +
    '<p class="muted">' + esc(country.context) + '</p>' +
    '<p class="muted">FJX Studio provides remote administrative support. We work from information and instructions supplied by your team; legal, tax, payment, regulatory and commercial decisions remain with your business and its qualified advisers.</p>' +
    '</div></section>';
  html = html.replace(/<\/main>/i, localSection + "</main>");
  html = html.replace(/href="\/europe\/germany\//g, 'href="/europe/' + country.slug + '/');
  html = html.replace(/Explore Other FJX Studio Services in Germany/g, "Explore Other FJX Studio Services in " + country.name);
  html = html.replace(/Explore individual FJX Studio service pages for German-market e-commerce operations, bookkeeping administration, social media and virtual assistant support\./g,
    "Explore individual FJX Studio service pages for e-commerce operations, bookkeeping administration, social media and virtual assistant support in " + country.name + ".");
  html = html.replace(/<html lang="en">/i, '<html lang="en">');
  return html;
}


const targetEmailCountries = new Set([
  "estonia","czechia","netherlands","united-kingdom","ireland","latvia","san-marino","slovenia",
  "vatican-city","finland","slovakia","luxembourg","norway","poland","iceland","montenegro",
  "bulgaria","ukraine","moldova","sweden","north-macedonia","liechtenstein","russia","spain",
  "malta","serbia","portugal","hungary","albania","bosnia-and-herzegovina","switzerland",
  "belgium","italy","france","greece","andorra","belarus","romania","denmark"
]);

function removeSectionContaining(html, marker) {
  const markerIndex = html.indexOf(marker);
  if (markerIndex < 0) return html;
  const start = html.lastIndexOf("<section", markerIndex);
  const end = html.indexOf("</section>", markerIndex);
  if (start < 0 || end < 0) return html;
  return html.slice(0, start) + html.slice(end + "</section>".length);
}


function localizePage(source, country, serviceSlug) {
  if (serviceSlug !== "email-management" || !targetEmailCountries.has(country.slug)) {
    return localizePageOriginal(source, country, serviceSlug);
  }
  const service = serviceNames[serviceSlug];
  const canonical = ORIGIN + "/europe/" + country.slug + "/" + serviceSlug + "/";
  let html = source;

  const replacements = [
    ["English businesses", "businesses serving " + country.name],
    ["English online shops", "online shops serving " + country.name],
    ["English market", country.name + " market"],
    ["German online retailers", "online retailers serving " + country.name],
    ["German businesses", "businesses serving " + country.name],
    ["German-market", country.name + " market"],
    ["Germany (remote support)", country.name + " (remote support)"],
    ["Germany", country.name],
    ["German", country.adjective],
    ["Deutschland", country.name]
  ];
  for (const [from, to] of replacements) html = replaceAllLiteral(html, from, to);

  // Remove Germany-only examples rather than silently relabeling them as local platforms.
  for (const [brand, neutral] of [
    ["OTTO Market", "your existing marketplace"],
    ["Kaufland.de", "your existing marketplace"],
    ["Billbee", "your existing order-management tool"],
    ["JTL-Wawi", "your existing inventory system"],
    ["plentymarkets", "your existing commerce platform"],
    ["Xentral", "your existing operations system"],
    ["willhaben", "your existing marketplace"],
    ["eBay.de", "eBay"],
    ["Amazon.de", "Amazon"]
  ]) html = replaceAllLiteral(html, brand, neutral);

  const title = service + " Services in " + country.name + " | FJX Studio";
  const description = serviceSlug === "email-management"
    ? "Remote email management for businesses serving " + country.name + ": inbox organization, inquiry triage, approved draft replies and follow-up tracking."
    : "Remote " + service.toLowerCase() + " support for businesses serving " + country.name + ", with agreed tasks, platform permissions and client-approved workflows.";
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + esc(title) + "</title>");
  html = html.replace(/<meta name="description" content="[^"]*">/i, '<meta name="description" content="' + esc(description) + '">');
  html = html.replace(/<meta property="og:title" content="[^"]*">/i, '<meta property="og:title" content="' + esc(title) + '">');
  html = html.replace(/<meta property="og:description" content="[^"]*">/i, '<meta property="og:description" content="' + esc(description) + '">');
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/i, '<meta name="twitter:title" content="' + esc(title) + '">');
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/i, '<meta name="twitter:description" content="' + esc(description) + '">');
  html = html.replace(/<link rel="canonical" href="[^"]*">/i, '<link rel="canonical" href="' + canonical + '">');
  html = html.replace(/<meta property="og:url" content="[^"]*">/i, '<meta property="og:url" content="' + canonical + '">');

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service + " in " + country.name,
    "serviceType": service,
    "description": description,
    "url": canonical,
    "provider": {"@type":"ProfessionalService","name":"FJX Studio","url":ORIGIN + "/"},
    "areaServed": {"@type":"Country","name":country.name}
  };
  html = html.replace(/<script type="application\/ld\\+json">[\s\S]*?<\/script>/i,
    '<script type="application/ld+json">' + JSON.stringify(schema) + '</script>');

  if (serviceSlug === "email-management") {
    const tools = [
      ["Microsoft 365 and Outlook", "Organize mailbox folders, shared-mailbox queues, priority rules and draft replies using your existing account permissions."],
      ["Google Workspace and Gmail", "Apply labels and filters, maintain follow-up lists and prepare approved drafts in the mailboxes your team assigns."],
      ["Microsoft Teams and Slack", "Route internal requests to the right owner and record decisions or escalations without treating chat as a substitute for mailbox approval."],
      ["Trello and task trackers", "Turn approved email actions into assigned tasks with owners, due dates and completion notes."]
    ];
    const platformSection = '<section class="section band"><div class="wrap"><h2>Email, Collaboration and Task Tools</h2>' +
      '<p class="muted">FJX Studio works in the tools your business already uses. Access is limited to the agreed mailboxes, folders, channels and task boards.</p>' +
      '<div class="grid">' + tools.map(([name, detail]) => '<article class="item"><h3>' + esc(name) + '</h3><p class="muted">' + esc(detail) + '</p></article>').join("") + '</div></div></section>';
    html = html.replace(/<section class="section band"><div class="wrap"><h2>Platforms and Tools Relevant to [^<]*<\/h2>[\s\S]*?<\/section>/i, platformSection);
  }

  // Remove the duplicated localized block and the appended duplicate local-context block.
  html = removeSectionContaining(html, "Local Workflow Considerations for " + country.name);
  html = removeSectionContaining(html, "Local e-commerce workflows in " + country.name);
  const countryNote = '<p class="muted">FJX Studio provides remote email administration for businesses serving ' + esc(country.name) + '. This page does not imply a local office or native-language response coverage. A fluent reviewer designated by your business should approve customer-facing wording unless language coverage is separately confirmed.</p>';
  html = html.replace(/(messages involving contracts, legal issues, tax, complaints or sensitive customer data should be escalated to your designated staff\.<\/p>)/i, "$1" + countryNote);
  html = html.replace(/<p\b[^>]*>Primary search topic:[\s\S]*?<\/p>/i, "");

  // Remove generic, non-evidential filler that was repeated on unrelated country pages.
  html = removeSectionContaining(html, "ILLUSTRATIVE SERVICE");
  html = replaceAllLiteral(html, "Let's Build Your Store Together", serviceSlug === "email-management" ? "Discuss Your Email Management Workflow" : "Discuss Your " + service + " Workflow");
  html = replaceAllLiteral(html,
    "Tell us which platform you use, the store tasks you want to delegate and your expected workflow. Contact FJX Studio about InkSoft store management, product catalog updates or eCommerce operations support for businesses serving the USA and Canada.",
    "Tell us about your " + service.toLowerCase() + " requirements, the tools your team uses and the tasks you want to delegate. Contact FJX Studio about remote " + service.toLowerCase() + " support for businesses serving " + country.name + "."
  );
  html = replaceAllLiteral(html, "Explore Other FJX Studio Services in Germany", "Explore Other FJX Studio Services for " + country.name);
  html = replaceAllLiteral(html, "Explore individual FJX Studio service pages for German-market e-commerce operations, bookkeeping administration, social media and virtual assistant support.", "Explore related remote e-commerce and business administration services available to businesses serving " + country.name + ".");
  html = html.replace(/href="\/europe\/germany\//g, 'href="/europe/' + country.slug + '/');
  return html;
}

function addDirectorySection(directory, country) {
  const id = "fjx-europe-" + country.slug + "-service-cards";
  if (directory.includes('id="' + id + '"')) return directory;
  const cards = slugs.map(slug => '<a class="service-card" href="/europe/' + country.slug + '/' + slug + '/"><span>' +
    esc(serviceNames[slug] + " in " + country.name) + '</span><span class="arrow" aria-hidden="true">→</span></a>').join("");
  const section = '<section id="' + id + '" class="section band"><div class="wrap"><p class="eyebrow">European service pages</p>' +
    '<h2>Remote Services for Businesses in ' + esc(country.name) + '</h2>' +
    '<p class="lead">Explore FJX Studio remote e-commerce, bookkeeping administration, social media and virtual assistant services for businesses operating in ' + esc(country.name) + '.</p>' +
    '<div class="grid">' + cards + '</div></div></section>';
  return directory.replace(/<\/main>/i, section + "\n</main>");
}

if (!fs.existsSync(SERVICES_DIR) || !fs.existsSync(SITEMAP)) throw new Error("Missing services directory or sitemap.");
const directoryOriginal = fs.readFileSync(SERVICES_DIR, "utf8");
let directory = directoryOriginal;
let sitemap = fs.readFileSync(SITEMAP, "utf8");
const today = new Date().toISOString().slice(0, 10);
let generated = 0;

for (const country of countries) {
  for (const slug of slugs) {
    const sourcePath = path.join(ROOT, "europe", "germany", slug, "index.html");
    if (!fs.existsSync(sourcePath)) throw new Error("Missing Germany reference page: " + sourcePath);
    const source = fs.readFileSync(sourcePath, "utf8");
    const destination = path.join(ROOT, "europe", country.slug, slug, "index.html");
    fs.mkdirSync(path.dirname(destination), {recursive:true});
    fs.writeFileSync(destination, localizePage(source, country, slug), "utf8");
    const loc = ORIGIN + "/europe/" + country.slug + "/" + slug + "/";
    if (!sitemap.includes("<loc>" + loc + "</loc>")) {
      sitemap = sitemap.replace("</urlset>", '<url><loc>' + loc + '</loc><lastmod>' + today + '</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>\n</urlset>');
    }
    generated++;
  }
  directory = addDirectorySection(directory, country);
}

fs.writeFileSync(SERVICES_DIR, directory, "utf8");
fs.writeFileSync(SITEMAP, sitemap, "utf8");
console.log("[europe-remaining-country-service-pages] Generated " + generated + " pages across " + countries.length + " European countries.");
