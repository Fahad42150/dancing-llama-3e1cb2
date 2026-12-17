import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public");
const base = "https://www.fjxstudio.com";
const states = [
["alabama","Alabama","AL"],["alaska","Alaska","AK"],["arizona","Arizona","AZ"],["arkansas","Arkansas","AR"],["california","California","CA"],["colorado","Colorado","CO"],["connecticut","Connecticut","CT"],["delaware","Delaware","DE"],["florida","Florida","FL"],["georgia","Georgia","GA"],["hawaii","Hawaii","HI"],["idaho","Idaho","ID"],["illinois","Illinois","IL"],["indiana","Indiana","IN"],["iowa","Iowa","IA"],["kansas","Kansas","KS"],["kentucky","Kentucky","KY"],["louisiana","Louisiana","LA"],["maine","Maine","ME"],["maryland","Maryland","MD"],["massachusetts","Massachusetts","MA"],["michigan","Michigan","MI"],["minnesota","Minnesota","MN"],["mississippi","Mississippi","MS"],["missouri","Missouri","MO"],["montana","Montana","MT"],["nebraska","Nebraska","NE"],["nevada","Nevada","NV"],["new-hampshire","New Hampshire","NH"],["new-jersey","New Jersey","NJ"],["new-mexico","New Mexico","NM"],["new-york","New York","NY"],["north-carolina","North Carolina","NC"],["north-dakota","North Dakota","ND"],["ohio","Ohio","OH"],["oklahoma","Oklahoma","OK"],["oregon","Oregon","OR"],["pennsylvania","Pennsylvania","PA"],["rhode-island","Rhode Island","RI"],["south-carolina","South Carolina","SC"],["south-dakota","South Dakota","SD"],["tennessee","Tennessee","TN"],["texas","Texas","TX"],["utah","Utah","UT"],["vermont","Vermont","VT"],["virginia","Virginia","VA"],["washington","Washington","WA"],["west-virginia","West Virginia","WV"],["wisconsin","Wisconsin","WI"],["wyoming","Wyoming","WY"]
];

const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const css = `*{box-sizing:border-box}body{margin:0;font-family:Inter,Arial,sans-serif;color:#202326;line-height:1.7}.wrap{width:min(1100px,calc(100% - 40px));margin:auto}a{color:#426d26}.top,.foot{padding:22px 0;border-bottom:1px solid #e6e9e2}.brand{font-size:22px;font-weight:800;text-decoration:none;color:#202326}.brand span{color:#82a92b}.hero{padding:68px 0;background:linear-gradient(135deg,#fff 55%,#f4f8e9)}.eyebrow{font-size:13px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#63831e}h1{font-size:clamp(36px,6vw,58px);line-height:1.1;letter-spacing:-.04em;margin:14px 0}.lead{font-size:18px;color:#626b70;max-width:900px}.cta{display:inline-block;margin-top:16px;padding:12px 20px;background:#9fe870;border-radius:10px;color:#17210f;text-decoration:none;font-weight:800}.section{padding:48px 0}.band{background:#f7f9f5}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.item{padding:22px;border:1px solid #e6e9e2;border-radius:15px;background:#fff}.item h2,.item h3{margin:0 0 8px;font-size:19px;line-height:1.35}.item p{margin:0;color:#626b70}.note{padding:18px;border-left:4px solid #9fe870;background:#f4f8e9;color:#465044}.foot{border-top:1px solid #e6e9e2;border-bottom:0;color:#626b70}@media(max-width:650px){.hero{padding:46px 0}.section{padding:34px 0}}`;
const services = [
["Administrative virtual assistant","Administrative support","Calendar and inbox coordination, document formatting, data organization, task tracking and routine business administration."],
["eCommerce virtual assistant","eCommerce operations","Product uploads, listing edits, order administration, inventory records, SKU updates and store content maintenance."],
["Data entry virtual assistant","Data entry and spreadsheets","Accurate data entry, spreadsheet cleanup, record updates, online research and structured reporting from approved source information."],
["Customer support virtual assistant","Customer service administration","Ticket and inbox triage, response drafting from approved templates, order-status follow-up and escalation of unresolved customer issues."]
];
const styleLinks = services.map(([name,_,desc]) => '<article class="item"><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p></article>').join("");
const stateInsights = {
"alabama":"Support small teams with repeatable administration, customer follow-up and accurate online store records.",
"alaska":"Help distributed businesses keep customer communications, records and routine operations organized remotely.",
"arizona":"Coordinate growing workloads with consistent admin processes, product data and customer service routines.",
"arkansas":"Reduce day-to-day administrative backlogs with organized records, data entry and customer support assistance.",
"california":"Support busy teams with structured admin workflows, eCommerce operations, data handling and customer care.",
"colorado":"Keep seasonal business activity organized through reliable task tracking, online store updates and customer follow-up.",
"connecticut":"Add dependable administrative capacity for recurring documentation, scheduling and customer communication.",
"delaware":"Give lean teams practical support for inboxes, data entry, store administration and customer requests.",
"florida":"Manage seasonal peaks with organized customer inquiries, order administration and recurring back-office tasks.",
"georgia":"Coordinate customer service, data entry and eCommerce administration across growing business operations.",
"hawaii":"Support remote customer communication, record keeping and store administration with clear handoff procedures.",
"idaho":"Keep small business workflows moving with accurate data entry, administrative coordination and customer follow-up.",
"illinois":"Support larger workloads with structured records, spreadsheet maintenance, order administration and inbox management.",
"indiana":"Organize operational tasks, customer communications and product records with documented processes.",
"iowa":"Maintain accurate spreadsheets, customer records and routine business administration.",
"kansas":"Provide practical support for recurring office tasks, data entry and online store administration.",
"kentucky":"Coordinate customer inquiries, product records and recurring administrative workflows.",
"louisiana":"Help teams handle changing workloads through task coordination, customer follow-up and accurate records.",
"maine":"Support independent businesses with organized customer communication and consistent administrative routines.",
"maryland":"Use documented workflows and access controls for administrative, data and customer support tasks.",
"massachusetts":"Keep information-heavy operations organized through accurate data entry, documentation and task tracking.",
"michigan":"Maintain clear records, customer follow-up and product data across recurring operational workflows.",
"minnesota":"Coordinate recurring administration, customer support and eCommerce tasks with consistent processes.",
"mississippi":"Give small teams practical help with records, inboxes, data entry and customer requests.",
"missouri":"Organize daily operations with dependable administrative support and structured customer follow-up.",
"montana":"Support remote operations with clear customer communication, data maintenance and task coordination.",
"nebraska":"Keep business records and recurring workflows accurate through structured data entry and admin support.",
"nevada":"Handle busy periods with organized customer inquiries, eCommerce administration and follow-up tracking.",
"new-hampshire":"Provide flexible support for scheduling, records, customer communication and routine online operations.",
"new-jersey":"Help fast-moving teams manage inboxes, product records, order administration and customer requests.",
"new-mexico":"Keep distinctive product and customer records organized with careful data entry and administrative support.",
"new-york":"Support high-volume workflows with responsive customer administration, eCommerce tasks and accurate records.",
"north-carolina":"Coordinate daily business tasks, store administration and customer communications.",
"north-dakota":"Maintain dependable records, customer follow-up and recurring administrative processes remotely.",
"ohio":"Support operational teams with structured data, order administration and customer service workflows.",
"oklahoma":"Reduce routine workload through organized administration, data entry and customer follow-up.",
"oregon":"Support product-focused businesses with eCommerce administration, records and customer communication.",
"pennsylvania":"Keep office administration, customer requests and store records organized through clear procedures.",
"rhode-island":"Provide focused support for small teams handling customer service and recurring admin tasks.",
"south-carolina":"Coordinate seasonal customer inquiries, order administration and routine business tasks.",
"south-dakota":"Keep customer and business records accurate with structured remote administrative support.",
"tennessee":"Support changing workloads with customer follow-up, eCommerce administration and task coordination.",
"texas":"Add capacity for busy operations through organized admin, eCommerce, data entry and customer support.",
"utah":"Keep growing business workflows consistent with reliable administrative and online store assistance.",
"vermont":"Support independent businesses with careful record maintenance, customer communication and admin routines.",
"virginia":"Coordinate office administration, data workflows and customer support with clear approval boundaries.",
"washington":"Support digital and product-led businesses with eCommerce tasks, data accuracy and customer communication.",
"west-virginia":"Give small teams dependable help with daily administration, records and customer follow-up.",
"wisconsin":"Maintain accurate product and customer records alongside recurring administrative workflows.",
"wyoming":"Support remote business operations with organized data, customer communication and back-office assistance."
};
let sitemapPath=path.join(root,"sitemap.xml");
let sitemap=fs.readFileSync(sitemapPath,"utf8");
for(const [slug,name,code] of states){
 const folder=slug+"-"+code.toLowerCase()+"-us";
 const url=base+"/us/"+folder+"/virtual-assistant-services/";
 const title="Virtual Assistant Services in "+name+" | Admin, eCommerce & Customer Support | FJX Studio";
 const description="Remote virtual assistant services for "+name+" businesses: administrative support, eCommerce assistance, data entry and customer service.";
 const intro="FJX Studio provides remote virtual assistant support to businesses serving "+name+". Delegate recurring administration, eCommerce tasks, data entry and customer support through documented workflows, clear permissions and agreed review procedures.";
 const faq=[
 ["What virtual assistant services are available for "+name+" businesses?","Core support includes administrative assistance, eCommerce operations, data entry and customer service administration. The exact task list, tools, schedule and deliverables are agreed before work begins."],
 ["Can I hire a virtual assistant remotely in "+name+"?","Yes. FJX Studio provides remote support to businesses serving "+name+". This state page describes remote service coverage and does not imply a physical office or in-person availability in the state."],
 ["Can a virtual assistant manage my online store?","A scoped eCommerce assistant can help with approved product uploads, listing edits, SKU and inventory records, order administration and routine store content updates."],
 ["Can you handle customer emails and data entry?","Yes. We can organize inboxes, draft responses using approved guidance, update records and spreadsheets, and escalate sensitive or unresolved issues to your team."],
 ["How do you protect business account access?","Use named user accounts, least-privilege permissions, multifactor authentication and approved file-sharing. Your business retains ownership of accounts and approves consequential actions."]
 ];
 const schema={"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Virtual Assistant Services in "+name,"serviceType":"Administrative virtual assistant, eCommerce virtual assistant, data entry and customer support","description":description,"url":url,"provider":{"@type":"Organization","name":"FJX Studio","url":base+"/"},"areaServed":{"@type":"AdministrativeArea","name":name+", United States"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":base+"/"},{"@type":"ListItem","position":2,"name":"United States","item":base+"/us/"},{"@type":"ListItem","position":3,"name":name,"item":base+"/us/"+folder+"/"},{"@type":"ListItem","position":4,"name":"Virtual Assistant Services","item":url}]},{"@type":"FAQPage","mainEntity":faq.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))}]};
 const cards=faq.map(([q,a])=>'<article class="item"><h3>'+esc(q)+'</h3><p>'+esc(a)+'</p></article>').join("");
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+url+'"><meta property="og:type" content="website"><meta property="og:site_name" content="FJX Studio"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+url+'"><meta name="twitter:card" content="summary"><script type="application/ld+json">'+JSON.stringify(schema)+'</script><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>'+css+'</style></head><body><header class="top"><div class="wrap"><a class="brand" href="/">FJX <span>Studio</span></a></div></header><main><section class="hero"><div class="wrap"><div class="eyebrow">Remote support · '+esc(name)+' · United States</div><h1>Virtual Assistant Services in '+esc(name)+'</h1><p class="lead">'+esc(intro)+'</p><p>'+esc(stateInsights[slug])+'</p><a class="cta" href="/contact/">Discuss Your Requirements</a></div></section><section class="section"><div class="wrap"><h2>Core virtual assistant services</h2><p class="lead">Choose the support areas that match your recurring workload. Tasks are completed using your instructions, approved information and agreed access controls.</p><div class="grid">'+styleLinks+'</div></div></section><section class="section band"><div class="wrap"><h2>How remote support works</h2><div class="grid"><article class="item"><h3>1. Define the scope</h3><p>List recurring tasks, source information, expected outputs, deadlines and escalation rules.</p></article><article class="item"><h3>2. Set up secure access</h3><p>Provide named accounts with least-privilege access, multifactor authentication and approved sharing tools.</p></article><article class="item"><h3>3. Review delivery</h3><p>Check completed work, unresolved exceptions, accuracy and turnaround against the agreed process.</p></article></div></div></section><section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">'+cards+'</div></div></section><section class="section band"><div class="wrap"><div class="note">FJX Studio offers remote service coverage for businesses serving '+esc(name)+'. This page does not represent a local office, on-site staffing promise or state-specific legal or regulatory advice. Your business retains responsibility for approvals and regulated professional decisions.</div><h2>Explore virtual assistant services</h2><p><a href="/virtual-assistant-services/">All virtual assistant services</a> · <a href="/virtual-assistant-priority-1/">Core virtual assistant services</a> · <a href="/services/">All FJX Studio services</a></p><a class="cta" href="/contact/">Contact FJX Studio</a></div></section></main><footer class="foot"><div class="wrap">© 2026 FJX Studio · Remote business support · <a href="/us/">United States service areas</a></div></footer></body></html>';
 const dir=path.join(root,"us",folder,"virtual-assistant-services");
 fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,"index.html"),html);
 const loc="<loc>"+url+"</loc>";
 if(!sitemap.includes(loc)) sitemap=sitemap.replace("</urlset>","  <url>"+loc+"<lastmod>2026-12-02</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>");
 const hubPath=path.join(root,"us",folder,"index.html");
 if(fs.existsSync(hubPath)){
  let hub=fs.readFileSync(hubPath,"utf8");
  const oldLink='<section><h2>Virtual Assistant Services in '+esc(name)+'</h2><p>Remote administrative, eCommerce, data entry and customer support.</p><p><a href="/us/'+folder+'/virtual-assistant-services/">Explore virtual assistant services in '+esc(name)+'</a></p></section>';
  const link='<section class="section"><div class="wrap"><div class="grid"><article class="item"><h2>Virtual Assistant Services in '+esc(name)+'</h2><p class="muted">Remote administrative, eCommerce, data entry and customer support.</p><a href="/us/'+folder+'/virtual-assistant-services/">Explore virtual assistant services in '+esc(name)+'</a></article></div></div></section>';
  if(hub.includes(oldLink)) hub=hub.replace(oldLink,link); else if(!hub.includes('/us/'+folder+'/virtual-assistant-services/')) hub=hub.replace("</main>",link+"</main>");
  fs.writeFileSync(hubPath,hub);
 }
}
fs.writeFileSync(sitemapPath,sitemap);
console.log("Generated 50 US state-specific core virtual assistant pages.");
