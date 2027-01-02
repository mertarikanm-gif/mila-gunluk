/* Mila Quiz — Matematik (2. sınıf), 4 seviye. Çok adımlı problemler quiz-ek.js'te. Türkçe ve İngilizce yakında:
   İngilizce: Amaze Level 2 kitabına göre Ünite 1–9 (quiz-en.js).
   Soru türleri: şıklı, sayı tuşlu (+sesli cevap), eşleştirme (çizgi), boyama, bloklarla sayı, karşılaştırma.
   Her soruda: sesli okuma, karalama tahtası. Sonuçlar cihazda (localStorage 'mila-quiz'). */
(function(){
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- drawings ---------- */
const SH={
 dprizma:(c)=>`<svg viewBox="0 0 120 100"><path d="M8 44 L90 44 L90 80 L8 80Z" fill="${c||'#FFD9A8'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/><path d="M8 44 L26 28 L108 28 L90 44Z" fill="${c?shade(c,.15):'#FFE9C7'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/><path d="M90 44 L108 28 L108 64 L90 80Z" fill="${c?shade(c,-.15):'#F2C48A'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/></svg>`,
 kup:(c)=>`<svg viewBox="0 0 120 100"><path d="M28 34 L72 34 L72 78 L28 78Z" fill="${c||'#BFE3FF'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/><path d="M28 34 L48 16 L92 16 L72 34Z" fill="${c?shade(c,.15):'#DDF0FF'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/><path d="M72 34 L92 16 L92 60 L72 78Z" fill="${c?shade(c,-.15):'#93CBF2'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/></svg>`,
 uprizma:(c)=>`<svg viewBox="0 0 120 100"><path d="M14 84 L46 30 L78 84Z" fill="${c||'#C9F0C9'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/><path d="M46 30 L80 14 L110 66 L78 84Z" fill="${c?shade(c,-.12):'#9FDCA0'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/></svg>`,
 silindir:(c)=>`<svg viewBox="0 0 120 100"><path d="M28 22 L28 78 A32 11 0 0 0 92 78 L92 22" fill="${c||'#E6DFF6'}" stroke="#3B2430" stroke-width="3"/><ellipse cx="60" cy="22" rx="32" ry="11" fill="${c?shade(c,.15):'#F3EEFF'}" stroke="#3B2430" stroke-width="3"/></svg>`,
 kure:(c)=>`<svg viewBox="0 0 120 100"><circle cx="60" cy="50" r="38" fill="${c||'#FFC9D6'}" stroke="#3B2430" stroke-width="3"/><path d="M22 50 A38 12 0 0 0 98 50" fill="none" stroke="#3B2430" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/><circle cx="46" cy="36" r="8" fill="#fff" opacity=".6"/></svg>`
};
const SHNAME={dprizma:'dikdörtgen prizma',kup:'küp',uprizma:'üçgen prizma',silindir:'silindir',kure:'küre'};
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return '#'+[f(r),f(g),f(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const OBJ={
 cadir:{s:'uprizma',n:'çadır',svg:`<svg viewBox="0 0 120 100"><path d="M10 86 L50 22 L90 86Z" fill="#F2A33A" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/><path d="M50 22 L82 12 L114 70 L90 86Z" fill="#D9862A" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/><path d="M50 86 L50 50 L62 86Z" fill="#7A4A12"/></svg>`},
 kitap:{s:'dprizma',n:'kitap',svg:`<svg viewBox="0 0 120 100"><path d="M18 40 L84 40 L84 80 L18 80Z" fill="#3D8BC8" stroke="#3B2430" stroke-width="3"/><path d="M18 40 L38 26 L104 26 L84 40Z" fill="#fff" stroke="#3B2430" stroke-width="3"/><path d="M84 40 L104 26 L104 66 L84 80Z" fill="#F3EEDC" stroke="#3B2430" stroke-width="3"/><path d="M88 44 L100 35 M88 52 L100 43 M88 60 L100 51" stroke="#C9BFA0" stroke-width="2"/></svg>`},
 zar:{s:'kup',n:'zar',svg:`<svg viewBox="0 0 120 100"><path d="M28 34 L72 34 L72 78 L28 78Z" fill="#fff" stroke="#3B2430" stroke-width="3"/><path d="M28 34 L48 16 L92 16 L72 34Z" fill="#F4F4F4" stroke="#3B2430" stroke-width="3"/><path d="M72 34 L92 16 L92 60 L72 78Z" fill="#E2E2E2" stroke="#3B2430" stroke-width="3"/><circle cx="40" cy="46" r="4"/><circle cx="50" cy="56" r="4"/><circle cx="60" cy="66" r="4"/><circle cx="60" cy="25" r="3.5"/><circle cx="82" cy="40" r="3.5"/><circle cx="82" cy="56" r="3.5"/></svg>`},
 kutu:{s:'silindir',n:'meyve suyu kutusu',svg:`<svg viewBox="0 0 120 100"><path d="M36 18 L36 82 A24 8 0 0 0 84 82 L84 18" fill="#E8435A" stroke="#3B2430" stroke-width="3"/><ellipse cx="60" cy="18" rx="24" ry="8" fill="#DADADA" stroke="#3B2430" stroke-width="3"/><path d="M36 44 L84 44 L84 60 L36 60Z" fill="#fff" opacity=".85"/><circle cx="60" cy="52" r="5" fill="#F2A33A"/></svg>`},
 top:{s:'kure',n:'top',svg:`<svg viewBox="0 0 120 100"><circle cx="60" cy="50" r="38" fill="#FFD84D" stroke="#3B2430" stroke-width="3"/><path d="M22 50 Q60 30 98 50 M60 12 Q42 50 60 88" fill="none" stroke="#E8435A" stroke-width="5"/></svg>`}
};
function blocks(t,o,small){const rod=`<svg viewBox="0 0 20 104" class="rod"><g>${Array.from({length:10},(_,i)=>`<rect x="2" y="${2+i*10}" width="16" height="10" fill="#3D8BC8" stroke="#1F5A8C" stroke-width="1.5"/>`).join('')}</g></svg>`;
  const cube=`<svg viewBox="0 0 20 20" class="cube"><rect x="2" y="2" width="16" height="16" fill="#F2A33A" stroke="#A86812" stroke-width="1.5"/></svg>`;
  return `<div class="qz-blocks${small?' sm':''}"><div class="tens">${rod.repeat(t)}</div><div class="ones">${cube.repeat(o)}</div></div>`}

/* ---------- question generators ---------- */
function mcFrom(ans,spread){const s=new Set([ans]);let guard=0;while(s.size<4&&guard++<50){const d=pick([1,2,10,-1,-2,-10,9,11,-9,-11,3,-3]);const v=ans+d*(spread||1);if(v>=0&&v<=100)s.add(v)}return shuffle([...s])}
function opts(ans,c){const s=[ans];c.forEach(v=>{if(v>=0&&s.indexOf(v)<0&&s.length<4)s.push(v)});let k=1;while(s.length<4){const v=ans+k;if(s.indexOf(v)<0)s.push(v);k=k>0?-k:-k+1}return shuffle(s)}
const MODE=()=>pick(['mc','pad','pad']);
function gToplama(){let a,b;if(Math.random()<.5){a=R(1,8)*10+R(0,5);b=R(1,4)*10+R(0,4)}else{a=R(15,59);b=R(12,40)}if(a+b>100)b=100-a-R(0,5);const ans=a+b;
  return{topic:'Toplama',text:`${a} + ${b} = ?`,say:`${a} artı ${b} kaç eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans)}}
function gCikarma(){let a=R(30,99),b=R(11,a-5);if(Math.random()<.5){b=R(1,Math.floor(a/10))*10;}const ans=a-b;
  return{topic:'Çıkarma',text:`${a} − ${b} = ?`,say:`${a} eksi ${b} kaç eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans)}}
function gEksik(o){const op=o||pick(['+','-']);let a,b,c;if(op==='+'){a=R(12,60);b=R(10,99-a);c=a+b;return{topic:'Toplama',text:`${a} + ▢ = ${c}`,say:`${a} artı kaç ${c} eder?`,big:true,type:'pad',answer:b}}
  a=R(40,99);b=R(10,a-10);c=a-b;return{topic:'Çıkarma',text:`${a} − ▢ = ${c}`,say:`${a} eksi kaç ${c} eder?`,big:true,type:'pad',answer:b}}
const PROB=[
 ()=>{const a=R(12,45),b=R(10,40);return{t:`Mila'nın ${a} boyası var. Annesi ${b} boya daha aldı. Mila'nın kaç boyası oldu?`,op:'+',ans:a+b}},
 ()=>{const a=R(30,80),b=R(10,a-8);return{t:`Mila'nın ${a} boncuğu var. ${b} tanesini bilekliğe taktı. Kaç boncuğu kaldı?`,op:'-',ans:a-b}},
 ()=>{const a=R(10,40),b=R(5,30);return{t:`Arya ${a} sayfa kitap okudu. Mila ondan ${b} sayfa fazla okudu. Mila kaç sayfa okudu?`,op:'+',ans:a+b}},
 ()=>{const a=R(20,32),b=R(8,a-6);return{t:`Sınıfta ${a} öğrenci var. ${b} tanesi kız. Sınıfta kaç erkek öğrenci var?`,op:'-',ans:a-b}},
 ()=>{const a=R(10,45),b=R(10,45);return{t:`Bir kutuda ${a} kırmızı ve ${b} mavi kalem var. Kutuda toplam kaç kalem var?`,op:'+',ans:a+b}},
 ()=>{const a=R(40,95),b=R(12,a-10);return{t:`Mila ${a} lira biriktirdi. ${b} liralık bir kitap aldı. Kaç lirası kaldı?`,op:'-',ans:a-b}},
 ()=>{const a=R(20,50),b=R(5,15),c=R(5,20);return{t:`Otobüste ${a} yolcu vardı. Durakta ${b} yolcu indi, ${c} yolcu bindi. Otobüste kaç yolcu oldu?`,op:'x',ans:a-b+c}},
 ()=>{const a=R(25,70),b=R(10,a-10);return{t:`Ağaçta ${a} elma vardı. Rüzgârda ${b} tanesi düştü. Ağaçta kaç elma kaldı?`,op:'-',ans:a-b}},
 ()=>{const a=R(15,40),b=R(15,40);return{t:`Bahçede ${a} lale ve ${b} papatya var. Bahçede toplam kaç çiçek var?`,op:'+',ans:a+b}},
 ()=>{const a=R(30,60),b=R(10,25);return{t:`Mila'nın ${a} çıkartması var. Arya'nın çıkartması Mila'nınkinden ${b} tane az. Arya'nın kaç çıkartması var?`,op:'-',ans:a-b}}
];
function gProblem(op){const pool=op?PROB.filter(f=>f().op===op):PROB;const p=pick(pool)();return{topic:op==='+'?'Toplama problemi':op==='-'?'Çıkarma problemi':'Problemler',text:p.t,say:p.t,type:Math.random()<.75?'pad':'mc',answer:p.ans,options:mcFrom(p.ans)}}
function gBasamak(){const t=R(1,9),o=R(0,9),n=t*10+o;const k=R(0,4);
  if(k===0)return{topic:'Basamaklar',text:`${n} sayısının onlar basamağındaki rakam kaçtır?`,say:`${n} sayısının onlar basamağındaki rakam kaçtır?`,type:'mc',answer:t,options:opts(t,[o,t*10,(t+1)%10])};
  if(k===1)return{topic:'Basamaklar',text:`${t} onluk ve ${o} birlik hangi sayıdır?`,say:`${t} onluk ve ${o} birlik hangi sayıdır?`,type:Math.random()<.5?'mc':'pad',answer:n,options:opts(n,[o*10+t,t+o,n+10>99?n-10:n+10])};
  if(k===2)return{topic:'Basamaklar',text:'Bloklar hangi sayıyı gösteriyor?',say:'Bloklar hangi sayıyı gösteriyor? Mavi çubuklar onluk, turuncu küpler birlik.',html:blocks(t,o),type:'pad',answer:n};
  if(k===3)return{topic:'Basamaklar',text:`Bloklarla ${n} sayısını oluştur.`,say:`Bloklarla ${n} sayısını oluştur. Çubuk on, küp birdir.`,type:'build',answer:n};
  return{topic:'Basamaklar',text:`${n} sayısındaki ${t} rakamının basamak değeri kaçtır?`,say:`${n} sayısındaki ${t} rakamının basamak değeri kaçtır?`,type:'mc',answer:t*10,options:opts(t*10,[t,t+o,n])}}
function gKarsilastir(){let a=R(10,99),b=R(10,99);if(Math.random()<.2)b=a;const L=`${a}`,Rr=`${b}`;const ans=a>b?'>':a<b?'<':'=';
  return{topic:'Basamaklar',text:`${L} ◯ ${Rr}`,say:`${a} ile ${b} sayısını karşılaştır. Büyük mü, küçük mü, eşit mi?`,big:true,type:'cmp',answer:ans}}
function gGeoMC(){const s=pick(Object.keys(SH));const o=shuffle([s,...shuffle(Object.keys(SH).filter(x=>x!==s)).slice(0,3)]);
  return{topic:'Geometrik cisimler',text:`Hangisi ${SHNAME[s]}?`,say:`Hangisi ${SHNAME[s]}?`,type:'mcimg',answer:s,options:o.map(k=>({v:k,html:SH[k]()}))}}
function gGeoYuz(){const s=pick(['uprizma','dprizma','kup']);const G={uprizma:'Üçgen prizmanın',dprizma:'Dikdörtgen prizmanın',kup:'Küpün'}[s];const k=pick(['yüzü','köşesi']);const v=k==='yüzü'?{uprizma:5,dprizma:6,kup:6}[s]:{uprizma:6,dprizma:8,kup:8}[s];
  return{topic:'Geometrik cisimler',text:`${G} kaç ${k} vardır?`,say:`${G} kaç ${k} vardır?`,html:`<div class="qz-shape">${SH[s]()}</div>`,type:'mc',answer:v,options:opts(v,[v+1,v-1,v+2])}}
function gEslestirOp(op){const pairs=[],used=new Set();let g=0;while(pairs.length<4&&g++<100){let a,b,l,res;if(op==='+'||(!op&&Math.random()<.5)){a=R(10,60);b=R(5,35);l=`${a} + ${b}`;res=a+b}else{a=R(30,95);b=R(5,a-10);l=`${a} − ${b}`;res=a-b}if(used.has(res))continue;used.add(res);pairs.push({l,r:String(res)})}
  return{topic:op==='+'?'Toplama':op==='-'?'Çıkarma':'İşlemler',text:'İşlemleri sonuçlarıyla eşleştir.',say:'Parmağınla çizgi çekerek işlemleri sonuçlarıyla eşleştir.',type:'match',pairs}}
function gEslestirGeo(){const keys=shuffle(Object.keys(OBJ)).slice(0,4);
  return{topic:'Geometrik cisimler',text:'Eşyaları benzedikleri geometrik cisimle eşleştir.',say:'Parmağınla çizerek eşyaları benzedikleri geometrik cisimle eşleştir.',type:'match',img:true,pairs:keys.map(k=>({l:OBJ[k].svg,ln:OBJ[k].n,r:SH[OBJ[k].s](),rn:SHNAME[OBJ[k].s]}))}}
function gBoyaGeo(){const target=pick(['uprizma','dprizma','silindir','kup','kure']);const items=[];const nT=R(2,3);for(let i=0;i<nT;i++)items.push(target);while(items.length<8)items.push(pick(Object.keys(SH).filter(x=>x!==target)));
  const P={uprizma:'üçgen prizmaları',dprizma:'dikdörtgen prizmaları',kup:'küpleri',silindir:'silindirleri',kure:'küreleri'}[target];
  return{topic:'Geometrik cisimler',text:`Bütün ${P} boya.`,say:`Bütün ${P} boya.`,type:'color',items:shuffle(items).map(k=>({k,ok:k===target}))}}
function gBoyaBalon(){const lim=pick([40,50,60]);const items=[];for(let i=0;i<8;i++){const a=R(10,50),b=R(5,40);items.push({lab:`${a}+${b}`,val:a+b})}if(!items.some(x=>x.val>lim))items[0]={lab:'35+30',val:65};
  return{topic:'Toplama',text:`Sonucu ${lim}'${lim===50?'den':'tan'} büyük olan balonları boya.`,say:`Sonucu ${lim} sayısından büyük olan balonları boya.`,type:'color',balloon:true,items:items.map(x=>({lab:x.lab,ok:x.val>lim}))}}


/* ---------- seviye ---------- */
let LV=2;
const pad2=n=>String(n).padStart(2,'0');
function optsS(ans,c){const s=[ans];c.forEach(v=>{if(v!=null&&s.indexOf(v)<0&&s.length<4)s.push(v)});return shuffle(s)}
function gToplamaL(){let a,b;
  if(LV===1){const at=R(1,7),bt=R(1,8-at),ao=R(0,8),bo=R(0,9-ao);a=at*10+ao;b=bt*10+bo}
  else{a=R(15,69);b=R(11,99-a)}
  if(LV>=3&&Math.random()<.35){const c=R(5,Math.max(5,100-a-b));if(a+b+c<=100){const ans=a+b+c;return{topic:'Toplama',text:`${a} + ${b} + ${c} = ?`,say:`${a} artı ${b} artı ${c} kaç eder?`,big:true,type:'pad',answer:ans}}}
  const ans=a+b;return{topic:'Toplama',text:`${a} + ${b} = ?`,say:`${a} artı ${b} kaç eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans)}}
function gCikarmaL(){let a,b;
  if(LV===1){const at=R(2,9),bt=R(1,at-1),ao=R(1,9),bo=R(0,ao);a=at*10+ao;b=bt*10+bo}
  else{a=R(30,99);b=R(11,a-5)}
  if(LV>=3&&Math.random()<.3){const c=R(3,Math.max(3,a-b-1));if(a-b-c>=0){const ans=a-b-c;return{topic:'Çıkarma',text:`${a} − ${b} − ${c} = ?`,say:`${a} eksi ${b} eksi ${c} kaç eder?`,big:true,type:'pad',answer:ans}}}
  const ans=a-b;return{topic:'Çıkarma',text:`${a} − ${b} = ?`,say:`${a} eksi ${b} kaç eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans)}}

/* ---------- saat ---------- */
function clockSvg(h,m,live){const ma=m*6,ha=((h%12)+m/60)*30;let t='';
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=84,r2=i%5?79:72;t+=`<line x1="${(100+Math.sin(a)*r1).toFixed(1)}" y1="${(100-Math.cos(a)*r1).toFixed(1)}" x2="${(100+Math.sin(a)*r2).toFixed(1)}" y2="${(100-Math.cos(a)*r2).toFixed(1)}" stroke="#3B2430" stroke-width="${i%5?1.5:3.5}" stroke-linecap="round"/>`}
  for(let n=1;n<=12;n++){const a=n*30*Math.PI/180;t+=`<text x="${(100+Math.sin(a)*60).toFixed(1)}" y="${(100-Math.cos(a)*60+7).toFixed(1)}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="20" fill="#3B2430">${n}</text>`}
  return `<svg viewBox="0 0 200 200" class="clk"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#3B2430" stroke-width="6"/>${t}<g class="hh" transform="rotate(${ha} 100 100)"><line x1="100" y1="108" x2="100" y2="54" stroke="#3B2430" stroke-width="10" stroke-linecap="round"/></g><g class="mh" transform="rotate(${ma} 100 100)"><line x1="100" y1="110" x2="100" y2="24" stroke="#E8435A" stroke-width="6" stroke-linecap="round"/></g><circle cx="100" cy="100" r="7" fill="#3B2430"/>${live?'<circle cx="100" cy="100" r="100" fill="transparent"/>':''}</svg>`}
const hr12=x=>((x-1)%12+12)%12+1;
const fmtT=(h,m)=>`${hr12(h)}:${pad2(m)}`;
const minsLV=()=>LV===1?[0,30]:LV===2?[0,15,30,45]:Array.from({length:12},(_,i)=>i*5);
function sayT(h,m){return m===0?`saat ${h}`:m===30?`saat ${h} buçuk`:`saat ${h} ${m}`}
function gSaatOku(){const h=R(1,12),m=pick(minsLV());const ans=fmtT(h,m);
  const c=[fmtT(h%12+1,m),m?fmtT(m/5||12,(h*5)%60):fmtT(h,30),fmtT(h,(m+30)%60),fmtT((h+10)%12+1,m)];
  return{topic:'Saat',text:'Saat kaç?',say:'Saat kaç?',html:`<div class="qz-clockv">${clockSvg(h,m)}</div>`,type:'mc',answer:ans,options:optsS(ans,c)}}
function gSaatKur(){const h=R(1,12),m=pick(minsLV());
  return{topic:'Saat',text:`Saati ${fmtT(h,m)} yap.`,say:`Akrebi ve yelkovanı parmağınla çevir. ${sayT(h,m)} yap.`,type:'clock',answer:{h,m}}}
function gSaatSure(){const h=R(1,9),d=R(1,3),m=LV===1?0:pick([0,30]);const ans=fmtT(h+d,m);
  const what=pick(['parka','dedesine','yüzmeye','sinemaya']);
  return{topic:'Saat problemi',text:`Mila saat ${fmtT(h,m)} olunca ${what} gitti. ${d} saat sonra eve döndü. Eve döndüğünde saat kaçtı?`,say:`Mila ${sayT(h,m)} olunca ${what} gitti. ${d} saat sonra eve döndü. Eve döndüğünde saat kaçtı?`,type:'mc',answer:ans,options:optsS(ans,[fmtT(h+d+1,m),fmtT(h+d-1||12,m),fmtT(h,m),fmtT(h+d,(m+30)%60)])}}

/* ---------- para ---------- */
const MCOL={5:'#B98AD9',10:'#E8807F',20:'#6FBF8E',50:'#F2A65A',100:'#6AA8E0'};
function moneySvg(v){if(v===1)return `<svg viewBox="0 0 60 60" class="coin"><circle cx="30" cy="30" r="27" fill="#E9C46A" stroke="#A8822A" stroke-width="3"/><circle cx="30" cy="30" r="20" fill="none" stroke="#C9A040" stroke-width="2"/><text x="30" y="36" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="17" fill="#5C4310">1 TL</text></svg>`;
  return `<svg viewBox="0 0 120 62" class="note"><rect x="2" y="2" width="116" height="58" rx="7" fill="${MCOL[v]}" stroke="#3B2430" stroke-width="2.5"/><rect x="9" y="9" width="102" height="44" rx="4" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="34" cy="31" r="13" fill="#fff" opacity=".45"/><text x="84" y="40" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="26" fill="#3B2430">${v}</text><text x="34" y="36" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="13" fill="#3B2430">TL</text></svg>`}
const moneyRow=a=>`<div class="qz-money">${a.map(moneySvg).join('')}</div>`;
function gParaSay(){const vals=LV===1?[1,5,10]:LV===2?[1,5,10,20]:[1,5,10,20,50];const max=LV===1?30:LV===2?60:100;let a=[],s=0,g=0;const n=R(2,LV===1?4:5);
  while(a.length<n&&g++<50){const v=pick(vals);if(s+v<=max){a.push(v);s+=v}}a.sort((x,y)=>y-x);
  return{topic:'Paralarımız',text:'Burada kaç lira var?',say:'Paraları say. Burada kaç lira var?',html:moneyRow(a),type:'pad',answer:s}}
function gParaYap(){const t=LV===1?R(6,20):LV===2?R(15,60):R(30,99);
  return{topic:'Paralarımız',text:`Kumbaraya ${t} lira koy.`,say:`Paralara dokunarak kumbaraya ${t} lira koy. Yanlış koyduğun paraya dokunursan geri çıkar.`,type:'money',answer:t}}
function gParaUstu(){const pay=LV===1?pick([10,20]):pick([20,50,100]);const p=R(Math.ceil(pay/4),pay-1);const it=pick(['kitap','top','boya kalemi','oyuncak bebek','puzzle']);
  return{topic:'Para problemi',text:`Mila ${pay} lira ile ${p} liralık bir ${it} aldı. Kaç lira para üstü alır?`,say:`Mila ${pay} lira ile ${p} liralık bir ${it} aldı. Kaç lira para üstü alır?`,type:'pad',answer:pay-p}}

/* ---------- çarpma ---------- */
const APPLE='<svg viewBox="0 0 24 24" class="ap"><path d="M12 7c-2-2-8-2-8 5 0 5 4 10 8 8 4 2 8-3 8-8 0-7-6-7-8-5z" fill="#E8435A"/><path d="M12 7c0-2 1-4 3-5" stroke="#6B4A2A" stroke-width="2" fill="none"/><path d="M13 5c2-2 4-1 5 0-2 1-3 1-5 0z" fill="#4E9E5E"/></svg>';
const groups=(n,m)=>`<div class="qz-groups">${Array.from({length:n},()=>`<div class="grp">${APPLE.repeat(m)}</div>`).join('')}</div>`;
function gCarpGrup(){const n=R(2,LV===1?3:5),m=R(2,LV===1?4:5);
  if(LV>1&&Math.random()<.5)return{topic:'Çarpma',text:'Bu resim hangi çarpma işlemini gösteriyor?',say:'Her tabakta aynı sayıda elma var. Bu resim hangi çarpma işlemini gösteriyor?',html:groups(n,m),type:'mc',answer:`${n} × ${m}`,options:optsS(`${n} × ${m}`,[`${n} + ${m}`,`${n+1} × ${m}`,`${n} × ${m+1}`,`${m} + ${m}`])};
  return{topic:'Çarpma',text:`${n} tabakta ${m}'${['','er','şer','er','er','şer'][m]} elma var. Toplam kaç elma var?`,say:`${n} tabakta ${['','birer','ikişer','üçer','dörder','beşer'][m]} elma var. Toplam kaç elma var?`,html:groups(n,m),type:'pad',answer:n*m}}
const STEPW={2:'ikişer',3:'üçer',4:'dörder',5:'beşer',10:'onar'};
function gRitmik(){const st=pick(LV===1?[2,5,10]:[2,3,4,5,10]);const back=LV>=3&&Math.random()<.4;let s=st*R(0,LV===1?2:5);if(LV>=3)s+=R(0,st-1)*(st===10?1:0);
  let seq=Array.from({length:5},(_,i)=>s+i*st);if(back)seq.reverse();const miss=LV===1?4:R(1,4);const ans=seq[miss];
  const txt=seq.map((v,i)=>i===miss?'▢':v).join(', ');
  return{topic:'Ritmik sayma',text:txt,say:`${STEPW[st]} ${back?'geriye doğru ':''}sayıyoruz. Boş kutuya hangi sayı gelir?`,big:true,type:'pad',answer:ans}}
function gCarpIslem(){if(LV===1)return gCarpGrup();const a=R(1,5),b=R(1,LV===2?5:10);const ans=a*b;
  return{topic:'Çarpma',text:`${a} × ${b} = ?`,say:`${a} kere ${b} kaç eder?`,big:true,type:MODE(),answer:ans,options:opts(ans,[a+b,ans+a,ans-b])}}

/* ---------- uzunluk ---------- */
function rulerSvg(s,e,item){const k=52,x0=24,X=v=>x0+v*k;let t='';
  for(let i=0;i<=30;i++){const v=i/2,x=X(v);t+=`<line x1="${x}" y1="96" x2="${x}" y2="${i%2?110:122}" stroke="#3B2430" stroke-width="${i%2?1.5:2.5}"/>`;if(!(i%2))t+=`<text x="${x}" y="142" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="16" fill="#3B2430">${v}</text>`}
  const a=X(s),b=X(e),c=pick(['#F2A33A','#3D8BC8','#4E9E5E','#8E5CD9']);
  const obj=item==='kurdele'?`<path d="M${a} 52 L${b} 52 L${b-10} 64 L${b} 76 L${a} 76 L${a+10} 64Z" fill="${c}" stroke="#3B2430" stroke-width="2"/>`
    :`<rect x="${a}" y="52" width="${Math.max(10,b-a-34)}" height="26" fill="${c}" stroke="#3B2430" stroke-width="2"/><rect x="${a}" y="52" width="14" height="26" fill="#F6A5C0" stroke="#3B2430" stroke-width="2"/><path d="M${b-34} 52 L${b} 65 L${b-34} 78Z" fill="#F3D7A8" stroke="#3B2430" stroke-width="2" stroke-linejoin="round"/><path d="M${b-9} 62 L${b} 65 L${b-9} 68Z" fill="#3B2430"/>`;
  return `<svg viewBox="0 0 ${X(15)+24} 160" class="ruler"><line x1="${a}" y1="40" x2="${a}" y2="96" stroke="#3B2430" stroke-dasharray="3 4" opacity=".5"/><line x1="${b}" y1="40" x2="${b}" y2="96" stroke="#3B2430" stroke-dasharray="3 4" opacity=".5"/>${obj}<rect x="6" y="94" width="${X(15)+12}" height="58" rx="6" fill="#FFE9A8" stroke="#3B2430" stroke-width="2.5"/>${t}</svg>`}
function gCetvel(){const s=LV===1?0:LV===2?R(0,4):R(1,6);const len=R(3,Math.min(12,15-s));const it=Math.random()<.7?'kalem':'kurdele';
  return{topic:'Uzunluk',text:`${it==='kalem'?'Kalem':'Kurdele'} kaç santimetre?`,say:`Cetvele bak. ${it==='kalem'?'Kalem':'Kurdele'} kaç santimetre uzunluğunda?${s>0?' Dikkat et, sıfırdan başlamıyor.':''}`,html:`<div class="qz-ruler">${rulerSvg(s,s+len,it)}</div>`,type:'pad',answer:len}}
function gBirim(){const k=R(0,2);
  if(k===0)return{topic:'Uzunluk',text:'1 metre kaç santimetredir?',say:'1 metre kaç santimetredir?',type:'mc',answer:100,options:shuffle([100,10,50,1000])};
  if(k===1)return{topic:'Uzunluk',text:'Hangisini ölçmek için metre kullanırız?',say:'Hangisini ölçmek için metre kullanırız?',type:'mc',answer:'Sınıfın uzunluğu',options:shuffle(['Sınıfın uzunluğu','Silginin boyu','Kalemin boyu','Parmağımın boyu'])};
  return{topic:'Uzunluk',text:'Hangisini ölçmek için santimetre kullanırız?',say:'Hangisini ölçmek için santimetre kullanırız?',type:'mc',answer:'Silginin boyu',options:shuffle(['Silginin boyu','Okulun boyu','Koridorun uzunluğu','Bahçenin uzunluğu'])}}

/* ---------- sayı doğrusu ---------- */
const BUNNY='<g class="bun"><ellipse cx="0" cy="-14" rx="11" ry="10" fill="#fff" stroke="#3B2430" stroke-width="2"/><ellipse cx="-5" cy="-32" rx="3.5" ry="10" fill="#fff" stroke="#3B2430" stroke-width="2"/><ellipse cx="5" cy="-32" rx="3.5" ry="10" fill="#fff" stroke="#3B2430" stroke-width="2"/><circle cx="-4" cy="-16" r="1.6" fill="#3B2430"/><circle cx="4" cy="-16" r="1.6" fill="#3B2430"/><circle cx="0" cy="-12" r="1.8" fill="#F6A5C0"/></g>';
function nlineSvg(lo,hi,step,lab,o){o=o||{};const W=900,m=40,X=v=>m+(v-lo)/(hi-lo)*(W-2*m);let t=`<line x1="${m-20}" y1="80" x2="${W-m+20}" y2="80" stroke="#3B2430" stroke-width="4" stroke-linecap="round"/>`;
  for(let v=lo;v<=hi;v+=step){const L=(v-lo)%lab===0;t+=`<line x1="${X(v)}" y1="${L?64:70}" x2="${X(v)}" y2="${L?96:90}" stroke="#3B2430" stroke-width="${L?3.5:2.5}"/>`;if(L)t+=`<text x="${X(v)}" y="124" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="22" fill="#3B2430">${v}</text>`;
    if(o.live)t+=`<rect data-nl="${v}" x="${X(v)-(W-2*m)/((hi-lo)/step)/2}" y="20" width="${(W-2*m)/((hi-lo)/step)}" height="120" fill="transparent"/>`}
  if(o.arrow!=null)t+=`<path d="M${X(o.arrow)} 56 l-10 -18 h20z" fill="#E8435A"/>`;
  if(o.bunny!=null)t+=`<g id="qzBun" transform="translate(${X(o.bunny)} 62)" style="transition:transform .35s"><g transform="scale(1.5)">${BUNNY}</g></g>`;
  if(o.mark!=null)t+=`<circle cx="${X(o.mark)}" cy="80" r="10" fill="#E8435A"/>`;
  return `<svg viewBox="0 0 ${W} 140" class="nl">${t}</svg>`}
function nlX(lo,hi,v){return 40+(v-lo)/(hi-lo)*820}
function gNLZipla(){let lo,hi,step,lab,st,s,n,back=false;
  if(LV===1){lo=0;hi=20;step=1;lab=5;st=pick([2,5]);n=R(2,3);s=R(0,20-st*n)}
  else if(LV===2){lo=0;hi=100;step=10;lab=10;st=10;n=R(2,5);s=10*R(0,10-n)}
  else{lo=0;hi=100;step=5;lab=10;st=pick([5,10]);n=R(2,4);back=Math.random()<.4;s=back?st*R(n,100/st):st*R(0,100/st-n)}
  const ans=back?s-st*n:s+st*n;
  return{topic:'Sayı doğrusu',text:`Tavşan ${s} sayısından başladı. ${STEPW[st][0].toLocaleUpperCase('tr')+STEPW[st].slice(1)} ${STEPW[st]} ${back?'geriye ':''}${n} kez zıpladı. Nereye geldi?`,say:`Tavşan ${s} sayısından başladı. ${STEPW[st]} ${STEPW[st]} ${back?'geriye doğru ':''}${n} kez zıpladı. Nereye geldi? Sayı doğrusunda o yere dokun.`,type:'nline',nl:{lo,hi,step,lab,start:s},answer:ans}}
function gNLOku(){let lo,hi,step,lab,v;
  if(LV===1){lo=0;hi=20;step=1;lab=5;do{v=R(1,19)}while(v%5===0)}
  else if(LV===2){lo=0;hi=100;step=10;lab=50;do{v=R(1,9)*10}while(v===50)}
  else{lo=0;hi=100;step=5;lab=50;do{v=R(1,19)*5}while(v===50)}
  return{topic:'Sayı doğrusu',text:'Kırmızı ok hangi sayıyı gösteriyor?',say:'Kırmızı ok sayı doğrusunda hangi sayıyı gösteriyor?',html:`<div class="qz-nl">${nlineSvg(lo,hi,step,lab,{arrow:v})}</div>`,type:'pad',answer:v}}

/* ---------- örüntü, tek-çift ---------- */
const PSH={kd:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#E8435A"/></svg>',mk:'<svg viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="28" rx="3" fill="#3D8BC8"/></svg>',su:'<svg viewBox="0 0 40 40"><path d="M20 5 L36 34 H4Z" fill="#F2B233"/></svg>',yy:'<svg viewBox="0 0 40 40"><path d="M20 3l4.8 10.4 11.4 1.1-8.6 7.6 2.5 11.2L20 27.6l-10.1 5.7 2.5-11.2-8.6-7.6 11.4-1.1z" fill="#4E9E5E"/></svg>',mh:'<svg viewBox="0 0 40 40"><path d="M20 34C8 26 4 19 4 13a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 6-4 13-16 21z" fill="#8E5CD9"/></svg>'};
function gOruntu(){const units=LV===1?['AB','AAB']:LV===2?['AB','AAB','ABC','ABB']:['ABC','AABB','ABCD','ABB','AAB'];const u=pick(units);const keys=shuffle(Object.keys(PSH));const map={};'ABCD'.split('').forEach((c,i)=>map[c]=keys[i]);
  const len=Math.max(7,u.length*2+R(1,u.length));const seq=Array.from({length:len},(_,i)=>map[u[i%u.length]]);const miss=LV>=3?R(Math.floor(len/2),len-1):len-1;const ans=seq[miss];
  const used=[...new Set(seq)];const o=shuffle([ans,...shuffle(used.filter(k=>k!==ans)),...shuffle(Object.keys(PSH).filter(k=>!used.includes(k)))].slice(0,4));
  return{topic:'Örüntüler',text:'Soru işaretinin yerine hangi şekil gelmeli?',say:'Şekillerin sırasına dikkat et. Soru işaretinin yerine hangi şekil gelmeli?',html:`<div class="qz-pat">${seq.map((k,i)=>i===miss?'<span class="q">?</span>':`<span>${PSH[k]}</span>`).join('')}</div>`,type:'mcimg',answer:ans,options:o.map(k=>({v:k,html:PSH[k]}))}}
function gTekCift(){const max=LV===1?20:99;let a;do{a=shuffle(Array.from({length:max},(_,i)=>i+1)).slice(0,8)}while(a.filter(x=>x%2).length<2||a.filter(x=>x%2===0).length<2);
  return{topic:'Tek ve çift',text:'Sayıları doğru kutuya koy.',say:'Bir sayıya dokun, sonra tek kutusuna ya da çift kutusuna dokun.',type:'sort',nums:a}}
function gTekCiftMC(){const even=Math.random()<.5;const max=LV===1?20:99;const pool=Array.from({length:max},(_,i)=>i+1);const ans=pick(pool.filter(x=>(x%2===0)===even));const o=shuffle([ans,...shuffle(pool.filter(x=>(x%2===0)!==even)).slice(0,3)]);
  return{topic:'Tek ve çift',text:`Hangisi ${even?'çift':'tek'} sayıdır?`,say:`Hangisi ${even?'çift':'tek'} sayıdır?`,type:'mc',answer:ans,options:o}}

/* ---------- kesirler ---------- */
function fracSvg(kind,parts,shaded,live,unequal){const sh=shaded||[];let t='';
  if(kind==='pizza'){const cx=100,cy=100,r=86;for(let i=0;i<parts;i++){let a0=i/parts*2*Math.PI-Math.PI/2,a1=(i+1)/parts*2*Math.PI-Math.PI/2;if(unequal&&parts===2){const cut=.32*2*Math.PI;a0=i===0?-Math.PI/2:-Math.PI/2+cut;a1=i===0?-Math.PI/2+cut:1.5*Math.PI}
      const big=(a1-a0)>Math.PI?1:0;const p=`M${cx} ${cy} L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)} A${r} ${r} 0 ${big} 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)}Z`;
      t+=`<path ${live?`data-fs="${i}"`:''} d="${p}" fill="${sh.includes(i)?'#E8435A':'#FFE3B0'}" stroke="#3B2430" stroke-width="3" stroke-linejoin="round"/>`}
    return `<svg viewBox="0 0 200 200" class="frac">${t}</svg>`}
  const W=240,H=120;let x=10;for(let i=0;i<parts;i++){const w=unequal&&parts===2?(i===0?W*.3:W*.7):W/parts;t+=`<rect ${live?`data-fs="${i}"`:''} x="${x}" y="10" width="${w}" height="${H}" fill="${sh.includes(i)?'#8B5A3C':'#F3E3CF'}" stroke="#3B2430" stroke-width="3"/>`;x+=w}
  return `<svg viewBox="0 0 260 140" class="frac">${t}</svg>`}
function gKesirBoya(){const kind=pick(['pizza','cik']);let parts,what;
  if(LV===1){parts=2;what='yarım'}else{parts=pick([2,4,4]);what=parts===2?'yarım':pick(['yarım','çeyrek'])}
  const n=what==='yarım'?parts/2:parts/4;const nm=kind==='pizza'?'Pizzanın':'Çikolatanın';const w=what==='yarım'?'yarısını':'çeyreğini';
  return{topic:'Kesirler',text:`${nm} ${w} boya.`,say:`Parçalara dokunarak ${nm.toLowerCase()} ${w} boya.`,type:'frac',kind,parts,answer:n}}
function gKesirMC(){const half=LV===1||Math.random()<.5;
  const O={y:fracSvg('pizza',2,[0]),c:fracSvg('pizza',4,[1]),u:fracSvg('cik',2,[0],false,true),t:fracSvg('pizza',4,[0,1,2]),b:fracSvg('cik',4,[0,1,2,3])};
  const ans=half?'y':'c';const o=shuffle([ans,...shuffle(Object.keys(O).filter(k=>k!==ans)).slice(0,3)]);
  return{topic:'Kesirler',text:`Hangisinin ${half?'yarısı':'çeyreği'} boyalı?`,say:`Hangisinin ${half?'yarısı':'çeyreği'} boyalı? Parçaların eş olmasına dikkat et.`,type:'mcimg',answer:ans,options:o.map(k=>({v:k,html:O[k]}))}}

/* ---------- düzlem şekiller, simetri ---------- */
const FLAT={ucgen:'<svg viewBox="0 0 120 100"><path d="M60 10 L110 90 H10Z" fill="#FFD9A8" stroke="#3B2430" stroke-width="4" stroke-linejoin="round"/></svg>',kare:'<svg viewBox="0 0 120 100"><rect x="20" y="10" width="80" height="80" fill="#BFE3FF" stroke="#3B2430" stroke-width="4"/></svg>',dikdortgen:'<svg viewBox="0 0 120 100"><rect x="6" y="25" width="108" height="52" fill="#C9F0C9" stroke="#3B2430" stroke-width="4"/></svg>',daire:'<svg viewBox="0 0 120 100"><circle cx="60" cy="50" r="42" fill="#FFC9D6" stroke="#3B2430" stroke-width="4"/></svg>'};
const FLATN={ucgen:'üçgen',kare:'kare',dikdortgen:'dikdörtgen',daire:'daire'};
function gDuzlem(){if(Math.random()<.5){const s=pick(Object.keys(FLAT));return{topic:'Düzlem şekiller',text:`Hangisi ${FLATN[s]}?`,say:`Hangisi ${FLATN[s]}?`,type:'mcimg',answer:s,options:shuffle(Object.keys(FLAT)).map(k=>({v:k,html:FLAT[k]}))}}
  const Qs=[['Küpün yüzleri hangi şekle benzer?','kare','kup'],['Silindirin tabanı hangi şekle benzer?','daire','silindir'],['Dikdörtgen prizmanın yüzleri hangi şekle benzer?','dikdortgen','dprizma'],['Üçgen prizmanın tabanı hangi şekle benzer?','ucgen','uprizma']];const q=pick(Qs);
  return{topic:'Düzlem şekiller',text:q[0],say:q[0],html:`<div class="qz-shape sm">${SH[q[2]]()}</div>`,type:'mcimg',answer:q[1],options:shuffle(Object.keys(FLAT)).map(k=>({v:k,html:FLAT[k]}))}}
function gSimetri(){const n=LV===1?R(3,4):LV===2?R(5,6):LV===3?R(7,9):R(10,13);const set=new Set();let r=R(1,4),c=R(1,3);set.add(r+','+c);let g=0;
  while(set.size<n&&g++<200){const d=pick([[0,1],[0,-1],[1,0],[-1,0]]);const nr=r+d[0],nc=c+d[1];if(nr<0||nr>5||nc<0||nc>3)continue;r=nr;c=nc;set.add(r+','+c)}
  return{topic:'Simetri',text:'Şeklin simetriğini sağ tarafa çiz.',say:'Kırmızı çizgi bir ayna. Kutulara dokunarak şeklin aynadaki görüntüsünü sağ tarafa çiz.',type:'sym',cells:[...set]}}

/* ---------- veri ---------- */
const FRU={elma:'<svg viewBox="0 0 24 24"><path d="M12 7c-2-2-8-2-8 5 0 5 4 10 8 8 4 2 8-3 8-8 0-7-6-7-8-5z" fill="#E8435A"/><path d="M13 5c2-2 4-1 5 0-2 1-3 1-5 0z" fill="#4E9E5E"/></svg>',muz:'<svg viewBox="0 0 24 24"><path d="M4 6c1 9 8 14 17 11-1 3-5 5-9 4C6 19 2 13 4 6z" fill="#F7D046" stroke="#B8901E" stroke-width="1"/></svg>',cilek:'<svg viewBox="0 0 24 24"><path d="M5 9c0-2 3-3 7-3s7 1 7 3c0 6-4 12-7 12S5 15 5 9z" fill="#E8435A"/><path d="M7 7l5-4 5 4-5 1z" fill="#4E9E5E"/><circle cx="10" cy="12" r=".9" fill="#FFE3B0"/><circle cx="14" cy="13" r=".9" fill="#FFE3B0"/><circle cx="12" cy="16" r=".9" fill="#FFE3B0"/></svg>',uzum:'<svg viewBox="0 0 24 24"><g fill="#8E5CD9"><circle cx="9" cy="8" r="3"/><circle cx="15" cy="8" r="3"/><circle cx="12" cy="12" r="3"/><circle cx="7" cy="13" r="3"/><circle cx="17" cy="13" r="3"/><circle cx="12" cy="17" r="3"/><circle cx="12" cy="21" r="2.4"/></g></svg>'};
const FRUN={elma:'Elma',muz:'Muz',cilek:'Çilek',uzum:'Üzüm'};
function gVeri(){const k2=LV>=3;const ks=Object.keys(FRU);let c;do{c=ks.map(()=>k2?2*R(1,6):R(1,8))}while(new Set(c).size<4);
  const tbl=`<div class="qz-picto"><div class="cap">Sınıftaki çocukların en sevdiği meyveler${k2?' — <b>her resim 2 çocuk</b>':''}</div>${ks.map((k,i)=>`<div class="row"><b>${FRUN[k]}</b><span>${FRU[k].repeat(k2?c[i]/2:c[i])}</span></div>`).join('')}</div>`;
  const t=R(0,LV===1?1:3);const i=R(0,3);let j;do{j=R(0,3)}while(j===i);
  if(t===0)return{topic:'Veri',text:`${FRUN[ks[i]]} sevenler kaç çocuk?`,say:`Tabloya bak. ${FRUN[ks[i]]} seven kaç çocuk var?`,html:tbl,type:'pad',answer:c[i]};
  if(t===1){const most=Math.random()<.5;const v=most?Math.max(...c):Math.min(...c);return{topic:'Veri',text:`En ${most?'çok':'az'} sevilen meyve hangisi?`,say:`Tabloya bak. En ${most?'çok':'az'} sevilen meyve hangisi?`,html:tbl,type:'mc',answer:FRUN[ks[c.indexOf(v)]],options:shuffle(ks.map(k=>FRUN[k]))}}
  if(t===2){const a=Math.max(c[i],c[j]),b=Math.min(c[i],c[j]);const A=ks[c.indexOf(a)],B=ks[c.indexOf(b)];return{topic:'Veri',text:`${FRUN[A]} sevenler, ${FRUN[B].toLowerCase()} sevenlerden kaç fazla?`,say:`${FRUN[A]} sevenler, ${FRUN[B].toLowerCase()} sevenlerden kaç kişi fazla?`,html:tbl,type:'pad',answer:a-b}}
  const s=c.reduce((x,y)=>x+y,0);return{topic:'Veri',text:'Sınıfta toplam kaç çocuk var?',say:'Tabloya bak. Sınıfta toplam kaç çocuk var?',html:tbl,type:'pad',answer:s}}

/* ---------- ek içerik (quiz-ek.js): çok adımlı problemler, İngilizce ---------- */
const EK=window.MilaEk||null;
const ING_ACIK=true;
/* aynı soru, havuzdaki hepsi çıkana kadar tekrar gelmez */
function draw(key,n,count){const B=LS.get('mila-quiz-bag',{});let bag=(B[key]||[]).filter(i=>i<n);const out=[];
  while(out.length<Math.min(count,n)){if(!bag.length)bag=shuffle(Array.from({length:n},(_,i)=>i).filter(i=>!out.includes(i)));out.push(bag.pop())}
  B[key]=bag;LS.set('mila-quiz-bag',B);return out}
function gProbEk(){const lv=Math.max(2,Math.min(4,LV));const P=EK.PROB[lv];const p=P[draw('prob'+lv,P.length,1)[0]]();
  return{topic:'Problemler',text:p.t,say:p.t,type:'pad',answer:p.ans,hint:p.h,why:p.w}}
/* karışık ve günlük quizde: orta ve zor seviyede çok adımlı problem */
const gProbK=()=>EK&&LV>1?gProbEk():gProblem();
const enSay=t=>t.replace(/_{2,}/g,'blank');
function enQ(topic,q,ans,wrong,why,pre){return{topic,text:q,say:enSay((pre?pre+' ':'')+q),lang:'en',html:pre?`<div class="qz-pass">${esc(pre)}</div>`:'',type:wrong?'mc':'text',answer:ans,options:wrong?shuffle([ans,...wrong]):null,why}}
function enPool(name,count){const all=EK[name],pool=all.filter(x=>x[0]===Math.min(3,LV));return draw(name+LV,pool.length,count).map(i=>{const x=pool[i];return enQ(x[1],x[2],x[3],x[4],x[5])})}
function enOku(parca,soru){const pool=EK.OKU.filter(x=>x[0]===Math.min(3,LV));return draw('OKU'+LV,pool.length,parca).flatMap(i=>shuffle(pool[i][2]).slice(0,soru).map(q=>enQ('Okuma',q[0],q[1],q[2],q[3],pool[i][1])))}
function enSoz(count){const W=EK.SOZ[Math.min(3,LV)];return draw('SOZ'+LV,W.length,count).map((i,n)=>{const [en,tr]=W[i];const o=shuffle(W.filter((_,j)=>j!==i)).slice(0,3);const why=`${en}: ${tr}`;
  if(LV>=3&&n%2)return{topic:'Yazma',text:`"${tr}" İngilizce nasıl yazılır? İlk harfi: ${en[0]}, ${en.length} harf`,say:`${tr}, İngilizce nasıl yazılır? İlk harfi yazıyor.`,type:'text',answer:en,why};
  if(n%2)return{topic:'Kelimeler',text:`"${tr}" İngilizce ne demek?`,say:`${tr}, İngilizce ne demek?`,type:'mc',answer:en,options:shuffle([en,...o.map(x=>x[0])]),why};
  return{topic:'Kelimeler',text:`What does "${en}" mean?`,say:`What does ${en} mean?`,lang:'en',type:'mc',answer:tr,options:shuffle([tr,...o.map(x=>x[1])]),why}})}
function enEsle(){return{topic:'Kelimeler',text:'Kelimeleri Türkçesiyle eşleştir.',say:'Parmağınla çizgi çekerek kelimeleri Türkçesiyle eşleştir.',type:'match',pairs:shuffle(EK.SOZ[Math.min(3,LV)]).slice(0,4).map(([l,r])=>({l,r}))}}
const hazir=a=>a.map(q=>()=>q);

/* ---------- çok zor sorular: seviye 4'te konunun tamamı, seviye 3'te bir bölümü ---------- */
const bigT=(topic,text,say,ans,why)=>({topic,text,say,big:true,type:'pad',answer:ans,why});
const padT=(topic,text,ans,why,hint)=>({topic,text,say:text,type:'pad',answer:ans,why,hint});
const mcT=(topic,text,ans,wrong,why,hint)=>({topic,text,say:text,type:'mc',answer:ans,options:shuffle([ans,...wrong]),why,hint});
const cmpS=(a,b)=>a>b?'>':a<b?'<':'=';
/* sonuçları birbirinden farklı dört işlem */
function dortIslem(op){const L=[];while(L.length<4){let a=R(35,95),b=R(18,58);if(op==='-')a+=R(20,60);const v=op==='+'?a+b:a-b;if(L.some(x=>x.v===v))continue;L.push({s:`${a} ${op==='+'?'+':'−'} ${b}`,v})}return L}
function zEnIslem(op,topic){const L=dortIslem(op),mx=Math.random()<.5;const v=(mx?Math.max:Math.min)(...L.map(x=>x.v));const A=L.find(x=>x.v===v);
  return mcT(topic,`Hangi işlemin sonucu en ${mx?'büyük':'küçük'}?`,A.s,L.filter(x=>x!==A).map(x=>x.s),`${A.s} = ${v}`)}
function zEsle(op,topic){return{topic,text:'İşlemleri sonuçlarıyla eşleştir.',say:'Parmağınla çizgi çekerek işlemleri sonuçlarıyla eşleştir.',type:'match',pairs:dortIslem(op).map(x=>({l:x.s,r:String(x.v)}))}}
const zSure=()=>{const h=R(1,10),m=R(4,11)*5,d=R(3,11)*5,t=m+d;return{h,m,d,h2:t>=60?h+1:h,m2:t%60}};
const YAN=(h,m)=>[fmtT(h,(m+10)%60),fmtT(h+1,m),fmtT(h-1||12,m),fmtT(h,(m+50)%60)];
const saatMC=(text,h,m,why)=>{const a=fmtT(h,m);return{topic:'Saat problemi',text,say:text,type:'mc',answer:a,options:optsS(a,YAN(h,m)),why}};
const CIS={kup:{n:'küp',N:'küpün',y:6,k:8,a:12},dprizma:{n:'dikdörtgen prizma',N:'dikdörtgen prizmanın',y:6,k:8,a:12},uprizma:{n:'üçgen prizma',N:'üçgen prizmanın',y:5,k:6,a:9}};
const KEN=[['üçgenin',3],['karenin',4],['dikdörtgenin',4]];
function zVeri(){const per=pick([2,5]);const ks=Object.keys(FRU);const c=shuffle([1,2,3,4,5,6]).slice(0,4).map(x=>{let s=0;for(let i=0;i<x;i++)s+=per;return s});
  const html=`<div class="qz-picto"><div class="cap">Çocukların en sevdiği meyveler — <b>her resim ${per} çocuk</b></div>${ks.map((k,i)=>`<div class="row"><b>${FRUN[k]}</b><span>${FRU[k].repeat(c[i]/per)}</span></div>`).join('')}</div>`;
  const [i,j,l]=shuffle([0,1,2,3]);const n=x=>FRUN[ks[x]].toLocaleLowerCase('tr');const tot=c.reduce((a,b)=>a+b,0);const [hi,lo]=c[i]>c[j]?[i,j]:[j,i];
  const V=[
   ()=>padT('Veri',`${FRUN[ks[i]]} ve ${n(j)} sevenler toplam kaç çocuk?`,c[i]+c[j],`${c[i]} + ${c[j]} = ${c[i]+c[j]}`,`Her resim ${per} çocuk demek.`),
   ()=>padT('Veri',`Kaç çocuk daha ${n(lo)} severse, ${n(lo)} sevenler ${n(hi)} sevenlerle eşit olur?`,c[hi]-c[lo],`${c[hi]} − ${c[lo]} = ${c[hi]-c[lo]}`,'İki meyvenin farkını bul.'),
   ()=>padT('Veri',`${FRUN[ks[l]]} sevmeyen kaç çocuk var?`,tot-c[l],`Öteki üç meyveyi topla: ${c.filter((_,x)=>x!==l).join(' + ')} = ${tot-c[l]}`,'Öteki üç meyveyi sevenleri topla.'),
   ()=>padT('Veri','En çok sevilen meyveyi sevenler, en az sevilen meyveyi sevenlerden kaç fazla?',Math.max(...c)-Math.min(...c),`${Math.max(...c)} − ${Math.min(...c)} = ${Math.max(...c)-Math.min(...c)}`,`Her resim ${per} çocuk demek.`)];
  return Object.assign(pick(V)(),{html})}
const Z={
 toplama:[
  ()=>{const a=R(12,45)*10+R(4,9),b=R(2,8)*10+R(6,9);return bigT('Toplama',`${a} + ${b} = ?`,`${a} artı ${b} kaç eder?`,a+b)},
  ()=>{const x=[R(12,48),R(12,48),R(12,48),R(12,48)];return bigT('Toplama',x.join(' + ')+' = ?',x.join(' artı ')+' kaç eder?',x.reduce((p,q)=>p+q,0))},
  ()=>{const a=R(85,240),b=R(35,95);return bigT('Toplama',`${a} + ▢ = ${a+b}`,`${a} artı kaç, ${a+b} eder?`,b,`${a+b} − ${a} = ${b}`)},
  ()=>{const a=R(25,60),b=R(25,60),c=R(12,a+b-10);return bigT('Toplama',`${a} + ${b} = ▢ + ${c}`,`İki taraf eşit olsun. ${a} artı ${b}, kaç artı ${c} eder?`,a+b-c,`${a} + ${b} = ${a+b}, ${a+b} − ${c} = ${a+b-c}`)},
  ()=>zEnIslem('+','Toplama'),()=>zEsle('+','Toplama')],
 cikarma:[
  ()=>{const a=R(12,48)*10+R(0,4),b=R(2,9)*10+R(5,9);return bigT('Çıkarma',`${a} − ${b} = ?`,`${a} eksi ${b} kaç eder?`,a-b)},
  ()=>{const a=R(120,200),b=R(25,55),c=R(18,48);return bigT('Çıkarma',`${a} − ${b} − ${c} = ?`,`${a} eksi ${b} eksi ${c} kaç eder?`,a-b-c)},
  ()=>{const b=R(35,90),c=R(35,120);return bigT('Çıkarma',`▢ − ${b} = ${c}`,`Hangi sayıdan ${b} çıkarırsak ${c} kalır?`,b+c,`${c} + ${b} = ${b+c}`)},
  ()=>{const a=R(110,220),b=R(30,90);return bigT('Çıkarma',`${a} − ▢ = ${a-b}`,`${a} eksi kaç, ${a-b} eder?`,b,`${a} − ${a-b} = ${b}`)},
  ()=>{const a=R(60,140),b=R(25,60),c=R(35,80);return bigT('Çıkarma',`${a} + ${b} − ${c} = ?`,`${a} artı ${b} eksi ${c} kaç eder?`,a+b-c)},
  ()=>zEnIslem('-','Çıkarma'),()=>zEsle('-','Çıkarma')],
 basamak:[
  ()=>{const d=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),n=+d.join(''),i=R(0,2);return mcT('Basamaklar',`${n} sayısının ${['yüzler','onlar','birler'][i]} basamağındaki rakam kaçtır?`,d[i],[...d.filter((_,j)=>j!==i),[1,2,3,4,5,6,7,8,9].find(x=>!d.includes(x))])},
  ()=>{const d=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),n=+d.join(''),i=R(0,1),v=+(d[i]+(i?'0':'00'));return mcT('Basamaklar',`${n} sayısındaki ${d[i]} rakamının basamak değeri kaçtır?`,v,[d[i],+(d[i]+(i?'00':'0')),n])},
  ()=>{const y=R(1,8),o=R(0,9),b=R(1,9);return padT('Basamaklar',`${y} yüzlük, ${o} onluk ve ${b} birlik hangi sayıdır?`,+`${y}${o}${b}`)},
  ()=>{const o=R(2,7),b=R(11,19);return padT('Basamaklar',`${o} onluk ve ${b} birlik hangi sayıdır?`,o*10+b,`${b} birliğin içinde 1 onluk daha var: ${o*10} + ${b} = ${o*10+b}`,'Birliklerin içinde bir onluk daha saklı.')},
  ()=>{const d=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),mx=Math.random()<.5,s=d.slice().sort((a,b)=>mx?b-a:a-b);return padT('Basamaklar',`${d.join(', ')} rakamlarını birer kez kullanarak yazılabilecek en ${mx?'büyük':'küçük'} üç basamaklı sayı kaçtır?`,+s.join(''),`Rakamları ${mx?'büyükten küçüğe':'küçükten büyüğe'} sırala: ${s.join('')}`,`Yüzler basamağına en ${mx?'büyük':'küçük'} rakamı koy.`)},
  ()=>{const a=R(25,60),b=R(25,60),c=a+b+pick([-10,-1,0,1,10]);return{topic:'Basamaklar',text:`${a} + ${b} ◯ ${c}`,say:`${a} artı ${b} ile ${c} sayısını karşılaştır.`,big:true,type:'cmp',answer:cmpS(a+b,c),why:`${a} + ${b} = ${a+b}`}},
  ()=>{const y=R(2,8),p=R(1,8),q=p+1;const L=[y*100+q*10+R(0,3),y*100+p*10+R(6,9),y*100+R(1,9),(y-1)*100+90+R(5,9)];return mcT('Basamaklar','Hangi sayı en büyük?',L[0],L.slice(1),'Önce yüzlüklere, sonra onluklara bak.')},
  gKarsilastir3],
 saat:[gSaatOku,gSaatKur,gSaatKur,
  ()=>{const z=zSure();return saatMC(`Çizgi film saat ${fmtT(z.h,z.m)} olunca başladı ve ${z.d} dakika sürdü. Saat kaçta bitti?`,z.h2,z.m2,`${fmtT(z.h,z.m)}, ${z.d} dakika sonra ${fmtT(z.h2,z.m2)} olur.`)},
  ()=>{const z=zSure();return saatMC(`Şimdi saat ${fmtT(z.h2,z.m2)}. ${z.d} dakika önce saat kaçtı?`,z.h,z.m,`${fmtT(z.h,z.m)}, ${z.d} dakika sonra ${fmtT(z.h2,z.m2)} olur.`)},
  ()=>{const z=zSure();return padT('Saat problemi',`Ders saat ${fmtT(z.h,z.m)} olunca başladı, saat ${fmtT(z.h2,z.m2)} olunca bitti. Ders kaç dakika sürdü?`,z.d,z.h2===z.h?`${z.m2} − ${z.m} = ${z.d}`:z.m2?`Saat başına ${60-z.m} dakika, sonra ${z.m2} dakika: ${60-z.m} + ${z.m2} = ${z.d}`:`Saat başına ${60-z.m} dakika var.`,'Yelkovanı beşer beşer ilerlet.')},
  ()=>{const h=R(1,10),m=pick([0,15,30,45]);const f=x=>`${x}:${pad2(m)}`;return{topic:'Saat',text:`Öğleden sonra saat ${f(h)}. Dijital saat kaçı gösterir?`,say:`Öğleden sonra ${sayT(h,m)}. Dijital saat kaçı gösterir?`,type:'mc',answer:f(h+12),options:shuffle([f(h+12),f(h+10),f(h+11),f(h+13)]),why:`Öğleden sonra 12 ekle: ${h} + 12 = ${h+12}`}}],
 para:[
  ()=>{const a=shuffle([100,50,50,20,20,10,10,5,5,1,1,1]).slice(0,6).sort((x,y)=>y-x);return{topic:'Paralarımız',text:'Burada kaç lira var?',say:'Paraları say. Burada kaç lira var?',html:moneyRow(a),type:'pad',answer:a.reduce((x,y)=>x+y,0),hint:'Büyük paralardan başlayarak say.'}},
  ()=>{const t=R(100,189);return{topic:'Paralarımız',text:`Kumbaraya ${t} lira koy.`,say:`Paralara dokunarak kumbaraya ${t} lira koy.`,type:'money',answer:t}},
  ()=>{const a=R(35,90),b=R(25,85);return padT('Para problemi',`${a} liralık bir kitap ve ${b} liralık bir oyun aldım. 200 lira verdim. Kaç lira para üstü alırım?`,200-a-b,`${a} + ${b} = ${a+b}, 200 − ${a+b} = ${200-a-b}`,'Önce iki fiyatı topla.')},
  ()=>{const a=R(40,80),b=R(15,35),c=a+b+R(20,60);return padT('Para problemi',`${a} liram vardı. Annem ${b} lira daha verdi. ${c} liralık bir top almak istiyorum. Kaç liram eksik?`,c-a-b,`${a} + ${b} = ${a+b}, ${c} − ${a+b} = ${c-a-b}`,'Önce kaç liram olduğunu bul.')},
  ()=>{const f=[R(28,60),R(28,60),R(28,60)];const s=f.reduce((x,y)=>x+y,0);return padT('Para problemi',`Kalemlik ${f[0]} lira, defter ${f[1]} lira, boya ${f[2]} lira. Üçü birlikte kaç lira?`,s,`${f.join(' + ')} = ${s}`)}],
 olcme:[gCetvel,gCetvel,
  ()=>{const x=R(5,95);return padT('Uzunluk',`1 metre ${x} santimetre kaç santimetredir?`,100+x,`1 metre 100 santimetredir: 100 + ${x} = ${100+x}`,'1 metre 100 santimetredir.')},
  ()=>{const x=R(5,95);return padT('Uzunluk',`${100+x} santimetre, 1 metreden kaç santimetre uzundur?`,x,`${100+x} − 100 = ${x}`,'1 metre 100 santimetredir.')},
  ()=>{const x=R(10,90),y=100+x+pick([-10,-5,0,5,10]);return{topic:'Uzunluk',text:`1 metre ${x} santimetre ◯ ${y} santimetre`,say:`1 metre ${x} santimetre ile ${y} santimetreyi karşılaştır.`,type:'cmp',answer:cmpS(100+x,y),why:`1 metre ${x} santimetre = ${100+x} santimetre`}},
  ()=>{const a=R(130,190),b=R(25,50),c=R(25,50);return padT('Uzunluk',`${a} santimetrelik ipten önce ${b}, sonra ${c} santimetre kestim. Kaç santimetre ip kaldı?`,a-b-c,`${a} − ${b} − ${c} = ${a-b-c}`)},
  ()=>{const x=R(15,85);return padT('Uzunluk',`Boyu ${x} santimetre olan fidan kaç santimetre daha uzarsa 1 metre olur?`,100-x,`100 − ${x} = ${100-x}`,'1 metre 100 santimetredir.')},
  ()=>{const a=R(110,130),b=R(6,15),c=R(3,12);return padT('Uzunluk',`Ada ${a} santimetre. Ege, Ada'dan ${b} santimetre uzun. Su, Ege'den ${c} santimetre kısa. Su kaç santimetre?`,a+b-c,`Ege: ${a} + ${b} = ${a+b}. Su: ${a+b} − ${c} = ${a+b-c}`,'Önce Ege\'nin boyunu bul.')}],
 sayidog:[
  ()=>{const st=pick([5,10]),n=R(3,5),m=R(1,2),s=st*R(1,100/st-n-1);let e=s;for(let i=0;i<n;i++)e+=st;for(let i=0;i<m;i++)e-=st;const w=st===5?'Beşer beşer':'Onar onar';
    return{topic:'Sayı doğrusu',text:`Tavşan ${s} sayısından başladı. ${w} ${n} kez ileri, sonra ${m} kez geri zıpladı. Nereye geldi?`,say:`Tavşan ${s} sayısından başladı. ${w} ${n} kez ileri, sonra ${m} kez geri zıpladı. Geldiği yere dokun.`,type:'nline',nl:{lo:0,hi:100,step:5,lab:10,start:s},answer:e}},
  ()=>{const s=10*R(10,14),n=R(2,5);let e=s;for(let i=0;i<n;i++)e+=10;return{topic:'Sayı doğrusu',text:`Tavşan ${s} sayısından başladı. Onar onar ${n} kez zıpladı. Nereye geldi?`,say:`Tavşan ${s} sayısından başladı. Onar onar ${n} kez zıpladı. Geldiği yere dokun.`,type:'nline',nl:{lo:100,hi:200,step:10,lab:50,start:s},answer:e}},
  ()=>{let v;do{v=100+R(1,19)*5}while(v===150);return{topic:'Sayı doğrusu',text:'Kırmızı ok hangi sayıyı gösteriyor?',say:'Kırmızı ok sayı doğrusunda hangi sayıyı gösteriyor?',html:`<div class="qz-nl">${nlineSvg(100,200,5,50,{arrow:v})}</div>`,type:'pad',answer:v,hint:'Çizgiler beşer beşer ilerliyor.'}},
  ()=>{const a=R(10,80),d=pick([5,10,15]);return padT('Sayı doğrusu',`${a} ve ${a+d+d} sayılarının tam ortasındaki sayı kaçtır?`,a+d,`${a} + ${d} = ${a+d}, ${a+d} + ${d} = ${a+d+d}`,'İki uçtan birer birer ortaya yaklaş.')},
  gNLOku],
 oruntu:[
  ()=>{const s=R(1,20),k=R(1,3);let v=s,q=[v];for(let i=0;i<5;i++){v+=k+i;q.push(v)}return bigT('Örüntüler',q.slice(0,5).join(', ')+', ▢','Sayılar her adımda biraz daha çok artıyor. Sıradaki sayı kaçtır?',q[5],`Artış her adımda 1 büyüyor. Son adım: ${q[4]} + ${k+4} = ${q[5]}`)},
  ()=>{const s=R(5,30),a=R(6,12),b=R(2,4);let v=s,q=[v];for(let i=0;i<6;i++){v+=i%2?-b:a;q.push(v)}return bigT('Örüntüler',q.slice(0,6).join(', ')+', ▢','Sayılar bir artıyor, bir azalıyor. Sıradaki sayı kaçtır?',q[6],`Bir ${a} artıyor, bir ${b} azalıyor.`)},
  ()=>{const st=pick([15,20,25,50]),s=R(1,9)*10,m=R(1,3);const q=[s];for(let i=0;i<4;i++)q.push(q[i]+st);return bigT('Örüntüler',q.map((x,i)=>i===m?'▢':x).join(', '),'Boş kutuya hangi sayı gelir?',q[m],`Her adımda ${st} artıyor.`)},
  ()=>{const st=pick([3,4,5,10]),q=[R(60,99)];for(let i=0;i<4;i++)q.push(q[i]-st);return bigT('Örüntüler',q.slice(0,4).join(', ')+', ▢','Geriye doğru sayıyoruz. Sıradaki sayı kaçtır?',q[4],`Her adımda ${st} azalıyor.`)},
  ()=>{const tek=Math.random()<.5,L=[],S=new Set();while(L.length<4){const a=R(11,49),b=R(11,49),t=(a+b)%2===1;if(t!==(L.length===0?tek:!tek)||S.has(a+'+'+b))continue;S.add(a+'+'+b);L.push([a,b])}const f=x=>`${x[0]} + ${x[1]}`;return mcT('Tek ve çift',`Hangi işlemin sonucu ${tek?'tek':'çift'} sayıdır?`,f(L[0]),L.slice(1).map(f),`${f(L[0])} = ${L[0][0]+L[0][1]}`,'Birler basamağına bakman yeter.')},
  gOruntu,gTekCift],
 kesir:[
  ()=>{const kind=pick(['pizza','cik']),[parts,w,n]=pick([[8,'yarısını',4],[8,'çeyreğini',2],[8,'üç çeyreğini',6],[4,'üç çeyreğini',3],[6,'yarısını',3]]);const nm=kind==='pizza'?'Pizzanın':'Çikolatanın';
    return{topic:'Kesirler',text:`${nm} ${w} boya.`,say:`Parçalara dokunarak ${nm.toLocaleLowerCase('tr')} ${w} boya.`,type:'frac',kind,parts,answer:n}},
  ()=>{const p=pick([6,8]),y=R(1,p-2);return padT('Kesirler',`Bir pizza ${p} eş parçaya bölündü. ${y} parçası yendi. Kaç parça kaldı?`,p-y,`${p} − ${y} = ${p-y}`)},
  ()=>{const [t,a,w]=pick([['Bir bütünde kaç çeyrek vardır?',4,'4 çeyrek 1 bütün eder.'],['Bir yarımda kaç çeyrek vardır?',2,'2 çeyrek 1 yarım eder.'],['2 bütün elmada kaç yarım vardır?',4,'2 yarım + 2 yarım = 4 yarım.'],['3 bütün elmada kaç yarım vardır?',6,'2 + 2 + 2 = 6 yarım.'],['2 bütün pizzada kaç çeyrek vardır?',8,'4 + 4 = 8 çeyrek.'],['Bir bütünü tamamlamak için 3 çeyreğe kaç çeyrek eklenir?',1,'4 çeyrek 1 bütün eder.']]);return mcT('Kesirler',t,a,[1,2,3,4,5,6,8].filter(x=>x!==a).sort((x,y)=>Math.abs(x-a)-Math.abs(y-a)).slice(0,3),w)},
  ()=>{const [t,a,o]=pick([['Hangisi en büyük?','bütün',['yarım','çeyrek','iki çeyrek']],['Hangisi en küçük?','çeyrek',['yarım','bütün','üç çeyrek']],['Hangisi yarıma eşittir?','iki çeyrek',['bir çeyrek','üç çeyrek','dört çeyrek']],['Hangisi bir bütüne eşittir?','iki yarım',['bir yarım','iki çeyrek','üç çeyrek']]]);return mcT('Kesirler',t+' (aynı pizza)',a,o)},
  gKesirMC],
 geometri:[
  ()=>{const [x,y]=shuffle(Object.values(CIS)).slice(0,2),k=pick([['yüz','y'],['köşe','k'],['ayrıt','a']]);return padT('Geometrik cisimler',`Bir ${x.N} ve bir ${y.N} toplam kaç ${k[0]===`yüz`?'yüzü':k[0]==='köşe'?'köşesi':'ayrıtı'} vardır?`,x[k[1]]+y[k[1]],`${x[k[1]]} + ${y[k[1]]} = ${x[k[1]]+y[k[1]]}`,k[0]==='ayrıt'?'Ayrıt, iki yüzün birleştiği çizgidir.':'Önce her cismi ayrı say.')},
  ()=>{const s=pick(Object.keys(CIS));return Object.assign(padT('Geometrik cisimler',`Bu cismin kaç ayrıtı vardır?`,CIS[s].a,'Alttaki, üstteki ve yandaki çizgileri ayrı ayrı say.','Ayrıt, iki yüzün birleştiği çizgidir. Arkada kalanları da say.'),{html:`<div class="qz-shape">${SH[s]()}</div>`})},
  ()=>{const [x,y,z]=[pick(KEN),pick(KEN),pick(KEN)];return padT('Düzlem şekiller',`Bir ${x[0]}, bir ${y[0]} ve bir ${z[0]} toplam kaç kenarı vardır?`,x[1]+y[1]+z[1],`${x[1]} + ${y[1]} + ${z[1]} = ${x[1]+y[1]+z[1]}`)},
  ()=>{const [t,a,o,w]=pick([['Hangi cismin hiç köşesi ve düz yüzü yoktur?','küre',['küp','silindir','üçgen prizma'],'Kürenin her yanı yuvarlaktır.'],['Hangi cisim hem yuvarlanır hem de üst üste dizilir?','silindir',['küre','küp','üçgen prizma'],'Silindirin iki düz tabanı vardır.'],['5 yüzü olan cisim hangisidir?','üçgen prizma',['küp','dikdörtgen prizma','küre'],'2 üçgen ve 3 dikdörtgen yüz.'],['Bütün yüzleri kare olan cisim hangisidir?','küp',['dikdörtgen prizma','üçgen prizma','silindir'],'Küpün 6 yüzü de karedir.']]);return mcT('Geometrik cisimler',t,a,o,w)},
  gSimetri,gSimetri,gEslestirGeo],
 veri:[zVeri]
};
function gKarsilastir3(){const a=R(101,989);let b=pick([+String(a).split('').reverse().join(''),a+10,a-10,a+1,R(101,989)]);if(b<101||b>998)b=a;return{topic:'Basamaklar',text:`${a} ◯ ${b}`,say:`${a} ile ${b} sayısını karşılaştır.`,big:true,type:'cmp',answer:cmpS(a,b),why:'Önce yüzlüklere, sonra onluklara, sonra birliklere bak.'}}
/* konunun çok zor sorularından n tane; her tür bir kez gelmeden tekrarlamaz, aynı soru iki kez gelmez */
Object.keys(Z).forEach(k=>delete Z[k]);Object.assign(Z,{sayilar:[gSayi],ritmik:[gRitim],toplama:[gTop,gTopOB],uctoplanan:[gUc],islemler:[gKars],deste:[gDz]});
function zorSor(t,n){if(t==='problem')return rep(gPrb,n);const out=[],seen=new Set();let bag=[],g=0;
  while(out.length<n&&g++<200){if(!bag.length)bag=shuffle(Z[t]);const q=bag.pop()();const k=q.text+JSON.stringify(q.answer||q.pairs||q.cells||q.nums||'')+(q.html||'');if(seen.has(k))continue;seen.add(k);out.push(()=>q)}return out}
const zorHepsi=()=>[...Object.keys(Z),'problem'];

/* ---------- konular ---------- */
const gEksikT=()=>gEksik('+'),gEksikC=()=>gEksik('-'),gEslT=()=>gEslestirOp('+'),gEslC=()=>gEslestirOp('-'),gProbT=()=>gProblem('+'),gProbC=()=>gProblem('-');
const rep=(f,n)=>Array.from({length:n},()=>f);
/* ---------- 3. Tema: İşlemlerden Cebirsel Düşünmeye ---------- */
const yak10=n=>Math.round(n/10)*10;
function nf5(lo,hi){let v;do{v=R(lo,hi)}while(v%10===5);return v}
function gTahminT(){let a,b;do{a=nf5(12,LV===1?48:78);b=nf5(11,Math.max(11,94-a))}while(yak10(a)+yak10(b)>100||a+b>99);const ans=yak10(a)+yak10(b);
  return{topic:'Tahmin',text:`${a} + ${b} toplamını en yakın onluklarla tahmin et.`,say:`${a} artı ${b}. Sayıları en yakın onluğa yuvarla ve toplamı tahmin et.`,type:'mc',answer:ans,options:optsS(ans,[ans+10,ans-10,a+b,ans+20].filter(v=>v>0&&v<=100)),why:`${a} → ${yak10(a)}, ${b} → ${yak10(b)}. ${yak10(a)} + ${yak10(b)} = ${ans}`}}
function gTahminC(){let a,b;do{a=nf5(35,98);b=nf5(11,a-12)}while(yak10(a)-yak10(b)<=0);const ans=yak10(a)-yak10(b);
  return{topic:'Tahmin',text:`${a} − ${b} farkını en yakın onluklarla tahmin et.`,say:`${a} eksi ${b}. Sayıları en yakın onluğa yuvarla ve farkı tahmin et.`,type:'mc',answer:ans,options:optsS(ans,[ans+10,ans-10,a-b,ans+20].filter(v=>v>0)),why:`${a} → ${yak10(a)}, ${b} → ${yak10(b)}. ${yak10(a)} − ${yak10(b)} = ${ans}`}}
function gYakin(){const n=nf5(11,LV===1?59:94);const ans=yak10(n);
  return{topic:'Tahmin',text:`${n} sayısı hangi onluğa daha yakındır?`,say:`${n} sayısı hangi onluğa daha yakındır?`,type:'mc',answer:ans,options:optsS(ans,[ans+10,ans-10,Math.floor(n/10)*10===ans?ans+10:ans-10].filter(v=>v>0)),why:`${n}, ${ans} sayısına daha yakın.`}}
function gZihin(){const k=R(0,3);let a,b,op;
  if(k===0){a=R(1,6)*10;b=R(1,9-a/10)*10;op='+'}else if(k===1){a=R(2,7)*10;b=R(11,99-a);if(b%10===0)b++;op='+'}
  else if(k===2){a=R(3,9)*10;b=R(1,a/10-1)*10;op='−'}else{a=R(25,99);b=R(1,Math.floor(a/10)-1)*10;op='−'}
  const ans=op==='+'?a+b:a-b;return{topic:'Zihinden işlem',text:`${a} ${op} ${b} = ?`,say:`Zihninden yap: ${a} ${op==='+'?'artı':'eksi'} ${b} kaç eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans)}}
function gVerT(){const a=R(8,LV===1?30:60),c=R(a+4,99),b=c-a;return Math.random()<.5?{topic:'Verilmeyen toplanan',text:`${a} + ▢ = ${c}`,say:`${a} artı kaç ${c} eder?`,big:true,type:MODE(),answer:b,options:mcFrom(b),why:`${c} − ${a} = ${b}`}:{topic:'Verilmeyen toplanan',text:`▢ + ${a} = ${c}`,say:`Kaç artı ${a}, ${c} eder?`,big:true,type:MODE(),answer:b,options:mcFrom(b),why:`${c} − ${a} = ${b}`}}
function gVerEks(){const b=R(10,45),f=R(5,99-b),a=b+f;return{topic:'Verilmeyen eksilen',text:`▢ − ${b} = ${f}`,say:`Kaç eksi ${b}, ${f} eder?`,big:true,type:MODE(),answer:a,options:mcFrom(a),why:`Kalan artı çıkan eşittir eksilen: ${f} + ${b} = ${a}`}}
function gVerCik(){const a=R(30,98),b=R(8,a-6),f=a-b;return{topic:'Verilmeyen çıkan',text:`${a} − ▢ = ${f}`,say:`${a} eksi kaç, ${f} eder?`,big:true,type:MODE(),answer:b,options:mcFrom(b),why:`Eksilen eksi kalan eşittir çıkan: ${a} − ${f} = ${b}`}}
function gTerim(){const k=R(0,2);const b=R(11,40),f=R(8,55),a=b+f;
  if(k===0)return{topic:'Terimler',text:`Bir çıkarma işleminde çıkan ${b}, fark ${f}. Eksilen kaçtır?`,say:`Bir çıkarma işleminde çıkan ${b}, fark ${f}. Eksilen kaçtır?`,type:'pad',answer:a,why:`${f} + ${b} = ${a}`};
  if(k===1)return{topic:'Terimler',text:`Bir çıkarma işleminde eksilen ${a}, fark ${f}. Çıkan kaçtır?`,say:`Bir çıkarma işleminde eksilen ${a}, fark ${f}. Çıkan kaçtır?`,type:'pad',answer:b,why:`${a} − ${f} = ${b}`};
  return{topic:'Terimler',text:`Bir toplama işleminde toplam ${a}, toplananlardan biri ${b}. Diğer toplanan kaçtır?`,say:`Bir toplama işleminde toplam ${a}, toplananlardan biri ${b}. Diğer toplanan kaçtır?`,type:'pad',answer:f,why:`${a} − ${b} = ${f}`}}
function gEsit(){const k=R(0,2);
  if(k===0){const a=R(10,40),b=R(5,30),c=R(5,a+b-5),ans=a+b-c;return{topic:'Eşitlik',text:`${a} + ${b} = ▢ + ${c}`,say:`${a} artı ${b}, kaç artı ${c} eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans),why:`${a} + ${b} = ${a+b}. ${a+b} − ${c} = ${ans}`}}
  if(k===1){const a=R(30,80),b=R(8,a-15),c=R(5,a-b-3),ans=a-b-c;return{topic:'Eşitlik',text:`${a} − ${b} = ${c} + ▢`,say:`${a} eksi ${b}, ${c} artı kaç eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans),why:`${a} − ${b} = ${a-b}. ${a-b} − ${c} = ${ans}`}}
  const a=R(10,40),b=R(5,30),c=R(a+b+5,99),ans=c-(a+b);return{topic:'Eşitlik',text:`${a} + ${b} = ${c} − ▢`,say:`${a} artı ${b}, ${c} eksi kaç eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans),why:`${a} + ${b} = ${a+b}. ${c} − ${a+b} = ${ans}`}}
function gSekil(){const k=R(0,1);
  if(k===0){const x=R(10,40),p=R(10,40),y=R(10,40),q=R(10,40);const ans=x+y;if(x+p>99||y+q>99||ans>99)return gSekil();
    return{topic:'Şekilli işlem',text:`◯ + ${p} = ${x+p}\n▲ + ${q} = ${y+q}\n◯ + ▲ = ?`,say:`Daire artı ${p}, ${x+p} eder. Üçgen artı ${q}, ${y+q} eder. Daire artı üçgen kaç eder?`,type:'mc',answer:ans,options:mcFrom(ans),why:`◯ = ${x}, ▲ = ${y}. ${x} + ${y} = ${ans}`}}
  const s=R(5,20),a=s+R(5,20),m=R(20,40),d=R(10,m-5);const dot=m+d,ans=dot-s;
  return{topic:'Şekilli işlem',text:`${a} − ★ = ${a-s}\n● − ${d} = ${m}\n● − ★ = ?`,say:`${a} eksi yıldız, ${a-s} eder. Nokta eksi ${d}, ${m} eder. Nokta eksi yıldız kaç eder?`,type:'mc',answer:ans,options:mcFrom(ans),why:`★ = ${s}, ● = ${dot}. ${dot} − ${s} = ${ans}`}}
function gDeste(){const k=R(0,5);
  if(k===0){const n=R(2,LV===1?5:9);return{topic:'Deste ve düzine',text:`${n} deste kaç tanedir?`,say:`${n} deste kaç tanedir?`,type:'pad',answer:n*10,why:`1 deste 10 tanedir. ${n} deste ${n*10} tane.`}}
  if(k===1){const n=R(1,LV===1?3:6);return{topic:'Deste ve düzine',text:`${n} düzine kaç tanedir?`,say:`${n} düzine kaç tanedir?`,type:'pad',answer:n*12,why:`1 düzine 12 tanedir.`}}
  if(k===2)return{topic:'Deste ve düzine',text:`1 deste, 1 düzineden kaç tane eksiktir?`,say:`1 deste, 1 düzineden kaç tane eksiktir?`,type:'mc',answer:2,options:[1,2,10,12],why:`12 − 10 = 2`};
  if(k===3){const n=pick([1,2,3]),m=R(2,9),t=n*12;const it=pick(['yumurtanın','bardağın','tabağın']);return{topic:'Deste ve düzine',text:`${n} düzine ${it} ${m} tanesi kırıldı. Kaç tane sağlam kaldı?`,say:`${n} düzine ${it} ${m} tanesi kırıldı. Kaç tane sağlam kaldı?`,type:'pad',answer:t-m,why:`${n} düzine = ${t}. ${t} − ${m} = ${t-m}`}}
  if(k===4){const d=R(1,4),z=R(1,3),t=d*10+z*12;return{topic:'Deste ve düzine',text:`Bir kutuda ${d} deste ile ${z} düzine kalem var. Kutuda kaç kalem var?`,say:`Bir kutuda ${d} deste ile ${z} düzine kalem var. Kutuda kaç kalem var?`,type:'pad',answer:t,why:`${d*10} + ${z*12} = ${t}`}}
  const n=R(2,5),m=R(2,8);return{topic:'Deste ve düzine',text:`${n} deste kalemin ${m} tanesi kırmızı, diğerleri mavi. Kaç mavi kalem var?`,say:`${n} deste kalemin ${m} tanesi kırmızı, diğerleri mavi. Kaç mavi kalem var?`,type:'pad',answer:n*10-m,why:`${n*10} − ${m} = ${n*10-m}`}}
function gProb3(){const k=R(0,6);const ad=pick(['Ela','Ayşe','Can','Mert','Nil','Efe']);
  if(k===0){const b=R(7,10),f=R(20,30);return{topic:'Problem',text:`Ben ${b} yaşındayım. Annem benden ${f} yaş büyük. İkimizin yaşları toplamı kaçtır?`,say:`Ben ${b} yaşındayım. Annem benden ${f} yaş büyük. İkimizin yaşları toplamı kaçtır?`,type:'pad',answer:b+b+f,why:`Annem ${b+f}. ${b} + ${b+f} = ${b*2+f}`}}
  if(k===1){const a=R(7,12),b=R(10,16),y=R(2,4);return{topic:'Problem',text:`${ad} ${a}, ablası ${b} yaşında. ${y} yıl sonra ikisinin yaşları toplamı kaç olur?`,say:`${ad} ${a}, ablası ${b} yaşında. ${y} yıl sonra ikisinin yaşları toplamı kaç olur?`,type:'pad',answer:a+b+2*y,why:`${a+y} + ${b+y} = ${a+b+2*y}`}}
  if(k===2){const t=R(40,90),x=R(10,25),y=R(10,t-x-5);const it=pick(['ağacın','kitabın','kalemin']);const [w1,w2,w3]=it==='ağacın'?['elma','erik','armut ağacı']:it==='kitabın'?['öykü','masal','şiir kitabı']:['mavi','sarı','kırmızı kalem'];
    return{topic:'Problem',text:`${t} ${it} ${x}'i ${w1}, ${y}'si ${w2}, diğerleri ${w3}. Kaç tane ${w3} var?`,say:`${t} ${it} ${x} tanesi ${w1}, ${y} tanesi ${w2}, diğerleri ${w3}. Kaç tane ${w3} var?`,type:'pad',answer:t-x-y,why:`${t} − ${x} − ${y} = ${t-x-y}`}}
  if(k===3){const t=R(50,96),a=R(10,30),b=R(10,t-a-5);return{topic:'Problem',text:`${t} sayfalık kitabın önce ${a}, sonra ${b} sayfasını okudum. Geriye kaç sayfa kaldı?`,say:`${t} sayfalık kitabın önce ${a}, sonra ${b} sayfasını okudum. Geriye kaç sayfa kaldı?`,type:'pad',answer:t-a-b,why:`${t} − ${a} − ${b} = ${t-a-b}`}}
  if(k===4){const a=R(15,40),f=R(3,12);return{topic:'Problem',text:`Bir sınıfta ${a} kız, kızlardan ${f} fazla erkek öğrenci var. Sınıfta toplam kaç öğrenci var?`,say:`Bir sınıfta ${a} kız, kızlardan ${f} fazla erkek öğrenci var. Sınıfta toplam kaç öğrenci var?`,type:'pad',answer:a+a+f,why:`Erkek ${a+f}. ${a} + ${a+f} = ${2*a+f}`}}
  if(k===5){const a=R(25,48),h=R(4,10);return{topic:'Problem',text:`${ad} ${a} kilogram. Kardeşi ondan ${h} kilogram hafif. İkisinin tartıları toplamı kaç kilogram?`,say:`${ad} ${a} kilogram. Kardeşi ondan ${h} kilogram hafif. İkisinin tartıları toplamı kaç kilogramdır?`,type:'pad',answer:2*a-h,why:`Kardeşi ${a-h}. ${a} + ${a-h} = ${2*a-h}`}}
  const kal=R(10,30),har=R(10,40);return{topic:'Problem',text:`Cebimdeki paranın ${har} lirasını harcadım, ${kal} lira kaldı. Cebimde başta kaç lira vardı?`,say:`Cebimdeki paranın ${har} lirasını harcadım, ${kal} lira kaldı. Cebimde başta kaç lira vardı?`,type:'pad',answer:har+kal,why:`${kal} + ${har} = ${har+kal}`}}

/* ---------- Mila'nın çalışma kitabı: 2. Tema sonu + 3. Tema s.1–24 ---------- */
function o3(ans,c){const s=[ans];c.forEach(v=>{if(v!=null&&v!==ans&&s.indexOf(v)<0&&s.length<3&&(typeof v!=='number'||v>=0))s.push(v)});let k=1;while(s.length<3){const v=ans+k*10;if(v>=0&&s.indexOf(v)<0)s.push(v);k=k>0?-k:-k+1}return shuffle(s)}
const AD=['Ela','Ayşe','Can','Efe','Nil','Ali','Ece','Deniz','Sinem','Emre'];
const ADX=[['Ela',"Ela'nın","Ela'dan"],['Can',"Can'ın","Can'dan"],['Efe',"Efe'nin","Efe'den"],['Nil',"Nil'in","Nil'den"],['Ali',"Ali'nin","Ali'den"],['Ece',"Ece'nin","Ece'den"],['Deniz',"Deniz'in","Deniz'den"],['Emre',"Emre'nin","Emre'den"]];
const Q3=(topic,text,ans,c,say,why)=>({topic,text,say:say||text,type:c?'mc':'pad',answer:ans,options:c?o3(ans,c):null,why});
/* sayılar ve basamaklar */
function gSayi(){const k=R(0,6);
  if(k===0){const d=R(1,9),big=Math.random()<.5,ans=big?d*10+9:d*10;return Q3('Sayılar',`Onlar basamağında ${d} rakamı bulunan iki basamaklı en ${big?'büyük':'küçük'} sayı kaçtır?`,ans,big?[d*10,d+90,d*10+1]:[d,d*10+1,d*11],`Onlar basamağında ${d} rakamı bulunan iki basamaklı en ${big?'büyük':'küçük'} sayı kaçtır?`,`En ${big?'büyük':'küçük'}: ${ans}`)}
  if(k===1){const n=R(15,95),b=Math.random()<.5;const ans=b?n+1:n-1;return Q3('Sayılar',`${n} sayısından ${b?'büyük en küçük':'küçük en büyük'} doğal sayı kaçtır?`,ans,[b?n-1:n+1,n,b?n+10:n-10],`${n} sayısından ${b?'büyük en küçük':'küçük en büyük'} doğal sayı kaçtır?`)}
  if(k===2){const a=R(11,49),b=R(51,98);const ans=Math.floor(a/10)*10+Math.floor(b/10)*10;return Q3('Basamak değeri',`${a} ve ${b} sayılarının onlar basamağındaki rakamların basamak değerleri toplamı kaçtır?`,ans,[Math.floor(a/10)+Math.floor(b/10),a%10+b%10,ans+10],null,`${Math.floor(a/10)*10} + ${Math.floor(b/10)*10} = ${ans}`)}
  if(k===3){const o=R(3,9),b=R(0,9),n=o*10+b,m=R(11,n-5);return Q3('Basamak değeri',`${o} onluk ${b} birlikten oluşan sayı ${m} sayısından kaç fazladır?`,n-m,[n-m+10,n-m-1,n+m].filter(v=>v<100),`${o} onluk ${b} birlikten oluşan sayı, ${m} sayısından kaç fazladır?`,`${n} − ${m} = ${n-m}`)}
  if(k===4){const t=R(3,9)*10,max=Math.random()<.5;const ans=max?t+4:t-5;return Q3('En yakın onluk',`Cebimdeki para ${t} TL'ye daha yakındır. Cebimdeki para en ${max?'çok':'az'} kaç lira olabilir?`,ans,max?[t+5,t+9,t-1]:[t-6,t-9,t+1],`Cebimdeki para ${t} liraya daha yakındır. Cebimdeki para en ${max?'çok':'az'} kaç lira olabilir?`,max?`${t+4} hâlâ ${t} sayısına yakın, ${t+5} değil.`:`${t-5} sayısı ${t} sayısına yakın kabul edilir.`)}
  if(k===5){const n=R(12,88);return Q3('Sayılar',`${n} sayısından bir önce ve bir sonra gelen sayıların toplamı kaçtır?`,2*n,null,null,`${n-1} + ${n+1} = ${2*n}`)}
  const a=R(2,8),b=R(1,9),c=R(2,8),d=R(1,9);const A=a*10+b,B=c*10+d;if(A===B)return gSayi();
  const st=[`A, B'den büyüktür.`,`B, A'dan büyüktür.`];const wrong=A>B?st[1]:st[0];const x=`A sayısında ${a} onluk ${b} birlik, B sayısında ${c} onluk ${d} birlik var.`;
  return{topic:'Karşılaştırma',text:x+' Hangisi söylenemez?',say:`A sayısında ${a} onluk ${b} birlik, B sayısında ${c} onluk ${d} birlik var. Hangisi söylenemez?`,type:'mc',answer:wrong,options:shuffle([st[0],st[1],`A ile B'nin toplamı ${A+B}'dir.`]),why:`A = ${A}, B = ${B}`}}
/* ritmik sayma */
function gRitim(){const k=R(0,3);
  if(k===0){const st=pick([2,3,4,5,10]),n=R(3,5),son=st*R(2,8),geri=Math.random()<.5;const ilk=geri?son+st*n:son-st*n;if(ilk<0||ilk>100)return gRitim();
    const y=geri?'geriye':'ileriye';const sw=['','','ikişer','üçer','dörder','beşer','','','','','onar'][st];
    return Q3('Ritmik sayma',`${pick(AD)}, bir sayıdan başlayarak ${y} doğru ${sw} ritmik ${n} kez saydı. En son ${son} sayısını söyledi. İlk söylediği sayı kaçtır?`,ilk,[geri?son-st*n:son+st*n,ilk+st,ilk-st].filter(v=>v>=0),null,`${son} ${geri?'+':'−'} ${st*n} = ${ilk}`)}
  if(k===1){const mk=(s,st,rev)=>{let a=Array.from({length:5},(_,i)=>s+i*st);if(rev)a.reverse();return a};
    const A=mk(R(1,4)*5,5,false),B=mk(R(5,10)*2,2,true),C=mk(R(3,8)*3,3,false);const L=[A,B,C];const w=R(0,2);const bad=L[w].slice();const i=R(1,3);bad[i]+=pick([1,-1]);L[w]=bad;
    const sx=L.map(a=>a.join(' - '));return{topic:'Ritmik sayma',text:'Aşağıdaki ritmik saymalardan hangisinde yanlışlık yapılmıştır?',say:'Aşağıdaki ritmik saymalardan hangisinde yanlışlık yapılmıştır?',type:'mc',answer:sx[w],options:shuffle(sx),why:`${sx[w]} dizisinde ${bad[i]} yanlış.`}}
  if(k===2){const st=pick([2,3,4,5]),s=st*R(1,5);const a=Array.from({length:6},(_,i)=>s+i*st);const ans=a[3]+a[4];
    return Q3('Ritmik sayma',`${a[0]} - ${a[1]} - ${a[2]} - ? - ? - ${a[5]}\nRitmik saymada verilmeyen sayıların toplamı kaçtır?`,ans,[ans+st,ans-st,a[3]+a[5]],`${a[0]}, ${a[1]}, ${a[2]}, boş, boş, ${a[5]}. Ritmik saymada verilmeyen sayıların toplamı kaçtır?`,`${a[3]} + ${a[4]} = ${ans}`)}
  const st=pick([2,3,5,10]),s=st*R(1,6);const a=Array.from({length:6},(_,i)=>s+i*st);const p=R(1,4);const sh=a.map((v,i)=>i===p?'?':v).join(' - ');
  return Q3('Ritmik sayma',`${sh}\n? yerine hangi sayı gelmelidir?`,a[p],[a[p]+1,a[p]-st+1,a[p]+st],null)}
/* toplama */
function gTop(){let a,b;if(LV===1){a=R(12,49);b=R(11,40)}else{a=R(18,69);b=R(13,Math.min(79,99-a))}if(a+b>99){b=99-a}
  if(a%10+b%10<10&&Math.random()<.7)return gTop();const ans=a+b;return{topic:'Toplama',text:`${a} + ${b} = ?`,say:`${a} artı ${b} kaç eder?`,big:true,type:MODE(),answer:ans,options:mcFrom(ans)}}
function gTopOB(){const a=R(21,69),b=R(12,99-a);const k=R(0,1);const to=Math.floor(a/10)+Math.floor(b/10),bi=a%10+b%10;
  return k?Q3('Onluk ve birlik',`${a} + ${b} işleminde toplanan onlukların sayısı kaçtır?`,to,[to*10,bi,to+1],null,`${Math.floor(a/10)} onluk + ${Math.floor(b/10)} onluk = ${to} onluk`)
   :Q3('Onluk ve birlik',`${a} + ${b} işleminde birlikler toplanınca kaç birlik olur?`,bi,[bi+10,to,bi-1],null,`${a%10} + ${b%10} = ${bi}`)}
function gUc(){let a,b,c;do{a=R(12,LV===1?35:55);b=R(10,35);c=R(4,30)}while(a+b+c>99||(a%10+b%10+c%10)<10&&Math.random()<.6);const ans=a+b+c;
  return Math.random()<.75?{topic:'Üç toplananlı',text:`${a} + ${b} + ${c} = ?`,say:`${a} artı ${b} artı ${c} kaç eder?`,big:true,type:'pad',answer:ans}
   :(()=>{const [x,y,z]=shuffle(ADX.slice()).slice(0,3);return Q3('Üç toplananlı',`${x[1]} ${a}, ${y[1]} ${b}, ${z[1]} ${c} kalemi var. Üçünün toplam kaç kalemi vardır?`,ans,[ans+10,ans-10,ans+1],null,`${a} + ${b} + ${c} = ${ans}`)})()}
function gKars(){const k=R(0,3);
  if(k===0){const big=Math.random()<.5;const L=[];while(L.length<3){const a=R(15,60),b=R(11,99-a);if(!L.some(x=>x[0]+x[1]===a+b))L.push([a,b])}const s=L.map(x=>`${x[0]} + ${x[1]}`);const v=L.map(x=>x[0]+x[1]);const bi=v.indexOf(big?Math.max(...v):Math.min(...v));
    return{topic:'Karşılaştırma',text:`Aşağıdaki işlemlerden hangisinin toplamı en ${big?'büyüktür':'küçüktür'}?`,say:`Aşağıdaki işlemlerden hangisinin toplamı en ${big?'büyüktür':'küçüktür'}?`,type:'mc',answer:s[bi],options:shuffle(s),why:L.map((x,i)=>`${s[i]} = ${v[i]}`).join(', ')}}
  if(k===1){const L=[];while(L.length<3){const a=R(25,69),b=R(11,99-a);if(a%10+b%10>=10&&!L.some(x=>x[0]===a||x[0]+x[1]===a+b))L.push([a,b])}const w=R(0,2);const s=L.map((x,i)=>`${x[0]} + ${x[1]} = ${i===w?x[0]+x[1]-10:x[0]+x[1]}`);
    return{topic:'Yanlış olanı bul',text:'Aşağıdaki toplama işlemlerinden hangisi yanlış yapılmıştır?',say:'Aşağıdaki toplama işlemlerinden hangisi yanlış yapılmıştır?',type:'mc',answer:s[w],options:shuffle(s),why:`${L[w][0]} + ${L[w][1]} = ${L[w][0]+L[w][1]}; elde unutulmuş.`}}
  if(k===2){const a=R(15,40),b=R(10,30),c=R(20,45),d=R(5,9);if(a+b+c+d>99)return gKars();const A=a+b,B=c+d,ans=A+B;
    return Q3('A ve B',`${a} + ${b} = A\n${c} + ${d} = B\nA + B işleminin sonucu kaçtır?`,ans,[ans+10,ans-10,ans-1],`${a} artı ${b} eşittir A. ${c} artı ${d} eşittir B. A artı B işleminin sonucu kaçtır?`,`A = ${A}, B = ${B}. ${A} + ${B} = ${ans}`)}
  const a=R(15,55),b=R(12,99-a);const ans=(a+b)%10;return Q3('Toplama',`${a} + ${b} işleminde toplamın birler basamağındaki rakam kaçtır?`,ans,[(a%10+b%10),Math.floor((a+b)/10),(ans+1)%10],null,`${a} + ${b} = ${a+b}`)}
/* problemler */
function gPrb(){const k=R(0,9);const [X,Yy]=shuffle(ADX.slice());const n1=X[0],n2=Yy[0];
  if(k===0){const b=R(7,9),f=R(22,28),ba=R(32,40);const ans=b+(b+f)+ba;return Q3('Problem',`Ben ${b} yaşındayım. Annem benden ${f} yaş büyüktür. Babam ${ba} yaşında olduğuna göre üçümüzün yaşları toplamı kaçtır?`,ans,[b+f+ba,ans+10,ans-1],null,`Annem ${b+f}. ${b} + ${b+f} + ${ba} = ${ans}`)}
  if(k===1){const a=R(18,30),f=R(5,12);const ans=a+a+f;return Q3('Problem',`Öykü kitabımı birinci gün ${a}, ikinci gün birinci günden ${f} sayfa fazla okuyarak bitirdim. Okuduğum kitap kaç sayfadır?`,ans,[a+f,ans-f,ans+10],null,`2. gün ${a+f}. ${a} + ${a+f} = ${ans}`)}
  if(k===2){const a=R(22,40),f=R(3,9);const ans=2*a+f;return Q3('Problem',`${n1} ${a} kilogram geliyor. ${n2}, ${X[2]} ${f} kilogram fazladır. İkisinin tartıları toplamı kaç kilogramdır?`,ans,[a+f,ans-2*f,ans+10],`${n1} ${a} kilogram geliyor. ${n2}, ondan ${f} kilogram fazladır. İkisinin tartıları toplamı kaç kilogramdır?`,`${n2} ${a+f} kg. ${a} + ${a+f} = ${ans}`)}
  if(k===3){const a=R(12,19),f=R(3,6);const ans=2*a+f;return Q3('Problem',`${n1} ${a} yaşındadır. Ablası ile arasında ${f} yaş vardır. İkisinin yaşları toplamı kaçtır?`,ans,[a+f,2*a-f,ans+10],null,`Ablası ${a+f}. ${a} + ${a+f} = ${ans}`)}
  if(k===4){const a=R(20,48),b=R(15,30),c=R(8,20);if(a+b+c>99)return gPrb();const ans=a+b+c;return Q3('Problem',`Kitaplığımda ${a} öykü, ${b} masal, ${c} şiir kitabı var. Kitaplığımda toplam kaç kitap vardır?`,ans,[ans+10,ans-10,a+b],null,`${a} + ${b} + ${c} = ${ans}`)}
  if(k===5){const a=R(20,40),f=R(8,15);const ans=2*a+f;return Q3('Problem',`${X[1]} ${a} TL parası var. ${Yy[1]} ${X[2]} ${f} TL fazla parası var. İkisinin paraları toplamı kaç liradır?`,ans,[a+f,ans+10,ans-f],`${X[1]} ${a} lira parası var. ${Yy[1]} ondan ${f} lira fazla parası var. İkisinin paraları toplamı kaç liradır?`,`${n2}: ${a+f}. ${a} + ${a+f} = ${ans}`)}
  if(k===6){const a=R(14,20),f=R(3,8);const ans=2*a+f;return Q3('Problem',`Sınıfımızda ${a} kız, kızlardan ${f} fazla erkek öğrenci vardır. Sınıfımızın mevcudu kaçtır?`,ans,[a+f,ans+10,ans-1],null,`Erkek ${a+f}. ${a} + ${a+f} = ${ans}`)}
  if(k===7){const a=R(20,40),f=R(5,12);const ans=2*a+f;return Q3('Problem',`Bugün dünden ${f} sayfa fazla kitap okudum. Dün ${a} sayfa kitap okuduğuma göre iki günde kaç sayfa kitap okudum?`,ans,[a+f,ans+10,ans-f],null,`Bugün ${a+f}. ${a} + ${a+f} = ${ans}`)}
  if(k===8){const a=R(25,40),f=R(6,12);const ans=2*a+f;return Q3('Problem',`Bir manav ${a} kilogram elma, elmalardan ${f} kilogram fazla mandalina sattı. Manav kaç kilogram meyve satmıştır?`,ans,[a+f,ans+10,ans-f],null,`Mandalina ${a+f}. ${a} + ${a+f} = ${ans}`)}
  const a=R(30,60),b=R(15,35);if(a+b>99)return gPrb();return Q3('Problem',`Cebimde ${a} TL vardı. Babam ${b} TL daha verdi. Cebimde kaç lira oldu?`,a+b,[a+b+10,a+b-10,a+b+1],`Cebimde ${a} lira vardı. Babam ${b} lira daha verdi. Cebimde kaç lira oldu?`)}
/* deste ve düzine */
function gDz(){const k=R(0,9);
  if(k===0){const d=R(2,5),z=R(1,3);const t=d*10+z*12;return Q3('Deste ve düzine',`Bir kutuda ${d} deste ile ${z} düzine kalem var. Kutudaki kalemlerin sayısı kaçtır?`,t,[d*12+z*10,d+z,t+10],null,`${d*10} + ${z*12} = ${t}`)}
  if(k===1){const m=R(6,11);return Q3('Deste ve düzine',`2 düzine kalemin ${m} tanesi mavi, diğerleri siyah renklidir. Siyah renkli kalemlerin sayısı kaçtır?`,24-m,[20-m,12-m,24+m-20],null,`2 düzine = 24. 24 − ${m} = ${24-m}`)}
  if(k===2){const m=R(2,7);return Q3('Deste ve düzine',`Bir deste çiçeğin ${m} tanesini arkadaşlarıma verdim. Geriye kaç çiçeğim kaldı?`,10-m,[12-m,10+m,11-m],null,`1 deste = 10. 10 − ${m} = ${10-m}`)}
  if(k===3){const n=pick([2,3,4]);return Q3('Deste ve düzine',`${n} düzine kalem, ${n} deste kalemden kaç fazladır?`,2*n,[2,n,12*n-10],null,`${12*n} − ${10*n} = ${2*n}`)}
  if(k===4){const n=R(3,8);return Q3('Deste ve düzine',`${n} balonum var. Balonlarımı bir desteye tamamlamak için kaç balon gerekir?`,10-n,[12-n,n,10+n],null,`10 − ${n} = ${10-n}`)}
  if(k===5){const m=R(3,8),z=pick([1,2]);return Q3('Deste ve düzine',`${z} düzine bardağın ${m} tanesi kırıldı. Kaç tane sağlam bardak kaldı?`,12*z-m,[10*z-m,12*z+m,12*z-m+1],null,`${12*z} − ${m} = ${12*z-m}`)}
  if(k===6){const m=R(4,9),d=pick([2,3]);return Q3('Deste ve düzine',`${d} deste atacın ${m} tanesi siyah, diğerleri beyazdır. Beyaz ataçların sayısı kaçtır?`,10*d-m,[12*d-m,10*d+m,m],null,`${10*d} − ${m} = ${10*d-m}`)}
  if(k===7){const m=R(3,9),z=pick([1,2]);return Q3('Deste ve düzine',`${z} düzine kalemim vardı. Ablam ${m} kalem daha verdi. Kaç kalemim oldu?`,12*z+m,[10*z+m,12*z-m,12*z+m+10],null,`${12*z} + ${m} = ${12*z+m}`)}
  if(k===8){const n=R(13,18);return Q3('Deste ve düzine',`İpteki ${n} mandalın sayısı bir düzineden kaç tane fazladır?`,n-12,[n-10,n-11,12],`İpte ${n} mandal var. Mandalların sayısı bir düzineden kaç tane fazladır?`,`${n} − 12 = ${n-12}`)}
  return Q3('Deste ve düzine','Bir düzine balonun sayısı, bir deste balonun sayısından kaç tane fazladır?',2,[1,10],null,'12 − 10 = 2')}

const TOPICS={
 karisik:{n:'Karışık Quiz',d:'Bütün konulardan 12 soru',gen:()=>shuffle([gSayi,gSayi,gRitim,gRitim,gTop,gTopOB,gUc,gKars,gKars,gPrb,gPrb,gDz])},
 sayilar:{n:'Sayılar ve Basamaklar',d:'En büyük, en küçük, basamak değeri, en yakın onluk',gen:()=>rep(gSayi,10)},
 ritmik:{n:'Ritmik Sayma ve Örüntü',d:'İleri, geri sayma, örüntüler',gen:()=>shuffle([gRitim,gRitim,gRitim,gRitim,gRitim,gRitim,gOruntu,gOruntu,gRitim,gRitim])},
 toplama:{n:'Toplama İşlemi',d:'Eldeli toplama, onluk ve birlik',gen:()=>shuffle([gTop,gTop,gTop,gTop,gTop,gTopOB,gTopOB,gTop,gTop,gTopOB])},
 uctoplanan:{n:'Üç Toplananlı İşlemler',d:'Alt alta üç sayıyı topla',gen:()=>rep(gUc,10)},
 islemler:{n:'Hangisi? Karşılaştır',d:'En büyük toplam, yanlış işlem, A + B',gen:()=>rep(gKars,10)},
 problem:{n:'Problemler',d:'Yaş, kitap, para, tartı problemleri',gen:()=>rep(gPrb,10)},
 deste:{n:'Deste ve Düzine',d:'1 deste 10, 1 düzine 12',gen:()=>rep(gDz,10)}
};
/* İngilizce: Amaze Level 2 kitabı (quiz-en.js), ünite ünite */
const EN=window.MilaEN||null;
function enItem(it,unit){const t=it[0],T=unit.replace(/^Unit \d+ · /,'');
  const big=e=>`<div style="font-size:84px;line-height:1.1;text-align:center;margin:6px 0">${e}</div>`;
  if(t==='pic')return{topic:T,text:'What is this?',say:'What is this?',lang:'en',html:big(it[1]),type:'mc',answer:it[2],options:shuffle([it[2],...it[3]]),why:`${it[1]} = ${it[2]}`};
  if(t==='pick'){const m=it[3];return{topic:T,text:it[1],say:it[1],lang:'en',type:'mc',answer:m[it[2]],options:shuffle(Object.values(m)),big:false,why:`${m[it[2]]} doğru cevap.`}}
  if(t==='spell')return{topic:T,text:`Write the word. (${it[2].length} letters, first letter: ${it[2][0]})`,say:'Write the word.',lang:'en',html:big(it[1]),type:'text',answer:it[2],why:`${it[1]} = ${it[2]}`};
  if(t==='match')return{topic:T,text:it[1],say:it[1],lang:'en',type:'match',pairs:shuffle(it[2]).map(([l,r])=>({l,r}))};
  if(t==='yn')return{topic:T,text:it[2],say:it[1]+' . '+it[2],lang:'en',html:`<div class="qz-pass">${esc(it[1])}</div>`,type:'mc',answer:it[3],options:['Yes','No'],why:it[3]==='Yes'?'Metinde böyle yazıyor.':'Metinde böyle yazmıyor.'};
  return enQ(T,it[1],it[2],it[3],it[4]||'',it[5]||'')}
function enUnit(u,n){const idx=draw('EN'+u.k,u.items.length,n);return idx.map(i=>enItem(u.items[i],u.n))}
if(EN&&ING_ACIK){const tp={};EN.UNITS.forEach(u=>{tp[u.k]={ders:'ing',n:u.n,d:u.d+': 10 soru',gen:()=>hazir(enUnit(u,10))}});
  tp.enkarisik={ders:'ing',n:'İngilizce Karışık',d:'Bütün ünitelerden 12 soru',gen:()=>hazir(shuffle(EN.UNITS.flatMap(u=>enUnit(u,2))).slice(0,12))};
  Object.assign(TOPICS,tp)}
const isIng=t=>!!(TOPICS[t]&&TOPICS[t].ders==='ing');
const DERS=()=>EN&&ING_ACIK&&LS.get('mila-quiz-ders','mat')==='ing'?'ing':'mat';
/* seviye 3: konunun üçte biri çok zor havuzdan; seviye 4: tamamı */
Object.keys(TOPICS).filter(t=>!isIng(t)&&t!=='problem').forEach(t=>{const eski=TOPICS[t].gen;TOPICS[t].gen=()=>{if(LV<3)return eski();
  if(t==='karisik')return LV===4?shuffle(zorHepsi().flatMap(k=>zorSor(k,1))).slice(0,12):shuffle([...eski().slice(0,7),...shuffle(zorHepsi()).slice(0,5).flatMap(k=>zorSor(k,1))]);
  const L=eski();if(LV===4)return zorSor(t,Math.min(10,Math.max(8,L.length)));const n=Math.ceil(L.length/3);return shuffle([...shuffle(L).slice(n),...zorSor(t,n)])}});
const nTopics=d=>Object.keys(TOPICS).filter(k=>(d==='ing')===isIng(k)).length-1;
const DAILY=[gSayi,gRitim,gTop,gTopOB,gUc,gKars,gPrb,gPrb,gDz,gDz];

/* ---------- CSS ---------- */
const CSS=`
.qz{position:fixed;inset:0;z-index:190;background:#FFF6E9;color:#3B2430;font-family:Andika,"Trebuchet MS",sans-serif;display:flex;flex-direction:column;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);-webkit-user-select:none;user-select:none}
.qz[hidden],.qz [hidden]{display:none!important}
body.qz-on #bg,body.qz-on .fly{display:none!important}
body.qz-on #bg *{animation-play-state:paused!important}
.qz *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.qz button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;touch-action:manipulation}
.qz-topics .main svg{width:56px;height:56px;flex:none}
.qz-top{display:flex;align-items:center;gap:12px;padding:12px 18px}
.qz-top h2{margin:0;font:700 26px Grandstander,Andika,sans-serif;flex:1}
.qz-x{width:48px;height:48px;border-radius:50%;background:#fff;border:2px solid #F0D6B8;display:grid;place-items:center;font-size:24px}
.qz-body{flex:1;overflow-y:auto;padding:0 22px 22px;-webkit-overflow-scrolling:touch}
.qz-subj{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:8px 0 22px}
.qz-subj button{border-radius:24px;padding:20px;text-align:left;border:3px solid transparent;min-height:130px;display:flex;flex-direction:column;justify-content:space-between}
.qz-subj b{font:700 28px Grandstander,sans-serif}
.qz-subj span{font-size:16px;opacity:.8}
.qz-subj .m{background:#FFD9A8}.qz-subj .t{background:#D9ECFA}.qz-subj .e{background:#E6DFF6}
.qz-subj .on{border-color:#3B2430}
.qz-subj .soon{opacity:.55}
.qz-subj .soon i{font-style:normal;font-size:13px;background:#fff;border-radius:10px;padding:2px 8px;align-self:flex-start}
.qz-h3{font:700 22px Grandstander,sans-serif;margin:0 0 10px}
.qz-topics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.qz-topics button{background:#fff;border:2px solid #F0D6B8;border-radius:20px;padding:16px 18px;text-align:left;box-shadow:0 3px 0 #F0D6B8}
.qz-topics button:active{transform:translateY(3px);box-shadow:none}
.qz-topics b{display:block;font:700 21px Grandstander,sans-serif;margin-bottom:4px}
.qz-topics span{font-size:15px;opacity:.75}
.qz-topics .main{background:#E8435A;border-color:#B8283D;color:#fff;box-shadow:0 3px 0 #B8283D;grid-column:span 3;display:flex;align-items:center;gap:14px}
.qz-topics .main b{font-size:26px;margin:0}
.qz-hist{margin-top:22px;font-size:15px;opacity:.85}
.qz-hist div{padding:6px 0;border-bottom:1px dashed #F0D6B8}
.qz-prog{display:flex;gap:6px;flex:1;max-width:520px}
.qz-prog i{flex:1;height:12px;border-radius:6px;background:#F0D6B8}
.qz-prog i{position:relative;cursor:pointer}.qz-prog i[data-rv]::after{content:'';position:absolute;left:-3px;right:-3px;top:-14px;bottom:-14px}
.qz-prog i.view{outline:3px solid #3B2430;outline-offset:2px}.qz-prog i.cur2{background:#8A6874}
.qz-two{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:6px}.qz-two>div{border:2px solid #F0D6B8;border-radius:18px;padding:8px;overflow:hidden}.qz-two .lb{margin:0 0 4px;text-align:center;font:700 18px Grandstander,sans-serif}.qz-two .lb.ok{color:#4E9E5E}.qz-two .lb.no{color:#E8435A}
.qz-two .qz-frozen{zoom:.62}
.qz-frozen{pointer-events:none;opacity:.95;margin-top:10px}.qz-frozen .qz-check{display:none!important}
.qz-verdict{display:flex;align-items:center;gap:6px;justify-content:center;font:700 24px Grandstander,sans-serif;margin:6px 0}.qz-verdict svg{width:30px;height:30px}.qz-verdict.ok{color:#4E9E5E}.qz-verdict.no{color:#E8435A}
.qz-att{text-align:center;font-size:20px;margin:4px 0}.qz-att b{display:inline-block;padding:2px 12px;border-radius:12px;margin:0 3px}.qz-att b.ok{background:#C9F0C9}.qz-att b.no{background:#FFD3DB;text-decoration:line-through}
.qz-rev .rvt{background:#3B2430;color:#fff;border-radius:8px;padding:1px 8px}
.qz-prog i.ok{background:#4E9E5E}.qz-prog i.half{background:#F2A33A}.qz-prog i.bad{background:#E8435A}.qz-prog i.cur{background:#3B2430}
.qz-stars{font:700 22px Grandstander,sans-serif;display:flex;align-items:center;gap:6px}
.qz-stars svg{width:28px;height:28px}
.qz-card{position:relative;background:#fff;border-radius:28px;border:3px solid #F0D6B8;padding:22px 26px 26px;max-width:1000px;margin:0 auto;min-height:calc(100% - 10px);display:flex;flex-direction:column}
.qz-tag{font-size:14px;font-weight:700;color:#A86812;letter-spacing:.02em}
.qz-q{font:700 26px/1.35 Andika,sans-serif;margin:6px 0 14px;padding-right:110px}
.qz-shape{display:flex;justify-content:center}.qz-shape svg{width:200px;height:auto}
.qz-q.big{font:700 64px Grandstander,sans-serif;text-align:center;padding:10px 0;letter-spacing:.02em}
.qz-tools{position:absolute;top:16px;right:18px;display:flex;gap:8px;z-index:6}
.qz-tool{width:50px;height:50px;border-radius:50%;background:#FFF0DC;display:grid;place-items:center;color:#A86812}
.qz-tool svg{width:26px;height:26px}
.qz-tool.on{background:#3B2430;color:#fff}
.qz-ans{margin-top:auto;padding-top:14px}
.qz-mc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.qz-mc button{background:#FFF0DC;border:3px solid #F0D6B8;border-radius:22px;font:700 38px Grandstander,sans-serif;padding:16px 6px;box-shadow:0 4px 0 #F0D6B8}
.qz-mc button:active{transform:translateY(4px);box-shadow:none}
.qz-mc.img button{padding:10px}
.qz-mc.img svg{width:100%;height:auto;max-height:130px;display:block}
.qz-mc button.ok,.qz-cmp button.ok{background:#C9F0C9;border-color:#4E9E5E}
.qz-mc button.bad,.qz-cmp button.bad{background:#FFD3DB;border-color:#E8435A;animation:qzshake .4s}
@keyframes qzshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.qz-padwrap{display:flex;gap:24px;align-items:center;justify-content:center;flex-wrap:wrap}
.qz-disp{min-width:200px;height:96px;border-radius:22px;border:4px solid #3B2430;background:#FFFDF8;font:700 60px Grandstander,sans-serif;display:grid;place-items:center;padding:0 20px}
.qz-disp.ok{border-color:#4E9E5E;background:#E4F7E4}.qz-disp.bad{border-color:#E8435A;background:#FFE3E8;animation:qzshake .4s}
.qz-pad{display:grid;grid-template-columns:repeat(3,72px) 96px;gap:10px}
.qz-pad button{height:66px;border-radius:18px;background:#FFF0DC;border:2px solid #F0D6B8;font:700 32px Grandstander,sans-serif;box-shadow:0 3px 0 #F0D6B8}
.qz-pad button:active{transform:translateY(3px);box-shadow:none}
.qz-pad .go{background:#4E9E5E;color:#fff;border-color:#3A7A47;box-shadow:0 3px 0 #3A7A47;grid-row:span 2;height:auto;font-size:22px}
.qz-pad .mic{background:#E8435A;color:#fff;border-color:#B8283D;box-shadow:0 3px 0 #B8283D}
.qz-pad .mic svg{width:28px;height:28px}
.qz-pad .mic.rec{animation:qzpulse 1s infinite}
@keyframes qzpulse{50%{opacity:.5}}
.qz-heard{text-align:center;font-size:16px;color:#8A6874;margin-top:8px;min-height:22px}
.qz-cmp{display:flex;gap:18px;justify-content:center}
.qz-cmp button{width:130px;height:110px;border-radius:24px;background:#FFF0DC;border:3px solid #F0D6B8;font:700 60px Grandstander,sans-serif;box-shadow:0 4px 0 #F0D6B8}
.qz-blocks{display:flex;gap:26px;align-items:flex-end;justify-content:center;margin:6px 0;min-height:130px;flex-wrap:wrap}
.qz-blocks .tens{display:flex;gap:6px}.qz-blocks .ones{display:grid;grid-template-columns:repeat(5,26px);gap:5px}
.qz-blocks .rod{width:26px;height:130px}.qz-blocks .cube{width:26px;height:26px}
.qz-build{display:flex;gap:30px;justify-content:center;align-items:center;flex-wrap:wrap}
.qz-build .col{display:flex;flex-direction:column;align-items:center;gap:8px;background:#FFF8EE;border-radius:20px;padding:12px 18px;border:2px dashed #F0D6B8}
.qz-build .col b{font:700 18px Grandstander,sans-serif}
.qz-build .row{display:flex;gap:10px;align-items:center}
.qz-build .row button{width:56px;height:56px;border-radius:50%;background:#3B2430;color:#fff;font:700 30px Grandstander,sans-serif}
.qz-build .n{font:700 40px Grandstander,sans-serif;min-width:50px;text-align:center}
.qz .qz-check{display:block;margin:16px auto 0;background:#4E9E5E;color:#fff!important;border-radius:20px;padding:14px 40px;font:700 26px Grandstander,sans-serif!important;box-shadow:0 4px 0 #3A7A47}
.qz .qz-check:disabled{opacity:.4}
.qz-match{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:12px 120px;margin:6px auto 0;max-width:720px}
.qz-match svg.lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:visible}
.qz-mi{background:#FFF0DC;border:3px solid #F0D6B8;border-radius:20px;min-height:84px;display:flex;align-items:center;justify-content:center;font:700 32px Grandstander,sans-serif;position:relative;padding:6px 12px}
.qz-mi svg{width:96px;height:auto}
.qz-mi .dot{position:absolute;top:50%;width:26px;height:26px;margin-top:-13px;border-radius:50%;background:#fff;border:4px solid #3B2430;z-index:3}
.qz-mi.L .dot{right:-16px}.qz-mi.R .dot{left:-16px}
.qz-mi.sel{border-color:#3B2430;background:#FFE3B8}
.qz-mi.ok{border-color:#4E9E5E;background:#E4F7E4}.qz-mi.bad{border-color:#E8435A;background:#FFE3E8}
.qz-color{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.qz-color button{background:#fff;border:3px dashed #F0D6B8;border-radius:20px;padding:8px;min-height:110px;display:grid;place-items:center;position:relative}
.qz-color button svg{width:100%;max-width:130px;height:auto}
.qz-color button.ok{border-style:solid;border-color:#4E9E5E}.qz-color button.bad{border-style:solid;border-color:#E8435A;background:#FFF0F2}.qz-color button.miss{border-style:solid;border-color:#F2A33A}
.qz-pal{display:flex;gap:12px;justify-content:center;margin-bottom:12px}
.qz-pal button{width:50px;height:50px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 2px #F0D6B8}
.qz-pal button.on{box-shadow:0 0 0 4px #3B2430}
.qz-bal{font:700 22px Grandstander,sans-serif}
.qz-fb{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%) scale(.6);opacity:0;pointer-events:none;z-index:20;text-align:center;transition:all .25s}
.qz-fb.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
.qz-fb b{display:block;font:700 54px Grandstander,sans-serif;color:#4E9E5E;text-shadow:0 3px 0 #fff}
.qz-fb.no b{color:#E8435A}
.qz-fb svg{width:110px;height:110px}
.qz .qz-next{display:block;margin:16px auto 0;background:#3B2430;color:#fff!important;border-radius:20px;padding:14px 42px;font:700 26px Grandstander,sans-serif!important}
.qz-pass{background:#E6DFF6;border-radius:18px;padding:16px 20px;font-size:23px;line-height:1.55;margin:0 0 16px;-webkit-user-select:text;user-select:text}
.qz-why{text-align:center;font-size:19px;margin-top:8px;color:#3B2430}
.qz-hint{text-align:center;font-size:20px;margin:12px auto 0;background:#FFF0C2;border-radius:16px;padding:10px 18px;max-width:640px}
.qz-subj button{opacity:.7}.qz-subj button.on{opacity:1}
.qz-sol{text-align:center;font-size:20px;margin-top:10px;color:#8A6874}
.qz-sol b{color:#3B2430;font-size:26px}
.qz-scratch{position:absolute;left:0;top:0;width:100%;height:100%;z-index:5;border-radius:25px;touch-action:none}
.qz-scr-bar{position:fixed;top:76px;right:6px;width:82px;z-index:9;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;background:#fff;border:2px solid #F0D6B8;border-radius:18px;padding:8px 4px;box-shadow:0 3px 0 #F0D6B8}
.qz-scr-bar button{background:#3B2430;color:#fff;border-radius:12px;padding:7px 4px;font-weight:700;font-size:12px;width:100%;display:flex;flex-direction:column;align-items:center;gap:2px}
.qz-scr-bar .c{width:32px;height:32px;padding:0;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #E5CDB0;flex:0 0 auto}
.qz-scr-bar .c.on{box-shadow:0 0 0 3px #3B2430}
.qz-scr-bar .tl svg{width:20px;height:20px}.qz-scr-bar .ersz{width:100%}.qz-scr-bar .ersz input{width:100%}
.qz-end{text-align:center;padding:30px 10px}
.qz-end h3{font:700 44px Grandstander,sans-serif;margin:10px 0}
.qz-end .big{font:700 80px Grandstander,sans-serif;color:#E8435A}
.qz-end .st{display:flex;justify-content:center;gap:6px;margin:10px 0 20px}
.qz-end .st svg{width:54px;height:54px;animation:qzpop .5s both}
@keyframes qzpop{from{transform:scale(0) rotate(-30deg)}to{transform:scale(1)}}
.qz-end .rev{max-width:640px;margin:0 auto 18px;text-align:left;font-size:18px}
.qz-end .rev div{padding:8px 12px;border-radius:12px;background:#FFF0DC;margin:6px 0}
.qz-end .btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.qz-end .btns button{padding:14px 28px;border-radius:20px;font:700 22px Grandstander,sans-serif;background:#fff;border:3px solid #F0D6B8}
.qz-end .btns .p{background:#E8435A;color:#fff;border-color:#B8283D}
.qz-conf{position:fixed;pointer-events:none;z-index:230;width:16px;height:16px;animation:qzconf 1.6s ease-out forwards}
@keyframes qzconf{to{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}
@media (max-width:820px){.qz-topics,.qz-subj{grid-template-columns:minmax(0,1fr)}.qz-topics .main{grid-column:auto}.qz-mc{grid-template-columns:repeat(2,minmax(0,1fr))}.qz-color{grid-template-columns:repeat(4,minmax(0,1fr))}.qz-q{font-size:22px}}
.qz input{-webkit-user-select:text;user-select:text}
.qz-special{display:grid;grid-template-columns:2fr repeat(5,1fr);gap:12px;margin-bottom:20px}
.qz-special button{border-radius:20px;padding:14px 16px;text-align:left;border:2px solid #F0D6B8;background:#fff;box-shadow:0 3px 0 #F0D6B8;display:flex;flex-direction:column;justify-content:center;min-height:96px}
.qz-special button:disabled{opacity:.5}
.qz-special b{font:700 19px Grandstander,sans-serif}.qz-special span{font-size:14px;opacity:.75}
.qz-special .cz{background:#FFF0D6;border-color:#E0A84C;box-shadow:0 3px 0 #E0A84C}.qz-special .cz.open{background:linear-gradient(135deg,#ffd1dc,#fff3a0,#c8f0ff);border-color:#8e44ad;box-shadow:0 3px 0 #8e44ad}
.qz-special .main{background:#E8435A;border-color:#B8283D;color:#fff;box-shadow:0 3px 0 #B8283D;flex-direction:row;align-items:center;justify-content:flex-start;gap:12px}
.qz-special .main svg{width:52px;height:52px;flex:none}.qz-special .main b{font-size:25px;display:block}.qz-special .main span{opacity:.9}
.qz-special .y{background:#FFF0C2}.qz-special .hd{background:#FFE3E8}.qz-special .k{background:#E6DFF6}.qz-special .r{background:#E4F7E4}
.qz-lvrow{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.qz-lvrow .qz-h3{margin:0}
.qz-seg{display:flex;background:#fff;border:2px solid #F0D6B8;border-radius:16px;padding:3px}
.qz-seg button{padding:8px 14px;border-radius:12px;font-weight:700;font-size:15px}.qz-seg button.on{background:#3B2430;color:#fff}
.qz-topics{grid-template-columns:repeat(4,minmax(0,1fr))!important}
.qz-topics button{position:relative}
.qz-topics button.done{background:#D7F2DA;border-color:#4E9E5E;box-shadow:0 3px 0 #3A7A47}
.qz-topics button.done b{color:#24603A}
.qz-topics .ok{position:absolute;bottom:12px;right:12px;font-style:normal;font-size:13px;font-weight:700;color:#fff;background:#3A7A47;border-radius:10px;padding:3px 9px}
.qz-topics button.done .lv{color:#3A7A47}
.qz-special .main.done{background:#3A7A47;border-color:#24603A;box-shadow:0 3px 0 #24603A}
.qz-vbtn{display:inline-flex;align-items:center;gap:6px;height:48px;padding:0 16px;border-radius:24px;background:#fff;border:2px solid #F0D6B8!important;font:700 18px Grandstander,sans-serif!important;margin-right:8px;color:#A86812!important}.qz-vbtn svg{width:24px;height:24px}
.qz-voice{max-width:720px;margin:0 auto}.qz-voice .hint{font-size:18px;margin:4px 0 12px}
.qz-voice .vlist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.qz-voice .vlist button{background:#fff;border:2px solid #F0D6B8;border-radius:16px;padding:12px 14px;text-align:left;display:flex;flex-direction:column;gap:2px}
.qz-voice .vlist button.on{border-color:#4E9E5E;background:#E4F7E4}.qz-voice .vlist b{font:700 18px Grandstander,sans-serif}.qz-voice .vlist span{font-size:13px;opacity:.75}
.qz-voice .vrate{display:flex;align-items:center;gap:12px;margin:18px 0 6px;font-size:17px}.qz-voice .vrate input{flex:1;accent-color:#3B2430}
.qz-voice .vtip{margin-top:18px;background:#FFF0DC;border:2px dashed #E8B04A;border-radius:16px;padding:12px 16px;font-size:16px;line-height:1.45}
.qz-topics .dv{display:inline-block;margin-top:6px;text-decoration:none;font-size:13px;font-weight:700;color:#fff;background:#4E9E5E;border-radius:10px;padding:2px 8px}
.qz-topics .dv.yn{background:#E8435A}
.qz-topics .lv{position:absolute;top:12px;right:14px;font-style:normal;font-size:12px;letter-spacing:2px;color:#A86812}
.qz-topics em{display:flex;gap:2px;margin-top:6px;min-height:0}.qz-topics em svg{width:20px;height:26px}
.qz-mc.txt button{font:700 22px Andika,sans-serif;padding:18px 8px}
.qz-clockv{display:flex;justify-content:center}.qz-clockv svg{width:230px;height:230px}
.qz-clockw{display:flex;gap:30px;align-items:center;justify-content:center;flex-wrap:wrap}
.qz-clock{width:300px;height:300px;touch-action:none}.qz-clock svg{width:100%;height:100%}
.qz-clockhelp p{display:flex;align-items:center;gap:8px;font-size:19px;margin:6px 0}.qz-clockhelp svg{width:34px;height:34px}
.qz-money{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;align-items:center;margin:8px 0}
.qz-money .note,.qz-mpal .note,.qz-tray .note{width:118px;height:auto}.qz-money .coin,.qz-mpal .coin,.qz-tray .coin{width:62px;height:62px}
.qz-mpal{display:flex;gap:12px;justify-content:center;align-items:center;flex-wrap:wrap}
.qz-mpal button{padding:4px;border-radius:12px}.qz-mpal button:active{transform:scale(.94)}
.qz-tray{margin:14px auto 0;min-height:110px;max-width:760px;border:3px dashed #E8B04A;border-radius:22px;background:#FFF8E6;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px 14px 10px;position:relative}
.qz-tray .lbl{position:absolute;top:-14px;left:20px;background:#FFF6E9;padding:0 8px;font:700 15px Grandstander,sans-serif;color:#A86812}
.qz-tray .note{width:96px}.qz-tray .coin{width:52px;height:52px}
.qz-groups{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin:6px 0}
.qz-groups .grp{border:3px solid #F0D6B8;border-radius:50%;width:120px;height:120px;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:2px;padding:14px;background:#FFFDF8}
.qz-groups .ap{width:30px;height:30px}
.qz-ruler{display:flex;justify-content:center}.qz-ruler svg{width:100%;max-width:840px;height:auto}
.qz-nl{display:flex;justify-content:center}.qz-nl svg{width:100%;max-width:900px;height:auto}
.qz-nl.live svg{cursor:pointer}
.qz-pat{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px 0}
.qz-pat span{width:64px;height:64px;border-radius:14px;background:#FFF8EE;border:2px solid #F0D6B8;display:grid;place-items:center}
.qz-pat span svg{width:46px;height:46px}.qz-pat .q{font:700 36px Grandstander,sans-serif;border:3px dashed #E8435A;color:#E8435A}
.qz-mc.img button svg{max-height:110px}
.qz-chips{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;min-height:70px;align-items:center}
.qz-chips .done{opacity:.6}
.chip{width:72px;height:62px;border-radius:18px;background:#FFF0DC;border:3px solid #F0D6B8!important;font:700 30px Grandstander,sans-serif!important;box-shadow:0 3px 0 #F0D6B8}
.chip.sel{background:#3B2430!important;color:#fff!important;border-color:#3B2430!important}
.qz-baskets{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:16px}
.qz-baskets .bk{border:3px dashed #8E5CD9;border-radius:24px;min-height:150px;padding:12px;background:#F6F1FF}
.qz-baskets .bk:last-child{border-color:#3D8BC8;background:#EEF7FF}
.qz-baskets .bk>b{display:block;text-align:center;font:700 24px Grandstander,sans-serif;margin-bottom:8px}
.qz-baskets .bk>div{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.qz-fracw{display:flex;justify-content:center}.qz-fracw svg{width:300px;height:auto}.qz-fracw path,.qz-fracw rect{cursor:pointer}
.qz-mc.img .frac{max-height:110px}
.qz-shape.sm svg{width:150px}
.qz-sym{position:relative;display:grid;grid-template-columns:repeat(8,52px);grid-template-rows:repeat(6,52px);gap:0;justify-content:center;margin:0 auto;width:max-content}
.qz-sym i,.qz-sym button{border:1.5px solid #D9C7B2;background:#fff;border-radius:0!important}
.qz-sym i.f{background:#3D8BC8}.qz-sym button.f{background:#F2A33A}
.qz-sym .mir{position:absolute;left:50%;top:-8px;bottom:-8px;width:0;border-left:4px dashed #E8435A;margin-left:-2px;pointer-events:none}
.qz-picto{max-width:640px;margin:0 auto;border:2px solid #F0D6B8;border-radius:18px;overflow:hidden}
.qz-picto .cap{background:#FFF0DC;padding:8px 14px;font-size:16px;font-weight:700}
.qz-picto .row{display:flex;align-items:center;border-top:1px solid #F0D6B8;padding:6px 14px;gap:14px}
.qz-picto .row b{width:70px;font:700 18px Grandstander,sans-serif}.qz-picto .row span{display:flex;gap:4px;flex-wrap:wrap}.qz-picto .row svg{width:32px;height:32px}
.qz-txtw{display:flex;gap:14px;justify-content:center;align-items:center}
.qz-txtw input{font:700 32px Andika,sans-serif;padding:14px 20px;border-radius:20px;border:4px solid #3B2430;width:min(460px,60vw);background:#FFFDF8;color:#3B2430;outline:none}
.qz-txtw input.ok{border-color:#4E9E5E;background:#E4F7E4}.qz-txtw input.bad{border-color:#E8435A;animation:qzshake .4s}
.qz-txtw .qz-check{margin:0!important}
.qz-pad .wr{background:#3D8BC8;color:#fff;border-color:#2A6BA0;box-shadow:0 3px 0 #2A6BA0}.qz-pad .wr svg{width:26px;height:26px}
.qz-write{display:flex;flex-direction:column;gap:10px;align-items:center}
.qz-write canvas{width:min(460px,52vw);height:190px;background:#FFFDF8;border:3px dashed #3D8BC8;border-radius:20px;touch-action:none}
.qz-write .row{display:flex;gap:10px}
.qz-write .row button{padding:12px 22px;border-radius:16px;background:#FFF0DC;border:2px solid #F0D6B8;font:700 20px Grandstander,sans-serif}
.qz-ring{position:fixed;left:0;top:0;z-index:400;border:2.5px solid #3B2430;border-radius:50%;background:rgba(255,255,255,.35);box-shadow:0 0 0 2px rgba(255,255,255,.8);pointer-events:none;display:none}
.qz .tl{display:inline-flex;align-items:center;gap:6px;padding:10px 14px;border-radius:16px;background:#FFF0DC;border:2px solid #F0D6B8;font:700 17px Grandstander,sans-serif}
.qz .tl svg{width:22px;height:22px}.qz .tl.on{background:#3B2430;color:#fff;border-color:#3B2430}
.qz .ersz{display:inline-flex;align-items:center;gap:8px;background:#fff;border:2px solid #F0D6B8;border-radius:16px;padding:6px 12px}
.qz .ersz[hidden]{display:inline-flex!important;visibility:hidden}
.qz .ersz i{display:block;border-radius:50%;border:2px solid #3B2430}.qz .ersz .s{width:8px;height:8px}.qz .ersz .l{width:24px;height:24px}
.qz .ersz input{width:130px;accent-color:#3B2430;touch-action:auto}
canvas.erasing{cursor:none}
.qz-write .row{flex-wrap:wrap;justify-content:center}
.qz-scr-bar{flex-wrap:wrap;align-items:center;max-width:calc(100% - 160px);justify-content:flex-end}
.qz-scr-bar .c.on{box-shadow:0 0 0 3px #3B2430}
.qz-scr-bar .tl{padding:8px 12px;font-size:15px}
.qz-write .row .go{background:#4E9E5E;color:#fff;border-color:#3A7A47}
.qz-end .newbadge{display:flex;align-items:center;justify-content:center;gap:12px;margin:6px 0 10px;font:700 24px Grandstander,sans-serif;color:#A86812}
.qz-end .newbadge svg{width:64px;height:84px;animation:qzpop .6s both}
.qz-end .lvmsg{font-size:18px;color:#4E9E5E;font-weight:700}
.qz .qz-end .btns .m{background:#8E5CD9;color:#fff;border-color:#6B3FB0}
.qz-roz-help{font-size:17px;margin:0 0 14px}
.qz-roz{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.qz-roz .rz{background:#fff;border:2px solid #F0D6B8;border-radius:20px;padding:14px;text-align:center}
.qz-roz .rz b{font:700 19px Grandstander,sans-serif}.qz-roz .meds{display:flex;justify-content:center;gap:6px;margin:8px 0}.qz-roz .meds svg{width:40px;height:52px}.qz-roz span{font-size:14px;opacity:.75}
.med.off{opacity:.3}
.med.m2{transform:scale(1.12);filter:drop-shadow(0 0 3px rgba(255,200,0,.9)) drop-shadow(0 0 7px rgba(255,215,60,.6))}
.med.m2 .spk{animation:qzspk 1.6s ease-in-out infinite}
@keyframes qzspk{0%,100%{opacity:.2}50%{opacity:1}}
.med.m0{filter:saturate(.85)}
.qz-yaris .ybar{height:16px;border-radius:8px;background:#F0D6B8;overflow:hidden}.qz-yaris .ybar i{display:block;height:100%;width:100%;background:#4E9E5E;transition:width 1s linear}
.qz-yaris .yt{text-align:center;font:700 26px Grandstander,sans-serif;margin-top:8px;color:#A86812}
.qz-yaris .qz-q.big{margin:10px 0 20px}
.qz-pad .sp2{grid-row:span 2}
@media (max-width:1000px){.qz-special{grid-template-columns:repeat(3,minmax(0,1fr))}.qz-special .main{grid-column:span 3}.qz-topics,.qz-roz{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
`;
const STAR='<svg viewBox="0 0 32 32"><path d="M16 2l4.2 9.3 10.1.9-7.6 6.7 2.3 9.9L16 23.6l-9 5.2 2.3-9.9-7.6-6.7 10.1-.9z" fill="#FFC531" stroke="#E9A100" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const ICO={
 speak:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12v8h5l7 6V6l-7 6z" fill="currentColor"/><path d="M22 11a7 7 0 0 1 0 10M25 7a12 12 0 0 1 0 18"/></svg>',
 pen:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26l2-7L21 6l5 5L13 24z"/><path d="M18 9l5 5"/></svg>',
 eraser:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M19 5l9 9-12 12H9l-5-5z"/><path d="M13 11l9 9"/><path d="M16 26h12"/></svg>',
 mic:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><rect x="11" y="4" width="10" height="17" rx="5" fill="currentColor"/><path d="M7 15a9 9 0 0 0 18 0M16 24v4"/></svg>'
};

/* ---------- speech ---------- */
let voiceTR=null;
/* ses seçimi: iPad'deki en iyi Türkçe sesi bul (Gelişmiş/Premium öncelikli), kullanıcı seçimi saklanır */
const BADV=/compact|kompakt|eloquence|novelty|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|ralph|kathy|grandma|grandpa|rocko|shelley|sandy|flo|reed/i;
function vRank(v){const n=(v.name+' '+(v.voiceURI||''));let s=0;if(/premium/i.test(n))s+=30;if(/enhanced|gelişmiş|geliştirilmiş|neural|natural|yüksek/i.test(n))s+=20;if(/siri/i.test(n))s+=15;if(BADV.test(n))s-=40;if(v.localService)s+=1;return s}
function trVoices(){try{return (window.speechSynthesis.getVoices()||[]).filter(v=>/^tr/i.test(v.lang)).sort((a,b)=>vRank(b)-vRank(a))}catch(e){return[]}}
function pickTR(){const vs=trVoices();return vs.length?vs[0]:null}
let clipAud=null;
/* İngilizce sorular için kayıtlı sesler: sounds/en/<hash>.mp3 */
function h32(t){let h=0x811c9dc5;for(const c of unescape(encodeURIComponent(t))){h^=c.charCodeAt(0);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')}
let ENSET=null;fetch('sounds/en/list.json?v=1',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(a=>{ENSET=new Set(a)}).catch(()=>{ENSET=new Set()});
function stopAll(){try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}if(clipAud){try{clipAud.pause()}catch(e){}clipAud=null}}
let TRSET=null;fetch('sounds/tr/list.json?v=5',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(a=>{TRSET=new Set(a)}).catch(()=>{TRSET=new Set()});
function trParts(t){t=String(t).replace(/−/g,' eksi ').replace(/▢/g,' kaç ').replace(/[◯★●▲]/g,' ').replace(/×/g,' kere ').replace(/\n/g,' ');const out=[];
  t.split(/(\d+)/).forEach(p=>{if(/^\d+$/.test(p))out.push('n'+(+p));else{const s=p.replace(/\s+/g,' ').trim();if(/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(s))out.push(h32(s))}});return out}
function playSeq(urls){let i=0;const A=urls.map(u=>{const a=new Audio(u);a.preload='auto';return a});const nx=()=>{if(i>=A.length){clipAud=null;return}const a=A[i++];clipAud=a;a.onended=nx;a.onerror=nx;a.play().catch(()=>{})};nx()}
/* cihaz sesi kullanılmıyor: yalnız kayıtlı sesler */
function speak(t,lang){stopAll();
  if(lang==='en'){if(ENSET){const k=h32(t);if(ENSET.has(k))playSeq(['sounds/en/'+k+'.mp3?v=1'])}return}
  if(!TRSET)return;const P=trParts(t);if(P.length&&P.every(k=>TRSET.has(k)))playSeq(P.map(k=>'sounds/tr/'+k+'.mp3?v=5'))}
try{window.speechSynthesis&&window.speechSynthesis.addEventListener&&window.speechSynthesis.addEventListener('voiceschanged',()=>{voiceTR=null})}catch(e){}
/* profesyonel kayıtlı sesler: sounds/<anahtar>.mp3 (sounds/list.json'da listelenenler); yoksa cihaz sesi */
const CLIPS={"ok1": "Harika!", "ok2": "Aferin Mila!", "ok3": "Süper!", "ok4": "Bravo!", "ok5": "Harikasın Mila!", "ok6": "Çok güzel!", "ok7": "Muhteşemsin Mila!", "ok8": "Aynen öyle, aferin sana!", "no1": "Bir daha dene!", "no2": "Olmadı, bir daha bak!", "no3": "Hadi, bir daha dene!", "end_karisik": "Bravo Mila! Karışık quizi bitirdin!", "end_gunluk": "Bravo Mila! Günün sorularını bitirdin!", "end_hata": "Bravo Mila! Hata defterini bitirdin!", "end_mama": "Bravo Mila! Mamanın sorularını bitirdin!", "st_hi": "Muhteşemsin! Çok güzel yıldızlar topladın.", "st_mid": "Çok iyi gidiyorsun!", "st_lo": "Bir dahaki sefere daha çok yıldız toplarız.", "badge0": "Yeni bir bronz rozet kazandın!", "badge1": "Yeni bir gümüş rozet kazandın!", "badge2": "Yeni bir altın rozet kazandın!", "soon": "Türkçe quizler çok yakında geliyor!", "y_go": "Hazır mısın? Başla!", "y_rec": "Yeni rekor! Harikasın Mila!", "y_end": "Süre bitti! Çok güzel çalıştın!", "end_en1": "Bravo Mila! İngilizce birinci üniteyi bitirdin!", "end_en2": "Bravo Mila! İngilizce ikinci üniteyi bitirdin!", "end_en3": "Bravo Mila! İngilizce üçüncü üniteyi bitirdin!", "end_en4": "Bravo Mila! İngilizce dördüncü üniteyi bitirdin!", "end_en5": "Bravo Mila! İngilizce beşinci üniteyi bitirdin!", "end_en6": "Bravo Mila! İngilizce altıncı üniteyi bitirdin!", "end_en7": "Bravo Mila! İngilizce yedinci üniteyi bitirdin!", "end_en8": "Bravo Mila! İngilizce sekizinci üniteyi bitirdin!", "end_en9": "Bravo Mila! İngilizce dokuzuncu üniteyi bitirdin!", "end_enkarisik": "Bravo Mila! İngilizce karışık quizi bitirdin!", "end_sayilar": "Bravo Mila! Sayılar ve basamaklar konusunu bitirdin!", "end_ritmik": "Bravo Mila! Ritmik sayma ve örüntü konusunu bitirdin!", "end_toplama": "Bravo Mila! Toplama işlemi konusunu bitirdin!", "end_uctoplanan": "Bravo Mila! Üç toplananlı işlemler konusunu bitirdin!", "end_islemler": "Bravo Mila! Karşılaştırma konusunu bitirdin!", "end_problem": "Bravo Mila! Problemler konusunu bitirdin!", "end_deste": "Bravo Mila! Deste ve düzine konusunu bitirdin!", "en_ok1": "Great job!", "en_ok2": "Well done, Mila!", "en_ok3": "Super!", "en_ok4": "Bravo!", "en_ok5": "You are amazing, Mila!", "en_ok6": "Very good!", "en_ok7": "Fantastic, Mila!", "en_ok8": "That's right, well done!", "en_no1": "Try again!", "en_no2": "Not quite, look again!", "en_no3": "Come on, try again!", "en_end": "Bravo Mila! You finished this unit!", "en_st_hi": "Amazing! You collected lots of stars.", "en_st_mid": "You're doing great!", "en_st_lo": "Next time we will collect more stars.", "en_badge0": "You won a new bronze badge!", "en_badge1": "You won a new silver badge!", "en_badge2": "You won a new gold badge!", "cz_acildi": "Tebrikler Mila! Bütün konuları bitirdin. Çizim stüdyosu açıldı!", "cz_kilit": "Bütün matematik ve İngilizce konularını bitirince çizim stüdyosu açılacak!", "ipucu": "İpucu ister misin? Sarı düğmeye bas.", "en_ipucu": "Do you want a hint? Tap the yellow button."};
let CLIPSET=null;fetch('sounds/list.json?v=5',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(a=>{CLIPSET=new Set(a)}).catch(()=>{CLIPSET=new Set()});
/* İngilizce quizde arayüz de İngilizce */
const ENG=()=>!!(Q&&Q.topic&&isIng(Q.topic)&&Q.mode!=='yaris');
const TRX=[["Sonraki soru ›","Next question ›"],["Devam et ›","Continue ›"],["Sonucu gör","See results"],["Kontrol et","Check"],["Hepsini sil","Clear all"],["Tuşlar","Keys"],["Kalem","Pen"],["Silgi","Eraser"],["Tamam","OK"],
["Bir daha dene!","Try again!"],["Harika!","Great!"],["Süper!","Super!"],["Aferin Mila!","Well done, Mila!"],["Muhteşemsin Mila!","You are amazing, Mila!"],["Çok güzel!","Very good!"],["Çok iyi gidiyorsun!","You're doing great!"],
["Biraz daha çalışalım, yaparsın!","Let's practise a bit more, you can do it!"],["İlk denemede doğru!","Correct on the first try!"],["İkinci denemede doğru.","Correct on the second try."],["Bu soruda zorlandın.","This one was tricky."],
["Doğru cevap","Correct answer"],["Senin cevabın","Your answer"],["Gözden geçir","Review"],["Quiz bitti!","Quiz finished!"],["yıldız topladın","stars collected"],["Yeni rozet","New badge"],["Hata defteri","Mistake notebook"],
["Bir sonraki sefer biraz daha kolay sorularla devam edeceğiz.","Next time we'll continue with a little easier questions."],["Eksik kaldı, devam!","Not finished yet, keep going!"],["Cevabı parmağınla kutuya yaz.","Write the answer in the box with your finger."],
["Kırmızı mikrofona basıp cevabı söyleyebilirsin.","Tap the red microphone and say the answer."],["Listeye dön","Back to the list"],["Tekrar oyna","Play again"],["İpucu al","Get a hint"],["İpucu:","Hint:"],["Başka konu seç","Choose another unit"],["Mama'ya gönder","Send to Mama"],["Önce hepsini yerleştir!","Place them all first!"]];
function trNode(n){let t=n.nodeValue,o=t;TRX.forEach(([a,b])=>{if(t.indexOf(a)>=0)t=t.split(a).join(b)});t=t.replace(/(\d+)\. soru/g,'Question $1');if(t!==o)n.nodeValue=t}
function trRoot(){if(!ENG()||!Q.root||!Q.root.querySelector('.qz-tag,.qz-end'))return;const w=document.createTreeWalker(Q.root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())trNode(n);
  Q.root.querySelectorAll('[aria-label],[title]').forEach(e=>{if(e.title==='Soruyu oku')e.title='Read the question';if(e.getAttribute('aria-label')==='Elle yaz')e.setAttribute('aria-label','Write')})}
let trMO=null;function trWatch(){if(trMO||!Q.root)return;trMO=new MutationObserver(()=>{trMO.disconnect();try{trRoot()}finally{trMO.observe(Q.root,{childList:true,subtree:true,characterData:true})}});trMO.observe(Q.root,{childList:true,subtree:true,characterData:true})}

function say(keys){keys=(Array.isArray(keys)?keys:[keys]).map(k=>{if(!ENG())return k;const e='en_'+(k.startsWith('end_')?'end':k);return CLIPS[e]?e:k}).filter(k=>CLIPS[k]);if(!keys.length)return;
  stopAll();
  if(CLIPSET&&keys.every(k=>CLIPSET.has(k))){let i=0;const nx=()=>{if(i>=keys.length){clipAud=null;return}const a=new Audio('sounds/'+keys[i++]+'.mp3?v=5');clipAud=a;a.onended=nx;a.onerror=nx;a.play().catch(()=>{})};nx();return}
  }
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const NUMW={'sıfır':0,'bir':1,'iki':2,'üç':3,'dört':4,'beş':5,'altı':6,'yedi':7,'sekiz':8,'dokuz':9,'on':10,'yirmi':20,'otuz':30,'kırk':40,'elli':50,'altmış':60,'yetmiş':70,'seksen':80,'doksan':90,'yüz':100};
function parseTR(t){t=(t||'').toLowerCase().replace(/[.,!?]/g,' ');const d=t.match(/\d+/);if(d)return +d[0];
  let sum=0,found=false;t.split(/\s+/).forEach(w=>{for(const k of Object.keys(NUMW).sort((a,b)=>b.length-a.length)){if(w===k||w.startsWith(k)&&NUMW[w.slice(k.length)]!=null){sum+=NUMW[k]+(w===k?0:NUMW[w.slice(k.length)]);found=true;return}}});return found?sum:null}


/* ---------- kayıtlar ---------- */
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const hist=()=>LS.get('mila-quiz',[]);
const saveHist=h=>LS.set('mila-quiz',h.slice(-40));
const lvMode=()=>LS.get('mila-quiz-lvmode','oto');
const lvOf=t=>lvMode()==='oto'?(LS.get('mila-quiz-lv',{})[t]||2):({kolay:1,orta:2,zor:3,cokzor:4}[lvMode()]||2);
/* 4. seviye gelince bir kez: her konu bir seviye yükselir, bitmiş konular çok zordan başlar. Yıldız ve rozetlere dokunmaz. */
function seviyeYukselt(){if(LS.get('mila-quiz-lvsurum',0)>=2)return;const S=LS.get('mila-quiz-stats',{}),L=LS.get('mila-quiz-lv',{});
  Object.keys(TOPICS).forEach(t=>{if(isIng(t))return;const x=S[t];L[t]=x&&(x.done||x.n>0)?4:Math.min(4,(L[t]||2)+1)});LS.set('mila-quiz-lv',L);LS.set('mila-quiz-lvmode','oto');LS.set('mila-quiz-lvsurum',2)}
const BADGE=[15,40,80];
const MEDCOL=['#D08A4E','#C9CED6','#F5C542'];
const MEDDEF=[
 {g:['#E6A57A','#B8693A','#7A3E1C'],st:'#5A2C12',rib:'#9C5A2E',star:'#F3C9A8',t:'3'},
 {g:['#FFFFFF','#C9D3DE','#7E8C9C'],st:'#4A5868',rib:'#5B7BA6',star:'#FFFFFF',t:'2'},
 {g:['#FFFBD0','#FFD43B','#E89B00'],st:'#9A6200',rib:'#E8435A',star:'#FFFFFF',t:'1'}];
const medal=(i,on)=>{if(!on)return `<svg viewBox="0 0 40 52" class="med off"><path d="M10 0h8l4 16h-8zM22 0h8l-4 16h-8z" fill="#ddd"/><circle cx="20" cy="32" r="16" fill="#E8E2DA" stroke="#cfc6bc" stroke-width="2.5"/><path d="M20 23l2.8 6 6.5.6-4.9 4.3 1.4 6.4L20 37l-5.8 3.3 1.4-6.4-4.9-4.3 6.5-.6z" fill="#fff" opacity=".6"/></svg>`;
  const d=MEDDEF[i],id='mg'+i;const gold=i===2;
  return `<svg viewBox="0 0 40 52" class="med m${i}"><defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${d.g[0]}"/><stop offset=".55" stop-color="${d.g[1]}"/><stop offset="1" stop-color="${d.g[2]}"/></radialGradient></defs>
  <path d="M10 0h8l4 16h-8zM22 0h8l-4 16h-8z" fill="${d.rib}"/><path d="M14 0h2l4 16h-2z" fill="#fff" opacity=".35"/>
  <circle cx="20" cy="32" r="16" fill="url(#${id})" stroke="${d.st}" stroke-width="2"/><circle cx="20" cy="32" r="12.5" fill="none" stroke="${d.st}" stroke-width="1" opacity=".45"/>
  <path d="M20 23l2.8 6 6.5.6-4.9 4.3 1.4 6.4L20 37l-5.8 3.3 1.4-6.4-4.9-4.3 6.5-.6z" fill="${d.star}" opacity=".95"/>
  <ellipse cx="14" cy="25" rx="5" ry="2.6" fill="#fff" opacity="${gold?.85:.5}" transform="rotate(-35 14 25)"/>
  ${gold?'<g class="spk" fill="#fff"><path d="M33 19l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"/><path d="M6 40l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></g>':''}</svg>`};
function czProg(){const ks=Object.keys(TOPICS);const d=ks.filter(k=>doneOf(k)).length;let forced=false;try{if(/[?&]cizim=ac/.test(location.search))LS.set('mila-cizim-acik',true);forced=LS.get('mila-cizim-acik',false)}catch(e){}return{d,n:ks.length,open:d>=ks.length||forced}}
/* kitap konularına geçiş: eski (daha kolay) konuların bitti bilgisi sıfırlanır */
try{if(!LS.get('mila-quiz-v3',false)){const st=LS.get('mila-quiz-stats',{});['karisik','toplama','problem'].forEach(k=>delete st[k]);LS.set('mila-quiz-stats',st);LS.set('mila-quiz-v3',true)}}catch(e){}
const doneOf=t=>{const x=LS.get('mila-quiz-stats',{})[t];return x&&(x.done||x.n>0)?x:null};
const medalsOf=t=>{const s=(LS.get('mila-quiz-stats',{})[t]||{}).stars||0;return BADGE.filter(b=>s>=b).length};

/* ---------- state ---------- */
const Q={root:null,list:[],i:0,stars:0,res:[],topic:'karisik',tries:0,locked:false,mode:'topic',cb:null,mama:[]};
const $=s=>Q.root.querySelector(s);
/* kaldığı yerden devam */
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const sessKey=()=>Q.mode==='daily'?'gunluk':Q.mode==='topic'?Q.topic:Q.mode;
const SS=()=>LS.get('mila-quiz-sess',{active:null,s:{}});
function saveSess(){if(!Q.list.length||Q.mode==='yaris')return;const S=SS();const k=sessKey();S.s[k]={list:Q.list,res:Q.res,snaps:Q.snaps||[],stars:Q.stars,mode:Q.mode,topic:Q.topic,date:todayStr()};S.active=k;LS.set('mila-quiz-sess',S)}
function dropSess(k){const S=SS();delete S.s[k];if(S.active===k)S.active=null;LS.set('mila-quiz-sess',S)}
function getSess(k){const s=SS().s[k];if(!s||!s.list||s.res.length>=s.list.length)return null;if(k==='gunluk'&&s.date!==todayStr())return null;return s}
function resume(k){const s=getSess(k);if(!s)return false;Q.list=s.list;Q.res=s.res;Q.snaps=s.snaps||[];Q.stars=s.stars;Q.mode=s.mode;Q.topic=s.topic;Q.i=s.res.length;Q.newBadge=null;LV=lvOf(Q.mode==='topic'?Q.topic:'karisik');show();return true}

function build(){
  seviyeYukselt();
  if(!document.getElementById('qz-css')){const s=document.createElement('style');s.id='qz-css';s.textContent=CSS;document.head.appendChild(s)}
  const r=document.createElement('div');r.className='qz';r.hidden=true;Q.root=r;document.body.appendChild(r);trWatch();
  r.addEventListener('click',onClick);
}
function fbUser(){try{return window.firebase&&firebase.apps&&firebase.apps.length&&firebase.auth().currentUser}catch(e){return null}}
function mamaRef(){return firebase.firestore().collection('aile').doc('mila-katya').collection('sorular')}
async function loadMama(){if(!fbUser()){Q.mama=[];return}try{const s=await mamaRef().orderBy('tsLocal','desc').limit(40).get();Q.mama=s.docs.map(d=>Object.assign({id:d.id},d.data())).filter(d=>!d.done)}catch(e){Q.mama=[]}}

function home(){
  const h=hist().slice(-5).reverse();const hata=LS.get('mila-quiz-hata',[]).filter(q=>q.topic!=='Çarpma'&&!/^Saat/.test(q.topic));const best=LS.get('mila-quiz-yaris',0);const mode=lvMode();const ders=DERS(),kar=ders==='ing'?'enkarisik':'karisik';
  const lvStars=t=>{const l=lvOf(t);return `<i class="lv">${'●'.repeat(l)}${'○'.repeat(4-l)}</i>`};
  Q.root.innerHTML=`<div class="qz-top"><h2>Quiz</h2><button class="qz-x" data-a="close" aria-label="Kapat">×</button></div>
  <div class="qz-body">
   <div class="qz-subj"><button class="m${ders==='mat'?' on':''}" data-ders="mat"><b>Matematik</b><span>${nTopics('mat')} konu</span></button>
    <button class="t soon" data-a="soon"><b>Türkçe</b><i>Yakında</i></button>${EN&&ING_ACIK?`<button class="e${ders==='ing'?' on':''}" data-ders="ing"><b>İngilizce</b><span>${nTopics('ing')} konu</span></button>`:'<button class="e soon" data-a="soon"><b>İngilizce</b><i>Yakında</i></button>'}</div>
   <div class="qz-special">
    <button class="main${doneOf(kar)?' done':''}" data-topic="${kar}">${STAR}<div><b>${TOPICS[kar].n}</b><span>${(()=>{const g=getSess(kar);return g?`Kaldığın yer: ${g.res.length+1}. soru`:doneOf(kar)?'✓ Bitti · tekrar oynayabilirsin':TOPICS[kar].d})()}</span></div></button>
    <button class="sp y" data-a="yaris"><b>1 Dakika Yarışı</b><span>Rekorun: ${best}</span></button>
    <button class="sp hd" data-a="hata" ${hata.length||getSess('hata')?'':'disabled'}><b>Hata Defterim</b><span>${getSess('hata')?'Devam ediyor':hata.length?hata.length+' soru':'Boş, harika!'}</span></button>
    <button class="sp k" data-a="mama" id="qzMamaT" ${Q.mama.length||getSess('mama')?'':'disabled'}><b>Mama'nın Soruları</b><span>${Q.mama.length?Q.mama.length+' yeni soru':'Yeni soru yok'}</span></button>
    ${(()=>{const c=czProg();return `<button class="sp cz${c.open?' open':''}" data-a="cizim"><b>Çizim Stüdyosu</b><span>${c.open?'Açık! Hadi çiz':`Kilitli · ${c.d}/${c.n} konu`}</span></button>`})()}
    <button class="sp r" data-a="rozet"><b>Rozetlerim</b><span>${Object.keys(TOPICS).reduce((n,t)=>n+medalsOf(t),0)} rozet</span></button>
   </div>
   <div class="qz-lvrow"><p class="qz-h3">Konular</p><div class="qz-seg">${[['oto','Otomatik'],['kolay','Kolay'],['orta','Orta'],['zor','Zor'],['cokzor','Çok zor']].map(([k,n])=>`<button data-lv="${k}" class="${mode===k?'on':''}">${n}</button>`).join('')}</div></div>
   <div class="qz-topics">${Object.entries(TOPICS).filter(([k])=>k!==kar&&(ders==='ing')===isIng(k)).map(([k,t])=>{const dn=doneOf(k);return `<button data-topic="${k}" class="${dn?'done':''}">${dn?`<i class="ok">✓ Bitti${dn.bmax?` · ${dn.best}/${dn.bmax}`:''}</i>`:''}<b>${esc(t.n)}</b><span>${esc(t.d)}</span>${lvStars(k)}${(()=>{const g=getSess(k);return g?`<u class="dv">Devam: ${g.res.length+1}/${g.list.length}</u>`:dn&&!dn.z4&&lvOf(k)===4?'<u class="dv yn">Yeni: Çok zor!</u>':''})()}<em>${[0,1,2].map(i=>i<medalsOf(k)?medal(i,1):'').join('')}</em></button>`}).join('')}</div>
   ${h.length?`<div class="qz-hist"><p class="qz-h3" style="font-size:18px">Son quizlerin</p>${h.map(x=>`<div>${esc(x.date)} · ${esc(x.topic)} · ${x.stars} / ${x.max} yıldız</div>`).join('')}</div>`:''}
  </div>`;
  if(!Q.mamaLoading){Q.mamaLoading=true;loadMama().then(()=>{Q.mamaLoading=false;const b=Q.root.querySelector('#qzMamaT');if(b){b.disabled=!Q.mama.length&&!getSess('mama');b.querySelector('span').textContent=Q.mama.length?Q.mama.length+' yeni soru':(fbUser()?'Yeni soru yok':'Mesajlara giriş yapılmamış')}})}
}
function startList(list,mode,topic){Q.snaps=[];Q.list=list;Q.mode=mode;Q.topic=topic;Q.i=0;Q.stars=0;Q.hints=0;Q.res=[];Q.newBadge=null;show()}
function start(topic,fresh){if(!fresh&&resume(topic))return;LV=lvOf(topic);startList(TOPICS[topic].gen().map(g=>g()),'topic',topic)}
function startDaily(cb){Q.cb=cb;if(resume('gunluk'))return;LV=lvOf('karisik');startList((LV<3?shuffle(DAILY).slice(0,5):shuffle([...shuffle(DAILY).slice(0,LV===4?1:3),...shuffle(zorHepsi()).slice(0,LV===4?4:2).flatMap(k=>zorSor(k,1))])).map(g=>g()),'daily','gunluk')}
function startHata(fresh){if(!fresh&&resume('hata'))return;const h=LS.get('mila-quiz-hata',[]).filter(q=>q.topic!=='Çarpma'&&!/^Saat/.test(q.topic));if(!h.length)return;startList(shuffle(h).slice(0,10),'hata','hata')}
function startMama(){if(resume('mama'))return;if(!Q.mama.length)return;startList(Q.mama.slice().reverse().map(d=>({topic:"Mama'nın sorusu",text:d.q,say:d.q,lang:d.lang||'en',type:d.kind==='num'?'pad':d.kind==='mc'?'mc':'text',answer:d.kind==='num'?+d.answer:String(d.answer),options:d.kind==='mc'?shuffle((d.options||[]).concat([String(d.answer)]).filter((v,i,a)=>v&&a.indexOf(v)===i)):null,_id:d.id})),'mama','mama')}
function header(rv){return `<div class="qz-top"><button class="qz-x" data-a="home" aria-label="Geri">‹</button><div class="qz-prog">${Q.list.map((_,i)=>`<i ${i<=Q.res.length?`data-rv="${i}"`:''} class="${i<Q.res.length?(Q.res[i]===2?'ok':Q.res[i]===1?'half':'bad'):i===Q.res.length&&rv==null?'cur':''}${rv===i?' view':''}${i===Q.res.length&&rv!=null?' cur2':''}"></i>`).join('')}</div><div class="qz-stars">${STAR}${Q.stars}</div><button class="qz-x" data-a="close" aria-label="Kapat">×</button></div>`}
function padHtml(){return `<div class="qz-padwrap"><div class="qz-disp" id="qzDisp">?</div><div id="qzInput"></div></div><div class="qz-heard" id="qzHeard"></div>`}
function keypad(){return `<div class="qz-pad">${[1,2,3].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="back">⌫</button>${[4,5,6].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="go" data-k="go">Tamam</button>${[7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}${SR&&!micOff()?`<button class="mic" data-k="mic" aria-label="Sesle cevapla">${ICO.mic}</button>`:'<span></span>'}<button data-k="0">0</button><button class="wr" data-k="write" aria-label="Elle yaz">${ICO.pen}</button></div>`}
function writePad(){return `<div class="qz-write"><canvas id="qzWc"></canvas><div class="row">${toolRow('wt')}<button data-k="wclear">Hepsini sil</button><button data-k="wpad">Tuşlar</button><button class="go" data-k="go">Tamam</button></div></div>`}
function setInput(){const box=$('#qzInput');if(!box)return;const w=LS.get('mila-quiz-write',false);box.innerHTML=w?writePad():keypad();
  $('#qzHeard').textContent=w?'Cevabı parmağınla kutuya yaz.':(SR&&!micOff()?'Kırmızı mikrofona basıp cevabı söyleyebilirsin.':'');if(w)setupWrite()}
function show(){
  stopMic();hintArm();
  const q=Q.list[Q.i];Q.tries=0;Q.locked=false;Q.val='';Q.sel=null;Q.given=null;Q.att=[];Q.mine=null;Q.rv=null;
  let ans='';
  if(q.type==='mc'){const long=q.options.some(v=>String(v).length>6);ans=`<div class="qz-mc${long?' txt':''}">${q.options.map(v=>`<button data-mc="${esc(v)}">${esc(v)}</button>`).join('')}</div>`}
  else if(q.type==='mcimg')ans=`<div class="qz-mc img">${q.options.map(o=>`<button data-mc="${o.v}">${o.html}</button>`).join('')}</div>`;
  else if(q.type==='pad')ans=padHtml();
  else if(q.type==='text')ans=`<div class="qz-txtw"><input id="qzTxt" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz"><button class="qz-check" data-a="txtgo">Tamam</button></div>`;
  else if(q.type==='cmp')ans=`<div class="qz-cmp">${['<','=','>'].map(v=>`<button data-mc="${v}">${v}</button>`).join('')}</div>`;
  else if(q.type==='build'){Q.bt=0;Q.bo=0;ans=`<div id="qzBuildView">${blocks(0,0)}</div><div class="qz-build"><div class="col"><b>Onluk (çubuk)</b><div class="row"><button data-b="t-">−</button><span class="n" id="qzT">0</span><button data-b="t+">+</button></div></div><div class="col"><b>Birlik (küp)</b><div class="row"><button data-b="o-">−</button><span class="n" id="qzO">0</span><button data-b="o+">+</button></div></div></div><button class="qz-check" data-a="check">Kontrol et</button>`}
  else if(q.type==='match'){Q.order=shuffle(q.pairs.map((_,i)=>i));Q.links={};
    ans=`<div class="qz-match" id="qzMatch"><svg class="lines" id="qzLines"></svg>${q.pairs.map((p,i)=>`<div class="qz-mi L" data-l="${i}" style="grid-column:1;grid-row:${i+1}">${q.img?p.l:esc(p.l)}<span class="dot"></span></div>`).join('')}${Q.order.map((pi,row)=>`<div class="qz-mi R" data-r="${pi}" style="grid-column:2;grid-row:${row+1}">${q.img?q.pairs[pi].r:esc(q.pairs[pi].r)}<span class="dot"></span></div>`).join('')}</div><button class="qz-check" data-a="check" disabled id="qzMCheck">Kontrol et</button>`}
  else if(q.type==='color'){Q.color='#E8435A';Q.painted={};
    ans=`${palette()}<div class="qz-color">${q.items.map((it,i)=>`<button data-p="${i}">${q.balloon?balloon(it.lab,null):SH[it.k]('#FFFFFF')}</button>`).join('')}</div><button class="qz-check" data-a="check">Kontrol et</button>`}
  else if(q.type==='clock'){Q.ck={h:0,m:0};ans=`<div class="qz-clockw"><div class="qz-clock" id="qzClock">${clockSvg(12,0,true)}</div><div class="qz-clockhelp"><p><svg viewBox="0 0 20 20"><rect x="2" y="8" width="16" height="5" rx="2" fill="#3B2430"/></svg> Akrep: saat</p><p><svg viewBox="0 0 20 20"><rect x="1" y="9" width="18" height="3" rx="1.5" fill="#E8435A"/></svg> Yelkovan: dakika</p><button class="qz-check" data-a="check">Kontrol et</button></div></div>`}
  else if(q.type==='money'){Q.tray=[];ans=`<div class="qz-mpal">${[1,5,10,20,50].filter(v=>v<=Math.max(10,q.answer)||v<=20).map(v=>`<button data-mv="${v}">${moneySvg(v)}</button>`).join('')}</div><div class="qz-tray" id="qzTray"><span class="lbl">Kumbara</span></div><button class="qz-check" data-a="check">Kontrol et</button>`}
  else if(q.type==='nline'){Q.nlv=null;const n=q.nl;ans=`<div class="qz-nl live" id="qzNL">${nlineSvg(n.lo,n.hi,n.step,n.lab,{live:true,bunny:n.start})}</div><button class="qz-check" data-a="check" id="qzNLc" disabled>Kontrol et</button>`}
  else if(q.type==='sort'){Q.place={};Q.sel=null;ans=`<div id="qzSort"></div><button class="qz-check" data-a="check">Kontrol et</button>`}
  else if(q.type==='frac'){Q.fr=new Set();ans=`<div class="qz-fracw" id="qzFrac">${fracSvg(q.kind,q.parts,[],true)}</div><button class="qz-check" data-a="check">Kontrol et</button>`}
  else if(q.type==='sym'){Q.sg=new Set();ans=`<div class="qz-sym" id="qzSym">${symGrid(q)}</div><button class="qz-check" data-a="check">Kontrol et</button>`}
  Q.root.innerHTML=header()+`<div class="qz-body"><div class="qz-card" id="qzCard">
    <div class="qz-tools"><button class="qz-tool" data-a="speak" aria-label="Soruyu oku">${ICO.speak}</button><button class="qz-tool" data-a="scratch" aria-label="Karalama">${ICO.pen}</button></div>
    <div class="qz-tag">${Q.i+1}. soru · ${esc(q.topic)}</div>
    <div class="qz-q${q.big?' big':''}">${esc(q.text)}</div>${q.html||''}
    <div class="qz-ans">${ans}</div><div id="qzAfter"></div>
    <div class="qz-fb" id="qzFb"></div></div></div>`;
  saveSess();
  if(q.type==='pad')setInput();
  if(q.type==='match')setupMatch(q);
  if(q.type==='clock')setupClock();
  if(q.type==='sort')renderSort();
  if(q.type==='text'){const i=$('#qzTxt');i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(i.value.trim())answer(i.value,null)}})}
}
const palette=()=>`<div class="qz-pal">${['#E8435A','#3D8BC8','#4E9E5E','#F2A33A','#8E5CD9'].map((c,i)=>`<button data-c="${c}" class="${i===0?'on':''}" style="background:${c}"></button>`).join('')}</div>`;
function balloon(lab,fill){return `<svg viewBox="0 0 100 120"><path d="M50 98 Q46 108 52 118" stroke="#8A6874" stroke-width="2" fill="none"/><ellipse cx="50" cy="48" rx="36" ry="44" fill="${fill||'#fff'}" stroke="#3B2430" stroke-width="3"/><path d="M45 92 L55 92 L50 99Z" fill="${fill||'#fff'}" stroke="#3B2430" stroke-width="2"/><text x="50" y="56" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="22" fill="#3B2430">${esc(lab)}</text></svg>`}
function symGrid(q){const L=new Set(q.cells);let h='';for(let r=0;r<6;r++)for(let c=0;c<8;c++){const k=r+','+c;h+=c<4?`<i class="${L.has(k)?'f':''}"></i>`:`<button data-g="${k}" class="${Q.sg&&Q.sg.has(k)?'f':''}"></button>`}return h+'<span class="mir"></span>'}
function renderSort(){const q=Q.list[Q.i];const chip=(n,i)=>`<button class="chip${Q.sel===i?' sel':''}" data-chip="${i}">${n}</button>`;
  $('#qzSort').innerHTML=`<div class="qz-chips">${q.nums.map((n,i)=>Q.place[i]?'':chip(n,i)).join('')||'<span class="done">Hepsi yerleşti</span>'}</div><div class="qz-baskets">${['tek','cift'].map(b=>`<div class="bk" data-bk="${b}"><b>${b==='tek'?'TEK':'ÇİFT'}</b><div>${q.nums.map((n,i)=>Q.place[i]===b?chip(n,i):'').join('')}</div></div>`).join('')}</div>`}

/* ---------- interactions ---------- */
function onClick(e){
  const t=e.target;
  const a=t.closest('[data-a]');const act=a&&a.dataset.a;
  if(act==='close'){close();return}
  if(act==='home'){stopMic();stopYaris();stopScratch();const S=SS();S.active=null;LS.set('mila-quiz-sess',S);home();return}
  if(act==='soon'){say('soon');return}
  if(act==='speak'){const q=Q.list[Q.rv!=null?Q.rv:Q.i];if(q)speak(q.say||q.text,q.lang);return}
  if(act==='scratch'){toggleScratch();return}
  if(act==='next'){next();return}
  const rvb=t.closest('[data-rv]');if(rvb){const i=+rvb.dataset.rv;stopScratch();if(i<Q.res.length)review(i);else{Q.i=Q.res.length;show()}return}
  if(act==='resume'){stopScratch();Q.rv=null;Q.i=Q.res.length;if(Q.i>=Q.list.length)end();else show();return}
  if(Q.rv!=null)return;
  if(act==='again'){if(Q.mode==='topic')start(Q.topic,true);else if(Q.mode==='hata')startHata(true);else home();return}
  if(act==='yaris'){yaris();return}
  if(act==='cizim'){const c=czProg();if(c.open&&window.MilaCizim){if(!LS.get('mila-cizim-kutlandi',false)&&c.d>=c.n){LS.set('mila-cizim-kutlandi',true);say('cz_acildi');confetti(40)}window.MilaCizim.open(()=>home())}else say('cz_kilit');return}
  if(act==='hata'){startHata();return}
  if(act==='mama'){startMama();return}
  if(act==='rozet'){rozetler();return}
  if(act==='tomama'){sendMama(a);return}
  if(act==='done'){close();return}
  const dr=t.closest('[data-ders]');if(dr){LS.set('mila-quiz-ders',dr.dataset.ders);home();return}
  const lv=t.closest('[data-lv]');if(lv){LS.set('mila-quiz-lvmode',lv.dataset.lv);home();return}
  const tp=t.closest('[data-topic]');if(tp){start(tp.dataset.topic);return}
  const yk=t.closest('[data-yk]');if(yk){yarisKey(yk.dataset.yk);return}
  if(Q.locked)return;
  const q=Q.list&&Q.list[Q.i];if(!q)return;
  if(act==='txtgo'){const v=$('#qzTxt').value;if(v.trim())answer(v,null);return}
  const mc=t.closest('[data-mc]');if(mc){answer(mc.dataset.mc,mc);return}
  const k=t.closest('[data-k]');if(k){padKey(k.dataset.k,k);return}
  const b=t.closest('[data-b]');if(b){const v=b.dataset.b;if(v==='t+'&&Q.bt<9)Q.bt++;if(v==='t-'&&Q.bt>0)Q.bt--;if(v==='o+'&&Q.bo<9)Q.bo++;if(v==='o-'&&Q.bo>0)Q.bo--;$('#qzT').textContent=Q.bt;$('#qzO').textContent=Q.bo;$('#qzBuildView').innerHTML=blocks(Q.bt,Q.bo);return}
  const c=t.closest('[data-c]');if(c){Q.color=c.dataset.c;Q.root.querySelectorAll('.qz-pal button').forEach(x=>x.classList.toggle('on',x===c));return}
  const p=t.closest('[data-p]');if(p){const i=+p.dataset.p;if(Q.painted[i]===Q.color)delete Q.painted[i];else Q.painted[i]=Q.color;const it=q.items[i];p.innerHTML=q.balloon?balloon(it.lab,Q.painted[i]):SH[it.k](Q.painted[i]||'#FFFFFF');return}
  const mv=t.closest('[data-mv]');if(mv){if(Q.tray.length<14){Q.tray.push(+mv.dataset.mv);drawTray()}return}
  const ti=t.closest('[data-ti]');if(ti){Q.tray.splice(+ti.dataset.ti,1);drawTray();return}
  const nl=t.closest('[data-nl]');if(nl){Q.nlv=+nl.dataset.nl;const n=q.nl;const bn=$('#qzBun');if(bn)bn.setAttribute('transform',`translate(${nlX(n.lo,n.hi,Q.nlv)} 62)`);$('#qzNLc').disabled=false;return}
  {const bk0=t.closest('[data-bk]');if(bk0&&Q.sel!=null&&Q.place){Q.place[Q.sel]=bk0.dataset.bk;Q.sel=null;renderSort();return}}
  const ch=t.closest('[data-chip]');if(ch){const i=+ch.dataset.chip;if(Q.place[i]){delete Q.place[i];Q.sel=null}else Q.sel=Q.sel===i?null:i;renderSort();return}
  const bk=t.closest('[data-bk]');if(bk&&Q.sel!=null){Q.place[Q.sel]=bk.dataset.bk;Q.sel=null;renderSort();return}
  const fs=t.closest('[data-fs]');if(fs){const i=+fs.dataset.fs;Q.fr.has(i)?Q.fr.delete(i):Q.fr.add(i);$('#qzFrac').innerHTML=fracSvg(q.kind,q.parts,[...Q.fr],true);return}
  const g=t.closest('[data-g]');if(g){const k=g.dataset.g;Q.sg.has(k)?Q.sg.delete(k):Q.sg.add(k);g.classList.toggle('f',Q.sg.has(k));return}
  if(act==='check'){check(q);return}
  if(q.type==='match'){const L=t.closest('[data-l]'),Rr=t.closest('[data-r]');if(L){Q.sel=+L.dataset.l;markSel()}else if(Rr&&Q.sel!=null){link(Q.sel,+Rr.dataset.r)}}
}
function drawTray(){const tr=$('#qzTray');tr.innerHTML='<span class="lbl">Kumbara</span>'+Q.tray.map((v,i)=>`<button data-ti="${i}">${moneySvg(v)}</button>`).join('')}
function padKey(k,btn){
  if(Y.on){if(k==='go')yWriteCheck(true);else if(k==='wclear'){clearWrite();Q.val='';yD('?','')}else if(k==='wpad'){LS.set('mila-yaris-write',false);yInput()}return}
  const d=$('#qzDisp');
  if(k==='back'){Q.val=Q.val.slice(0,-1)}
  else if(k==='go'){if(Q.val!==''){if(LS.get('mila-quiz-write',false)&&WR.cands.length){const q=Q.list[Q.i];Q.val=writeResolve(q.answer);const d=$('#qzDisp');if(d)d.textContent=Q.val}answer(+Q.val,null)}return}
  else if(k==='mic'){listen(btn);return}
  else if(k==='write'){LS.set('mila-quiz-write',true);setInput();return}
  else if(k==='wpad'){LS.set('mila-quiz-write',false);setInput();return}
  else if(k==='wclear'){clearWrite();Q.val=''}
  else if(Q.val.length<3){Q.val=(Q.val==='0'?'':Q.val)+k}
  d.className='qz-disp';d.textContent=Q.val||'?';
}
let rec=null,recT=null,recW=null,micFail=0;
const micOff=()=>LS.get('mila-quiz-nomic',false)||micFail>=2;
function stopMic(){clearTimeout(recT);clearTimeout(recW);recT=recW=null;const r=rec;rec=null;if(r){r.onresult=r.onerror=r.onend=null;try{r.abort()}catch(e){try{r.stop()}catch(e2){}}}
  if(Q.root){const b=Q.root.querySelector('[data-k="mic"]');if(b)b.classList.remove('rec')}}
function micFailed(msg,perm){stopMic();micFail++;if(perm)LS.set('mila-quiz-nomic',true);const h=Q.root&&Q.root.querySelector('#qzHeard');
  if(micOff()){if(h)h.textContent='Mikrofon bu cihazda çalışmıyor. Tuşlarla ya da kalemle yazarak cevaplayabilirsin.';const b=Q.root&&Q.root.querySelector('[data-k="mic"]');if(b)b.style.visibility='hidden'}
  else if(h)h.textContent=msg}
function listen(btn){
  if(!SR||micOff())return;
  if(rec){stopMic();const h=$('#qzHeard');if(h)h.textContent='Mikrofon kapatıldı.';return}
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  const qi=Q.i,qref=Q.list[Q.i];let got=false;
  try{const r=new SR();rec=r;r.lang='tr-TR';r.interimResults=false;r.continuous=false;r.maxAlternatives=3;
    btn.classList.add('rec');$('#qzHeard').textContent='Dinliyorum… (kapatmak için mikrofona tekrar dokun)';
    r.onresult=e=>{if(rec!==r)return;got=true;let n=null,heard='';try{for(const alt of e.results[0]){heard=heard||alt.transcript;const v=parseTR(alt.transcript);if(v!=null){n=v;heard=alt.transcript;break}}}catch(x){}
      stopMic();micFail=0;
      if(Q.i!==qi||Q.list[Q.i]!==qref||Q.locked||Q.rv!=null)return;
      const h=$('#qzHeard');if(h)h.textContent=heard?`Duyduğum: "${heard}"`:'Anlayamadım, tekrar dener misin?';
      if(n!=null&&n<=999){Q.val=String(n);const d=$('#qzDisp');if(d){d.className='qz-disp';d.textContent=Q.val}setTimeout(()=>{if(Q.i===qi&&Q.list[Q.i]===qref&&!Q.locked&&Q.rv==null)answer(n,null)},500)}};
    r.onerror=e=>{if(rec!==r)return;const c=e&&e.error;if(c==='not-allowed'||c==='service-not-allowed')micFailed('',true);else if(c==='no-speech'||c==='aborted'){stopMic();const h=$('#qzHeard');if(h)h.textContent='Bir şey duyamadım. Tekrar dokunup söyleyebilirsin.'}else micFailed('Mikrofon çalışmadı. Tuşlarla da cevaplayabilirsin.')};
    r.onend=()=>{if(rec!==r)return;stopMic();if(!got){const h=$('#qzHeard');if(h&&/Dinliyorum/.test(h.textContent))h.textContent='Bir şey duyamadım. Tekrar dokunup söyleyebilirsin.'}};
    recT=setTimeout(()=>{if(rec===r){try{r.stop()}catch(e){}}},6000);
    recW=setTimeout(()=>{if(rec===r)micFailed('Mikrofon cevap vermedi, kapattım. Tuşlarla cevaplayabilirsin.')},9000);
    r.start();
  }catch(e){micFailed('Mikrofon açılamadı. Tuşlarla cevaplayabilirsin.')}
}
const norm=x=>String(x).replace(/\u0307/g,'').toLowerCase().replace(/[.!?,;:'"]/g,'').replace(/\s+/g,' ').trim();
function answer(v,btn){
  const q=Q.list[Q.i];Q.given=v;(Q.att=Q.att||[]).push(String(v));const ok=norm(v)===norm(q.answer);
  if(ok){Q.locked=true;if(btn)btn.classList.add('ok');else{const d=$('#qzDisp');if(d)d.className='qz-disp ok';const ti=$('#qzTxt');if(ti)ti.classList.add('ok')}
    finish(Q.tries===0?2:1,true)}
  else{Q.tries++;if(btn){btn.classList.add('bad');btn.disabled=true}else{const d=$('#qzDisp');if(d){d.className='qz-disp bad'}Q.val='';clearWrite();const ti=$('#qzTxt');if(ti){ti.classList.add('bad');setTimeout(()=>ti.classList.remove('bad'),500);ti.value=''}}
    if(Q.tries>=2){Q.locked=true;const right=Q.root.querySelector(`[data-mc="${window.CSS&&window.CSS.escape?window.CSS.escape(String(q.answer)):q.answer}"]`);if(right)right.classList.add('ok');finish(0,false)}
    else{fb(false,'Bir daha dene!');if(q.hint)$('#qzAfter').innerHTML=`<div class="qz-hint"><b>İpucu:</b> ${esc(q.hint)}</div>`}}
}
function wrongOnce(msg,reveal){Q.tries++;if(Q.tries>=2){Q.locked=true;const a=$('.qz-ans');Q.mine=a?a.innerHTML:null;if(reveal)reveal();finish(0,false)}else fb(false,msg)}
function check(q){
  if(q.type==='build'){const v=Q.bt*10+Q.bo;if(v===q.answer){Q.locked=true;finish(Q.tries===0?2:1,true)}else wrongOnce(`${v} oldu, bir daha dene!`,()=>{$('#qzBuildView').innerHTML=blocks(Math.floor(q.answer/10),q.answer%10)});return}
  if(q.type==='color'){let wrong=0,missed=0;Q.root.querySelectorAll('[data-p]').forEach(b=>{const i=+b.dataset.p,it=q.items[i],pt=!!Q.painted[i];b.classList.remove('ok','bad','miss');if(pt&&it.ok)b.classList.add('ok');else if(pt&&!it.ok){wrong++;b.classList.add('bad')}else if(!pt&&it.ok){missed++;if(Q.tries>=1)b.classList.add('miss')}});
    if(!wrong&&!missed){Q.locked=true;finish(Q.tries===0?2:1,true)}else wrongOnce(wrong?'Yanlış boyadıkların var!':'Eksik kaldı, devam!',()=>Q.root.querySelectorAll('[data-p]').forEach(b=>{if(q.items[+b.dataset.p].ok)b.classList.add(Q.painted[+b.dataset.p]?'ok':'miss')}));return}
  if(q.type==='match'){let bad=0;Object.entries(Q.links).forEach(([l,r])=>{const ok=+l===+r;if(!ok)bad++;[`[data-l="${l}"]`,`[data-r="${r}"]`].forEach(s=>{const el=Q.root.querySelector(s);el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok)})});drawLines(true);
    if(!bad){Q.locked=true;finish(Q.tries===0?2:1,true)}else{Q.tries++;if(Q.tries>=2){Q.locked=true;Q.links={};q.pairs.forEach((_,i)=>Q.links[i]=i);Q.root.querySelectorAll('.qz-mi').forEach(x=>{x.classList.remove('bad');x.classList.add('ok')});drawLines(true);finish(0,false)}else{fb(false,`${bad} tanesi yanlış, düzelt!`);setTimeout(()=>{Object.entries(Q.links).forEach(([l,r])=>{if(+l!==+r){delete Q.links[l];Q.root.querySelector(`[data-l="${l}"]`).classList.remove('bad');Q.root.querySelector(`[data-r="${r}"]`).classList.remove('bad')}});drawLines();$('#qzMCheck').disabled=true},1200)}}return}
  if(q.type==='clock'){const m=Math.round(Q.ck.m/6)%60,want=((q.answer.h%12)+q.answer.m/60)*30;let dh=Math.abs(((Q.ck.h-want)%360+540)%360-180);
    const okM=m===q.answer.m,okH=dh<=12;if(okM&&okH){Q.locked=true;finish(Q.tries===0?2:1,true)}else wrongOnce(!okM?'Yelkovana (kırmızı) bir daha bak!':'Akrebe (kısa) bir daha bak!',()=>{$('#qzClock').innerHTML=clockSvg(q.answer.h,q.answer.m)});return}
  if(q.type==='money'){const s=Q.tray.reduce((x,y)=>x+y,0);if(s===q.answer){Q.locked=true;finish(Q.tries===0?2:1,true)}else wrongOnce(`Kumbarada ${s} lira var. ${s>q.answer?'Fazla oldu!':'Biraz daha koy!'}`);return}
  if(q.type==='nline'){if(Q.nlv===q.answer){Q.locked=true;finish(Q.tries===0?2:1,true)}else wrongOnce('Zıplamaları bir daha say!',()=>{const n=q.nl;const bn=$('#qzBun');if(bn)bn.setAttribute('transform',`translate(${nlX(n.lo,n.hi,q.answer)} 62)`)});return}
  if(q.type==='sort'){const ks=Object.keys(Q.place);if(ks.length<q.nums.length){fb(false,'Önce hepsini yerleştir!');return}let bad=0;q.nums.forEach((n,i)=>{if((n%2?'tek':'cift')!==Q.place[i]){bad++;delete Q.place[i]}});
    if(!bad){Q.locked=true;finish(Q.tries===0?2:1,true)}else{renderSort();wrongOnce(`${bad} sayı yanlış kutudaydı, geri çıkardım.`,()=>{q.nums.forEach((n,i)=>Q.place[i]=n%2?'tek':'cift');renderSort()})}return}
  if(q.type==='frac'){if(Q.fr.size===q.answer){Q.locked=true;finish(Q.tries===0?2:1,true)}else wrongOnce(Q.fr.size>q.answer?'Fazla boyadın!':'Biraz daha boya!',()=>{$('#qzFrac').innerHTML=fracSvg(q.kind,q.parts,Array.from({length:q.answer},(_,i)=>i),false)});return}
  if(q.type==='sym'){const want=new Set(q.cells.map(k=>{const [r,c]=k.split(',').map(Number);return r+','+(7-c)}));let ok=want.size===Q.sg.size&&[...want].every(k=>Q.sg.has(k));
    if(ok){Q.locked=true;finish(Q.tries===0?2:1,true)}else wrongOnce('Aynaya bir daha bak!',()=>{Q.sg=want;$('#qzSym').innerHTML=symGrid(q)});return}
}
function fb(ok,txt){const f=$('#qzFb');if(!f)return;f.className='qz-fb'+(ok?'':' no');
  const key=ok?pick(['ok1','ok2','ok3','ok4','ok5','ok6','ok7','ok8']):pick(['no1','no2','no3']);const ek=ENG()&&CLIPS['en_'+key]?'en_'+key:key;const spoken=CLIPS[ek];
  const extra=!ok&&txt&&txt!=='Bir daha dene!'?`<small style="display:block;font-size:.55em;margin-top:4px">${esc(txt)}</small>`:'';
  f.innerHTML=(ok?STAR:'')+`<b>${esc(spoken)}${extra}</b>`;void f.offsetWidth;f.classList.add('show');say(key);clearTimeout(fb.t);fb.t=setTimeout(()=>f.classList.remove('show'),1400)}
function ansText(q){if(q.type==='mcimg'){const n={...SHNAME,...FLATN};return n[q.answer]||'işaretli olan'}if(q.type==='clock')return fmtT(q.answer.h,q.answer.m);if(['match','color','sort','sym','frac'].includes(q.type))return 'yeşil gösterilen';if(q.type==='money')return q.answer+' lira';return q.answer}
/* ---------- ipucu: 1 dakika cevapsız kalınca ---------- */
function hintText(q){if(q.hint)return q.hint;const en=ENG();
  if(q.type==='mc'&&Array.isArray(q.options)){const w=shuffle(q.options.filter(o=>o!==q.answer))[0];if(w!=null)return en?`"${w}" is not the answer.`:(typeof w==='number'?`${w} doğru cevap değil.`:`"${w}" doğru cevap değil.`)}
  if(typeof q.answer==='number'){const lo=Math.floor(q.answer/10)*10;return en?`The answer is between ${lo} and ${lo+10}.`:`Cevap ${lo} ile ${lo+10} arasında.`}
  return null}
function offerHint(q){if(Q.locked||Q.list[Q.i]!==q||Q.mode==='yaris')return;const a=$('#qzAfter');if(!a||a.querySelector('.qz-hintbtn,.qz-hint'))return;const t=hintText(q);if(!t)return;
  a.insertAdjacentHTML('beforeend',`<button class="qz-hintbtn" style="margin-top:12px;background:#FFC531;color:#3B2430;border:0;border-radius:16px;padding:12px 20px;font:700 18px Grandstander,sans-serif;box-shadow:0 3px 0 #C99A1C">İpucu al</button>`);say('ipucu');
  a.querySelector('.qz-hintbtn').addEventListener('click',e=>{e.stopPropagation();Q.hints=(Q.hints||0)+1;e.target.outerHTML=`<div class="qz-hint"><b>İpucu:</b> ${esc(t)}</div>`;speak(t,ENG()?'en':'tr')})}
function hintArm(){clearTimeout(Q.ht);const q=Q.list[Q.i];if(!q)return;Q.ht=setTimeout(()=>offerHint(q),60000)}
function finish(got,ok){
  clearTimeout(Q.ht);const q=Q.list[Q.i];Q.res.push(got);Q.stars+=got;
  {const a=$('.qz-ans');const cl=x=>{x=(x||'').replace(/<canvas[^>]*><\/canvas>/g,'');return x.length>60000?'':x};const fin=a?a.innerHTML:'';
   const skip=q.type==='pad'||q.type==='text';Q.snaps=Q.snaps||[];Q.snaps[Q.i]={h:skip?'':cl(Q.mine||fin),c:skip||!Q.mine?'':cl(fin),att:Q.att||[],got};}
  if(ok){fb(true);confetti(10)}
  // hata defteri
  const H=LS.get('mila-quiz-hata',[]);const key=q.text+'|'+JSON.stringify(q.answer);
  if(Q.mode!=='mama'){if(got===0&&Q.mode!=='hata'){if(!H.some(x=>x._k===key)){H.push(Object.assign({},q,{_k:key}));LS.set('mila-quiz-hata',H.slice(-25))}}
    else if(got>0&&Q.mode==='hata'){LS.set('mila-quiz-hata',H.filter(x=>x._k!==q._k))}}
  if(Q.mode==='mama'&&q._id&&fbUser()){mamaRef().doc(q._id).set({done:true,ok:got>0,stars:got,given:String(Q.given==null?'':Q.given),answeredAt:Date.now()},{merge:true}).catch(()=>{})}
  const sol=!ok?`<div class="qz-sol">Doğru cevap: <b>${esc(ansText(q))}</b></div>`:'';
  $('#qzAfter').innerHTML=sol+(q.why?`<div class="qz-why">${esc(q.why)}</div>`:'')+`<button class="qz-next" data-a="next">${Q.i<Q.list.length-1?'Sonraki soru ›':'Sonucu gör'}</button>`;
  const pg=Q.root.querySelectorAll('.qz-prog i')[Q.i];if(pg)pg.className=got===2?'ok':got===1?'half':'bad';
  const st=Q.root.querySelector('.qz-stars');if(st)st.innerHTML=STAR+Q.stars;
  saveSess();
}
function next(){stopScratch();if(Q.i<Q.list.length-1){Q.i++;show()}else end()}
function review(i){stopMic();const q=Q.list[i],sn=(Q.snaps||[])[i]||{h:'',att:[],got:Q.res[i]};Q.rv=i;
  const got=Q.res[i];const verdict=got===2?'İlk denemede doğru!':got===1?'İkinci denemede doğru.':'Bu soruda zorlandın.';
  const showAtt=['pad','text','mc','cmp'].includes(q.type)&&sn.att&&sn.att.length;
  Q.root.innerHTML=header(i)+`<div class="qz-body"><div class="qz-card qz-rev" id="qzCard">
    <div class="qz-tools"><button class="qz-tool" data-a="speak" aria-label="Soruyu oku">${ICO.speak}</button></div>
    <div class="qz-tag">${i+1}. soru · ${esc(q.topic)} · <span class="rvt">Gözden geçir</span></div>
    <div class="qz-q${q.big?' big':''}">${esc(q.text)}</div>${q.html||''}
    <div class="qz-verdict ${got?'ok':'no'}">${got?STAR.repeat(got):''}<b>${verdict}</b></div>
    ${showAtt?`<div class="qz-att">Senin cevab${sn.att.length>1?'ların':'ın'}: ${sn.att.map((a,j)=>`<b class="${norm(a)===norm(q.answer)?'ok':'no'}">${esc(a)}</b>`).join(' ')}</div>`:''}
    ${sn.c?'':(got===0||(showAtt&&got<2)?`<div class="qz-sol">Doğru cevap: <b>${esc(ansText(q))}</b></div>`:'')}
    ${sn.h&&sn.c?`<div class="qz-two"><div><p class="lb no">Senin cevabın</p><div class="qz-ans qz-frozen">${sn.h}</div></div><div><p class="lb ok">Doğru cevap</p><div class="qz-ans qz-frozen">${sn.c}</div></div></div>`:sn.h?`<div class="qz-ans qz-frozen">${sn.h}</div>`:''}
    ${q.why?`<div class="qz-why">${esc(q.why)}</div>`:''}
    <button class="qz-next" data-a="resume">${Q.res.length>=Q.list.length?'Sonuca dön':'Devam et ›'}</button>
  </div></div>`;
  const a=Q.root.querySelector('.qz-frozen');if(a)a.querySelectorAll('button,input').forEach(x=>{x.disabled=true;x.tabIndex=-1})}
const TNAME=()=>Q.mode==='daily'?'Günün 5 sorusu':Q.mode==='hata'?'Hata defteri':Q.mode==='mama'?"Mama'nın soruları":TOPICS[Q.topic].n;
function end(){
  const max=Q.list.length*2;const pct=Q.stars/max;const n=pct>=.9?5:pct>=.75?4:pct>=.55?3:pct>=.35?2:1;
  const wrong=Q.list.map((q,i)=>({q,g:Q.res[i]})).filter(x=>x.g===0);
  const d=new Date();const h=hist();h.push({date:`${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}`,topic:TNAME(),stars:Q.stars,max});saveHist(h);
  let lvMsg='',badge=null;
  const tkey=Q.mode==='daily'?'karisik':Q.topic;
  if(TOPICS[tkey]){const S=LS.get('mila-quiz-stats',{});const before=medalsOf(tkey);S[tkey]=S[tkey]||{stars:0,n:0};const pen=Math.min(Q.stars,Math.max(0,(Q.hints||0)-2)*2);Q.hintPen=pen;const cr=Q.stars-pen;S[tkey].stars+=cr;S[tkey].n++;if(Q.mode==='topic'&&(!S[tkey].bmax||cr/max>=(S[tkey].best||0)/S[tkey].bmax)){S[tkey].best=cr;S[tkey].bmax=max}S[tkey].done=1;if(Q.mode==='topic'&&LV===4)S[tkey].z4=1;LS.set('mila-quiz-stats',S);const after=medalsOf(tkey);if(after>before)badge=after-1;
    if(lvMode()==='oto'&&Q.mode==='topic'){const L=LS.get('mila-quiz-lv',{});const cur=L[tkey]||2;let nl=cur;if(pct>=.85&&cur<4)nl=cur+1;else if(pct<.5&&cur>1)nl=cur-1;if(nl!==cur){L[tkey]=nl;LS.set('mila-quiz-lv',L);lvMsg=nl>cur?'Bir sonraki sefer sorular biraz daha zor olacak!':'Bir sonraki sefer biraz daha kolay sorularla devam edeceğiz.'}}}
  dropSess(sessKey());
  if(Q.mode==='daily'){const f=Q.cb||window.MilaQuiz.onDaily;if(f)try{f(Q.stars,max)}catch(e){}Q.cb=null}
  Q.lastSum=`I finished "${TNAME()}" in my ${isIng(Q.topic)?'English':'Math'} quiz: ${Q.stars} / ${max} stars ⭐`;
  if(Q.mode==='mama'){const ok=Q.res.filter(x=>x>0).length;Q.lastSum=`I answered your ${Q.list.length} question${Q.list.length>1?'s':''}: ${ok} correct ⭐`;Q.mama=[];autoMama()}
  const canSend=window.MKChat&&MKChat.send&&fbUser()&&Q.mode!=='mama';
  Q.root.innerHTML=`<div class="qz-top"><h2>Quiz bitti!</h2><button class="qz-x" data-a="close">×</button></div><div class="qz-body"><div class="qz-end">
   <div class="st">${Array.from({length:5},(_,i)=>`<span style="opacity:${i<n?1:.18}">${STAR.replace('<svg','<svg style="animation-delay:'+i*.15+'s"')}</span>`).join('')}</div>
   <h3>${n>=4?'Muhteşemsin Mila!':n>=3?'Çok iyi gidiyorsun!':'Biraz daha çalışalım, yaparsın!'}</h3>
   <div class="big">${Q.stars} / ${max}</div><p>yıldız topladın</p>${Q.hintPen?`<p style="font-size:15px;opacity:.8">${Q.hints} ipucu kullandın, rozet için ${Q.hintPen} yıldız eksildi.</p>`:''}
   ${badge!=null?`<div class="newbadge">${medal(badge,1)}<b>Yeni rozet: ${['Bronz','Gümüş','Altın'][badge]} ${esc(TOPICS[tkey].n)}!</b></div>`:''}
   ${lvMsg?`<p class="lvmsg">${lvMsg}</p>`:''}
   ${Q.mode==='daily'?'<p class="lvmsg">Günün 5 sorusu listende işaretlendi!</p>':''}
   ${wrong.length?`<div class="rev"><p class="qz-h3" style="font-size:20px">Bir daha bakalım${Q.mode==='hata'||Q.mode==='mama'?'':' (hata defterine eklendi)'}:</p>${wrong.map(x=>`<div>${esc(x.q.text)} → <b>${esc(ansText(x.q))}</b></div>`).join('')}</div>`:''}
   <div class="btns">${Q.mode==='daily'?'<button class="p" data-a="done">Listeye dön</button>':`<button class="p" data-a="again">Tekrar oyna</button>`}<button data-a="home">Başka konu seç</button>${canSend?'<button class="m" data-a="tomama">Mama\'ya gönder</button>':''}</div></div></div>`;
  confetti(badge!=null?60:40);
  const ek=Q.mode==='daily'?'end_gunluk':Q.mode==='hata'?'end_hata':Q.mode==='mama'?'end_mama':'end_'+Q.topic;
  const seq=[CLIPS[ek]?ek:'ok4',n>=4?'st_hi':n>=3?'st_mid':(Q.stars?'st_mid':'st_lo')];if(badge!=null)seq.push('badge'+badge);
  fanfare(badge!=null);setTimeout(()=>say(seq),900);
}
async function sendMama(btn){if(!(window.MKChat&&MKChat.send))return;btn.disabled=true;btn.textContent='Gönderiliyor…';try{await MKChat.send(Q.lastSum);btn.textContent='Gönderildi ✓'}catch(e){btn.textContent='Gönderilemedi';btn.disabled=false}}
function autoMama(){try{if(window.MKChat&&MKChat.send)MKChat.send(Q.lastSum)}catch(e){}}
let AC=null;
function fanfare(big){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t0=AC.currentTime+.02;
  const notes=big?[523.25,659.25,783.99,1046.5,783.99,1046.5]:[523.25,659.25,783.99,1046.5];const dur=big?[.12,.12,.12,.22,.12,.45]:[.13,.13,.13,.45];let t=t0;
  notes.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+dur[i]+.15);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur[i]+.2);t+=dur[i]})}catch(e){}}
function confetti(n){const cols=['#E8435A','#FFC531','#4E9E5E','#3D8BC8','#8E5CD9'];for(let i=0;i<n;i++){const c=document.createElement('div');c.className='qz-conf';c.style.left=(30+Math.random()*40)+'vw';c.style.top='40vh';c.style.background=cols[i%5];c.style.borderRadius=i%2?'50%':'3px';c.style.setProperty('--dx',(Math.random()*60-30)+'vw');c.style.setProperty('--dy',(Math.random()*-40-10)+'vh');c.style.setProperty('--r',(Math.random()*720)+'deg');document.body.appendChild(c);setTimeout(()=>c.remove(),1700)}}

/* ---------- rozetler ---------- */
function rozetler(){const S=LS.get('mila-quiz-stats',{});
  Q.root.innerHTML=`<div class="qz-top"><button class="qz-x" data-a="home">‹</button><h2>Rozetlerim</h2><button class="qz-x" data-a="close">×</button></div><div class="qz-body"><p class="qz-roz-help">Her konuda ${BADGE[0]} yıldızla bronz, ${BADGE[1]} yıldızla gümüş, ${BADGE[2]} yıldızla altın rozet kazanırsın.</p><div class="qz-roz">${Object.entries(TOPICS).map(([k,t])=>{const s=(S[k]||{}).stars||0;const m=medalsOf(k);const nx=BADGE.find(b=>s<b);return `<div class="rz"><b>${esc(t.n)}</b><div class="meds">${[0,1,2].map(i=>medal(i,i<m)).join('')}</div><span>${s} yıldız${nx?` · sonraki rozete ${nx-s}`:' · hepsi tamam!'}</span></div>`}).join('')}</div></div>`}

/* ---------- 1 dakika yarışı ---------- */
const Y={};
function yq(){const L=lvOf('karisik');let a,b,op=Math.random()<.5?'+':'−';
  if(L===1){a=R(1,10);b=R(1,10);if(op==='−'&&b>a)[a,b]=[b,a]}else if(L===2){a=R(10,50);b=R(1,9);if(op==='−'&&b>a)[a,b]=[b,a]}else if(L===4){a=R(25,99);b=R(15,59);if(op==='−'&&b>a)[a,b]=[b,a]}else{a=R(10,60);b=R(10,39);if(op==='−'&&b>a)[a,b]=[b,a]}
  return{t:`${a} ${op} ${b}`,ans:op==='+'?a+b:a-b}}
function yaris(){stopYaris();Y.score=0;Y.left=60;Y.val='';Y.q=yq();Y.on=true;Q.locked=false;Q.val='';
  Q.root.innerHTML=`<div class="qz-top"><button class="qz-x" data-a="home">‹</button><h2>1 Dakika Yarışı</h2><div class="qz-stars">${STAR}<span id="ySc">0</span></div><button class="qz-x" data-a="close">×</button></div><div class="qz-body"><div class="qz-card qz-yaris"><div class="ybar"><i id="yBar"></i></div><div class="yt" id="yTime">60</div><div class="qz-q big" id="yQ">${Y.q.t} = ?</div><div class="qz-padwrap"><div class="qz-disp" id="qzDisp">?</div><div id="yIn"></div></div></div></div>`;
  Y.t=setInterval(()=>{Y.left--;const tt=Q.root.querySelector('#yTime');if(!tt){stopYaris();return}tt.textContent=Y.left;Q.root.querySelector('#yBar').style.width=(Y.left/60*100)+'%';if(Y.left<=0)yarisEnd()},1000);
  yInput();say('y_go')}
function yInput(){const b=Q.root.querySelector('#yIn');if(!b)return;const w=LS.get('mila-yaris-write',false);Y.val='';Q.val='';yD('?','');
  b.innerHTML=w?writePad():`<div class="qz-pad">${[1,2,3].map(n=>`<button data-yk="${n}">${n}</button>`).join('')}<button data-yk="back">⌫</button>${[4,5,6].map(n=>`<button data-yk="${n}">${n}</button>`).join('')}<span class="sp2"></span>${[7,8,9].map(n=>`<button data-yk="${n}">${n}</button>`).join('')}<span></span><button data-yk="0">0</button><button class="wr" data-yk="pen" aria-label="Kalemle yaz">${ICO.pen}</button></div>`;
  if(w)setupWrite()}
function yD(t,c){const d=Q.root.querySelector('#qzDisp');if(!d)return;d.className='qz-disp'+(c?' '+c:'');d.textContent=t}
function yOk(){Y.score++;(Q.root.querySelector('#ySc')||{}).textContent=Y.score;yD(String(Y.q.ans),'ok');
  setTimeout(()=>{if(!Y.on||!Q.root.querySelector('#yQ'))return;Y.q=yq();Y.val='';Q.val='';(Q.root.querySelector('#yQ')||{}).textContent=Y.q.t+' = ?';yD('?','');clearWrite()},250)}
function yWriteCheck(submit){if(!Y.on)return;const A=String(Y.q.ans);const v=writeResolve(Y.q.ans);if(v===A){WR.cands=[];yOk();return}
  if(submit&&v!==''){yD(v,'bad');setTimeout(()=>{if(!Y.on)return;clearWrite();Q.val='';yD('?','')},450)}}
function stopYaris(){if(Y.t)clearInterval(Y.t);Y.t=null;Y.on=false}
function yarisKey(k){if(!Y.on)return;if(k==='pen'){LS.set('mila-yaris-write',true);yInput();return}const d=Q.root.querySelector('#qzDisp');if(k==='back')Y.val=Y.val.slice(0,-1);else if(Y.val.length<3)Y.val+=k;d.className='qz-disp';d.textContent=Y.val||'?';
  const A=String(Y.q.ans);if(Y.val.length>=A.length){if(Y.val===A){Y.score++;(Q.root.querySelector('#ySc')||{}).textContent=Y.score;d.className='qz-disp ok';setTimeout(()=>{if(!Y.on||!Q.root.querySelector('#yQ'))return;Y.q=yq();Y.val='';(Q.root.querySelector('#yQ')||{}).textContent=Y.q.t+' = ?';d.className='qz-disp';d.textContent='?'},250)}else{d.className='qz-disp bad';Y.val='';setTimeout(()=>{d.className='qz-disp';d.textContent='?'},350)}}}
function yarisEnd(){stopYaris();const best=LS.get('mila-quiz-yaris',0);const rec=Y.score>best;if(rec)LS.set('mila-quiz-yaris',Y.score);
  const d=new Date();const h=hist();h.push({date:`${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}`,topic:'1 Dakika Yarışı',stars:Y.score,max:Y.score});saveHist(h);
  Q.lastSum=`I solved ${Y.score} problems in 1 minute!${rec?' New record! 🏆':''}`;
  const canSend=window.MKChat&&MKChat.send&&fbUser();
  Q.root.innerHTML=`<div class="qz-top"><h2>Süre bitti!</h2><button class="qz-x" data-a="close">×</button></div><div class="qz-body"><div class="qz-end"><div class="big">${Y.score}</div><p>işlem çözdün</p><h3>${rec?'Yeni rekor!':`Rekorun: ${best}`}</h3><div class="btns"><button class="p" data-a="yaris">Tekrar yarış</button><button data-a="home">Ana sayfa</button>${canSend?'<button class="m" data-a="tomama">Mama\'ya gönder</button>':''}</div></div></div>`;
  confetti(rec?60:20);say(rec?'y_rec':'y_end')}

/* ---------- saat kurma (sürükle) ---------- */
function setupClock(){const box=$('#qzClock');let drag=null;
  const ang=e=>{const r=box.getBoundingClientRect();const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;return (Math.atan2(x,-y)*180/Math.PI+360)%360};
  const set=()=>{const svg=box.querySelector('svg');svg.querySelector('.hh').setAttribute('transform',`rotate(${Q.ck.h} 100 100)`);svg.querySelector('.mh').setAttribute('transform',`rotate(${Q.ck.m} 100 100)`)};
  const diff=(a,b)=>Math.abs(((a-b)%360+540)%360-180);
  box.addEventListener('pointerdown',e=>{if(Q.locked)return;const a=ang(e);const r=box.getBoundingClientRect();const dist=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/(r.width/2);
    const dm=diff(a,Q.ck.m),dh=diff(a,Q.ck.h);drag=(dh+ (dist<.55?-25:15))<dm?'h':'m';box.setPointerCapture(e.pointerId);move(e)});
  const move=e=>{if(!drag)return;const a=ang(e);if(drag==='m')Q.ck.m=Math.round(a/30)*30%360;else{const st=LV>=3?2.5:7.5;Q.ck.h=Math.round(a/st)*st%360}set()};
  box.addEventListener('pointermove',move);['pointerup','pointercancel'].forEach(ev=>box.addEventListener(ev,()=>{drag=null}));}

/* ---------- elle yazma (rakam tanıma, $P) ---------- */
/* ---------- çizim alanı: kalem + ayarlı silgi ---------- */
function eraseStrokes(strokes,x,y,r){const out=[];const r2=r*r;
  for(const s of strokes){const pts=[];for(let i=0;i<s.p.length;i++){const p=s.p[i];if(i){const q=s.p[i-1];const d=Math.hypot(p[0]-q[0],p[1]-q[1]);const n=Math.floor(d/(r/2));for(let k=1;k<=n;k++)pts.push([q[0]+(p[0]-q[0])*k/(n+1),q[1]+(p[1]-q[1])*k/(n+1)])}pts.push(p)}
    let seg=[];for(const p of pts){if((p[0]-x)**2+(p[1]-y)**2<=r2){if(seg.length)out.push({c:s.c,w:s.w,p:seg});seg=[]}else seg.push(p)}if(seg.length)out.push({c:s.c,w:s.w,p:seg})}
  return out}
let RING=null;
function ringAt(cx,cy,d){if(!RING){RING=document.createElement('div');RING.className='qz-ring';document.body.appendChild(RING)}RING.style.width=RING.style.height=d+'px';RING.style.transform=`translate(${cx-d/2}px,${cy-d/2}px)`;RING.style.display='block';clearTimeout(ringAt.t)}
function ringHide(ms){clearTimeout(ringAt.t);ringAt.t=setTimeout(()=>{if(RING)RING.style.display='none'},ms||0)}
function mkPad(cv,o){const r=cv.getBoundingClientRect();const k=Math.min(2,window.devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*k));cv.height=Math.max(1,Math.round(r.height*k));
  const P={cv,x:cv.getContext('2d'),strokes:[],cur:null,mode:'pen',er:o.er||18,color:o.color,w:o.width};
  const sc=()=>cv.width/cv.getBoundingClientRect().width;
  P.redraw=()=>{const x=P.x;x.clearRect(0,0,cv.width,cv.height);x.lineCap='round';x.lineJoin='round';for(const s of P.strokes){x.strokeStyle=s.c;x.lineWidth=s.w;x.beginPath();s.p.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(s.p.length===1)x.lineTo(s.p[0][0]+.1,s.p[0][1]);x.stroke()}};
  P.clear=()=>{P.strokes=[];P.redraw();o.onChange&&o.onChange()};
  const pos=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*cv.width/b.width,(e.clientY-b.top)*cv.height/b.height]};
  const er=e=>{const p=pos(e);const n=P.strokes.length;P.strokes=eraseStrokes(P.strokes,p[0],p[1],P.er*sc());P.redraw();ringAt(e.clientX,e.clientY,P.er*2);return n};
  let down=false;
  cv.addEventListener('pointerdown',e=>{if(o.blocked&&o.blocked())return;down=true;cv.setPointerCapture(e.pointerId);
    if(P.mode==='erase'){er(e);return}
    const p=pos(e);P.cur={c:P.color,w:P.w*k,p:[p]};P.strokes.push(P.cur);const x=P.x;x.lineCap='round';x.strokeStyle=P.cur.c;x.lineWidth=P.cur.w;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]+.1,p[1]);x.stroke();o.onStart&&o.onStart()});
  cv.addEventListener('pointermove',e=>{if(P.mode==='erase'){if(down)er(e);else if(e.pointerType==='mouse')ringAt(e.clientX,e.clientY,P.er*2);return}
    if(!down||!P.cur)return;const p=pos(e),q=P.cur.p[P.cur.p.length-1];P.cur.p.push(p);const x=P.x;x.strokeStyle=P.cur.c;x.lineWidth=P.cur.w;x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(p[0],p[1]);x.stroke()});
  const up=()=>{if(!down)return;down=false;P.cur=null;if(P.mode==='erase')ringHide(350);o.onChange&&o.onChange()};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{if(P.mode==='erase'&&!down)ringHide(0)});
  P.setMode=m=>{P.mode=m;cv.classList.toggle('erasing',m==='erase')};
  P.setEr=v=>{P.er=v;const b=cv.getBoundingClientRect();ringAt(b.left+b.width/2,b.top+b.height/2,v*2);ringHide(700)};
  return P}
const toolRow=(pre)=>`<button data-${pre}="pen" class="tl on">${ICO.pen}<span>Kalem</span></button><button data-${pre}="erase" class="tl">${ICO.eraser}<span>Silgi</span></button><label class="ersz" hidden><i class="s"></i><input type="range" min="6" max="40" step="1" value="18" data-${pre}sz><i class="l"></i></label>`;
const WR={P:null,cands:[]};
function setupWrite(){const cv=$('#qzWc');if(!cv)return;WR.cands=[];
  WR.P=mkPad(cv,{color:'#3B2430',width:9,er:18,blocked:()=>Q.locked,onStart:()=>clearTimeout(WR.t),onChange:()=>{clearTimeout(WR.t);WR.t=setTimeout(recog,350)}});
  const box=cv.closest('.qz-write');
  box.addEventListener('click',e=>{const t=e.target.closest('[data-wt]');if(!t)return;e.stopPropagation();WR.P.setMode(t.dataset.wt);box.querySelectorAll('[data-wt]').forEach(b=>b.classList.toggle('on',b===t));box.querySelector('.ersz').hidden=t.dataset.wt!=='erase'});
  box.querySelector('[data-wtsz]').addEventListener('input',e=>WR.P.setEr(+e.target.value))}
function clearWrite(){if(WR.P&&document.body.contains(WR.P.cv)){WR.P.strokes=[];WR.P.redraw();WR.cands=[]}}
function recog(){const P=WR.P;if(!P)return;const s=P.strokes.map(x=>x.p).filter(p=>p.length);const d=$('#qzDisp');if(!s.length){Q.val='';WR.cands=[];if(d){d.className='qz-disp';d.textContent='?'}return}
  const k=P.cv.width/P.cv.getBoundingClientRect().width;
  const bb=s.map(st=>{const xs=st.map(p=>p[0]);return{st,a:Math.min(...xs),b:Math.max(...xs)}}).sort((p,q)=>p.a-q.a);
  const groups=[];bb.forEach(o=>{const g=groups[groups.length-1];if(g){const ov=Math.min(g.b,o.b)-Math.max(g.a,o.a);const mw=Math.max(Math.min(g.b-g.a,o.b-o.a),14*k);const oc=(o.a+o.b)/2,gc=(g.a+g.b)/2,pad=2*k;if(ov>.35*mw||(oc>=g.a-pad&&oc<=g.b+pad&&(o.b-o.a)<(g.b-g.a)*1.2)||(gc>=o.a-pad&&gc<=o.b+pad&&(g.b-g.a)<(o.b-o.a)*1.2)){g.s.push(o.st);g.a=Math.min(g.a,o.a);g.b=Math.max(g.b,o.b);return}}groups.push({s:[o.st],a:o.a,b:o.b})});
  {const ext=g=>{let y0=1e9,y1=-1e9;g.s.forEach(st=>st.forEach(p=>{if(p[1]<y0)y0=p[1];if(p[1]>y1)y1=p[1]}));return y1-y0};
   const H=Math.max(...groups.map(ext));let again=true;
   while(again&&groups.length>1){again=false;for(let i=0;i<groups.length;i++){const g=groups[i];if(ext(g)<H*.38&&(g.b-g.a)<H*.5){let bj=-1,bd=1e9;groups.forEach((h,j)=>{if(j===i)return;const d=Math.max(0,h.a-g.b,g.a-h.b);if(d<bd){bd=d;bj=j}});
     if(bj>=0&&bd<H*.6){const h=groups[bj];h.s.push(...g.s);h.a=Math.min(h.a,g.a);h.b=Math.max(h.b,g.b);groups.splice(i,1);again=true;break}}}}}
  WR.cands=groups.slice(0,3).map(g=>classifyAll(g.s));Q.val=WR.cands.map(c=>c[0].d).join('');if(d){d.className='qz-disp';d.textContent=Q.val||'?'}if(Y.on)yWriteCheck(false)}
/* tanıma kararsızsa (ikinci aday çok yakınsa) doğru cevabı da kabul et */
function writeResolve(ans){if(!WR.cands.length)return Q.val;const A=String(ans);if(Q.val===A||A.length!==WR.cands.length)return Q.val;
  const ok=WR.cands.every((c,i)=>c.some(x=>x.d===A[i]&&x.v<=c[0].v*1.22));return ok?A:Q.val}
function dRes(pts,n){const I=pts.reduce((L,p,i)=>i&&pts[i-1].s===p.s?L+Math.hypot(p.x-pts[i-1].x,p.y-pts[i-1].y):L,0)/(n-1);if(!I)return Array.from({length:n},()=>({...pts[0]}));let D=0;const out=[pts[0]];const P=pts.slice();
  for(let i=1;i<P.length;i++){if(P[i].s!==P[i-1].s)continue;const d=Math.hypot(P[i].x-P[i-1].x,P[i].y-P[i-1].y);if(D+d>=I){const t=(I-D)/d;const q={x:P[i-1].x+t*(P[i].x-P[i-1].x),y:P[i-1].y+t*(P[i].y-P[i-1].y),s:P[i].s};out.push(q);P.splice(i,0,q);D=0}else D+=d}
  while(out.length<n)out.push({...P[P.length-1]});return out.slice(0,n)}
function dNorm(strokes){let pts=[];strokes.forEach((st,si)=>st.forEach(p=>pts.push({x:p[0],y:p[1],s:si})));pts=dRes(pts,32);
  const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);const mnx=Math.min(...xs),mny=Math.min(...ys);const sc=Math.max(Math.max(...xs)-mnx,Math.max(...ys)-mny)||1;
  pts=pts.map(p=>({x:(p.x-mnx)/sc,y:(p.y-mny)/sc,s:p.s}));const cx=pts.reduce((a,p)=>a+p.x,0)/32,cy=pts.reduce((a,p)=>a+p.y,0)/32;return pts.map(p=>({x:p.x-cx,y:p.y-cy}))}
function cloudD(a,b,st){const n=a.length,m=new Array(n).fill(false);let sum=0,i=st;do{let mn=1e9,idx=-1;for(let j=0;j<n;j++)if(!m[j]){const d=Math.hypot(a[i].x-b[j].x,a[i].y-b[j].y);if(d<mn){mn=d;idx=j}}m[idx]=true;const w=1-((i-st+n)%n)/n;sum+=w*mn;i=(i+1)%n}while(i!==st);return sum}
function pDist(a,b){const step=Math.floor(Math.pow(a.length,.5));let mn=1e9;for(let i=0;i<a.length;i+=step)mn=Math.min(mn,cloudD(a,b,i),cloudD(b,a,i));return mn}
const arc=(cx,cy,rx,ry,a0,a1,n)=>{n=n||24;return Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]})};
const TPL=[
 ['0',[arc(30,50,28,48,-90,270)]],['0',[arc(30,50,20,48,-100,260)]],
 ['1',[[[30,0],[30,100]]]],['1',[[[12,22],[32,0],[32,100]]]],['1',[[[12,22],[32,0],[32,100]],[[12,100],[52,100]]]],
 ['2',[arc(30,28,27,26,200,400).concat([[3,100],[60,100]])]],['2',[arc(30,30,28,28,190,370).concat([[2,100],[62,98]])]],
 ['3',[arc(28,25,25,23,200,450).concat(arc(28,74,28,25,270,510))]],['3',[[[5,2],[55,2],[25,42]].concat(arc(28,70,28,28,250,510))]],
 ['4',[[[45,0],[0,65],[60,65]],[[45,25],[45,100]]]],['4',[[[5,0],[2,55],[60,55]],[[45,8],[45,100]]]],['4',[[[45,100],[45,0],[0,65],[60,65]]]],
 ['5',[[[55,0],[10,0],[6,45]].concat(arc(30,70,27,28,235,500))]],['5',[[[10,0],[6,45]].concat(arc(30,70,27,28,235,500)),[[10,0],[58,0]]]],
 ['5',[[[50,0],[8,2],[5,42],[42,45],[50,72],[30,92],[0,86]]]],
 ['6',[[[50,0],[30,15],[12,45],[5,70]].concat(arc(30,72,25,26,180,540))]],['6',[[[48,2],[20,30],[6,62]].concat(arc(30,74,24,24,190,550))]],
 ['7',[[[0,0],[58,0],[20,100]]]],['7',[[[0,0],[58,0],[20,100]],[[15,50],[50,50]]]],['7',[[[2,10],[4,0],[58,0],[30,100]]]],
 ['8',[Array.from({length:41},(_,i)=>{const t=i/40*2*Math.PI;return[30+26*Math.sin(2*t),50-48*Math.cos(t)]})]],['8',[arc(30,25,21,24,0,360),arc(30,74,27,26,0,360)]],
 ['9',[arc(30,27,25,25,0,-360).concat([[55,27],[52,100]])]],['9',[arc(30,27,25,25,0,-360).concat([[55,30],[40,80],[25,100]])]],['9',[arc(30,27,25,25,0,-360),[[55,10],[55,100]]]]
].map(([d,s])=>({d,p:dNorm(s)}));
function classifyAll(strokes){const p=dNorm(strokes);const best={};TPL.forEach(t=>{const v=pDist(p,t.p);if(best[t.d]==null||v<best[t.d])best[t.d]=v});return Object.entries(best).map(([d,v])=>({d,v})).sort((a,b)=>a.v-b.v).slice(0,3)}
function classify(strokes){return classifyAll(strokes)[0].d}

/* ---------- matching ---------- */
const LCOL=['#E8435A','#3D8BC8','#4E9E5E','#8E5CD9','#F2A33A'];
function markSel(){Q.root.querySelectorAll('.qz-mi.L').forEach(x=>x.classList.toggle('sel',+x.dataset.l===Q.sel))}
function link(l,r){Object.keys(Q.links).forEach(k=>{if(Q.links[k]===r)delete Q.links[k]});Q.links[l]=r;Q.sel=null;markSel();drawLines();$('#qzMCheck').disabled=Object.keys(Q.links).length<Q.list[Q.i].pairs.length}
function dotPos(el,box){const d=el.querySelector('.dot').getBoundingClientRect();return[d.left+d.width/2-box.left,d.top+d.height/2-box.top]}
function drawLines(final,temp){const m=$('#qzMatch');if(!m)return;const box=m.getBoundingClientRect();let h='';
  Object.entries(Q.links).forEach(([l,r])=>{const a=dotPos(Q.root.querySelector(`[data-l="${l}"]`),box),b=dotPos(Q.root.querySelector(`[data-r="${r}"]`),box);const col=final?(+l===+r?'#4E9E5E':'#E8435A'):LCOL[l%5];h+=`<path d="M${a[0]} ${a[1]} C${a[0]+60} ${a[1]} ${b[0]-60} ${b[1]} ${b[0]} ${b[1]}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`});
  if(temp)h+=`<path d="M${temp[0]} ${temp[1]} L${temp[2]} ${temp[3]}" stroke="#3B2430" stroke-width="6" stroke-dasharray="2 12" stroke-linecap="round" fill="none"/>`;
  $('#qzLines').innerHTML=h}
function setupMatch(){const m=$('#qzMatch');let drag=null;
  m.addEventListener('pointerdown',e=>{if(Q.locked)return;const L=e.target.closest('[data-l]');if(!L)return;Q.sel=+L.dataset.l;markSel();const box=m.getBoundingClientRect();const p=dotPos(L,box);drag={l:Q.sel,x:p[0],y:p[1]};m.setPointerCapture(e.pointerId)});
  m.addEventListener('pointermove',e=>{if(!drag)return;const box=m.getBoundingClientRect();drawLines(false,[drag.x,drag.y,e.clientX-box.left,e.clientY-box.top])});
  m.addEventListener('pointerup',e=>{if(!drag)return;const el=document.elementFromPoint(e.clientX,e.clientY);const Rr=el&&el.closest&&el.closest('[data-r]');if(Rr)link(drag.l,+Rr.dataset.r);else drawLines();drag=null});
}

/* ---------- scratch pad ---------- */
let SC=null;
function toggleScratch(){if(SC){stopScratch();return}
  const card=$('#qzCard');if(!card)return;const cv=document.createElement('canvas');cv.className='qz-scratch';card.appendChild(cv);
  const P=mkPad(cv,{color:'#3B2430',width:5,er:22});
  const bar=document.createElement('div');bar.className='qz-scr-bar';bar.innerHTML=['#3B2430','#3D8BC8','#E8435A','#4E9E5E','#F28C1A','#8E44AD'].map((c,i)=>`<button class="c${i===0?' on':''}" data-sc="${c}" style="background:${c}"></button>`).join('')+toolRow('st')+'<button data-sc="clear">Hepsini sil</button><button data-sc="done">Bitti</button>';Q.root.appendChild(bar);
  bar.querySelector('.ersz').querySelector('input').value=22;
  bar.addEventListener('click',e=>{e.stopPropagation();const t=e.target.closest('[data-st]');if(t){P.setMode(t.dataset.st);bar.querySelectorAll('[data-st]').forEach(b=>b.classList.toggle('on',b===t));bar.querySelector('.ersz').hidden=t.dataset.st!=='erase';return}
    const b=e.target.closest('[data-sc]');if(!b)return;const v=b.dataset.sc;if(v==='clear')P.clear();else if(v==='done')stopScratch();else{P.color=v;P.setMode('pen');bar.querySelectorAll('[data-st]').forEach(x=>x.classList.toggle('on',x.dataset.st==='pen'));bar.querySelector('.ersz').hidden=true;bar.querySelectorAll('.c').forEach(x=>x.classList.toggle('on',x===b))}});
  bar.querySelector('[data-stsz]').addEventListener('input',e=>P.setEr(+e.target.value));
  SC={cv,bar};const t=Q.root.querySelector('[data-a="scratch"]');if(t)t.classList.add('on');
}
function stopScratch(){ringHide(0);if(!SC)return;SC.cv.remove();SC.bar.remove();SC=null;const t=Q.root&&Q.root.querySelector('[data-a="scratch"]');if(t)t.classList.remove('on')}

/* ---------- public ---------- */
function qzEvt(d){try{window.dispatchEvent(new CustomEvent('mila-quiz',{detail:d}))}catch(e){}}
function open(){if(!Q.root)build();Q.root.hidden=false;document.body.classList.add('qz-on');qzEvt('open');LS.set('mila-quiz-open',Date.now());const a=SS().active;if(a&&resume(a))return;home()}
function daily(cb){if(!Q.root)build();Q.root.hidden=false;document.body.classList.add('qz-on');qzEvt('open');LS.set('mila-quiz-open',Date.now());startDaily(cb)}
function close(){stopScratch();stopYaris();try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}stopMic();if(Q.root)Q.root.hidden=true;document.body.classList.remove('qz-on');qzEvt('close');LS.set('mila-quiz-open',0)}
setTimeout(()=>{const t=LS.get('mila-quiz-open',0);if(t&&Date.now()-t<6*3600e3&&SS().active)open()},400);
window.MilaQuiz={open,close,daily,_gen:TOPICS,_zor:Z,_lv:v=>{LV=v},_parse:parseTR,_classify:classify,_tpl:TPL,_tr:trParts,_h:h32};
})();
