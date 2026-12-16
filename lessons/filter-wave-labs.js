(()=>{
"use strict";
if(!/\/bmt2013\/8\/(?:index\.html)?$/.test(location.pathname)||document.querySelector(".fl-lab"))return;
const L=(en,ms)=>document.documentElement.lang==="ms"?ms:en,pi=Math.PI,TAU=2*pi,sin=Math.sin,cos=Math.cos,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mod=x=>((x%1)+1)%1,F=(x,d=2)=>Number.isFinite(x)?x.toFixed(d):"−∞",E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const C={bg:"#0c1b30",grid:"#29405a",ink:"#dceafb",muted:"#a2b9d3",in:"#ce9aff",out:"#54d9fa",gold:"#ffd77a",green:"#69e0ad"};
const css=document.createElement("style");css.textContent=".fl-lab{box-sizing:border-box;max-width:100%;background:#0c1b30;color:#e1efff;padding:15px;margin:20px 0;border:1px solid #34516f;border-radius:14px;overflow-wrap:anywhere;scroll-margin-top:110px}.fl-lab *{box-sizing:border-box;min-width:0}.fl-lab h3,.fl-lab h4,.fl-lab p,.fl-lab label{color:inherit;margin:8px 0;line-height:1.5}.fl-lab h3{font-size:1.25rem}.fl-lab h4{font-size:1rem}.fl-lab p{font-size:.91rem}.fl-lab svg{display:block;width:100%;height:auto;max-width:100%;background:#091629;border:1px solid #304b68;border-radius:9px}.fl-lab .fl-controls,.fl-lab .fl-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr));gap:8px;margin:12px 0}.fl-lab .fl-controls label,.fl-lab .fl-metrics>div{display:block;background:#142c46;padding:10px;border-radius:8px;border:1px solid #36536f;margin:0;font-size:.86rem}.fl-lab .fl-metrics strong{display:block;font-size:1.16rem;color:#67def5;font-variant-numeric:tabular-nums}.fl-lab output{color:#67def5;font-weight:bold}.fl-lab input[type=range]{width:100%;display:block;margin-top:8px;accent-color:#4dd5ef}.fl-lab select,.fl-lab button{background:#183b5b;color:#edf6ff;border:1px solid #507898;border-radius:8px;font:600 14px/1.35 Arial,sans-serif;padding:10px 12px;min-height:44px;max-width:100%}.fl-lab select{width:100%}.fl-lab .fl-buttons{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.fl-lab .fl-play{background:#2466a1}.fl-lab .fl-note{color:#a9bfd6;font-size:.81rem}.fl-lab .fl-app{padding:10px;background:#142e47;border-left:3px solid #64e0b4;border-radius:6px}.fl-lab :focus-visible,.fl-jump:focus-visible{outline:3px solid #53d8ff;outline-offset:2px}.fl-jump{margin:6px 6px 6px 0;background:#184c80!important;color:white!important;border:1px solid #7197bd!important;border-radius:8px;font-size:14px;min-height:44px;padding:10px 12px;max-width:100%}.fl-links{display:flex;flex-wrap:wrap;margin:12px 0}";document.head.append(css);
const line=(x,y,X,Y,c=C.ink,w=2,d="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
const path=(d,c=C.ink,w=2,dash="")=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const rect=(x,y,w,h,c,st="none",r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+st+'"/>';
const circ=(x,y,r,c,st="none")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+st+'"/>';
const tx=(x,y,s,c=C.ink,n=13,a="middle")=>'<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-size="'+n+'" fill="'+c+'" font-weight="600" text-anchor="'+a+'">'+E(s)+'</text>';
const arrow=(x,y,X,Y,c=C.ink)=>{const a=Math.atan2(Y-y,X-x);return line(x,y,X,Y,c,2)+path("M"+(X-9*Math.cos(a-.5))+" "+(Y-9*Math.sin(a-.5))+" L"+X+" "+Y+" L"+(X-9*Math.cos(a+.5))+" "+(Y-9*Math.sin(a+.5)),c,2)};
const resistor=(x,y,X,Y,label)=>{const len=Math.hypot(X-x,Y-y),a=Math.atan2(Y-y,X-x)*180/pi;let d="M0 0 H"+len*.18;for(let i=0;i<8;i++)d+=" L"+(len*.18+(i+1)*len*.64/9)+" "+(i%2?5:-5);d+=" L"+len*.82+" 0 H"+len;return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+path(d)+'</g>'+tx((x+X)/2+(x===X?25:0),(y+Y)/2+(y===Y?-12:4),label,C.ink,12)};
const cap=(x,y,X,Y,label)=>{const len=Math.hypot(X-x,Y-y),a=Math.atan2(Y-y,X-x)*180/pi;return '<g transform="translate('+x+' '+y+') rotate('+a+')">'+line(0,0,len/2-4,0)+line(len/2+4,0,len,0)+line(len/2-4,-13,len/2-4,13,C.ink,3)+line(len/2+4,-13,len/2+4,13,C.ink,3)+'</g>'+tx((x+X)/2+(x===X?27:0),(y+Y)/2+(y===Y?-17:4),label,C.ink,12)};
const gnd=(x,y)=>line(x,y,x,y+7)+line(x-11,y+7,x+11,y+7)+line(x-7,y+11,x+7,y+11)+line(x-3,y+15,x+3,y+15);
const node=(x,y,c=C.ink)=>circ(x,y,3.7,c);
const block=(x,y,w,h,s,sub="")=>rect(x,y,w,h,"#173650","#63839f",7)+tx(x+w/2,y+h/2-(sub?5:-4),s,C.ink,13)+(sub?tx(x+w/2,y+h/2+15,sub,C.gold,11):"");
const configs={
lp:{title:["Low-pass filter","Penapis lulus rendah"],desc:["See a square wave lose its corners as the capacitor charges and discharges. Compare the RC stage and the second-order Sallen–Key filter.","Lihat gelombang segi empat kehilangan bucu apabila kapasitor mengecas dan menyahcas. Bandingkan peringkat RC dan penapis Sallen–Key tertib kedua."],app:["Sensor smoothing and anti-aliasing before an ADC.","Melicinkan isyarat penderia dan antialias sebelum ADC."]},
hp:{title:["High-pass filter","Penapis lulus tinggi"],desc:["Watch the response to rising and falling edges. A series capacitor blocks DC; higher frequencies pass.","Perhatikan sambutan terhadap tepi menaik dan menurun. Kapasitor siri menyekat AT; frekuensi lebih tinggi dilalukan."],app:["AC coupling and removal of slow baseline changes.","Gandingan AU dan penyingkiran perubahan garis dasar perlahan."]},
bp:{title:["Active band-pass filter","Penapis jalur lulus aktif"],desc:["Sweep across the centre frequency. A state-variable filter provides a band-pass output; Q sets the selectivity.","Sapu merentasi frekuensi tengah. Penapis pemboleh ubah keadaan menyediakan keluaran jalur lulus; Q menetapkan kepilihan."],app:["Radio channel selection and extraction of a desired sensor frequency.","Pemilihan saluran radio dan pengekstrakan frekuensi penderia yang dikehendaki."]},
bs:{title:["Active band-stop / notch filter","Penapis henti jalur / takuk aktif"],desc:["Sum the low-pass and high-pass outputs of a state-variable filter. At the notch, these cancel. Sweep through the rejected band.","Jumlahkan keluaran lulus rendah dan lulus tinggi penapis pemboleh ubah keadaan. Pada takuk, kedua-duanya saling membatalkan. Sapu melalui jalur ditolak."],app:["Reject 50 Hz interference from a low-voltage measurement signal without removing the wanted signal.","Tolak gangguan 50 Hz daripada isyarat ukuran voltan rendah tanpa membuang isyarat dikehendaki."]}
};
const sections=[...document.querySelectorAll("main section.sec")],labs=[];
function init(kind,section){
const cfg=configs[kind],simple=kind==="lp"||kind==="hp";
const host=document.createElement("article");host.id="filter-"+kind;host.className="fl-lab";
host.innerHTML='<h3></h3><p class="fl-desc"></p><div class="fl-controls"></div><svg class="fl-circuit" viewBox="0 0 520 290" role="img"></svg><p class="fl-instant fl-note"></p><div class="fl-metrics"></div><h4 class="fl-wave-title"></h4><svg class="fl-wave" viewBox="0 0 520 245" role="img"></svg><h4 class="fl-bode-title"></h4><svg class="fl-bode" viewBox="0 0 520 220" role="img"></svg><div class="fl-buttons"><button type="button" class="fl-play"></button><button type="button" class="fl-sweep"></button><button type="button" class="fl-reset"></button></div><p class="fl-explain"></p><p class="fl-app"></p><p class="fl-note"></p>';
section.append(host);const q=s=>host.querySelector(s);
const defaults={r:kind==="bs"?1/(TAU*50*1e-3):3.3,c:kind==="bs"?1000:100,f:kind==="bs"?50:500,Q:2,order:"rc",wave: simple?"square":"sine"};
let s={...defaults},playing=false,sweeping=false,raf=0,last=0,cursor=0,sweepStart=0,base=0,waveData=null,calc=null;
const inputDefs=[["r",["R","R"],1,20,.001,"kΩ"],["c",["C","C"],10,1000,1,"nF"],["f",["Input frequency","Frekuensi masukan"],0,6,0.001,"Hz"],["Q",["Quality factor Q","Faktor kualiti Q"],.5,10,.1,""]];
const ctrl=q(".fl-controls");
const select=(key,labels,opts)=>{const el=document.createElement("label");el.dataset.key=key;el.innerHTML='<span></span><select></select>';const se=el.querySelector("select");for(const [v,a,b] of opts){const o=new Option(a,v);o.dataset.en=a;o.dataset.ms=b;se.add(o)}el.dataset.en=labels[0];el.dataset.ms=labels[1];se.onchange=()=>{stop();s[key]=se.value;recompute()};ctrl.append(el)};
if(simple)select("order",["Circuit","Litar"],[["rc","First-order RC","RC tertib pertama"],["sk","Sallen–Key (2nd order)","Sallen–Key (tertib kedua)"]]);
select("wave",["Input waveform","Bentuk gelombang masukan"],[["sine","Sine wave","Gelombang sinus"],["square","Square wave","Gelombang segi empat"],...(kind==="bs"?[["mixed","10 Hz signal + 50 Hz interference","Isyarat 10 Hz + gangguan 50 Hz"]]:[])]);
for(const [key,labels,min,max,step,unit] of inputDefs){if(key==="Q"&&simple)continue;const el=document.createElement("label");el.dataset.key=key;el.dataset.en=labels[0];el.dataset.ms=labels[1];el.innerHTML='<span></span> <output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'">';const i=el.querySelector("input");i.oninput=()=>{stop();s[key]=key==="f"?10**(+i.value):+i.value;recompute()};ctrl.append(el)}
if(kind==="bs"){const preset=document.createElement("button");preset.className="fl-preset";preset.type="button";preset.onclick=()=>{stop();s.r=1/(TAU*50*1e-3);s.c=1000;s.f=50;s.wave="mixed";recompute()};ctrl.append(preset)}
function params(){const tau=s.r*1000*s.c*1e-9,f0=1/(TAU*tau),rc=simple&&s.order==="rc",K=rc||!simple?1:3-Math.SQRT2,Q=simple?1/Math.SQRT2:s.Q,lo=f0*(Math.sqrt(1+1/(4*Q*Q))-1/(2*Q)),hi=f0*(Math.sqrt(1+1/(4*Q*Q))+1/(2*Q));return {tau,f0,rc,K,Q,lo,hi}}
function H(f){const r=f/calc.f0;if(calc.rc){const d=1+r*r;return kind==="lp"?[1/d,-r/d]:[r*r/d,r/d]}const a=1-r*r,b=r/calc.Q,d=a*a+b*b;let nr=0,ni=0;if(kind==="lp")nr=calc.K;else if(kind==="hp")nr=-calc.K*r*r;else if(kind==="bp")ni=b;else nr=a;return [(nr*a+ni*b)/d,(ni*a-nr*b)/d]}
const amp=f=>Math.hypot(...H(f));
function circuit(){
const {rc,K,Q,f0}=calc,hp=kind==="hp";let d=tx(260,25,rc?L("RC circuit","Litar RC"):simple?L("Equal-component Sallen–Key","Sallen–Key komponen sama"):L("State-variable active filter","Penapis aktif pemboleh ubah keadaan"),C.ink,16);
if(rc){d+=node(54,82,C.in)+tx(54,65,"Vin",C.in)+line(54,82,110,82)+(hp?cap(110,82,265,82,"C"):resistor(110,82,265,82,"R"))+line(265,82,425,82)+node(310,82)+node(425,82,C.out)+tx(425,65,"Vout",C.out)+(hp?resistor(310,82,310,235,"R"):cap(310,82,310,235,"C"))+gnd(310,235)+tx(160,178,hp?L("Across R","Merentasi R"):L("Across C","Merentasi C"),C.gold,14)+tx(260,277,"R = "+F(s.r,3)+" kΩ  ·  C = "+F(s.c,0)+" nF",C.muted,13);}
else if(simple){
// Equal R and C non-inverting Sallen–Key. LP: R series, C1 feedback, C2 ground; HP: C series, R1 feedback, R2 ground.
const series=hp?cap:resistor,shunt=hp?resistor:cap,sl=hp?"C":"R",sh=hp?"R":"C";
d+=node(25,116,C.in)+tx(25,98,"Vi",C.in)+line(25,116,50,116)+series(50,116,155,116,sl+"1")+series(155,116,260,116,sl+"2")+node(155,116)+node(260,116)+line(260,116,300,116)+shunt(260,116,260,232,sh+"2")+gnd(260,232);
d+='<polygon points="300,87 300,183 397,135" fill="#173650" stroke="'+C.ink+'" stroke-width="2"/>'+tx(312,120,"+",C.ink,15)+tx(312,164,"−",C.ink,15)+line(397,135,485,135)+node(454,135)+node(485,135,C.out)+tx(480,119,"Vo",C.out);
d+=path("M155 116 V48 H205")+shunt(205,48,315,48,sh+"1")+path("M315 48 H454 V135")+path("M300 154 H284 V204 H340")+resistor(340,204,410,204,"Rf")+path("M410 204 H454 V135")+node(340,204)+resistor(340,204,340,255,"Rg")+gnd(340,255)+tx(406,266,"K = 1 + Rf/Rg = "+F(K,3),C.gold,12);
}else{
// State-variable functional implementation: h = in - l - b/Q; two non-inverting integrators; normalized BP=b/Q; notch=h+l.
d+=tx(18,96,"Vin",C.in,12,"start")+arrow(22,113,75,113,C.in)+block(75,83,95,60,"Σ", "h = in − l − b/Q")+arrow(170,113,194,113,C.ink)+block(194,83,115,60,"∫ ω₀ dt","b")+arrow(309,113,333,113,C.ink)+block(333,83,115,60,"∫ ω₀ dt","l")+node(181,113)+node(321,113)+node(459,113);
d+=path("M321 113 V55 H121 V83",C.gold,2)+tx(228,47,"−b/Q",C.gold,12)+path("M448 113 H459 V168 H96 V143",C.gold,2)+tx(247,161,"−l",C.gold,12);
if(kind==="bp"){d+=path("M321 113 V210 H286",C.out)+block(176,187,110,48,"1/Q","BP")+arrow(176,211,92,211,C.out)+tx(72,215,"Vo",C.out);}
else{d+=path("M181 113 V211 H220",C.out)+path("M459 113 V249 H269 V235",C.out)+block(220,187,98,48,"Σ","h + l")+arrow(318,211,410,211,C.out)+tx(432,215,"Vo",C.out);}
d+=tx(260,277,L("Functional signal-flow diagram • ideal integrators","Rajah aliran isyarat fungsi • pengamir ideal"),C.muted,11);}
return d+'<g class="fl-flow"></g>'}
function waves(){
const mixed=s.wave==="mixed",baseF=mixed?10:s.f,T=2/baseF,N=800;
const direct=kind==="hp"?calc.K:kind==="bs"?1:0;
const square=s.wave==="square",harmonics=[];
if(square&&!calc.rc)for(let n=1;n<=101;n+=2){const h=H(n*s.f);harmonics.push([n,4/(pi*n)*(h[0]-direct),4/(pi*n)*h[1]])}
const a=Math.exp(-1/(2*s.f*calc.tau)),lowStart=-(1-a)/(1+a);
let input=[],output=[];
for(let j=0;j<=N;j++){
 const t=j/N*T;let x,y;
 if(mixed){x=sin(TAU*10*t)+.5*sin(TAU*50*t);const h1=H(10),h2=H(50);y=h1[0]*sin(TAU*10*t)+h1[1]*cos(TAU*10*t)+.5*(h2[0]*sin(TAU*50*t)+h2[1]*cos(TAU*50*t))}
 else if(!square){const th=TAU*s.f*t,h=H(s.f);x=sin(th);y=h[0]*x+h[1]*cos(th)}
 else{const u=mod(t*s.f),sign=u<.5?1:-1,dt=(u% .5)/s.f;x=sign;if(calc.rc){const low=sign*(1+(lowStart-1)*Math.exp(-dt/calc.tau));y=kind==="lp"?low:x-low}else{const th=TAU*s.f*t;y=direct*x;for(const [n,re,im] of harmonics)y+=re*sin(n*th)+im*cos(n*th)}}
 input.push(x);output.push(y);
}
return {T,input,output,N}
}
function axes(x,y,w,h,nx,ny){let d="";for(let i=0;i<=nx;i++)d+=line(x+w*i/nx,y,x+w*i/nx,y+h,C.grid,1);for(let i=0;i<=ny;i++)d+=line(x,y+h*i/ny,x+w,y+h*i/ny,C.grid,1);return d}
function drawWave(){const {input,output,T,N}=waveData,x=49,y=36,w=452,h=164,max=Math.max(1,...input.map(Math.abs),...output.map(Math.abs)),scale=Math.ceil(max*2)/2,Y=v=>y+h/2-v*h/(2*scale);let d=axes(x,y,w,h,10,4)+line(x,Y(0),x+w,Y(0),C.muted,1,"4 4")+tx(x-8,Y(scale)+5,F(scale,1),C.muted,11,"end")+tx(x-8,Y(0)+4,"0",C.muted,11,"end")+tx(x-8,Y(-scale)+4,F(-scale,1),C.muted,11,"end")+tx(12,18,"V",C.ink,12,"start");
for(const [arr,col,dash] of [[input,C.in,"5 4"],[output,C.out,""]]){let p="";for(let i=0;i<=N;i++){const X=x+w*i/N;if(i&&s.wave==="square"&&input[i]!==input[i-1]&&(arr===input||kind==="hp"||kind==="bs"))p+=" L"+X+" "+Y(arr[i-1]);p+=(i?" L":"M")+X.toFixed(2)+" "+Y(arr[i]).toFixed(2)}d+=path(p,col,2.4,dash)}
d+=tx(115,19,"Vin",C.in,12)+tx(235,19,"Vout",C.out,12)+tx(x,218,"0",C.muted,11)+tx(x+w/2,218,F(T*500,2),C.muted,11)+tx(x+w,218,F(T*1000,2)+" ms",C.muted,11,"end")+'<line class="fl-cursor" x1="'+x+'" x2="'+x+'" y1="'+y+'" y2="'+(y+h)+'" stroke="#f5f8ff" stroke-dasharray="4 4"/><circle class="fl-dot" cx="'+x+'" cy="'+Y(output[0])+'" r="4" fill="'+C.out+'"/>';
q(".fl-wave").innerHTML=d;q(".fl-wave").setAttribute("aria-label",L("Input and output voltage waveforms","Bentuk gelombang voltan masukan dan keluaran"));waveData.Y=Y;
}
function drawBode(){const x=48,y=24,w=453,h=153,min=calc.f0/100,max=calc.f0*100,ref=calc.K,X=f=>x+w*(Math.log10(f/min)/4),Y=db=>y+h*(6-clamp(db,-60,6))/66;let d=axes(x,y,w,h,4,6);
for(const db of [0,-3,-20,-40,-60]){d+=line(x,Y(db),x+w,Y(db),db===-3?C.gold:C.grid,1,db===-3?"5 3":"")+tx(x-6,Y(db)+4,db+"",C.muted,10,"end")}
let p="";for(let i=0;i<=400;i++){const f=min*10**(4*i/400),db=20*Math.log10(Math.max(1e-8,amp(f)/ref));p+=(i?" L":"M")+X(f).toFixed(2)+" "+Y(db).toFixed(2)}d+=path(p,C.out,2.5);if(!simple){for(const f of [calc.lo,calc.hi])d+=line(X(f),y,X(f),y+h,C.gold,1,"4 4")}
d+=line(X(calc.f0),y,X(calc.f0),y+h,C.muted,1,"4 4");const xx=clamp(X(s.f),x,x+w),yy=Y(20*Math.log10(Math.max(1e-8,amp(s.f)/ref)));d+=line(xx,y,xx,y+h,C.in,1.5,"3 3")+circ(xx,yy,5,C.in)+tx(8,14,"dB",C.muted,11,"start");
for(let i=0;i<=4;i++)d+=tx(x+w*i/4,196,F(min*10**i,min*10**i<10?1:0),C.muted,10);
d+=tx(270,213,L("Frequency (Hz) · logarithmic","Frekuensi (Hz) · logaritma"),C.ink,11);q(".fl-bode").innerHTML=d;q(".fl-bode").setAttribute("aria-label",L("Relative gain versus frequency","Gandaan relatif lawan frekuensi"))}
function labels(){q("h3").textContent=L(...cfg.title);q(".fl-desc").textContent=L(...cfg.desc);q(".fl-wave-title").textContent=L("Input and output on the same time axis","Masukan dan keluaran pada paksi masa sama");q(".fl-bode-title").textContent=L("Frequency response (relative to passband gain)","Sambutan frekuensi (relatif kepada gandaan jalur lulus)");q(".fl-play").textContent=playing&&!sweeping?L("Pause","Jeda"):L("Play waveform","Mainkan gelombang");q(".fl-sweep").textContent=sweeping?L("Stop sweep","Henti sapuan"):L("Sweep frequency","Sapu frekuensi");q(".fl-reset").textContent=L("Reset","Set semula");
ctrl.querySelectorAll("label").forEach(el=>{const key=el.dataset.key;el.querySelector("span").textContent=L(el.dataset.en,el.dataset.ms);const se=el.querySelector("select");if(se){[...se.options].forEach(o=>o.textContent=L(o.dataset.en,o.dataset.ms));se.value=s[key]}else{const i=el.querySelector("input");i.value=key==="f"?Math.log10(s.f):s[key];i.disabled=s.wave==="mixed"&&key==="f";i.setAttribute("aria-label",L(el.dataset.en,el.dataset.ms));el.querySelector("output").textContent=key==="r"?F(s.r,3)+" kΩ":key==="c"?F(s.c,0)+" nF":key==="f"?(s.wave==="mixed"?"10 + 50 Hz":F(s.f,1)+" Hz"):F(s.Q,1)}});
if(q(".fl-preset"))q(".fl-preset").textContent=L("Try 50 Hz interference removal","Cuba penyingkiran gangguan 50 Hz");
q(".fl-app").textContent=L("Application: ","Aplikasi: ")+L(...cfg.app);
q(".fl-note").textContent=L("Ideal steady-state model. Square-wave traces use the exact first-order response or a 51-harmonic approximation for second-order filters. Sallen–Key uses equal R and C with Butterworth gain K = 3 − √2. State-variable examples are functional diagrams, not construction schematics. Animation time is slowed for observation.","Model keadaan mantap ideal. Surihan segi empat menggunakan sambutan tertib pertama tepat atau anggaran 51 harmonik untuk penapis tertib kedua. Sallen–Key menggunakan R dan C sama dengan gandaan Butterworth K = 3 − √2. Contoh pemboleh ubah keadaan ialah rajah fungsi, bukan skematik pembinaan. Masa animasi diperlahankan untuk pemerhatian.");
}
function recompute(){calc=params();waveData=waves();labels();q(".fl-circuit").innerHTML=circuit();q(".fl-circuit").setAttribute("aria-label",L(...cfg.title));const h=H(s.f),gain=amp(s.f),relative=gain/calc.K,pp=a=>Math.max(...a)-Math.min(...a),swing=100*pp(waveData.output)/pp(waveData.input);const data=[
[calc.rc?L("Time constant τ = RC","Pemalar masa τ = RC"):L("RC product","Hasil darab RC"),F(calc.tau*1000,3)+" ms"],
[simple?L("Cutoff frequency fc","Frekuensi genting fc"):L("Centre frequency f₀","Frekuensi tengah f₀"),F(calc.f0,2)+" Hz"],
[L("Frequency ratio f/f₀","Nisbah frekuensi f/f₀"),F(s.f/calc.f0,3)],
[L("Sine gain |H(f)|","Gandaan sinus |H(f)|"),F(gain,4)],
[L("Relative gain","Gandaan relatif"),relative<1e-10?"−∞ dB":F(20*Math.log10(relative),2)+" dB"],
[L("Sine phase","Fasa sinus"),gain<1e-10?L("Undefined","Tidak tertakrif"):F(Math.atan2(h[1],h[0])*180/pi,1)+"°"],
[L("Waveform output swing","Ayunan keluaran gelombang"),F(swing,1)+"%"]];if(calc.rc)data.push([L("Time constant / input period","Pemalar masa / tempoh masukan"),F(calc.tau*s.f,3)]);
if(!simple)data.push(["Q",F(calc.Q,1)],[L("Lower −3 dB edge","Sempadan bawah −3 dB"),F(calc.lo,2)+" Hz"],[L("Upper −3 dB edge","Sempadan atas −3 dB"),F(calc.hi,2)+" Hz"],[L("Bandwidth f₀/Q","Lebar jalur f₀/Q"),F(calc.f0/calc.Q,2)+" Hz"]);
if(s.wave==="mixed")data.push([L("Wanted 10 Hz gain","Gandaan 10 Hz dikehendaki"),F(amp(10),4)],[L("50 Hz interference gain","Gandaan gangguan 50 Hz"),F(amp(50),6)]);
q(".fl-metrics").innerHTML=data.map(([a,b])=>"<div>"+E(a)+"<strong>"+E(b)+"</strong></div>").join("");
q(".fl-explain").textContent=kind==="lp"?L("As RC increases, the cutoff decreases. For a square wave, the capacitor has less time to approach each input level; the waveform becomes smoother.","Apabila RC meningkat, frekuensi genting menurun. Bagi gelombang segi empat, kapasitor mempunyai kurang masa untuk menghampiri setiap aras masukan; gelombang menjadi lebih licin."):kind==="hp"?L("A square-wave edge is followed by a decay toward zero. When RC is small compared with the period, the output resembles short positive and negative pulses.","Tepi gelombang segi empat diikuti susutan ke sifar. Apabila RC kecil berbanding tempoh, keluaran menyerupai denyut positif dan negatif pendek."):kind==="bp"?L("At f₀, the normalized band-pass gain is one. Increasing Q narrows the −3 dB bandwidth.","Pada f₀, gandaan jalur lulus ternormal ialah satu. Meningkatkan Q menyempitkan lebar jalur −3 dB."):L("At f₀, the ideal notch output for a sine input is zero. A higher Q rejects a narrower band around f₀.","Pada f₀, keluaran takuk ideal bagi masukan sinus ialah sifar. Q lebih tinggi menolak jalur lebih sempit sekitar f₀.");
drawWave();drawBode();moveCursor();}
function moveCursor(){const x=49+452*cursor,i=Math.min(waveData.N,Math.round(cursor*waveData.N)),el=q(".fl-cursor"),dot=q(".fl-dot"),vi=waveData.input[i],vo=waveData.output[i],overlay=q(".fl-flow");if(el){el.setAttribute("x1",x);el.setAttribute("x2",x);dot.setAttribute("cx",x);dot.setAttribute("cy",waveData.Y(vo))}
let msg="t = "+F(cursor*waveData.T*1000,3)+" ms · Vin = "+F(vi,3)+" V · Vout = "+F(vo,3)+" V";
if(calc.rc){const hp=kind==="hp",vc=hp?vi-vo:vo,ir=(hp?vo:vi-vo)/(s.r*1000),dir=Math.sign(ir);msg+=" · VC = "+F(vc,3)+" V · I = "+F(ir*1000,4)+" mA";
if(overlay){let d=tx(160,212,"VC = "+F(vc,2)+" V",C.out,12);if(Math.abs(ir)>1e-9){const pos=mod(cursor*8),xx=70+30*(dir>0?pos:1-pos),yy=115+95*(dir>0?pos:1-pos);d+=arrow(dir>0?xx-10:xx+10,96,dir>0?xx+10:xx-10,96,C.green)+circ(310,yy,3.8,C.green)+tx(415,178,ir>0?L("Positive current","Arus positif"):L("Negative current","Arus negatif"),C.green,11)}overlay.innerHTML=d}}
else if(overlay)overlay.innerHTML="";
q(".fl-instant").textContent=msg;
}
function stop(){playing=false;sweeping=false;cancelAnimationFrame(raf);last=0}
function tick(t){if(!playing&&!sweeping)return;if(document.hidden||!section.classList.contains("on")){stop();labels();return}if(!last)last=t;const dt=t-last;if(dt>=45){cursor=mod(cursor+dt/4000);if(sweeping){const elapsed=(t-sweepStart)/1000;s.f=clamp(base*10**(-2+4*Math.min(1,elapsed/12)),1,1000000);recompute();if(elapsed>=12){stop();labels();return}}else moveCursor();last=t}raf=requestAnimationFrame(tick)}
q(".fl-play").onclick=()=>{const was=playing&&!sweeping;stop();if(!was){if(matchMedia("(prefers-reduced-motion: reduce)").matches){cursor=mod(cursor+.125);moveCursor()}else{playing=true;raf=requestAnimationFrame(tick)}}labels()};
q(".fl-sweep").onclick=()=>{const was=sweeping;stop();if(!was){if(s.wave==="mixed")s.wave="sine";base=calc.f0;s.f=clamp(base/100,1,1000000);recompute();if(!matchMedia("(prefers-reduced-motion: reduce)").matches){sweeping=true;sweepStart=performance.now();raf=requestAnimationFrame(tick)}}labels()};
q(".fl-reset").onclick=()=>{stop();s={...defaults};cursor=0;recompute()};
labs.push({kind,host,section,stop,recompute});recompute();
}
init("lp",sections[2]);init("hp",sections[2]);init("bp",sections[3]);init("bs",sections[4]);
const links=document.createElement("div");links.className="fl-links";sections[0].querySelector("h2").after(links);
for(const lab of labs){const b=document.createElement("button");b.className="fl-jump";b.type="button";b.dataset.filter=lab.kind;const label=()=>b.textContent=L(...configs[lab.kind].title);label();b.onclick=()=>{const target=sections.indexOf(lab.section);let cur=sections.findIndex(s=>s.classList.contains("on"));for(let k=0;k<sections.length&&cur!==target;k++){document.getElementById(cur<target?"next":"back").click();const n=sections.findIndex(s=>s.classList.contains("on"));if(n===cur)break;cur=n}requestAnimationFrame(()=>lab.host.scrollIntoView({block:"start"}))};links.append(b)}
new MutationObserver(()=>{labs.forEach(l=>l.recompute());links.querySelectorAll("button").forEach(b=>b.textContent=L(...configs[b.dataset.filter].title))}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
document.addEventListener("visibilitychange",()=>{if(document.hidden)labs.forEach(l=>{l.stop();l.recompute()})});
})();