(()=>{
const N=document.currentScript.dataset.n, labs=`11|0|dim|Dimming a 12 V LED strip|Melaras kecerahan jalur LED 12 V|D (%)|0,100,35,5|Watch the slow pulses. At normal switching speed the eye blends them. Change the time spent ON and compare the mean current for a 2 A strip.|Perhatikan denyut perlahan. Pada kelajuan pensuisan biasa, mata melihat cahaya berterusan. Ubah tempoh HIDUP dan bandingkan arus purata jalur 2 A.
12|9|control|A parcel lands on the conveyor|Bungkusan tiba di atas penghantar|K|0,10,3,1|A new load would reduce speed by 20%. Increase proportional feedback gain K. Compare the 1 m/s target with the speed after the disturbance in this first-order model.|Beban baharu boleh mengurangkan kelajuan sebanyak 20%. Tingkatkan gandaan suap balik berkadar K. Bandingkan sasaran 1 m/s dengan kelajuan selepas gangguan dalam model tertib pertama ini.
13|6|solar|From a solar panel to an AC load|Daripada panel suria kepada beban AC|P DC (W)|100,1000,600,50|Trace one conversion stage with 95% efficiency. Assume a fixed resistive load. The panel provides DC power. The inverter delivers AC power and dissipates the difference as heat.|Ikuti satu peringkat penukaran dengan kecekapan 95%. Anggap beban perintang tetap. Panel membekalkan kuasa DC. Penyongsang membekalkan kuasa AC dan beza kuasa dibebaskan sebagai haba.
14|1|fet|Why a MOSFET needs cooling|Mengapa MOSFET memerlukan penyejukan|I (A)|1,20,8,1|A switch with 20 mΩ on-resistance carries current for half of each cycle. Double the current and check how the average conduction loss changes.|Suis dengan rintangan pengaliran 20 mΩ membawa arus selama separuh setiap kitaran. Gandakan arus dan semak perubahan kehilangan pengaliran purata.
15|8|decay|Current after switch-off|Arus selepas suis dibuka|L (mH)|5,100,50,5|A winding carries 2 A when the supply disconnects. With an ideal freewheel diode and 5 Ω winding resistance, see how inductance changes the decay over 40 ms.|Belitan membawa 2 A apabila bekalan diputuskan. Dengan diod roda bebas unggul dan rintangan belitan 5 Ω, lihat kesan induktans terhadap susutan arus selama 40 ms.
16|1|heat|A heat sink warms up|Sink haba menjadi panas|P loss (W)|1,30,12,1|Start at 25 °C. Use a thermal resistance of 2 °C/W and a 30 s time constant. Why does the sink keep warming after the loss becomes constant?|Mulakan pada 25 °C. Gunakan rintangan terma 2 °C/W dan pemalar masa 30 s. Mengapa suhu sink terus meningkat selepas kehilangan kuasa menjadi malar?
21|2|half|Inside a simple DC supply|Dalam bekalan DC ringkas|Vpk (V)|5,24,12,1|An ideal diode feeds a resistive load from a 50 Hz secondary winding. Follow the missing negative half-cycles. The load receives one pulse per cycle.|Diod unggul membekalkan beban perintang daripada belitan sekunder 50 Hz. Perhatikan separuh kitaran negatif yang disekat. Beban menerima satu denyut setiap kitaran.
22|3|bridge|Counting bridge pulses|Mengira denyut penerus tetimbang|f (Hz)|40,60,50,1|An ideal bridge reverses the connection to the resistive load on alternate half-cycles. Count the pulses in 50 ms. Compare 50 Hz with 60 Hz.|Penerus tetimbang unggul membalikkan sambungan ke beban perintang pada setiap separuh kitaran berselang. Kira denyut dalam 50 ms. Bandingkan 50 Hz dengan 60 Hz.
23|2|drop|Where do the missing volts go?|Ke manakah hilangnya voltan?|Vpk (V)|1,15,5,1|Two silicon diodes in the conducting path each drop about 0.7 V. Try a 1 V peak input. Can the bridge supply the load in this model?|Dua diod silikon dalam laluan pengaliran masing-masing mengalami susutan kira-kira 0.7 V. Cuba input puncak 1 V. Bolehkah tetimbang membekalkan beban dalam model ini?
24|3|cap|Keeping the DC rail steady|Menstabilkan voltan DC|C (µF)|470,4700,940,470|A 50 Hz ideal bridge charges a capacitor across 100 Ω. Follow the charge level between peaks. Increase capacitance and measure the reduction in peak-to-peak ripple.|Penerus tetimbang unggul 50 Hz mengecas kapasitor merentasi 100 Ω. Ikuti aras cas antara puncak. Tingkatkan kapasitans dan ukur pengurangan riak puncak ke puncak.
25|8|lag|A winding stores energy|Belitan menyimpan tenaga|L (mH)|5,100,40,5|Before adding a rectifier, compare a 50 Hz sine supply with the current through a 10 Ω series RL load. Pause when voltage crosses zero. Has current reached zero too?|Sebelum menambah penerus, bandingkan bekalan sinus 50 Hz dengan arus beban RL siri 10 Ω. Jeda apabila voltan melintasi sifar. Adakah arus juga sifar?
26|2|scr|Delaying the start of conduction|Melengahkan permulaan pengaliran|α (°)|0,180,60,5|A controlled full-wave supply feeds a resistor. Both halves start conducting at the selected firing angle. Try 90° and compare the mean voltage with 0°.|Bekalan gelombang penuh terkawal membekalkan perintang. Pengaliran dalam kedua-dua separuh kitaran bermula pada sudut picuan pilihan. Cuba 90° dan bandingkan voltan purata dengan 0°.
31|4|buck|A 12 V car charger|Pengecas kereta 12 V|D (%)|10,90,42,1|A buck converter steps down the vehicle supply. Find the duty cycle for approximately 5 V at the USB port. Assume ideal continuous conduction and a smoothed output.|Penukar buck menurunkan voltan bekalan kenderaan. Cari kitar tugas untuk kira-kira 5 V di port USB. Anggap pengaliran berterusan unggul dan output ditapis.
32|0|pwm|One duty cycle, different pulse widths|Kitar tugas sama, lebar denyut berbeza|f (kHz)|1,10,4,1|The LED dimmer stays at 40% duty. Sweep the frequency over a fixed 1 ms window. Does doubling the number of pulses double the average voltage?|Pemalap LED kekal pada kitar tugas 40%. Ubah frekuensi dalam tetingkap tetap 1 ms. Adakah dua kali ganda bilangan denyut menggandakan voltan purata?
33|5|boost|How a power bank reaches 5 V|Bagaimana bank kuasa mencapai 5 V|D (%)|0,50,26,1|A 3.7 V cell feeds an ideal boost stage in continuous conduction. The inductor stores energy during ON and feeds the output during OFF. Find the 5 V setting.|Sel 3.7 V membekalkan penukar boost unggul dalam pengaliran berterusan. Induktor menyimpan tenaga semasa HIDUP dan membekalkan output semasa MATI. Cari tetapan 5 V.
34|4|ccm|When the charger load falls|Apabila beban pengecas berkurang|I₀ (A)|0,2,0.8,0.1|This illustrative inductor current rises by 1 A during ON and can fall by 1.5 A during OFF. Reduce the starting current. Look for a flat interval at zero before the next cycle.|Arus induktor contoh ini meningkat 1 A semasa HIDUP dan boleh susut 1.5 A semasa MATI. Kurangkan arus awal. Cari selang mendatar pada sifar sebelum kitaran berikutnya.
35|5|invert|A negative rail from a battery|Bekalan negatif daripada bateri|D (%)|10,75,50,5|Suppose a 5 V power bank feeds an inverting buck-boost stage for a sensor circuit. Compare output polarity and magnitude on either side of 50% duty in ideal continuous conduction.|Andaikan bank kuasa 5 V membekalkan penukar buck-boost songsang untuk litar penderia. Bandingkan kekutuban dan magnitud output di kedua-dua sisi kitar tugas 50% dalam pengaliran berterusan unggul.
41|7|ups|Battery backup during an outage|Bekalan bateri semasa gangguan|f (Hz)|25,75,50,5|Follow a simplified UPS bridge before its transformer or filter. A 12 V battery stays at one polarity. The bridge alternates the voltage across the load. The window spans 40 ms.|Ikuti tetimbang UPS ringkas sebelum pengubah atau penapis. Bateri 12 V kekal pada satu kekutuban. Tetimbang menyelang-selikan voltan merentasi beban. Tempoh paparan ialah 40 ms.
42|8|pair|Reversing a motor terminal voltage|Menyongsangkan voltan terminal motor|V DC (V)|3,12,9,1|Pause to identify each conducting diagonal of the H-bridge. Reversing the applied voltage changes the current gradually because of winding inductance. Rotor speed cannot reverse instantly.|Jeda untuk mengenal pasti setiap pasangan pepenjuru tetimbang H yang mengalir. Induktans belitan menyebabkan arus berubah beransur-ansur apabila voltan disongsangkan. Kelajuan rotor tidak boleh berbalik serta-merta.
43|1|dead|A gap between gate signals|Sela antara isyarat get|t dead (µs)|0,5,2,0.5|Inspect the commands to S1 and S3 in one leg over 50 µs. Increase the blank interval. The two gates must never be driven high together. Actual timing depends on the devices and drivers.|Perhatikan arahan S1 dan S3 pada satu kaki selama 50 µs. Tambah sela mati. Kedua-dua get tidak boleh dipacu tinggi serentak. Masa sebenar bergantung pada peranti dan pemacu.
44|7|rms|Same RMS, different peaks|RMS sama, puncak berbeza|V RMS (V)|5,24,12,1|Compare two ideal UPS waveforms at equal RMS voltage. A resistor receives the same average power. A peak-sensitive circuit sees different voltages.|Bandingkan dua bentuk gelombang UPS unggul dengan voltan RMS sama. Perintang menerima kuasa purata sama. Litar peka puncak menerima voltan berbeza.
45|6|spwm|Shaping the solar inverter output|Membentuk output penyongsang suria|mₐ|0.1,1,0.8,0.05|Compare a 50 Hz reference with a triangular carrier. The bipolar bridge selects positive voltage when the reference is higher. Vary the modulation index. The 50 Hz reference sets the fundamental frequency and the 750 Hz carrier sets the switching rate.|Bandingkan rujukan 50 Hz dengan pembawa segi tiga. Tetimbang dwikutub memilih voltan positif apabila rujukan lebih tinggi. Ubah indeks modulasi. Rujukan 50 Hz menentukan frekuensi asas dan pembawa 750 Hz menentukan kadar pensuisan.
51|11|fan|How much power does ventilation need?|Berapakah kuasa pengudaraan?|n (%)|20,100,80,5|For the same fan under similar conditions, flow follows speed and shaft power follows its cube. Try half speed. Compare the flow and power percentages.|Bagi kipas sama dalam keadaan serupa, aliran berkadar dengan kelajuan dan kuasa aci berkadar dengan kuasa tiga kelajuan. Cuba separuh kelajuan. Bandingkan peratus aliran dan kuasa.
52|9|belt|Loading a conveyor motor|Menambah beban motor penghantar|I (A)|1,10,4,1|At 24 V, the armature resistance is 0.5 Ω and the back EMF constant is 0.2 V·s/rad. Increase armature current to represent more load. Watch the belt slow as the resistive drop rises.|Pada 24 V, rintangan angker ialah 0.5 Ω dan pemalar daya gerak elektrik balikan ialah 0.2 V·s/rad. Tingkatkan arus angker untuk mewakili beban tambahan. Lihat tali sawat menjadi perlahan apabila susutan voltan meningkat.
53|10|vfd|Setting a pump speed|Menetapkan kelajuan pam|f (Hz)|10,50,40,1|A four-pole induction motor operates with an assumed 3% slip. Change the drive output frequency. Compare the rotating field with the slower shaft marker.|Motor aruhan empat kutub beroperasi dengan andaian gelinciran 3%. Ubah frekuensi output pemacu. Bandingkan medan berputar dengan penanda aci yang lebih perlahan.
54|10|load|Pump or conveyor?|Pam atau penghantar?|n (%)|10,100,60,5|Both loads need 1 kW at rated speed. A conveyor needs constant torque. A centrifugal pump follows the ideal affinity laws. Which saves more shaft power at 60% speed?|Kedua-dua beban memerlukan 1 kW pada kelajuan terkadar. Penghantar memerlukan tork malar. Pam empar mengikut hukum keserupaan unggul. Yang manakah lebih menjimatkan kuasa aci pada kelajuan 60%?`.split('\n').map(l=>l.split('|')).filter(r=>r[0][0]===N)
const {PI,abs,sin,cos,exp,min,max,sqrt,atan}=Math, tau=2*PI,L=(e,m)=>document.body.classList.contains('en')?e:m
const f=(x,d=2)=>x.toFixed(d),wave=x=>sin(2*tau*x),tri=x=>1-4*abs(x%1-.5)
function model(k,v){
 let a=wave,b=x=>abs(wave(x)),A='AC',B='DC',m='',kind='scope',speed=0
 const d=v/100,p=x=>x*4%1,on=x=>+(p(x)<d),avg=(n,u='V')=>'Vavg = '+f(n)+' '+u
 switch(k){
 case 'dim':a=on;b=()=>d;A='12 V · PWM';B='Iavg';m='Iavg = 2 × '+f(d)+' = '+f(2*d)+' A';kind='led';break
 case 'control':a=()=>1;b=x=>x<.2?1:1-.2/(1+v)*(1-exp(-(x-.2)*6*(1+v)));A=L('Target','Sasaran');B=L('Belt','Tali sawat');kind='belt';speed=1;m='v∞ = 1 − 0.2 / '+(1+v)+' = '+f(1-.2/(1+v),3)+' m/s';break
 case 'solar':a=()=>v/1000;b=x=>wave(x)*sqrt(v/1000);A='P DC';B='AC · V (R)';m='P AC = '+f(.95*v,1)+' W  ·  '+L('Loss','Rugi')+' = '+f(.05*v,1)+' W';break
 case 'fet':a=x=>p(x)<.5?v/20:0;b=x=>a(x)**2;A='I · 0–20 A';B='P · 0–8 W';m='Pavg = 0.5 × '+v+'² × 0.02 = '+f(.01*v*v)+' W';break
 case 'decay':a=x=>+(x<.2);b=x=>exp(-max(0,x-.2)*250/v);A=L('Switch','Suis');B='i · 0–2 A';m='τ = L/R = '+f(v/5,1)+' ms  ·  E₀ = '+2*v+' mJ';break
 case 'heat':a=()=>v/30;b=x=>(25+2*v*(1-exp(-4*x)))/100;A='P · 0–30 W';B='T · 0–100 °C';m='T∞ = 25 + 2 × '+v+' = '+(25+2*v)+' °C';break
 case 'half':a=x=>wave(x)*v/24;b=x=>max(0,a(x));m=avg(v/PI)+'  ·  50 Hz';break
 case 'bridge':a=x=>sin(tau*.05*v*x);b=x=>abs(a(x));m='fᵣ = 2 × '+v+' = '+2*v+' Hz';break
 case 'drop':a=x=>wave(x)*v/15;b=x=>max(0,abs(a(x))-1.4/15);m='Vpk,out ≈ '+f(max(0,v-1.4))+' V';break
 case 'cap':{
 a=x=>abs(wave(x));let y=1,values=[],decay=exp(-.04/1200/(100*v*1e-6))
 for(let i=-900;i<=1200;i++){y=max(a(i/1200),y*decay);if(i>=0)values.push(y)}
 b=x=>values[Math.round(x*1200)];A='12 V pk';B='Vᴄ';m='ΔVpp ≈ '+f(12*(1-min(...values)))+' V  ·  RC = '+f(v*.1,0)+' ms';kind='cap';break}
 case 'lag':{let ph=atan(tau*50*v/10000);b=x=>sin(2*tau*x-ph)*cos(ph);A='V';B='I';m='φ = arctan(ωL/R) = '+f(ph*180/PI,1)+'°';break}
 case 'scr':a=x=>abs(wave(x));b=x=>p(x)>=v/180?a(x):0;A='20 V pk';B='SCR';m=avg(20/PI*(1+cos(v*PI/180)));break
 case 'buck':a=on;b=()=>d;A='12 V · PWM';B='V DC';m='Vₒ = 12 × '+f(d)+' = '+f(12*d)+' V';break
 case 'pwm':a=x=>+(v*x%1<.4);b=()=>.4;A='12 V · PWM';B='Vavg';m='t ON = '+f(400/v,1)+' µs  ·  Vavg = 4.80 V';kind='led';break
 case 'boost':case 'invert':a=on;b=x=>d===0?.5:.35+.65*(p(x)<d?p(x)/d:(1-p(x))/(1-d));A=L('Gate','Get');B='iʟ · CCM';m=k==='boost'?'Vₒ = 3.7 / (1 − '+f(d)+') = '+f(3.7/(1-d))+' V':'Vₒ = −5D / (1 − D) = '+f(-5*d/(1-d))+' V';break
 case 'ccm':a=x=>+(x<.4);b=x=>max(0,v+(x<.4?x/.4:1-1.5*(x-.4)/.6))/3;A=L('Gate','Get');B='iʟ · 0–3 A';m='I(T) = '+f(max(0,v-.5),1)+' A  ·  '+(v<.5?'DCM':v===.5?L('Zero at T','Sifar pada T'):L('Positive at T','Positif pada T'));break
 case 'ups':a=()=>1;b=x=>+(v*.04*x%1<.5)*2-1;A='12 V DC';B='±12 V';m='T = 1/f = '+f(1000/v)+' ms';break
 case 'pair':a=x=>+(2*x%1<.5);b=x=>(2*a(x)-1)*v/12;A='S1 + S4';B='V AB';m='V AB = ±'+v+' V';break
 case 'dead':a=x=>+(x*50>=v&&x<.5);b=x=>+(x*50>=25+v&&x<1);A='S1';B='S3';m='t ON = '+(25-v)+' µs  ·  D = '+(50-2*v)+'%';break
 case 'rms':a=x=>v/34*(2*+(x*2%1<.5)-1);b=x=>v/34*sqrt(2)*wave(x);A=L('Square','Segi empat');B=L('Sine','Sinus');m='Vpk = '+v+' V  /  '+f(v*sqrt(2))+' V';break
 case 'spwm':a=x=>v*sin(tau*x);b=x=>a(x)>=tri(15*x)?1:-1;A='50 Hz / 750 Hz';B='±V DC';m='V₁,pk = '+f(v)+' × V DC';break
 case 'fan':case 'load':a=x=>x;b=x=>x**3;A=k==='fan'?L('Flow','Aliran'):L('Belt','Penghantar');B=k==='fan'?L('Power','Kuasa'):L('Pump','Pam');kind=k;speed=d;m=k==='fan'?'Q = '+v+'%   ·   P = '+f(100*d**3,1)+'%':L('Belt ','Penghantar ')+f(1000*d,0)+' W  ·  '+L('Pump ','Pam ')+f(1000*d**3,0)+' W';break
 case 'belt':{let e=24-.5*v;speed=e/24;kind='belt';a=()=>v/10;b=()=>speed;A='I · 0–10 A';B='E · 0–24 V';m='E = '+e+' V  ·  ω = '+f(e/.2,1)+' rad/s';break}
 case 'vfd':kind='vfd';speed=v/50;a=x=>sin(tau*speed*4*x);b=x=>sin(tau*speed*4*x*.97);A=L('Field','Medan');B=L('Rotor','Rotor');m='nₛ = '+30*v+' rpm  ·  n = '+f(30*v*.97,1)+' rpm';break
 default:throw Error(k)
 }
 return {a,b,A,B,kind,speed,m}
}
const tr=(en,bm)=>'<span class="en">'+en+'</span><span class="bm">'+bm+'</span>'
const blue='#89ceff',green='#60ebc2',gold='#ffca7b'
for(const [id,img,k,en,bm,label,range,desc,ms] of labs){
 const [lo,hi,start,inc]=range.split(',').map(Number)
 const sec=document.querySelector('.sec[data-t="'+id[1]+'"]')
 let anchor=sec.querySelector('h2')
 while(anchor.nextElementSibling?.matches('p.en,p.bm'))anchor=anchor.nextElementSibling
 const lab=document.createElement('article')
 lab.className='ped'
 lab.innerHTML='<div class="pedIntro"><img src="../unit'+img+'.webp" alt="" loading="lazy"><div><small>'+tr('IN PRACTICE','APLIKASI')+'</small><h3>'+tr(en,bm)+'</h3><p>'+tr(desc,ms)+'</p></div></div><div class="pedScreen"><canvas role="img"></canvas><div class="pedRead"></div></div><div class="pedPanel"><label><span>'+label+'</span><input min="'+lo+'" max="'+hi+'" step="'+inc+'" value="'+start+'" type="range"><b></b></label><div class="pedTools"><button type="button"></button><button type="button">'+tr('Step','Langkah')+'</button><button type="button">'+tr('Reset','Set semula')+'</button></div></div>'
 anchor.after(lab)
 const cv=lab.querySelector('canvas'),c=cv.getContext('2d'),read=lab.querySelector('.pedRead'),slider=lab.querySelector('input'),out=lab.querySelector('label b'),[play,step,reset]=lab.querySelectorAll('button')
 let running=!matchMedia('(prefers-reduced-motion: reduce)').matches,active=false,t=0,turn=0,raf=0,last=0,M
 function refresh(){
 M=model(k,+slider.value);read.textContent=M.m;out.textContent=slider.value
 cv.setAttribute('aria-label',L(en,bm)+' · '+M.A+' / '+M.B+' · '+M.m)
 paint()
 }
 function paint(){
 const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return
 const r=min(devicePixelRatio||1,2)
 if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
 c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,W,H)
 const {a,b,A,B,kind,speed}=M
 const v=+slider.value, mechanical=['belt','fan','load','vfd'].includes(kind),graph=['load','fan'].includes(kind)
 const x=13,w=W-26,span=mechanical?165:188
 const dot=(X,Y,R,color)=>{c.fillStyle=color;c.beginPath();c.arc(X,Y,R,0,tau);c.fill()}
 const line=(x1,y1,x2,y2,color,width=1)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
 const text=(s,X,Y,col,align='left',size=14)=>{c.fillStyle=col;c.font='600 '+size+'px system-ui';c.textAlign=align;c.fillText(s,X,Y)}
 if(graph){
 text(A,x,18,blue);text(B,W-x,18,green,'right')
 for(let i=0;i<=5;i++){line(x,y(i/5),W-x,y(i/5),'#284563');line(x+i*w/5,32,x+i*w/5,134,'#284563')}
 function y(z){return 134-102*z}
 const pos=x+speed*w
 line(pos,30,pos,136,gold)
 for(const [fn,col] of [[a,blue],[b,green]]){for(let i=0;i<100;i++)line(x+i*w/100,y(fn(i/100)),x+(i+1)*w/100,y(fn((i+1)/100)),col,2);dot(pos,y(fn(speed)),4,col)}
 text('0',x,152,'#abcded');text(L('Speed (%)','Kelajuan (%)'),W/2,152,'#abcded','center',13);text('100',W-x,152,'#abcded','right')
 }else{
 for(let i=0;i<=12;i++)line(x+w*i/12,0,x+w*i/12,span,'#193450')
 for(const [j,fn,color,tag] of [[0,a,blue,A],[1,b,green,B]]){
 const h=span/2,Y=z=>h*j+22+(1-z)*(h-27)/2
 for(let i=-1;i<=1;i++)line(x,Y(i),W-x,Y(i),i?'#1d3953':'#48647e')
 text(tag,x,h*j+16,color)
 if(!j)text(L('Slow motion','Gerak perlahan'),W-x,16,'#b6cadf','right',12)
 function curve(fx,col){
 c.beginPath();for(let i=0;i<=600;i++)c.lineTo(x+i*w/600,Y(fx(i/600)))
 c.lineWidth=2;c.strokeStyle=col;c.globalAlpha=.88;c.stroke();c.globalAlpha=1
 
 }
 if(!j&&k==='spwm')curve(z=>tri(z*15),gold)
 curve(fn,color)
 let pos=x+t*w
 line(pos,22+h*j,pos,h*(j+1)-2,'#e0f2ff')
 dot(pos,Y(fn(t)),4,color)
 }
 }
 if(mechanical){
 let cy=203,X=W/2
 if(kind==='belt'){
 c.fillStyle='#344f69';c.fillRect(15,cy+6,W-30,14)
 for(let i=0;i<2;i++){let q=22+i*(W-44);dot(q,cy+13,10,blue);dot(q+5*cos(turn*tau),cy+13+5*sin(turn*tau),3,'#081b2c')}
 for(let i=0;i<3;i++){let q=15+(W-68)*((turn/3+i/3)%1);c.fillStyle='#dfaf78';c.fillRect(q,cy-22,37,28);c.fillStyle='#f5d4a5';c.fillRect(q+15,cy-22,6,28)}
 }else{
 const wheel=(cx,angle,R,col)=>{
 dot(cx,cy,R,'#244763');dot(cx,cy,R-3,'#102840')
 c.save();c.translate(cx,cy);c.rotate(angle)
 for(let j=0;j<6;j++){c.rotate(tau/6);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-8,-R*.7,1,4-R);c.lineTo(10,7-R);c.closePath();c.fill()}
 c.restore();dot(cx,cy,6,'#f9f9fe')
 }
 if(kind==='vfd'){
 wheel(X,turn*tau*.97,31,green)
 for(const [angle,rad,col] of [[turn*tau,35,blue],[turn*tau*.97,24,gold]])dot(X+cos(angle)*rad,cy+sin(angle)*rad,4,col)
 text('nₛ',X-55,cy+4,blue,'right');text('n',X+55,cy+4,gold)
 }else{
 wheel(X,turn*tau,34,green)
 for(let j=0;j<4;j++){let len=(W/2-56)*speed;let offset=(turn*2+j*.33)%1
 line(X+43,cy+j*11-17,X+43+len,cy+j*11-17,'#31567a',2)
 dot(X+43+len*offset,cy+j*11-17,3,blue)}
 text(v+'%',X-50,cy+5,blue,'right')
 }
 }
 }else{
 let detail=''
 switch(k){
 case 'dim':case 'pwm':detail=a(t)?L('LED on','LED menyala'):L('LED off','LED padam');dot(24,215,9,a(t)?'#ff766c':'#593e48');break
 case 'fet':detail='p = '+f(8*b(t))+' W';break
 case 'cap':detail=(abs(b(t)-a(t))<.001?L('Charging','Mengecas'):L('Discharging','Menyahcas'))+' · '+f(12*b(t))+' V';break
 case 'heat':detail=f(120*t,1)+' s  ·  '+f(100*b(t),1)+' °C';break
 case 'solar':detail='P DC = '+v+' W';break
 case 'pair':detail=a(t)?'S1 + S4  ·  +'+v+' V':'S2 + S3  ·  −'+v+' V';break
 case 'dead':detail=a(t)?'S1 ON':b(t)?'S3 ON':L('Both off','Kedua-duanya mati');break
 case 'decay':detail=f(t*50,1)+' ms · '+f(b(t)*2)+' A';break
 case 'half':case 'bridge':case 'drop':case 'scr':detail=b(t)>1e-6?L('Conducting','Mengalir'):L('Blocking','Menyekat');break
 case 'lag':detail=L('Current','Arus')+' · '+(b(t)>=0?'+':'−');break
 case 'ccm':detail='iʟ = '+f(b(t)*3)+' A';break
 case 'boost':case 'invert':case 'buck':detail=a(t)?L('Switch closed','Suis tertutup'):L('Switch open','Suis terbuka');break
 case 'ups':detail=b(t)>0?'+12 V':'−12 V';break
 case 'rms':detail=f(a(t)*34,1)+' V  /  '+f(b(t)*34,1)+' V';break
 case 'spwm':detail=b(t)>0?'+V DC':'−V DC';break
 }
 text(detail,W/2,220,'#f6f9ff','center',W<340?12:14)
 let meter=k==='cap'||k==='heat'||k==='decay'||k==='ccm'
 if(meter){let w0=min(78,W*.13);c.fillStyle='#31516d';c.fillRect(W-w0-14,210,w0,10);c.fillStyle=green;c.fillRect(W-w0-14,210,w0*b(t),10)}
 }
 }
 function advance(dt){t=(t+dt/5)%1;turn+=dt*(k==='control'?M.b(t):M.speed)*.86;paint()}
 function tick(now){if(!active||!running)return;if(now-last>32){advance(last?min(.1,(now-last)/1000):0);last=now}raf=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(raf);last=0;play.innerHTML=running?tr('Pause','Jeda'):tr('Play','Main');if(active){paint();if(running)raf=requestAnimationFrame(tick)}}
 slider.oninput=refresh
 play.onclick=()=>{running=!running;sync()}
 step.onclick=()=>{running=false;advance(.08);sync()}
 reset.onclick=()=>{t=turn=0;slider.value=start;running=false;refresh();sync()}
 new IntersectionObserver(([e])=>{active=e.isIntersecting;sync()}).observe(cv)
 new ResizeObserver(()=>{if(active)paint()}).observe(cv)
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 refresh();sync()
}
})()
