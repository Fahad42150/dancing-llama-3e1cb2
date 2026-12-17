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
["Shopify virtual assistant","Shopify store administration","Product and collection updates, catalog organization, order administration, inventory record maintenance and routine storefront content changes using approved instructions."],
["Amazon virtual assistant","Amazon seller support","Listing data maintenance, flat-file preparation, catalog checks, order-record administration and seller account task tracking within assigned permissions."],
["WordPress virtual assistant","WordPress website administration","Page and post updates, media uploads, content formatting, plugin update coordination and website content checks under an agreed approval process."],
["Social media virtual assistant","Social media administration","Content calendar maintenance, post scheduling, community inbox triage, asset organization and performance report preparation from approved materials."],
["Executive virtual assistant","Executive administrative support","Calendar coordination, meeting preparation, travel research, inbox organization, document formatting and action-item tracking."],
["CRM virtual assistant","CRM administration","Contact and company record updates, data cleanup, pipeline administration, task reminders, list segmentation and routine CRM reporting."],
["QuickBooks virtual assistant","QuickBooks administrative support","Transaction data organization, invoice and receipt entry, document matching and bookkeeping workflow assistance. Reconciliations, tax advice and financial decisions remain with your qualified professional."],
["Market research virtual assistant","Market research support","Desk research, competitor and market data collection, source logging, spreadsheet organization and concise research summaries."],
["Project management virtual assistant","Project coordination support","Task-board maintenance, status updates, meeting notes, deadline tracking, document organization and project follow-up."]
];
const stateNotes = {
"alabama":"Support growing local teams with dependable platform administration, organized customer records and clear task handoffs.",
"alaska":"Coordinate remote-first workflows with documented updates, organized records and consistent communication across distributed teams.",
"arizona":"Keep digital operations organized as product catalogs, campaigns and customer workloads change.",
"arkansas":"Give lean teams extra capacity for recurring platform tasks, data cleanup and project follow-through.",
"california":"Support fast-moving digital businesses with structured platform administration, research and operational coordination.",
"colorado":"Coordinate seasonal workloads, online operations and project tasks through documented remote processes.",
"connecticut":"Add focused administrative capacity for CRM records, executive workflows and website maintenance.",
"delaware":"Help small teams maintain digital platforms, customer records and repeatable operating routines.",
"florida":"Support changing seasonal demand with organized customer communications, store administration and project tracking.",
"georgia":"Coordinate digital storefronts, customer data and marketing administration with consistent workflows.",
"hawaii":"Keep remote customer, content and platform workflows organized with clear handoffs and reporting.",
"idaho":"Provide practical support for growing businesses managing online platforms and recurring admin tasks.",
"illinois":"Maintain accurate business data and coordinated workflows across multiple teams and digital tools.",
"indiana":"Organize platform updates, customer records and project follow-up through consistent procedures.",
"iowa":"Keep routine digital administration, data quality and project records on track.",
"kansas":"Provide reliable support for online operations, executive tasks and customer data maintenance.",
"kentucky":"Coordinate customer records, website content and recurring project administration.",
"louisiana":"Help teams manage changing workloads with organized platform tasks and documented follow-up.",
"maine":"Support independent businesses with careful website, CRM and social content administration.",
"maryland":"Use clear access controls and documented processes for CRM, executive and digital operations support.",
"massachusetts":"Organize information-heavy workflows through research, CRM maintenance and project coordination.",
"michigan":"Keep platform records, content workflows and project tasks moving with consistent updates.",
"minnesota":"Coordinate recurring digital operations and business administration with clear reporting.",
"mississippi":"Give small teams practical help with platform maintenance, customer data and task tracking.",
"missouri":"Organize daily digital operations through dependable administration and structured follow-up.",
"montana":"Support distributed teams with remote platform administration and well-maintained business records.",
"nebraska":"Maintain accurate CRM, catalog and project information through repeatable workflows.",
"nevada":"Help busy businesses coordinate online operations, customer records and campaign administration.",
"new-hampshire":"Provide flexible support for executive workflows, website updates and recurring administration.",
"new-jersey":"Help fast-moving teams manage platform data, customer records and project coordination.",
"new-mexico":"Keep digital content and business records organized through careful remote administration.",
"new-york":"Support high-volume digital workflows with responsive coordination and accurate platform data.",
"north-carolina":"Coordinate online operations, social content and project tasks with documented processes.",
"north-dakota":"Maintain dependable records and recurring platform workflows for remote business teams.",
"ohio":"Support operational teams with structured CRM data, platform updates and project tracking.",
"oklahoma":"Reduce routine workload through organized digital administration and task follow-up.",
"oregon":"Support product-focused businesses with storefront, content and customer data administration.",
"pennsylvania":"Keep executive workflows, CRM records and digital operations organized.",
"rhode-island":"Provide focused support for small teams handling website and customer administration.",
"south-carolina":"Coordinate seasonal content, customer records and recurring project tasks.",
"south-dakota":"Keep business data accurate with structured remote administration and reporting.",
"tennessee":"Support changing workloads with platform administration and project coordination.",
"texas":"Add capacity for busy operations through organized digital, CRM and executive support.",
"utah":"Keep growing business workflows consistent with reliable platform and project administration.",
"vermont":"Support independent businesses with careful content maintenance and organized records.",
"virginia":"Coordinate executive administration, data workflows and project reporting with clear approval boundaries.",
"washington":"Support digital and product-led businesses with platform updates, research and customer data organization.",
"west-virginia":"Give small teams dependable help with website administration and recurring business tasks.",
"wisconsin":"Maintain accurate platform and customer records alongside project coordination.",
"wyoming":"Support remote business operations with organized digital administration and clear reporting."
};
const faq = [
["Which specialist virtual assistant services are available?","Specialist support can include Shopify, Amazon, WordPress, social media, executive administration, CRM, QuickBooks administration, market research and project coordination. Scope depends on your tools, access and approved procedures."],
["Can you support businesses in {state} remotely?","Yes. FJX Studio provides remote support to businesses serving {state}. This service-area page does not imply a physical office or on-site staffing in the state."],
["Can a specialist assistant work inside my business software?","Where the platform and task are supported, an assistant can work through named accounts with least-privilege access, multifactor authentication and documented approval rules."],
["Does QuickBooks support include tax or accounting advice?","No. Support is limited to agreed administrative data and document workflows. Accounting judgments, reconciliations requiring professional review, tax advice and financial decisions remain with your qualified accounting professional."],
["How do you manage approvals and account security?","Your business retains account ownership and final decision-making. We use named accounts, least-privilege permissions, multifactor authentication and an agreed review and escalation process."]
];
for (const [slug,name,code] of states) {
  const folder=slug+"-"+code.toLowerCase()+"-us";
  const url=base+"/us/"+folder+"/virtual-assistant-specialist-services/";
  const title="Specialist Virtual Assistant Services in "+name+" | FJX Studio";
  const description="Remote specialist virtual assistant services for "+name+" businesses: Shopify, Amazon, WordPress, social media, executive, CRM, QuickBooks, market research and project coordination.";
  const intro="FJX Studio provides remote specialist virtual assistant support to businesses serving "+name+". Delegate defined platform, executive, CRM, research and project administration tasks through documented workflows, approved access and clear review procedures.";
  const faqs=faq.map(([q,a])=>[q.replaceAll("{state}",name),a.replaceAll("{state}",name)]);
  const schema={"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Specialist Virtual Assistant Services in "+name,"serviceType":services.map(x=>x[0]).join(", "),"description":description,"url":url,"provider":{"@type":"Organization","name":"FJX Studio","url":base+"/"},"areaServed":{"@type":"AdministrativeArea","name":name+", United States"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":base+"/"},{"@type":"ListItem","position":2,"name":"United States","item":base+"/us/"},{"@type":"ListItem","position":3,"name":name,"item":base+"/us/"+folder+"/"},{"@type":"ListItem","position":4,"name":"Specialist Virtual Assistant Services","item":url}]},{"@type":"FAQPage","mainEntity":faqs.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))}]};
  const cards=services.map(([name,heading,desc])=>'<article class="item"><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p></article>').join("");
  const faqCards=faqs.map(([q,a])=>'<article class="item"><h3>'+esc(q)+'</h3><p>'+esc(a)+'</p></article>').join("");
  const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+url+'"><meta property="og:type" content="website"><meta property="og:site_name" content="FJX Studio"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+url+'"><meta name="twitter:card" content="summary"><script type="application/ld+json">'+JSON.stringify(schema)+'</script><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>'+css+'</style></head><body><header class="top"><div class="wrap"><a class="brand" href="/">FJX <span>Studio</span></a></div></header><main><section class="hero"><div class="wrap"><div class="eyebrow">Remote specialist support · '+esc(name)+' · United States</div><h1>Specialist Virtual Assistant Services in '+esc(name)+'</h1><p class="lead">'+esc(intro)+'</p><p>'+esc(stateNotes[slug])+'</p><a class="cta" href="/contact/">Discuss Your Requirements</a></div></section><section class="section"><div class="wrap"><h2>Specialist virtual assistant services</h2><p class="lead">Choose a focused area of support. Tasks are completed using your instructions, approved information and agreed access controls.</p><div class="grid">'+cards+'</div></div></section><section class="section band"><div class="wrap"><h2>How specialist remote support works</h2><div class="grid"><article class="item"><h3>1. Define tools and scope</h3><p>Confirm the platform, recurring tasks, source information, deliverables and escalation rules.</p></article><article class="item"><h3>2. Provide controlled access</h3><p>Use named accounts, least-privilege permissions, multifactor authentication and approved sharing tools.</p></article><article class="item"><h3>3. Review and report</h3><p>Check completed tasks, exceptions, accuracy and turnaround against the agreed workflow.</p></article></div></div></section><section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">'+faqCards+'</div></div></section><section class="section band"><div class="wrap"><div class="note">FJX Studio offers remote service coverage for businesses serving '+esc(name)+'. This page does not represent a local office or on-site staffing promise. QuickBooks-related work is administrative support, not tax, audit or professional accounting advice.</div><h2>Explore related virtual assistant services</h2><p><a href="/virtual-assistant-services/">All virtual assistant services</a> · <a href="/virtual-assistant-priority-1/">Core virtual assistant services</a> · <a href="/virtual-assistant-priority-2/">Specialist virtual assistant services</a> · <a href="/services/">All FJX Studio services</a></p><a class="cta" href="/contact/">Contact FJX Studio</a></div></section></main><footer class="foot"><div class="wrap">© 2026 FJX Studio · Remote business support · <a href="/us/">United States service areas</a></div></footer></body></html>';
  const dir=path.join(root,"us",folder,"virtual-assistant-specialist-services");
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,"index.html"),html,"utf8");
  const loc="<loc>"+url+"</loc>";
  let sitemap=fs.readFileSync(path.join(root,"sitemap.xml"),"utf8");
  if(!sitemap.includes(loc)) sitemap=sitemap.replace("</urlset>","  <url>"+loc+"<lastmod>2026-12-02</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>");
  fs.writeFileSync(path.join(root,"sitemap.xml"),sitemap,"utf8");
  const hubPath=path.join(root,"us",folder,"index.html");
  if(fs.existsSync(hubPath)){
    let hub=fs.readFileSync(hubPath,"utf8");
    const oldLink='<section><h2>Specialist Virtual Assistant Services in '+esc(name)+'</h2><p>Remote Shopify, Amazon, WordPress, social media, executive, CRM, QuickBooks, research and project coordination support.</p><p><a href="/us/'+folder+'/virtual-assistant-specialist-services/">Explore specialist virtual assistant services in '+esc(name)+'</a></p></section>';
    const link='<section class="section"><div class="wrap"><div class="grid"><article class="item"><h2>Specialist Virtual Assistant Services in '+esc(name)+'</h2><p class="muted">Remote Shopify, Amazon, WordPress, social media, executive, CRM, QuickBooks, research and project coordination support.</p><a href="/us/'+folder+'/virtual-assistant-specialist-services/">Explore specialist virtual assistant services in '+esc(name)+'</a></article></div></div></section>';
    if(hub.includes(oldLink)) hub=hub.replace(oldLink,link); else if(!hub.includes('/us/'+folder+'/virtual-assistant-specialist-services/')) hub=hub.replace("</main>",link+"</main>");
    fs.writeFileSync(hubPath,hub,"utf8");
  }
}
console.log("Generated 50 US state-specific specialist virtual assistant pages.");
