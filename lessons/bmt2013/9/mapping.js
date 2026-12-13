(()=>{
const $=id=>document.getElementById(id), L=(e,b)=>document.body.classList.contains('en')?e:b
const put=(id,x)=>$(id).textContent=x,attr=(id,key,x)=>$(id).setAttribute(key,x)
const fmt=(x,n=3)=>x.toFixed(n),adc=v=>Math.min(1023,Math.floor(v*1024/5))
let reverse=0,dac=0,cal=0,mode=0,volts=2.5,duty=0,phase=0,play=!matchMedia('(prefers-reduced-motion: reduce)').matches
function compute(raw,lo,hi,rev,top){
 const x=Math.max(lo,Math.min(raw,hi)),span=hi-lo,part=rev?hi-x:x-lo
 return {x,span,part,code:Math.floor((part*top+Math.floor(span/2))/span),short:Math.trunc(part*top/span)}
}
function sketch(lo,hi,rev,r4){
 return `// Arduino UNO ${r4?'R4 Minima':'R3'} | Sensor on A1
const long lowIn = ${lo};
const long highIn = ${hi};
const long top = ${r4?4095:255};

void setup() {
  Serial.begin(9600);
  ${r4?'analogReadResolution(10);\n  analogWriteResolution(12);':'pinMode(9, OUTPUT);'}
}

void loop() {
  int raw = analogRead(A1);
  long x = constrain(raw, lowIn, highIn);
  long span = highIn - lowIn;
  long part = ${rev?'highIn - x':'x - lowIn'};
  long out = (part * top + span / 2) / span;
  analogWrite(${r4?'A0':'9'}, out);
  Serial.print(raw);
  Serial.print(',');
  Serial.println(out);
  delay(100);
}`
}
function mark(name,val){
 document.querySelectorAll('[data-'+name+']').forEach(b=>b.setAttribute('aria-pressed',+b.dataset[name]===val))
}
function sync(){
 const raw=adc(volts),top=dac?4095:255,bits=raw.toString(2).padStart(10,'0')
 const lo=cal?$('mapLo').valueAsNumber:0,hi=cal?$('mapHi').valueAsNumber:1023
 const valid=Number.isInteger(lo)&&Number.isInteger(hi)&&lo>=0&&hi<=1023&&lo<hi
 $('mapEnds').hidden=!cal
 mark('reverse',reverse);mark('dac',dac);mark('cal',cal);mark('mv',volts*1000)
 for(const id of ['mapMV','mapTest'])$(id).value=Math.round(volts*1000)
 $('mapRaw').value=raw
 for(const id of ['mapVin','mapTestV'])put(id,fmt(volts,5)+' V')
 put('mapN',raw);put('mapCount',raw)
 put('mapADC','min(1023, floor('+fmt(volts,5)+' × 1024 / 5)) = '+raw)
 $('mapBits').innerHTML=[...bits].map((v,i)=>'<div><b class="'+(+v?'setBit':'')+'">'+v+'</b>'+2**(9-i)+'</div>').join('')
 put('mapSum',bits+'₂ = '+([...bits].map((v,i)=>+v*2**(9-i)).filter(Boolean).join(' + ')||'0')+' = '+raw+'₁₀')
 put('mapBin',L('Input interval','Selang input')+' · '+fmt(raw*5/1024,6)+' V ≤ A1 '+(raw===1023?'≤':'<')+' '+fmt((raw+1)*5/1024,6)+' V. '+L('Centre','Tengah')+' ≈ '+fmt((raw+.5)*5/1024,6)+' V.')
 put('mapErr',valid?'':L('Enter two whole numbers with 0 ≤ dark < bright ≤ 1023.','Masukkan dua integer dengan 0 ≤ gelap < terang ≤ 1023.'))
 $('mapFile').hidden=!valid
 if(!valid){
 for(const id of ['mapCalc','mapCode','mapShort','mapDifference','mapCommand','mapSignal','mapReason','mapBranch','mapOut','mapXY','mapY'])put(id,'…')
 for(const id of ['mapCurve','mapGuide','mapTrace','mapMean'])attr(id,'d','')
 for(const id of ['mapPoint','mapDot'])attr(id,'visibility','hidden')
 return
 }
 for(const id of ['mapPoint','mapDot'])attr(id,'visibility','visible')
 const {x,span,part,code,short}=compute(raw,lo,hi,reverse,top)
 const y0=reverse?top:0,y1=top-y0,t=(x-lo)/span
 duty=code/(dac?4096:255)
 $('mapBranch').innerHTML=(dac?'DAC':'PWM')+'<b>'+code+'</b>'
 put('mapOut',fmt(5*duty)+' V'+(dac?'':L(' avg',' purata')))
 const X=n=>43+270*n/1023,Y=n=>132-116*n/top
 attr('mapCurve','d','M43 '+Y(y0)+'H'+X(lo)+'L'+X(hi)+' '+Y(y1)+'H313')
 attr('mapGuide','d','M43 '+Y(code)+'H'+X(raw)+'V132')
 attr('mapPoint','cx',X(raw));attr('mapPoint','cy',Y(code))
 put('mapY',top);put('mapXY','('+raw+', '+code+')')
 $('mapCalc').innerHTML='x = constrain('+raw+', '+lo+', '+hi+') = '+x+'<br>t = ('+x+' − '+lo+') / ('+hi+' − '+lo+') ≈ '+fmt(t,5)+'<br>y = '+y0+' + t × ('+y1+' − '+y0+')<br> = '+part+' × '+top+' / '+span+' ≈ '+fmt(part*top/span,4)+'<br><b>round(y) = '+code+'</b>'
 const src=sketch(lo,hi,reverse,dac)
 put('mapCode',src)
 $('mapFile').href='data:text/plain;charset=utf-8,'+encodeURIComponent(src)
 put('mapShort','long x = constrain(raw, '+lo+', '+hi+');\nlong out = map(x, '+(reverse?hi+', '+lo:lo+', '+hi)+', 0, '+top+');')
 put('mapDifference',L('map() drops the fractional part. Here it gives ','map() membuang bahagian pecahan. Di sini hasilnya ')+short+L('. The rounded sketch gives ','. Kod dengan pembundaran memberikan ')+code+'.')
 put('mapCommand','analogWrite('+(dac?'A0':'9')+', '+code+');')
 let d='M40 94'
 for(let i=0;i<4;i++)d+='H'+(40+73*i)+'V16H'+(40+73*(i+duty))+'V94'
 const line='M40 '+(94-78*duty)+'H332'
 attr('mapTrace','d',dac?line:code===0?'M40 94H332':code===255?'M40 16H332':d)
 attr('mapMean','d',dac?'':line)
 put('mapSignal',code.toString(2).padStart(dac?12:8,'0')+'₂ · '+(dac?'V ≈ 5 × '+code+' / 4096':fmt(100*duty,1)+'% · Vavg ≈ 5 × '+code+' / 255')+' ≈ '+fmt(5*duty)+' V')
 put('mapReason',dac?L('A0 holds an analogue voltage. The ideal step is 5/4096 V. The largest code, 4095, is one step below 5 V. Measure A0 with a high-impedance meter.','A0 mengekalkan voltan analog. Langkah unggul ialah 5/4096 V. Kod terbesar, 4095, berada satu langkah di bawah 5 V. Ukur A0 dengan meter berimpedans tinggi.'):L('D9 is HIGH for the selected fraction of each period. The green trace shows the pulses and the dashed line shows the average. The LED receives pulses even when the average looks like a steady voltage.','D9 berada pada aras TINGGI mengikut pecahan setiap tempoh. Surihan hijau menunjukkan denyut dan garis putus-putus menunjukkan purata. LED menerima denyut walaupun voltan purata kelihatan malar.'))
 put('mapPause',play?L('Pause','Jeda'):L('Play','Main'))
 dot()
}
function dot(){attr('mapDot','cx',40+292*phase);attr('mapDot','cy',dac?94-78*duty:phase*4%1<duty?16:94)}
function acView(){
 const deg=+$('mapAngle').value
 mark('acmode',mode)
 put('mapDeg',deg+'°')
 const a=x=>mode===2?2:2*Math.sin(x*Math.PI/180),b=x=>mode===0?2.5+a(x):mode===1?Math.abs(a(x)):x%360<180?2:-2
 const A=x=>50-14*a(x),B=x=>121-(mode===0?10:14)*b(x)
 for(const [id,y] of [['acFirst',A],['acSecond',B]]){
 let d='';for(let i=0;i<=360;i++)d+=(i?'L':'M')+(38+295*i/360)+' '+y(i)
 attr(id,'d',d)
 }
 const x=38+295*deg/360
 attr('acCursor','d','M'+x+' 8V152')
 for(const [id,y] of [['acPt1',A],['acPt2',B]]){attr(id,'cx',x);attr(id,'cy',y(deg))}
 put('acLabels',[L('Sensor / A1 with offset','Penderia / A1 dengan ofset'),L('AC / full-wave rectifier','AC / penerus gelombang penuh'),L('DC / square-wave inverter','DC / penyongsang gelombang segi empat')][mode])
 put('acMath',mode===0?'A1 = 2.50 + ('+fmt(a(deg),2)+') = '+fmt(b(deg))+' V · ADC = '+adc(b(deg))+' · v ≈ '+fmt((adc(b(deg))+.5)*5/1024-2.5)+' V':mode===1?'|'+fmt(a(deg))+' V| = '+fmt(b(deg))+' V':'2 V DC · '+(b(deg)>0?'+2':'−2')+' V')
 put('acDetail',[L('The offset keeps both halves of the signal within 0–5 V. At 270° the sample represents a negative signal even though A1 is positive.','Ofset mengekalkan kedua-dua separuh isyarat dalam julat 0–5 V. Pada 270° sampel mewakili isyarat negatif walaupun A1 positif.'),L('An ideal full-wave rectifier flips the negative half-cycle. The result is pulsating DC. Filtering can smooth it. Rectification loses the original sign and does not produce binary data.','Penerus gelombang penuh unggul membalikkan separuh kitaran negatif. Hasilnya DC berdenyut. Penapis boleh melicinkannya. Penerusan menghilangkan tanda asal dan tidak menghasilkan data binari.'),L('An ideal inverter reverses voltage across a load every half-cycle. This is power conversion. A single unipolar DAC pin can set a control voltage but cannot supply this bipolar output by itself.','Penyongsang unggul membalikkan voltan merentasi beban setiap separuh kitaran. Ini ialah penukaran kuasa. Pin DAC satu kutub boleh menetapkan voltan kawalan tetapi tidak dapat membekalkan output dwikutub ini secara bersendirian.')][mode])
}
function buttons(key,fn){document.querySelectorAll('[data-'+key+']').forEach(b=>b.onclick=()=>{fn(+b.dataset[key]);sync()})}
buttons('mv',v=>volts=v/1000);buttons('reverse',n=>reverse=n);buttons('dac',n=>dac=n);buttons('cal',n=>cal=n);buttons('acmode',n=>{mode=n;acView()})
for(const id of ['mapMV','mapTest'])$(id).oninput=e=>{volts=+e.target.value/1000;sync()}
$('mapRaw').oninput=e=>{volts=+e.target.value*5/1024;sync()}
$('mapHi').oninput=$('mapLo').oninput=sync
$('mapAngle').oninput=acView
$('mapPause').onclick=()=>{play=!play;sync()}
$('quizMap').onclick=()=>put('quizFeed',$('quizWet').valueAsNumber!==25?L('First try (300 − 100) / (900 − 100) × 100.','Cuba (300 − 100) / (900 − 100) × 100 dahulu.'):$('quizPwm').valueAsNumber!==191?L('25% wet is correct. Use the remaining 75% of 255, then round.','25% basah betul. Gunakan baki 75% daripada 255, kemudian bundarkan.'):L('Correct. The sensor is at 25% of its range. The reversed command is 0.75 × 255 = 191.25, rounded to 191.','Betul. Bacaan ialah 25% daripada julat. Arahan songsang ialah 0.75 × 255 = 191.25, dibundarkan kepada 191.'))
new MutationObserver(()=>{sync();acView();put('quizFeed','')}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
let frame,last=0
function animate(now){if(play&&now-last>32){phase=(phase+Math.min(now-last,100)/4000)%1;dot()}if(now-last>32)last=now;frame=requestAnimationFrame(animate)}
new IntersectionObserver(([e])=>{cancelAnimationFrame(frame);if(e.isIntersecting)frame=requestAnimationFrame(animate)}).observe($('mapTrace').closest('svg'))
sync();acView()
})()
