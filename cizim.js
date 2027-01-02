/* Mila'nın Çizim Stüdyosu — quiz konularının hepsi bitince açılır.
   Katmanlar: beyaz zemin · boya (raster) · hareketli boyalar (her karede yeniden) · şablon çizgileri */
(function(){
'use strict';
const W=1000,H=750;
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const INK='#2a1f2a';
/* ---------- şablonlar (hepsi özgün çizim) ---------- */
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}"${f?` fill="${INK}"`:''}/>`;
const E=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${f?` fill="${INK}"`:''}/>`;
const P=(d,f)=>`<path d="${d}"${f?` fill="${INK}"`:''}/>`;
const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+','+(y+rr*Math.sin(a)).toFixed(1)}return P(d+'Z')};
const heart=(x,y,s)=>P(`M${x},${y+s*.35} C${x-s*1.1},${y-s*.35} ${x-s*.45},${y-s*1.05} ${x},${y-s*.45} C${x+s*.45},${y-s*1.05} ${x+s*1.1},${y-s*.35} ${x},${y+s*.35} Z`);
const face=(x,y,dx,ey)=>E(x-dx,ey,8,11,1)+E(x+dx,ey,8,11,1)+`<path d="M${x-22},${ey+38} Q${x},${ey+58} ${x+22},${ey+38}"/>`+`<g stroke-width="3">${C(x-dx-16,ey+30,11)}${C(x+dx+16,ey+30,11)}</g>`;
const T=[
 {id:'prenses',n:'Prenses',say:'cz_prenses',anim:{type:'wave',parts:[{d:'M505,300 L640,212 L688,240 L662,278 L520,342 Z',pv:[512,318],amp:.45}]},
  svg:P('M392,200 C385,95 555,95 548,200 C560,280 575,330 590,360 C560,372 540,360 530,330 L410,330 C400,360 380,372 350,360 C365,330 380,280 392,200 Z')+C(470,205,78)+P('M400,178 Q440,122 470,152 Q500,122 540,178')
   +P('M415,132 L425,82 L447,112 L470,70 L493,112 L515,82 L525,132 Z')+C(425,78,7)+C(470,64,8)+C(515,78,7)+face(470,205,30,205)
   +P('M455,282 L455,300 M485,282 L485,300')+P('M425,300 L515,300 L530,400 L410,400 Z')+P('M410,400 C350,520 300,620 280,700 L660,700 C640,620 590,520 530,400 Z')
   +P('M410,400 Q470,422 530,400')+P('M280,700 Q318,672 355,700 Q392,672 430,700 Q468,672 505,700 Q545,672 585,700 Q623,672 660,700')
   +star(380,590,22)+star(470,555,20)+star(562,600,22)+star(440,645,16)+star(515,648,16)
   +P('M428,305 C395,330 372,380 366,430 L386,434 C392,390 410,350 438,330 Z')+C(374,446,16)+P('M368,432 L345,352')+star(342,338,24)
   +P('M508,305 C560,300 610,270 640,240 L656,258 C625,292 570,325 515,332 Z')+C(662,235,19)
   +heart(160,170,34)+heart(820,150,28)+star(840,560,30)+star(140,560,26)},
 {id:'kahraman',n:'Süper Kahraman',say:'cz_kahraman',anim:{type:'wave',parts:[{d:'M525,295 L618,152 L680,168 L660,228 L540,342 Z',pv:[530,315],amp:.4}],hop:1},
  svg:P('M420,300 C360,420 330,560 320,690 L640,690 C630,560 600,420 540,300 Z')+C(480,200,80)+P('M402,188 L410,128 L440,158 L455,108 L480,148 L505,108 L520,158 L550,128 L558,188')
   +P('M405,190 C430,170 530,170 555,190 C560,215 535,235 510,225 Q480,215 450,225 C425,235 400,215 405,190 Z')+E(450,202,8,10,1)+E(510,202,8,10,1)+P('M458,240 Q480,258 502,240')
   +P('M430,290 L530,290 L545,440 L415,440 Z')+C(480,362,52)+star(480,364,38)+P('M415,440 L545,440 L546,466 L414,466 Z')+P('M466,440 L494,440 L494,466 L466,466 Z')
   +P('M420,466 L470,466 L466,612 L424,612 Z')+P('M490,466 L540,466 L536,612 L494,612 Z')+P('M424,612 L466,612 L468,666 L404,666 C404,642 416,632 424,612 Z')+P('M494,612 L536,612 L556,666 L492,666 Z')
   +P('M432,300 C395,330 385,380 410,410 L425,398 C410,375 418,345 445,325 Z')+C(418,414,16)
   +P('M528,300 C580,280 615,235 630,190 L650,200 C635,255 595,305 535,330 Z')+C(641,180,23)
   +P('M150,160 L200,120 L185,175 L235,150 L160,230 L175,180 L130,200 Z')+star(820,170,34)+star(860,520,24)+star(130,520,26)},
 {id:'futbolcu',n:'Futbolcu',say:'cz_futbolcu',anim:{type:'wave',parts:[{d:'M548,330 L635,212 L692,232 L666,282 L566,382 Z',pv:[558,355],amp:.45}],hop:1},
  svg:C(388,200,14)+C(552,200,14)+C(470,195,80)+P('M392,185 C395,115 545,110 550,185 Q520,150 470,160 Q420,150 392,185 Z')+face(470,195,28,198)
   +P('M410,290 L530,290 L585,330 L560,375 L535,360 L535,470 L405,470 L405,360 L380,375 L355,330 Z')+P('M450,290 L470,316 L490,290')
   +`<text x="470" y="440" font-size="78" font-family="Grandstander,Arial" font-weight="700" text-anchor="middle" fill="none">10</text>`
   +P('M405,470 L535,470 L545,555 L480,555 L470,515 L460,555 L395,555 Z')+P('M410,555 L455,555 L452,650 L413,650 Z')+P('M485,555 L530,555 L527,650 L488,650 Z')+P('M411,585 L454,585 M412,602 L453,602 M486,585 L529,585 M487,602 L528,602')
   +P('M405,650 L455,650 L458,680 L385,680 C385,662 395,655 405,650 Z')+P('M485,650 L530,650 L552,680 L482,680 Z')
   +P('M385,368 L365,460 L385,465 L402,374 Z')+C(375,476,16)+P('M552,340 C600,320 625,280 640,240 L660,250 C645,300 615,345 565,368 Z')+C(653,232,19)
   +C(650,628,55)+P('M650,606 L671,621 L663,646 L637,646 L629,621 Z')+P('M650,606 L650,573 M671,621 L702,610 M663,646 L682,673 M637,646 L618,673 M629,621 L598,610')
   +P('M60,700 L940,700')+P('M120,700 L135,668 L150,700 M200,700 L212,676 L224,700 M790,700 L805,665 L820,700 M880,700 L890,680 L900,700')},
 {id:'skriniar',n:'Škriniar 37',say:'cz_skriniar',anim:{type:'wave',parts:[{d:'M548,318 L612,150 L690,160 L672,232 L572,372 Z',pv:[556,340],amp:.35},{d:'M392,318 L328,150 L250,160 L268,232 L368,372 Z',pv:[384,340],amp:-.35}],hop:1},
  svg:`<defs><clipPath id="skS"><path d="M405,300 L535,300 L548,330 L548,480 L392,480 L392,330 Z"/></clipPath></defs>`
   +P('M392,180 C388,110 552,110 548,180 C548,150 530,128 470,126 C410,128 392,150 392,180 Z')+P('M400,150 C420,118 520,118 540,150')
   +C(470,200,76)+E(392,205,12,20)+E(548,205,12,20)
   +P('M404,214 C404,262 432,292 470,294 C508,292 536,262 536,214 C528,246 508,258 470,258 C432,258 412,246 404,214 Z')
   +P('M444,266 Q470,280 496,266')+P('M436,180 L458,176 M482,176 L504,180')+E(447,196,7,9,1)+E(493,196,7,9,1)+P('M470,200 L464,232 L476,234')
   +P('M450,276 L470,300 L490,276')
   +P('M405,300 L535,300 L548,330 L548,480 L392,480 L392,330 Z')
   +`<g clip-path="url(#skS)">`+[414,436,458,480,502,524].map(x=>P(`M${x},290 L${x},490`)).join('')+`</g>`
   +P('M440,300 L470,330 L500,300')
   +`<text x="470" y="445" font-size="72" font-family="Grandstander,Arial" font-weight="700" text-anchor="middle" fill="#fff" stroke="${INK}" stroke-width="6" paint-order="stroke">37</text>`
   +P('M405,300 L360,318 L330,240 L365,225 L392,285 Z')+P('M535,300 L580,318 L610,240 L575,225 L548,285 Z')
   +P('M330,240 L300,170 L335,158 L365,225 Z')+P('M610,240 L640,170 L605,158 L575,225 Z')+C(310,150,24)+C(630,150,24)
   +P('M328,228 L368,212 L376,232 L336,248 Z')+`<text x="352" y="238" font-size="18" font-family="Grandstander,Arial" font-weight="700" text-anchor="middle" fill="${INK}" stroke="none" transform="rotate(-22 352 232)">C</text>`
   +P('M392,480 L548,480 L556,560 L480,560 L470,520 L460,560 L384,560 Z')
   +P('M398,560 L455,560 L452,650 L402,650 Z')+P('M485,560 L542,560 L538,650 L488,650 Z')+P('M400,588 L454,588 M401,606 L453,606 M486,588 L540,588 M487,606 L539,606')
   +P('M402,650 L452,650 L456,682 L380,682 C380,664 390,656 402,650 Z')+P('M488,650 L538,650 L560,682 L484,682 Z')
   +P('M60,700 L940,700')+star(150,170,28)+star(820,180,24)+C(760,620,48)+P('M760,600 L778,613 L771,635 L749,635 L742,613 Z')
   +P('M120,700 L135,668 L150,700 M850,700 L862,676 L874,700')},
 {id:'unicorn',n:'Tek Boynuzlu At',say:'cz_unicorn',anim:{type:'hop'},
  svg:E(470,430,170,100)+P('M600,380 L640,320 L712,352 L652,430 Z')+C(690,292,70)+E(748,322,42,31)+C(760,318,4,1)+E(700,282,8,10,1)
   +P('M680,226 L702,128 L722,228 Z')+P('M686,200 L716,190 M690,175 L712,166 M695,150 L708,146')+P('M652,236 L652,194 L680,224 Z')
   +P('M640,232 C596,250 580,320 606,368 C572,346 556,296 572,262 C584,236 610,222 640,232 Z')+P('M628,262 C606,282 602,318 614,342')
   +P('M302,404 C236,372 214,462 246,524 C262,484 280,464 306,458 Z')+P('M298,430 C270,430 258,470 264,496')
   +P('M360,500 L395,500 L392,642 L360,642 Z')+P('M420,512 L455,512 L452,646 L420,646 Z')+P('M528,512 L563,512 L560,646 L528,646 Z')+P('M588,500 L623,500 L620,642 L588,642 Z')
   +P('M360,618 L392,618 M420,622 L452,622 M528,622 L560,622 M588,618 L620,618')+star(180,170,30)+star(840,140,26)+heart(860,520,30)+star(150,600,22)+C(300,150,24)+P('M60,680 L940,680')},
 {id:'ejderha',n:'Minik Ejderha',say:'cz_ejderha',anim:{type:'wave',parts:[{d:'M578,368 C650,298 742,298 762,360 C722,360 722,400 742,422 C692,412 652,422 598,442 Z',pv:[590,400],amp:.35},{d:'M362,368 C290,298 198,298 178,360 C218,360 218,400 198,422 C248,412 288,422 342,442 Z',pv:[350,400],amp:-.35}]},
  svg:P('M580,370 C650,300 740,300 760,360 C720,360 720,400 740,420 C690,410 650,420 600,440 Z')+P('M600,420 L700,340 M620,430 L725,385')+P('M360,370 C290,300 200,300 180,360 C220,360 220,400 200,420 C250,410 290,420 340,440 Z')+P('M340,420 L240,340 M320,430 L215,385')
   +P('M590,500 C680,520 720,470 740,420 L780,440 L745,470 C730,540 660,560 580,540 Z')+C(470,440,130)+E(470,475,80,90)+P('M400,440 Q470,455 540,440 M396,480 Q470,495 544,480 M405,520 Q470,535 535,520')
   +P('M410,180 L395,128 L436,168 Z')+P('M530,180 L545,128 L504,168 Z')+C(470,250,90)+E(470,290,50,34)+C(455,285,5,1)+C(485,285,5,1)+E(438,232,9,12,1)+E(502,232,9,12,1)+P('M448,312 Q470,326 492,312')
   +E(400,572,46,25)+E(540,572,46,25)+P('M370,420 C350,440 350,470 372,480 M570,420 C590,440 590,470 568,480')+star(150,160,26)+star(820,170,30)+C(860,560,24)+C(120,560,18)},
 {id:'roket',n:'Roket',say:'cz_roket',anim:{type:'fly'},
  svg:C(180,200,60)+E(180,200,105,26)+P('M800,110 C760,130 750,190 790,220 C740,220 720,150 760,112 Z')+star(880,300,22)+star(120,450,20)+star(850,580,26)+star(300,110,14)+star(700,80,16)
   +P('M470,120 C560,200 570,360 550,520 L390,520 C370,360 380,200 470,120 Z')+C(470,300,50)+C(470,300,34)+P('M385,410 Q470,430 555,410')
   +P('M390,440 L320,560 L395,520 Z')+P('M550,440 L620,560 L545,520 Z')+P('M410,520 L530,520 L510,560 L430,560 Z')
   +P('M432,560 C430,620 470,680 470,710 C470,680 510,620 508,560 Z')+P('M452,560 C452,600 470,640 470,660 C470,640 488,600 488,560 Z')+C(470,200,10)},
 {id:'kelebek',n:'Kelebek',say:'cz_kelebek',anim:{type:'bfly',parts:[{d:'M480,320 L180,170 L170,420 L240,620 L480,470 Z',pv:[480,380],sx:1},{d:'M520,320 L820,170 L830,420 L760,620 L520,470 Z',pv:[520,380],sx:1}]},
  svg:P('M478,330 C380,180 200,180 190,300 C185,380 300,400 478,382 Z')+P('M478,400 C340,410 240,470 270,560 C300,620 420,580 478,452 Z')+C(300,290,38)+C(300,290,18)+C(360,500,28)+C(230,330,14)
   +P('M522,330 C620,180 800,180 810,300 C815,380 700,400 522,382 Z')+P('M522,400 C660,410 760,470 730,560 C700,620 580,580 522,452 Z')+C(700,290,38)+C(700,290,18)+C(640,500,28)+C(770,330,14)
   +E(500,380,22,150)+C(500,212,34)+E(488,208,6,8,1)+E(512,208,6,8,1)+P('M490,180 C470,120 440,110 428,128')+C(426,128,9)+P('M510,180 C530,120 560,110 572,128')+C(574,128,9)
   +P('M80,700 C120,640 160,640 200,700 M800,700 C840,630 880,630 920,700')+C(140,660,12)+C(860,650,12)},
 {id:'kedi',n:'Kedi',say:'cz_kedi',anim:{type:'wave',parts:[{d:'M540,380 L630,222 L698,238 L672,302 L560,432 Z',pv:[550,405],amp:.45}]},
  svg:P('M390,350 C350,450 350,600 390,680 L550,680 C590,600 590,450 550,350 Z')+E(470,545,60,90)+P('M550,640 C650,650 700,560 660,500 L640,515 C665,560 640,620 550,610 Z')
   +P('M382,192 L370,92 L442,150 Z')+P('M558,192 L570,92 L498,150 Z')+P('M388,170 L382,118 L420,150 M552,170 L558,118 L520,150')+C(470,250,110)
   +E(430,240,12,16,1)+E(510,240,12,16,1)+P('M460,272 L480,272 L470,284 Z',1)+P('M470,284 Q452,304 432,294 M470,284 Q488,304 508,294')+P('M400,278 L340,268 M400,292 L342,300 M540,278 L600,268 M540,292 L598,300')
   +P('M395,400 C380,470 385,530 400,580 L425,575 C410,530 408,470 420,410 Z')+C(412,592,20)+P('M545,390 C600,360 630,310 640,260 L662,268 C655,325 620,380 555,420 Z')+C(656,250,25)+P('M646,236 L646,250 M658,232 L658,247 M670,238 L668,251')
   +heart(170,170,32)+star(830,160,28)+C(160,560,20)+C(840,560,16)+P('M80,680 L920,680')},
 {id:'bos',n:'Boş Sayfa',svg:''}
];
const svgDoc=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`;
const svgURL=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgDoc(s));
/* ---------- araçlar ---------- */
const TOOLS=[['kalem','Kurşun kalem'],['keceli','Keçeli kalem'],['pastel','Pastel boya'],['sulu','Sulu boya'],['sprey','Sprey'],['neon','Neon'],['yaldiz','Yaldızlı'],['gokkusagi','Gökkuşağı'],['damga','Damga'],['kova','Boya kovası'],['silgi','Silgi']];
const PAL=['#1d1d1f','#6b6b6b','#ffffff','#8a5a3c','#d9a066','#f6d7b0','#e8435a','#ff7a8a','#ffb3c1','#ff8c1a','#ffc93c','#fff176','#3fae49','#8bd45a','#1f7a5c','#2f80ed','#56ccf2','#1b3a8c','#8e44ad','#c39bd3','#e056fd','#f1c40f','#c0c0c0','#b8860b'];
const STAMPS=['yildiz','kalp','cicek','gulen','parilti'];
const S={tool:'kalem',color:'#e8435a',size:14,fillMode:'duz',stamp:'yildiz',tpl:null,anim:[],undo:[],redo:[],drawing:false,last:null,pts:null,cur:null,eraseUsed:false};
let root,cv={},ctx={},wall=null,raf=0,onClose=null,tmp=null,tctx=null;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w||W;c.height=h||H;return c};
const rnd=(a,b)=>a+Math.random()*(b-a);
function css(){if(document.getElementById('czCss'))return;const st=document.createElement('style');st.id='czCss';st.textContent=`
.cz{position:fixed;inset:0;z-index:9000;background:#FFF6EA;display:flex;flex-direction:column;font-family:Andika,sans-serif;color:#3B2430;user-select:none;-webkit-user-select:none;touch-action:none}
.cz-top{height:62px;display:flex;align-items:center;gap:8px;padding:0 14px;flex:0 0 auto}
.cz-top h2{font:700 24px Grandstander,sans-serif;margin:0 auto 0 6px}
.cz-b{border:2px solid #F0D6B8;background:#fff;border-radius:14px;padding:8px 14px;font:700 16px Grandstander,sans-serif;color:#3B2430;box-shadow:0 3px 0 #F0D6B8;min-height:44px}
.cz-b:active{transform:translateY(2px);box-shadow:0 1px 0 #F0D6B8}.cz-b[disabled]{opacity:.4}
.cz-b.play{background:#3fae49;border-color:#2b8435;box-shadow:0 3px 0 #2b8435;color:#fff;font-size:18px;padding:8px 20px}
.cz-main{flex:1;display:flex;gap:10px;padding:0 10px 10px;min-height:0}
.cz-tools{width:118px;display:flex;flex-direction:column;gap:6px;overflow-y:auto}
.cz-tl{border:2px solid #F0D6B8;background:#fff;border-radius:12px;padding:4px 4px 2px;display:flex;flex-direction:column;align-items:center;font-size:12px;font-weight:700;color:#3B2430}
.cz-tl canvas{width:96px;height:30px;display:block}.cz-tl.on{border-color:#3B2430;background:#FFF0D6;box-shadow:inset 0 0 0 2px #3B2430}
.cz-stage{flex:1;display:flex;align-items:center;justify-content:center;min-width:0;position:relative}
.cz-art{position:relative;background:#fff;border-radius:16px;box-shadow:0 4px 0 #F0D6B8,0 0 0 2px #F0D6B8;overflow:hidden}
.cz-art canvas{position:absolute;inset:0;width:100%;height:100%}
.cz-art .ln{pointer-events:none}
.cz-side{width:150px;display:flex;flex-direction:column;gap:8px;overflow-y:auto}
.cz-pal{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.cz-pal button{aspect-ratio:1;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #E5CDB0}
.cz-pal button.on{box-shadow:0 0 0 3px #3B2430;transform:scale(1.08)}
.cz-pal .shine{background:linear-gradient(135deg,#fff8c2,#d4a017 45%,#fff3a0 60%,#b8860b)!important}
.cz-pal .silver{background:linear-gradient(135deg,#fff,#9aa0a6 45%,#f4f4f4 60%,#7d8287)!important}
.cz-box{background:#fff;border:2px solid #F0D6B8;border-radius:14px;padding:8px}
.cz-box p{margin:0 0 6px;font-size:13px;font-weight:700}
.cz-size{width:100%}
.cz-seg{display:flex;flex-wrap:wrap;gap:4px}.cz-seg button{flex:1 1 40%;border:2px solid #F0D6B8;background:#fff;border-radius:10px;font-size:12px;font-weight:700;padding:6px 2px;color:#3B2430}
.cz-seg button.on{border-color:#3B2430;background:#FFF0D6}
.cz-dot{margin:4px auto 0;border-radius:50%;background:#3B2430}
.cz-modal{position:absolute;inset:0;background:rgba(59,36,48,.45);display:flex;align-items:center;justify-content:center;z-index:5}
.cz-sheet{background:#FFF6EA;border-radius:22px;padding:18px;width:min(92vw,900px);max-height:86vh;overflow:auto}
.cz-sheet h3{font:700 22px Grandstander,sans-serif;margin:0 0 12px;display:flex;justify-content:space-between;align-items:center}
.cz-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.cz-grid button{background:#fff;border:2px solid #F0D6B8;border-radius:16px;padding:8px;font:700 16px Grandstander,sans-serif;color:#3B2430;position:relative}
.cz-grid img{width:100%;aspect-ratio:4/3;display:block;border-radius:10px;background:#fff;object-fit:contain}
.cz-grid .del{position:absolute;top:6px;right:6px;width:34px;height:34px;border-radius:50%;border:2px solid #F0D6B8;background:#fff;font-size:18px;line-height:1;padding:0}
.cz-play{position:absolute;inset:0;z-index:4}
.cz-bub{position:absolute;left:50%;top:6%;transform:translateX(-50%);background:#fff;border:3px solid #3B2430;border-radius:22px;padding:10px 18px;font:700 22px Grandstander,sans-serif;z-index:6;white-space:nowrap;animation:czpop .35s}
@keyframes czpop{from{transform:translateX(-50%) scale(.3);opacity:0}}
.cz-toast{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);background:#3B2430;color:#fff;border-radius:14px;padding:10px 18px;font-weight:700;z-index:7}
`;document.head.appendChild(st)}
/* ---------- ses ---------- */
let aud=null;function play(k){try{if(aud)aud.pause();aud=new Audio('sounds/'+k+'.mp3?v=4');aud.play().catch(()=>{})}catch(e){}}
/* ---------- arayüz ---------- */
function open(cb){onClose=cb||null;css();if(root)root.remove();root=document.createElement('div');root.className='cz';
  root.innerHTML=`<div class="cz-top"><button class="cz-b" data-c="close">‹ Çık</button><h2>Çizim Stüdyosu</h2>
   <button class="cz-b" data-c="undo" id="czU">↶ Geri</button><button class="cz-b" data-c="redo" id="czR">↷ İleri</button>
   <button class="cz-b" data-c="tpl">Şablonlar</button><button class="cz-b" data-c="gal">Resimlerim</button><button class="cz-b" data-c="save">Kaydet</button>
   <button class="cz-b" data-c="clear">Temizle</button><button class="cz-b play" data-c="play">▶ Oynat</button></div>
   <div class="cz-main"><div class="cz-tools" id="czTools"></div><div class="cz-stage" id="czStage"><div class="cz-art" id="czArt"></div></div>
   <div class="cz-side"><div class="cz-box"><p>Renkler</p><div class="cz-pal" id="czPal"></div><input type="color" id="czCol" value="#e8435a" style="width:100%;height:36px;margin-top:6px;border:0;background:none"></div>
   <div class="cz-box"><p>Kalınlık</p><input type="range" class="cz-size" id="czSize" min="3" max="60" value="14"><div class="cz-dot" id="czDot"></div></div>
   <div class="cz-box" id="czOpt"></div></div></div>`;
  document.body.appendChild(root);
  const art=root.querySelector('#czArt');['bg','paint','tmp','anim','ln'].forEach(k=>{const c=mk();c.className=k;art.appendChild(c);cv[k]=c;ctx[k]=c.getContext('2d')});
  cv.er=mk();ctx.er=cv.er.getContext('2d');cv.af=mk();ctx.af=cv.af.getContext('2d');
  ctx.bg.fillStyle='#fff';ctx.bg.fillRect(0,0,W,H);
  buildTools();buildPal();buildOpt();fit();window.addEventListener('resize',fit);
  const sz=root.querySelector('#czSize');sz.oninput=()=>{S.size=+sz.value;dot()};dot();
  root.querySelector('#czCol').oninput=e=>{S.color=e.target.value;markPal()};
  root.addEventListener('click',onClick);
  const inp=cv.ln;inp.style.pointerEvents='auto';inp.addEventListener('pointerdown',down);inp.addEventListener('pointermove',move);inp.addEventListener('pointerup',up);inp.addEventListener('pointercancel',up);inp.addEventListener('pointerleave',up);
  restore();loop();}
function fit(){if(!root)return;const st=root.querySelector('#czStage');const r=st.getBoundingClientRect();let w=r.width,h=w*H/W;if(h>r.height){h=r.height;w=h*W/H}const a=root.querySelector('#czArt');a.style.width=w+'px';a.style.height=h+'px'}
function dot(){const d=root.querySelector('#czDot');const s=Math.max(4,Math.min(60,S.size));d.style.width=d.style.height=s+'px';d.style.background=S.color}
function buildTools(){const box=root.querySelector('#czTools');box.innerHTML=TOOLS.map(([k,n])=>`<button class="cz-tl${S.tool===k?' on':''}" data-t="${k}"><canvas width="192" height="60"></canvas>${n}</button>`).join('');
  box.querySelectorAll('.cz-tl').forEach(b=>preview(b.dataset.t,b.querySelector('canvas')))}
function preview(t,c){const g=c.getContext('2d');g.clearRect(0,0,192,60);const col='#e8435a';const pts=[];for(let i=0;i<=40;i++){const x=16+i*4,y=30+Math.sin(i/6)*14;pts.push([x,y])}
  if(t==='kova'){g.fillStyle='#2f80ed';g.beginPath();g.moveTo(70,18);g.lineTo(122,18);g.lineTo(114,52);g.lineTo(78,52);g.closePath();g.fill();g.fillStyle='#56ccf2';g.beginPath();g.ellipse(96,18,26,7,0,0,7);g.fill();g.fillStyle='#2f80ed';g.beginPath();g.arc(134,40,8,0,7);g.fill();return}
  if(t==='damga'){stampAt(g,60,30,20,'#ffc93c','yildiz');stampAt(g,100,30,18,'#e8435a','kalp');stampAt(g,140,30,18,'#8e44ad','cicek');return}
  if(t==='silgi'){g.fillStyle='#ffb3c1';g.save();g.translate(96,30);g.rotate(-.35);g.fillRect(-34,-14,68,28);g.fillStyle='#56ccf2';g.fillRect(12,-14,22,28);g.restore();return}
  if(t==='gokkusagi'){for(let i=1;i<pts.length;i++){g.strokeStyle=`hsl(${i*9},90%,55%)`;g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(...pts[i-1]);g.lineTo(...pts[i]);g.stroke()}return}
  const o={x:g,col,size:10};for(let i=1;i<pts.length;i++)seg(t,o,pts[i-1],pts[i],true);if(t==='yaldiz')for(let i=0;i<14;i++)spark(g,rnd(16,176),rnd(14,46),rnd(2,5),'#fff',1)}
function buildPal(){const p=root.querySelector('#czPal');p.innerHTML=PAL.map(c=>`<button data-col="${c}" style="background:${c}"></button>`).join('')+`<button data-col="#d4a017" class="shine" title="Altın"></button><button data-col="#aeb4ba" class="silver" title="Gümüş"></button>`;markPal()}
function markPal(){root.querySelectorAll('[data-col]').forEach(b=>b.classList.toggle('on',b.dataset.col.toLowerCase()===S.color.toLowerCase()));if(root.querySelector('#czDot'))dot()}
function buildOpt(){const o=root.querySelector('#czOpt');
  if(S.tool==='kova')o.innerHTML=`<p>Kova boyası</p><div class="cz-seg">${[['duz','Düz'],['yaldiz','Yaldızlı'],['gokkusagi','Gökkuşağı'],['parilti','Parıltılı']].map(([k,n])=>`<button data-fm="${k}" class="${S.fillMode===k?'on':''}">${n}</button>`).join('')}</div>`;
  else if(S.tool==='damga')o.innerHTML=`<p>Damga</p><div class="cz-seg">${[['yildiz','Yıldız'],['kalp','Kalp'],['cicek','Çiçek'],['gulen','Gülen yüz'],['parilti','Parıltı']].map(([k,n])=>`<button data-st="${k}" class="${S.stamp===k?'on':''}">${n}</button>`).join('')}</div>`;
  else if(S.tool==='gokkusagi')o.innerHTML='<p>Gökkuşağı kalemi</p><span style="font-size:12px">Renkleri kendi kendine değişir. Oynat\'ta da hareket eder.</span>';
  else if(S.tool==='yaldiz')o.innerHTML='<p>Yaldızlı kalem</p><span style="font-size:12px">Çizdiğin yer pırıl pırıl parlar.</span>';
  else o.innerHTML=''}
function onClick(e){const dg=e.target.closest('[data-gd]');if(dg){delGal(+dg.dataset.gd);return}const b=e.target.closest('button');if(!b)return;
  if(b.dataset.t){S.tool=b.dataset.t;root.querySelectorAll('.cz-tl').forEach(x=>x.classList.toggle('on',x===b));buildOpt();return}
  if(b.dataset.col){S.color=b.dataset.col;root.querySelector('#czCol').value=/^#[0-9a-f]{6}$/i.test(S.color)?S.color:'#000000';markPal();if(S.tool==='silgi'||S.tool==='kova'&&0){}return}
  if(b.dataset.fm){S.fillMode=b.dataset.fm;buildOpt();return}
  if(b.dataset.st){S.stamp=b.dataset.st;buildOpt();return}
  if(b.dataset.tp){pickTpl(b.dataset.tp);closeModal();return}
  if(b.dataset.gl){loadGal(+b.dataset.gl);closeModal();return}
  const c=b.dataset.c;if(!c)return;
  if(c==='close'){close();return}
  if(c==='undo')undo();else if(c==='redo')redo();else if(c==='tpl')tplModal();else if(c==='gal')galModal();else if(c==='save')saveGal();
  else if(c==='clear'){pushUndo(true);ctx.paint.clearRect(0,0,W,H);S.anim=[];ctx.er.clearRect(0,0,W,H)}
  else if(c==='play')playAnim();else if(c==='mclose')closeModal();else if(c==='stop')stopPlay()}
/* ---------- çizim ---------- */
function pos(e){const r=cv.ln.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
function down(e){if(e.button>0)return;e.preventDefault();try{cv.ln.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);
  if(S.tool==='kova'){pushUndo();fill(p);return}
  if(S.tool==='damga'){pushUndo();stampAt(ctx.paint,p[0],p[1],S.size*2+10,S.color,S.stamp);return}
  pushUndo(S.tool==='silgi');S.drawing=true;S.last=p;S.pts=[p];
  if(S.tool==='gokkusagi'){S.cur={k:'rb',w:S.size,p:[p]};S.anim.push(S.cur)}
  else if(S.tool==='yaldiz'){S.cur={k:'gl',p:[]};S.anim.push(S.cur)}
  else S.cur=null;
  if(S.tool==='keceli'||S.tool==='sulu'){ctx.tmp.clearRect(0,0,W,H);cv.tmp.style.opacity=S.tool==='sulu'?.45:.9}
  seg(S.tool,{x:ctx.paint,col:S.color,size:S.size},p,[p[0]+.1,p[1]+.1])}
function move(e){if(!S.drawing)return;e.preventDefault();const list=e.getCoalescedEvents?e.getCoalescedEvents():[e];list.forEach(ev=>{const p=pos(ev);const l=S.last;if(Math.hypot(p[0]-l[0],p[1]-l[1])<1.5)return;
  seg(S.tool,{x:ctx.paint,col:S.color,size:S.size},l,p);S.last=p;S.pts.push(p);if(S.cur&&S.cur.k==='rb')S.cur.p.push(p)})}
function up(){if(!S.drawing)return;S.drawing=false;
  if(S.tool==='keceli'||S.tool==='sulu'){ctx.paint.save();ctx.paint.globalAlpha=S.tool==='sulu'?.45:.9;if(S.tool==='sulu')ctx.paint.globalCompositeOperation='multiply';ctx.paint.drawImage(cv.tmp,0,0);ctx.paint.restore();ctx.tmp.clearRect(0,0,W,H)}
  S.cur=null;autosave()}
function line(g,a,b,w,col){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
function seg(t,o,a,b,prev){const g=o.x,s=o.size,col=o.col;const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if(t==='kalem'){g.save();g.globalAlpha=.92;line(g,a,b,Math.max(2,s*.45),col);g.restore()}
  else if(t==='keceli'){line(prev?g:ctx.tmp,a,b,s*1.3,col)}
  else if(t==='sulu'){const tg=prev?g:ctx.tmp;if(prev){tg.save();tg.globalAlpha=.4}line(tg,a,b,s*2,col);if(prev)tg.restore()}
  else if(t==='pastel'){g.save();g.fillStyle=col;const n=Math.max(1,d/2);for(let i=0;i<n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;for(let j=0;j<Math.max(4,s/2);j++){g.globalAlpha=rnd(.25,.7);const r=rnd(0,s*.55),an=rnd(0,6.283);g.fillRect(x+Math.cos(an)*r,y+Math.sin(an)*r,rnd(1,2.6),rnd(1,2.6))}}g.restore()}
  else if(t==='sprey'){g.save();g.fillStyle=col;const n=Math.max(1,d/3);for(let i=0;i<n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;for(let j=0;j<s*1.2;j++){const r=Math.sqrt(Math.random())*s*1.4,an=rnd(0,6.283);g.globalAlpha=rnd(.3,.9);g.fillRect(x+Math.cos(an)*r,y+Math.sin(an)*r,1.6,1.6)}}g.restore()}
  else if(t==='neon'){g.save();g.shadowColor=col;g.shadowBlur=s*1.6;line(g,a,b,s*.9,col);g.shadowBlur=0;line(g,a,b,Math.max(2,s*.3),'rgba(255,255,255,.9)');g.restore()}
  else if(t==='yaldiz'){g.save();g.globalAlpha=.55;line(g,a,b,s*1.1,col);g.restore();if(!prev&&S.cur){const n=Math.max(1,Math.round(d/5));for(let i=0;i<n;i++){const x=a[0]+(b[0]-a[0])*i/n+rnd(-s*.6,s*.6),y=a[1]+(b[1]-a[1])*i/n+rnd(-s*.6,s*.6);S.cur.p.push([x,y,rnd(1.5,Math.max(2.5,s*.32)),rnd(0,6.28),pickSpark(col)])}}}
  else if(t==='gokkusagi'){if(prev)return}
  else if(t==='silgi'){g.save();g.globalCompositeOperation='destination-out';line(g,a,b,s*1.6,'#000');g.restore();line(ctx.er,a,b,s*1.6,'#000');S.eraseUsed=true}}
function pickSpark(col){const r=Math.random();return r<.45?'#ffffff':r<.7?'#fff3a0':col}
function spark(g,x,y,r,col,al){g.save();g.globalAlpha=al;g.fillStyle=col;g.beginPath();g.moveTo(x,y-r*2);g.quadraticCurveTo(x,y,x+r*2,y);g.quadraticCurveTo(x,y,x,y+r*2);g.quadraticCurveTo(x,y,x-r*2,y);g.quadraticCurveTo(x,y,x,y-r*2);g.fill();g.restore()}
function stampAt(g,x,y,r,col,k){g.save();g.fillStyle=col;g.strokeStyle=INK;g.lineWidth=Math.max(2,r*.08);g.lineJoin='round';g.beginPath();
  if(k==='yildiz'){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;g.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a))}g.closePath();g.fill();g.stroke()}
  else if(k==='kalp'){const s=r;g.moveTo(x,y+s*.55);g.bezierCurveTo(x-s*1.2,y-s*.2,x-s*.5,y-s*1.05,x,y-s*.4);g.bezierCurveTo(x+s*.5,y-s*1.05,x+s*1.2,y-s*.2,x,y+s*.55);g.fill();g.stroke()}
  else if(k==='cicek'){for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.ellipse(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.42,r*.3,a,0,7);g.fill();g.stroke()}g.fillStyle='#ffc93c';g.beginPath();g.arc(x,y,r*.32,0,7);g.fill();g.stroke()}
  else if(k==='gulen'){g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle=INK;g.beginPath();g.arc(x-r*.35,y-r*.2,r*.12,0,7);g.arc(x+r*.35,y-r*.2,r*.12,0,7);g.fill();g.beginPath();g.arc(x,y+r*.05,r*.5,.2*Math.PI,.8*Math.PI);g.stroke()}
  else if(k==='parilti'){g.restore();spark(g,x,y,r*.5,col,1);spark(g,x+r*.8,y-r*.7,r*.2,col,1);spark(g,x-r*.8,y+r*.6,r*.18,col,1);return}
  g.restore()}
/* ---------- boya kovası ---------- */
function fill(p){const x0=Math.round(p[0]),y0=Math.round(p[1]);if(x0<0||y0<0||x0>=W||y0>=H)return;
  let walls;if(wall)walls=wall;else{const d=ctx.paint.getImageData(0,0,W,H).data;const i0=(y0*W+x0)*4;walls=new Uint8Array(W*H);for(let i=0;i<W*H;i++){const j=i*4;const diff=Math.abs(d[j]-d[i0])+Math.abs(d[j+1]-d[i0+1])+Math.abs(d[j+2]-d[i0+2])+Math.abs(d[j+3]-d[i0+3]);if(diff>90)walls[i]=1}}
  if(walls[y0*W+x0])return;const m=new Uint8Array(W*H);const st=[x0,y0];let area=0;
  while(st.length){let y=st.pop(),x=st.pop();let i=y*W+x;while(x>0&&!walls[i-1]&&!m[i-1]){x--;i--}let up=false,dn=false;
    while(x<W&&!walls[i]&&!m[i]){m[i]=1;area++;if(y>0){const u=i-W;if(!walls[u]&&!m[u]){if(!up){st.push(x,y-1);up=true}}else up=false}if(y<H-1){const v=i+W;if(!walls[v]&&!m[v]){if(!dn){st.push(x,y+1);dn=true}}else dn=false}x++;i++}}
  for(let k=0;k<3;k++){const add=[];for(let i=W;i<W*H-W;i++){if(m[i])continue;if(m[i-1]||m[i+1]||m[i-W]||m[i+W])add.push(i)}add.forEach(i=>m[i]=1)}
  const mode=S.fillMode;
  if(mode==='gokkusagi'){const mc=mk();const mg=mc.getContext('2d');const id=mg.createImageData(W,H);for(let i=0;i<W*H;i++)if(m[i])id.data[i*4+3]=255;mg.putImageData(id,0,0);S.anim.push({k:'rf',mask:mc,ph:Math.random()*360});autosave();return}
  const rgb=hex(S.color);const id=ctx.paint.getImageData(0,0,W,H);const d=id.data;for(let i=0;i<W*H;i++)if(m[i]){const j=i*4;d[j]=rgb[0];d[j+1]=rgb[1];d[j+2]=rgb[2];d[j+3]=255}ctx.paint.putImageData(id,0,0);
  if(mode==='yaldiz'||mode==='parilti'){const it={k:'gl',p:[],big:mode==='parilti'};const want=Math.min(mode==='parilti'?120:400,Math.round(area/(mode==='parilti'?1500:420)));let tries=0;
    while(it.p.length<want&&tries<want*40){tries++;const x=Math.floor(Math.random()*W),y=Math.floor(Math.random()*H);if(m[y*W+x])it.p.push([x,y,mode==='parilti'?rnd(3,7):rnd(1.5,3.2),rnd(0,6.28),pickSpark(S.color)])}S.anim.push(it)}
  autosave()}
function hex(c){if(!/^#[0-9a-f]{6}$/i.test(c))return[0,0,0];return[1,3,5].map(i=>parseInt(c.substr(i,2),16))}
/* ---------- hareketli boyalar ---------- */
function drawAnim(g,t){g.clearRect(0,0,W,H);
  S.anim.forEach(it=>{
    if(it.k==='gl'){it.p.forEach(q=>{const a=Math.pow(Math.sin(t*2.6+q[3]),2);spark(g,q[0],q[1],q[2]*(it.big?1.2:1)*(.55+.6*a),q[4],.25+.75*a)})}
    else if(it.k==='rb'){const p=it.p;g.lineCap='round';g.lineJoin='round';g.lineWidth=it.w*1.2;if(p.length===1){g.fillStyle=`hsl(${t*120%360},90%,55%)`;g.beginPath();g.arc(p[0][0],p[0][1],it.w*.6,0,7);g.fill()}
      for(let i=1;i<p.length;i++){g.strokeStyle=`hsl(${(i*6+t*140)%360},90%,55%)`;g.beginPath();g.moveTo(p[i-1][0],p[i-1][1]);g.lineTo(p[i][0],p[i][1]);g.stroke()}}
    else if(it.k==='rf'){const f=ctx.af;f.save();f.clearRect(0,0,W,H);const sh=(t*160+it.ph)%360;const gr=f.createLinearGradient(0,0,W,H);for(let i=0;i<=6;i++)gr.addColorStop(i/6,`hsl(${(sh+i*60)%360},90%,62%)`);f.fillStyle=gr;f.fillRect(0,0,W,H);f.globalCompositeOperation='destination-in';f.drawImage(it.mask,0,0);f.restore();g.drawImage(cv.af,0,0)}});
  if(S.eraseUsed){g.save();g.globalCompositeOperation='destination-out';g.drawImage(cv.er,0,0);g.restore()}}
function loop(){cancelAnimationFrame(raf);const f=ts=>{if(!root)return;const t=ts/1000;drawAnim(ctx.anim,t);if(PL.on)playFrame(t);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
/* ---------- geri / ileri ---------- */
function snap(withEr){const p=mk();p.getContext('2d').drawImage(cv.paint,0,0);let e=null;if(withEr||S.eraseUsed){e=mk();e.getContext('2d').drawImage(cv.er,0,0)}return{p,e,eu:S.eraseUsed,a:S.anim.slice()}}
function apply(s){ctx.paint.clearRect(0,0,W,H);ctx.paint.drawImage(s.p,0,0);ctx.er.clearRect(0,0,W,H);if(s.e)ctx.er.drawImage(s.e,0,0);S.eraseUsed=s.eu;S.anim=s.a.slice()}
function pushUndo(er){S.undo.push(snap(er));if(S.undo.length>12)S.undo.shift();S.redo=[];btns()}
function undo(){if(!S.undo.length)return;S.redo.push(snap(true));apply(S.undo.pop());btns();autosave()}
function redo(){if(!S.redo.length)return;S.undo.push(snap(true));apply(S.redo.pop());btns();autosave()}
function btns(){const u=root.querySelector('#czU'),r=root.querySelector('#czR');if(u)u.disabled=!S.undo.length;if(r)r.disabled=!S.redo.length}
/* ---------- şablon ---------- */
function tplModal(){modal(`<h3>Şablon seç <button class="cz-b" data-c="mclose">Kapat</button></h3><div class="cz-grid">${T.map(t=>`<button data-tp="${t.id}"><img src="${svgURL(t.svg)}" alt="">${t.n}</button>`).join('')}</div>`)}
function pickTpl(id,keep){const t=T.find(x=>x.id===id)||T[T.length-1];if(!keep){pushUndo(true);ctx.paint.clearRect(0,0,W,H);S.anim=[];ctx.er.clearRect(0,0,W,H);S.eraseUsed=false}S.tpl=t.id;
  ctx.ln.clearRect(0,0,W,H);wall=null;if(!t.svg){autosave();return Promise.resolve()}
  return new Promise(res=>{const im=new Image();im.onload=()=>{ctx.ln.clearRect(0,0,W,H);ctx.ln.drawImage(im,0,0,W,H);const d=ctx.ln.getImageData(0,0,W,H).data;wall=new Uint8Array(W*H);for(let i=0;i<W*H;i++)if(d[i*4+3]>70)wall[i]=1;autosave();res()};im.onerror=res;im.src=svgURL(t.svg)})}
function modal(h){closeModal();const m=document.createElement('div');m.className='cz-modal';m.innerHTML=`<div class="cz-sheet">${h}</div>`;m.addEventListener('click',e=>{if(e.target===m)closeModal()});root.appendChild(m)}
function closeModal(){const m=root&&root.querySelector('.cz-modal');if(m)m.remove()}
function toast(t){const o=document.createElement('div');o.className='cz-toast';o.textContent=t;root.appendChild(o);setTimeout(()=>o.remove(),1800)}
/* ---------- birleşik resim ---------- */
function composite(t){const c=mk();const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);g.drawImage(cv.paint,0,0);drawAnim(ctx.af===g?g:ctx.anim,t||0);g.drawImage(cv.anim,0,0);g.drawImage(cv.ln,0,0);return c}
/* ---------- galeri ---------- */
function gal(){return LS.get('mila-cizim-galeri',[])}
function saveGal(){const c=composite(performance.now()/1000);const th=mk(300,225);th.getContext('2d').drawImage(c,0,0,300,225);const L=gal();L.unshift({img:c.toDataURL('image/jpeg',.82),th:th.toDataURL('image/jpeg',.7),d:Date.now()});while(L.length>12)L.pop();
  let ok=LS.set('mila-cizim-galeri',L);while(!ok&&L.length>1){L.pop();ok=LS.set('mila-cizim-galeri',L)}toast(ok?'Resmin kaydedildi!':'Kaydedilemedi, yer doldu');if(ok)play('cz_kaydet')}
function galModal(){const L=gal();modal(`<h3>Resimlerim <button class="cz-b" data-c="mclose">Kapat</button></h3>${L.length?`<div class="cz-grid">${L.map((g,i)=>`<button data-gl="${i}"><img src="${g.th}" alt="">${new Date(g.d).toLocaleDateString('tr-TR')}<span class="del" data-gd="${i}" role="button">×</span></button>`).join('')}</div>`:'<p>Henüz kayıtlı resmin yok. Bir resim boya ve Kaydet\'e bas.</p>'}`)}
function loadGal(i){const g=gal()[i];if(!g)return;pushUndo(true);const im=new Image();im.onload=()=>{S.tpl='bos';ctx.ln.clearRect(0,0,W,H);wall=null;S.anim=[];ctx.er.clearRect(0,0,W,H);S.eraseUsed=false;ctx.paint.clearRect(0,0,W,H);ctx.paint.drawImage(im,0,0,W,H);autosave()};im.src=g.img}
function delGal(i){const L=gal();L.splice(i,1);LS.set('mila-cizim-galeri',L);galModal()}
/* ---------- otomatik kayıt ---------- */
let asT=0;function autosave(){clearTimeout(asT);asT=setTimeout(()=>{try{const a=S.anim.map(it=>it.k==='rf'?{k:'rf',ph:it.ph,m:it.mask.toDataURL('image/png')}:it);
  LS.set('mila-cizim-son',{tpl:S.tpl,p:cv.paint.toDataURL('image/png'),e:S.eraseUsed?cv.er.toDataURL('image/png'):null,a})}catch(e){}},600)}
function restore(){const s=LS.get('mila-cizim-son',null);btns();if(!s){pickTpl('prenses',true);return}
  pickTpl(s.tpl||'bos',true).then(()=>{const ld=(src,g)=>new Promise(r=>{if(!src)return r();const im=new Image();im.onload=()=>{g.drawImage(im,0,0);r()};im.onerror=r;im.src=src});
    ld(s.p,ctx.paint).then(()=>ld(s.e,ctx.er)).then(()=>{S.eraseUsed=!!s.e;S.anim=[];(s.a||[]).forEach(it=>{if(it.k==='rf'){const mc=mk();const im=new Image();im.onload=()=>mc.getContext('2d').drawImage(im,0,0);im.src=it.m;S.anim.push({k:'rf',ph:it.ph,mask:mc})}else S.anim.push(it)})})})}
/* ---------- oynat ---------- */
const PL={on:false};
function playAnim(){if(PL.on)return;const t=T.find(x=>x.id===S.tpl);const comp=composite(performance.now()/1000);const an=(t&&t.anim)||{type:'hop'};
  const parts=(an.parts||[]).map(pt=>{const path=new Path2D(pt.d);const c=mk();const g=c.getContext('2d');g.save();g.clip(path);g.drawImage(comp,0,0);g.restore();return{...pt,c,path}});
  const base=mk();const bg=base.getContext('2d');bg.drawImage(comp,0,0);bg.save();bg.globalCompositeOperation='destination-out';parts.forEach(p=>bg.fill(p.path));bg.restore();
  if(parts.length){bg.save();bg.globalCompositeOperation='destination-over';bg.fillStyle='#fff';bg.fillRect(0,0,W,H);bg.restore()}
  const pc=mk();pc.className='cz-play';root.querySelector('#czArt').appendChild(pc);
  const conf=Array.from({length:40},()=>({x:rnd(0,W),y:rnd(-H,0),v:rnd(80,200),r:rnd(4,9),c:`hsl(${rnd(0,360)},90%,60%)`,a:rnd(0,6)}));
  Object.assign(PL,{on:true,t0:null,an,parts,base,pc,g:pc.getContext('2d'),conf,comp});
  const bub=document.createElement('div');bub.className='cz-bub';bub.textContent=t?({prenses:'Merhaba Mila! Beni ne güzel boyadın!',kahraman:'Merhaba Mila! Sen de bir kahramansın!',futbolcu:'Merhaba Mila! Hadi gol atalım!',unicorn:'Yaşasın! Çok güzel oldum!',ejderha:'Merhaba Mila! Ben minik ejderhayım!',roket:'Üç, iki, bir... Uçuyoruz!',kelebek:'Bak, uçabiliyorum!',kedi:'Miyav! Merhaba Mila!',skriniar:'Merhaba Mila! Hadi sarı-lacivert boya, gol atalım!'}[t.id]||'Harika bir resim, Mila!'):'Harika bir resim, Mila!';
  setTimeout(()=>{if(PL.on){root.querySelector('#czArt').appendChild(bub);PL.bub=bub;play(t&&t.say?t.say:'cz_resim')}},500);
  pc.addEventListener('pointerdown',stopPlay);PL.end=setTimeout(stopPlay,7000)}
function playFrame(ts){const P=PL;if(P.t0==null)P.t0=ts;const t=ts-P.t0;const g=P.g;g.clearRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(0,0,W,H);const an=P.an;
  g.save();let dy=0,dx=0,rot=0;
  if(an.type==='hop'||an.hop)dy=-Math.abs(Math.sin(t*5))*(an.type==='hop'?60:22);
  if(an.type==='fly'){const ease=x=>x*x;if(t<1)dx=Math.sin(t*40)*3;else if(t<3)dy=-ease((t-1)/2)*H*1.15;else if(t<4.6)dy=H*1.15*(1-Math.sqrt((t-3)/1.6));else dy=0;if(t>=1&&t<4.6)dx=Math.sin(t*30)*4}
  g.translate(W/2+dx,H/2+dy);g.rotate(rot);g.translate(-W/2,-H/2);g.drawImage(P.base,0,0);
  P.parts.forEach(p=>{g.save();g.translate(p.pv[0],p.pv[1]);if(p.sx){const s=.55+.45*Math.abs(Math.cos(t*7));g.scale(s,1)}else g.rotate(Math.sin(t*7)*p.amp);g.translate(-p.pv[0],-p.pv[1]);g.drawImage(p.c,0,0);g.restore()});
  g.restore();
  P.conf.forEach(c=>{c.y+=c.v/60;c.a+=.05;if(c.y>H+20){c.y=-20;c.x=rnd(0,W)}g.save();g.translate(c.x,c.y);g.rotate(c.a);g.fillStyle=c.c;g.fillRect(-c.r,-c.r/2,c.r*2,c.r);g.restore()})}
function stopPlay(){if(!PL.on)return;PL.on=false;clearTimeout(PL.end);if(PL.pc)PL.pc.remove();if(PL.bub)PL.bub.remove();PL.bub=null}
/* ---------- kapat ---------- */
function close(){stopPlay();autosave();cancelAnimationFrame(raf);window.removeEventListener('resize',fit);if(root)root.remove();root=null;S.undo=[];S.redo=[];if(onClose)onClose()}
window.MilaCizim={open,close,_T:T,_S:S};
})();
