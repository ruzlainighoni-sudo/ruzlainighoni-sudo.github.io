(()=>{"use strict";
// Do not link to a people-search page as a personal social profile.
document.querySelectorAll('footer a[href*="facebook.com/search/people/"]').forEach(a=>a.remove());
const menuButton=document.getElementById('menu'),primary=document.getElementById('primary');
if(primary&&!primary.querySelector('a[href="/stem.html"]')){const a=document.createElement("a");a.href="/stem.html";a.textContent="STEM outreach";const next=primary.querySelector('a[href="/industry.html"]');primary.insertBefore(a,next||null)}
if(primary){for(const a of primary.querySelectorAll("a")){if(a.origin===location.origin&&a.pathname===location.pathname)a.setAttribute("aria-current","page")}}
if(menuButton&&primary){
const headerBar=menuButton.closest('header');
function toggleMenu(open){menuButton.setAttribute('aria-expanded',String(open));primary.classList.toggle('open',open)}
menuButton.addEventListener("click",()=>toggleMenu(!primary.classList.contains("open")));
primary.addEventListener("click",e=>{if(e.target.closest("a"))toggleMenu(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&primary.classList.contains("open")){toggleMenu(false);menuButton.focus()}});
function closeOutside(e){if(primary.classList.contains("open")&&headerBar&&!headerBar.contains(e.target))toggleMenu(false)}
document.addEventListener("pointerdown",closeOutside);document.addEventListener("focusin",closeOutside);addEventListener("pageshow",()=>toggleMenu(false));
const media=matchMedia("(max-width:1450px)");if(media.addEventListener)media.addEventListener("change",()=>toggleMenu(false));else if(media.addListener)media.addListener(()=>toggleMenu(false));
}
document.querySelectorAll(".awards details").forEach(group=>group.addEventListener("toggle",()=>{if(group.open)document.querySelectorAll(".awards details[open]").forEach(other=>{if(group!==other)other.open=false})}));
const main=document.querySelector("main");if(main&&!main.id)main.id="main";
if(main&&!document.querySelector("a.skip")){const a=document.createElement("a");a.className="skip";a.href="#main";a.textContent="Skip to content";document.body.prepend(a)}
const foot=document.querySelector("footer");if(foot&&!foot.querySelector(".rg-footer-links")){const nav=document.createElement("nav");nav.className="rg-footer-links";nav.setAttribute("aria-label","Website information");for(const [href,label] of [["/resource-policy.html","Resource usage"],["/privacy.html","Privacy"]]){const a=document.createElement("a");a.href=href;a.textContent=label;nav.append(a)}foot.append(nav)}
})();