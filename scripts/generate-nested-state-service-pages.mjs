import fs from "node:fs";
import path from "node:path";

const root=path.resolve("public"), base="https://www.fjxstudio.com";
const states=[
["alabama","Alabama","al","apparel, school merchandise and regional retailers"],["alaska","Alaska","ak","outdoor goods, specialty retail and remote-order fulfillment"],["arizona","Arizona","az","home goods, apparel and growing online retailers"],["arkansas","Arkansas","ar","local retailers, apparel sellers and small ecommerce teams"],["california","California","ca","direct-to-consumer brands and multi-channel retailers"],["colorado","Colorado","co","outdoor equipment and active-lifestyle stores"],["connecticut","Connecticut","ct","specialty retail and established small businesses"],["delaware","Delaware","de","independent retailers and online boutiques"],["florida","Florida","fl","apparel, beauty, home and seasonal ecommerce"],["georgia","Georgia","ga","apparel brands, specialty food and regional retailers"],["hawaii","Hawaii","hi","locally made products and tourism-related retail"],["idaho","Idaho","id","outdoor goods and independent online stores"],["illinois","Illinois","il","wholesale, consumer products and multi-category retailers"],["indiana","Indiana","in","manufacturing-led retailers and sports apparel"],["iowa","Iowa","ia","agriculture-related retail and independent ecommerce brands"],["kansas","Kansas","ks","specialty retail, apparel and home goods"],["kentucky","Kentucky","ky","gifts, specialty food and regional ecommerce"],["louisiana","Louisiana","la","event merchandise, apparel and specialty food"],["maine","Maine","me","outdoor products, specialty food and independent retailers"],["maryland","Maryland","md","consumer goods and specialty retailers"],["massachusetts","Massachusetts","ma","education-related retail, technology and apparel"],["michigan","Michigan","mi","automotive accessories, apparel and home goods"],["minnesota","Minnesota","mn","consumer products, outdoor goods and apparel"],["mississippi","Mississippi","ms","independent retailers and local product brands"],["missouri","Missouri","mo","home products, gifts and specialty online retailers"],["montana","Montana","mt","outdoor goods and independent brands"],["nebraska","Nebraska","ne","agriculture-related products and specialty retail"],["nevada","Nevada","nv","events, hospitality retail and direct-to-consumer brands"],["new-hampshire","New Hampshire","nh","outdoor products and specialty goods"],["new-jersey","New Jersey","nj","wholesale, consumer goods and multi-channel retailers"],["new-mexico","New Mexico","nm","artisan goods, apparel and specialty food"],["new-york","New York","ny","fashion, beauty and direct-to-consumer brands"],["north-carolina","North Carolina","nc","apparel, home goods and specialty manufacturing"],["north-dakota","North Dakota","nd","workwear, outdoor goods and independent ecommerce"],["ohio","Ohio","oh","manufacturing, consumer goods and multi-location retailers"],["oklahoma","Oklahoma","ok","apparel, specialty retail and home products"],["oregon","Oregon","or","outdoor products, sustainable goods and independent brands"],["pennsylvania","Pennsylvania","pa","wholesale, specialty food and established retailers"],["rhode-island","Rhode Island","ri","independent boutiques and specialty goods"],["south-carolina","South Carolina","sc","apparel, home goods and seasonal retail"],["south-dakota","South Dakota","sd","outdoor goods and specialty retailers"],["tennessee","Tennessee","tn","music merchandise, apparel and direct-to-consumer brands"],["texas","Texas","tx","apparel, consumer goods and high-volume online retailers"],["utah","Utah","ut","active lifestyle and growing ecommerce brands"],["vermont","Vermont","vt","specialty food, outdoor goods and artisan products"],["virginia","Virginia","va","consumer products, professional services and online retailers"],["washington","Washington","wa","technology accessories, outdoor products and DTC brands"],["west-virginia","West Virginia","wv","independent retailers and outdoor goods"],["wisconsin","Wisconsin","wi","manufacturing, food products and specialty retail"],["wyoming","Wyoming","wy","outdoor goods and independent ecommerce"]];
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const faq=(kind,n)=>kind==="shop"?[
["What can a Shopify virtual assistant do for a "+n+" store?","Support can include product uploads, titles and descriptions, images, collections, variants, SKU records, approved inventory updates, order administration and routine website content changes."],
["Can you update Shopify products and collections?","Yes. We work from your approved product data and instructions to add or edit listings, organize collections, check variants and update supplied images and content."],
["Can you handle order and inventory updates?","We can maintain order notes, status and tracking fields and update inventory records using your authorized workflow. Refunds, cancellations and stock decisions remain subject to your approval."],
["Is the service provided locally in "+n+"?","FJX Studio provides remote support to businesses serving "+n+". The state page describes the service area, not a local office or on-site service promise."]
]:[
["What eCommerce data entry can you provide in "+n+"?","We enter and maintain product titles, descriptions, SKUs, variants, categories, approved pricing fields, inventory records and order details from your supplied source data."],
["Can you work from Excel and CSV files?","Yes. We can format spreadsheets, map columns to platform fields, prepare bulk imports and flag missing or conflicting values for your review."],
["Do you verify product and inventory data?","We check agreed fields for completeness, duplicate records, inconsistent variants and obvious formatting issues. Your team approves commercial details and final stock decisions."],
["Is this an in-person service in "+n+"?","FJX Studio provides remote support to businesses serving "+n+". The state reference is a service-area description, not a claim of a local office."]
];
function build(template,kind,state){
 const [slug,n,code,industries]=state, shop=kind==="shop";
 const parent=shop?"shopify-virtual-assistant-usa":"ecommerce-data-entry-services";
 const url=base+"/"+parent+"/"+slug+"-"+code+"-us/";
 const title=shop?"Shopify Virtual Assistant in "+n+" | Product Uploads & Store Support | FJX Studio":"eCommerce Data Entry Services in "+n+" | FJX Studio";
 const desc=shop?"Remote Shopify virtual assistant support for "+n+" businesses in "+industries+". Product uploads, catalog and collection updates, order administration, inventory records and website content changes.":"Remote eCommerce data entry for "+n+" businesses in "+industries+". Product listings, SKU and variant entry, approved pricing and inventory fields, order records and spreadsheet updates.";
 let html=template;
 const replace=(re,val,label)=>{if(!re.test(html))throw Error("Missing "+label+" in "+parent);html=html.replace(re,val)};
 replace(/<title>[\s\S]*?<\/title>/,"<title>"+esc(title)+"</title>","title");
 replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+esc(desc)+'">',"description");
 replace(/<link rel="canonical"[^>]*>/,'<link rel="canonical" href="'+url+'">',"canonical");
 for(const [key,val] of [["og:title",title],["og:description",desc],["og:url",url],["twitter:title",title],["twitter:description",desc]]){
  const re=new RegExp('<meta (?:property|name)="'+key.replace(":","\\:")+'"[^>]*>');
  replace(re,'<meta '+(key.startsWith("og:")?"property":"name")+'="'+key+'" content="'+esc(val)+'">',key);
 }
 const faqs=faq(kind,n);
 const faqHtml=faqs.map(([q,a])=>'<div class="item"><h3>'+esc(q)+'</h3><p class="muted">'+esc(a)+'</p></div>').join("");
 const cards=shop?[
 ["Product uploads and catalog organization","Add and edit product titles, descriptions, images, categories, collections, tags, SKUs, options and variants using your approved source information."],
 ["Order and inventory administration","Maintain order records, tracking notes and approved inventory fields; flag exceptions and discrepancies for your team."],
 ["Shopify website updates","Update agreed storefront text, product pages, collections, navigation details and routine content within your existing Shopify setup."],
 ["Catalog checks and reporting","Review missing fields, duplicate items, image mismatches and inconsistent product options, then report work completed and items needing approval."]
 ]:[
 ["Product data entry","Enter product names, descriptions, attributes, categories, images, SKUs, barcodes and variants from supplied product sheets."],
 ["Pricing and inventory records","Update approved pricing, sale fields and stock quantities from authorized source files; escalate unclear or conflicting values."],
 ["Order and spreadsheet updates","Maintain order details, status fields, tracking references and Excel, Google Sheets or CSV records."],
 ["Data cleanup and quality checks","Identify duplicates, missing values, inconsistent formatting and incomplete product rows before import or publication."]
 ];
 const cardHtml=cards.map(([h,p])=>'<div class="item"><h3>'+esc(h)+'</h3><p class="muted">'+esc(p)+'</p></div>').join("");
 const h1=shop?"Shopify Virtual Assistant for Online Stores in "+n:"eCommerce Data Entry Services for "+n+" Businesses";
 const intro=shop?"FJX Studio provides remote Shopify virtual assistant support to online stores serving "+n+". Delegate product uploads, product and collection edits, inventory record updates, order administration and routine storefront content changes. Work follows your supplied product data, permissions and approval process.":"FJX Studio provides remote eCommerce data entry services to businesses serving "+n+". We enter product information, SKUs, variants, categories, approved pricing and inventory fields, and order details from your source files. Missing or conflicting data is flagged rather than guessed.";
 const main='<main><section class="hero"><div class="wrap"><div class="eyebrow">FJX Studio · Remote '+(shop?"Shopify virtual assistant":"eCommerce data entry")+' support</div><h1>'+esc(h1)+'</h1><p class="lead">'+esc(intro)+'</p><a class="cta" href="#contact">Discuss Your Requirements</a></div></section><section class="section"><div class="wrap"><h2>'+(shop?"Shopify store administration for ":"Online store data entry support for ")+esc(n)+'</h2><p class="lead">'+esc("Businesses in "+n+" working across "+industries+" often need accurate product information and dependable daily store administration. "+(shop?"Our remote workflow can cover product creation, variant checks, collection placement, approved inventory updates and order tracking notes.":"Our remote workflow can cover spreadsheet imports, SKU and variant entry, product data cleanup, approved inventory updates and order record maintenance.")+" We agree on task volumes, source files, access permissions and review steps before work begins.")+'</p><div class="grid">'+cardHtml+'</div></div></section><section class="section band"><div class="wrap"><h2>How the workflow works</h2><div class="grid"><div class="item"><h3>1. Confirm the task scope</h3><p class="muted">We agree on platforms, fields, source files, task volume, access levels and approval contacts.</p></div><div class="item"><h3>2. Work from approved information</h3><p class="muted">You provide product details, prices, images, inventory values, order rules and publishing instructions. Unclear records are flagged.</p></div><div class="item"><h3>3. Check and report</h3><p class="muted">We review the agreed fields, report completed work and list exceptions requiring your decision.</p></div></div></div></section><section class="section"><div class="wrap"><h2>Frequently asked questions</h2><div class="grid">'+faqHtml+'</div><p class="muted">FJX Studio provides remote support. Platform permissions, source data, workload and approval responsibilities are agreed before engagement.</p><a class="cta" href="#contact">Request a Consultation</a></div></section><section class="section band"><div class="wrap"><h2>Explore related services</h2><div class="links"><a href="/'+parent+'/">'+(shop?"Shopify Virtual Assistant USA":"eCommerce Data Entry Services USA")+'</a><a href="/ecommerce-virtual-assistant/">eCommerce Virtual Assistant</a><a href="/ecommerce-store-management/">eCommerce Store Management</a></div></div></section></main>';
 replace(/<main>[\s\S]*?<\/main>/,main,"main content");
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g)];
 const service={"@context":"https://schema.org","@type":"Service","name":title,"serviceType":shop?"Shopify virtual assistant and online store administration":"eCommerce product and order data entry","description":desc,"url":url,"provider":{"@type":"Organization","@id":base+"/#business","name":"FJX Studio","url":base+"/"},"areaServed":{"@type":"AdministrativeArea","name":n}};
 const faqSchema={"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))};
 if(!schemas.length)throw Error("No JSON-LD in "+parent);
 html=html.replace(schemas[0][0],'<script type="application/ld+json">'+JSON.stringify(service)+'</script>');
 if(schemas.length>1)html=html.replace(schemas[1][0],'<script type="application/ld+json">'+JSON.stringify(faqSchema)+'</script>');
 else html=html.replace("</head>",'<script type="application/ld+json">'+JSON.stringify(faqSchema)+'</script></head>');
 return {path:path.join(root,parent,slug+"-"+code+"-us","index.html"),url,html};
}
for(const [kind,parent] of [["shop","shopify-virtual-assistant-usa"],["data","ecommerce-data-entry-services"]]){
 const templatePath=path.join(root,parent,"index.html");
 if(!fs.existsSync(templatePath))throw Error("Missing template "+templatePath);
 const template=fs.readFileSync(templatePath,"utf8");
 const outputs=states.map(s=>build(template,kind,s));
 for(const p of outputs){fs.mkdirSync(path.dirname(p.path),{recursive:true});fs.writeFileSync(p.path,p.html,"utf8");}
 const links=states.map(s=>'<a href="/'+parent+'/'+s[0]+'-'+s[2]+'-us/">'+s[1]+'</a>').join("");
 const linkSection='<section class="section band"><div class="wrap"><h2>'+(kind==="shop"?"Shopify virtual assistant support by state":"eCommerce data entry services by state")+'</h2><div class="links">'+links+'</div></div></section>';
 const parentHtml=template.replace("</main>",linkSection+"</main>");
 fs.writeFileSync(templatePath,parentHtml,"utf8");
}
let sitemap=fs.readFileSync(path.join(root,"sitemap.xml"),"utf8");
for(const kind of ["shop","data"])for(const s of states){
 const parent=kind==="shop"?"shopify-virtual-assistant-usa":"ecommerce-data-entry-services";
 const url=base+"/"+parent+"/"+s[0]+"-"+s[2]+"-us/";
 if(!sitemap.includes("<loc>"+url+"</loc>"))sitemap=sitemap.replace("</urlset>",'<url><loc>'+url+'</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>\n</urlset>');
}
fs.writeFileSync(path.join(root,"sitemap.xml"),sitemap,"utf8");
console.log("[nested-state-service-pages] Generated 100 state pages using the two existing parent templates.");
