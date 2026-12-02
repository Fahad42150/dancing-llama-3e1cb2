import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public");
const base = "https://www.fjxstudio.com";
const slug = "virtual-assistant-for-startups";
const states = [
  ["Alabama","AL"],["Alaska","AK"],["Arizona","AZ"],["Arkansas","AR"],["California","CA"],
  ["Colorado","CO"],["Connecticut","CT"],["Delaware","DE"],["Georgia","GA"],["Hawaii","HI"],
  ["Idaho","ID"],["Illinois","IL"],["Indiana","IN"],["Iowa","IA"],["Kansas","KS"],
  ["Kentucky","KY"],["Louisiana","LA"],["Maine","ME"],["Maryland","MD"],["Massachusetts","MA"],
  ["Michigan","MI"],["Minnesota","MN"],["Mississippi","MS"],["Missouri","MO"],["Montana","MT"],
  ["Nebraska","NE"],["Nevada","NV"],["New Hampshire","NH"],["New Jersey","NJ"],["New Mexico","NM"],
  ["New York","NY"],["North Carolina","NC"],["North Dakota","ND"],["Ohio","OH"],["Oklahoma","OK"],
  ["Oregon","OR"],["Pennsylvania","PA"],["Rhode Island","RI"],["South Carolina","SC"],["South Dakota","SD"],
  ["Tennessee","TN"],["Texas","TX"],["Utah","UT"],["Vermont","VT"],["Virginia","VA"],
  ["Washington","WA"],["West Virginia","WV"],["Wisconsin","WI"],["Wyoming","WY"]
];

const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const css = '*{box-sizing:border-box}body{margin:0;font-family:Inter,Arial,sans-serif;color:#202326;line-height:1.7}.wrap{width:min(1100px,calc(100% - 40px));margin:auto}a{color:#426d26}.top,.foot{padding:22px 0;border-bottom:1px solid #e6e9e2}.brand{font-size:22px;font-weight:800;text-decoration:none;color:#202326}.brand span{color:#82a92b}.hero{padding:68px 0;background:linear-gradient(135deg,#fff 55%,#f4f8e9)}.eyebrow{font-size:13px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#63831e}h1{font-size:clamp(36px,6vw,58px);line-height:1.1;letter-spacing:-.04em;margin:14px 0}.lead{font-size:18px;color:#626b70;max-width:900px}.cta{display:inline-block;margin-top:16px;padding:12px 20px;background:#9fe870;border-radius:10px;color:#17210f;text-decoration:none;font-weight:800}.section{padding:48px 0}.band{background:#f7f9f5}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.item{padding:22px;border:1px solid #e6e9e2;border-radius:15px;background:#fff}.item h2,.item h3{margin:0 0 8px;font-size:19px;line-height:1.35}.item p{margin:0;color:#626b70}.note{padding:18px;border-left:4px solid #9fe870;background:#f4f8e9;color:#465044}.keywords{display:flex;flex-wrap:wrap;gap:9px}.keyword{padding:7px 11px;border:1px solid #e1e8d8;border-radius:999px;background:#fff;font-size:14px}@media(max-width:650px){.hero{padding:46px 0}.section{padding:34px 0}}';

const services = [
  ["Founder and executive administration","Calendar and inbox coordination, meeting preparation, action-item tracking, document formatting and routine follow-up so founders can protect time for product and customer priorities."],
  ["CRM and lead operations","Contact cleanup, lead and opportunity updates, pipeline hygiene, activity logging and follow-up reminders using your approved CRM rules. Your team owns qualification, pricing and sales decisions."],
  ["Customer onboarding administration","Welcome email coordination, onboarding checklist updates, account setup task tracking, knowledge-base formatting and handoff coordination using approved instructions."],
  ["Project and launch coordination","Task-board maintenance, milestone reminders, meeting notes, launch checklist updates and cross-functional follow-up to keep agreed work visible."],
  ["Research and data organization","Competitor and market information gathering from specified sources, spreadsheet preparation, contact research and source-linked summaries for founder review."],
  ["Ecommerce and SaaS operations support","Product and content updates, order administration, subscription record coordination and support-ticket triage where these tasks are part of the startup's operating model."]
];
const faqTemplate = state => [
  ["What does a startup virtual assistant do?", "A startup virtual assistant handles delegated administrative and operational tasks such as founder scheduling, CRM updates, customer onboarding coordination, project tracking, research and routine back-office work."],
  ["Can I hire a virtual assistant for my startup in " + state + "?", "Yes. FJX Studio provides remote administrative and operations support to founders and startups serving " + state + ". This is remote service coverage, not a claim of a local office or on-site staffing."],
  ["Is this suitable for early-stage founders?", "It can suit founders with recurring tasks that can be documented, delegated and reviewed. Start with a focused task list, clear access permissions and measurable deliverables before expanding the scope."],
  ["Can an assistant manage CRM and customer onboarding?", "An assistant can update records, maintain checklists, coordinate approved messages and track handoffs. Your team retains ownership of customer promises, sales decisions, product access and sensitive escalations."],
  ["Can a virtual assistant help with fundraising research?", "An assistant can organize publicly available research, maintain a contact tracker, schedule meetings and format founder-approved materials. They do not provide investment, securities, legal or fundraising advice."],
  ["How is startup data protected?", "Use named user accounts, least-privilege permissions, multifactor authentication, approved file-sharing and documented offboarding. Access to confidential information is limited to the agreed scope and appropriate safeguards."]
];

function renderState([state, code]) {
  const folder = state.toLowerCase().replaceAll(" ", "-") + "-" + code.toLowerCase() + "-us";
  const url = base + "/us/" + folder + "/" + slug + "/";
  const title = "Startup Virtual Assistant in " + state + " | Founder & Operations Support | FJX Studio";
  const description = "Remote startup virtual assistant services for " + state + " founders: founder admin, CRM updates, customer onboarding, research, project coordination and back-office support.";
  const faqs = faqTemplate(state);
  const schema = {"@context":"https://schema.org","@graph":[
    {"@type":"Service","name":"Startup Virtual Assistant Services in " + state,"serviceType":"Startup virtual assistant, founder administrative support, startup operations assistance","description":description,"url":url,"provider":{"@type":"Organization","name":"FJX Studio","url":base + "/"},"areaServed":{"@type":"AdministrativeArea","name":state + ", United States"}},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":"Home","item":base + "/"},
      {"@type":"ListItem","position":2,"name":"United States","item":base + "/us/"},
      {"@type":"ListItem","position":3,"name":state,"item":base + "/us/" + folder + "/"},
      {"@type":"ListItem","position":4,"name":"Startup Virtual Assistant","item":url}]},
    {"@type":"FAQPage","mainEntity":faqs.map(([question,answer])=>({"@type":"Question","name":question,"acceptedAnswer":{"@type":"Answer","text":answer}}))}
  ]};
  const serviceCards = services.map(([heading,body])=>'<article class="item"><h3>'+esc(heading)+'</h3><p>'+esc(body)+'</p></article>').join("");
  const faqCards = faqs.map(([question,answer])=>'<article class="item"><h3>'+esc(question)+'</h3><p>'+esc(answer)+'</p></article>').join("");
  const chips = ["startup virtual assistant " + state,"virtual assistant for startups " + state,"virtual assistant for entrepreneurs " + state,"startup administrative assistant","founder assistant","startup operations assistant","virtual assistant for startup founders","startup back-office support"].map(k=>'<span class="keyword">'+esc(k)+'</span>').join("");
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+url+'"><meta property="og:type" content="website"><meta property="og:site_name" content="FJX Studio"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+url+'"><meta name="twitter:card" content="summary"><script type="application/ld+json">'+JSON.stringify(schema)+'</script><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>'+css+'</style></head><body><header class="top"><div class="wrap"><a class="brand" href="/">FJX <span>Studio</span></a></div></header><main><section class="hero"><div class="wrap"><div class="eyebrow">Remote startup support · '+esc(state)+' · United States</div><h1>Startup Virtual Assistant Services in '+esc(state)+'</h1><p class="lead">Build more operating capacity without adding every recurring task to the founder’s calendar. FJX Studio provides remote startup virtual assistant support for founders and growing teams serving '+esc(state)+', including administration, CRM upkeep, customer onboarding coordination, research and project follow-through.</p><p>Delegate repeatable operational work with a defined scope, documented processes and clear review checkpoints. Your founders and specialist advisers retain strategic, financial and regulated decisions.</p><a class="cta" href="/contact/">Discuss Startup Support</a></div></section><section class="section"><div class="wrap"><h2>Startup virtual assistant tasks we can support</h2><p class="lead">Start with a documented task list, clear ownership and agreed review checkpoints. Add capacity as your workflows become repeatable.</p><div class="grid">'+serviceCards+'</div></div></section><section class="section band"><div class="wrap"><h2>Who this startup assistant service is for in '+esc(state)+'</h2><div class="grid"><article class="item"><h3>Early-stage founders</h3><p>Founders who need help protecting focus time by delegating scheduling, research organization, meeting follow-up and recurring administration.</p></article><article class="item"><h3>Small startup teams</h3><p>Teams that need a consistent owner for CRM hygiene, customer onboarding checklists, project updates and internal coordination.</p></article><article class="item"><h3>Growing digital businesses</h3><p>Product-led and SaaS teams that need administrative support around customer records, support queues, content updates and launch coordination.</p></article></div></div></section><section class="section"><div class="wrap"><h2>Startup virtual assistant keyword focus</h2><p>This page targets the '+esc(state)+' startup-support search cluster and closely related founder-assistance terms, rather than creating separate pages for near-identical keyword variants.</p><div class="keywords">'+chips+'</div></div></section><section class="section band"><div class="wrap"><h2>How remote startup support works</h2><div class="grid"><article class="item"><h3>1. Scope the work</h3><p>Choose repeatable tasks, tools, expected turnaround, deliverables and escalation rules.</p></article><article class="item"><h3>2. Set permissions</h3><p>Use named accounts, least-privilege access, multifactor authentication and approved file-sharing. Keep ownership of business accounts with your company.</p></article><article class="item"><h3>3. Review outcomes</h3><p>Use a task tracker and regular quality checks. Your founder and specialist team retain strategic and regulated decisions.</p></article></div></div></section><section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">'+faqCards+'</div></div></section><section class="section band"><div class="wrap"><div class="note">FJX Studio provides remote service coverage for businesses serving '+esc(state)+'. This page does not claim a local office or on-site staffing. Administrative support does not include legal, tax, accounting, investment, HR compliance or other regulated professional advice. Access to confidential or personal information is limited to an agreed scope and appropriate safeguards.</div><h2>Explore related services</h2><p><a href="/virtual-assistant-services/">Virtual assistant services</a> · <a href="/virtual-assistant-priority-1/">Core virtual assistant services</a> · <a href="/us/'+folder+'/virtual-assistant-services/">Virtual assistant services in '+esc(state)+'</a></p><a class="cta" href="/contact/">Contact FJX Studio</a></div></section></main><footer class="foot"><div class="wrap">© 2026 FJX Studio · Remote business support · <a href="/us/">United States service areas</a></div></footer></body></html>';
  const outputDir = path.join(root,"us",folder,slug);
  fs.mkdirSync(outputDir,{recursive:true});
  fs.writeFileSync(path.join(outputDir,"index.html"),html,"utf8");
  const stateHub = path.join(root,"us",folder,"virtual-assistant-services","index.html");
  if (fs.existsSync(stateHub)) {
    let hub = fs.readFileSync(stateHub,"utf8");
    const link = '<section class="section band"><div class="wrap"><h2>Startup virtual assistant support in '+esc(state)+'</h2><p>Founder administration, CRM upkeep, customer onboarding coordination and startup operations assistance.</p><p><a href="/us/'+folder+'/'+slug+'/">Explore startup virtual assistant services in '+esc(state)+'</a></p></div></section>';
    if (!hub.includes("/us/"+folder+"/"+slug+"/")) {
      hub = hub.replace("</main>",link+"</main>");
      fs.writeFileSync(stateHub,hub,"utf8");
    }
  }
  return url;
}

const urls = states.map(renderState);
const sitemapPath = path.join(root,"sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  let sitemap = fs.readFileSync(sitemapPath,"utf8");
  for (const url of urls) {
    const loc = "<loc>"+url+"</loc>";
    if (!sitemap.includes(loc)) sitemap = sitemap.replace("</urlset>","  <url>"+loc+"<lastmod>2026-12-02</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>");
  }
  fs.writeFileSync(sitemapPath,sitemap,"utf8");
}
console.log("Generated "+urls.length+" additional state startup virtual assistant pages.");
