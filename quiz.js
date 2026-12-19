/* Mila Quiz — Matematik (2. sınıf). Türkçe ve İngilizce yakında.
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
function gEksik(){const op=pick(['+','-']);let a,b,c;if(op==='+'){a=R(12,60);b=R(10,99-a);c=a+b;return{topic:'Toplama',text:`${a} + ▢ = ${c}`,say:`${a} artı kaç ${c} eder?`,big:true,type:'pad',answer:b}}
  a=R(40,99);b=R(10,a-10);c=a-b;return{topic:'Çıkarma',text:`${a} − ▢ = ${c}`,say:`${a} eksi kaç ${c} eder?`,big:true,type:'pad',answer:b}}
const PROB=[
 ()=>{const a=R(12,45),b=R(10,40);return{t:`Mila'nın ${a} boyası var. Annesi ${b} boya daha aldı. Mila'nın kaç boyası oldu?`,ans:a+b}},
 ()=>{const a=R(30,80),b=R(10,a-8);return{t:`Mila'nın ${a} boncuğu var. ${b} tanesini bilekliğe taktı. Kaç boncuğu kaldı?`,ans:a-b}},
 ()=>{const a=R(10,40),b=R(5,30);return{t:`Arya ${a} sayfa kitap okudu. Mila ondan ${b} sayfa fazla okudu. Mila kaç sayfa okudu?`,ans:a+b}},
 ()=>{const a=R(20,32),b=R(8,a-6);return{t:`Sınıfta ${a} öğrenci var. ${b} tanesi kız. Sınıfta kaç erkek öğrenci var?`,ans:a-b}},
 ()=>{const a=R(10,45),b=R(10,45);return{t:`Bir kutuda ${a} kırmızı ve ${b} mavi kalem var. Kutuda toplam kaç kalem var?`,ans:a+b}},
 ()=>{const a=R(40,95),b=R(12,a-10);return{t:`Mila ${a} lira biriktirdi. ${b} liralık bir kitap aldı. Kaç lirası kaldı?`,ans:a-b}},
 ()=>{const a=R(20,50),b=R(5,15),c=R(5,20);return{t:`Otobüste ${a} yolcu vardı. Durakta ${b} yolcu indi, ${c} yolcu bindi. Otobüste kaç yolcu oldu?`,ans:a-b+c}},
 ()=>{const a=R(25,70),b=R(10,a-10);return{t:`Ağaçta ${a} elma vardı. Rüzgârda ${b} tanesi düştü. Ağaçta kaç elma kaldı?`,ans:a-b}},
 ()=>{const a=R(15,40),b=R(15,40);return{t:`Bahçede ${a} lale ve ${b} papatya var. Bahçede toplam kaç çiçek var?`,ans:a+b}},
 ()=>{const a=R(30,60),b=R(10,25);return{t:`Mila'nın ${a} çıkartması var. Arya'nın çıkartması Mila'nınkinden ${b} tane az. Arya'nın kaç çıkartması var?`,ans:a-b}}
];
function gProblem(){const p=pick(PROB)();return{topic:'Problemler',text:p.t,say:p.t,type:Math.random()<.75?'pad':'mc',answer:p.ans,options:mcFrom(p.ans)}}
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
function gEslestirOp(){const pairs=[],used=new Set();let g=0;while(pairs.length<4&&g++<100){let a,b,l,res;if(Math.random()<.5){a=R(10,60);b=R(5,35);l=`${a} + ${b}`;res=a+b}else{a=R(30,95);b=R(5,a-10);l=`${a} − ${b}`;res=a-b}if(used.has(res))continue;used.add(res);pairs.push({l,r:String(res)})}
  return{topic:'Eşleştirme',text:'İşlemleri sonuçlarıyla eşleştir.',say:'Parmağınla çizgi çekerek işlemleri sonuçlarıyla eşleştir.',type:'match',pairs}}
function gEslestirGeo(){const keys=shuffle(Object.keys(OBJ)).slice(0,4);
  return{topic:'Geometrik cisimler',text:'Eşyaları benzedikleri geometrik cisimle eşleştir.',say:'Parmağınla çizerek eşyaları benzedikleri geometrik cisimle eşleştir.',type:'match',img:true,pairs:keys.map(k=>({l:OBJ[k].svg,ln:OBJ[k].n,r:SH[OBJ[k].s](),rn:SHNAME[OBJ[k].s]}))}}
function gBoyaGeo(){const target=pick(['uprizma','dprizma','silindir','kup','kure']);const items=[];const nT=R(2,3);for(let i=0;i<nT;i++)items.push(target);while(items.length<8)items.push(pick(Object.keys(SH).filter(x=>x!==target)));
  const P={uprizma:'üçgen prizmaları',dprizma:'dikdörtgen prizmaları',kup:'küpleri',silindir:'silindirleri',kure:'küreleri'}[target];
  return{topic:'Geometrik cisimler',text:`Bütün ${P} boya.`,say:`Bütün ${P} boya.`,type:'color',items:shuffle(items).map(k=>({k,ok:k===target}))}}
function gBoyaBalon(){const lim=pick([40,50,60]);const items=[];for(let i=0;i<8;i++){const a=R(10,50),b=R(5,40);items.push({lab:`${a}+${b}`,val:a+b})}if(!items.some(x=>x.val>lim))items[0]={lab:'35+30',val:65};
  return{topic:'Toplama',text:`Sonucu ${lim}'${lim===50?'den':'tan'} büyük olan balonları boya.`,say:`Sonucu ${lim} sayısından büyük olan balonları boya.`,type:'color',balloon:true,items:items.map(x=>({lab:x.lab,ok:x.val>lim}))}}

const TOPICS={
 karisik:{n:'Karışık Quiz',d:'Her konudan 12 soru',gen:()=>shuffle([gToplama,gToplama,gCikarma,gCikarma,gEksik,gProblem,gProblem,gBasamak,gBasamak,gKarsilastir,gGeoMC,gEslestirOp,gEslestirGeo,gBoyaGeo,gBoyaBalon,gGeoYuz]).slice(0,12)},
 toplama:{n:'Toplama',d:'İki basamaklı toplama',gen:()=>[gToplama,gToplama,gToplama,gEksik,gToplama,gBoyaBalon,gEslestirOp,gToplama,gProblem,gToplama]},
 cikarma:{n:'Çıkarma',d:'Onluk bozarak ve bozmadan',gen:()=>[gCikarma,gCikarma,gCikarma,gEksik,gCikarma,gEslestirOp,gCikarma,gProblem,gCikarma,gCikarma]},
 problem:{n:'Problemler',d:'Hikâyeli sorular',gen:()=>Array.from({length:8},()=>gProblem)},
 basamak:{n:'Birlik ve Onluk',d:'Basamaklar, bloklar, karşılaştırma',gen:()=>[gBasamak,gBasamak,gBasamak,gKarsilastir,gBasamak,gBasamak,gKarsilastir,gBasamak,gBasamak,gBasamak]},
 geometri:{n:'Geometrik Cisimler',d:'Prizmalar, küp, silindir, küre',gen:()=>[gGeoMC,gGeoMC,gEslestirGeo,gBoyaGeo,gGeoYuz,gGeoMC,gBoyaGeo,gGeoYuz]}
};

/* ---------- CSS ---------- */
const CSS=`
.qz{position:fixed;inset:0;z-index:190;background:#FFF6E9;color:#3B2430;font-family:Andika,"Trebuchet MS",sans-serif;display:flex;flex-direction:column;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);-webkit-user-select:none;user-select:none}
.qz[hidden],.qz [hidden]{display:none!important}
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
.qz-sol{text-align:center;font-size:20px;margin-top:10px;color:#8A6874}
.qz-sol b{color:#3B2430;font-size:26px}
.qz-scratch{position:absolute;inset:0;z-index:5;border-radius:25px;touch-action:none}
.qz-scr-bar{position:absolute;top:16px;right:136px;z-index:7;display:flex;gap:8px}
.qz-scr-bar button{background:#3B2430;color:#fff;border-radius:14px;padding:10px 14px;font-weight:700;font-size:15px}
.qz-scr-bar .c{width:40px;height:40px;padding:0;border-radius:50%;border:3px solid #fff}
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
`;
const STAR='<svg viewBox="0 0 32 32"><path d="M16 2l4.2 9.3 10.1.9-7.6 6.7 2.3 9.9L16 23.6l-9 5.2 2.3-9.9-7.6-6.7 10.1-.9z" fill="#FFC531" stroke="#E9A100" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const ICO={
 speak:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12v8h5l7 6V6l-7 6z" fill="currentColor"/><path d="M22 11a7 7 0 0 1 0 10M25 7a12 12 0 0 1 0 18"/></svg>',
 pen:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26l2-7L21 6l5 5L13 24z"/><path d="M18 9l5 5"/></svg>',
 mic:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><rect x="11" y="4" width="10" height="17" rx="5" fill="currentColor"/><path d="M7 15a9 9 0 0 0 18 0M16 24v4"/></svg>'
};

/* ---------- speech ---------- */
let voiceTR=null;
function speak(t){try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(t.replace(/−/g,' eksi ').replace(/▢/g,' kaç ').replace(/◯/g,' '));u.lang='tr-TR';u.rate=.9;
  if(!voiceTR){voiceTR=(s.getVoices()||[]).find(v=>/^tr/i.test(v.lang))||null}if(voiceTR)u.voice=voiceTR;s.speak(u)}catch(e){}}
try{window.speechSynthesis&&window.speechSynthesis.addEventListener&&window.speechSynthesis.addEventListener('voiceschanged',()=>{voiceTR=null})}catch(e){}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const NUMW={'sıfır':0,'bir':1,'iki':2,'üç':3,'dört':4,'beş':5,'altı':6,'yedi':7,'sekiz':8,'dokuz':9,'on':10,'yirmi':20,'otuz':30,'kırk':40,'elli':50,'altmış':60,'yetmiş':70,'seksen':80,'doksan':90,'yüz':100};
function parseTR(t){t=(t||'').toLowerCase().replace(/[.,!?]/g,' ');const d=t.match(/\d+/);if(d)return +d[0];
  let sum=0,found=false;t.split(/\s+/).forEach(w=>{for(const k of Object.keys(NUMW).sort((a,b)=>b.length-a.length)){if(w===k||w.startsWith(k)&&NUMW[w.slice(k.length)]!=null){sum+=NUMW[k]+(w===k?0:NUMW[w.slice(k.length)]);found=true;return}}});return found?sum:null}

/* ---------- state ---------- */
const Q={root:null,list:[],i:0,stars:0,res:[],topic:'karisik',tries:0,locked:false};
const $=s=>Q.root.querySelector(s);
const hist=()=>{try{return JSON.parse(localStorage.getItem('mila-quiz')||'[]')}catch(e){return[]}};
const saveHist=h=>{try{localStorage.setItem('mila-quiz',JSON.stringify(h.slice(-40)))}catch(e){}};

function build(){
  if(!document.getElementById('qz-css')){const s=document.createElement('style');s.id='qz-css';s.textContent=CSS;document.head.appendChild(s)}
  const r=document.createElement('div');r.className='qz';r.hidden=true;Q.root=r;document.body.appendChild(r);
  r.addEventListener('click',onClick);
}
function home(){
  const h=hist().slice(-5).reverse();
  Q.root.innerHTML=`<div class="qz-top"><h2>Quiz</h2><button class="qz-x" data-a="close" aria-label="Kapat">×</button></div>
  <div class="qz-body">
   <div class="qz-subj"><button class="m on"><b>Matematik</b><span>Toplama, çıkarma, problemler, basamaklar, geometri</span></button>
    <button class="t soon" data-a="soon"><b>Türkçe</b><i>Yakında</i></button><button class="e soon" data-a="soon"><b>İngilizce</b><i>Yakında</i></button></div>
   <p class="qz-h3">Ne çalışmak istersin?</p>
   <div class="qz-topics">${Object.entries(TOPICS).map(([k,t],i)=>`<button data-topic="${k}" class="${i===0?'main':''}">${i===0?STAR:''}<div><b>${esc(t.n)}</b><span>${esc(t.d)}</span></div></button>`).join('')}</div>
   ${h.length?`<div class="qz-hist"><p class="qz-h3" style="font-size:18px">Son quizlerin</p>${h.map(x=>`<div>${esc(x.date)} · ${esc(x.topic)} · ${x.stars} / ${x.max} yıldız</div>`).join('')}</div>`:''}
  </div>`;
}
function start(topic){Q.topic=topic;Q.list=TOPICS[topic].gen().map(g=>g());Q.i=0;Q.stars=0;Q.res=[];show()}
function header(){return `<div class="qz-top"><button class="qz-x" data-a="home" aria-label="Geri">‹</button><div class="qz-prog">${Q.list.map((_,i)=>`<i class="${i<Q.res.length?(Q.res[i]===2?'ok':Q.res[i]===1?'half':'bad'):i===Q.i?'cur':''}"></i>`).join('')}</div><div class="qz-stars">${STAR}${Q.stars}</div><button class="qz-x" data-a="close" aria-label="Kapat">×</button></div>`}
function show(){
  const q=Q.list[Q.i];Q.tries=0;Q.locked=false;Q.val='';Q.sel=null;
  let ans='';
  if(q.type==='mc')ans=`<div class="qz-mc">${q.options.map(v=>`<button data-mc="${v}">${v}</button>`).join('')}</div>`;
  else if(q.type==='mcimg')ans=`<div class="qz-mc img">${q.options.map(o=>`<button data-mc="${o.v}">${o.html}</button>`).join('')}</div>`;
  else if(q.type==='pad')ans=`<div class="qz-padwrap"><div class="qz-disp" id="qzDisp">?</div><div class="qz-pad">${[1,2,3].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="back">⌫</button>${[4,5,6].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="go" data-k="go">Tamam</button>${[7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}${SR?`<button class="mic" data-k="mic" aria-label="Sesle cevapla">${ICO.mic}</button>`:'<button data-k="0">0</button>'}${SR?'<button data-k="0" style="grid-column:2">0</button>':''}</div></div><div class="qz-heard" id="qzHeard">${SR?'Kırmızı mikrofona basıp cevabı söyleyebilirsin.':''}</div>`;
  else if(q.type==='cmp')ans=`<div class="qz-cmp">${['<','=','>'].map(v=>`<button data-mc="${v}">${v}</button>`).join('')}</div>`;
  else if(q.type==='build'){Q.bt=0;Q.bo=0;ans=`<div id="qzBuildView">${blocks(0,0)}</div><div class="qz-build"><div class="col"><b>Onluk (çubuk)</b><div class="row"><button data-b="t-">−</button><span class="n" id="qzT">0</span><button data-b="t+">+</button></div></div><div class="col"><b>Birlik (küp)</b><div class="row"><button data-b="o-">−</button><span class="n" id="qzO">0</span><button data-b="o+">+</button></div></div></div><button class="qz-check" data-a="check">Kontrol et</button>`}
  else if(q.type==='match'){Q.order=shuffle(q.pairs.map((_,i)=>i));Q.links={};
    ans=`<div class="qz-match" id="qzMatch"><svg class="lines" id="qzLines"></svg>${q.pairs.map((p,i)=>`<div class="qz-mi L" data-l="${i}" style="grid-column:1;grid-row:${i+1}">${q.img?p.l:esc(p.l)}<span class="dot"></span></div>`).join('')}${Q.order.map((pi,row)=>`<div class="qz-mi R" data-r="${pi}" style="grid-column:2;grid-row:${row+1}">${q.img?q.pairs[pi].r:esc(q.pairs[pi].r)}<span class="dot"></span></div>`).join('')}</div><button class="qz-check" data-a="check" disabled id="qzMCheck">Kontrol et</button>`}
  else if(q.type==='color'){Q.color='#E8435A';Q.painted={};
    ans=`<div class="qz-pal">${['#E8435A','#3D8BC8','#4E9E5E','#F2A33A','#8E5CD9'].map((c,i)=>`<button data-c="${c}" class="${i===0?'on':''}" style="background:${c}"></button>`).join('')}</div><div class="qz-color">${q.items.map((it,i)=>`<button data-p="${i}">${q.balloon?balloon(it.lab,null):SH[it.k]('#FFFFFF')}</button>`).join('')}</div><button class="qz-check" data-a="check">Kontrol et</button>`}
  Q.root.innerHTML=header()+`<div class="qz-body"><div class="qz-card" id="qzCard">
    <div class="qz-tools"><button class="qz-tool" data-a="speak" aria-label="Soruyu oku">${ICO.speak}</button><button class="qz-tool" data-a="scratch" aria-label="Karalama">${ICO.pen}</button></div>
    <div class="qz-tag">${Q.i+1}. soru · ${esc(q.topic)}</div>
    <div class="qz-q${q.big?' big':''}">${esc(q.text)}</div>${q.html||''}
    <div class="qz-ans">${ans}</div><div id="qzAfter"></div>
    <div class="qz-fb" id="qzFb"></div></div></div>`;
  if(q.type==='match')setupMatch(q);
}
function balloon(lab,fill){return `<svg viewBox="0 0 100 120"><path d="M50 98 Q46 108 52 118" stroke="#8A6874" stroke-width="2" fill="none"/><ellipse cx="50" cy="48" rx="36" ry="44" fill="${fill||'#fff'}" stroke="#3B2430" stroke-width="3"/><path d="M45 92 L55 92 L50 99Z" fill="${fill||'#fff'}" stroke="#3B2430" stroke-width="2"/><text x="50" y="56" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="700" font-size="22" fill="#3B2430">${esc(lab)}</text></svg>`}

/* ---------- interactions ---------- */
function onClick(e){
  const t=e.target;
  const a=t.closest('[data-a]');const act=a&&a.dataset.a;
  if(act==='close'){close();return}
  if(act==='home'){home();return}
  if(act==='soon'){speak('Türkçe ve İngilizce quizler çok yakında geliyor!');return}
  if(act==='speak'){const q=Q.list[Q.i];speak(q.say||q.text);return}
  if(act==='scratch'){toggleScratch();return}
  if(act==='next'){next();return}
  if(act==='again'){start(Q.topic);return}
  const tp=t.closest('[data-topic]');if(tp){start(tp.dataset.topic);return}
  if(Q.locked)return;
  const q=Q.list&&Q.list[Q.i];if(!q)return;
  const mc=t.closest('[data-mc]');if(mc){answer(mc.dataset.mc,mc);return}
  const k=t.closest('[data-k]');if(k){padKey(k.dataset.k,k);return}
  const b=t.closest('[data-b]');if(b){const v=b.dataset.b;if(v==='t+'&&Q.bt<9)Q.bt++;if(v==='t-'&&Q.bt>0)Q.bt--;if(v==='o+'&&Q.bo<9)Q.bo++;if(v==='o-'&&Q.bo>0)Q.bo--;$('#qzT').textContent=Q.bt;$('#qzO').textContent=Q.bo;$('#qzBuildView').innerHTML=blocks(Q.bt,Q.bo);return}
  const c=t.closest('[data-c]');if(c){Q.color=c.dataset.c;Q.root.querySelectorAll('.qz-pal button').forEach(x=>x.classList.toggle('on',x===c));return}
  const p=t.closest('[data-p]');if(p){const i=+p.dataset.p;if(Q.painted[i]===Q.color)delete Q.painted[i];else Q.painted[i]=Q.color;const it=q.items[i];p.innerHTML=q.balloon?balloon(it.lab,Q.painted[i]):SH[it.k](Q.painted[i]||'#FFFFFF');return}
  if(act==='check'){check(q);return}
  if(q.type==='match'){const L=t.closest('[data-l]'),Rr=t.closest('[data-r]');if(L){Q.sel=+L.dataset.l;markSel()}else if(Rr&&Q.sel!=null){link(Q.sel,+Rr.dataset.r)}}
}
function padKey(k,btn){
  const d=$('#qzDisp');
  if(k==='back'){Q.val=Q.val.slice(0,-1)}
  else if(k==='go'){if(Q.val!=='')answer(+Q.val,null)}
  else if(k==='mic'){listen(btn);return}
  else if(Q.val.length<3){Q.val=(Q.val==='0'?'':Q.val)+k}
  d.className='qz-disp';d.textContent=Q.val||'?';
}
let rec=null;
function listen(btn){
  if(!SR)return;if(rec){try{rec.stop()}catch(e){}return}
  try{rec=new SR();rec.lang='tr-TR';rec.interimResults=false;rec.maxAlternatives=3;
    btn.classList.add('rec');$('#qzHeard').textContent='Dinliyorum…';
    rec.onresult=e=>{let n=null,heard='';for(const alt of e.results[0]){heard=heard||alt.transcript;const v=parseTR(alt.transcript);if(v!=null){n=v;heard=alt.transcript;break}}
      $('#qzHeard').textContent=heard?`Duyduğum: "${heard}"`:'Anlayamadım, tekrar dener misin?';
      if(n!=null&&n<=999){Q.val=String(n);const d=$('#qzDisp');d.className='qz-disp';d.textContent=Q.val;setTimeout(()=>answer(n,null),500)}};
    rec.onerror=()=>{$('#qzHeard').textContent='Mikrofon çalışmadı. Tuşlarla da cevaplayabilirsin.'};
    rec.onend=()=>{btn.classList.remove('rec');rec=null};
    rec.start();
  }catch(e){btn.classList.remove('rec');rec=null}
}
function answer(v,btn){
  const q=Q.list[Q.i];const ok=String(v)===String(q.answer);
  if(ok){Q.locked=true;if(btn)btn.classList.add('ok');else{const d=$('#qzDisp');if(d)d.className='qz-disp ok'}
    const got=Q.tries===0?2:1;finish(got,true)}
  else{Q.tries++;if(btn){btn.classList.add('bad');btn.disabled=true}else{const d=$('#qzDisp');if(d){d.className='qz-disp bad'}Q.val=''}
    if(Q.tries>=2){Q.locked=true;const right=Q.root.querySelector(`[data-mc="${q.answer}"]`);if(right)right.classList.add('ok');finish(0,false)}
    else fb(false,'Bir daha dene!')}
}
function check(q){
  if(q.type==='build'){const ok=Q.bt*10+Q.bo===q.answer;if(ok){Q.locked=true;finish(Q.tries===0?2:1,true)}else{Q.tries++;if(Q.tries>=2){Q.locked=true;$('#qzBuildView').innerHTML=blocks(Math.floor(q.answer/10),q.answer%10);finish(0,false)}else fb(false,`${Q.bt*10+Q.bo} oldu, bir daha dene!`)}return}
  if(q.type==='color'){let right=0,wrong=0,missed=0;Q.root.querySelectorAll('[data-p]').forEach(b=>{const i=+b.dataset.p,it=q.items[i],pt=!!Q.painted[i];b.classList.remove('ok','bad','miss');if(pt&&it.ok){right++;b.classList.add('ok')}else if(pt&&!it.ok){wrong++;b.classList.add('bad')}else if(!pt&&it.ok){missed++;if(Q.tries>=1)b.classList.add('miss')}});
    if(!wrong&&!missed){Q.locked=true;finish(Q.tries===0?2:1,true)}else{Q.tries++;if(Q.tries>=2){Q.locked=true;Q.root.querySelectorAll('[data-p]').forEach(b=>{if(q.items[+b.dataset.p].ok)b.classList.add(Q.painted[+b.dataset.p]?'ok':'miss')});finish(0,false)}else fb(false,wrong?'Yanlış boyadıkların var!':'Eksik kaldı, devam!')}return}
  if(q.type==='match'){let bad=0;Object.entries(Q.links).forEach(([l,r])=>{const ok=+l===+r;if(!ok)bad++;Q.root.querySelector(`[data-l="${l}"]`).classList.toggle('ok',ok);Q.root.querySelector(`[data-l="${l}"]`).classList.toggle('bad',!ok);Q.root.querySelector(`[data-r="${r}"]`).classList.toggle('ok',ok);Q.root.querySelector(`[data-r="${r}"]`).classList.toggle('bad',!ok)});drawLines(true);
    if(!bad){Q.locked=true;finish(Q.tries===0?2:1,true)}else{Q.tries++;if(Q.tries>=2){Q.locked=true;Q.links={};q.pairs.forEach((_,i)=>Q.links[i]=i);Q.root.querySelectorAll('.qz-mi').forEach(x=>{x.classList.remove('bad');x.classList.add('ok')});drawLines(true);finish(0,false)}else{fb(false,`${bad} tanesi yanlış, düzelt!`);setTimeout(()=>{Object.entries(Q.links).forEach(([l,r])=>{if(+l!==+r){delete Q.links[l];Q.root.querySelector(`[data-l="${l}"]`).classList.remove('bad');Q.root.querySelector(`[data-r="${r}"]`).classList.remove('bad')}});drawLines();$('#qzMCheck').disabled=true},1200)}}}
}
function fb(ok,txt){const f=$('#qzFb');f.className='qz-fb'+(ok?'':' no');f.innerHTML=(ok?STAR:'')+`<b>${esc(txt)}</b>`;void f.offsetWidth;f.classList.add('show');if(!ok)speak(txt);clearTimeout(fb.t);fb.t=setTimeout(()=>f.classList.remove('show'),1300)}
function finish(got,ok){
  const q=Q.list[Q.i];Q.res.push(got);Q.stars+=got;
  const words=['Harika!','Süper!','Aferin Mila!','Çok güzel!','Bravo!'];
  if(ok){fb(true,pick(words));confetti(10);speak(pick(['Harika!','Aferin!','Süper!','Bravo!']))}
  const sol=!ok?`<div class="qz-sol">Doğru cevap: <b>${esc(q.type==='mcimg'?SHNAME[q.answer]:q.type==='match'||q.type==='color'?'yeşil işaretli olanlar':q.answer)}</b></div>`:'';
  $('#qzAfter').innerHTML=sol+`<button class="qz-next" data-a="next">${Q.i<Q.list.length-1?'Sonraki soru ›':'Sonucu gör'}</button>`;
  const pg=Q.root.querySelectorAll('.qz-prog i')[Q.i];if(pg)pg.className=got===2?'ok':got===1?'half':'bad';
  const st=Q.root.querySelector('.qz-stars');if(st)st.innerHTML=STAR+Q.stars;
}
function next(){stopScratch();if(Q.i<Q.list.length-1){Q.i++;show()}else end()}
function end(){
  const max=Q.list.length*2;const pct=Q.stars/max;const n=pct>=.9?5:pct>=.75?4:pct>=.55?3:pct>=.35?2:1;
  const wrong=Q.list.map((q,i)=>({q,g:Q.res[i]})).filter(x=>x.g===0);
  const d=new Date();const h=hist();h.push({date:`${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}`,topic:TOPICS[Q.topic].n,stars:Q.stars,max});saveHist(h);
  Q.root.innerHTML=`<div class="qz-top"><h2>Quiz bitti!</h2><button class="qz-x" data-a="close">×</button></div><div class="qz-body"><div class="qz-end">
   <div class="st">${Array.from({length:5},(_,i)=>`<span style="opacity:${i<n?1:.18}">${STAR.replace('<svg','<svg style="animation-delay:'+i*.15+'s"')}</span>`).join('')}</div>
   <h3>${n>=4?'Muhteşemsin Mila!':n>=3?'Çok iyi gidiyorsun!':'Biraz daha çalışalım, yaparsın!'}</h3>
   <div class="big">${Q.stars} / ${max}</div><p>yıldız topladın</p>
   ${wrong.length?`<div class="rev"><p class="qz-h3" style="font-size:20px">Bir daha bakalım:</p>${wrong.map(x=>`<div>${esc(x.q.text)} → <b>${esc(x.q.type==='mcimg'?SHNAME[x.q.answer]:x.q.type==='match'||x.q.type==='color'?'eşleştirme/boyama':x.q.answer)}</b></div>`).join('')}</div>`:''}
   <div class="btns"><button class="p" data-a="again">Tekrar oyna</button><button data-a="home">Başka konu seç</button></div></div></div>`;
  confetti(40);speak(n>=4?'Muhteşemsin Mila! '+Q.stars+' yıldız topladın.':'Bravo! '+Q.stars+' yıldız topladın.');
}
function confetti(n){const cols=['#E8435A','#FFC531','#4E9E5E','#3D8BC8','#8E5CD9'];for(let i=0;i<n;i++){const c=document.createElement('div');c.className='qz-conf';c.style.left=(30+Math.random()*40)+'vw';c.style.top='40vh';c.style.background=cols[i%5];c.style.borderRadius=i%2?'50%':'3px';c.style.setProperty('--dx',(Math.random()*60-30)+'vw');c.style.setProperty('--dy',(Math.random()*-40-10)+'vh');c.style.setProperty('--r',(Math.random()*720)+'deg');document.body.appendChild(c);setTimeout(()=>c.remove(),1700)}}

/* ---------- matching (draw a line with finger, or tap-tap) ---------- */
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
  window.addEventListener('resize',()=>drawLines(),{once:true});
}

/* ---------- scratch pad ---------- */
let SC=null;
function toggleScratch(){if(SC){stopScratch();return}
  const card=$('#qzCard');const cv=document.createElement('canvas');cv.className='qz-scratch';const r=card.getBoundingClientRect();const k=Math.min(2,window.devicePixelRatio||1);cv.width=r.width*k;cv.height=r.height*k;card.appendChild(cv);
  const x=cv.getContext('2d');x.scale(k,k);x.lineCap='round';x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#3D8BC8';
  const bar=document.createElement('div');bar.className='qz-scr-bar';bar.innerHTML=['#3D8BC8','#E8435A','#3B2430'].map(c=>`<button class="c" data-sc="${c}" style="background:${c}"></button>`).join('')+'<button data-sc="clear">Sil</button><button data-sc="done">Bitti</button>';card.appendChild(bar);
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(!b)return;e.stopPropagation();const v=b.dataset.sc;if(v==='clear')x.clearRect(0,0,cv.width,cv.height);else if(v==='done')stopScratch();else x.strokeStyle=v});
  let down=false;const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  cv.addEventListener('pointerdown',e=>{down=true;cv.setPointerCapture(e.pointerId);const p=pos(e);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]+.1,p[1]);x.stroke()});
  cv.addEventListener('pointermove',e=>{if(!down)return;const p=pos(e);x.lineTo(p[0],p[1]);x.stroke()});
  ['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>{down=false}));
  SC={cv,bar};const t=Q.root.querySelector('[data-a="scratch"]');if(t)t.classList.add('on');
}
function stopScratch(){if(!SC)return;SC.cv.remove();SC.bar.remove();SC=null;const t=Q.root&&Q.root.querySelector('[data-a="scratch"]');if(t)t.classList.remove('on')}

/* ---------- public ---------- */
function open(){if(!Q.root)build();home();Q.root.hidden=false}
function close(){stopScratch();try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}if(rec)try{rec.stop()}catch(e){}if(Q.root)Q.root.hidden=true}
window.MilaQuiz={open,close,_gen:TOPICS,_parse:parseTR};
})();
