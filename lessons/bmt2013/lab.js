(()=>{
const chapter=document.currentScript.dataset.chapter
const rows=`
11|0|gain|Microphone preamp|Prapenguat mikrofon|A common-emitter stage amplifies a 10 mV peak signal. Compare the peaks and troughs to spot the inversion.|Peringkat pemancar sepunya menguatkan isyarat puncak 10 mV. Bandingkan puncak dan lembah untuk melihat penyongsangan.
12|4|db|Setting the mixer gain|Melaras gandaan pengadun|Double the voltage gain. How many decibels does the channel gain increase?|Gandakan gandaan voltan. Berapa desibelkah pertambahan gandaan saluran?
13|10|bias|Leave room for both peaks|Sediakan ruang untuk kedua-dua puncak|Move the collector bias towards either limit of a 10 V supply. Watch which peak flattens first.|Gerakkan pincang pengumpul ke salah satu had bekalan 10 V. Perhatikan puncak yang mendatar dahulu.
15|0|buffer|Driving a recorder input|Memacu input perakam|An emitter follower isolates the microphone stage. Increase the load resistance and compare the output with the open-circuit voltage.|Pengikut pemancar mengasingkan peringkat mikrofon. Tingkatkan rintangan beban dan bandingkan output dengan voltan litar terbuka.
21|1|loading|Why guitar pickups need a high input resistance|Mengapa pikap gitar memerlukan rintangan input tinggi|Model the pickup as a 10 kΩ source. A low input resistance loads the pickup. Raise it to recover more of the signal.|Modelkan pikap sebagai sumber 10 kΩ. Rintangan input rendah membebankan pikap. Tingkatkannya untuk mendapatkan lebih banyak isyarat.
22|1|gm|From gate voltage to drain current|Daripada voltan get kepada arus salir|A vibrating string creates a 10 mV peak signal. Change transconductance to see the change in drain current around the bias point.|Getaran tali menghasilkan isyarat puncak 10 mV. Ubah transkonduktans untuk melihat perubahan arus salir di sekitar titik pincang.
23|10|cs|Common-source inversion|Penyongsangan punca sepunya|As drain current rises, the drop across the drain resistor rises. The drain voltage falls. Assume gₘ = 2 mS and a bypassed source.|Apabila arus salir meningkat, susutan voltan pada perintang salir meningkat. Voltan salir menurun. Anggap gₘ = 2 mS dan punca dipintas.
24|11|mos|A MOSFET fan switch|Suis MOSFET kipas|Compare gate pulses with the voltage across an ideal switched fan load. Longer pulses raise the average voltage.|Bandingkan denyut get dengan voltan merentasi beban kipas bersuis ideal. Denyut lebih panjang meningkatkan voltan purata.
25|1|buffer|A guitar pedal buffer|Penimbal pedal gitar|Use a source follower to drive a cable. Model its output resistance as 100 Ω and vary the load.|Gunakan pengikut punca untuk memacu kabel. Modelkan rintangan output sebagai 100 Ω dan ubah beban.
41|2|watts|Power delivered to a speaker|Kuasa kepada pembesar suara|Treat the speaker as an 8 Ω resistor. Double the peak voltage and compare the average power. Instantaneous power peaks twice per cycle.|Anggap pembesar suara sebagai perintang 8 Ω. Gandakan voltan puncak dan bandingkan kuasa purata. Kuasa seketika memuncak dua kali setiap kitaran.
42|2|classa|Keeping one transistor on|Mengekalkan pengaliran satu transistor|The signal changes collector current by ±40 mA. Reduce the standing current until part of the cycle reaches cut-off.|Isyarat mengubah arus pengumpul sebanyak ±40 mA. Kurangkan arus pincang sehingga sebahagian kitaran mencapai takat penggalan.
43|2|cross|Crossover distortion in a speaker|Herotan lintasan sifar|Follow the handover between the two output devices. Increase the bias towards class AB to close the gap around zero.|Ikuti pertukaran antara dua peranti output. Tingkatkan pincang ke arah kelas AB untuk mengecilkan jurang di sekitar sifar.
44|8|classc|Tuned radio stage|Peringkat radio tertala|Short current pulses replenish energy in a tuned circuit. Compare the pulses with the sinusoidal voltage selected by the tank.|Denyut arus pendek menambah tenaga dalam litar tertala. Bandingkan denyut dengan voltan sinus yang dipilih oleh litar tangki.
45|10|clip|Diagnose a clipped signal|Kenal pasti isyarat terpotong|An amplifier can swing to ±5 V. Increase the requested output until the peaks flatten. Reducing the drive restores the sine wave.|Ayunan penguat terhad kepada ±5 V. Tingkatkan output yang diminta sehingga puncak mendatar. Kurangkan pacuan untuk memulihkan gelombang sinus.
51|3|scale|From a load cell to a display|Daripada sel beban kepada paparan|A scale sensor delivers 2 mV per kilogram. An ideal differential stage multiplies the slowly varying signal by 100 before conversion.|Penderia penimbang menghasilkan 2 mV setiap kilogram. Peringkat pembezaan unggul menggandakan isyarat perlahan itu 100 kali sebelum penukaran.
52|4|feedback|Stabilising a mixer channel|Menstabilkan saluran pengadun|Feed a fraction β of the output back to the inverting input. With open-loop gain 100, compare the output and the returned signal for a 10 mV peak input.|Suap balik sebahagian β daripada output ke input menyongsang. Dengan gandaan gelung terbuka 100, bandingkan output dan isyarat suap balik bagi input puncak 10 mV.
54|10|lp|Bandwidth on the bench|Lebar jalur di makmal|Test a single-pole amplifier with a 1 kHz corner. Watch the amplitude and delay as the test tone rises.|Uji penguat satu kutub dengan frekuensi penjuru 1 kHz. Perhatikan amplitud dan lengah apabila frekuensi nada ujian meningkat.
55|11|cmp|Temperature-controlled fan|Kipas terkawal suhu|The sensor voltage rises and falls. Set the threshold and see when a comparator commands the fan to run.|Voltan penderia naik dan turun. Tetapkan ambang dan lihat bila pembanding mengarahkan kipas berputar.
56|4|mix|Mixing two audio tracks|Mencampur dua trek audio|An inverting summer combines a low tone with a higher tone. Change the contribution of the second channel.|Penjumlah menyongsang menggabungkan nada rendah dan tinggi. Ubah sumbangan saluran kedua.
57|10|int|Turning a square wave into a triangle|Menukar gelombang segi empat kepada segi tiga|An ideal inverting integrator receives a ±1 V square wave at 1 kHz. Increase RC and watch the slope decrease.|Pengamir menyongsang unggul menerima gelombang segi empat ±1 V pada 1 kHz. Tingkatkan RC dan lihat kecerunan berkurang.
71|5|loop|Starting a quartz clock|Memulakan jam kuarza|A watch needs sustained oscillation. This simplified model multiplies a small disturbance each cycle. Compare loop gains below and above unity.|Jam memerlukan ayunan berterusan. Model ringkas ini menggandakan gangguan kecil setiap kitaran. Bandingkan gandaan gelung di bawah dan di atas satu.
72|10|wien|Audio test generator|Penjana ujian audio|A Wien bridge produces a test tone. Both capacitors are 10 nF. Change both resistors together and compare the number of cycles in 2 ms.|Jambatan Wien menghasilkan nada ujian. Kedua-dua kapasitor ialah 10 nF. Ubah kedua-dua perintang serentak dan bandingkan bilangan kitaran dalam 2 ms.
73|10|phase|Closing the phase loop|Melengkapkan gelung fasa|The amplifier inverts the signal. Adjust the RC network phase until the returned waveform aligns with the start. Sustained oscillation also needs unity loop magnitude.|Penguat menyongsangkan isyarat. Laraskan fasa rangkaian RC sehingga gelombang suap balik sejajar dengan isyarat asal. Ayunan berterusan juga memerlukan magnitud gelung satu.
74|8|lc|Tuning a radio oscillator|Menala pengayun radio|With L = 100 µH, increase capacitance. Watch how the resonant frequency falls as the period grows.|Dengan L = 100 µH, tingkatkan kapasitans. Perhatikan frekuensi resonans menurun apabila tempoh meningkat.
75|9|relax|Charging to a threshold|Mengecas hingga nilai ambang|Follow the capacitor between one third and two thirds of the supply. Each threshold crossing reverses the charge direction.|Ikuti voltan kapasitor antara satu pertiga dan dua pertiga bekalan. Setiap lintasan ambang membalikkan arah pengecasan.
76|9|timer|A flashing LED with a 555|LED berkelip dengan 555|The LED is driven high while the capacitor charges. Keep Rₐ at 10 kΩ and C at 10 µF. Increase Rᵦ to slow the flashes.|LED menyala semasa kapasitor dicas. Kekalkan Rₐ pada 10 kΩ dan C pada 10 µF. Tingkatkan Rᵦ untuk memperlahankan kelipan.
81|4|lp|Removing high-frequency hiss|Mengurangkan desis frekuensi tinggi|Sweep a test tone through a first-order low-pass stage. At 1 kHz the amplitude is about 71% of its low-frequency value.|Ubah frekuensi nada ujian melalui peringkat lulus rendah tertib pertama. Pada 1 kHz amplitudnya kira-kira 71% daripada nilai frekuensi rendah.
82|10|step|A sudden change in level|Perubahan aras mendadak|Compare a step input with a second-order response. Reduce the damping ratio and look for overshoot and ringing.|Bandingkan input langkah dengan sambutan tertib kedua. Kurangkan nisbah redaman dan perhatikan lajakan serta ayunan.
83|0|hp|Cutting microphone rumble|Mengurangkan deruman mikrofon|A second-order Butterworth high-pass stage has a 100 Hz corner. Compare a 40 Hz vibration with a 300 Hz voice component.|Peringkat lulus tinggi Butterworth tertib kedua mempunyai frekuensi penjuru 100 Hz. Bandingkan getaran 40 Hz dengan komponen suara 300 Hz.
84|8|bp|Selecting a radio tone|Memilih nada radio|A band-pass stage selects a 1 kHz tone. Sweep past the centre frequency and compare both sides of the passband.|Peringkat jalur lulus memilih nada 1 kHz. Ubah frekuensi merentasi pusat dan bandingkan kedua-dua sisi jalur lulus.
85|4|notch|Rejecting mains hum|Menyingkirkan dengung bekalan|A narrow notch suppresses 50 Hz hum. Move just above or below 50 Hz to see what remains.|Takuk sempit menindas dengung 50 Hz. Ubah frekuensi sedikit melebihi atau kurang daripada 50 Hz untuk melihat baki isyarat.
86|10|lp|Reading two scope channels|Membaca dua saluran osiloskop|Use equal vertical scales. Find the frequency where the output peak is 0.707 times the input peak. Check the gain in dB.|Gunakan skala menegak sama. Cari frekuensi apabila puncak output ialah 0.707 kali puncak input. Semak gandaan dalam dB.
91|6|adc|Recording a voice|Merakam suara|The recorder samples the microphone voltage. Compare the smooth test tone with the stored levels, then change the bit depth.|Perakam menyampel voltan mikrofon. Bandingkan nada ujian licin dengan aras tersimpan, kemudian ubah bilangan bit.
92|3|bits|Small weight changes|Perubahan berat kecil|A scale maps 0 to 1 kg onto the ADC input range. Increase resolution to distinguish smaller changes in mass.|Penimbang memetakan 0 hingga 1 kg kepada julat input ADC. Tingkatkan resolusi untuk membezakan perubahan jisim yang lebih kecil.
93|6|alias|When a recording changes pitch|Apabila pic rakaman berubah|Sample a 1 kHz tone. Below 2 kHz a different, slower wave can fit the same samples. The dots mark the actual samples.|Sampel nada 1 kHz. Di bawah 2 kHz, gelombang lebih perlahan boleh melalui titik sampel yang sama. Titik menunjukkan sampel sebenar.
94|7|dac|Playing music through earphones|Memainkan muzik melalui fon telinga|A 4-bit DAC holds each code as a voltage. Compare the steps with the output of a smoothing RC stage before the headphone amplifier.|DAC 4 bit mengekalkan setiap kod sebagai voltan. Bandingkan tangga dengan output peringkat pelicin RC sebelum penguat fon telinga.
95|3|ramp|Counting up to the sensor voltage|Mengira sehingga voltan penderia|An ideal 4-bit counter tries one code at a time. It stops when the DAC first reaches or exceeds the input. Increase the voltage and count the trials.|Pembilang 4 bit mencuba satu kod pada satu masa. Ia berhenti apabila DAC mencapai atau melebihi input. Tingkatkan voltan dan kira percubaan.
96|6|sar|One decision per bit|Satu keputusan setiap bit|The 4-bit SAR tests the largest bit first. Keep each trial at or below the input and clear any bit that overshoots. Pause and step through the decisions.|SAR 4 bit menguji bit terbesar dahulu. Kekalkan percubaan pada atau di bawah input dan kosongkan bit yang melebihinya. Jeda dan teliti setiap keputusan.
97|10|flash|Seven comparators in parallel|Tujuh pembanding selari|A 3-bit flash ADC compares the input with seven thresholds at once. Count the thresholds reached as the input rises.|ADC kilat 3 bit membandingkan input dengan tujuh ambang serentak. Kira ambang yang dicapai apabila input meningkat.
98|6|hold|Freezing a moving signal|Mengekalkan isyarat berubah|A recorder holds each sampled voltage while conversion takes place. Reduce the sample rate to lengthen each flat interval.|Perakam mengekalkan setiap voltan sampel semasa penukaran. Kurangkan kadar pensampelan untuk memanjangkan selang mendatar.
`.trim().split('\n').map(s=>s.split('|')).filter(r=>r[0][0]===chapter)
const {sin,cos,PI,abs,exp,log,sqrt,round,floor,min,max,log10}=Math, tau=2*PI
const L=(en,bm)=>document.body.classList.contains('en')?en:bm
const wave=x=>sin(tau*3*x),clip=(v,a=-1,b=1)=>min(b,max(a,v)),bin=(a,n)=>a.toString(2).padStart(n,'0')
const controls={
gain:['|Aᵥ|',1,50,25],db:['|Aᵥ|',1,20,4],bias:['VᴄQ (V)',1,9,7],buffer:['Rʟ (Ω)',50,2000,400,50],loading:['Rᵢₙ (kΩ)',1,200,10],gm:['gₘ (mS)',1,10,4],cs:['Rᴅ (kΩ)',1,10,6],mos:['D (%)',10,90,55,5],watts:['Vpk (V)',1,12,8],classa:['IᴄQ (mA)',0,80,50],cross:['Vbias / VBE (%)',0,100,15],classc:['θ (°)',20,170,90,5],clip:['Vpk (V)',1,10,7],scale:['kg',1,10,6],feedback:['β (%)',1,50,9],cmp:['Vref (V)',0,5,2.5,.1],mix:['|A₂|',0,2,1,.1],int:['RC (ms)',.25,2,.5,.05],loop:['|Aβ|',.6,1.8,1.45,.05],wien:['R (kΩ)',5,30,10],phase:['φ (°)',0,360,120,10],lc:['C (pF)',50,500,200,10],relax:['RC (ms)',1,10,4],timer:['Rᵦ (kΩ)',10,100,47],lp:['f (Hz)',100,4000,1000,50],step:['ζ',.1,.95,.3,.05],hp:['f (Hz)',10,400,40,5],bp:['f (Hz)',100,2000,900,25],notch:['f (Hz)',40,60,50,.5],adc:['bits',2,8,3],bits:['bits',2,12,4],alias:['fₛ (Hz)',1200,6000,1500,100],dac:['RC (µs)',10,250,60,5],ramp:['Vᵢₙ (V)',.1,3.75,2.6,.05],sar:['Vᵢₙ (V)',.1,3.95,2.6,.05],flash:['Vᵢₙ (V)',0,3.95,2.6,.05],hold:['fₛ (kHz)',2,16,6]}
function model(k,v,t){
 let a=wave,b=wave,A='Vᵢₙ',B='Vₒᵤₜ',m='',samples=0,steps=60,duration=5,led=false
 const f=(x,n=2)=>x.toFixed(n),gain=g=>'Aᵥ = '+f(g)+'  ·  '+(g?f(20*log10(abs(g)),1):'−∞')+' dB'
 switch(k){
 case 'gain':case 'db':case 'cs':{
 let g=k==='cs'?-2*v:k==='gain'?-v:v
 a=x=>wave(x)*.2;b=x=>g*wave(x)/(k==='gain'?50:20)
 A='10 mV pk';B=10*abs(g)+' mV pk';m=gain(g);break}
 case 'bias':a=x=>.8*wave(x);b=x=>clip((v-5)/5-.8*wave(x));A='AC';B='Vᴄ (0–10 V)';m='Vᴄ = '+f(5+5*b(t))+' V';break
 case 'loading':case 'buffer':{let g=v/(v+(k==='loading'?10:100));b=x=>wave(x)*g;m=gain(g);break}
 case 'gm':b=x=>v*.1*wave(x);A='10 mV pk';B='ΔIᴅ';m='ΔIᴅ = '+f(10*v*wave(t),1)+' µA';break
 case 'mos':a=b=x=>(3*x%1<v/100?1:-1);A='Vɢ (0–5 V)';B='Vʟ (0–12 V)';m='Vavg = '+f(.12*v)+' V';break
 case 'watts':a=x=>v*wave(x)/12;b=x=>a(x)**2;A='Vʟ';B='Pʟ';m='Pavg = '+f(v*v/16)+' W   ·   p = '+f(v*v*wave(t)**2/8)+' W';break
 case 'classa':b=x=>max(0,v+40*wave(x))/120;B='Iᴄ';m='Iᴄ = '+f(120*b(t),1)+' mA';break
 case 'cross':b=x=>Math.sign(wave(x))*max(0,abs(wave(x))-.35*(1-v/100));m='±'+f(.7*(1-v/100))+' V '+L('dead zone','zon mati');break
 case 'classc':a=x=>max(0,wave(x)-cos(v*PI/360))/(1-cos(v*PI/360));A='Iᴄ';B='V · AC';m=f(100*v/360,1)+'% '+L('conduction','pengaliran');break
 case 'clip':a=x=>wave(x)*v/10;b=x=>clip(a(x),-.5,.5);A=L('Target','Sasaran');m='Vₒᵤₜ = '+f(b(t)*10)+' V';break
 case 'scale':a=b=x=>v/10*(.5-.5*cos(tau*x));A='0–20 mV';B='0–2 V';m=f(a(t)*10)+' kg  ·  '+f(a(t)*20)+' mV  ·  '+f(b(t)*2)+' V';break
 case 'feedback':{let g=100/(1+v);a=x=>g*wave(x)/50;b=x=>g*v/100*wave(x);A='Vₒᵤₜ (±500 mV)';B='Vfb (±10 mV)';m=gain(g);break}
 case 'cmp':b=x=>wave(x)>v/2.5-1?1:-1;A='0–5 V';B='0 / 5 V';m='Vᵢₙ = '+f(2.5*(1+wave(t)))+' V  ·  Vₒᵤₜ = '+(b(t)>0?5:0)+' V';break
 case 'mix':a=x=>wave(x)/3;b=x=>-a(x)-v*wave(3*x)/3;A='V₁';m='Vₒᵤₜ = −(V₁ + '+v+' V₂)';break
 case 'int':a=x=>3*x%1<.5?1:-1;b=x=>(abs(3*x%1-.5)-.25)/v;m='|dV/dt| = '+f(1/v)+' V/ms';break
 case 'loop':a=x=>.12*sin(16*PI*x);b=x=>a(x)*min(8,v**(8*x));A=L('Seed','Awal');B=L('Response','Sambutan');m=v===1?L('Sustained','Kekal'):v>1?L('Grows to the amplitude limit','Meningkat hingga had amplitud'):L('Decays','Menyusut');break
 case 'wien':case 'lc':{let hz=k==='wien'?1/(tau*v*1e-5):1/(tau*sqrt(1e-4*v*1e-12)),span=k==='wien'?.002:4e-6
 a=x=>sin(tau*span*hz*x);b=x=>a(x)>=0?1:-1;A='Vₒₛ꜀';B=L('Zero crossing','Lintasan sifar');m=f(hz/1000,3)+' kHz  ·  '+(k==='wien'?'2 ms':'4 µs');break}
 case 'phase':b=x=>-wave(x+v/1080);B=L('Returned','Suap balik');m='Σφ = '+(180+v)+'°';break
 case 'timer':case 'relax':{let h=k==='timer'?(10+v)/(10+2*v):.5,period=log(2)*(k==='timer'?(10+2*v)*.01:2*v*.001)
 a=x=>{let z=3*x%1;return z<h?1-4/3*2**(-z/h):4/3*2**(-(z-h)/(1-h))-1};b=x=>3*x%1<h?1:-1;A='Vᴄ';B='OUT';m='f = '+f(1/period)+' Hz  ·  D = '+f(100*h,1)+'%';led=b(t)>0;break}
 case 'step':{let r=sqrt(1-v*v);a=x=>x<.08?0:.56;b=x=>{let z=max(0,x-.08)*18;return .56*(1-exp(-v*z)*(cos(r*z)+v/r*sin(r*z)))};m=L('Overshoot ','Lajakan ')+f(100*exp(-PI*v/r),1)+'%';break}
 case 'lp':case 'hp':case 'bp':case 'notch':{
 let r=v/(k==='notch'?50:k==='hp'?100:1000),q=k==='notch'?10:k==='bp'?4:Math.SQRT1_2
 let re=k==='lp'?1:1-r*r,im=k==='lp'?r:r/q,u=k==='hp'?-r*r:k==='bp'?0:k==='notch'?re:1,w=k==='bp'?im:0
 let mag=Math.hypot(u,w)/Math.hypot(re,im),ph=Math.atan2(w,u)-Math.atan2(im,re)
 b=x=>mag*sin(tau*3*x+ph);m=gain(mag)+'  ·  '+f(3000/v,2)+' ms';break}
 case 'adc':case 'bits':case 'hold':case 'alias':case 'dac':{
 let n=2**v,N=k==='alias'?3*v/1000:k==='hold'?3*v:k==='bits'?64:30
 let raw=x=>k==='bits'?.95*x:.5+.46*wave(x),sample=x=>raw(floor(x*N+1e-9)/N)
 a=x=>2*raw(x)-1;b=x=>2*floor(sample(x)*n)/n-1;samples=N
 if(k==='alias'){let hz=1000-round(1000/v)*v;b=x=>.92*wave(x*hz/1000);B=L('Apparent','Ketara');m='f = 1000 Hz  ·  |fₐ| = '+abs(hz)+' Hz'}
 else if(k==='hold'){b=x=>2*sample(x)-1;m='Tₛ = '+f(1000/v,1)+' µs'}
 else if(k==='dac'){a=x=>2*floor(sample(x)*16)/16-1;let y=[a(0)];for(let i=1;i<=600;i++)y.push(y[i-1]+(a((i-1)/600)-y[i-1])*(1-exp(-5/v)));b=x=>y[round(x*600)];A='DAC';B='RC';samples=0;m='fₛ = 10 kHz  ·  '+bin(floor(sample(t)*16),4)}
 else {B=L('Code','Kod');m=bin(floor(sample(t)*n),v)+'  ·  1 LSB = '+f((k==='bits'?1000:4000)/n,3)+(k==='bits'?' g':' mV')}
 break}
 case 'flash':case 'ramp':case 'sar':{
 a=x=>v/2-1;A='Vᵢₙ';B='DAC';let trials=[],code=0
 if(k==='flash'){let count=floor(v*2);A='Vᵢₙ';B='C₁–C₇';b=x=>floor(x*7)<count?.85:-.85;m='C₁…C₇   '+'1'.repeat(count)+'0'.repeat(7-count)+'  ·  '+bin(count,3);break}
 if(k==='ramp'){for(let j=0;j<=Math.ceil(v*4-1e-8);j++)trials.push(j);code=trials.at(-1)}
 else for(let bit of [8,4,2,1]){let test=code+bit;trials.push(test);if(test<=4*v)code=test}
 trials.push(code);steps=trials.length;duration=steps*1.1
 let at=x=>trials[min(steps-1,floor(x*steps+1e-7))]
 b=x=>at(x)/8-1;let last=t*steps>=steps-1-1e-7
 m=bin(at(t),4)+'  ·  '+f(at(t)/4)+' V  ·  '+(last?L('Final','Akhir'):k==='ramp'?(at(t)/4>=v?L('Stop','Henti'):L('Count','Kira')):at(t)/4<=v?L('Keep','Kekal'):L('Clear','Kosongkan'));break}
 }
 return {a,b,A,B,m,samples,steps,duration,led}
}
const pair=(e,b)=>'<span class="en">'+e+'</span><span class="bm">'+b+'</span>'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
for(const [id,pic,k,title,bm,info,ms] of rows){
 const reference=['adc','sar','flash','ramp'].includes(k)?' · Vref = 4 V':''
 const sec=document.querySelector('.sec[data-t="'+id[1]+'"]')
 const lab=document.createElement('article')
 const [label,lo,hi,val,inc=1]=controls[k]
 lab.className='bmt-lab'
 lab.innerHTML='<div class="bmt-intro"><img loading="lazy" src="../gear'+pic+'.webp" alt=""><div><small>'+pair('IN PRACTICE','APLIKASI')+reference+'</small><h3>'+pair(title,bm)+'</h3><p>'+pair(info,ms)+'</p></div></div><div class="bmt-screen"><canvas role="img"></canvas><div class="bmt-read"></div></div><div class="bmt-panel"><label><span>'+label+'</span><input type="range" min="'+lo+'" max="'+hi+'" step="'+inc+'" value="'+val+'"><strong></strong></label><div class="bmt-tools"><button type="button"></button><button type="button">'+pair('Step','Langkah')+'</button><button type="button">'+pair('Reset','Set semula')+'</button></div></div>'
 const first=sec.querySelector('h2')
 let anchor=first
 while(anchor.nextElementSibling?.matches('p.en,p.bm'))anchor=anchor.nextElementSibling
 anchor.after(lab)
 const cv=lab.querySelector('canvas'),ctx=cv.getContext('2d'),slider=lab.querySelector('input'),value=lab.querySelector('strong'),read=lab.querySelector('.bmt-read'),[play,step,reset]=lab.querySelectorAll('button')
 let t=0,running=!reduced,active=false,frame=0,last=0
 const setPlay=()=>play.innerHTML=running?pair('Pause','Jeda'):pair('Play','Main')
 function paint(){
 const W=cv.clientWidth,H=cv.clientHeight
 if(!W||!H)return
 const d=min(2,devicePixelRatio||1)
 if(cv.width!==round(W*d)||cv.height!==round(H*d)){cv.width=round(W*d);cv.height=round(H*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H)
 const {a,b,A,B,m,samples,led}=model(k,+slider.value,t)
 if(read.textContent!==m)read.textContent=m
 value.textContent=slider.value
 const left=14,width=W-28,mid=H/2,amp=(mid-30)/2
 const line=(x,y,u,v,color)=>{ctx.strokeStyle=color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()}
 const dot=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
 for(let i=0;i<=12;i++)line(left+width*i/12,0,left+width*i/12,H,'#1b344f')
 for(let j=0;j<2;j++){
 const signal=j?b:a,y=mid*j+mid/2+9,c=j?'#63f2c4':'#7dc6ff'
 for(let l=-1;l<=1;l++)line(left,y+l*amp,W-left,y+l*amp,l?'#1b344f':'#456380')
 ctx.font='bold 14px system-ui';ctx.fillStyle=c;ctx.fillText(j?B:A,left,mid*j+17)
 if(!j){ctx.textAlign='right';ctx.fillStyle='#bcd0e6';ctx.font='12px system-ui';ctx.fillText(L('Slow motion','Gerak perlahan'),W-left,17);ctx.textAlign='left'}
 if(j&&['timer','relax','cmp','mos'].includes(k))dot(W-26,mid+14,6,(led||b(t)>0)?'#ff756e':'#4a5466')
 const Y=x=>y-amp*signal(x)
 ctx.beginPath()
 for(let i=0;i<=600;i++){let x=i/600;ctx.lineTo(left+x*width,Y(x))}
 ctx.lineWidth=2;ctx.strokeStyle=c;ctx.globalAlpha=.43;ctx.stroke();ctx.globalAlpha=1
 ctx.save();ctx.beginPath();ctx.rect(left,mid*j,width*t,mid);ctx.clip();ctx.beginPath()
 for(let i=0;i<=600*t;i++){let x=i/600;ctx.lineTo(left+x*width,Y(x))}
 ctx.stroke();ctx.restore()
 if(j&&k==='flash')for(let i=0;i<7;i++)dot(left+(i+.5)*width/7,y,5,b((i+.5)/7)>0?'#ffce77':'#647892')
 if(!j&&samples)for(let i=0;i<=samples;i++)dot(left+i*width/samples,Y(i/samples),samples>40?2:3,'#ffcf79')
 line(left+width*t,mid*j+22,left+width*t,mid*(j+1)-4,'#f0f7ffa6')
 dot(left+width*t,Y(t),4,c)
 }
 cv.setAttribute('aria-label',L(title,bm)+' · '+A+' / '+B)
 }
 function tick(now){
 frame=0
 if(!active||!running)return
 if(!last||now-last>=32){
 if(last)t=(t+min(100,now-last)/1000/model(k,+slider.value,t).duration)%1
 last=now;paint()
 }
 frame=requestAnimationFrame(tick)
 }
 function sync(){cancelAnimationFrame(frame);last=0;setPlay();if(active){paint();if(running)frame=requestAnimationFrame(tick)}}
 play.onclick=()=>{running=!running;sync()}
 step.onclick=()=>{running=false;let n=model(k,+slider.value,t).steps;t=((floor(t*n+1e-6)+1)%n)/n;sync()}
 reset.onclick=()=>{slider.value=val;running=false;t=0;sync()}
 slider.oninput=()=>{if(['sar','ramp'].includes(k))t=0;paint()}
 new IntersectionObserver(([e])=>{active=e.isIntersecting;sync()}).observe(lab)
 new ResizeObserver(()=>{if(active)paint()}).observe(cv)
 new MutationObserver(()=>{if(active)paint()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 setPlay()
}
})()
