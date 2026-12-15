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
await page.goto("http://127.0.0.1:8000/");
await page.getByRole("link",{name:"Explore lessons",exact:true}).click();
await page.waitForURL("**/teaching.html?v=tvet-20261214");
await page.getByText("Understanding begins with the fundamentals.",{exact:false}).waitFor({state:"visible"});
assert.match(await page.locator("#lessons .rg-intro").first().innerText(),/Technical and Vocational Education and Training \(TVET\)/);
await page.locator(".quick-links a").first().click();
await page.locator(".quick-links a").nth(1).click();
await page.waitForURL("**/teaching.html?v=tvet-20261214");
await page.getByText("Understanding begins with the fundamentals.",{exact:false}).waitFor({state:"visible"});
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
// Visit every lesson on a narrow mobile screen. Check navigation and runtime errors.
const mobile=await browser.newPage({viewport:{width:390,height:844}});
await mobile.route("**/*",route=>{const u=new URL(route.request().url());return u.hostname==="127.0.0.1"?route.continue():route.abort()});
await mobile.goto("http://127.0.0.1:8000/teaching.html",{waitUntil:"domcontentloaded"});
const lessonUrls=await mobile.locator('#lessons a[href*="lessons/"]').evaluateAll(links=>[...new Set(links.map(a=>a.href))]);
assert.equal(lessonUrls.length,41);
const lessonErrors=[], overflowPages=[];
let current="";
mobile.on("pageerror",e=>lessonErrors.push(current+": "+e.message));
for(const url of lessonUrls){
current=new URL(url).pathname;
const response=await mobile.goto(url,{waitUntil:"domcontentloaded",timeout:15000});
assert.equal(response.status(),200,current);
await mobile.locator("#rg-routes").waitFor({state:"visible",timeout:5000});
assert.equal(await mobile.locator("#rg-routes a").count(),2,current);
assert.equal(await mobile.locator("#rg-routes a").first().getAttribute("href"),"/");
assert.match(await mobile.locator("#rg-routes a").nth(1).getAttribute("href"),/^\/teaching\.html/);
if(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))overflowPages.push(current);
if(/^\/lessons\/(?:bmt1043|bmt2013|bet3013|bmt3063)\/\d+b?\/index\.html$/.test(current)){
 const bench=mobile.locator("#virtual-circuit-bench");
 await mobile.locator(".vcb-jump").waitFor({state:"visible"});
 await mobile.locator(".vcb-jump").click();await bench.waitFor({state:"visible"});
 const models=await bench.locator(".vcb-type option").evaluateAll(a=>a.map(o=>o.value));
 for(const model of models){
  await bench.locator(".vcb-type").selectOption(model);
  assert.ok(await bench.locator(".vcb-circuit path, .vcb-circuit rect, .vcb-circuit circle").count(),current+" "+model);
  const normal=await bench.locator(".vcb-measures").innerText();
  assert.ok(normal.length>10&&!/NaN|undefined|Infinity/.test(normal),current+" "+model);
  assert.ok(await bench.locator(".vcb-scope path").count()>=2,current+" "+model);
  const dc=await bench.locator(".vcb-readout").innerText();
  assert.match(dc,/V DC/);
  await bench.locator(".vcb-meter-mode").selectOption("vRMS");assert.match(await bench.locator(".vcb-readout").innerText(),/V RMS/);
  const probeOptions=await bench.locator(".vcb-meter-probe option").evaluateAll(a=>a.map(o=>o.value));
  await bench.locator(".vcb-meter-probe").selectOption(probeOptions[0]);
  await bench.locator(".vcb-ch1").selectOption(probeOptions[0]);
  for(const fault of ["1","2"]){
   await bench.locator(".vcb-fault").selectOption(fault);
   assert.ok(!/NaN|undefined|Infinity/.test(await bench.locator(".vcb-measures").innerText()),current+" "+model+" fault "+fault);
   await bench.locator(".vcb-reveal").click();assert.match(await bench.locator(".vcb-fault-msg").innerText(),/Injected fault:/);
  }
  await bench.locator(".vcb-reset").click();assert.equal(await bench.locator(".vcb-measures").innerText(),normal,current+" "+model+" reset");
  const knob=bench.locator("input[type=range]").first();await knob.evaluate(e=>{e.value=e.max;e.dispatchEvent(new Event("input",{bubbles:true}))});
  assert.ok(!/NaN|undefined|Infinity/.test(await bench.locator(".vcb-measures").innerText()),current+" "+model+" parameter");
  await bench.locator(".vcb-step").click();await bench.locator(".vcb-reset").click();
  if(model==="astable"){
   assert.match(await bench.locator(".vcb-measures").innerText(),/1\.006 s/);
   const cap=bench.locator("input[type=range]").nth(1);await cap.evaluate(e=>{e.value=66;e.dispatchEvent(new Event("input",{bubbles:true}))});
   assert.match(await bench.locator(".vcb-measures").innerText(),/2\.013 s/);
   await bench.locator(".vcb-reset").click();
  }
  if(model==="buck"){assert.match(await bench.locator(".vcb-measures").innerText(),/Vout = 4\.50 V/);}
  if(model==="boost"){assert.match(await bench.locator(".vcb-measures").innerText(),/Vout = 18\.00 V/);}
  if(model==="triac"){
   await bench.locator(".vcb-meter-mode").selectOption("vRMS");await bench.locator(".vcb-meter-probe").selectOption("output");
   assert.ok(parseFloat(await bench.locator(".vcb-readout").innerText())>20);
   await bench.locator(".vcb-fault").selectOption("1");assert.equal(parseFloat(await bench.locator(".vcb-readout").innerText()),0);
   await bench.locator(".vcb-reset").click();
  }
 }
 const langButton=mobile.locator(current.includes("/3b/")?"#bm":"#lbm");await langButton.click();assert.match(await bench.locator(".vcb-title").innerText(),/Meja ujian/);
 await mobile.locator(current.includes("/3b/")?"#en":"#len").click();assert.match(await bench.locator(".vcb-title").innerText(),/Interactive circuit/);
 if(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))overflowPages.push(current+" circuit bench");
 console.log("Verified virtual circuit bench:",current,models.join(", "));
}

if(/^\/lessons\/bet[1-6]\.html$/.test(current)){
 const sim=mobile.locator("#bet-real-application"),jump=mobile.locator(".bw-jump");
 await jump.click();await sim.waitFor({state:"visible"});
 assert.equal(await sim.locator("svg").count(),1,current);
 assert.ok(await sim.locator(".bw-result").innerText(),current);
 const before=await sim.locator(".bw-result").innerText();
 const first=sim.locator("input[type=range]").first();
 await first.evaluate(el=>{el.value=el.max;el.dispatchEvent(new Event("input",{bubbles:true}))});
 assert.notEqual(await sim.locator(".bw-result").innerText(),before,current);
 await sim.locator(".bw-reset").click();
 assert.equal(await sim.locator(".bw-result").innerText(),before,current);
 if(current.endsWith("bet6.html")){
  const m=sim.locator("input[type=range]").nth(1);
  await m.evaluate(el=>{el.value=1800;el.dispatchEvent(new Event("input",{bubbles:true}))});
  assert.match(await sim.locator(".bw-result").innerText(),/Vehicle moves uphill/);
  await m.evaluate(el=>{el.value=100;el.dispatchEvent(new Event("input",{bubbles:true}))});
  assert.match(await sim.locator(".bw-result").innerText(),/Vehicle moves downhill/);
  await m.evaluate(el=>{el.value=400;el.dispatchEvent(new Event("input",{bubbles:true}))});
  assert.match(await sim.locator(".bw-result").innerText(),/Equilibrium: no motion/);
  await sim.locator(".bw-reset").click();
  assert.match(await sim.locator(".bw-result").innerText(),/a = 0.75 m\/s²/);
 }
 await sim.locator(".bw-play").click();
 await mobile.waitForTimeout(250);
 await sim.locator(".bw-reset").click();
 assert.equal(await sim.locator(".bw-result").innerText(),before,current);
 if(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))overflowPages.push(current+" application");
 console.log("Verified mechanics application:",current);
}
}
console.log("Opened "+lessonUrls.length+" lessons at 390px; verified shared navigation.");
console.log("Lesson runtime errors:",JSON.stringify(lessonErrors));
console.log("Lesson horizontal overflow:",JSON.stringify(overflowPages));
await mobile.close();
assert.deepEqual(lessonErrors,[],"Lesson runtime errors");
assert.deepEqual(overflowPages,[],"Lesson horizontal overflow");
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
