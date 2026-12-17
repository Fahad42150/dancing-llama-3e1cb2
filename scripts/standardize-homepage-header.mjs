import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public');
const BOOK_NOW = 'https://calendar.app.google/S23mhjJCcXo7M2HE7';

const STYLE = `
.fjx-global-header{position:fixed;inset:0 0 auto;z-index:50;background:rgba(255,255,255,.8);backdrop-filter:blur(6px);font-family:Inter,system-ui,sans-serif;transition:background .3s,box-shadow .3s,padding .3s}
.fjx-global-header.is-scrolled{background:rgba(255,255,255,.9);box-shadow:0 2px 20px rgba(23,23,23,.06);backdrop-filter:blur(16px)}
.fjx-global-header-inner{width:100%;max-width:1280px;min-height:0;margin:0 auto;padding:20px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px;transition:padding .3s}
.fjx-global-header.is-scrolled .fjx-global-header-inner{padding-top:12px;padding-bottom:12px}
.fjx-global-brand{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;color:#171717;text-decoration:none;font-family:'Plus Jakarta Sans',Inter,system-ui,sans-serif;font-size:20px;font-weight:800;letter-spacing:-.025em}
.fjx-global-brand-mark{display:flex;width:36px;height:36px;flex:0 0 36px;align-items:center;justify-content:center;border-radius:12px;background:#9fe870;color:#171717;font-size:14px;font-weight:800}
.fjx-global-brand-studio{color:#3a701f}
.fjx-global-nav{display:none;align-items:center;gap:4px}
.fjx-global-nav a{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:8px 12px;border-radius:9px;color:#404040;text-decoration:none;font-size:14px;font-weight:500;white-space:nowrap;transition:background .2s,color .2s}
.fjx-global-nav a:hover{background:#f4fcef;color:#171717}
.fjx-global-nav .fjx-nav-quote{margin-left:8px;padding:10px 16px;border:1px solid #a3a3a3;border-radius:12px;color:#1f1f1f;font-weight:600}
.fjx-global-nav .fjx-nav-quote:hover{border-color:#7bd44a;background:#f4fcef}
.fjx-global-nav .fjx-nav-book{margin-left:8px;padding:10px 20px;border-radius:12px;background:#9fe870;color:#171717;font-weight:600;box-shadow:0 8px 30px rgba(159,232,112,.3)}
.fjx-global-nav .fjx-nav-book:hover{background:#7bd44a;transform:translateY(-1px)}
.fjx-global-menu-toggle{display:flex;width:42px;height:42px;align-items:center;justify-content:center;border:0;border-radius:9px;background:transparent;color:#404040;font-size:25px;line-height:1;cursor:pointer}
.fjx-global-mobile-panel{display:none;margin:0 16px 12px;padding:16px;border:1px solid #e8e8e8;border-radius:16px;background:#fff;box-shadow:0 4px 30px rgba(23,23,23,.08)}
.fjx-global-mobile-panel.is-open{display:block}
.fjx-global-mobile-panel nav{display:flex;flex-direction:column;gap:4px}
.fjx-global-mobile-panel a{display:flex;align-items:center;min-height:44px;padding:12px 16px;border-radius:9px;color:#2e2e2e;text-decoration:none;font-size:14px;font-weight:500}
.fjx-global-mobile-panel a:hover{background:#f4fcef}
.fjx-global-mobile-panel .fjx-nav-quote{margin-top:8px;border:1px solid #a3a3a3;border-radius:12px;justify-content:center;font-weight:600}
.fjx-global-mobile-panel .fjx-nav-book{margin-top:4px;border-radius:12px;background:#9fe870;color:#171717;justify-content:center;font-weight:600}
body header.fjx-global-header{position:fixed!important;inset:0 0 auto!important;z-index:50!important}\nbody{padding-top:80px!important}
html{scroll-behavior:smooth}
section[id],[id="about"],[id="pricing"],[id="testimonials"],[id="team"],[id="contact"],[id="portfolio"]{scroll-margin-top:100px}
@media(min-width:1280px){.fjx-global-header-inner{padding-top:20px;padding-bottom:20px}.fjx-global-nav{display:flex}.fjx-global-menu-toggle,.fjx-global-mobile-panel{display:none!important}}
@media(max-width:1279px){.fjx-global-header-inner{padding-left:24px;padding-right:24px}.fjx-global-menu-toggle{display:flex}}
@media(max-width:640px){.fjx-global-header-inner{padding-left:16px;padding-right:16px}.fjx-global-brand{font-size:19px}.fjx-global-mobile-panel{max-height:calc(100dvh - 92px);overflow-y:auto}}
@media(prefers-reduced-motion:reduce){.fjx-global-header,.fjx-global-header *{scroll-behavior:auto!important;transition:none!important}}
`;

const NAV = `<header class="fjx-global-header" id="fjx-site-header">
  <div class="fjx-global-header-inner">
    <a class="fjx-global-brand" href="/" aria-label="FJX Studio home">
      <span class="fjx-global-brand-mark" aria-hidden="true">FJ</span>
      <span>FJX</span><span class="fjx-global-brand-studio">Studio</span>
    </a>
    <nav class="fjx-global-nav" aria-label="Main navigation">
      <a href="/">Home</a><a href="#about" data-section="about">About Us</a>
      <a href="#services" data-section="services">Services</a><a href="#portfolio" data-section="portfolio">Portfolio</a>
      <a href="/articles/">Articles</a><a href="/blog/">Blogs</a>
      <a href="#pricing" data-section="pricing">Pricing</a>
      <a href="#testimonials" data-section="testimonials">Reviews</a>
      <a href="#team" data-section="team">Team</a><a href="#contact" data-section="contact">Contact</a>
      <a class="fjx-nav-quote" href="#contact" data-section="contact">Get a Quote</a>
      <a class="fjx-nav-book" href="${BOOK_NOW}" target="_blank" rel="noopener noreferrer">Book Now</a>
    </nav>
    <button class="fjx-global-menu-toggle" type="button" aria-expanded="false" aria-controls="fjx-global-mobile-panel" aria-label="Open menu">☰</button>
  </div>
  <div class="fjx-global-mobile-panel" id="fjx-global-mobile-panel">
    <nav aria-label="Mobile navigation">
      <a href="/">Home</a><a href="#about" data-section="about">About Us</a>
      <a href="#services" data-section="services">Services</a><a href="#portfolio" data-section="portfolio">Portfolio</a>
      <a href="/articles/">Articles</a><a href="/blog/">Blogs</a>
      <a href="#pricing" data-section="pricing">Pricing</a>
      <a href="#testimonials" data-section="testimonials">Reviews</a>
      <a href="#team" data-section="team">Team</a><a href="#contact" data-section="contact">Contact</a>
      <a class="fjx-nav-quote" href="#contact" data-section="contact">Get a Quote</a>
      <a class="fjx-nav-book" href="${BOOK_NOW}" target="_blank" rel="noopener noreferrer">Book Now</a>
    </nav>
  </div>
</header>`;

const SCRIPT = `<script id="fjx-homepage-header-script">
(function(){
  var header=document.getElementById('fjx-site-header');
  if(!header||header.dataset.ready==='true')return;
  header.dataset.ready='true';
  var toggle=header.querySelector('.fjx-global-menu-toggle');
  var panel=header.querySelector('.fjx-global-mobile-panel');
  function closeMenu(){if(!toggle||!panel)return;panel.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');toggle.textContent='☰';}
  if(toggle&&panel)toggle.addEventListener('click',function(){var open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));toggle.setAttribute('aria-label',open?'Open menu':'Close menu');toggle.textContent=open?'☰':'×';panel.classList.toggle('is-open',!open);});
  function syncScroll(){header.classList.toggle('is-scrolled',window.scrollY>20);}
  syncScroll();window.addEventListener('scroll',syncScroll,{passive:true});
  var routes={about:'/about-us/#about',services:'/services/',portfolio:'/portfolio/#portfolio',pricing:'/packages/#pricing',testimonials:'/reviews/#testimonials',team:'/about-us/#team',contact:'/contact/#contact'};
  function findTarget(key){
    var aliases={services:['services'],testimonials:['testimonials','fjx-global-reviews'],pricing:['pricing'],contact:['contact'],portfolio:['portfolio'],about:['about'],team:['team']};
    var ids=aliases[key]||[key];
    for(var i=0;i<ids.length;i++){var byId=document.getElementById(ids[i]);if(byId)return byId;}
    var selectors={services:'.services-section,[data-section="services"]',testimonials:'.fjx-reviews-section,[data-section="reviews"]',pricing:'.fjx-price-section,.pricing-section,[data-section="pricing"]',contact:'.contact-section,[data-section="contact"]',portfolio:'.portfolio-page-grid,[data-section="portfolio"]',about:'.about-section,[data-section="about"]',team:'.team-section,[data-section="team"]'};
    return selectors[key]?document.querySelector(selectors[key]):null;
  }
  header.addEventListener('click',function(e){
    var link=e.target.closest('a');if(!link||!header.contains(link))return;
    var key=link.getAttribute('data-section');
    if(!key){closeMenu();return;}
    e.preventDefault();closeMenu();
    var target=findTarget(key);
    if(target){if(!target.id)target.id=key;history.replaceState(null,'','#'+target.id);target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
    else{window.location.href=routes[key]||'/';}
  });
})();
</script>`;

async function walk(dir){
  let entries;try{entries=await fs.readdir(dir,{withFileTypes:true});}catch{return;}
  for(const entry of entries){
    const file=path.join(dir,entry.name);
    if(entry.isDirectory())await walk(file);
    else if(entry.isFile()&&entry.name.toLowerCase().endsWith('.html')&&!entry.name.toLowerCase().startsWith('yandex_'))await update(file);
  }
}
async function update(file){
  let html=await fs.readFile(file,'utf8');
  if(!/<body\b/i.test(html)||!/<head\b/i.test(html))return;
  html=html.replace(/<header\b[^>]*class=["'][^"']*fjx-global-header[^"']*["'][^>]*>[\s\S]*?<\/header>/i,NAV);
  if(!html.includes('id="fjx-homepage-header-style"'))html=html.replace(/<\/head>/i,'<style id="fjx-homepage-header-style">'+STYLE+'</style></head>');
  html=html.replace(/<script\b[^>]*id=["']fjx-global-layout-script["'][^>]*>[\s\S]*?<\/script>/i,SCRIPT);
  if(!html.includes('id="fjx-homepage-header-script"'))html=html.replace(/<\/body>/i,SCRIPT+'</body>');
  html=html.replace(/<a\b(?=[^>]*id=["']fjx-book-now-sitewide["'])[^>]*>[\s\S]*?<\/a>/gi,'');
  await fs.writeFile(file,html,'utf8');
}
await walk(ROOT);
console.log('[homepage-header] Unified static-page headers with the homepage header design and section-aware navigation.');
