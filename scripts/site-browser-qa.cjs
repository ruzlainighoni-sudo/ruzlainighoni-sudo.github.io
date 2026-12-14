// Browser interaction smoke test (desktop and narrow mobile).
const {chromium}=require("playwright");
const assert=require("node:assert/strict");
(async()=>{
const browser=await chromium.launch({headless:true});
try{
for(const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:640}]){
const page=await browser.newPage({viewport});
const failures=[];
page.on("pageerror",e=>failures.push(e.message));
await page.goto("http://127.0.0.1:8000/teaching.html");
const search=page.locator("#lesson-query");
await search.waitFor({state:"visible"});
await search.fill("diod");
await page.getByRole("link",{name:/Diode Applications/}).waitFor();
assert.match(await page.locator("#lesson-count").innerText(),/resources found/);
await search.fill("zzzznonexistent");
await page.getByText("No matching lessons.").waitFor();
await page.locator("#lesson-clear").click();
await page.locator("#bet3013 summary").click();
await page.getByRole("link",{name:/Controlling Electrical Energy/}).click();
await page.locator("#rg-routes").waitFor();
await page.locator("#rg-routes a").nth(1).click();
await page.waitForURL("**/teaching.html#bet3013");
assert.equal(await page.locator("#bet3013").getAttribute("open"),"");
await page.locator(".quick-links a").first().click();
await page.getByRole("link",{name:/STEM outreach & innovation/}).waitFor();
await page.getByRole("link",{name:/STEM outreach & innovation/}).click();
await page.getByRole("heading",{name:/STEM outreach & innovation/}).waitFor();
await page.getByRole("link",{name:"Resource usage",exact:true}).first().click();
await page.getByRole("heading",{name:"Educational resource usage",exact:true}).waitFor();
await page.goto("http://127.0.0.1:8000/404.html");
await page.getByRole("link",{name:"Return home",exact:true}).waitFor();
for(const p of ["/","/teaching.html","/postgraduate.html","/books.html","/research.html","/achievements.html","/industry.html","/invite.html","/stem.html","/resource-policy.html","/privacy.html"]){
await page.goto("http://127.0.0.1:8000"+p);
const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
assert.equal(overflow,false,"Horizontal overflow at "+viewport.width+"px: "+p);
const menu=page.locator("#menu");if(await menu.isVisible()){await menu.click();assert.equal(await menu.getAttribute("aria-expanded"),"true");await page.keyboard.press("Escape");assert.equal(await menu.getAttribute("aria-expanded"),"false")}
}
assert.deepEqual(failures,[],"Browser errors at "+viewport.width+"px");
await page.close();
console.log("Passed browser smoke test:",viewport.width+"px");
}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
