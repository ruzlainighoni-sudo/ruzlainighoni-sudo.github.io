(()=>{
"use strict";
const d=JSON.parse(document.querySelector("#discover-data").textContent),$=s=>document.querySelector(s),canvas=$("#scene"),g=canvas.getContext("2d"),W=760,H=350;
let values={},mode=0,playing=!matchMedia("(prefers-reduced-motion: reduce)").matches,phase=0,angle=15,last=0,h=0;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),f=(x,n=1)=>Number.isFinite(x)?x.toFixed(n):"—",gr="#69e5cb",bl="#78b8ff",or="#ffc36e",mut="#9ab1c8",white="#eaf4ff",dark="#132d46",tau=2*Math.PI;
function fill(c,x,y,w,h,r=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function stroke(c,x,y,w,h,r=0){g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.roundRect(x,y,w,h,r);g.stroke()}
function text(s,x,y,size=17,color=white,align="center"){g.font="600 "+size+"px Arial";g.textAlign=align;g.fillStyle=color;g.textBaseline="middle";g.fillText(s,x,y)}
function line(x,y,X,Y,c=mut,w=2){g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function circ(x,y,r,c){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()}
function wave(x,y,w,a,c,p=phase){g.lineWidth=3;g.strokeStyle=c;g.beginPath();for(let i=0;i<=80;i++){let X=x+w*i/80,Y=y+a*Math.sin(tau*i/40-p*2);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}
function block(x,y,w,h,title,sub,col=bl){fill(dark,x,y,w,h,9);stroke(col,x,y,w,h,9);text(title,x+w/2,y+h*.38,17,col);if(sub)text(sub,x+w/2,y+h*.72,13,white)}
function flow(x,y,X,Y,on=true,col=gr,speed=1){line(x,y,X,Y,on?col:"#35495d",3);let a=Math.atan2(Y-y,X-x);if(on){line(X-10*Math.cos(a-.5),Y-10*Math.sin(a-.5),X,Y,col,3);line(X-10*Math.cos(a+.5),Y-10*Math.sin(a+.5),X,Y,col,3);for(let i=0;i<4;i++){let p=((phase*.5*speed+i/4)%1+1)%1;circ(x+(X-x)*p,y+(Y-y)*p,4,col)}}}
function meter(x,y,w,p,col=gr){fill("#203f58",x,y,w,12,5);fill(col,x,y,w*clamp(p,0,1),12,5)}
function fan(x,y,r,speed){circ(x,y,r+5,"#31516a");circ(x,y,r,"#0c1d35");g.save();g.translate(x,y);g.rotate(phase*speed);for(let i=0;i<5;i++){g.rotate(tau/5);g.fillStyle=bl;g.beginPath();g.ellipse(r*.43,0,r*.52,r*.15,.3,0,tau);g.fill()}g.restore();circ(x,y,8,white)}
function results(rows){$("#metrics").innerHTML=rows.map(([a,b])=>"<div>"+a+"<strong>"+b+"</strong></div>").join("")}
function draw(){
g.clearRect(0,0,W,H);fill("#09182a",0,0,W,H,12);for(let x=0;x<W;x+=38)line(x,0,x,H,"#13283d",.7);for(let y=0;y<H;y+=35)line(0,y,W,y,"#13283d",.7);
const v=values;
if(d.id==="battery"){
 const ss=v.series,pp=v.parallel,on=mode? v.soc<100:v.soc>0,ww=ss*3.7*pp*2.5;
 text("Battery pack",170,32,22);let cw=Math.min(52,250/ss),left=170-(ss*cw)/2;
 for(let j=0;j<pp;j++){let cy=65+j*48;line(left-14,cy+17,left,cy+17,mut);line(left+ss*cw-8,cy+17,left+ss*cw+10,cy+17,mut);for(let i=0;i<ss;i++){let x=left+i*cw;fill("#284360",x,cy,cw-8,34,5);fill(gr,x+3,cy+4,(cw-14)*v.soc/100,26,3);text("+",x+cw-12,cy+17,12);if(i<ss-1)line(x+cw-8,cy+17,x+cw,cy+17,mut)}}
 line(left-14,82,left-14,82+(pp-1)*48,mut);line(left+ss*cw+10,82,left+ss*cw+10,82+(pp-1)*48,mut);
 block(322,78,130,72,"BMS","Monitors cells",bl);block(530,78,180,72,mode?"Charger":"Electric load",v.load+" W",or);
 if(mode){flow(530,114,452,114,on);flow(322,114,310,114,on)}else{flow(310,114,322,114,on);flow(452,114,530,114,on)}
 meter(65,264,220,v.soc/100);text("Stored charge "+v.soc+"%",175,289,16);
 text("Inside one cell: lithium ions",500,211,18);fill("#385b70",363,235,70,64,7);fill("#3d476c",566,235,70,64,7);fill("#214756",435,235,129,64,5);text("−",398,267,22);text("+",600,267,22);text("Electrolyte",500,321,15,mut);
 if(mode)flow(560,267,438,267,on,or);else flow(438,267,560,267,on,or);text(mode?"Charging":"Discharging",500,225,13,gr);
}else if(d.id==="phone"){
 const on=v.soc<100,eff=mode?.70:.90,wat=on?v.power*eff:0;
 block(20,110,120,88,"Wall AC","Alternating");wave(38,170,86,10,bl);
 block(190,110,155,88,"Power converter","Controlled DC");flow(140,154,190,154,on);
 if(mode){for(let i=0;i<4;i++){g.beginPath();g.strokeStyle=or;g.lineWidth=3;g.ellipse(424,154,30+i*9,15+i*5,0,0,tau);g.stroke()}flow(345,154,384,154,on,or);flow(474,154,540,154,on,or);text("Coil coupling",428,208,14,or)}else{flow(345,154,540,154,on);text("USB cable",439,134,15,gr)}
 fill("#253b52",540,35,175,267,18);stroke(bl,548,44,159,248,14);fill("#10263f",572,92,112,130,10);fill(gr,580,214-114*v.soc/100,96,114*v.soc/100,6);text(v.soc+"%",627,155,26);text("Phone battery",627,65,17);
 text("Battery receives "+f(wat)+" W",375,277,20,gr);text("Heat loss "+f(on?v.power-wat:0)+" W",375,309,16,or);
}else if(d.id==="aircon"){
 let demand=clamp((v.room-v.target)/8,0,1),on=mode? phase%4<4*demand:demand>0,speed=mode?(on?1:0):demand;
 block(25,38,162,64,"Temperature",v.room+"°C → "+v.target+"°C");block(231,38,162,64,"Controller",f(demand*100,0)+"% demand");flow(187,70,231,70,true,bl);
 block(437,38,290,64,mode?"On / off switch":"Inverter motor drive",mode?(on?"ON":"OFF"):"Variable frequency");flow(393,70,437,70,true,bl);
 fill("#173a55",60,135,275,160,15);text("Indoor cooling unit",197,161,20);for(let i=0;i<6;i++)line(90,198+i*12,305,198+i*12,bl,3);
 fill("#1b344a",445,135,255,160,15);fan(572,218,50,speed*3);text("Outdoor compressor",572,161,20);flow(335,239,445,239,on,or,.7+speed);text("Heat moves outside",381,318,19,gr);if(on)for(let i=0;i<3;i++)flow(689,182+i*30,736,182+i*30,true,or,speed+1);
}else if(d.id==="induction"){
 let on=mode===0&&v.power>0;
 fill("#263c52",118,242,524,55,9);text("High-frequency inverter",379,321,18,gr);
 for(let i=0;i<5;i++){g.strokeStyle=on?or:"#536479";g.lineWidth=3;g.beginPath();g.ellipse(380,244,58+i*22,9+i*5,0,0,tau);g.stroke()}
 line(118,240,642,240,bl,5);text("Glass cooktop",640,226,14,bl,"right");
 fill(mode?"#4b687b":"#75889c",235,80,290,115,12);fill("#0e2439",245,88,270,96,8);fill("#415b70",245,134,270,50,7);line(525,104,610,83,mut,12);text(mode?"Glass cookware":"Compatible metal pan",380,108,19);
 if(on){for(let i=0;i<5;i++){let x=275+i*53;let a=phase*3+i;g.strokeStyle=bl;g.lineWidth=2;g.beginPath();g.ellipse(x,210,17,30,0,0,tau);g.stroke();circ(x+17*Math.cos(a),210+30*Math.sin(a),4,gr);g.strokeStyle=or;g.beginPath();g.arc(x,170,16,phase*3+i,phase*3+i+5);g.stroke();if(v.time>0)flow(x,76,x,42,true,or,v.power/800)}}
 text(on?"Changing field → induced currents → heat":"Cooker detects incompatible cookware",380,20,19,on?or:mut);
}else if(d.id==="maglev"){
 const active=mode===0,spd=2*v.pitch*v.frequency,position=active&&spd>0?((phase*spd*1.5)%250):0,x=95+position,y=active?80:100;
 fill("#27465f",0,211,760,48,7);fill("#344d63",0,259,760,20);
 for(let i=0;i<16;i++){const a=(i-Math.floor(phase*(active?v.frequency/8:0)))%4;fill(active&&v.frequency>0?(a===0?gr:a===1?bl:"#263d55"):"#263d55",i*48+3,220,40,23,4)}
 stroke(bl,x,y,350,83,20);fill("#36617c",x+2,y+2,346,79,19);fill("#c7e8f5",x+25,y+20,70,27,6);fill("#c7e8f5",x+110,y+20,70,27,6);fill("#c7e8f5",x+195,y+20,70,27,6);text("MAGLEV",x+172,y+66,19);
 for(let i=0;i<3;i++){fill(active?gr:mut,x+40+i*115,y+83,55,11,4);if(active)flow(x+68+i*115,209,x+68+i*115,y+97,true,bl)}
 text(active?"Magnetic support gap":"Levitation inactive",380,27,20,active?gr:mut);text("Track coils energised in sequence",380,298,17,or);if(active&&v.frequency>0)flow(72,326,685,326,true,gr,Math.max(.3,spd/12));
}else if(d.id==="backup"){
 const grid=mode===0,on=grid||v.soc>0;block(25,44,158,70,"Electricity grid",grid?"Available":"Outage",grid?gr:mut);block(268,44,206,70,grid?"Charger / supply":"Backup inverter",grid?"AC supply":"DC → AC");
 block(562,44,170,70,"Essential loads",on?v.load+" W":"No power",on?gr:mut);
 flow(183,79,268,79,grid,gr);flow(474,79,562,79,on,gr);
 fill("#294459",270,178,200,103,10);stroke(bl,270,178,200,103,10);fill(gr,279,188,182*v.soc/100,82,6);text(v.soc+"%",370,229,24,white);
 if(grid)flow(370,114,370,178,v.soc<100,bl);else flow(370,178,370,114,v.soc>0,or);
 text("Battery storage",370,308,20);text(grid?"Normal supply":"Battery supplies selected loads",380,333,15,mut);
}else if(d.id==="robot"){
 const a=angle*Math.PI/180,x=235+200*Math.cos(a),y=272-200*Math.sin(a),tar=v.angle*Math.PI/180;
 line(80,294,620,294,"#526c84",5);fill("#3b5f72",170,272,125,22,5);circ(235,272,22,bl);
 line(235,272,235+200*Math.cos(tar),272-200*Math.sin(tar),or,3);circ(235+200*Math.cos(tar),272-200*Math.sin(tar),8,or);
 line(235,272,x,y,bl,19);circ(x,y,13,white);line(x,y,x,y+24,mut,5);fill("#c49659",x-22,y+24,44,36,5);
 block(510,38,220,68,"Servo drive",mode?"Hold":"Move to position");block(510,142,220,68,"Encoder",f(angle,1)+"° actual");flow(620,142,620,106,true,bl);text("Target "+v.angle+"°",620,238,18,or);text("Payload "+v.mass+" kg",620,265,16,gr);
 text("Joint motor",235,322,17);text("Encoder feedback closes the loop",510,322,15,mut);
}else if(d.id==="grid"){
 const on=mode===0,amp=on?v.power*1000/v.voltage:0,loss=amp*amp*v.resistance/1e6;
 block(12,110,142,80,"AC grid","Generation");wave(32,170,102,9,bl);
 block(188,110,148,80,"AC → DC","Converter");flow(154,150,188,150,on);
 block(424,110,148,80,"DC → AC","Converter");flow(336,150,424,150,on,or,Math.max(.4,amp/1500));
 block(606,110,142,80,"AC grid","Receiving");flow(572,150,606,150,on);
 text(on?v.voltage+" kV DC":"Link open",380,88,20,or);text("Transmission line",380,221,18);meter(175,250,410,on?loss/v.power:0,or);text("Line heat loss "+f(loss,2)+" MW",380,287,20,or);
 text(on?"Higher voltage means less current for the same power.":"No current flows when the link is disconnected.",380,322,16,mut);
}
}
function update(){
 const v=values;
 let rows=[],status="";
 if(d.id==="battery"){let cap=2.5*v.parallel,volt=3.7*v.series,wh=cap*volt,rem=wh*v.soc/100;rows=[["Nominal voltage",f(volt)+" V"],["Capacity",f(cap)+" Ah"],["Stored energy at full",f(wh)+" Wh"],["Ideal run time at this charge",f(rem/v.load,2)+" h"]];status=mode?(v.soc===100?"The model battery is full. Charging has stopped.":"Energy travels from the charger into the pack. Lithium ions move towards the negative electrode."):(v.soc===0?"There is no stored charge left in this model.":"Energy travels from the battery through the controller to the load. Lithium ions move towards the positive electrode.");}
 if(d.id==="phone"){let eta=mode?.70:.90,w=v.soc===100?0:v.power*eta;rows=[["Assumed efficiency",f(eta*100,0)+"%"],["Battery power",f(w)+" W"],["Heat loss",f(w?v.power-w:0)+" W"],["Ideal time to full",v.soc===100?"0 min":f(15*(1-v.soc/100)/w*60,0)+" min"]];status=mode?"Wireless coils transfer energy magnetically; the illustrative model has higher conversion loss.":"A cable delivers controlled DC to the phone. Conversion is not perfectly efficient.";}
 if(d.id==="aircon"){let demand=clamp((v.room-v.target)/8,0,1);rows=[["Temperature difference",f(Math.max(0,v.room-v.target),0)+" °C"],["Cooling demand",f(demand*100,0)+"%"],[mode?"Full-speed motor":"Model compressor speed",mode?(demand?"3600 rpm / off":"0 rpm"):f(demand*3600,0)+" rpm"],["Fixed-speed duty example",f(demand*100,0)+"%"]];status=demand===0?"No cooling request in this simple model.":mode?"The fixed-speed motor alternates between full speed and off.":"The inverter adjusts speed to match the cooling demand. This is why variable speed can avoid repeated full-speed starts.";}
 if(d.id==="induction"){let w=mode?0:v.power*.85;rows=[["Selected input",v.power+" W"],["Model heat into pan",f(w,0)+" W"],["Heat delivered",f(w*v.time/1000,1)+" kJ"],["Cookware status",mode?"Not detected":"Compatible"]];status=mode?"The model assumes the cooker disables heating when it detects unsuitable cookware.":"A changing magnetic field induces current within the pan; the pan heats the food.";}
 if(d.id==="maglev"){let field=mode?0:2*v.frequency*v.pitch;rows=[["Levitation",mode?"Inactive":"Active"],["Field frequency",v.frequency+" Hz"],["Ideal field speed",f(field)+" m/s"],["Equivalent speed",f(field*3.6,0)+" km/h"]];status=mode?"This illustration disables both support and propulsion. Real maglev control prevents unsafe motion.":"Magnetic support creates a gap. Sequential track excitation makes the travelling field move along the guideway.";}
 if(d.id==="backup"){let ac=v.capacity*v.soc/100*.90;rows=[["Nominal battery energy",f(v.capacity)+" kWh"],["Model usable AC energy",f(ac,2)+" kWh"],["Estimated backup time",f(ac/(v.load/1000),2)+" h"],["Supply",mode?(v.soc?"Battery inverter":"Unavailable"):"Grid"]];status=mode?(v.soc?"The battery supplies the appliances through an inverter.":"The battery is depleted in this model."):"The grid supplies the load, and the battery can be recharged.";}
 if(d.id==="robot"){let torque=v.mass*9.81*.5*Math.abs(Math.cos(angle*Math.PI/180));rows=[["Requested angle",v.angle+"°"],["Actual joint angle",f(angle,1)+"°"],["Position error",f(v.angle-angle,1)+"°"],["Payload gravity torque",f(torque,2)+" N·m"]];status=mode?"The joint holds its present angle; the payload still creates a gravity torque.":"The drive moves the joint toward the requested angle, using position feedback.";}
 if(d.id==="grid"){let i=mode?0:v.power*1000/v.voltage,loss=i*i*v.resistance/1e6;rows=[["DC current",f(i,0)+" A"],["Line heat loss",f(loss,2)+" MW"],["Receiving DC power",f(mode?0:v.power-loss,2)+" MW"],["Line efficiency",mode?"—":f(100*(1-loss/v.power),2)+"%"]];status=mode?"The link is disconnected, so its current and transfer power are zero.":"Increasing DC voltage reduces the current and therefore resistive loss for the same sending power.";}
 results(rows);$("#status").textContent=status;draw();
}
function labels(){document.querySelectorAll(".control").forEach(el=>{const key=el.dataset.key;el.querySelector("input").value=values[key];el.querySelector("output").textContent=values[key]+" "+el.dataset.unit});document.querySelectorAll(".mode").forEach((b,i)=>b.setAttribute("aria-pressed",String(i===mode)));$("#play").textContent=playing?"Pause":"Play";}
function reset(){values=Object.fromEntries(d.controls.map(c=>[c[0],c[5]]));mode=0;phase=0;angle=15;labels();update();$("#feedback").textContent=""}
d.controls.forEach(([key,name,min,max,step,val,unit])=>{let l=document.createElement("label");l.className="control";l.dataset.key=key;l.dataset.unit=unit;l.textContent=name+" ";let out=document.createElement("output"),input=document.createElement("input");input.type="range";input.min=min;input.max=max;input.step=step;input.setAttribute("aria-label",name);l.append(out,input);input.oninput=()=>{values[key]=+input.value;out.textContent=values[key]+" "+unit;update()};$("#controls").append(l)});
d.modes.forEach((m,i)=>{let b=document.createElement("button");b.className="mode";b.type="button";b.textContent=m;b.onclick=()=>{mode=i;labels();update()};$("#modes").append(b)});
d.answers.forEach((a,i)=>{let b=document.createElement("button");b.type="button";b.textContent=a;b.onclick=()=>{$("#feedback").textContent=i===d.correct?"Correct! "+d.feedback:"Try again. Revisit the animation and compare the results."};$("#answers").append(b)});
function advance(dt){phase+=dt;if(d.id==="robot"&&mode===0){let delta=values.angle-angle;angle+=Math.sign(delta)*Math.min(Math.abs(delta),values.speed*dt);}}
function tick(now){if(playing&&!document.hidden){let dt=last?Math.min(.05,(now-last)/1000):0;advance(dt);draw();if(d.id==="robot"&&now-h>200){update();h=now}}last=now;requestAnimationFrame(tick)}
$("#play").onclick=()=>{playing=!playing;labels()};$("#step").onclick=()=>{playing=false;advance(.25);labels();update()};$("#reset").onclick=reset;reset();requestAnimationFrame(tick);
})();