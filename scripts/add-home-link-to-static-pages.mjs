import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const BOOK_NOW = 'https://calendar.app.google/S23mhjJCcXo7M2HE7';

const STYLE = `
.fjx-global-header{position:fixed;top:0;left:0;right:0;z-index:1000;background:rgba(255,255,255,.94);border-bottom:1px solid #e8ece5;backdrop-filter:blur(14px);font-family:Inter,Arial,sans-serif}body{padding-top:76px}html{scroll-behavior:smooth}section[id]{scroll-margin-top:100px}
.fjx-global-header *,.fjx-global-footer *,.fjx-global-section *{box-sizing:border-box}
.fjx-global-header-inner{width:min(1280px,calc(100% - 48px));min-height:76px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:24px}
.fjx-global-brand,.fjx-global-footer-brand{display:inline-flex;align-items:center;gap:9px;color:#202326;text-decoration:none;font-weight:850;font-size:20px;white-space:nowrap}
.fjx-global-brand-mark{display:inline-flex;width:36px;height:36px;align-items:center;justify-content:center;border-radius:12px;background:#b7e43b;color:#202326;font-size:14px;font-weight:900;letter-spacing:-.04em}
.fjx-global-brand span:last-child,.fjx-global-footer-brand span:last-child{color:#638d2c}
.fjx-global-nav{display:flex;align-items:center;justify-content:flex-end;gap:3px;flex-wrap:wrap}
.fjx-global-nav a{display:inline-flex;align-items:center;min-height:40px;padding:8px 12px;border-radius:9px;color:#50585b;text-decoration:none;font-size:14px;font-weight:650;white-space:nowrap}
.fjx-global-nav a:hover{background:#f2f8e9;color:#202326}
.fjx-global-nav .fjx-nav-packages{margin-left:5px;padding:10px 15px;border-radius:12px;background:#b7e43b;color:#17210f;font-size:14px;font-weight:800;box-shadow:0 4px 12px rgba(183,228,59,.22)}.fjx-global-nav .fjx-nav-packages:hover{background:#a9d632;color:#17210f}.fjx-global-nav .fjx-nav-quote{margin-left:6px;padding:10px 16px;border:1px solid #cbd4c3;border-radius:12px;font-size:14px;font-weight:650}
.fjx-global-nav .fjx-nav-book{margin-left:4px;padding:10px 15px;border-radius:12px;background:#b7e43b;color:#17210f;font-size:14px;font-weight:700;box-shadow:0 4px 12px rgba(183,228,59,.22)}
.fjx-global-nav .fjx-nav-book:hover{background:#a9d632;transform:translateY(-1px)}
.fjx-global-currency-label{display:inline-flex;align-items:center;margin:0 4px;padding:0;border:0;background:transparent}
.fjx-global-currency-caption{display:none;font-size:11px;font-weight:650;color:#626b70}
.fjx-global-currency{max-width:88px;padding:8px;border:1px solid #d1d5db;border-radius:9px;background:#fff;color:#30363d;font:650 12px Inter,Arial,sans-serif;cursor:pointer;outline-offset:2px}
.fjx-global-menu-toggle{display:none;width:44px;height:44px;align-items:center;justify-content:center;border:0;border-radius:10px;background:transparent;padding:8px;color:#374151;font-size:24px;font-weight:750;cursor:pointer}
.fjx-global-section{padding:68px 0;font-family:Inter,Arial,sans-serif;color:#202326}
.fjx-global-section .fjx-global-wrap{width:min(1120px,calc(100% - 40px));margin:0 auto}
.fjx-global-kicker{margin:0 0 10px;color:#638d2c;font-size:12px;font-weight:850;letter-spacing:.1em;text-transform:uppercase}
.fjx-global-section h2{margin:0 0 12px;color:#202326;font-size:clamp(27px,4vw,38px);line-height:1.2;letter-spacing:-.03em}
.fjx-global-intro{max-width:760px;margin:0 0 28px;color:#626b70;font-size:16px;line-height:1.7}
.fjx-about-copy{max-width:920px;margin:14px 0 0;color:#626b70;font-size:15px;line-height:1.8}
.fjx-about-services{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:28px}
.fjx-about-services>div{display:flex;flex-direction:column;gap:8px;padding:19px;border:1px solid #e6e9e2;border-radius:15px;background:#fff}
.fjx-about-services strong{color:#202326;font-size:15px}
.fjx-about-services span{color:#626b70;font-size:13px;line-height:1.65}
@media(max-width:700px){.fjx-about-services{grid-template-columns:1fr}}

.fjx-global-team-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;max-width:900px;margin:30px auto 0}
.fjx-global-team-card{overflow:hidden;padding:22px;border:1px solid #e6e9e2;border-radius:22px;background:#fff;box-shadow:0 8px 26px rgba(32,35,38,.06)}
.fjx-global-team-photo{height:250px;display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:18px;border-radius:15px;background:linear-gradient(135deg,#f8fbf5,#e3f2dc)}
.fjx-global-team-photo img{display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom}
.fjx-global-team-card:nth-child(2) .fjx-global-team-photo img{object-fit:cover;object-position:center}
.fjx-global-team-role{display:inline-block;margin-bottom:10px;padding:6px 11px;border-radius:99px;background:#eff8e7;color:#4f7628;font-size:12px;font-weight:800}
.fjx-global-team-card h3,.fjx-global-project-card h3{margin:0 0 8px;color:#202326;font-size:21px;font-weight:800}
.fjx-global-team-card p,.fjx-global-project-card p{margin:0;color:#626b70;font-size:14px;line-height:1.7}
.fjx-global-project-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:28px}
.fjx-global-project-card{overflow:hidden;display:flex;flex-direction:column;border:1px solid #e6e9e2;border-radius:18px;background:#fff;box-shadow:0 8px 26px rgba(32,35,38,.06)}
.fjx-global-project-card img{display:block;width:100%;height:190px;object-fit:cover;object-position:top;background:#f2f5ef}
.fjx-global-project-body{display:flex;flex:1;flex-direction:column;padding:19px}
.fjx-global-project-category{margin-bottom:7px;color:#638d2c;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.06em}
.fjx-global-project-card a{display:inline-flex;align-self:flex-start;margin-top:16px;padding:10px 14px;border-radius:9px;background:#202326;color:#fff;text-decoration:none;font-size:13px;font-weight:750}
.fjx-global-project-card a:hover{background:#9fe870;color:#17210f}
.fjx-global-more-projects{display:inline-flex;align-items:center;justify-content:center;margin:30px auto 0;padding:13px 22px;border-radius:10px;background:#9fe870;color:#17210f;text-decoration:none;font-size:14px;font-weight:850;box-shadow:0 5px 14px rgba(99,141,44,.15)}.fjx-global-more-projects:hover{background:#202326;color:#fff}
.fjx-global-footer{border-top:1px solid #e8e9e7;background:#fff;color:#687078;font-family:Inter,Arial,sans-serif}
.fjx-global-footer-wrap{width:min(1280px,calc(100% - 48px));margin:auto;padding:54px 0 26px}
.fjx-global-footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:38px}
.fjx-global-footer-copy{max-width:430px;margin:15px 0 0;color:#687078;font-size:14px;line-height:1.8}
.fjx-global-footer-heading{margin:0 0 15px;color:#202326;font-size:13px;font-weight:850;letter-spacing:.07em;text-transform:uppercase}
.fjx-global-footer-links,.fjx-global-footer-contact{display:grid;gap:11px;margin:0;padding:0;list-style:none}
.fjx-global-footer a:not(.fjx-global-footer-brand){color:#687078;text-decoration:none;font-size:14px}
.fjx-global-footer a:hover{color:#638d2c!important}
.fjx-global-footer-social{display:flex;gap:10px;margin-top:20px}
.fjx-global-footer-social a{display:flex;width:38px;height:38px;align-items:center;justify-content:center;border:1px solid #e6e9e2;border-radius:11px;font-weight:800}
.fjx-global-footer-bottom{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:38px;padding-top:22px;border-top:1px solid #e8e9e7}
.fjx-global-footer-bottom p{margin:0;font-size:13px}
.fjx-global-back-top{padding:9px 13px;border:1px solid #e6e9e2;border-radius:10px}
@media(max-width:1279px){.fjx-global-header-inner{min-height:70px}.fjx-global-menu-toggle{display:inline-flex}.fjx-global-nav{display:none;position:absolute;top:calc(100% + 12px);left:16px;right:16px;max-height:calc(100vh - 92px);overflow:auto;flex-direction:column;align-items:stretch;padding:16px;border:1px solid #e8ece5;border-radius:16px;background:#fff;box-shadow:0 14px 24px rgba(0,0,0,.08)}.fjx-global-nav.is-open{display:flex}.fjx-global-nav a{justify-content:flex-start;padding:12px 16px}.fjx-global-nav .fjx-nav-quote,.fjx-global-nav .fjx-nav-book{margin:4px 0 0;justify-content:center}.fjx-global-currency-label{align-self:stretch;justify-content:space-between;margin:5px 0;padding:10px 13px;border:1px solid #e4e9e0;border-radius:10px;background:#fff}.fjx-global-currency-caption{display:block}.fjx-global-currency{max-width:100px}}
@media(max-width:700px){.fjx-global-header-inner,.fjx-global-footer-wrap{width:calc(100% - 32px)}.fjx-global-team-grid,.fjx-global-project-grid,.fjx-global-footer-grid{grid-template-columns:1fr}.fjx-global-section{padding:46px 0}.fjx-global-team-photo{height:230px}.fjx-global-project-card img{height:210px}.fjx-global-footer-bottom{align-items:flex-start;flex-direction:column}}
@media(prefers-reduced-motion:reduce){.fjx-global-header *,.fjx-global-section *,.fjx-global-footer *{scroll-behavior:auto!important;transition:none!important}}
`;

const NAV = "<header class=\"fjx-global-header\"><div class=\"fjx-global-header-inner\"><a class=\"fjx-global-brand\" href=\"/\" aria-label=\"FJX Studio home\"><span class=\"fjx-global-brand-mark\" aria-hidden=\"true\">FJ</span><span>FJX</span><span>Studio</span></a><button class=\"fjx-global-menu-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"fjx-global-nav\" aria-label=\"Open navigation\">☰</button><nav class=\"fjx-global-nav\" id=\"fjx-global-nav\" aria-label=\"Main navigation\"><a href=\"/\">Home</a><a href=\"#about\">About Us</a><a href=\"/services/\">Services</a><a href=\"#portfolio\">Portfolio</a><a href=\"/articles/\">Articles</a><a href=\"/blog/\">Blogs</a><a href=\"#pricing\">Pricing</a><a href=\"#fjx-global-reviews\">Reviews</a><a href=\"#team\">Team</a><a href=\"#contact\">Contact</a><label class=\"fjx-global-currency-label\" aria-label=\"Display currency\"><span class=\"fjx-global-currency-caption\">Display currency</span><select class=\"fjx-global-currency\" aria-label=\"Display currency\"><option value=\"USD\">USD</option><option value=\"CAD\">CAD</option><option value=\"PKR\">PKR</option><option value=\"GBP\">GBP</option><option value=\"EUR\">EUR</option><option value=\"AUD\">AUD</option><option value=\"NZD\">NZD</option></select></label><a class=\"fjx-nav-quote\" href=\"#contact\">Get a Quote</a><a class=\"fjx-nav-book\" href=\"https://calendar.app.google/S23mhjJCcXo7M2HE7\" target=\"_blank\" rel=\"noopener noreferrer\">Book Now</a></nav></div></header>";

const ABOUT = '<section id="about" class="fjx-global-section"><div class="fjx-global-wrap"><p class="fjx-global-kicker">About FJX Studio</p><h2>eCommerce Management &amp; Virtual Assistant Services | USA &amp; Canada</h2><p class="fjx-global-intro">Since 2014, FJX Studio has delivered eCommerce store management, online store administration, product catalog management and virtual assistant services to businesses throughout the United States and Canada. We support online retailers, eCommerce brands, apparel businesses and organizations with the day-to-day work involved in keeping their online stores accurate, organized and up to date.</p><p class="fjx-about-copy">Our team works across Shopify, WooCommerce, Wix, InkSoft, Chipply, OrderMyGear, other custom eCommerce platforms and online marketplaces. Support is adapted to each client&#39;s platform, procedures and business requirements.</p><p class="fjx-about-copy">Our services include eCommerce order management, order processing and order status updates; returns coordination; product uploads, product listing creation and catalog maintenance; product information, descriptions, images and design updates; inventory updates and SKU management; and website content and store updates. We also provide bookkeeping and accounting assistance, social media management, data entry, general administrative support and virtual assistant services.</p><p class="fjx-about-copy">In addition to these core services, we can assist with other reasonable tasks assigned by clients as part of their eCommerce operations and ongoing business support. Whether you need help with a one-time project or regular day-to-day tasks, FJX Studio provides flexible remote assistance based on your workflow and priorities.</p><div class="fjx-about-services"><div><strong>eCommerce Platforms</strong><span>Shopify, WooCommerce, Wix, InkSoft, Chipply, OrderMyGear, custom stores and marketplaces.</span></div><div><strong>Store &amp; Catalog Operations</strong><span>Orders, returns, product uploads, catalog updates, SKUs, inventory, images and website updates.</span></div><div><strong>Virtual Assistant Support</strong><span>Bookkeeping assistance, accounting support, social media, data entry and administration.</span></div></div></div></section>';

const TEAM = '<section id="team" class="fjx-global-section" style="background:#f5f9ef"><div class="fjx-global-wrap"><p class="fjx-global-kicker">Meet the People Behind FJX</p><h2>Our Team</h2><p class="fjx-global-intro">A dedicated team focused on practical eCommerce support, clear communication and lasting client relationships.</p><div class="fjx-global-team-grid"><article class="fjx-global-team-card"><div class="fjx-global-team-photo"><img src="/fahad-team-portrait.webp" alt="Fahad, Owner of FJX Studio" loading="lazy" decoding="async"></div><span class="fjx-global-team-role">Owner</span><h3>Fahad</h3><p>Fahad leads FJX Studio, guiding its day-to-day direction and commitment to dependable eCommerce store support. He works to build practical solutions, strong client relationships and a consistently high standard of service.</p></article><article class="fjx-global-team-card"><div class="fjx-global-team-photo"><img src="/jill-miles-portrait.webp" alt="Jill Miles, USA Consultant at FJX Studio" loading="lazy" decoding="async"></div><span class="fjx-global-team-role">USA Consultant</span><h3>Jill Miles</h3><p>Jill Miles supports FJX Studio as a USA-based consultant, bringing local market perspective and professional guidance to client communication and project coordination.</p></article></div></div></section>';

const projects = [
  ['WU SOFTBALL','InkSoft · Sports team','/portfolio/wu-softball.webp','https://stores.inksoft.com/wusoftball/shop/home'],
  ['DBG BASKETBALL','InkSoft · Sports team','/portfolio/dbg-basketball.webp','https://shop.arelistores.com/dbg_basketball/shop/home'],
  ['TRUKER THOUGH','InkSoft · Print-on-Demand','/portfolio/truck.webp','https://stores.inksoft.com/truck/shop/'],
  ['TAYLOR MADE FARM','InkSoft · Corporate','/portfolio/taylormadefarm.webp','https://stores.inksoft.com/taylormadefarm/shop/home'],
  ['BETH CENTER SKI CLUB','InkSoft · Club','/portfolio/bethcentercheer.webp','https://stores.inksoft.com/bethcentercheer/shop/home'],
  ['FALCON GYMNASTICS','InkSoft · Fundraising','/portfolio/falcon.webp','https://stores.inksoft.com/FalconGymnastics/shop/home']
];
const PORTFOLIO = '<section id="portfolio" class="fjx-global-section"><div class="fjx-global-wrap"><p class="fjx-global-kicker">Our Portfolio</p><h2>InkSoft Store Projects</h2><p class="fjx-global-intro">A selection of InkSoft store projects involving product uploads, catalog organization, storefront setup and product customization. Open an example to view the customer-facing store; project scope varies by client.</p><div class="fjx-global-project-grid">' + projects.map(p => '<article class="fjx-global-project-card"><img src="' + p[2] + '" alt="' + p[0] + ' store example" loading="lazy" decoding="async"><div class="fjx-global-project-body"><span class="fjx-global-project-category">' + p[1] + '</span><h3>' + p[0] + '</h3><p>Product setup, catalog organization and storefront content support.</p><a href="' + p[3] + '" target="_blank" rel="noopener noreferrer">View Live Store ↗</a></div></article>').join('') + '</div><div style="display:flex;justify-content:center"><a class="fjx-global-more-projects" href="/portfolio/">View More Projects</a></div></div></section>';

const FOOTER = '<footer class="fjx-global-footer"><div class="fjx-global-footer-wrap"><div class="fjx-global-footer-grid"><div><a class="fjx-global-footer-brand" href="https://www.fjxstudio.com/"><span style="display:inline-flex;width:36px;height:36px;align-items:center;justify-content:center;border-radius:9px;background:#9fe870;color:#17210f">FJ</span>FJX <span>Studio</span></a><p class="fjx-global-footer-copy">We design, build, and manage stunning eCommerce experiences for the USA and Canadian markets. Supporting eCommerce businesses since 2014 across Shopify, WooCommerce, InkSoft, and more.</p><div class="fjx-global-footer-social"><a href="https://www.facebook.com/Inksoftproductsuploadstoremanagementfreelancer" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a><a href="https://www.instagram.com/inksoftonlinestorefreelancer/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a></div></div><div><h4 class="fjx-global-footer-heading">Navigation</h4><ul class="fjx-global-footer-links"><li><a href="https://www.fjxstudio.com/">Home</a></li><li><a href="https://www.fjxstudio.com/#portfolio">Portfolio</a></li><li><a href="/services/">Services</a></li><li><a href="/packages/">Pricing Packages</a></li><li><a href="/service-areas/">Service Areas</a></li><li><a href="/articles/">Articles</a></li><li><a href="/blog/">Blogs</a></li><li><a href="/about-us/">About Us</a></li><li><a href="/#testimonials">Reviews</a></li><li><a href="https://www.fjxstudio.com/#team">Team</a></li><li><a href="/contact/">Contact</a></li><li><a href="/privacy-policy/">Privacy Policy</a></li></ul></div><div><h4 class="fjx-global-footer-heading">Get In Touch</h4><ul class="fjx-global-footer-contact"><li><a href="mailto:sales@fjxstudio.com?subject=Project%20Inquiry%20-%20FJX%20Studio">sales@fjxstudio.com</a></li><li>Remote support for USA &amp; Canadian markets</li><li><a href="' + BOOK_NOW + '" target="_blank" rel="noopener noreferrer">Book a Consultation</a></li></ul></div></div><div class="fjx-global-footer-bottom"><p>© ' + new Date().getFullYear() + ' FJX Studio. All rights reserved.</p><a class="fjx-global-back-top" href="#">Back to Top ↑</a></div></div></footer>';

const SCRIPT = "<script id=\"fjx-global-layout-script\">(function(){\nvar b=document.querySelector(\".fjx-global-menu-toggle\"),n=document.getElementById(\"fjx-global-nav\");\nfunction closeMenu(){if(!b||!n)return;n.classList.remove(\"is-open\");b.setAttribute(\"aria-expanded\",\"false\");b.setAttribute(\"aria-label\",\"Open navigation\");b.textContent=\"☰\";}\nif(b&&n){b.addEventListener(\"click\",function(){var open=b.getAttribute(\"aria-expanded\")===\"true\";b.setAttribute(\"aria-expanded\",String(!open));b.setAttribute(\"aria-label\",open?\"Open navigation\":\"Close navigation\");n.classList.toggle(\"is-open\",!open);b.textContent=open?\"☰\":\"×\";});}\nfunction getTarget(hash){\nvar id=hash.replace(/^#/,\"\");\nvar target=document.getElementById(id);\nif(!target&&id===\"fjx-global-reviews\")target=document.getElementById(\"testimonials\")||document.querySelector(\".fjx-reviews-section\");\nif(!target&&id===\"pricing\")target=document.querySelector(\".fjx-price-section,.pricing-section,[data-section='pricing']\");\nif(!target&&id===\"contact\")target=document.querySelector(\".contact-section,[data-section='contact']\");\nreturn target;\n}\nfunction fallback(hash){\nvar routes={\"#about\":\"/about-us/#about\",\"#portfolio\":\"/portfolio/#portfolio\",\"#pricing\":\"/pricing/#pricing\",\"#fjx-global-reviews\":\"/reviews/#testimonials\",\"#team\":\"/about-us/#team\",\"#contact\":\"/contact/#contact\"};\nreturn routes[hash]||\"/\";\n}\nif(n){n.addEventListener(\"click\",function(e){\nvar link=e.target.closest(\"a\");if(!link)return;\nvar href=link.getAttribute(\"href\")||\"\";\nif(href.charAt(0)!==\"#\"){closeMenu();return;}\ne.preventDefault();closeMenu();\nvar target=getTarget(href);\nif(target){if(!target.id)target.id=href.slice(1);history.replaceState(null,\"\",href);target.scrollIntoView({behavior:window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches?\"auto\":\"smooth\",block:\"start\"});}\nelse{window.location.href=fallback(href);}\n});}\nvar selects=document.querySelectorAll(\".fjx-global-currency\"),key=\"fjxstudio-display-currency\",supported=[\"USD\",\"CAD\",\"PKR\",\"GBP\",\"EUR\",\"AUD\",\"NZD\"],map={US:\"USD\",CA:\"CAD\",PK:\"PKR\",GB:\"GBP\",AU:\"AUD\",NZ:\"NZD\",IE:\"EUR\",DE:\"EUR\",FR:\"EUR\",ES:\"EUR\",IT:\"EUR\",NL:\"EUR\",BE:\"EUR\",AT:\"EUR\",PT:\"EUR\",FI:\"EUR\",GR:\"EUR\",LU:\"EUR\",SK:\"EUR\",SI:\"EUR\",EE:\"EUR\",LV:\"EUR\",LT:\"EUR\",CY:\"EUR\",MT:\"EUR\",HR:\"EUR\"};\nif(!selects.length)return;\nfunction apply(code){if(supported.indexOf(code)<0)return;selects.forEach(function(el){el.value=code;});}\nvar saved=null;try{saved=localStorage.getItem(key);}catch(e){}\nif(supported.indexOf(saved)>=0)apply(saved);else fetch(\"https://ipapi.co/json/\").then(function(r){if(!r.ok)throw new Error(\"geo\");return r.json();}).then(function(d){var code=map[String(d.country_code||\"\").toUpperCase()]||\"USD\";apply(code);}).catch(function(){apply(\"USD\");});\nselects.forEach(function(el){el.addEventListener(\"change\",function(){var code=el.value;apply(code);try{localStorage.setItem(key,code);}catch(e){}});});\n})();</script>";

function isExcludedPage(file, html = "") {
  const relative = path.relative(ROOT, file).split(path.sep).join("/").toLowerCase();
  if (/^(services|service-areas|blog|articles)\//.test(relative)) return true;
  if (/<meta[^>]*property=["']og:type["'][^>]*content=["']article["']/i.test(html)) return true;
  const slug = relative.split("/").slice(0, -1).join("-");
  // Root-level service landing pages are intentionally left on their existing navigation.
  return /(?:^|-)(?:inksoft|chipply|ordermygear|printavo|shopify|woocommerce|wordpress|ecommerce|virtual|assistant|bookkeeping|social-media|data-entry|inventory|order-management|product-upload|product-catalog|website|digital-marketing|seo|facebook|instagram|youtube|pinterest|tiktok|quickbooks|xero|email-management|customer-service|lead-generation|administrative|executive-assistant|team-store|store-setup|store-management|product-listing|online-store|marketing|startup|remote-support|small-business-bookkeeping|service|services|catalog|support|management|setup)(?:-|$)/.test(slug);
}

async function updateHeaderOnly(file) {
  let html = await fs.readFile(file, 'utf8');
  if (!/<body\b/i.test(html)) return;

  if (!html.includes('id="fjx-global-layout-style"')) {
    html = html.replace(/<\/head>/i, '<style id="fjx-global-layout-style">' + STYLE + '</style></head>');
  }

  // Specialized service, blog and article pages keep their own body and footer,
  // but use the same responsive navigation as the homepage.
  if (/<header\b/i.test(html)) html = replaceBlock(html, 'header', NAV);
  else html = html.replace(/<body\b[^>]*>/i, '$&' + NAV);

  html = html.replace(/<a\b(?=[^>]*\bid=["']fjx-book-now-sitewide["'])[^>]*>[\s\S]*?<\/a>/gi, '');
  html = html.replace(/<a\b(?=[^>]*\bid=["']fjx-book-now-nav["'])[^>]*>[\s\S]*?<\/a>/gi, '');

  // Put Privacy Policy directly in each specialized footer's visible navigation list.
  // Remove the earlier standalone placement so the link is not clipped or visually detached.
  const footerMatch = html.match(/<footer\b[\s\S]*?<\/footer>/i);
  if (footerMatch) html = html.replace(footerMatch[0], FOOTER);
  else html = html.replace(/<\/body>/i, FOOTER + '</body>');

  if (!html.includes('id="fjx-global-layout-script"')) {
    html = html.replace(/<\/body>/i, SCRIPT + '</body>');
  }

  await fs.writeFile(file, html);
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html') && full !== path.join(ROOT, 'index.html') && !entry.name.toLowerCase().startsWith('yandex_')) {
      const html = await fs.readFile(full, 'utf8');
      if (isExcludedPage(full, html)) await updateHeaderOnly(full);
      else await update(full);
    }
  }
}

function replaceBlock(html, tag, replacement) {
  const re = new RegExp('<' + tag + '\\b[^>]*>[\\s\\S]*?<\\/' + tag + '>', 'i');
  return re.test(html) ? html.replace(re, replacement) : html;
}

async function update(file) {
  let html = await fs.readFile(file, 'utf8');
  if (!/<body\b/i.test(html)) return;
  if (!html.includes('id="fjx-global-layout-style"')) html = html.replace(/<\/head>/i, '<style id="fjx-global-layout-style">' + STYLE + '</style></head>');

  // Replace every legacy header, including the old standalone Home link, with one responsive shared header.
  if (/<header\b/i.test(html)) html = replaceBlock(html, 'header', NAV);
  else html = html.replace(/<body\b[^>]*>/i, '$&' + NAV);

  // Remove old floating/duplicate Book Now controls; Book Now lives in the shared header only.
  html = html.replace(/<a\b(?=[^>]*\bid=["']fjx-book-now-sitewide["'])[^>]*>[\s\S]*?<\/a>/gi, '');
  html = html.replace(/<a\b(?=[^>]*\bid=["']fjx-book-now-nav["'])[^>]*>[\s\S]*?<\/a>/gi, '');

  // Point Portfolio at the full native project gallery on its own page.
  const isPortfolioPage = /(?:^|[\/])portfolio[\/]index\.html$/i.test(file);
  if (isPortfolioPage && !/id=["']portfolio["']/i.test(html)) {
    html = html.replace(/<section\b([^>]*class=["'][^"']*\bprojects\b[^"']*["'])/i, '<section id="portfolio"$1');
  }
  // Give the existing pricing and contact sections stable in-page destinations.
  if (!/id=["']pricing["']/i.test(html) && /class=["'][^"']*fjx-price-section/i.test(html)) {
    html = html.replace(/<section\b([^>]*class=["'][^"']*fjx-price-section[^"']*["'])/i, '<section id="pricing"$1');
  }
  if (!/id=["']contact["']/i.test(html) && /class=["'][^"']*contact-section/i.test(html)) {
    html = html.replace(/<section\b([^>]*class=["'][^"']*contact-section[^"']*["'])/i, '<section id="contact"$1');
  }

  // Add the same About, Team and Portfolio destinations without duplicating native sections.
  const missingSections = [];
  if (!/id=["']about["']/i.test(html)) missingSections.push(ABOUT);
  if (!/id=["']team["']/i.test(html)) missingSections.push(TEAM);
  if (!/id=["']portfolio["']/i.test(html) && !isPortfolioPage) missingSections.push(PORTFOLIO);
  if (missingSections.length) {
    const insert = missingSections.join('');
    if (/<\/main>/i.test(html)) html = html.replace(/<\/main>/i, insert + '</main>');
    else if (/<footer\b/i.test(html)) html = html.replace(/<footer\b/i, insert + '<footer');
    else html = html.replace(/<\/body>/i, insert + '</body>');
  }

  // Refresh only the script-generated portfolio section on static pages. The homepage is excluded by walk().
  if (/id=["']portfolio["']/i.test(html) && html.includes('class="fjx-global-project-grid"')) {
    const moreProjectsHref = file.includes(path.join('portfolio', 'index.html')) ? '/#portfolio' : '/portfolio/';
    const portfolioMarkup = PORTFOLIO.replace('href="/portfolio/">View More Projects', 'href="' + moreProjectsHref + '">View More Projects');
    const doubleQuoteStart = html.indexOf('<section id="portfolio"');
    const singleQuoteStart = html.indexOf("<section id='portfolio'");
    const portfolioStart = doubleQuoteStart >= 0 ? doubleQuoteStart : singleQuoteStart;
    const portfolioEnd = html.indexOf('</section>', portfolioStart);
    if (portfolioStart >= 0 && portfolioEnd >= 0) {
      html = html.slice(0, portfolioStart) + portfolioMarkup + html.slice(portfolioEnd + '</section>'.length);
    }
  }

  // Normalize the footer across all static pages and remove the redundant Home footer link.
  if (/<footer\b/i.test(html)) html = replaceBlock(html, 'footer', FOOTER);
  else html = html.replace(/<\/body>/i, FOOTER + '</body>');

  if (!html.includes('id="fjx-global-layout-script"')) html = html.replace(/<\/body>/i, SCRIPT + '</body>');

  // Keep contact/quote actions on the current page whenever a contact section exists.
  if (/id=["']contact["']/i.test(html) || /class=["'][^"']*contact-section/i.test(html)) {
    html = html.replace(/href=["']\/#contact["']/gi, 'href="#contact"');
    html = html.replace(/href=["']\/contact\/?(?:#contact)?["']/gi, 'href="#contact"');
    html = html.replace(/href=["']https?:\/\/www\.fjxstudio\.com\/#contact["']/gi, 'href="#contact"');
  } else {
    html = html.replace(/href=["']#contact["']/gi, 'href="/contact/#contact"');
    html = html.replace(/href=["']\/#contact["']/gi, 'href="/contact/#contact"');
  }
  // Native portfolio and pricing CTAs should remain within their current page.
  if (/id=["']portfolio["']/i.test(html)) html = html.replace(/href=["']\/#portfolio["']/gi, 'href="#portfolio"');
  if (/id=["']pricing["']/i.test(html)) html = html.replace(/href=["']\/#pricing["']/gi, 'href="#pricing"');
  html = html.replace(/scroll-behavior:\s*smooth/gi, 'scroll-behavior:smooth');

  await fs.writeFile(file, html);
}

async function ensureAboutPage() {
  const dir = path.join(ROOT, 'about-us');
  const file = path.join(dir, 'index.html');
  await fs.mkdir(dir, { recursive: true });
  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>About FJX Studio | eCommerce Store Management Since 2014</title>
<meta name="description" content="Meet FJX Studio. Since 2014, we have supported businesses in the USA and Canada with eCommerce store management, product catalog operations and virtual assistant services.">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="https://www.fjxstudio.com/about-us/">
<meta property="og:site_name" content="FJX Studio">
<meta property="og:type" content="website">
<meta property="og:title" content="About FJX Studio | eCommerce Store Management Since 2014">
<meta property="og:description" content="Meet FJX Studio. Since 2014, we have supported businesses in the USA and Canada with eCommerce store management, product catalog operations and virtual assistant services.">
<meta property="og:url" content="https://www.fjxstudio.com/about-us/">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="About FJX Studio | eCommerce Store Management Since 2014">
<meta name="twitter:description" content="Meet FJX Studio. Since 2014, we have supported businesses in the USA and Canada with eCommerce store management, product catalog operations and virtual assistant services.">
</head>
<body>
<main>
<section id="about" class="fjx-global-section">
<div class="fjx-global-wrap">
<p class="fjx-global-kicker">About FJX Studio</p>
<h1>About FJX Studio</h1>
<p class="fjx-global-intro">Since 2014, FJX Studio has delivered eCommerce store management, online store administration, product catalog management and virtual assistant services to businesses throughout the United States and Canada. We support online retailers, eCommerce brands, apparel businesses and organizations with the day-to-day work involved in keeping their online stores accurate, organized and up to date.</p>
<p class="fjx-about-copy">Our team works across Shopify, WooCommerce, Wix, InkSoft, Chipply, OrderMyGear, other custom eCommerce platforms and online marketplaces. Support is adapted to each client's platform, procedures and business requirements.</p>
<p class="fjx-about-copy">Our services include eCommerce order management, order processing and order status updates; returns coordination; product uploads, product listing creation and catalog maintenance; product information, descriptions, images and design updates; inventory updates and SKU management; and website content and store updates. We also provide bookkeeping and accounting assistance, social media management, data entry, general administrative support and virtual assistant services.</p>
<p class="fjx-about-copy">In addition to these core services, we can assist with other reasonable tasks assigned by clients as part of their eCommerce operations and ongoing business support. Whether you need help with a one-time project or regular day-to-day tasks, FJX Studio provides flexible remote assistance based on your workflow and priorities.</p>
<div class="fjx-about-services">
<div><strong>eCommerce Platforms</strong><span>Shopify, WooCommerce, Wix, InkSoft, Chipply, OrderMyGear, custom stores and marketplaces.</span></div>
<div><strong>Store &amp; Catalog Operations</strong><span>Orders, returns, product uploads, catalog updates, SKUs, inventory, images and website updates.</span></div>
<div><strong>Virtual Assistant Support</strong><span>Bookkeeping assistance, accounting support, social media, data entry and administration.</span></div>
</div>
</div>
</section>
</main>
</body>
</html>`;
  await fs.writeFile(file, page, 'utf8');
}

async function ensureContactPage() {
  const dir = path.join(ROOT, 'contact');
  const file = path.join(dir, 'index.html');
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(file);
  } catch {
    const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Contact FJX Studio | eCommerce and InkSoft Store Support</title>
<meta name="description" content="Contact FJX Studio about InkSoft store management, eCommerce product catalog support and online store operations for businesses in the USA and Canada.">
<link rel="canonical" href="https://www.fjxstudio.com/contact/">
<meta name="robots" content="index,follow">
</head>
<body>
<main>
<section id="contact" class="fjx-global-section">
<div class="fjx-global-wrap">
<p class="fjx-global-kicker">Get In Touch</p>
<h1>Contact FJX Studio</h1>
<p class="fjx-global-intro">Tell us about your InkSoft store, eCommerce catalog or online store operations requirements. We support businesses serving the United States and Canada.</p>
<div class="fjx-global-team-grid">
<div class="fjx-global-team-card"><h2>Email Our Team</h2><p>Send your project details and we will reply by email.</p><p><a href="mailto:sales@fjxstudio.com?subject=Project%20Inquiry%20-%20FJX%20Studio">sales@fjxstudio.com</a></p></div>
<div class="fjx-global-team-card"><h2>Book a Consultation</h2><p>Choose a suitable time to discuss your requirements.</p><p><a href="${BOOK_NOW}" target="_blank" rel="noopener noreferrer">Book Now</a></p></div>
</div>
</div>
</section>
</main>
</body>
</html>`;
    await fs.writeFile(file, page, 'utf8');
  }
}

async function removeHomepageFloatingBookNow() {
  const file = path.resolve("index.html");
  let html = await fs.readFile(file, "utf8");
  const cleaned = html.replace(/<a\b(?=[^>]*\bid=["']fjx-book-now-sitewide["'])[^>]*>[\s\S]*?<\/a>/gi, "");
  if (cleaned !== html) {
    await fs.writeFile(file, cleaned, "utf8");
    console.log("[sitewide-layout] Removed duplicate floating Book Now control from homepage.");
  }
}

// The homepage is intentionally excluded from every static-page normalization pass.
await ensureContactPage();
await ensureAboutPage();
await walk(ROOT);
for (const relative of ['packages/index.html', 'portfolio/index.html', 'privacy-policy/index.html', 'usa-canada-team-store-setup-management/index.html']) {
  const file = path.resolve(relative);
  try {
    await fs.access(file);
    await updateHeaderOnly(file);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
console.log('[sitewide-layout] Standardized non-homepage headers and footers; homepage left untouched.');
