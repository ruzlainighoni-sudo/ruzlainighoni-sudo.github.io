(() => {
"use strict";
const list=document.getElementById("blog-feed-list"),status=document.getElementById("blog-feed-status");
if(!list||!status)return;
const endpoint="https://public-api.wordpress.com/rest/v1.2/sites/ruzlainighoni.wordpress.com/posts/?number=2&orderby=date&order=DESC&fields=title,URL,date,excerpt";
const cacheKey="rg-makers-mind-latest-v1",fallback=list.cloneNode(true);
const day=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Kuala_Lumpur"});
const shortTime=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Kuala_Lumpur"});
let lastAttempt=0,refreshing=false;
function plain(markup){const t=document.createElement("template");t.innerHTML=typeof markup==="string"?markup:"";t.content.querySelectorAll("script,style,iframe,object").forEach(x=>x.remove());t.content.querySelectorAll("br,p,div,li").forEach(x=>x.append(document.createTextNode(" ")));return (t.content.textContent||"").replace(/\s+/g," ").replace(/\[&hellip;\]|\[\s*…\s*\]/g,"").trim()}
function safeLink(value){try{const u=new URL(value);return u.protocol==="https:"&&u.hostname==="ruzlainighoni.wordpress.com"?u.href:null}catch{return null}}
function normalise(posts){return posts.map(p=>{const url=safeLink(p.URL),title=plain(p.title),date=Date.parse(p.date),text=plain(p.excerpt);return {url,title,date,text:text.length>175?text.slice(0,175).replace(/\s+\S*$/,"")+"…":text}}).filter(p=>p.url&&p.title&&Number.isFinite(p.date)).sort((a,b)=>b.date-a.date).slice(0,2)}
function render(posts){list.replaceChildren(...posts.map(p=>{const a=document.createElement("article"),d=document.createElement("small"),h=document.createElement("h3"),link=document.createElement("a");d.textContent=day.format(new Date(p.date));link.textContent=p.title+" ↗";link.href=p.url;link.target="_blank";link.rel="noopener";h.append(link);a.append(d,h);if(p.text){const desc=document.createElement("p");desc.textContent=p.text;a.append(desc)}return a}))}
function saved(){try{const v=JSON.parse(localStorage.getItem(cacheKey));if(v&&Array.isArray(v.posts)&&Number.isFinite(v.time)){const posts=v.posts.filter(x=>x&&safeLink(x.url)&&typeof x.title==="string"&&Number.isFinite(x.date)&&typeof x.text==="string").slice(0,2);if(posts.length)return {posts,time:v.time}}}catch{}return null}
async function refresh(){if(refreshing)return;refreshing=true;lastAttempt=Date.now();
const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);
try{const r=await fetch(endpoint,{signal:controller.signal,credentials:"omit",cache:"no-store"});if(!r.ok)throw Error("Feed unavailable");const data=await r.json();if(!Array.isArray(data.posts))throw Error("Invalid feed");const posts=normalise(data.posts);if(!posts.length)throw Error("No public posts");render(posts);status.textContent="Updated from WordPress · "+shortTime.format(new Date())+" MYT";try{localStorage.setItem(cacheKey,JSON.stringify({posts,time:Date.now()}))}catch{}}
catch{const cache=saved();if(cache){render(cache.posts);status.textContent="Showing the last successful update · "+shortTime.format(new Date(cache.time))+" MYT. Visit Maker’s Mind for the latest posts."}else{list.replaceChildren(...Array.from(fallback.children).map(x=>x.cloneNode(true)));status.textContent="Live feed temporarily unavailable. Showing selected earlier articles; visit Maker’s Mind for the latest."}}
finally{clearTimeout(timeout);refreshing=false}}
const cache=saved();if(cache){render(cache.posts);status.textContent="Checking for new posts…"}
refresh();setInterval(()=>{if(!document.hidden)refresh()},300000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-lastAttempt>=300000)refresh()});
})();
