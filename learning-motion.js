(()=>{"use strict";
const configs={
 "bet3013/1":[[4,["flywheel"]]],"bet3013/4":[[3,["flywheel"]],[5,["commutation"]],[7,["filter"]]],"bet3013/5":[[3,["buck"]],[4,["boost"]],[5,["bb","cuk"]],[8,["flyback","forward"]]],"bet3013/7":[[3,["boost"]]],
 "bmt3063/1":[[5,["flywheel"]]],"bmt3063/2":[[2,["commutation"]],[4,["filter"]],[5,["flywheel"]]],"bmt3063/3":[[3,["buck","boost","bb","cuk"]]],"bmt3063/3b":[[2,["flyback","forward"]]],"bmt3063/4":[[6,["flywheel"]]],"bmt3063/5":[[2,["flywheel"]]],
 "bmt1043/2":[[3,["filter"]],[5,["clipper"]],[6,["clamper"]]],"bmt1043/3":[[3,["clipper"]]],
 "bmt2013/5":[[5,["comparator"]],[7,["integrator"]]],"bmt2013/9":[[8,["sample"]],[10,["adc","dac"]],[11,["adc","dac"]]]
};
const key=location.pathname.match(/\/lessons\/(bet3013|bmt3063|bmt1043|bmt2013)\/([^/]+)/);if(!key)return;
const list=configs[key[1]+"/"+key[2]];if(!list)return;
const names={buck:"Buck",boost:"Boost",bb:"Inverting buck-boost",cuk:"Ćuk",flyback:"Flyback (1:1)",forward:"Forward (1:1)",flywheel:"Inductive load and freewheel diode",half:"Half-wave rectifier",bridge:"Full-wave bridge rectifier",filter:"Bridge with reservoir capacitor",scr:"Controlled half-wave SCR",commutation:"Current commutation (bridge overlap)",hbridge:"H-bridge inverter",pwm:"Sinusoidal PWM H-bridge",diode:"PN diode",led:"LED with series resistor",zener:"Zener shunt regulator",clipper:"Positive diode clipper",clamper:"Positive clamper",bjt:"BJT low-side switch",mosfet:"MOSFET low-side switch",bias:"BJT bias and load line",amplifier:"Common-emitter/source signal inversion",pushpull:"Class B/AB push-pull",comparator:"Comparator",integrator:"Ideal integrator",oscillator:"RC relaxation oscillator",lowpass:"RC low-pass",highpass:"RC high-pass",adc:"Sample and quantise",sample:"Sample and hold",dac:"Digital-to-analogue staircase"};
const C="#253d55",A="#c85b15",B="#1976b6",G="#087d66",V="#7454a8",M="#9db0c1",red="#b83040";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));const num=(n,d=2)=>Number(n).toFixed(d);const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));const pmod=t=>((t%1)+1)%1;
const cvt=new Set(["buck","boost","bb","cuk","flyback","forward"]);
const controls={
 conv:[["vin","Input voltage",6,48,1,12,"V"],["d","Duty cycle",.1,.75,.01,.4,""],["l","Inductance",100,2000,50,600,"µH"],["f","Switching frequency",10,100,5,30,"kHz"],["r","Load resistance",5,100,1,24,"Ω"]],
 diode:[["v","Supply amplitude",1,12,.5,6,"V"],["r","Series resistance",100,1000,50,330,"Ω"]],
 zener:[["v","Supply voltage",3,15,.25,9,"V"],["r","Series resistance",100,1000,50,330,"Ω"],["load","Load resistance",200,2000,100,1000,"Ω"]],
 rect:[["v","AC peak voltage",3,24,1,12,"V"],["r","Load resistance",100,1000,50,330,"Ω"],["c","Reservoir capacitor",47,1000,47,470,"µF"],["angle","SCR firing angle",0,150,5,60,"°"]],
 inv:[["vin","DC bus voltage",12,48,1,24,"V"],["d","Modulation index",.1,1,.05,.8,""],["f","Output frequency",10,60,5,50,"Hz"],["r","Resistive load",5,100,1,24,"Ω"]],
 switch:[["vin","Supply",3,24,1,12,"V"],["d","Duty cycle",.1,.9,.05,.5,""],["r","Load resistance",20,200,5,60,"Ω"],["l","Inductance",10,100,5,40,"mH"],["f","PWM frequency",50,500,25,200,"Hz"]],
 signal:[["v","Signal amplitude",.2,5,.1,2,"V"],["gain","Gain / scale",1,10,1,3,""],["offset","Reference / bias",-3,3,.1,0,"V"],["freq","Frequency",10,1000,10,100,"Hz"]],
 rc:[["v","Input amplitude",1,5,.25,3,"V"],["freq","Input frequency",10,1000,10,100,"Hz"],["r","Resistance",1,20,1,10,"kΩ"],["c","Capacitance",10,100,5,47,"nF"]],
 digital:[["v","Signal amplitude",.2,2.5,.1,2,"V"],["bits","ADC resolution",2,8,1,4,"bits"],["n","Samples per input cycle",3,24,1,8,""],["offset","Signal midpoint",.5,4.5,.1,2.5,"V"]]
};
function group(m){if(cvt.has(m))return"conv";if(["half","bridge","filter","scr","commutation"].includes(m))return"rect";if(["hbridge","pwm"].includes(m))return"inv";if(["flywheel","bjt","mosfet"].includes(m))return"switch";if(m==="zener")return"zener";if(["diode","led","clipper","clamper"].includes(m))return"diode";if(["lowpass","highpass","oscillator","integrator"].includes(m))return"rc";if(["adc","sample","dac"].includes(m))return"digital";return"signal"}
function settings(m){const g=group(m);return controls[g].map(c=>m==="forward"&&c[0]==="d"?["d","Duty cycle",.1,.45,.01,.4,""]:m==="commutation"&&c[0]==="angle"?["angle","Commutation overlap angle",0,60,5,20,"°"]:c).filter(c=>g!=="rect"||(c[0]!=="c"||m==="filter")&&(c[0]!=="angle"||m==="scr"||m==="commutation")).filter(c=>g!=="switch"||m==="flywheel"||!["l","f"].includes(c[0])).filter(c=>g!=="inv"||m==="pwm"||c[0]!=="d").filter(c=>g!=="digital"||m!=="sample"||c[0]!=="bits").filter(c=>g!=="signal"||m!=="comparator"||c[0]!=="gain").filter(c=>m!=="oscillator"||["r","c"].includes(c[0])).filter(c=>g!=="signal"||c[0]!=="freq").filter(c=>m!=="commutation"||c[0]!=="c")}
function converter(m,x){
 const {vin:Vi,d:D,r:R}=x,L=x.l*1e-6,f=x.f*1e3,T=1/f,K=2*L*f/R,kind=m==="forward"?"buck":m==="flyback"?"bb":m;
 let M0=kind==="buck"?D:kind==="boost"?1/(1-D):D/(1-D),dcm=kind==="buck"?K<1-D:kind==="boost"?K<D*(1-D)**2:K<(1-D)**2;
 if(m==="cuk")dcm=false;
 let gain=dcm?(kind==="buck"?2*D/(D+Math.sqrt(D*D+4*K)):kind==="boost"?(1+Math.sqrt(1+4*D*D/K))/2:D/Math.sqrt(K)):M0;
 const Vo=gain*Vi,Io=Vo/R,up=kind==="buck"?Vi-Vo:Vi,down=kind==="boost"?Vo-Vi:Vo,di=up*D*T/L,delta=dcm?Math.min(1-D,up*D/down):1-D,avg=kind==="buck"?Io:Vo*Io/Vi*(kind==="boost"?1:1/D);
 // For buck-boost/flyback, magnetising/inductor average equals Io/(1-D) in CCM.
 const iavg=m==="cuk"?Vo*Io/Vi:kind==="bb"?Io/(1-D):avg;
 const lo=dcm?0:iavg-di/2,hi=lo+di,on=t=>pmod(t)<D,conduct=t=>pmod(t)<D+delta;
 const i=t=>{let p=pmod(t);return p<D?Math.max(0,lo+di*p/D):p<D+delta?Math.max(0,hi-di*(p-D)/delta):0};
 const vl=t=>on(t)?up:conduct(t)?-down:0,ic=t=>kind==="buck"?i(t)-Io:m==="cuk"?Io-di/2+di*(on(t)?pmod(t)/D:1-(pmod(t)-D)/(1-D))-Io:on(t)||!conduct(t)?-Io:i(t)-Io;
 const valid=m!=="cuk"||iavg>di/2&&Io>di/2;
 return {Vi,Vo,Io,D,T,L,f,lo,hi,iavg:dcm?hi*(D+delta)/2:iavg,dcm,valid,delta,on,conduct,i,vl,ic,up,down,E:t=>.5*L*i(t)**2,pos:up*D*T*1e6,neg:-down*delta*T*1e6,pol:m==="bb"||m==="cuk"?-1:1};
}
const text=(x,y,s,size=16,col=C,anchor="middle")=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+col+'">'+esc(s)+'</text>';
const wire=(d,col=C,w=2.5)=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+C+'"/>';
const box=(x,y,w,h,s)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="#eaf3fa" stroke="'+C+'" stroke-width="2"/>'+text(x+w/2,y+h/2+5,s,15);
const src=(x,y,label="V in")=>'<circle cx="'+x+'" cy="'+y+'" r="24" fill="white" stroke="'+C+'" stroke-width="2.5"/>'+text(x,y-4,"+",18)+text(x,y+14,"−",18)+text(x-32,y,label,14,C,"end");
const ac=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="23" fill="white" stroke="'+C+'" stroke-width="2.5"/>'+wire("M"+(x-16)+" "+y+" q8 -14 16 0 t16 0")+text(x,y+40,"AC",14);
const coil=(x,y,n=4)=>wire("M"+x+" "+y+" "+Array(n).fill("q12 -23 24 0").join(" "));
const cap=(x,y1,y2)=>wire("M"+x+" "+y1+" V"+((y1+y2)/2-7)+" M"+(x-18)+" "+((y1+y2)/2-7)+" h36 M"+(x-18)+" "+((y1+y2)/2+7)+" h36 M"+x+" "+((y1+y2)/2+7)+" V"+y2)+text(x+26,(y1+y2)/2+4,"C",16);
const resistor=(x,y1,y2)=>wire("M"+x+" "+y1+" V"+((y1+y2)/2-26)+" M"+x+" "+((y1+y2)/2+26)+" V"+y2)+'<rect x="'+(x-10)+'" y="'+((y1+y2)/2-26)+'" width="20" height="52" fill="white" stroke="'+C+'" stroke-width="2.5"/>'+text(x+24,(y1+y2)/2+5,"R",15);
const diode=(x,y,rot,active,label="D")=>'<g transform="translate('+x+' '+y+') rotate('+rot+')" stroke="'+(active?A:C)+'" stroke-width="2.5" fill="white"><path d="M-18 0 H-12 M12 0 H18 M-12 -11 L10 0 L-12 11 Z M10 -12 V12"/></g>'+text(x,y-20,label,14,active?A:C);
const sw=(x,y,rot,on,label="S")=>'<g transform="translate('+x+' '+y+') rotate('+rot+')"><circle cx="-30" cy="0" r="3.5" fill="white" stroke="'+C+'" stroke-width="2"/><circle cx="30" cy="0" r="3.5" fill="white" stroke="'+C+'" stroke-width="2"/>'+wire("M-30 0 L"+(on?30:21)+" "+(on?0:-19),on?A:C,3)+'</g>'+text(x+(rot?30:0),y+(rot?5:-18),label,14);
const flow=(d,col,phase)=>wire(d,col,5)+'<path d="'+d+'" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="4 15" stroke-dashoffset="'+(-phase*120)+'" stroke-linecap="round"/>';
const junction=(x,y)=>dot(x,y);const hcap=(x,y)=>wire("M"+(x-28)+" "+y+" h21 m0 -17 v34 M"+(x+7)+" "+(y-17)+" v34 m0 -17 h21")+text(x,y-23,"C₁",14);
function circuit(m,c,t){
 const on=c.on(t),conduct=c.conduct(t),off=!on&&conduct,srcx=54,top=66,bot=249,sy=157;let s=src(srcx,sy)+wire("M54 133 V66 M54 181 V249"),p="",q="",outX=566;
 if(m==="boost"){
 s+=wire("M54 66 H126 M222 66 H292 H358 M394 66 H566 M292 66 V127 M292 187 V249 M54 249 H566")+coil(126,66)+diode(376,66,0,off)+sw(292,157,90,on)+junction(292,66)+junction(292,249)+text(174,29,"L",17);
 if(on)p="M54 133 V66 H292 V249 H54 V181";if(off)p="M54 133 V66 H566 V249 H54 V181";
 }else if(m==="buck"||m==="forward"){
 const iso=m==="forward";
 if(!iso){s+=wire("M54 66 H100 M160 66 H240 H306 M402 66 H566 M240 66 V139 M240 175 V249 M54 249 H566")+sw(130,66,0,on)+diode(240,157,-90,off)+coil(306,66)+junction(240,66)+junction(240,249)+text(354,29,"L",17);p=on?"M54 133 V66 H566 V249 H54 V181":off?"M240 249 V66 H566 V249 H240":""}
 else {s+=wire("M54 66 H126 V103 M126 199 V199 M126 259 V270 H54 V249 M186 103 V66 H218 M254 66 H285 H326 M422 66 H566 M186 199 V249 H566 M285 66 V139 M285 175 V249")+sw(126,229,90,on)+coil(326,66)+diode(236,66,0,on,"D₁")+diode(285,157,-90,off,"D₂")+junction(285,66)+junction(285,249)+text(374,29,"Output L",15)+wire("M126 103 q23 12 0 24 q23 12 0 24 q23 12 0 24 q23 12 0 24 M186 103 q-23 12 0 24 q-23 12 0 24 q-23 12 0 24 q-23 12 0 24 M152 100 V202 M160 100 V202")+text(156,85,"T",16)+dot(126,103)+dot(186,103);p=on?"M54 133 V66 H126 V270 H54 V181":"";q=on?"M186 103 V66 H566 V249 H186 V199":off?"M285 249 V66 H566 V249 H285":""}
 }else if(m==="cuk"){
 s+=wire("M54 66 H82 M178 66 H216 M272 66 H320 H370 M466 66 H566 M216 66 V127 M216 187 V249 M320 66 V139 M320 175 V249 M54 249 H566")+coil(82,66)+hcap(244,66)+coil(370,66)+sw(216,157,90,on)+diode(320,157,90,off)+junction(216,66)+junction(320,66)+junction(216,249)+junction(320,249)+text(130,28,"L₁",17)+text(418,28,"L₂",17);
 p=on?"M54 133 V66 H216 V249 H54 V181":"M54 133 V66 H320 V249 H54 V181";q=on?"M216 249 H566 V66 H320 H216 V249":"M320 249 H566 V66 H320 V249";
 }else if(m==="flyback"){
 s+=wire("M54 66 H190 V103 M190 199 V199 M190 259 V270 H54 V249 M270 103 V66 H350 M386 66 H566 M270 199 V249 H566")+sw(190,229,90,on)+wire("M190 103 q23 12 0 24 q23 12 0 24 q23 12 0 24 q23 12 0 24 M270 103 q-23 12 0 24 q-23 12 0 24 q-23 12 0 24 q-23 12 0 24 M225 100 V202 M233 100 V202")+dot(190,103)+dot(270,199)+diode(368,66,0,off)+text(230,83,"T",18)+text(230,218,"Magnetising L",12);p=on?"M54 133 V66 H190 V270 H54 V181":"";q=off?"M270 103 V66 H566 V249 H270 V199":"";
 }else{
 s+=wire("M54 66 H102 M162 66 H282 H358 M394 66 H566 M282 66 V110 M282 206 V249 M54 249 H566")+sw(132,66,0,on)+diode(376,66,180,off)+wire("M282 110 q23 12 0 24 q23 12 0 24 q23 12 0 24 q23 12 0 24")+junction(282,66)+junction(282,249)+text(254,160,"L",17);p=on?"M54 133 V66 H282 V249 H54 V181":off?"M282 66 V249 H566 V66 H282":"";
 }
 s+=cap(474,66,249)+resistor(566,66,249)+junction(474,66)+junction(474,249)+text(571,30,"V out",16)+text(570,53,(c.pol<0?"−":"+")+num(c.Vo,1)+" V",13)+text(570,274,c.pol<0?"+":"−",16);
 if(p)s+=flow(p,A,t);if(q)s+=flow(q,A,t);
 // Capacitor branch and the load are identified separately from the conducting switch path.
 if(c.ic(t)<-0.001)s+=flow(c.pol<0?"M474 66 V249 H566 V66 H474":"M474 249 V66 H566 V249 H474",B,t);else if(c.ic(t)>0.001)s+=flow(c.pol<0?"M474 249 V66":"M474 66 V249",B,t);
 return s+text(310,301,on?"SWITCH ON":off?"SWITCH OFF: diode conducts":"IDLE: inductor current is zero",17,on?A:off?G:M);
}
const signal=(t)=>Math.sin(2*Math.PI*t);
function waveModel(m,x){
 let w=[],metrics=[],note="",state=t=>"",draw=t=>"",app="",energy=null;
 const row=(name,fn,min,max,unit,col=B)=>({name,fn,min,max,unit,col});
 const sg=(t)=>signal(t),r=x.r||1;
 if(["half","bridge","filter","scr","commutation"].includes(m)){
  const v=x.v,angle=(x.angle||0)/360,over=(x.angle??30)/360,raw=t=>v*sg(t),drop=m==="half"||m==="scr"?.7:1.4;
  const rect=t=>{const p=pmod(t);return m==="scr"?(p>=angle&&p<.5?Math.max(0,raw(t)-drop):0):Math.max(0,(m==="half"?raw(t):Math.abs(raw(t)))-drop)};
  let capvals=null;if(m==="filter"){let z=0;capvals=[];const n=480,dt=1/(50*n),rc=r*x.c*1e-6;for(let k=0;k<n*12;k++){let y=rect(k/n);z=Math.max(y,z*Math.exp(-dt/rc));if(k>=n*11)capvals.push(z)}}
  const vo=t=>m==="filter"?capvals[Math.floor(pmod(t)*480)]||0:rect(t);
  if(m==="commutation"){
   const load=v/r,transfer=t=>{const p=pmod(t),u=p<.5?p:p-.5,k=clamp(u/Math.max(over,.000001),0,1);return (p<.5?k:1-k)*load};
   w=[row("AC source",raw,-v,v,"V"),row("Pair A current",transfer,0,load*1.15,"A",A),row("Pair B current",t=>load-transfer(t),0,load*1.15,"A",B)];
   state=t=>{let a=transfer(t);return a>1e-8&&a<load-1e-8?"COMMUTATION: both pairs temporarily carry current":a>=load-1e-8?"PAIR A carries the load":"PAIR B carries the load"};metrics=[["Total load current",()=>num(load,3)+" A"],["Outgoing + incoming",()=>num(load,3)+" A"],["Overlap angle",()=>num(x.angle,0)+"°"]];
   note="Current commutation is the transfer of current from one conducting device or path to another. In a line-commutated bridge, the AC supply naturally causes the next pair to take over. Source inductance prevents an instantaneous transfer. This linear overlap is illustrative, not a calculation of actual overlap; load current is assumed constant. In a switched converter, gate control and inductance can force current into a diode or another switch.";
   app="Industrial rectifiers, SCR drives and converter bridges.";draw=t=>bridgeSvg(t,transfer(t)>0,transfer(t)<load,false)+text(310,19,"Constant load current assumed",13,G);return {w,metrics,note,state,draw,app};
  }
  w=[row("AC input",raw,-v,v,"V"),row("Output voltage",vo,0,v,"V",G),row("Load current",t=>vo(t)/r,0,v/r,"A",A)];
  const peak=Math.max(...Array.from({length:240},(_,i)=>vo(i/240))),min=Math.min(...Array.from({length:240},(_,i)=>vo(i/240)));
  state=t=>m==="filter"?(rect(t)>=vo(t)-.03?"DIODE PAIR ON: reservoir charges":"DIODES OFF: capacitor supplies load"):vo(t)>0?(sg(t)>=0?"POSITIVE HALF: conducting":"NEGATIVE HALF: conducting through opposite pair"):"No conduction";
  metrics=[["Output now",t=>num(vo(t))+" V"],["Load current",t=>num(vo(t)/r,3)+" A"],["Peak-to-peak ripple",()=>num(peak-min)+" V"]];
  note=m==="filter"?"When the rectified source exceeds the capacitor voltage it replenishes charge. Between peaks, the reservoir supplies the load. Idealised zero source resistance and fixed diode drops; real charging current is limited by impedance.":m==="scr"?"The gate pulse begins conduction at the selected firing angle during the positive half-cycle. With a resistive load the SCR turns off when current falls to zero.":m==="half"?"One diode allows current only on the positive half-cycle. The negative half-cycle is blocked.":"Two opposing diode pairs alternate. Load current remains in one direction, although the AC source reverses.";
  app="DC power supplies and industrial rectifier front ends.";draw=t=>m==="half"||m==="scr"?seriesSvg(vo(t)>0,m==="scr"?"SCR":"D","Load",t):bridgeSvg(t,sg(t)>=0&&(m!=="filter"||rect(t)>=vo(t)-.03),sg(t)<0&&(m!=="filter"||rect(t)>=vo(t)-.03),m==="filter");return {w,metrics,note,state,draw,app};
 }
 if(group(m)==="inv"){
  const pwm=m==="pwm",gate=t=>pwm?(x.d*sg(t)>=2*Math.abs(pmod(t*12)-.5)*2-1?1:-1):sg(t)>=0?1:-1,vo=t=>x.vin*gate(t);
  w=[row("Reference",t=>pwm?x.d*sg(t):sg(t),-1,1,"p.u."),row("Bridge output",vo,-x.vin,x.vin,"V",A),row("Resistive load current",t=>vo(t)/r,-x.vin/r,x.vin/r,"A",G)];metrics=[["Output level",t=>num(vo(t),1)+" V"],["Load current",t=>num(vo(t)/r)+" A"],["Output frequency",()=>x.f+" Hz"]];
  state=t=>gate(t)>0?"S1 + S4 ON: positive load voltage":"S2 + S3 ON: negative load voltage";draw=t=>hbridgeSvg(gate(t)>0,t);
  note="Diagonal switch pairs alternate without connecting both devices in one leg simultaneously. The model assumes ideal switches and a resistive load; dead time, inductive freewheeling and real switching losses are not modelled here.";app="Variable-speed AC drives, UPS and grid-connected inverter stages.";return {w,metrics,note,state,draw,app};
 }
 if(group(m)==="switch"){
  const on=t=>pmod(t)<x.d,T=m==="flywheel"?1/x.f:1,Vi=x.vin,L=(x.l||40)*1e-3,imax=Vi/r,ta=L/r;
  let a=Math.exp(-x.d*T/ta),b=Math.exp(-(1-x.d)*T/ta),i0=imax*(1-a)*b/(1-a*b),i1=imax+(i0-imax)*a;
  const i=t=>m==="flywheel"?(on(t)?imax+(i0-imax)*Math.exp(-pmod(t)*T/ta):i1*Math.exp(-(pmod(t)-x.d)*T/ta)):on(t)?Math.max(0,(Vi-(m==="bjt"?.2:0))/r):0;
  const vl=t=>m==="flywheel"?(on(t)?Vi-r*i(t):-r*i(t)):0;
  w=[row("Gate / base command",t=>on(t)?1:0,0,1.2,"p.u."),row("Load current",i,0,imax*1.2,"A",A),row(m==="flywheel"?"Inductor voltage":"Switch voltage",m==="flywheel"?vl:t=>on(t)?(m==="bjt"?.2:0):Vi,-Vi,Vi,"V",G)];
  state=t=>on(t)?"ON: source supplies the load":m==="flywheel"?"OFF: current commutates into freewheel diode":"OFF: load current is zero";metrics=[["Load current",t=>num(i(t),3)+" A"],["Switch command",t=>on(t)?"ON":"OFF"],["Stored energy",t=>m==="flywheel"?num(.5*L*i(t)**2*1000,3)+" mJ":"Resistive load"]];
  note=m==="flywheel"?"An inductor resists sudden changes in current. When the switch opens, the existing current transfers to the freewheel diode and decays through the winding resistance. The model assumes an ideal diode. This transfer is current commutation.":"A transistor acts as a controlled switch; its input command controls the load current. The model assumes sufficient base or gate drive and does not predict switching losses or transistor ratings.";
  draw=t=>switchSvg(on(t),m,t);app=m==="flywheel"?"DC motor winding, relay and solenoid driver.":"Low-voltage actuator and LED drivers.";return {w,metrics,note,state,draw,app};
 }
 if(["diode","led","zener","clipper","clamper"].includes(m)){
  const v=x.v,vd=m==="led"?2:.7,vin=t=>m==="zener"?v:v*sg(t),zz=5.1,voltage=t=>m==="clipper"?Math.min(vin(t),.7):m==="clamper"?vin(t)+Math.max(0,v-.7):m==="zener"?Math.min(zz,v*x.load/(r+x.load)):Math.max(0,vin(t)-vd);
  const i=t=>m==="zener"?Math.max(0,(v-voltage(t))/r-voltage(t)/x.load):m==="clipper"?Math.max(0,(vin(t)-.7)/r):m==="clamper"?0:Math.max(0,(vin(t)-vd)/r);
  const lim=m==="clamper"?2*v:v;
  w=[row("Input voltage",vin,-v,v,"V"),row(m==="diode"||m==="led"?"Resistor voltage":"Output voltage",voltage,-v,lim,"V",G),row("Diode current",i,0,Math.max(.001,v/r*1.1),"A",A)];if(m==="clamper")w.pop();
  metrics=[["Input",t=>num(vin(t))+" V"],["Output",t=>num(voltage(t))+" V"],["Diode current",t=>m==="clamper"?"Peak recharge only":num(i(t)*1000,2)+" mA"]];
  state=t=>m==="zener"?(i(t)>0?"Zener in reverse breakdown: regulating":"Zener off: insufficient current"):m==="clamper"?"Ideal steady-state clamp: DC level shifted":i(t)>.00001?"Diode conducting":"Diode not conducting";
  note=m==="zener"?"A 5.1 V zener shunts excess current. If the source or series current is insufficient, the unloaded nominal voltage is not maintained.":m==="clamper"?"The series capacitor stores a DC offset after the diode clamps the negative peak. This illustrates ideal steady-state voltage shift; start-up recharge current and leakage are not predicted.":m==="clipper"?"When the input exceeds the forward drop, the shunt diode limits the positive output.":"The simplified constant forward-drop model demonstrates conduction only when the forward voltage is sufficient.";
  app=m==="led"?"Status indicators.":m==="zener"?"Reference and low-current regulation.":"Signal conditioning and protection.";draw=t=>m==="zener"||m==="clipper"||m==="clamper"?shuntSvg(m,m==="clamper"?pmod(t)>.73&&pmod(t)<.77:i(t)>0,t):seriesSvg(i(t)>0,m==="led"?"LED":"D","Resistor",t);return {w,metrics,note,state,draw,app};
 }
 if(group(m)==="rc"){
  let a=x.v??3,om=2*Math.PI*(x.freq??100),rc=x.r*1000*x.c*1e-9,wt=om*rc,H=1/Math.sqrt(1+wt*wt),shift=Math.atan(wt),fc=1/(2*Math.PI*rc),input=t=>a*sg(t),out=t=>m==="highpass"?a*wt*H*Math.sin(2*Math.PI*t+Math.PI/2-shift):m==="integrator"?a/(Math.max(wt,.001))*Math.cos(2*Math.PI*t):a*H*Math.sin(2*Math.PI*t-shift);
  if(m==="oscillator"){const lo=1/3,hi=2/3,k=Math.log(2),osc=t=>{let p=pmod(t);return 5*(p<.5?1-(1-lo)*Math.exp(-2*k*p):hi*Math.exp(-2*k*(p-.5)))};w=[row("Output level",t=>pmod(t)<.5?5:0,0,5.5,"V",A),row("Capacitor voltage",osc,0,5,"V",B)];metrics=[["Capacitor voltage",t=>num(osc(t))+" V"],["RC time constant",()=>num(rc*1000,3)+" ms"],["Ideal oscillator frequency",()=>num(1/(2*rc*k),1)+" Hz"]];state=t=>pmod(t)<.5?"CAPACITOR CHARGES":"CAPACITOR DISCHARGES";note="Ideal symmetrical relaxation oscillator: charge towards 5 V and discharge towards 0 V between thresholds of ⅓ and ⅔ of the supply. This is a simplified hysteretic RC oscillator, not the unequal-resistor 555 astable formula.";draw=t=>blockSvg("Threshold detector","R / C memory","Output",pmod(t)<.5,t);app="Clock and pulse generation.";return {w,metrics,note,state,draw,app}}
  let max=Math.max(a,Math.abs(out(0)),Math.abs(out(.25)),.01)*1.15;w=[row("Input",input,-a,a,"V"),row("Output",out,-max,max,"V",G)];
  if(m!=="integrator")w.push(row("Capacitor voltage",m==="highpass"?t=>input(t)-out(t):out,-a,a,"V",A));
  metrics=[["Output now",t=>num(out(t))+" V"],["RC cutoff",()=>num(fc,1)+" Hz"],["Magnitude ratio",()=>num(m==="integrator"?1/wt:m==="highpass"?wt*H:H,3)]];
  state=t=>m==="integrator"?"Output slope follows −Vin/(RC)":Math.abs(out(t))<Math.abs(input(t))?"Observe phase and attenuation":"Observe phase and attenuation";note=m==="integrator"?"For an ideal inverting integrator, dVo/dt = −Vin/(RC). The plotted zero-mean steady-state solution assumes unlimited amplifier output swing; real op-amps saturate.":"The capacitor responds differently as the frequency changes. The complex RC transfer function determines both attenuation and phase; the plot shows the steady-state sinusoidal response.";
  draw=t=>m==="integrator"?blockSvg("Vin","Inverting integrator","Vo",input(t)>0,t):rcSvg(m,t,input(t),out(t));app="Sensor conditioning, noise reduction and waveform shaping.";return {w,metrics,note,state,draw,app};
 }
 if(group(m)==="digital"){
  const n=x.n,bits=x.bits||4,levels=2**bits-1,vin=t=>clamp(x.offset+x.v*sg(t),0,5),hold=t=>vin(Math.floor(pmod(t)*n)/n),code=t=>Math.round(hold(t)*levels/5),dac=t=>code(t)*5/levels;
  w=[row("Analogue signal",vin,0,5,"V"),row("Sample and hold",hold,0,5,"V",A)];if(m!=="sample")w.push(row("Reconstructed DAC",dac,0,5,"V",G));
  metrics=[["Sampled input",t=>num(hold(t))+" V"],[m==="sample"?"Hold period":"Digital code",t=>m==="sample"?"1/"+n+" cycle":code(t).toString(2).padStart(bits,"0")+" ("+code(t)+")"],[m==="sample"?"Samples / cycle":"DAC output",t=>m==="sample"?String(n):num(dac(t))+" V"]];
  state=t=>m==="sample"?"HOLD: stored sample until next clock":"SAMPLE → QUANTISE → "+(m==="dac"?"RECONSTRUCT":"ENCODE");note="A 0–5 V ideal unipolar quantiser with uniformly spaced codes and nearest-level rounding. A sample-and-hold freezes the input until the next sampling instant. The displayed DAC staircase uses the same quantised codes. Real ADC references, acquisition time, noise and encoding conventions may differ.";app="Sensors, embedded controllers and analogue reconstruction.";draw=t=>blockSvg("Sensor / source",m==="sample"?"Sample & hold":"ADC / binary",m==="sample"?"Held voltage":"DAC / output",true,t);return {w,metrics,note,state,draw,app};
 }
 const vin=t=>x.v*sg(t),out=t=>m==="comparator"?(vin(t)>x.offset?5:-5):m==="pushpull"?clamp(Math.sign(vin(t))*Math.max(0,Math.abs(vin(t))-.7)*x.gain,-5,5):clamp(x.offset-x.gain*vin(t),-5,5);
 w=[row("Input",vin,-x.v,x.v,"V"),row("Output",out,-5.5,5.5,"V",G)];
 metrics=[["Input now",t=>num(vin(t))+" V"],["Output now",t=>num(out(t))+" V"],["Operating state",t=>Math.abs(out(t))>=4.999?"Limited":m==="pushpull"&&Math.abs(vin(t))<=.7?"Crossover":"Active"]];
 state=t=>m==="comparator"?(out(t)>0?"INPUT ABOVE REFERENCE":"INPUT BELOW REFERENCE"):m==="pushpull"?(Math.abs(vin(t))<=.7?"CROSSOVER: neither transistor conducts":vin(t)>0?"UPPER device conducts":"LOWER device conducts"):Math.abs(out(t))>=4.999?"OUTPUT LIMIT: clipping":"INVERTING RESPONSE";
 note=m==="comparator"?"The comparator changes state when the input crosses its reference; output levels are idealised.":m==="pushpull"?"Class B push-pull uses complementary devices. A simplified 0.7 V input dead zone demonstrates crossover distortion; practical class AB bias reduces this.":"This is a bounded small-signal transfer model: the common-emitter/source stage inverts the signal and clips when it reaches the assumed ±5 V limits. The bias control shifts the operating point; it is not a transistor-level bias design calculation.";
 app="Signal conditioning, threshold detection and amplifier troubleshooting.";draw=t=>blockSvg("Input",m==="pushpull"?"Complementary stage":m==="comparator"?"Comparator":"Inverting amplifier","Output",out(t)>=0,t);return {w,metrics,note,state,draw,app};
}
function seriesSvg(on,label,load,t){return ac(70,146)+wire("M70 123 V65 H232 M268 65 H540 V80 M540 220 V246 H70 V169")+diode(250,65,0,on,label)+resistor(540,80,220)+text(540,45,load,15)+(on?flow("M70 123 V65 H540 V246 H70 V169",A,t):"")+text(312,286,on?"Closed path":"Blocked path",17,on?A:C)}
function shuntSvg(m,on,t){let s=ac(70,146)+wire("M70 123 V65 H150 M210 65 H540 M70 169 V246 H540 M350 65 V128 M350 164 V246")+junction(350,65)+junction(350,246)+text(540,45,"V out");s+=m==="clamper"?hcap(180,65):'<rect x="150" y="55" width="60" height="20" fill="white" stroke="'+C+'" stroke-width="2"/>'+text(180,43,"R");s+=diode(350,146,m==="zener"||m==="clamper"?-90:90,on,m==="zener"?"Zener":"D");if(m==="zener")s+=resistor(540,65,246);if(m==="zener")s=s.replace(/<circle cx="70" cy="146".*?<text x="70" y="186"[^>]*>AC<\/text>/,src(70,146,"DC"));if(on)s+=flow("M70 123 V65 H350 V246 H70 V169",A,t);return s}
function bridgeSvg(t,a,b,filter){let s=wire("M90 156 L290 58 L490 156 L290 254 Z M290 58 H575 V254 H290")+junction(290,58)+junction(290,254)+junction(90,156)+junction(490,156)+text(60,161,"A",18)+text(520,161,"B",18)+text(290,34,"+ DC",16)+text(290,280,"− DC",16)+diode(190,107,-26,a,"D₁")+diode(390,107,206,b,"D₂")+diode(190,205,206,b,"D₃")+diode(390,205,-26,a,"D₄")+resistor(575,58,254)+text(330,304,"AC source connected between A and B",14);
 if(filter)s+=cap(530,58,254)+junction(530,58)+junction(530,254);
 if(a)s+=flow("M90 156 L290 58 H575 V254 H290 L490 156",A,t);if(b)s+=flow("M490 156 L290 58 H575 V254 H290 L90 156",B,t);if(filter&&!a&&!b)s+=flow("M530 254 V58 H575 V254 H530",B,t);return s}
function hbridgeSvg(positive,t){const s=src(52,155,"DC")+wire("M52 131 V36 H530 M52 179 V270 H530 M185 36 V74 M185 134 V172 M185 172 V196 M185 256 V270 M530 36 V74 M530 134 V172 M530 172 V196 M530 256 V270 M185 172 H310 M410 172 H530")+sw(185,104,90,positive,"S1")+sw(530,104,90,!positive,"S2")+sw(185,226,90,!positive,"S3")+sw(530,226,90,positive,"S4")+'<rect x="310" y="158" width="100" height="28" fill="white" stroke="'+C+'" stroke-width="2"/>'+text(360,150,"Load")+junction(185,172)+junction(530,172);return s+flow(positive?"M52 131 V36 H185 V172 H530 V270 H52 V179":"M52 131 V36 H530 V172 H185 V270 H52 V179",A,t)}
function switchSvg(on,m,t){let s=src(74,150,"DC")+wire("M74 126 V54 H440 V96 M440 192 V202 M440 262 V270 H74 V174")+sw(440,232,90,on,m==="bjt"?"Q":m==="mosfet"?"MOSFET":"S");if(m==="flywheel"){s+=wire("M440 96 q24 12 0 24 q24 12 0 24 q24 12 0 24 q24 12 0 24 M440 54 H530 V105 M530 141 V192 H440")+diode(530,123,-90,!on,"D")+junction(440,54)+junction(440,192)+text(412,143,"L + R");}else s+=resistor(440,96,192);return s+(on?flow("M74 126 V54 H440 V270 H74 V174",A,t):m==="flywheel"?flow("M440 54 V192 H530 V54 H440",B,t):"")+text(300,303,on?"Input supplies load":m==="flywheel"?"Inductor current transfers to diode":"Switch open",16)}
function blockSvg(a,b,c,on,t){return box(20,105,170,72,a)+box(235,105,190,72,b)+box(470,105,150,72,c)+wire("M190 141 H235 M425 141 H470")+flow("M190 141 H235",A,t)+flow("M425 141 H470",on?G:B,t)+text(320,210,"Signal-flow model",14)}
function rcSvg(m,t,v,o){let s=ac(65,148)+wire("M65 125 V64 H156 M224 64 H500 V80 M500 220 V250 H65 V171")+junction(500,64);if(m==="highpass"){s+=hcap(190,64)+resistor(500,64,250)}else{s+='<rect x="156" y="54" width="68" height="20" fill="white" stroke="'+C+'" stroke-width="2"/>'+text(190,43,"R")+cap(500,64,250)}return s+text(520,45,"V out")+flow(v>=o?"M65 125 V64 H500 V250 H65 V171":"M65 171 V250 H500 V64 H65 V125",A,t)}
function graph(rows,t,regions=[]){
 const W=640,x0=109,x1=622,ht=78,H=rows.length*ht+29,X=p=>x0+(x1-x0)*p;let s='<rect width="'+W+'" height="'+H+'" rx="9" fill="#fff"/>';
 rows.forEach((r,k)=>{let yy=15+k*ht,base=yy+56,Y=v=>yy+54-(clamp(v,r.min,r.max)-r.min)/(r.max-r.min||1)*48;
 s+=text(8,yy+17,r.name,13,C,"start")+text(8,yy+37,num(r.fn(t),2)+" "+r.unit,12,r.col,"start");
 for(const rr of regions)s+='<rect x="'+X(rr.a)+'" y="'+yy+'" width="'+(X(rr.b)-X(rr.a))+'" height="58" fill="'+rr.col+'" opacity=".1"/>';
 s+=wire("M"+x0+" "+base+" H"+x1,M,1)+wire("M"+x0+" "+yy+" V"+base,M,1);
 if(r.min<0&&r.max>0)s+=wire("M"+x0+" "+Y(0)+" H"+x1,"#c3d2df",1);
 if(r.name==="vL"&&regions.length){for(const rr of regions){let val=r.fn((rr.a+rr.b)/2);if(Math.abs(val)>1e-9)s+='<rect x="'+X(rr.a)+'" y="'+Math.min(Y(0),Y(val))+'" width="'+(X(rr.b)-X(rr.a))+'" height="'+Math.abs(Y(val)-Y(0))+'" fill="'+rr.col+'" opacity=".24"/>';}}
 let d="";for(let j=0;j<=220;j++){let p=j/220,v=r.fn(Math.min(p,.999999));d+=(j?" L":"M")+X(p).toFixed(2)+" "+Y(v).toFixed(2)}
 s+=wire(d,r.col,2.2)+wire("M"+X(t)+" "+yy+" V"+base,"#356e94",1.4)+'<circle cx="'+X(t)+'" cy="'+Y(r.fn(t))+'" r="4" fill="'+r.col+'" stroke="#fff" stroke-width="1.2"/>';
 });s+=text(x0,H-5,"0",12)+text(x1,H-5,"1 cycle",12)+text((x0+x1)/2,H-5,"Time →",12);return {s,H}
}
function model(m,x){
 if(!cvt.has(m))return waveModel(m,x);
 const c=converter(m,x),vmax=Math.max(c.up,c.down,1),imax=Math.max(c.hi,c.Io,0.01)*1.2;
 const w=[{name:"Gate",fn:t=>c.on(t)?1:0,min:0,max:1.25,unit:"",col:G},{name:"iL",fn:c.i,min:0,max:imax,unit:"A",col:A},{name:"vL",fn:c.vl,min:-vmax*1.1,max:vmax*1.1,unit:"V",col:V},{name:"iC",fn:c.ic,min:-Math.max(c.Io,c.hi),max:Math.max(c.Io,c.hi),unit:"A",col:B}];
 const state=t=>!c.valid?"CCM assumption invalid: increase L or reduce load resistance":c.on(t)?"ON: inductor stores magnetic energy":c.conduct(t)?"OFF: inductor releases magnetic energy":"IDLE: current is zero";
 const metrics=[["Output voltage",()=>c.valid?num(c.pol*c.Vo)+" V":"Outside CCM"],["Inductor current",t=>c.valid?num(c.i(t),3)+" A":"Not modelled"],["Inductor voltage",t=>c.valid?num(c.vl(t))+" V":"Not modelled"],["Capacitor current",t=>c.valid?num(c.ic(t),3)+" A":"Not modelled"],["Positive volt-seconds",()=>c.valid?num(c.pos)+" V·µs":"—"],["Negative volt-seconds",()=>c.valid?num(c.neg)+" V·µs":"—"],["Net volt-seconds",()=>c.valid?num(c.pos+c.neg,5)+" V·µs":"—"],["Conduction mode",()=>c.valid?(c.dcm?"DCM":"CCM"):"CCM only"]];
 const tip=m==="buck"?"The source supplies the load while the switch is closed. When it opens, the freewheel diode carries current; the inductor supplies the load.":m==="boost"?"During ON, the diode blocks, the input charges the inductor and the output capacitor supplies the load. During OFF, input voltage and the inductor's released energy supply the output through the diode.":m==="bb"?"During ON, the inductor stores energy and the output capacitor alone supplies the load. During OFF, the inductor delivers energy through the diode, producing a negative output.":m==="cuk"?"The input and output inductors smooth current; the transfer capacitor carries energy between the stages. Both inductors are assumed identical and operating in CCM; the output is inverted.":m==="flyback"?"During ON the magnetising inductance stores energy and the secondary diode blocks. During OFF, secondary current delivers stored energy to the load. Ideal 1:1 turns ratio.":"The primary delivers energy to the output during ON. During OFF, the output inductor freewheels. The transformer reset/clamp circuit is omitted from the conceptual drawing; a real forward converter requires proper core reset.";
 return {w:c.valid?w:[],state,metrics,note:tip+" The ideal periodic steady-state model uses a large output capacitor, negligible losses and a resistive load. Positive and negative inductor volt-seconds balance because the current returns to its starting value. Blue indicates the output capacitor/load path; orange indicates the conducting input/inductor path.",app:m==="boost"?"Solar PV boost MPPT stage and DC bus conditioning.":m==="buck"?"DC bus step-down for embedded and drive electronics.":m==="bb"||m==="cuk"?"Polarity-inverting regulated supply.":"Isolated auxiliary and switched-mode power supplies.",draw:t=>c.valid?circuit(m,c,t):text(320,145,"Increase inductance to enter CCM",20,red),regions:[{a:0,b:c.D,col:A},{a:c.D,b:c.D+c.delta,col:G},...(c.dcm?[{a:c.D+c.delta,b:1,col:M}]:[])],c,energy:t=>c.valid?c.E(t)*1000:0};
}
function addPanel(section,modes){
 const root=document.createElement("div");root.className="rgm";root.setAttribute("data-rg-motion","");root.innerHTML='<h3 class="rgm-title">Interactive circuit and waveform laboratory</h3><p>Observe the current path and waveform at the same instant. Change a parameter, then examine the results.</p><label>Experiment <select class="rgm-mode">'+modes.map(m=>'<option value="'+m+'">'+esc(names[m])+'</option>').join("")+'</select></label><div class="rgm-ctrls"></div><div class="rgm-buttons"><button type="button" data-action="play" aria-pressed="false">Play animation</button><button type="button" data-action="on">ON / first half</button><button type="button" data-action="off">OFF / second half</button><button type="button" data-action="step">Step +5%</button><button type="button" data-action="reset">Reset</button><label>Speed <select class="rgm-speed"><option value="1">1×</option><option value="0.5">0.5×</option><option value="0.25">0.25×</option><option value="0.1">0.1×</option></select></label></div><label class="rgm-timeline">Time within one cycle <output class="rgm-time">0%</output><input type="range" class="rgm-phase" min="0" max="999" step="1" value="0"></label><p class="rgm-state" aria-live="off"></p><svg class="rgm-circuit" viewBox="0 0 640 320" role="img" aria-label="Circuit or signal-flow diagram with highlighted conducting paths"></svg><div class="rgm-legend"><b>Orange: active input / first path</b><i>Blue: alternate or capacitor path</i></div><div class="rgm-energy" hidden><div><span>Magnetic energy: <strong class="rgm-e-value"></strong></span><div class="rgm-meter"><i class="rgm-e-bar"></i></div></div><div><span class="rgm-cap-label"></span><div class="rgm-meter"><i class="rgm-cap-bar"></i></div></div></div><svg class="rgm-graph" role="img" aria-label="Aligned calculated waveforms and time cursor"></svg><div class="rgm-metrics"></div><p class="rgm-tip"></p><p class="rgm-application"></p><details><summary>Predict and check</summary><p class="rgm-question"></p><div class="rgm-buttons"><button type="button" data-answer="a"></button><button type="button" data-answer="b"></button></div><p class="rgm-check" aria-live="polite"></p></details><p class="rgm-note">Slow-motion educational simulation. Not a hardware wiring or live measurement procedure.</p>';
 // Insert close to the section heading, so learners have direct access to the visual experiment.
 const heading=section.querySelector("h2");if(heading)heading.after(root);else section.prepend(root);
 const $=s=>root.querySelector(s),sel=$(".rgm-mode"),ctrl=$(".rgm-ctrls"),play=$('[data-action="play"]'),phase=$(".rgm-phase");
 let mode=sel.value,x={},t=0,playing=false,last=0,frame=0,mo,question;
 const update=(reset=false)=>{if(reset){x={};t=0;ctrl.innerHTML=settings(mode).map(a=>'<label>'+esc(a[1])+' <output data-value="'+a[0]+'">'+a[5]+' '+esc(a[6])+'</output><input type="range" data-param="'+a[0]+'" min="'+a[2]+'" max="'+a[3]+'" step="'+a[4]+'" value="'+a[5]+'"></label>').join("");
 for(const a of settings(mode)){x[a[0]]=a[5];const e=ctrl.querySelector('[data-param="'+a[0]+'"]');e.step=a[4];e.value=a[5];ctrl.querySelector('[data-value="'+a[0]+'"]').textContent=a[5]+" "+a[6];}
 }
 mo=model(mode,x);$(".rgm-title").textContent=mode==="commutation"?"Current commutation: transfer between diode pairs":mo.c?"Switching, energy storage and volt-second balance":names[mode]+" · waveform laboratory";$(".rgm-tip").textContent=mo.note;$(".rgm-application").textContent="Application: "+mo.app;$(".rgm-energy").hidden=!mo.c;root.querySelector('[data-action="on"]').textContent=mo.c||group(mode)==="switch"?"Hold switch ON":"First half";root.querySelector('[data-action="off"]').textContent=mo.c||group(mode)==="switch"?"Hold switch OFF":"Second half";
 question=mo.c?["In periodic steady state, what must the net inductor volt-seconds be?","Zero","Always positive","The inductor current returns to its starting value."]:mode==="commutation"?["During overlap, what happens to the current?","Transfers between paths","Immediately vanishes","The sum of the incoming and outgoing current remains the assumed load current."]:["What does the vertical cursor represent?","The same instant in each trace","A different time in each trace","All waveforms and the diagram share the same simulated instant."];
 $(".rgm-question").textContent=question[0];$('[data-answer="a"]').textContent=question[1];$('[data-answer="b"]').textContent=question[2];$(".rgm-check").textContent="";render()};
 function render(){phase.value=Math.min(999,Math.round(t*1000));$(".rgm-time").textContent=num(t*100,1)+"%";$(".rgm-state").textContent=mo.state(t);$(".rgm-circuit").innerHTML=mo.draw(t);let g=graph(mo.w,t,mo.regions);$(".rgm-graph").setAttribute("viewBox","0 0 640 "+g.H);$(".rgm-graph").innerHTML=g.s;$(".rgm-graph").hidden=!mo.w.length;$(".rgm-metrics").innerHTML=mo.metrics.map(([k,v])=>'<div><small>'+esc(k)+'</small><strong>'+esc(v(t))+'</strong></div>').join("");if(mo.c){let c=mo.c,e=mo.energy(t),max=.5*c.L*c.hi**2*1000;$(".rgm-e-value").textContent=num(e,3)+" mJ";$(".rgm-e-bar").style.width=clamp(e/Math.max(max,.0000001)*100,0,100)+"%";$(".rgm-cap-label").textContent=c.valid?(Math.abs(c.ic(t))<1e-9?"Capacitor charge unchanged":c.ic(t)>0?"Capacitor charging":"Capacitor discharging"):"Outside model range";$(".rgm-cap-bar").style.width=clamp(Math.abs(c.ic(t))/Math.max(c.Io,c.hi,.001)*100,0,100)+"%";$(".rgm-cap-bar").style.background=c.ic(t)>=0?G:B}}
 function stop(){playing=false;cancelAnimationFrame(frame);play.textContent="Play animation";play.setAttribute("aria-pressed","false")}
 function tick(now){if(!playing)return;if(!root.getClientRects().length){stop();return}if(now-last>45){const dt=last?Math.min((now-last)/1000,.10):0;t=pmod(t+dt/5*Number($(".rgm-speed").value));last=now;render()}frame=requestAnimationFrame(tick)}
 play.onclick=()=>{if(playing){stop();return}playing=true;last=0;play.textContent="Pause animation";play.setAttribute("aria-pressed","true");frame=requestAnimationFrame(tick)};
 root.querySelector('[data-action="on"]').onclick=()=>{stop();t=mo.c?mo.c.D*.5:group(mode)==="switch"?x.d*.5:.16;render()};
 root.querySelector('[data-action="off"]').onclick=()=>{stop();t=mo.c?mo.c.D+Math.max(.001,mo.c.delta)*.55:group(mode)==="switch"?x.d+(1-x.d)*.5:.66;render()};
 root.querySelector('[data-action="step"]').onclick=()=>{stop();t=pmod(t+.05);render()};root.querySelector('[data-action="reset"]').onclick=()=>{stop();update(true)};
 phase.oninput=()=>{stop();t=+phase.value/1000;render()};ctrl.oninput=e=>{let k=e.target.dataset.param;if(!k)return;x[k]=+e.target.value;const a=settings(mode).find(a=>a[0]===k);ctrl.querySelector('[data-value="'+k+'"]').textContent=x[k]+" "+a[6];update(false)};
 sel.onchange=()=>{stop();mode=sel.value;update(true)};root.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{$(".rgm-check").textContent=(b.dataset.answer==="a"?"Correct. ":"Try again. ")+question[3]});update(true);
}
function init(){for(const [n,modes] of list){const sec=document.querySelector('section.sec[data-t="'+n+'"]')||document.querySelectorAll("section.sec")[n-1];if(sec)addPanel(sec,modes)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
