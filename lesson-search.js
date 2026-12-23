(()=>{"use strict";
const root=document.querySelector("#lessons"),box=document.querySelector("#lesson-search"),query=document.querySelector("#lesson-query"),clear=document.querySelector("#lesson-clear"),results=document.querySelector("#lesson-results"),list=document.querySelector("#lesson-result-list"),count=document.querySelector("#lesson-count");
if(!root||!box||!query||!clear||!results||!list||!count)return;
const courses=[...root.querySelectorAll("details")],browse=[root.querySelector(".research-feature"),root.querySelector(".grid"),root.querySelector(".discovery")].filter(Boolean);
const aliases={"bekalan-elektrik":"MPU bekalan elektrik electrical supply asas elektrik current tenaga malaysia ST TNB tariff wiring safety generation distribution transmission","dei1003":"electrical technology teknologi elektrik asas elektrik","dia2023":"matematik teknikal","bet2143":"statik dinamik mechanics","bmt1043":"elektronik","bmt2013":"sistem elektronik","bet3013":"elektronik kuasa","bet4054":"drive technology teknologi pemacu motor VFD PID servo stepper BLDC industrial automation","bmt3063":"elektronik kuasa pemacu motor"};
const extra={"Introduction to Semiconductors":"pengenalan semikonduktor","Diode Applications":"aplikasi diod","Special-Purpose Diodes":"diod khas","Bipolar Junction Transistors":"transistor simpang dwikutub BJT","Transistor Bias Circuits":"litar pincang transistor","Field Effect Transistors":"transistor kesan medan FET MOSFET","Controlling Electrical Energy":"kawalan tenaga elektrik","Power Semiconductor Devices":"peranti semikonduktor kuasa SCR MOSFET IGBT","Harmonics and Power Quality":"harmonik kualiti kuasa THD","AC to DC Conversion":"rectifier penerus AC DC","DC-DC Converters":"buck boost penukar dc","DC to AC Inverters":"inverter penyongsang PWM","Power Electronics for Renewable Energy":"tenaga boleh baharu solar"};
const norm=s=>s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const entries=[];
for(const d of courses){
const h=d.querySelector("h3")?.textContent||"",code=d.querySelector("small")?.textContent||"",subject=code+" · "+h;
const toggle=()=>{d.querySelector(".link").textContent=d.open?"Hide lectures":"View lectures"};
d.addEventListener("toggle",toggle);toggle();
for(const a of d.querySelectorAll(".list a")){
const chap=a.querySelector("span")?.textContent||"",title=a.textContent.slice(chap.length).trim();
entries.push({url:a.href,title,subject,chapter:chap,search:norm([title,subject,chap,d.id,aliases[d.id],a.dataset.keywords,extra[title]].filter(Boolean).join(" "))});
}}
for(const [id,subject,keywords] of [["think-researcher","Research Methodology","MGE1020 PGE1020 methodology metodologi penyelidikan research gap literature review methodology viva research questions"],["renewable","Everyday technology","solar wind water hydro tenaga boleh baharu renewable"],["mobility","Everyday technology","electric vehicles EV kereta elektrik tren motor charging magnet"]]){
const a=document.getElementById(id);if(!a)continue;const title=a.querySelector("h2,h3")?.textContent||a.textContent.trim();entries.push({url:a.href,title,subject,chapter:"",search:norm(title+" "+subject+" "+keywords)});
}
for(const a of root.querySelectorAll(".discovery a[id^='discover-']")){
const title=a.querySelector("h3")?.textContent||a.textContent.trim();
const keywords={"discover-battery":"cells series parallel lithium energy storage bateri","discover-phone":"charger USB wireless pengecas telefon","discover-aircon":"inverter air conditioner compressor cooling penyaman udara","discover-induction":"induction cooker eddy current magnetic heating dapur aruhan","discover-maglev":"train magnetic levitation linear motor kereta api","discover-backup":"UPS battery backup power outage bekalan sandaran","discover-robot":"servo motor encoder feedback robotics robot industri","discover-grid":"HVDC transmission converter grid penghantaran elektrik"};
entries.push({url:a.href,title,subject:"Everyday technology · Power Electronics",chapter:"",search:norm(title+" "+a.textContent+" "+(keywords[a.id]||""))});
}
function openHash(){const id=location.hash.slice(1);const d=courses.find(x=>x.id===id);if(d)d.open=true;}
function render(){const tokens=norm(query.value).split(" ").filter(Boolean);const active=tokens.length>0;clear.disabled=!query.value;results.hidden=!active;browse.forEach(x=>x.hidden=active);list.replaceChildren();if(!active){count.textContent=entries.length+" learning resources available. Browse by subject below.";return}
const score=e=>tokens.reduce((n,t)=>n+(norm(e.title).includes(t)?4:0)+(norm(e.subject).includes(t)?2:0),0);const hits=entries.filter(e=>tokens.every(t=>e.search.includes(t))).sort((a,b)=>score(b)-score(a));count.textContent=hits.length+" of "+entries.length+" resources found.";
for(const e of hits){const a=document.createElement("a");a.href=e.url;a.className="lesson-result";const title=document.createElement("strong");title.textContent=e.title;const sub=document.createElement("span");sub.textContent=[e.subject,e.chapter].filter(Boolean).join(" · ");a.append(title,sub);list.append(a);}
if(!hits.length){const p=document.createElement("p");p.textContent="No matching lectures. Try a shorter term, a course code, or clear the search to browse all subjects.";list.append(p);}
}
box.hidden=false;query.addEventListener("input",render);clear.addEventListener("click",()=>{query.value="";render();query.focus()});query.addEventListener("keydown",e=>{if(e.key==="Escape"){query.value="";render()}});addEventListener("hashchange",()=>{query.value="";render();openHash()});addEventListener("pageshow",()=>{render();openHash()});render();openHash();
})();


