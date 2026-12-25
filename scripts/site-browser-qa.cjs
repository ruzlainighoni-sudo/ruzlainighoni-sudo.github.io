// Browser interaction smoke test (desktop and narrow mobile).
const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const catalogue=fs.readFileSync("publications.html","utf8");
const bibliography=vm.runInNewContext(fs.readFileSync("articles.js","utf8")+"\narticles").filter(a=>a.kind==="Research");
assert.equal((catalogue.match(/<article class="magazine-entry">/g)||[]).length,bibliography.length,"Static publications catalogue must match articles.js");
for(const a of bibliography)assert.ok(catalogue.includes(a.url.replace(/&/g,"&amp;")),"Missing publication URL: "+a.url);

(async()=>{
// Wait for the local static test server to start before opening the browser.
let ready=false;
for(let attempt=0;attempt<40&&!ready;attempt++){
  try{const r=await fetch("http://127.0.0.1:8000/");ready=r.ok;}catch(e){}
  if(!ready)await new Promise(r=>setTimeout(r,250));
}
assert.ok(ready,"Local website test server did not start");
const browser=await chromium.launch({headless:true});
try{
for(const viewport of [{width:1440,height:900},{width:1280,height:800},{width:390,height:844},{width:320,height:640}]){
const page=await browser.newPage({viewport});
const failures=[];
page.on("pageerror",e=>failures.push(e.message));
await page.goto("http://127.0.0.1:8000/");
await page.getByRole("link",{name:"Explore Lecture Notes",exact:true}).click();
await page.waitForURL("**/teaching.html?v=tvet-20261214");
await page.getByText("Free interactive lectures for students of engineering",{exact:false}).waitFor({state:"visible"});
assert.match(await page.locator("#lessons .rg-intro").first().innerText(),/live (?:circuit )?simulations, worked examples and practice activities/);
await page.locator(".quick-links a").first().click();
await page.locator(".quick-links a").nth(1).click();
await page.waitForURL("**/teaching.html?v=tvet-20261214");
await page.getByText("Free interactive lectures for students of engineering",{exact:false}).waitFor({state:"visible"});
const search=page.locator("#lesson-query");
await search.waitFor({state:"visible"});
await search.fill("diod");
await page.getByRole("link",{name:/Diode Applications/}).waitFor();
assert.match(await page.locator("#lesson-count").innerText(),/resources found/);
await search.fill("zzzznonexistent");
await page.getByText("No matching lectures.").waitFor();
await page.locator("#lesson-clear").click();
await page.locator("#bet3013 summary").click();
await page.getByRole("link",{name:/Controlling Electrical Energy/}).click();
await page.locator("#rg-routes").waitFor();
await page.locator("#rg-routes a").nth(1).click();
await page.waitForURL("**/teaching.html#bet3013");
assert.equal(await page.locator("#bet3013").getAttribute("open"),"");
await page.locator(".quick-links a").first().click();
await page.getByRole("link",{name:/Explore STEM outreach/}).waitFor();
await page.getByRole("link",{name:/Explore STEM outreach/}).click();
await page.getByRole("heading",{name:/STEM outreach & innovation/}).waitFor();
await page.getByRole("link",{name:"Resource usage",exact:true}).first().click();
await page.getByRole("heading",{name:"Educational resource usage",exact:true}).waitFor();
await page.goto("http://127.0.0.1:8000/404.html");
await page.getByRole("link",{name:"Return home",exact:true}).waitFor();
for(const p of ["/","/teaching.html","/postgraduate.html","/postgraduate-journey.html","/books.html","/research.html","/achievements.html","/industry.html","/invite.html","/stem.html","/resource-policy.html","/privacy.html"]){
await page.goto("http://127.0.0.1:8000"+p);
const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
assert.equal(overflow,false,"Horizontal overflow at "+viewport.width+"px: "+p);
if(p==="/"){assert.equal(await page.locator("#rg-experience").count(),0);assert.equal(await page.locator("a[href='/academic-cv.pdf']").count()>0,true);if(viewport.width>=1024)assert.equal(await page.locator("#primary").isVisible(),true)}
if(p==="/books.html"){assert.equal(await page.locator(".book img").count(),7);assert.equal(await page.locator(".book img[alt='']").count(),0);assert.equal(await page.locator(".book-award").count(),1);assert.equal(await page.locator("#magazine-articles").count(),1)}
if(p==="/research.html"){assert.equal(await page.locator("#funded-research").count(),1);assert.match(await page.locator("#matches").innerText(),/^40 linked publications in this collection$/);assert.equal(await page.locator("#magazine-articles").count(),0);await page.locator("#publication-group").selectOption("Other contributions");assert.match(await page.locator("#matches").innerText(),/^4 linked publications in this collection$/);await page.locator("#publication-group").selectOption("");assert.match(await page.locator("#matches").innerText(),/^40 linked publications in this collection$/)}
if(p==="/postgraduate.html")assert.equal(await page.locator("#keep-going-audio").count(),0);
if(p==="/postgraduate-journey.html")assert.equal(await page.locator("#keep-going-audio").count(),1);
const menu=page.locator("#menu");if(await menu.isVisible()){await menu.click();assert.equal(await menu.getAttribute("aria-expanded"),"true");await page.keyboard.press("Escape");assert.equal(await menu.getAttribute("aria-expanded"),"false")}
}
await page.goto("http://127.0.0.1:8000/lessons/dei1003/1/index.html");
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,"Electrical Technology overflow at "+viewport.width+"px");
assert.deepEqual(failures,[],"Browser errors at "+viewport.width+"px");
await page.close();
console.log("Passed browser smoke test:",viewport.width+"px");
}
// The public feed is asynchronous and keeps a saved fallback. Test independently of WordPress availability.
const feed=await browser.newPage({viewport:{width:390,height:844}});
await feed.route("https://public-api.wordpress.com/**",route=>route.fulfill({status:200,contentType:"application/json",headers:{"access-control-allow-origin":"*"},body:JSON.stringify({posts:[{title:"Earlier test post",URL:"https://ruzlainighoni.wordpress.com/earlier/",date:"2026-12-18T08:00:00+08:00",excerpt:"<p>Earlier summary.</p>"},{title:"Latest &amp; greatest",URL:"https://ruzlainighoni.wordpress.com/latest/",date:"2026-12-19T08:00:00+08:00",excerpt:"<p>Updated summary.</p>"}]})}));
await feed.goto("http://127.0.0.1:8000/");
await feed.locator("#blog-feed-list a").first().waitFor();
await feed.getByRole("link",{name:"Latest & greatest ↗",exact:true}).waitFor();
assert.equal(await feed.locator("#blog-feed-list a").first().innerText(),"Latest & greatest ↗");
assert.match(await feed.locator("#blog-feed-status").innerText(),/Updated from WordPress/);
await feed.unroute("https://public-api.wordpress.com/**");
await feed.route("https://public-api.wordpress.com/**",route=>route.abort());
await feed.reload();
await feed.getByText(/Showing the last successful update/).waitFor();
assert.equal(await feed.locator("#blog-feed-list a").first().innerText(),"Latest & greatest ↗");
assert.ok(!await feed.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2));
await feed.close();console.log("Verified automatic WordPress feed and cached fallback");
// Visit every lesson on a narrow mobile screen. Check navigation and runtime errors.
const mobile=await browser.newPage({viewport:{width:390,height:844}});
await mobile.route("**/*",route=>{const u=new URL(route.request().url());return u.hostname==="127.0.0.1"?route.continue():route.abort()});
await mobile.goto("http://127.0.0.1:8000/teaching.html",{waitUntil:"domcontentloaded"});
const lessonUrls=await mobile.locator('#lessons a[href*="lessons/"]').evaluateAll(links=>[...new Set(links.map(a=>a.href))]);
assert.equal(lessonUrls.length,69);
const lessonErrors=[], overflowPages=[];
let current="";
mobile.on("pageerror",e=>lessonErrors.push(current+": "+e.message));
for(const url of lessonUrls){
current=new URL(url).pathname;
const response=await mobile.goto(url,{waitUntil:"domcontentloaded",timeout:15000});
assert.equal(response.status(),200,current);
await mobile.locator("#rg-routes").waitFor({state:"visible",timeout:5000});
assert.equal(await mobile.locator("#rg-routes a").count(),2,current);
assert.equal(await mobile.locator("body").getAttribute("data-rg-lesson"),"true",current+" shared design");
assert.equal(await mobile.locator("html").getAttribute("lang"),"en",current+" English default");
assert.equal(await mobile.locator("#rg-routes a").first().getAttribute("href"),"/");
assert.match(await mobile.locator("#rg-routes a").nth(1).getAttribute("href"),/^\/teaching\.html/);
if(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))overflowPages.push(current);
if(current==="/lessons/bmt2013/5/index.html"){
 const oa=mobile.locator("#oa-lab");await oa.locator(".oa-cases button").first().waitFor();await oa.locator("#oa-step").click();
 for(let j=0;j<6;j++){await oa.locator(".oa-cases button").nth(j).click();assert.equal(await oa.locator(".oa-cases button").nth(j).getAttribute("aria-pressed"),"true");assert.ok(await oa.locator("#oa-photo").evaluate(async i=>{await i.decode();return i.naturalWidth>0&&!!i.alt}));const before=await oa.locator("#oa-scope").evaluate(c=>c.toDataURL());await oa.locator("#oa-step").click();assert.notEqual(await oa.locator("#oa-scope").evaluate(c=>c.toDataURL()),before);assert.ok(!/NaN|undefined|Infinity/.test(await oa.locator("#oa-readings").innerText()));await oa.locator("#oa-ground").selectOption("rail");assert.match(await oa.locator("#oa-safety").innerText(),/Unsafe/);await oa.locator("#oa-ground").selectOption("gnd");await oa.locator("#oa-answers button").nth([0,1,2,0,1,2][j]).click();assert.match(await oa.locator("#oa-feedback").innerText(),/Correct/);}
 await oa.locator("#oa-reset").click();assert.equal(await oa.locator("#oa-amp").inputValue(),"1");assert.ok(await oa.evaluate(e=>e.scrollWidth<=e.clientWidth+2));
 console.log("Verified all six op-amp applications, probe safety, scope animation, images and quizzes");
}
if(current.startsWith("/lessons/discover/")){
 const lab=mobile.locator("#experiment");await lab.locator("#metrics strong").first().waitFor();
 assert.equal(await mobile.locator(".photo img").evaluate(async i=>{await i.decode();return !!i.alt&&i.naturalWidth>0}),true,current+" photo");
 const data=JSON.parse(await mobile.locator("#discover-data").textContent());const metrics=lab.locator("#metrics");
 if(await lab.locator("#play").innerText()==="Pause")await lab.locator("#play").click();
 await lab.locator("#reset").click();const initial=await metrics.innerText();assert.ok(initial.length>12&&!/NaN|undefined|Infinity/.test(initial));
 const knob=lab.locator("input[type=range]").first();await knob.evaluate(e=>{e.value=e.value===e.max?e.min:e.max;e.dispatchEvent(new Event("input",{bubbles:true}))});
 assert.notEqual(await metrics.innerText(),initial,current+" parameter");
 await lab.locator("#reset").click();assert.equal(await metrics.innerText(),initial,current+" reset");
 await lab.locator(".mode").nth(1).click();assert.equal(await lab.locator(".mode").nth(1).getAttribute("aria-pressed"),"true");
 await lab.locator("#reset").click();const before=await lab.locator("canvas").evaluate(c=>c.toDataURL());await lab.locator("#step").click();assert.notEqual(await lab.locator("canvas").evaluate(c=>c.toDataURL()),before,current+" animation step");
 await mobile.locator("#answers button").nth(data.correct).click();assert.match(await mobile.locator("#feedback").innerText(),/Correct/);
 await mobile.locator("details summary").click();assert.ok(await mobile.locator("details p").first().isVisible());assert.ok(!await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),current+" overflow");
 console.log("Verified public discovery lecture:",current);
}
if(current.startsWith("/lessons/bekalan-elektrik/")){
 assert.equal(await mobile.locator("#rg-routes a").nth(1).getAttribute("href"),"/teaching.html#bekalan-elektrik");
 await mobile.locator("#metrics .metric").first().waitFor();
 const count=await mobile.locator("#tabs button").count();assert.ok(count>=4);
 for(let j=0;j<count;j++){
  await mobile.locator("#tabs button").nth(j).click();
  const photo=mobile.locator("#equipment-photo");
  if(await photo.isVisible())assert.ok(await photo.locator("img").evaluate(async i=>{await i.decode();return i.naturalWidth>0&&!!i.alt}),current+" real equipment image");
  if(current.includes("/6/")&&j===0){
   assert.ok(await mobile.locator("#machine").isHidden());
   for(let k=0;k<6;k++){
    await mobile.locator("#ctrl0").selectOption(String(k));
    assert.ok(await photo.locator("img").evaluate(async i=>{await i.decode();return i.naturalWidth>0&&!!i.alt}));
    await mobile.locator("#ctrl1").selectOption(String([1,2,3,3,4,3][k]));
    assert.match(await mobile.locator("#metrics").innerText(),/Correct/);
    await mobile.locator("#ctrl1").selectOption(String(k===0?2:1));
    assert.match(await mobile.locator("#metrics").innerText(),/Look again/);
   }
   await mobile.locator("#reset").click();
  }
  const initial=await mobile.locator("#metrics").innerText();
  assert.ok(initial.length>6&&!/NaN|undefined|Infinity/.test(initial),current);
  const ctrl=mobile.locator("#controls input, #controls select").first();
  await ctrl.evaluate(e=>{if(e.tagName==="SELECT"){e.selectedIndex=(e.selectedIndex+1)%e.options.length;}else{e.value=e.value===e.max?e.min:e.max;}e.dispatchEvent(new Event("input",{bubbles:true}))});
  assert.notEqual(await mobile.locator("#metrics").innerText(),initial,current+" experiment "+j);
  await mobile.locator("#reset").click();
  assert.equal(await mobile.locator("#metrics").innerText(),initial,current);
  await mobile.locator("#record").click();assert.ok((await mobile.locator("#records").innerText()).includes("Trial"));
  await mobile.locator("#clear").click();
 }
 await mobile.locator(".answer").first().click();assert.ok((await mobile.locator(".feedback").first().innerText()).length>8);
 assert.ok(await mobile.locator("main img").evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode()));return imgs.every(i=>i.complete&&i.naturalWidth>0&&i.alt)}));
 const desk=await browser.newPage({viewport:{width:1280,height:900}});
 await desk.route("**/*",route=>new URL(route.request().url()).hostname==="127.0.0.1"?route.continue():route.abort());
 await desk.goto(url,{waitUntil:"domcontentloaded"});await desk.locator("#metrics .metric").first().waitFor();
 assert.ok(await desk.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),current+" desktop overflow");
 await desk.close();
 console.log("Verified "+count+" electrical supply experiments: "+current);
}
if(current.startsWith("/lessons/bet4054/")){
 assert.equal(await mobile.locator("#rg-routes a").nth(1).getAttribute("href"),"/teaching.html#bet4054");
 await mobile.locator("#metrics .metric").first().waitFor();
 assert.equal(await mobile.locator("#tabs button").count(),3);
 for(let j=0;j<3;j++){
  await mobile.locator("#tabs button").nth(j).click();
  const initial=await mobile.locator("#metrics").innerText();
  assert.ok(initial.length>10&&!/NaN|undefined|Infinity/.test(initial),current);
  const slider=mobile.locator("#controls input").first();
  await slider.evaluate(e=>{e.value=e.value===e.max?e.min:e.max;e.dispatchEvent(new Event("input",{bubbles:true}))});
  assert.notEqual(await mobile.locator("#metrics").innerText(),initial,current);
  await mobile.locator("#reset").click();
  assert.equal(await mobile.locator("#metrics").innerText(),initial,current);
  await mobile.locator("#probe").selectOption("0");
  assert.ok((await mobile.locator("#readout").innerText()).includes("|"));
  await mobile.locator("#record").click();
  assert.ok((await mobile.locator("#records").innerText()).includes("Trial"));
  await mobile.locator("#clear").click();
 }
 await mobile.locator(".choice").first().click();
 assert.ok((await mobile.locator(".feedback").first().innerText()).length>8);
 assert.equal(await mobile.locator("main img").evaluate(e=>e.complete&&e.naturalWidth>0),true);
 const desk=await browser.newPage({viewport:{width:1280,height:900}});
 await desk.route("**/*",route=>new URL(route.request().url()).hostname==="127.0.0.1"?route.continue():route.abort());
 await desk.goto(url,{waitUntil:"domcontentloaded"});
 await desk.locator("#metrics .metric").first().waitFor();
 assert.ok(await desk.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),current+" desktop overflow");
 await desk.close();
}
if(current.startsWith("/lessons/dei1003/")){
 await mobile.locator("#metrics .metric").first().waitFor();
 await mobile.locator("#play").click();
 await mobile.locator("#reset").click();
 const baseline=await mobile.locator("#metrics").innerText();
 assert.ok(!/NaN|undefined/.test(baseline),current);
 const first=mobile.locator("#controls input").first();
 await first.evaluate(e=>{e.value=e.value===e.max?e.min:e.max;e.dispatchEvent(new Event("input",{bubbles:true}))});
 assert.notEqual(await mobile.locator("#metrics").innerText(),baseline,current);
 await mobile.locator("#reset").click();
 assert.equal(await mobile.locator("#metrics").innerText(),baseline,current);
 await mobile.locator(".choice").first().click();
 assert.ok((await mobile.locator(".feedback").first().innerText()).length>8);
 assert.ok((await mobile.locator("#calc-result").innerText()).length>10);
 assert.equal(await mobile.locator("#rg-routes a").nth(1).getAttribute("href"),"/teaching.html#dei1003");
 assert.equal(await mobile.locator("main img").evaluate(e=>e.complete&&e.naturalWidth>0),true);
 const ib=mobile.locator("#instrument-bench"); await ib.waitFor({state:"visible"});
 const tasks=await ib.locator(".ib-taskbar button").count(); assert.ok(tasks>=3,current);
 for(let j=0;j<tasks;j++){
  await ib.locator(".ib-taskbar button").nth(j).click();
  for(let k=0;k<12;k++){await ib.locator("#ib-next").click();if((await ib.locator("#ib-stage").innerText()).includes("Interpret the result"))break;}
  const status=await ib.locator("#ib-feedback").getAttribute("class");
  assert.match(status,/good/,current+" "+await ib.locator("#ib-title").innerText()+" "+await ib.locator("#ib-feedback").innerText());
  assert.ok(!/NaN|undefined/.test(await ib.locator("#ib-display").innerText()),current);
  assert.ok(await ib.locator("#ib-live strong").count()>0);
  assert.ok(!await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),current+" instrument overflow");
 }
 if(current.endsWith("/1/index.html")){
  await ib.locator(".ib-taskbar button").nth(1).click();
  await ib.locator("#ib-mode").selectOption("adc");
  await ib.locator("#ib-redport").selectOption("A");
  await ib.locator("#ib-blackport").selectOption("COM");
  await ib.locator("#ib-red").selectOption("P");
  await ib.locator("#ib-black").selectOption("N");
  await ib.locator("#ib-power").click();
  assert.equal(await ib.locator("#ib-display").innerText(),"STOP");
 }
 console.log("Verified "+tasks+" guided measurement experiments:",current);
 console.log("Verified Electrical Technology laboratory:",current);
}
// The complementary energy, waveform and commutation laboratories.
const enhanced=/^\/lessons\/(?:bet3013\/(?:1|4|5|7)|bmt3063\/(?:1|2|3|3b|4|5)|bmt1043\/(?:2|3)|bmt2013\/(?:5|9))\/index\.html$/.test(current);
if(enhanced){
 await mobile.locator("[data-rg-motion]").first().waitFor({state:"attached",timeout:10000});
 const panels=mobile.locator("[data-rg-motion]");
 for(let i=0;i<await panels.count();i++){
  const result=await panels.nth(i).evaluate(root=>{
   const sel=root.querySelector(".rgm-mode"),phase=root.querySelector(".rgm-phase");let checked=0;
   for(const opt of [...sel.options]){
    sel.value=opt.value;sel.dispatchEvent(new Event("change",{bubbles:true}));
    phase.value="250";phase.dispatchEvent(new Event("input",{bubbles:true}));
    const values=root.querySelector(".rgm-metrics").textContent;
    if(/NaN|undefined|Infinity/.test(values))throw Error(opt.value+" invalid metrics");
    if(!root.querySelector(".rgm-circuit").innerHTML.length)throw Error(opt.value+" empty circuit");
    const before=root.querySelector(".rgm-time").textContent;
    root.querySelector('[data-action="step"]').click();
    if(root.querySelector(".rgm-time").textContent===before)throw Error(opt.value+" no step");
    if(opt.value==="commutation"&&!values.includes("Total load current"))throw Error("Missing commutation readings");
    if(["buck","boost","bb","cuk","flyback","forward"].includes(opt.value)&&!values.includes("Net volt-seconds"))throw Error("Missing volt-second balance");
    root.querySelector('[data-action="reset"]').click();checked++;
   }
   return checked;
  });assert.ok(result>0,current);
 }
 console.log("Verified supplementary current and energy laboratories: "+current);
}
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
if(current==="/lessons/bmt2013/8/index.html"){
 const set=async(el,v)=>{await el.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}))},v)};
 // Verify mixed-signal filtering before the detailed single-filter labs.
 await mobile.evaluate(()=>{for(let i=0;i<8&&!document.querySelector("main section.sec").classList.contains("on");i++)document.getElementById("back").click()});
 const journey=mobile.locator("#signal-journey");await journey.waitFor({state:"visible"});
 const modeButtons=journey.locator(".sj-modes button");
 const gain=async i=>parseFloat(await journey.locator(".sj-tone").nth(i).locator("b").innerText());
 for(const [i,expected] of [[0,[94.9,28.7,14.8]],[1,[7.7,61.0,83.8]],[2,[5.0,100,31.6]],[3,[99.9,0,94.9]]]){
  await modeButtons.nth(i).click();
  for(let j=0;j<3;j++)assert.ok(Math.abs(await gain(j)-expected[j])<.15,"Mixed-signal filter "+i+" tone "+j);
  assert.ok(await journey.locator(".sj-input path").count()>0);
  assert.ok(await journey.locator(".sj-output path").count()>0);
 }
 await journey.locator(".sj-solo button").nth(2).click();
 assert.match(await journey.locator(".sj-tone").nth(1).innerText(),/0\.000 V/);
 await journey.locator(".sj-answers button").nth(1).click();assert.match(await journey.locator(".sj-result").innerText(),/Correct/);
 await journey.locator(".sj-reset").click();
 if((await journey.locator(".sj-play").innerText())==="Pause")await journey.locator(".sj-play").click();
 const oldTrace=await journey.locator(".sj-input path").getAttribute("d");await journey.locator(".sj-step").click();
 assert.notEqual(await journey.locator(".sj-input path").getAttribute("d"),oldTrace);
 await set(journey.locator(".sj-f"),5);assert.ok(Math.abs(await gain(0)-70.7)<.15);
 await mobile.locator("#lbm").click();assert.match(await journey.locator(".sj-title").innerText(),/Lihat isyarat ditapis/);
 await mobile.locator("#len").click();await journey.locator(".sj-reset").click();
 assert.ok(!await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),"Mixed-signal filter page overflow");
 console.log("Verified moving mixed-signal filter journey, all modes, gain, notch, controls and bilingual labels");
 // Return to the first section, then use each new shortcut.
 for(const kind of ["lp","hp","bp","bs"]){
  await mobile.evaluate(()=>{for(let i=0;i<8&&!document.querySelector("main section.sec").classList.contains("on");i++)document.getElementById("back").click()});
  await mobile.locator('.fl-jump[data-filter="'+kind+'"]').click();
  const lab=mobile.locator("#filter-"+kind);await lab.waitFor({state:"visible"});
  assert.equal(await lab.locator("svg").count(),3);
  const metric=lab.locator(".fl-metrics");
  const initial=await metric.innerText();assert.ok(initial.length>50&&!/NaN|undefined|Infinity/.test(initial));
  assert.ok(await lab.locator(".fl-wave path").count()>=2);
  const wave=lab.locator('[data-key="wave"] select');
  await wave.selectOption("sine");
  const r=kind==="bs"?1/(2*Math.PI*50*1e-3):3.3, c=kind==="bs"?1000:100;
  const f0=1/(2*Math.PI*r*1000*c*1e-9);
  await set(lab.locator('[data-key="f"] input'),Math.log10(f0));
  const value=async label=>parseFloat(await metric.locator("div").filter({hasText:label}).locator("strong").innerText());
  if(kind==="lp"||kind==="hp"){
   assert.ok(Math.abs(await value("Sine gain")-Math.SQRT1_2)<.003);
   await lab.locator('[data-key="order"] select').selectOption("sk");
   assert.ok(Math.abs(await value("Sine gain")-(3-Math.SQRT2)*Math.SQRT1_2)<.004);
  }
  if(kind==="bp"){assert.ok(Math.abs(await value("Sine gain")-1)<.002);const old=await value("Bandwidth");await set(lab.locator('[data-key="Q"] input'),8);assert.ok(await value("Bandwidth")<old);}
  if(kind==="bs"){assert.ok(await value("Sine gain")<.01);await lab.locator(".fl-preset").click();assert.ok(await value("50 Hz interference gain")<.00001);assert.ok(await value("Wanted 10 Hz gain")>.99);}
  await lab.locator(".fl-reset").click();assert.equal(await metric.innerText(),initial);
  await lab.locator(".fl-play").click();await mobile.waitForTimeout(100);await lab.locator(".fl-reset").click();
  assert.ok(!await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),"Filter page overflow "+kind);
 }
 await mobile.locator("#lbm").click();assert.match(await mobile.locator("#filter-bs h3").innerText(),/Penapis henti jalur/);await mobile.locator("#len").click();
 console.log("Verified all four filter waveform labs and selected numerical responses");
}

}


// Check the six new worked application benches, with exact default numerical values.
if(/^\/lessons\/bmt3063\/[1-6]\/index\.html$/.test(current)){
 const number=Number(current.split("/")[3]);const target=[0,6,4,4,5,4,2][number];
 await mobile.evaluate(target=>{for(let i=0;i<20&&!document.querySelector("main section.sec").classList.contains("on");i++)document.getElementById("back").click();for(let i=1;i<target;i++)document.getElementById("next").click()},target);
 const app=mobile.locator("#rg-application-bench");await app.waitFor({state:"visible"});
 const result=app.locator(".rg-bench-results"),initial=await result.innerText();
 const expected=[[],["1 W","0.24 W","98.98 %"],["1 Vpp","2 Vpp"],["1 A","0.5 A","CCM"],["113.14 V","195.96 V"],["1.5 kW","0.84 kW"],["1200 r/min","1164 r/min","320 V"]][number];
 for(const value of expected)assert.ok(initial.includes(value),current+" expected "+value+" got "+initial);
 const slider=app.locator("input[type=range]").first();const normal=await slider.inputValue();
 await slider.evaluate(e=>{e.value=e.max;e.dispatchEvent(new Event("input",{bubbles:true}))});
 assert.notEqual(await result.innerText(),initial,current+" new bench interaction");
 await slider.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}))},normal);
 assert.equal(await result.innerText(),initial,current+" new bench reset");
 await app.locator(".rg-reveal").click();await app.locator(".rg-answer").waitFor({state:"visible"});
 await mobile.locator("#lbm").click();assert.equal(await mobile.locator("html").getAttribute("lang"),"ms");
 assert.match(await app.locator(".rg-reveal").innerText(),/Sembunyi jawapan/);
 await mobile.locator("#len").click();
 assert.ok(!await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),current+" application bench overflow");
 console.log("Verified new application bench:",current);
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
if(current.endsWith("/bet4.html")){
 const ids=["p2","p3","p4","p6","pd","pt"],indices=[2,3,4,6,7,8];
 for(let k=0;k<ids.length;k++){
  await mobile.locator("#menuB").click();
  await mobile.locator("#menuL button[data-p='"+indices[k]+"']").click();
  const lab=mobile.locator("#eq4-"+ids[k]);
  await lab.waitFor({state:"visible"});
  const a=await lab.locator(".eq4-stage").innerText();
  await lab.locator(".eq4-next").click();
  assert.notEqual(await lab.locator(".eq4-stage").innerText(),a);
  await lab.locator(".eq4-reset").click();
  assert.equal(await lab.locator(".eq4-stage").innerText(),a);
  assert.ok(await lab.locator("svg line,svg path,svg rect").count()>0);
  if(ids[k]==="p2"){await lab.locator("select").selectOption("pinroller");assert.match(await lab.locator(".eq4-output").innerText(),/Statically determinate/);await lab.locator("select").selectOption("pins");assert.match(await lab.locator(".eq4-output").innerText(),/indeterminate/);}
  if(ids[k]==="p3"){for(let i=0;i<4;i++)await lab.locator(".eq4-next").click();assert.match(await lab.locator(".eq4-output").innerText(),/B = 107\.26 kN/);assert.match(await lab.locator(".eq4-output").innerText(),/Ay = 33\.35 kN/);}
  if(ids[k]==="p4"){for(let i=0;i<2;i++)await lab.locator(".eq4-next").click();assert.match(await lab.locator(".eq4-output").innerText(),/By = 21\.00 kN · Ay = 6\.00 kN/);const a=lab.locator("input").nth(1);await a.evaluate(e=>{e.value=13;e.dispatchEvent(new Event("input",{bubbles:true}))});await lab.locator(".eq4-next").click();assert.match(await lab.locator(".eq4-output").innerText(),/contact equilibrium is impossible/);}
  if(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))overflowPages.push(current+" "+ids[k]+" equilibrium lab");
 }
 await mobile.locator("#menuB").click();await mobile.locator("#menuL button[data-p='5']").click();
 assert.equal(await mobile.locator("#p5 .eq4-motion").count(),3);
 await mobile.locator("#p5 .eq4-motion").first().click();await mobile.waitForTimeout(200);await mobile.locator("#p5 .eq4-motion").first().click();
 console.log("Verified all Chapter 4 guided equilibrium pages and mission animations");
}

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




