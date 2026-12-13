(()=>{
const el=id=>document.getElementById(id),txt=(e,b)=>document.body.classList.contains('en')?e:b
const text=(id,s)=>el(id).textContent=s
const set=(id,attrs)=>Object.entries(attrs).forEach(([a,v])=>el(id).setAttribute(a,v))
const boardButtons=document.querySelectorAll('[data-board]'),waves=document.querySelectorAll('[data-wave]')
let board=0,ac=0,run=!matchMedia('(prefers-reduced-motion: reduce)').matches,sineRun=run,auto=false,phase=0,angle=0,cycle=0,duty=0,level=0
const fmt=x=>x.toFixed(3)
function sample(light,r4){
 const r=10**(2-light/50),v=50/(10+r),raw=Math.min(1023,Math.floor(1024*v/5)),dark=1023-raw,code=Math.round(dark*(r4?4095:255)/1023)
 return {r,v,raw,dark,code}
}
function update(){
 let {r,v,raw,dark,code}=sample(+el('lightLevel').value,board)
 duty=code/(board?4096:255);level=5*duty
 text('rl',r.toFixed(2)+' kΩ');text('vA',fmt(v)+' V');text('adNum',raw+' / 1023');text('darkNum',dark)
 text('calcA','A1 = 5 × 10 / (10 + '+r.toFixed(2)+') ≈ '+fmt(v)+' V')
 text('calcB','ADC ≈ floor(1024 × A1 / 5) = '+raw)
 text('bitCode',raw.toString(2).padStart(10,'0')+'₂ · 1023 − '+raw+' = '+dark)
 text('pinName',board?'A0 · DAC':'D9 · PWM')
 text('signalNum','analogWrite('+(board?'A0':'9')+', '+code+')')
 let path='M39 102'
 for(let i=0;i<4;i++){const x=39+77.75*i;path+='H'+x+'V14H'+(x+77.75*duty)+'V102H'+(x+77.75)}
 const y=102-88*duty
 set('sigLine',{d:board?'M39 '+y+'H350':path})
 set('avgLine',{d:board?'':'M39 '+y+'H350'})
 el('bulb').hidden=!!board
 el('bulb').style.background='rgb('+(65+190*duty)+',35,40)'
 el('bulb').style.boxShadow='0 0 '+(6+26*duty)+'px '+(8*duty)+'px rgba(255,64,36,'+duty+')'
 text('voltageOut',(board?txt('DC level','Aras DC'):txt('Average','Purata'))+' ≈ '+fmt(level)+' V')
 text('signalText',board?'5 × '+code+' / 4096':txt('Duty cycle ','Kitar tugas ')+(100*duty).toFixed(1)+'%')
 text('modeHelp',board?txt('The 12-bit DAC holds one voltage until the next code arrives. The meter reads this level. A 10-bit input still gives only 1,024 distinct commands.','DAC 12 bit mengekalkan satu voltan sehingga kod seterusnya diterima. Meter membaca aras ini. Input 10 bit masih memberikan hanya 1,024 arahan berbeza.'):txt('D9 switches between 0 V and 5 V. The yellow line marks the ideal average. Wider pulses mean the LED stays on longer in each cycle.','D9 bersuis antara 0 V dan 5 V. Garis kuning menandakan purata unggul. Denyut lebih lebar menyebabkan LED menyala lebih lama setiap kitaran.'))
 text('sweepLight',auto?txt('Stop cycle','Henti simulasi'):txt('Run day cycle','Simulasi siang dan malam'))
 text('pauseTrace',run?txt('Pause trace','Jeda surihan'):txt('Play trace','Main surihan'))
 text('acPause',sineRun?txt('Pause','Jeda'):txt('Play','Main'))
 boardButtons.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.board===board))
 waves.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.wave===ac))
 text('yTop',ac?'+2 V':'4.5 V');text('yMid',ac?'0 V':'2.5 V');text('yLow',ac?'−2 V':'0.5 V')
 trace()
}
const sine=i=>2*Math.sin(i*Math.PI/16)
let d='M52 63'
for(let i=0;i<64;i++)d+='V'+(63-23*sine(i))+'H'+(52+292*(i+1)/64)
set('sineSteps',{d})
function trace(){
 set('sigDot',{cx:39+311*phase,cy:board?102-88*duty:phase*4%1<duty?14:102})
 const volts=sine(Math.floor(angle*64))
 set('sineDot',{cx:52+angle*292,cy:63-23*volts})
 text('acNote',ac?'vAC = '+(2.5+volts).toFixed(2)+' − 2.50 = '+volts.toFixed(2)+' V':'A0 ≈ '+(2.5+volts).toFixed(2)+' V')
}
el('sweepLight').onclick=()=>{auto=!auto;cycle=Math.acos(1-el('lightLevel').value/50);update()}
el('lightLevel').oninput=()=>{auto=false;update()}
document.querySelectorAll('[data-lux]').forEach(b=>b.onclick=()=>{auto=false;el('lightLevel').value=b.dataset.lux;update()})
boardButtons.forEach(b=>b.onclick=()=>{board=+b.dataset.board;update()})
waves.forEach(b=>b.onclick=()=>{ac=+b.dataset.wave;update()})
el('pauseTrace').onclick=()=>{run=!run;if(!run)auto=false;update()}
el('acPause').onclick=()=>{sineRun=!sineRun;update()}
el('goCode').onclick=()=>{const sk=el('sketch'+board);sk.open=true;sk.scrollIntoView({block:'start'})}
let prev=0,frame=0
function tick(now){
 const dt=Math.min(.08,(now-prev)/1000)
 if(dt>=.032){
 prev=now
 if(run)phase=(phase+dt/4)%1
 if(sineRun)angle=(angle+dt/5)%1
 if(auto){cycle+=dt*.55;el('lightLevel').value=Math.round(50-50*Math.cos(cycle));update()}else if(run||sineRun)trace()
 }
 frame=requestAnimationFrame(tick)
}
new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
new IntersectionObserver(([entry])=>{cancelAnimationFrame(frame);if(entry.isIntersecting)frame=requestAnimationFrame(tick)}).observe(el('arduino'))
update()
})()
