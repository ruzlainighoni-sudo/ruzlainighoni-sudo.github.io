/* Shared engagement and privacy-aware analytics for Ruzlaini Ghoni's educational website.
   Activate only with the owner's confirmed GoatCounter count endpoint. No tracking while empty. */
(function(){
"use strict";
document.querySelectorAll('footer a[href*="facebook.com/search/people/"]').forEach(a=>a.remove());
const ANALYTICS_ENDPOINT = "https://ruzlainighoni.goatcounter.com/count";
const hasAnalytics=/^https:\/\/[a-z0-9-]+\.goatcounter\.com\/count$/.test(ANALYTICS_ENDPOINT);
const canonical=()=>{const c=document.querySelector('link[rel=canonical]');try{return c?new URL(c.href).pathname:location.pathname}catch(e){return location.pathname}};
const path=canonical(),slug=path.replace(/^\/|\/index\.html$|\.html$|\/$/g,"").replace(/[^a-zA-Z0-9/_-]/g,"").replace(/\//g,"-")||"home";
const title=(document.querySelector('meta[property="og:title"]')?.content||document.title).replace(/\s+/g," ").trim();
const url=()=>{const c=document.querySelector('link[rel=canonical]');return c?c.href:location.origin+location.pathname};
const isBM=()=>/^(ms|bm)(-|$)/i.test(document.documentElement.lang)||document.body.classList.contains("bm")||document.body.classList.contains("ms");
const tr=(en,ms)=>isBM()?ms:en;
let allowed=hasAnalytics&&navigator.doNotTrack!=="1"&&navigator.globalPrivacyControl!==true;
try{if(localStorage.getItem("rg-analytics-optout")==="1")allowed=false}catch(e){}
if(allowed){window.goatcounter={path:path,referrer:()=>{try{return document.referrer?new URL(document.referrer).origin:""}catch(e){return ""}}};const s=document.createElement("script");s.async=true;s.src="https://gc.zgo.at/count.js";s.dataset.goatcounter=ANALYTICS_ENDPOINT;document.head.appendChild(s)}
const event=(name)=>{if(allowed&&typeof window.goatcounter?.count==="function"){try{window.goatcounter.count({path:name+"-"+slug,title:name+" | "+title,event:true,referrer:""})}catch(e){}}};
function button(label,fn){const b=document.createElement("button");b.type="button";b.className="rg-exp-btn";b.textContent=label;b.addEventListener("click",fn);return b}

// Keep site destinations separate from the chapter's Back and Next controls.
function lessonShortcuts(){
  if(!location.pathname.startsWith('/lessons/') || document.getElementById('rg-routes'))return;
  const folder=location.pathname.split('/')[2];
  const subject=/^bet\d+\.html$/.test(folder)?'bet2143':/^dia\d+\.html$/.test(folder)?'dia2023':
    folder==='discover'?'discover':
    folder==='think-like-a-researcher'?'think-researcher':
    location.pathname.match(/\/(renewable|mobility)\//)?.[1]||
    (/^(bekalan-elektrik|dei1003|bet3013|bet4054|bmt1043|bmt2013|bmt3063)$/.test(folder)?folder:'');
  const css=document.createElement('style');
  css.textContent=`
  html{--rg-height:calc(44px + env(safe-area-inset-top,0px));scroll-padding-top:calc(var(--rg-height) + var(--rg-top,0px) + 8px)}
  #rg-routes{position:sticky;top:0;z-index:30;display:flex;align-items:center;justify-content:center;gap:6px;
    padding:env(safe-area-inset-top,0px) 8px 0;height:var(--rg-height);box-sizing:border-box;
    background:#f3f7ff;box-shadow:inset 0 -1px #d2def1;color:#123b79}
  #rg-routes a{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;
    margin:0;padding:0 14px;border:0;background:transparent;text-decoration:none;color:inherit;
    font:600 14px/1.2 system-ui,sans-serif;letter-spacing:normal;text-transform:none}
  #rg-routes a:hover{background:#dfeaff;color:#103f97}
  #rg-routes a:focus-visible{outline:2px solid #2563eb;outline-offset:-4px}
  #rg-routes svg{display:block;width:18px;height:18px;flex:none;margin:0;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  #rg-routes i{height:17px;width:1px;background:#b6c9e5}
  body>.rg-chapter-top{top:var(--rg-height)!important}
  body.rg-static-lesson #menu,body.rg-static-lesson .tbar{top:calc(var(--rg-height) + var(--rg-top))!important}
  body.rg-static-lesson #menu{max-height:calc(100dvh - var(--rg-height) - var(--rg-top))!important}
  @media(prefers-color-scheme:dark){html:not([data-theme=light]) #rg-routes{background:#142747;color:#e1eeff;box-shadow:inset 0 -1px #345077}}
  `;
  document.head.append(css);
  const bar=document.createElement('div');
  bar.id='rg-routes';
  bar.setAttribute('role','navigation');
  const link=(dest,shape)=>{
    const a=document.createElement('a');
    a.href=dest;
    a.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shape+'"/></svg><span></span>';
    bar.append(a);
    return a.lastElementChild;
  };
  const home=link('/','M3 10 12 3l9 7v10h-6v-7H9v7H3Z');
  const divider=document.createElement("i");divider.setAttribute("aria-hidden","true");bar.append(divider);
  const lessons=link('/teaching.html'+(subject?'#'+subject:''),'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14');
  const labels=()=>{
    bar.setAttribute('aria-label',tr('Site navigation','Navigasi laman'));
    home.textContent=tr('Home','Utama');
    lessons.textContent=tr('Lectures','Kuliah');
  };
  labels();
  const lang=new MutationObserver(labels);
  lang.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  lang.observe(document.body,{attributes:true,attributeFilter:['class']});
  const chapter=document.querySelector('body > .top,body > header');
  if(chapter && getComputedStyle(chapter).position==='sticky'){
    chapter.classList.add('rg-chapter-top');
    if(subject==='bet2143')document.body.classList.add('rg-static-lesson');
    const size=()=>document.documentElement.style.setProperty('--rg-top',chapter.offsetHeight+'px');
    size();
    if(window.ResizeObserver)new ResizeObserver(size).observe(chapter);
  }
  document.body.prepend(bar);
}
lessonShortcuts();

function init(){
document.addEventListener("click",e=>{const a=e.target.closest?.("a");if(!a)return;const href=a.getAttribute("href")||"";if(href.startsWith("mailto:")&&!a.closest("#rg-experience"))event("email-enquiry-click");else if(/\/books\.html(?:$|#)/.test(href))event("books-link-click");else if(/\/invite\.html(?:$|#)/.test(href))event("engagement-link-click")});
if(!path.startsWith("/lessons/")&&path!=="/teaching.html")return;
if(document.getElementById("rg-experience"))return;
const style=document.createElement("style");style.textContent='.rg-experience{box-sizing:border-box;width:min(100%,1000px);margin:24px auto;padding:18px;border:1px solid #d7e2ed;background:#f7fafc;border-radius:12px;color:#102348;font:15px/1.6 Arial,Helvetica,sans-serif;overflow-wrap:anywhere}.rg-experience h2{font:600 19px/1.3 Arial,sans-serif;margin:0 0 8px}.rg-experience p{margin:8px 0;color:#495d7c;font-size:14px;line-height:1.6}.rg-experience .rg-exp-row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.rg-experience .rg-exp-btn,.rg-experience select{font:600 14px/1.4 Arial,sans-serif;border:1px solid #bccde0;border-radius:8px;background:#fff;color:#102348;padding:10px 13px;min-height:44px;max-width:100%;cursor:pointer}.rg-experience .rg-exp-btn:focus-visible,.rg-experience select:focus-visible{outline:3px solid #3676e7;outline-offset:2px}.rg-experience .rg-exp-primary{background:#244ec8;color:white;border-color:#244ec8}.rg-experience a{color:#244ec8;text-decoration:underline}.rg-experience label{display:block;font-size:14px;font-weight:600;margin:10px 0 5px}.rg-experience .rg-exp-status{min-height:20px;font-size:13px}.rg-experience hr{border:0;border-top:1px solid #d7e2ed;margin:16px 0}.rg-exp-privacy{font-size:12px;margin:8px 0}.rg-exp-privacy a{color:inherit;text-decoration:underline}.rg-experience .rg-exp-note{font-size:12px}.rg-experience .rg-exp-choice{width:100%;max-width:300px}@media(max-width:600px){.rg-experience{padding:14px;margin:18px auto}.rg-experience .rg-exp-row button{flex:1 1 130px}}';document.head.appendChild(style);
const wrap=document.createElement("section");wrap.id="rg-experience";wrap.className="rg-experience";wrap.style.maxWidth="min(1000px, 92vw)";wrap.setAttribute("aria-label","Lecture sharing and feedback");
const isLesson=path.startsWith("/lessons/");
const make=(tag,txt,cl)=>{const el=document.createElement(tag);if(txt)el.textContent=txt;if(cl)el.className=cl;return el};
let selection="";const draw=()=>{
wrap.replaceChildren();
wrap.append(make("h2",tr("Share this resource","Kongsi sumber ini")));
wrap.append(make("p",tr("Share this resource with your classmates, students or colleagues.","Kongsi sumber ini dengan rakan sekelas, pelajar atau rakan sekerja.")));
const row=make("div","","rg-exp-row"),status=make("p","","rg-exp-status");status.setAttribute("aria-live","polite");
row.append(button(tr("Share","Kongsi"),async()=>{if(navigator.share){try{await navigator.share({title:title,url:url()});event("share")}catch(e){if(e.name!=="AbortError")status.textContent=tr("Use Copy link instead.","Gunakan Salin pautan.")}}else {try{await navigator.clipboard.writeText(url());status.textContent=tr("Link copied.","Pautan disalin.");event("copy-link")}catch(e){status.textContent=url()}}}),button(tr("Copy link","Salin pautan"),async()=>{try{await navigator.clipboard.writeText(url());status.textContent=tr("Link copied.","Pautan disalin.");event("copy-link")}catch(e){status.textContent=url()}}));
const wa=button("WhatsApp",()=>{event("share-whatsapp");window.open("https://wa.me/?text="+encodeURIComponent(title+"\n"+url()),"_blank","noopener,noreferrer")});row.append(wa);wrap.append(row,status);
if(isLesson){
wrap.append(make("hr"),make("h2",tr("Help improve this lecture","Bantu menambah baik pelajaran ini")),make("p",tr("Did this lecture help you understand the topic? Your feedback is voluntary and will not affect your grades.","Adakah pelajaran ini membantu anda memahami topik ini? Maklum balas adalah sukarela dan tidak menjejaskan gred anda.")));
const label=make("label",tr("Your experience","Pengalaman anda"));label.htmlFor="rg-feedback-choice";const sel=make("select","","rg-exp-choice");sel.id=label.htmlFor;
const choices=[["",tr("Choose a response","Pilih respons")],["helpful",tr("Yes, it helped","Ya, membantu")],["partly",tr("Somewhat","Agak membantu")],["not-yet",tr("Not yet","Belum")]];
choices.forEach(([v,t])=>{const o=make("option",t);o.value=v;sel.append(o)});sel.value=selection;sel.addEventListener("change",()=>{selection=sel.value;send.disabled=!selection;rate.disabled=!selection});
const controls=make("div","","rg-exp-row"),fstat=make("p","","rg-exp-status");fstat.setAttribute("aria-live","polite");
const send=button(tr("Email feedback","E-mel maklum balas"),()=>{if(!selection)return;const answer=choices.find(x=>x[0]===selection)[1];const body="Lecture: "+title+"\nPage: "+url()+"\nResponse: "+answer+"\n\nOptional suggestion (please do not include personal or research data):\n";event("feedback-email-click");location.href="mailto:ruzlaini@uctati.edu.my?subject="+encodeURIComponent("Lecture feedback: "+title)+"&body="+encodeURIComponent(body);fstat.textContent=tr("Send the feedback from your email app when you are ready.","Hantar maklum balas melalui aplikasi e-mel anda apabila bersedia.")});send.disabled=!selection;
const rate=button(tr("Send rating without email","Hantar penarafan tanpa e-mel"),()=>{if(!selection)return;if(!allowed||typeof window.goatcounter?.count!=="function"){fstat.textContent=tr("Rating service unavailable. You can send feedback by email.","Perkhidmatan penarafan tidak tersedia. Anda boleh menghantar maklum balas melalui e-mel.");return}event("learner-rating-"+selection);fstat.textContent=tr("Thank you for your feedback.","Terima kasih atas maklum balas anda.");rate.disabled=true});rate.disabled=!selection;
controls.append(send);if(allowed)controls.append(rate);wrap.append(label,sel,controls,fstat,make("p",tr("Email feedback opens your email app and includes your email address when you send it. Please do not include personal information or unpublished research data.","Maklum balas e-mel membuka aplikasi e-mel dan menyertakan alamat e-mel apabila dihantar. Jangan sertakan maklumat peribadi atau data penyelidikan belum diterbitkan."),"rg-exp-note"));
}
const privacy=make("p","","rg-exp-privacy");const a=make("a",tr("Privacy and feedback information","Maklumat privasi dan maklum balas"));a.href="/privacy.html";privacy.append(a,document.createTextNode(" · "));const policy=make("a",tr("Resource usage","Penggunaan sumber"));policy.href="/resource-policy.html";privacy.append(policy);wrap.append(privacy);
};
const credit=document.querySelector(".rg-lesson-credit");const main=document.querySelector("main")||document.body;const foot=document.querySelector("footer");if(credit)credit.before(wrap);else if(foot)foot.before(wrap);else main.append(wrap);draw();
const observer=new MutationObserver(()=>{if(wrap.dataset.lang!==String(isBM())){wrap.dataset.lang=String(isBM());draw()}});wrap.dataset.lang=String(isBM());observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});observer.observe(document.body,{attributes:true,attributeFilter:["class"]});

}
function lectureLabels(){
 const rename=s=>s.replace(/\bExplore lessons\b/gi,"Explore Lecture Notes").replace(/\b(?:Lesson|Lecture) notes\b/gi,"Lecture Notes").replace(/\bLessons\b/g,"Lectures").replace(/\blessons\b/g,"lectures").replace(/\bLesson\b/g,"Lecture").replace(/\blesson\b/g,"lecture");
 if(path.startsWith("/lessons/")){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=walker.nextNode()){const el=n.parentElement;if(!el||el.closest("script,style,code,pre,textarea,svg"))continue;let next=rename(n.nodeValue);if(next.trim()==="Notes"&&el.closest("a,h2,h3,summary"))next=next.replace("Notes","Lecture Notes");if(next!==n.nodeValue)n.nodeValue=next;}
 }
}
function boot(){
 init();lectureLabels();
 if(/^\/lessons\/(?:bet3013|bmt3063|bmt1043|bmt2013)\/(?:[1-9]|3b)\//.test(location.pathname)){
  const css=document.createElement("link");css.rel="stylesheet";css.href="/learning-motion.css?v=20261219c";document.head.append(css);
  const script=document.createElement("script");script.src="/learning-motion.js?v=20261219c";document.head.append(script);
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();


