import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public");
const base = "https://www.fjxstudio.com";
const states = [
["alabama","Alabama","AL"],["alaska","Alaska","AK"],["arizona","Arizona","AZ"],["arkansas","Arkansas","AR"],["california","California","CA"],["colorado","Colorado","CO"],["connecticut","Connecticut","CT"],["delaware","Delaware","DE"],["florida","Florida","FL"],["georgia","Georgia","GA"],["hawaii","Hawaii","HI"],["idaho","Idaho","ID"],["illinois","Illinois","IL"],["indiana","Indiana","IN"],["iowa","Iowa","IA"],["kansas","Kansas","KS"],["kentucky","Kentucky","KY"],["louisiana","Louisiana","LA"],["maine","Maine","ME"],["maryland","Maryland","MD"],["massachusetts","Massachusetts","MA"],["michigan","Michigan","MI"],["minnesota","Minnesota","MN"],["mississippi","Mississippi","MS"],["missouri","Missouri","MO"],["montana","Montana","MT"],["nebraska","Nebraska","NE"],["nevada","Nevada","NV"],["new-hampshire","New Hampshire","NH"],["new-jersey","New Jersey","NJ"],["new-mexico","New Mexico","NM"],["new-york","New York","NY"],["north-carolina","North Carolina","NC"],["north-dakota","North Dakota","ND"],["ohio","Ohio","OH"],["oklahoma","Oklahoma","OK"],["oregon","Oregon","OR"],["pennsylvania","Pennsylvania","PA"],["rhode-island","Rhode Island","RI"],["south-carolina","South Carolina","SC"],["south-dakota","South Dakota","SD"],["tennessee","Tennessee","TN"],["texas","Texas","TX"],["utah","Utah","UT"],["vermont","Vermont","VT"],["virginia","Virginia","VA"],["washington","Washington","WA"],["west-virginia","West Virginia","WV"],["wisconsin","Wisconsin","WI"],["wyoming","Wyoming","WY"]
];
const esc = v => String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const css = '*{box-sizing:border-box}body{margin:0;font-family:Inter,Arial,sans-serif;color:#202326;line-height:1.7}.wrap{width:min(1100px,calc(100% - 40px));margin:auto}a{color:#426d26}.top,.foot{padding:22px 0;border-bottom:1px solid #e6e9e2}.brand{font-size:22px;font-weight:800;text-decoration:none;color:#202326}.brand span{color:#82a92b}.hero{padding:68px 0;background:linear-gradient(135deg,#fff 55%,#f4f8e9)}.eyebrow{font-size:13px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#63831e}h1{font-size:clamp(36px,6vw,58px);line-height:1.1;letter-spacing:-.04em;margin:14px 0}.lead{font-size:18px;color:#626b70;max-width:900px}.cta{display:inline-block;margin-top:16px;padding:12px 20px;background:#9fe870;border-radius:10px;color:#17210f;text-decoration:none;font-weight:800}.section{padding:48px 0}.band{background:#f7f9f5}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.item{padding:22px;border:1px solid #e6e9e2;border-radius:15px;background:#fff}.item h2,.item h3{margin:0 0 8px;font-size:19px;line-height:1.35}.item p{margin:0;color:#626b70}.note{padding:18px;border-left:4px solid #9fe870;background:#f4f8e9;color:#465044}.foot{border-top:1px solid #e6e9e2;border-bottom:0;color:#626b70}@media(max-width:650px){.hero{padding:46px 0}.section{padding:34px 0}}';
const industries = [
["Real estate virtual assistant","Real estate administrative support","Lead and contact record updates, listing data coordination, appointment scheduling, transaction checklist administration and follow-up tracking. Tasks follow broker and client instructions; licensed real estate activities remain with appropriately licensed professionals."],
["Property management virtual assistant","Property management administration","Tenant inquiry routing, maintenance request logging, lease-file organization, inspection scheduling coordination and rent-record administration using client-approved systems. The assistant does not make legal, tenancy or property decisions."],
["Healthcare virtual assistant","Healthcare administrative support","Appointment administration, non-clinical patient inquiry routing, document organization, referral tracking and data entry within client-approved systems. Access to protected health information requires an appropriate agreement, safeguards and authorized access."],
["Legal virtual assistant","Legal administrative support","Matter file organization, calendar coordination, document formatting, intake administration and deadline tracking from attorney-provided instructions. No legal advice, legal representation or independent legal judgment is provided."],
["Virtual assistant for coaches","Coaching business administration","Session scheduling, client onboarding administration, program material organization, CRM updates, email coordination and payment-status record tracking."],
["Financial advisor virtual assistant","Financial services administrative support","Meeting coordination, CRM maintenance, document checklist tracking, client communication administration and report preparation from approved source data. No investment, tax or financial advice is provided."],
["SaaS virtual assistant","SaaS operations support","CRM and customer record updates, support ticket triage, onboarding checklist administration, knowledge-base content updates, subscription record coordination and usage-report preparation."],
["Construction virtual assistant","Construction business administration","Project document organization, schedule and meeting coordination, subcontractor contact updates, estimate and invoice data entry, purchase-order tracking and job-status reporting from approved information."]
];
const notes = {
"alabama":"Help local property, service and growing businesses organize recurring industry administration and customer follow-up.",
"alaska":"Support distributed teams with remote document coordination, scheduling and consistent record workflows.",
"arizona":"Coordinate property, healthcare, coaching and construction administration through clear remote processes.",
"arkansas":"Give lean industry teams extra capacity for intake, records, scheduling and project administration.",
"california":"Support busy industry operations with structured client records, scheduling and administrative coordination.",
"colorado":"Keep seasonal and project-based workloads organized with documented task and file workflows.",
"connecticut":"Add dependable administrative capacity for client records, calendars and industry-specific documentation.",
"delaware":"Help small teams maintain organized client communications, records and recurring operating tasks.",
"florida":"Coordinate high-volume inquiries, property workflows and seasonal administrative workloads.",
"georgia":"Support property, professional service and growing technology teams with consistent administration.",
"hawaii":"Keep remote client communications, appointment workflows and business records organized.",
"idaho":"Provide practical back-office support for growing property, service and construction businesses.",
"illinois":"Maintain accurate records and coordinated administrative workflows across busy industry teams.",
"indiana":"Organize client intake, project files and recurring operational follow-up.",
"iowa":"Keep scheduling, document control and administrative records consistent.",
"kansas":"Provide reliable support for property, professional service and project-based operations.",
"kentucky":"Coordinate customer inquiries, appointment records and industry administration.",
"louisiana":"Help teams manage changing workloads with organized records and documented follow-up.",
"maine":"Support independent businesses with careful scheduling, client communication and file administration.",
"maryland":"Use clear permissions and documented processes for sensitive client and business information.",
"massachusetts":"Organize information-heavy workflows through accurate records, research and coordination.",
"michigan":"Keep industry documentation, customer follow-up and project tasks moving.",
"minnesota":"Coordinate recurring client administration and project workflows with consistent reporting.",
"mississippi":"Give small teams practical help with records, scheduling and customer inquiries.",
"missouri":"Organize daily industry operations through dependable administration and structured follow-up.",
"montana":"Support remote and distributed operations with clear records and communication routines.",
"nebraska":"Maintain accurate client, project and service records through repeatable workflows.",
"nevada":"Help busy teams coordinate inquiries, appointments and property or service administration.",
"new-hampshire":"Provide flexible support for calendars, document organization and client administration.",
"new-jersey":"Help fast-moving teams manage intake, records, scheduling and project coordination.",
"new-mexico":"Keep client and project records organized through careful remote administration.",
"new-york":"Support high-volume workflows with responsive coordination and accurate administrative records.",
"north-carolina":"Coordinate client communication, project administration and recurring business tasks.",
"north-dakota":"Maintain dependable records, scheduling and remote administrative processes.",
"ohio":"Support operational teams with structured documentation, client records and task tracking.",
"oklahoma":"Reduce routine workload through organized industry administration and follow-up.",
"oregon":"Support service-led and product-focused businesses with client and project administration.",
"pennsylvania":"Keep office administration, client requests and project records organized.",
"rhode-island":"Provide focused support for small teams handling recurring client and office tasks.",
"south-carolina":"Coordinate seasonal inquiries, property administration and routine business workflows.",
"south-dakota":"Keep customer and project records accurate with structured remote support.",
"tennessee":"Support changing workloads with client coordination and project administration.",
"texas":"Add capacity for busy property, professional service and construction operations.",
"utah":"Keep growing business workflows consistent with reliable administrative support.",
"vermont":"Support independent businesses with careful records, scheduling and client communication.",
"virginia":"Coordinate sensitive documentation and client workflows with clear approval boundaries.",
"washington":"Support technology and service businesses with customer, project and operational administration.",
"west-virginia":"Give small teams dependable help with records, calendars and daily business tasks.",
"wisconsin":"Maintain accurate client and project records alongside recurring administration.",
"wyoming":"Support remote business operations with organized documentation and clear reporting."
};
const faq = [
["What industry virtual assistant services are available in {state}?","FJX Studio offers remote administrative support for real estate, property management, healthcare administration, legal administration, coaches, financial advisors, SaaS businesses and construction companies."],
["Can you provide remote industry support in {state}?","Yes. FJX Studio provides remote support to businesses serving {state}. This page describes remote service coverage and does not imply a physical office or on-site staffing in the state."],
["Can an assistant access client or patient records?","Only when the client has authorized the access, the platform and engagement support it, and required agreements and safeguards are in place. Use named accounts, least-privilege permissions and multifactor authentication."],
["Do you provide legal, medical, accounting or investment advice?","No. Services are administrative only. Licensed professionals retain responsibility for clinical care, legal advice, accounting judgments, investment recommendations and regulated decisions."],
["How do you manage approvals and confidentiality?","The business retains account ownership and final decision-making. We agree on scope, access controls, secure file handling, review steps and escalation procedures before work begins."]
];
for (const [slug,state,code] of states) {
 const folder=slug+"-"+code.toLowerCase()+"-us";
 const url=base+"/us/"+folder+"/virtual-assistant-industry-services/";
 const title="Industry Virtual Assistant Services in "+state+" | FJX Studio";
 const description="Remote industry virtual assistant services for "+state+": real estate, property management, healthcare, legal, coaches, financial advisors, SaaS and construction administration.";
 const intro="FJX Studio provides remote industry-focused virtual assistant support to businesses serving "+state+". Delegate defined client administration, scheduling, records, documentation and project coordination through approved workflows and access controls.";
 const faqs=faq.map(([q,a])=>[q.replaceAll("{state}",state),a.replaceAll("{state}",state)]);
 const schema={"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Industry Virtual Assistant Services in "+state,"serviceType":industries.map(x=>x[0]).join(", "),"description":description,"url":url,"provider":{"@type":"Organization","name":"FJX Studio","url":base+"/"},"areaServed":{"@type":"AdministrativeArea","name":state+", United States"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":base+"/"},{"@type":"ListItem","position":2,"name":"United States","item":base+"/us/"},{"@type":"ListItem","position":3,"name":state,"item":base+"/us/"+folder+"/"},{"@type":"ListItem","position":4,"name":"Industry Virtual Assistant Services","item":url}]},{"@type":"FAQPage","mainEntity":faqs.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))}]};
 const cards=industries.map(([name,heading,desc])=>'<article class="item"><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p></article>').join("");
 const faqCards=faqs.map(([q,a])=>'<article class="item"><h3>'+esc(q)+'</h3><p>'+esc(a)+'</p></article>').join("");
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+url+'"><meta property="og:type" content="website"><meta property="og:site_name" content="FJX Studio"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+url+'"><meta name="twitter:card" content="summary"><script type="application/ld+json">'+JSON.stringify(schema)+'</script><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>'+css+'</style></head><body><header class="top"><div class="wrap"><a class="brand" href="/">FJX <span>Studio</span></a></div></header><main><section class="hero"><div class="wrap"><div class="eyebrow">Remote industry support · '+esc(state)+' · United States</div><h1>Industry Virtual Assistant Services in '+esc(state)+'</h1><p class="lead">'+esc(intro)+'</p><p>'+esc(notes[slug])+'</p><a class="cta" href="/contact/">Discuss Your Requirements</a></div></section><section class="section"><div class="wrap"><h2>Industry-specific virtual assistant services</h2><p class="lead">Choose administrative support aligned with your business sector. Tasks are completed from approved instructions and source information, with professional decisions retained by your qualified team.</p><div class="grid">'+cards+'</div></div></section><section class="section band"><div class="wrap"><h2>How remote industry support works</h2><div class="grid"><article class="item"><h3>1. Define scope and boundaries</h3><p>Confirm industry, systems, recurring tasks, data handling requirements, deliverables and escalation rules.</p></article><article class="item"><h3>2. Set secure access</h3><p>Use named accounts, least-privilege permissions, multifactor authentication and appropriate confidentiality or data-processing agreements.</p></article><article class="item"><h3>3. Review completed work</h3><p>Check records, exceptions, accuracy and turnaround. Your qualified team retains professional judgment and final approvals.</p></article></div></div></section><section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">'+faqCards+'</div></div></section><section class="section band"><div class="wrap"><div class="note">FJX Studio offers remote service coverage for businesses serving '+esc(state)+'. This page does not represent a local office or on-site staffing promise. Services are administrative and do not replace licensed clinical, legal, accounting, financial or construction professionals. Sensitive information is handled only under an agreed scope and appropriate safeguards.</div><h2>Explore related virtual assistant services</h2><p><a href="/virtual-assistant-services/">All virtual assistant services</a> · <a href="/virtual-assistant-priority-1/">Core virtual assistant services</a> · <a href="/virtual-assistant-priority-2/">Specialist virtual assistant services</a> · <a href="/virtual-assistant-priority-3/">Industry virtual assistant services</a></p><a class="cta" href="/contact/">Contact FJX Studio</a></div></section></main><footer class="foot"><div class="wrap">© 2026 FJX Studio · Remote business support · <a href="/us/">United States service areas</a></div></footer></body></html>';
 const dir=path.join(root,"us",folder,"virtual-assistant-industry-services");
 fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,"index.html"),html,"utf8");
 const sitemapPath=path.join(root,"sitemap.xml");
 let sitemap=fs.readFileSync(sitemapPath,"utf8");
 const loc="<loc>"+url+"</loc>";
 if(!sitemap.includes(loc)) sitemap=sitemap.replace("</urlset>","  <url>"+loc+"<lastmod>2026-12-02</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>");
 fs.writeFileSync(sitemapPath,sitemap,"utf8");
 const hubPath=path.join(root,"us",folder,"index.html");
 if(fs.existsSync(hubPath)){
  let hub=fs.readFileSync(hubPath,"utf8");
  const oldLink='<section><h2>Industry Virtual Assistant Services in '+esc(state)+'</h2><p>Remote real estate, property management, healthcare, legal, coaching, financial services, SaaS and construction administration.</p><p><a href="/us/'+folder+'/virtual-assistant-industry-services/">Explore industry virtual assistant services in '+esc(state)+'</a></p></section>';
  const link='<section class="section"><div class="wrap"><div class="grid"><article class="item"><h2>Industry Virtual Assistant Services in '+esc(state)+'</h2><p class="muted">Remote real estate, property management, healthcare, legal, coaching, financial services, SaaS and construction administration.</p><a href="/us/'+folder+'/virtual-assistant-industry-services/">Explore industry virtual assistant services in '+esc(state)+'</a></article></div></div></section>';
  if(hub.includes(oldLink)) hub=hub.replace(oldLink,link); else if(!hub.includes('/us/'+folder+'/virtual-assistant-industry-services/')) hub=hub.replace("</main>",link+"</main>");
  fs.writeFileSync(hubPath,hub,"utf8");
 }
}
console.log("Generated 50 US state-specific industry virtual assistant pages.");
