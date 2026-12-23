(()=>{"use strict";
const SHELL_HEAD="",SHELL_TAIL="";
document.body.insertAdjacentHTML("afterbegin","<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs>\n  <filter id=\"rough\" x=\"-15%\" y=\"-15%\" width=\"130%\" height=\"130%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".85\" numOctaves=\"2\" seed=\"3\" result=\"n\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"2.2\"/></filter>\n  <filter id=\"stk\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feMorphology in=\"SourceAlpha\" operator=\"dilate\" radius=\"3\" result=\"d\"/><feFlood flood-color=\"#f6efe2\"/><feComposite in2=\"d\" operator=\"in\" result=\"o\"/><feDropShadow in=\"o\" dx=\"0\" dy=\"1\" stdDeviation=\".7\" flood-color=\"#000\" flood-opacity=\".16\" result=\"s\"/><feMerge><feMergeNode in=\"s\"/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter>\n</defs></svg>\n\n\n\n\n<div class=\"wrap topbar\">\n  <a class=\"brand\" href=\"#\" aria-label=\"Holiday card packs, back to the sample pack\"><h1 style=\"margin:0;font:inherit\"><span class=\"cutx\" aria-hidden=\"true\"><span class=\"cu\"><i>H</i><i>o</i><i>l</i><i>i</i><i>d</i><i>a</i><i>y</i><i class=\"sp\"></i><i>p</i><i>a</i><i>c</i><i>k</i><i>s</i></span><span class=\"ct\"><i>H</i><i>o</i><i>l</i><i>i</i><i>d</i><i>a</i><i>y</i><i class=\"sp\"></i><i>p</i><i>a</i><i>c</i><i>k</i><i>s</i></span></span></h1></a>\n  <div class=\"r\">\n    <button class=\"icon\" id=\"mute\" aria-label=\"Sound on\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f6efe2\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 9v6h4l5 4V5L8 9H4Z\" fill=\"#f6efe2\"/><path id=\"mwave\" d=\"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12\"/></svg></button>\n    <a id=\"top-make\" hidden></a>\n    <a class=\"btn sm\" id=\"top-back\" href=\"#\" hidden>Sample pack</a>\n  </div>\n</div>\n\n<!-- RIP -->\n\n<section id=\"v-rip\"><div class=\"wrap\">\n  <p id=\"rip-from\"></p>\n  <div id=\"stage\"></div>\n  <div id=\"pulls-wrap\" hidden></div>\n  <div class=\"rip-foot\"><p id=\"rip-hint\" role=\"status\"></p>\n  <div id=\"rip-actions\"></div></div>\n</div></section>\n\n<!-- HOW -->\n\n<section id=\"v-how\" hidden></section>\n\n<section id=\"v-done\" hidden style=\"min-height:100%;padding:96px 0 60px;display:grid;place-items:center\"><div class=\"slip how\">\n  <h2>Sealed!</h2>\n  <ol>\n    <li><i>1</i><div><b>Share it</b>Tap <kbd>Share</kbd> at the top. Invite people by email, or let anyone with the link in.</div></li>\n    <li><i style=\"background:var(--ink)\">2</i><div><b>Send the link</b>They tear the pack open and flip through your cards.</div></li>\n  </ol>\n  <div class=\"go\"><a class=\"btn sm red\" href=\"#\">See my pack</a><a class=\"btn sm\" href=\"#make\">Edit it</a></div>\n</div></section>\n\n<!-- MAKE -->\n\n<section id=\"v-make\" hidden><div class=\"wrap\">\n  <div class=\"slip\" id=\"dup\"><span class=\"n\">DEMO</span><div><b>This pack stays on your device.</b><a href=\"#make\" style=\"color:inherit\">Duplicate the page</a> to make one you can send.</div></div>\n  <div class=\"step\">\n    <h2><span>1</span>Photos</h2>\n    <div class=\"grid\" id=\"grid\">\n      <label class=\"add\" id=\"add\"><b>Add photos</b><span>one per card, up to 12</span><input class=\"vh\" type=\"file\" id=\"files\" accept=\"image/*\" multiple></label>\n    </div>\n    <p class=\"msg\" id=\"add-msg\" role=\"status\"></p>\n  </div>\n  <div class=\"step\">\n    <h2><span>2</span>Pack</h2>\n    <div class=\"slip wrapup\">\n      <div>\n        <label for=\"fam\" style=\"margin-top:0\">Name</label>\n        <input type=\"text\" id=\"fam\" maxlength=\"16\" placeholder=\"The Parkers\">\n        <label for=\"note\">Note inside</label>\n        <textarea id=\"note\" rows=\"2\" maxlength=\"140\" placeholder=\"Merry everything from all of us\"></textarea>\n        <label id=\"wrap-l\">Wrapper</label>\n        <div class=\"sw\" id=\"wraps\" role=\"group\" aria-labelledby=\"wrap-l\"></div>\n        <div class=\"go\">\n          <button class=\"btn red\" id=\"rip-here\">Try it</button>\n          <button class=\"btn green\" id=\"seal\" hidden>Seal my pack</button>\n        </div>\n        <p class=\"fine\" id=\"share-note\"></p>\n      </div>\n      <div id=\"pack-prev\"></div>\n    </div>\n  </div>\n</div></section>\n\n<!-- DECORATE -->\n\n<div id=\"deco\" hidden role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"deco-h\"><div class=\"slip dsheet\">\n  <div class=\"dprev\"><div class=\"card\" id=\"dcard\"></div><p>Drag the photo or a sticker</p></div>\n  <div class=\"dc\">\n    <h3 id=\"deco-h\">Card</h3>\n    <label for=\"d-name\">Name</label><input type=\"text\" id=\"d-name\" maxlength=\"18\" placeholder=\"Who's this?\">\n    <label for=\"d-title\">Title</label><input type=\"text\" id=\"d-title\" maxlength=\"34\" placeholder=\"Champion gift shaker\">\n    <label for=\"d-zoom\">Zoom</label><input type=\"range\" id=\"d-zoom\" min=\"1\" max=\"3\" step=\"0.01\">\n    <label id=\"l-frame\">Frame</label><div class=\"chips\" id=\"d-frame\" role=\"group\" aria-labelledby=\"l-frame\"></div>\n    <label id=\"l-color\">Thread</label><div class=\"sw\" id=\"d-color\" role=\"group\" aria-labelledby=\"l-color\"></div>\n    <label id=\"l-bow\">Bow</label><div class=\"sw\" id=\"d-bow\" role=\"group\" aria-labelledby=\"l-bow\"></div>\n    <label id=\"l-paper\">Paper</label><div class=\"sw\" id=\"d-paper\" role=\"group\" aria-labelledby=\"l-paper\"></div>\n    <label id=\"l-stk\">Stickers</label><div class=\"tray\" id=\"d-tray\" role=\"group\" aria-labelledby=\"l-stk\"></div>\n    <div id=\"d-sel\" hidden><label id=\"l-sel\">Selected sticker</label><div class=\"chips\" role=\"group\" aria-labelledby=\"l-sel\"><button data-s=\"big\">Bigger</button><button data-s=\"small\">Smaller</button><button data-s=\"ccw\">Turn left</button><button data-s=\"cw\">Turn right</button><button data-s=\"del\">Remove</button></div></div>\n    <div class=\"dfoot\"><button class=\"btn sm\" id=\"d-rand\">Surprise me</button><button class=\"btn sm\" id=\"d-next\">Next card</button><button class=\"btn sm red\" id=\"d-done\">Done</button></div>\n  </div>\n</div></div>");

const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const has=(o,k)=>typeof k==="string"&&Object.prototype.hasOwnProperty.call(o,k),txt=(v,n)=>(typeof v==="string"?v:"").slice(0,n);
const mctx=document.createElement("canvas").getContext("2d");
const seg=window.Intl&&Intl.Segmenter?new Intl.Segmenter():null,chars=t=>seg?[...seg.segment(t)].map(x=>x.segment):[...t];
function emW(t){mctx.font='900 100px "Londrina Solid","Arial Black",sans-serif';return Math.max(.3,chars(t).reduce((a,c)=>a+mctx.measureText(c).width/100+.03,0));}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,Number.isFinite(+v)?+v:a));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const COL={pink:"#ef9aa6",mustard:"#e2a32a",green:"#1f6a49",red:"#cf5440",blue:"#2c5fa5"},CK=Object.keys(COL);
const WRAPS={...COL,holo:"#cdd3da"},WSW={...COL,holo:"linear-gradient(135deg,#ffa6d4,#9fe8ff,#fff1a8)"};
const PAPER={cream:"#f6efe2",blush:"#f7dcd9",sky:"#d5e3ee",sage:"#d9e2cf"};
const FRAMES={wavy:{n:5,amp:5,waves:20,label:"Wavy"},scallop:{n:2,amp:5,waves:24,abs:1,label:"Scallop"},arch:{n:2.7,amp:0,waves:0,label:"Smooth"},ticket:{n:9,amp:3.5,waves:18,abs:1,label:"Ticket"}};
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- sound + haptics ---------- */
let AC=null,nb=null,muted=false;try{muted=localStorage.getItem("hcp.mute")==="1";}catch{}
function ac(){if(muted)return null;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();return AC;}catch{return null;}}
function burst(f,f2,dur,vol,type){const a=ac();if(!a)return;if(!nb){nb=a.createBuffer(1,a.sampleRate,a.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=nb;s.loop=true;fl.type=type||"bandpass";fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(a.destination);s.start(t,Math.random()*.5);s.stop(t+dur+.02);}
function tone(f,f2,dur,vol,delay){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(delay||0);o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02);}
const SFX={rip(){burst(2600+Math.random()*1600,0,.07,.14);},pop(){burst(6000,500,.4,.28,"lowpass");tone(160,48,.28,.3);},swish(){burst(900,4200,.17,.09);},chime(){[988,1319,1568,1976].forEach((f,i)=>tone(f,0,.55,.08,i*.07));}};
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n);}catch{}};
function muteUI(){const b=$("#mute");b.setAttribute("aria-pressed",muted);b.setAttribute("aria-label",muted?"Sound off":"Sound on");$("#mwave").setAttribute("d",muted?"M16 9l6 6M22 9l-6 6":"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12");}
$("#mute").addEventListener("click",()=>{muted=!muted;try{localStorage.setItem("hcp.mute",muted?"1":"0");}catch{}muteUI();if(!muted)SFX.swish();});muteUI();

/* ---------- frames ---------- */
const fpc={};
function framePath(key,inset){
  const id=key+"|"+inset;if(fpc[id])return fpc[id];
  const f=FRAMES[key]||FRAMES.wavy,cx=150,cy=182,a=108-inset,b=132-inset,N=1600,raw=[];
  for(let i=0;i<N;i++){const t=i/N*2*Math.PI,c=Math.cos(t),s=Math.sin(t);raw.push([cx+a*Math.sign(c)*Math.pow(Math.abs(c),2/f.n),cy+b*Math.sign(s)*Math.pow(Math.abs(s),2/f.n)]);}
  const cum=[0];for(let i=1;i<=N;i++){const p=raw[i%N],q=raw[i-1];cum.push(cum[i-1]+Math.hypot(p[0]-q[0],p[1]-q[1]));}
  const L=cum[N],M=400,pts=[];let j=0;
  for(let k=0;k<M;k++){const d=k/M*L;while(cum[j+1]<d)j++;const u=(d-cum[j])/((cum[j+1]-cum[j])||1),p=raw[j],q=raw[(j+1)%N];pts.push([p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u]);}
  let d="";
  for(let k=0;k<M;k++){const p=pts[k],n1=pts[(k+1)%M],n0=pts[(k-1+M)%M],tx=n1[0]-n0[0],ty=n1[1]-n0[1],tl=Math.hypot(tx,ty)||1;
    let o=0;if(f.amp){const ph=2*Math.PI*f.waves*k/M;o=f.abs?f.amp*(Math.abs(Math.sin(ph/2))*1.5-.6):f.amp*Math.sin(ph);}
    d+=(k?"L":"M")+(p[0]+ty/tl*o).toFixed(1)+" "+(p[1]-tx/tl*o).toFixed(1);}
  return fpc[id]=d+"Z";
}

/* ---------- stickers ---------- */
function word(w){let k=0;return `<text font-family="Londrina Solid,Arial Black,sans-serif" font-weight="900" font-size="25" text-anchor="middle" y="9" letter-spacing="1">${[...w].map(c=>`<tspan fill="${["#cf5440","#1f6a49","#2c5fa5","#b77c10","#c8566b"][k++%5]}">${c}</tspan>`).join("")}</text>`;}
const STK={
  star:`<path d="M0-24 6.5-8 24-7 10.5 4.5 15 22 0 12.5-15 22-10.5 4.5-24-7-6.5-8Z" fill="${COL.mustard}"/>`,
  heart:`<path d="M0 21C-27 2-23-20-10-20-3-20 0-15 0-11 0-15 3-20 10-20 23-20 27 2 0 21Z" fill="${COL.red}"/>`,
  cane:`<path d="M-8 26V-8a12 12 0 0 1 24 0v6" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round"/><path d="M-8 24V-8a12 12 0 0 1 24 0v4" fill="none" stroke="${COL.red}" stroke-width="10" stroke-dasharray="6 7"/>`,
  holly:`<ellipse cx="-11" cy="5" rx="15" ry="7.5" transform="rotate(-28 -11 5)" fill="${COL.green}"/><ellipse cx="11" cy="5" rx="15" ry="7.5" transform="rotate(28 11 5)" fill="${COL.green}"/><circle cx="-5" cy="-8" r="5.5" fill="${COL.red}"/><circle cx="6" cy="-9" r="5.5" fill="${COL.red}"/><circle cx="0" cy="-1" r="5.5" fill="${COL.red}"/>`,
  tree:`<rect x="-4" y="16" width="8" height="10" fill="#8a5a3a"/><path d="M0-24 13-8H6L17 6H9L21 20H-21L-9 6H-17L-6-8H-13Z" fill="${COL.green}"/><circle cy="-24" r="4.5" fill="${COL.mustard}"/>`,
  mitten:`<path d="M-13 10V-9a11 11 0 0 1 22 0V-1l6-5a5 5 0 0 1 7 7L9 13V10Z" fill="${COL.pink}"/><rect x="-15" y="9" width="26" height="13" rx="3" fill="${COL.blue}"/>`,
  flake:`<path d="M0-22V22M-19-11 19 11M-19 11 19-11" stroke="${COL.blue}" stroke-width="5" stroke-linecap="round"/>`,
  bauble:`<rect x="-4" y="-25" width="8" height="8" fill="${COL.mustard}"/><circle cy="2" r="19" fill="${COL.red}"/><path d="M-18-1Q0 9 18-1" fill="none" stroke="#f6efe2" stroke-width="4"/>`,
  spark:`<path d="M0-24C2-8 8-2 24 0 8 2 2 8 0 24-2 8-8 2-24 0-8-2-2-8 0-24Z" fill="${COL.mustard}"/>`,
  crown:`<path d="M-22 14-24-12-11 2 0-18 11 2 24-12 22 14Z" fill="${COL.mustard}"/><circle cy="-18" r="3.5" fill="${COL.red}"/>`,
  bone:`<path d="M-12-5a6 6 0 1 0-8 8 6 6 0 1 0 8 4h24a6 6 0 1 0 8-4 6 6 0 1 0-8-8Z" fill="${COL.blue}"/>`,
  paw:`<ellipse cy="8" rx="12" ry="10" fill="${COL.red}"/><circle cx="-14" cy="-6" r="5.5" fill="${COL.red}"/><circle cx="-5" cy="-14" r="5.5" fill="${COL.red}"/><circle cx="5" cy="-14" r="5.5" fill="${COL.red}"/><circle cx="14" cy="-6" r="5.5" fill="${COL.red}"/>`,
  dots:`<g filter="url(#rough)"><circle cx="-10" cy="-6" r="11" fill="${COL.mustard}"/><circle cx="9" cy="2" r="13" fill="${COL.green}"/><circle cx="-6" cy="13" r="8" fill="${COL.blue}"/><circle cx="12" cy="-16" r="6" fill="${COL.red}"/><circle cx="-20" cy="6" r="5" fill="${COL.pink}"/></g>`,
  yay:word("YAY"),xoxo:word("XOXO"),best:word("BEST"),wow:word("WOW"),hoho:word("HOHO")
};
const stkG=(k,x,y,r,s,extra="")=>`<g ${extra} transform="translate(${x} ${y}) rotate(${r}) scale(${s})"${k==="dots"?"":' filter="url(#stk)"'}>${STK[k]}</g>`;
const BOWP="M0 0C-14-26-50-30-48-8-46 12-18 8 0 0M0 0C14-26 50-30 48-8 46 12 18 8 0 0M-3 2C-8 18-16 30-26 40M3 2C8 18 16 30 26 40";
const bow=(col,tf)=>`<g transform="${tf}"><path d="${BOWP}" fill="none" stroke="${col}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"/><path d="${BOWP}" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="1.4" stroke-dasharray="5 5" stroke-linecap="round"/><circle r="6.5" fill="${col}"/></g>`;

/* ---------- card ---------- */
const okPhoto=s=>typeof s==="string"&&s.length<260000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
function rid(){const a="abcdefghjkmnpqrstuvwxyz23456789";let s="";const u=crypto.getRandomValues(new Uint8Array(10));for(const b of u)s+=a[b%a.length];return s;}
function normCard(d,own){d=d||{};const str=(v,n)=>(typeof v==="string"?v:"").slice(0,n);
  return{id:str(d.id,24)||rid(),name:str(d.name,18),title:str(d.title,34),photo:okPhoto(d.photo)?d.photo:"",src:own&&/^dogs\/\d\.jpg$/.test(d.src||"")?d.src:"",w:clamp(d.w,1,5000),h:clamp(d.h,1,5000),pz:clamp(d.pz,1,3),px:clamp(d.px??.5,0,1),py:clamp(d.py??.35,0,1),
    frame:has(FRAMES,d.frame)?d.frame:"wavy",color:has(COL,d.color)?d.color:"pink",paper:has(PAPER,d.paper)?d.paper:"cream",bow:has(COL,d.bow)?d.bow:"none",
    stickers:(Array.isArray(d.stickers)?d.stickers:[]).filter(s=>s&&Object.prototype.hasOwnProperty.call(STK,s.k)).slice(0,8).map(s=>({k:s.k,x:clamp(s.x,0,300),y:clamp(s.y,0,420),r:clamp(s.r,-180,180),s:clamp(s.s,.4,2.6)}))};}
function photoBox(c){const W=216,H=264,sc=Math.max(W/c.w,H/c.h)*c.pz,dw=c.w*sc,dh=c.h*sc;return{x:42-(dw-W)*c.px,y:50-(dh-H)*c.py,dw,dh,W,H};}
let uidc=0;
function cardSVG(c,o={}){const id="k"+(++uidc),col=COL[c.color],fp=framePath(c.frame,0),href=c.src||c.photo;
  let ph;if(href){const b=photoBox(c);ph=`<image class="ph" href="${href}" x="${b.x.toFixed(1)}" y="${b.y.toFixed(1)}" width="${b.dw.toFixed(1)}" height="${b.dh.toFixed(1)}" preserveAspectRatio="none"/>`;}else ph=`<rect x="30" y="40" width="240" height="290" fill="#b9a58f"/>`;
  const nm=c.name.trim(),sz=clamp(246/emW(nm||"x"),9,40);let k=0;
  const name=nm?`<text class="nm" x="150" y="${c.title?368:378}" font-size="${sz.toFixed(1)}" text-anchor="middle" filter="url(#stk)">${chars(nm).map(ch=>ch===" "?" ":`<tspan fill="${COL[CK[(k++*2+nm.length)%5]]}">${esc(ch)}</tspan>`).join("")}</text>`:"";
  return `<svg viewBox="0 0 300 420" role="img" aria-label="${esc(nm||"Card")}${c.title?", "+esc(c.title):""}"><defs><clipPath id="${id}"><path d="${fp}"/></clipPath></defs>
<rect width="300" height="420" rx="16" fill="${PAPER[c.paper]}"/><rect x="7" y="7" width="286" height="406" rx="11" fill="none" stroke="rgba(43,42,51,.22)" stroke-width="1.2" stroke-dasharray="5 4"/>
<g clip-path="url(#${id})">${ph}</g>
<path d="${fp}" fill="none" stroke="${col}" stroke-width="11" stroke-linejoin="round" filter="url(#rough)"/><path d="${fp}" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1.5" stroke-dasharray="6 6" stroke-linecap="round"/><path d="${framePath(c.frame,7)}" fill="none" stroke="rgba(30,25,30,.55)" stroke-width="1.3" stroke-dasharray="7 5" stroke-linecap="round"/>
${c.bow!=="none"?bow(COL[c.bow],"translate(150 47)"):""}
${o.no?`<text class="no" x="282" y="24" text-anchor="end">${esc(o.no)}</text>`:""}
${name}${c.title?`<text class="tg" x="150" y="392" text-anchor="middle">${esc(c.title)}</text>`:""}
${c.stickers.map((s,i)=>stkG(s.k,s.x,s.y,s.r,s.s,`class="st" data-i="${i}"`)+(o.sel===i?`<circle cx="${s.x}" cy="${s.y}" r="${30*s.s}" fill="none" stroke="#2b2a33" stroke-width="1.5" stroke-dasharray="4 4" pointer-events="none"/>`:"")).join("")}</svg>`;}

/* ---------- pack ---------- */
function cutHTML(t){const l=chars(t).map(c=>c===" "?'<i class="sp"></i>':`<i>${esc(c)}</i>`).join("");return `<span class="cutx" aria-hidden="true"><span class="cu">${l}</span><span class="ct">${l}</span></span>`;}
(function zig(){const n=66;let t="polygon(0 100%,",b="polygon(0 0,100% 0,100% 99.25%,";for(let i=0;i<=n;i++)t+=`${(i/n*100).toFixed(2)}% ${i%2?0:9}%,`;for(let i=n;i>=0;i--)b+=`${(i/n*100).toFixed(2)}% ${i%2?100:99.25}%${i?",":""}`;
  document.documentElement.style.setProperty("--zigtop",t+"100% 100%)");document.documentElement.style.setProperty("--zigbot",b+")");})();
function packEl(p,live){const el=document.createElement("div");el.className="pack"+(live?"":" static")+(p.wrap==="holo"?" holo":"");el.style.setProperty("--wrap",has(WRAPS,p.wrap)?WRAPS[p.wrap]:WRAPS.red);
  const fam=txt(p.family,16).trim()||"Happy Holidays",words=fam.split(/\s+/).slice(0,3),n=p.cards.length,mx=Math.max(...words.map(emW));
  let cr="",sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const crease=(x0,y0,x1,y1)=>{const mx2=(x0+x1)/2+R()*6-3,my=(y0+y1)/2+R()*6-3,d=`M${x0.toFixed(1)} ${y0.toFixed(1)}Q${mx2.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    cr+=`<path d="${d}" stroke="#fff" stroke-width="${(1.6+R()*2.4).toFixed(1)}" opacity="${(.25+R()*.3).toFixed(2)}"/><path d="${d}" transform="translate(0 3)" stroke="#000" stroke-width="${(1.4+R()*2).toFixed(1)}" opacity="${(.16+R()*.2).toFixed(2)}"/>`;};
  for(const side of[0,1])for(let i=0;i<7;i++){const y=30+i*48+R()*30,len=10+R()*R()*46,x0=side?300:0;crease(x0,y,side?300-len:len,y+R()*22-11);}
  for(const top of[1,0])for(let i=0;i<7;i++){const x=24+i*42+R()*20,len=8+R()*R()*36,y0=top?0:348;crease(x,y0,x+R()*10-5,top?len:348-len);}
  el.innerHTML=`<div class="pk-shadow"></div><div class="pk-tilt"><div class="strip held"><div class="strip-in seal"></div></div><div class="strip torn"><div class="strip-in seal"></div></div>
<div class="pack-body"><div class="metal"></div><div class="iris"></div><div class="shade"></div><div class="pack-in"><span class="pk-top">Holiday pack</span><img class="pk-badge" alt=""><div class="pk-name" style="font-size:${Math.min(19*(words.length>2?.82:1),70/mx).toFixed(1)}cqw">${words.map(cutHTML).join("")}</div><span class="pk-count">${n} card${n===1?"":"s"} &middot; 1 foil</span></div>
<svg class="foilsvg creases" viewBox="0 0 300 378" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke-linecap="round" style="filter:blur(1.1px)">${cr}</g></svg>
<div class="spec"></div><div class="spec b"></div><div class="crimp seal"></div><div class="sheen"></div><div class="lip"></div></div>
</div><div class="guide"></div><div class="cut"></div>`;
  const img=$(".pk-badge",el),c0=p.cards[0],src=p.cover||(c0&&(c0.src||c0.photo));if(src)img.src=src;else img.remove();
  el.setAttribute("aria-label",`${fam} pack, ${n} cards`);el.setAttribute("role","img");return el;}


/* ---------- WebGL pack: a physically shaded mylar pillow (falls back to the CSS pack) ---------- */
const fontsReady=Promise.race([Promise.all([document.fonts.load('900 60px "Londrina Solid"'),document.fonts.load('700 30px "Courier Prime"')]).catch(()=>{}),new Promise(r=>setTimeout(r,1800))]);
const loadImg=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
function labelCanvas(p,img){const W=900,H=1290,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),holo=p.wrap==="holo",sealH=H*.08;
  g.fillStyle=has(WRAPS,p.wrap)?WRAPS[p.wrap]:WRAPS.red;g.fillRect(0,0,W,H);
  if(holo){const m=g.createLinearGradient(0,0,W,0);[["#aab3bc",0],["#f1f4f6",.08],["#c3cbd3",.2],["#f7f9fa",.32],["#cdd4da",.5],["#e6eaee",.64],["#b3bcc5",.82],["#f2f5f7",.94],["#a6afb9",1]].forEach(([c,t])=>m.addColorStop(t,c));g.fillStyle=m;g.fillRect(0,0,W,H);
    const ir=g.createLinearGradient(0,0,W,H*.8);[["#ff8fca",0],["#7fe0ff",.2],["#bb98ff",.4],["#ffe985",.6],["#8cffc6",.8],["#ff8fca",1]].forEach(([c,t])=>ir.addColorStop(t,c));g.globalAlpha=.62;g.globalCompositeOperation="color";g.fillStyle=ir;g.fillRect(0,sealH,W,H-2*sealH);g.globalCompositeOperation="source-over";g.globalAlpha=1;}
  for(const y0 of[0,H-sealH]){g.fillStyle="rgba(255,255,255,.2)";g.fillRect(0,y0,W,sealH);for(let y=y0+3;y<y0+sealH;y+=11){g.fillStyle="rgba(255,255,255,.26)";g.fillRect(0,y,W,4);g.fillStyle="rgba(0,0,0,.1)";g.fillRect(0,y+4,W,3);}}
  g.textAlign="center";g.fillStyle=holo?"#2b2a33":"#f6efe2";g.font='700 34px "Courier Prime",monospace';
  const sp=(t,y)=>{const chars=[...t],adv=chars.map(ch=>g.measureText(ch).width+5),tw=adv.reduce((a,b)=>a+b,0);let x=W/2-tw/2;g.textAlign="left";chars.forEach((ch,i)=>{g.fillText(ch,x,y);x+=adv[i];});};
  sp("HOLIDAY PACK",H*.165);const n=p.cards.length;sp(`${n} CARD${n===1?"":"S"} · 1 FOIL`,H*.89);
  const fam=txt(p.family,16).trim()||"Happy Holidays",words=fam.split(/\s+/).slice(0,3),mx=Math.max(...words.map(emW));
  const size=Math.round(Math.min(W*.19*(words.length>2?.82:1),W*.7/mx)),lh=size*1.0,r=W*.25,blockH=(img?r*2:0)+words.length*lh-(img?size*.25:0),top=H*.51-blockH/2+(img?0:size*.3);
  if(img){const cx=W/2,cy=top+r;g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();const s=Math.max(2*r/img.width,2*r/img.height);g.drawImage(img,cx-img.width*s/2,cy-img.height*s/2,img.width*s,img.height*s);g.restore();
    g.lineWidth=W*.016;g.strokeStyle="#f6efe2";g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();g.lineWidth=W*.006;g.strokeStyle="rgba(43,42,51,.5)";g.setLineDash([14,10]);g.beginPath();g.arc(cx,cy,r-W*.02,0,7);g.stroke();g.setLineDash([]);}
  g.font=`900 ${size}px "Londrina Solid","Arial Black",sans-serif`;g.textAlign="left";g.textBaseline="alphabetic";g.lineJoin="round";
  const cols=[COL.green,COL.red,COL.mustard,COL.pink,COL.blue];
  words.forEach((w,wi)=>{const cs=chars(w),adv=cs.map(ch=>g.measureText(ch).width+size*.02),tw=adv.reduce((a,b)=>a+b,0),y=top+(img?r*2-size*.25:0)+(wi+.82)*lh;
    for(const pass of[0,1]){let x=W/2-tw/2;cs.forEach((ch,i)=>{g.save();g.translate(x+adv[i]/2,y-size*.3);g.rotate((i%2?2.5:-3)*Math.PI/180);if(pass){g.fillStyle=cols[i%5];g.fillText(ch,-adv[i]/2,size*.3+(i%2?size*.03:0));}else{g.fillStyle="#f6efe2";for(let k=0;k<28;k++){const an=k/28*Math.PI*2;g.fillText(ch,-adv[i]/2+Math.cos(an)*size*.1,size*.3+(i%2?size*.03:0)+Math.sin(an)*size*.1);}g.fillText(ch,-adv[i]/2,size*.3+(i%2?size*.03:0));}g.restore();x+=adv[i];});}});
  g.globalCompositeOperation="destination-out";const nt=66,d=H*.008;g.beginPath();for(let i=0;i<nt;i++){const x0=i/nt*W,x1=(i+1)/nt*W;g.moveTo(x0,0);g.lineTo((x0+x1)/2,d);g.lineTo(x1,0);g.moveTo(x0,H);g.lineTo((x0+x1)/2,H-d);g.lineTo(x1,H);}g.fill();
  return c;}
function bumpCanvas(){const W=512,H=734,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),sealH=H*.08;let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  g.fillStyle="#808080";g.fillRect(0,0,W,H);
  for(let i=0;i<9;i++){const x=R()*W,y=sealH+R()*(H-2*sealH),rad=70+R()*150,gr=g.createRadialGradient(x,y,0,x,y,rad),v=R()<.5?255:0;gr.addColorStop(0,`rgba(${v},${v},${v},.16)`);gr.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=gr;g.fillRect(0,0,W,H);}
  const blob=(cx,cy,ang,len,w,v,a)=>{g.save();g.translate(cx,cy);g.rotate(ang);g.scale(len/2,w);const gr=g.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,`rgba(${v},${v},${v},${a})`);gr.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=gr;g.fillRect(-1,-1,2,2);g.restore();};
  const crease=(x0,y0,x1,y1,w)=>{const cx=(x0+x1)/2,cy=(y0+y1)/2,ang=Math.atan2(y1-y0,x1-x0),len=Math.hypot(x1-x0,y1-y0)*1.15,nx=-Math.sin(ang)*w*1.1,ny=Math.cos(ang)*w*1.1;blob(cx,cy,ang,len,w,255,.55);blob(cx+nx,cy+ny,ang,len,w,0,.5);};
  for(const side of[0,1])for(let i=0;i<6;i++){const y=sealH+50+i*((H-2*sealH-100)/5)+R()*50-25,len=50+R()*R()*150;crease(side?W:0,y,side?W-len:len,y+R()*50-25,9+R()*9);}
  for(const topS of[1,0])for(let i=0;i<6;i++){const x=40+i*86+R()*40,len=40+R()*R()*120,y0=topS?sealH:H-sealH;crease(x,y0,x+R()*40-20,topS?y0+len:y0-len,9+R()*9);}
  g.shadowBlur=0;for(const y0 of[0,H-sealH]){g.fillStyle="#808080";g.fillRect(0,y0,W,sealH);for(let y=y0+1;y<y0+sealH;y+=6.26){g.fillStyle="#a8a8a8";g.fillRect(0,y,W,3);g.fillStyle="#666";g.fillRect(0,y+3,W,2);}}
  return c;}
function envCanvas(){const W=1024,H=512,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#8f98a2");gr.addColorStop(.5,"#454c54");gr.addColorStop(1,"#1c2025");g.fillStyle=gr;g.fillRect(0,0,W,H);
  const box=(x,y,w,h,a)=>{g.shadowColor=`rgba(255,255,255,${a})`;g.shadowBlur=36;g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(x,y,w,h);};
  box(540,0,460,105,1);box(590,150,170,120,1);box(865,130,40,270,1);box(690,340,150,30,.6);box(455,140,36,220,.7);box(80,60,260,120,.8);g.shadowBlur=0;return c;}
/* three.js arrives after the page is already usable; the CSS pack stands in until then */
let threeP=null;const threeReady=()=>threeP||(threeP=new Promise(r=>{if(window.THREE)return r();const t=document.createElement("script");t.src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js";t.onload=()=>r();t.onerror=()=>r();document.head.append(t);}));
const coarse=matchMedia("(pointer:coarse)").matches;
function glPack(p,pk,img){const T=window.THREE;if(!T)return null;
  try{
    const cv=document.createElement("canvas");cv.className="glc";const r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
    const box=pk.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,coarse?1.6:2);r.setPixelRatio(dpr);r.setSize(box.width*1.5,box.height*1.5,false);r.localClippingEnabled=true;
    const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,box.width/box.height,.1,50);cam.position.z=3.225/Math.tan(14*Math.PI/180);
    const et=new T.CanvasTexture(envCanvas());et.mapping=T.EquirectangularReflectionMapping;et.colorSpace=T.SRGBColorSpace;const pm=new T.PMREMGenerator(r),env=pm.fromEquirectangular(et).texture;et.dispose();pm.dispose();
    const map=new T.CanvasTexture(labelCanvas(p,img));map.colorSpace=T.SRGBColorSpace;map.anisotropy=r.capabilities.getMaxAnisotropy();
    const bump=new T.CanvasTexture(bumpCanvas());
    const holo=p.wrap==="holo",mk=()=>new T.MeshPhysicalMaterial({map,bumpMap:bump,bumpScale:2.2,envMap:env,envMapIntensity:1.25,metalness:holo?.22:.1,roughness:holo?.2:.24,clearcoat:1,clearcoatRoughness:.04,iridescence:holo?.35:0,iridescenceIOR:1.3,alphaTest:.5,transparent:true});
    const HW=1.5,HH=2.15,SE=4.3*.08,yt=HH-SE,yb=-HH+SE;
    const uvfix=geo=>{const P=geo.attributes.position,U=geo.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(P.getX(i)+HW)/3,(P.getY(i)+HH)/4.3);};
    const body=new T.PlaneGeometry(3,4.3-SE,56,80);body.translate(0,-SE/2,0);
    {const P=body.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i);let z=0;if(y>yb&&y<yt){const s=(y-yb)/(yt-yb),ev=Math.min(1,Math.min(s,1-s)/.13),eu=Math.min(1,(1-Math.abs(x)/HW)/.11),pv=1-(1-ev)*(1-ev),pu=1-(1-eu)*(1-eu),dome=1-.35*Math.pow(2*s-1,2)-.25*Math.pow(x/HW,2);z=.105*pv*pu*dome;}P.setZ(i,z);}}
    uvfix(body);body.computeVertexNormals();
    const strip=new T.PlaneGeometry(3,SE,40,1);strip.translate(0,yt+SE/2,0);uvfix(strip);
    const grp=new T.Group(),mBody=mk(),mHeld=mk(),mTorn=mk();scene.add(grp);
    const plHeld=new T.Plane(new T.Vector3(1,0,0),HW+.01),plTorn=new T.Plane(new T.Vector3(-1,0,0),-HW-.01);mHeld.clippingPlanes=[plHeld];mTorn.clippingPlanes=[plTorn];mTorn.side=T.DoubleSide;
    const bodyM=new T.Mesh(body,mBody),held=new T.Mesh(strip,mHeld),torn=new T.Mesh(strip,mTorn),pivot=new T.Group();pivot.add(torn);grp.add(bodyM,held,pivot);
    const key=new T.DirectionalLight(0xffffff,1.15);key.position.set(-2,3,6);scene.add(key,new T.AmbientLight(0xffffff,.32));
    let tx=0,ty=0,hands=false,pp=0,openAt=0,dead=false,vis=true;const t0=performance.now();
    let q=dpr,lt=0,sum=0,cnt=0,skip=15;
    /* when frames run long, trade a little sharpness for smoothness */
    const pace=t=>{const d=t-lt;lt=t;if(d>250||q<=.9)return;if(skip>0){skip--;return;}sum+=d;if(++cnt<20)return;const m=sum/cnt;sum=cnt=0;if(m>19.5){q=Math.max(.9,q*.8);r.setPixelRatio(q);skip=4;}};
    const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;});io.observe(pk);
    function frame(t){if(dead)return;requestAnimationFrame(frame);if(!vis||document.hidden)return;pace(t);
      const tt=(t-t0)/1000,gx=hands?ty:(reduce?0:Math.sin(tt*.7)*.05),gy=hands?tx:(reduce?.12:Math.sin(tt*.9)*.3);
      grp.rotation.x+=(gx-grp.rotation.x)*.14;grp.rotation.y+=(gy-grp.rotation.y)*.14;
      const xc=-HW+pp*3;plHeld.constant=-xc;plTorn.constant=xc;
      if(openAt){const k=Math.min(1,(t-openAt)/700),e=k*k;torn.position.set(-xc,-yt,0);pivot.position.set(xc-e*2.2,yt+e*5,e*1.5);pivot.rotation.z=-.5-e*2.6;pivot.rotation.x=-.6-e*2;held.visible=false;bodyM.position.y=-e*6.5;bodyM.rotation.z=-e*.25;mBody.opacity=1-Math.max(0,(k-.55)/.45);mTorn.opacity=1-Math.max(0,(k-.6)/.4);if(k>=1){api.dispose();return;}}
      else{pivot.position.set(xc,yt,0);torn.position.set(-xc,-yt,0);pivot.rotation.z=pp>0?-(.1+pp*.32):0;pivot.rotation.x=pp>0?-(.15+pp*.5):0;torn.visible=pp>0;grp.position.x=hands&&pp>0?(Math.random()-.5)*.02:0;}
      key.position.set(-2+tx*8,3-ty*6,6);r.render(scene,cam);}
    const api={el:cv,tilt(x,y){hands=true;tx=(x-.5)*.9;ty=(y-.5)*.5;},rest(){hands=false;},p(v){pp=v;if(v>0){hands=true;tx=0;ty=0;}},open(){pp=1;openAt=performance.now();torn.visible=true;},
      dispose(){if(dead)return;dead=true;io.disconnect();[body,strip].forEach(g=>g.dispose());[mBody,mHeld,mTorn].forEach(m=>m.dispose());map.dispose();bump.dispose();env.dispose();r.dispose();try{r.forceContextLoss();}catch{}cv.remove();}};
    torn.position.set(HW,-yt,0);r.render(scene,cam);requestAnimationFrame(frame);return api;
  }catch(e){return null;}}

/* ---------- sample ---------- */
let FRONT={family:"",note:"",wrap:"red",cover:"",cards:[]};
try{const d=JSON.parse(document.getElementById("pack").textContent);FRONT={family:txt(d.family,16),note:txt(d.note,140),wrap:has(WRAPS,d.wrap)?d.wrap:"red",cover:okPhoto(d.cover)?d.cover:"",cards:(Array.isArray(d.cards)?d.cards:[]).slice(0,12).map(c=>normCard(c)).filter(c=>c.photo)};}catch{}

/* ---------- state ---------- */
const DKEY="familypack.draft.v1",MKEY="familypack.mine.v1";
let draft={family:"",note:"",wrap:"red",cards:[]};
try{const d=JSON.parse(localStorage.getItem(DKEY)||"null");if(d&&Array.isArray(d.cards))draft={family:txt(d.family,16),note:txt(d.note,140),wrap:has(WRAPS,d.wrap)?d.wrap:"red",cards:d.cards.slice(0,12).map(c=>normCard(c)).filter(c=>c.photo)};}catch{}
let saveT;function saveDraft(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(DKEY,JSON.stringify(draft));}catch{}},400);}
function randDeco(c){const col=rnd(CK),spots=[[60,300],[242,298],[58,82],[244,84]].sort(()=>Math.random()-.5),ks=Object.keys(STK);
  c.frame=rnd(Object.keys(FRAMES));c.color=col;c.bow=Math.random()<.2?"none":rnd(CK.filter(k=>k!==col));c.paper=Math.random()<.6?"cream":rnd(Object.keys(PAPER));
  c.stickers=spots.slice(0,1+Math.floor(Math.random()*2)).map(([x,y])=>({k:rnd(ks),x,y,r:Math.round(Math.random()*30-15),s:1}));return c;}

/* ---------- capabilities ---------- */
let art=null,canWrite=null,capsDone=false,armed=false;
const canSave=()=>!!(capsDone&&art&&typeof art.publish==="function"&&canWrite!==false);
const capsP=Promise.resolve();
function shareUI(){const ok=canSave();$("#seal").hidden=!ok;$("#dup").hidden=ok;if(!armed)$("#share-note").textContent=ok?"Sealing puts your pack on this page, in place of the one that's here.":"";if(ok&&!views.how.hidden)route();}

/* ---------- views ---------- */
const views={rip:$("#v-rip"),make:$("#v-make"),how:$("#v-how"),done:$("#v-done")};
function show(v){for(const k in views)views[k].hidden=k!==v;armed=false;$("#seal").textContent="Seal my pack";$("#deco").hidden=true;document.body.style.overflow="";$("#top-back").hidden=v==="rip";window.scrollTo(0,0);}
function route(){const h="";
  if(h==="make"&&!canSave()){ripTok++;show("how");return;}
  if(h==="make"||h==="try"){ripTok++;show("make");renderGrid();renderPackPrev();return;}
  show("rip");
  if(h==="rip"){if(!draft.cards.length){location.hash=canSave()?"make":"try";return;}startRip({...draft},"mine");return;}
  if(!FRONT.cards.length){ripState("This page has no pack yet.");return;}
  startRip(FRONT,"sample");}
addEventListener("hashchange",route);
$(".brand .cu").innerHTML=$(".brand .ct").innerHTML=[..."Holiday packs"].map(c=>c===" "?'<i class="sp"></i>':`<i>${c}</i>`).join("");

/* ---------- make ---------- */
const grid=$("#grid"),addTile=$("#add");
function renderGrid(){grid.querySelectorAll(".mk-card").forEach(n=>n.remove());
  draft.cards.forEach((c,i)=>{const d=document.createElement("div");d.className="mk-card";d.dataset.id=c.id;
    d.innerHTML=`<button class="mk-prev" data-act="deco" aria-label="Decorate card ${i+1}"><div class="card">${cardSVG(c)}</div></button><input class="mk-name" id="nm-${c.id}" maxlength="18" placeholder="Name" aria-label="Name for card ${i+1}"><div class="mk-row"><button class="lnk" data-act="deco">Decorate</button><button class="lnk" data-act="rm">Remove</button></div>`;
    $("input",d).value=c.name;grid.insertBefore(d,addTile);});
  addTile.hidden=draft.cards.length>=12;}
grid.addEventListener("input",e=>{const w=e.target.closest(".mk-card");if(!w||!e.target.matches(".mk-name"))return;const c=draft.cards.find(x=>x.id===w.dataset.id);if(!c)return;c.name=e.target.value.slice(0,18);$(".card",w).innerHTML=cardSVG(c);saveDraft();});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const id=b.closest(".mk-card").dataset.id;
  if(b.dataset.act==="rm"){draft.cards=draft.cards.filter(c=>c.id!==id);renderGrid();renderPackPrev();saveDraft();}else openDeco(id);});
async function fileToPhoto(file){const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();let m=640,q=.82,out,w,h;
  for(let k=0;k<6;k++){const s=Math.min(1,m/Math.max(img.naturalWidth,img.naturalHeight));w=Math.max(1,Math.round(img.naturalWidth*s));h=Math.max(1,Math.round(img.naturalHeight*s));const cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.getContext("2d").drawImage(img,0,0,w,h);out=cv.toDataURL("image/jpeg",q);if(out.length<95000)break;m*=.84;q-=.05;}
  return{photo:out,w,h};}finally{URL.revokeObjectURL(url);}}
async function addFiles(list){const msg=$("#add-msg"),files=[...list].filter(f=>f.type.startsWith("image/")||/\.(jpe?g|png|webp|heic|gif)$/i.test(f.name));let bad=0,skipped=0;msg.textContent="Cutting out your cards…";
  for(const f of files){if(draft.cards.length>=12){skipped++;continue;}try{const p=await fileToPhoto(f);if(!okPhoto(p.photo))throw 0;draft.cards.push(randDeco(normCard({...p,id:rid()})));renderGrid();}catch{bad++;}}
  msg.textContent=(bad?`${bad} photo${bad>1?"s":""} couldn't be read. Try a JPEG or PNG. `:"")+(skipped?"A pack holds 12 cards.":"");renderPackPrev();saveDraft();}
$("#files").addEventListener("change",e=>{addFiles(e.target.files);e.target.value="";});
["dragover","dragenter"].forEach(t=>addTile.addEventListener(t,e=>{e.preventDefault();addTile.classList.add("over");}));
["dragleave","drop"].forEach(t=>addTile.addEventListener(t,e=>{e.preventDefault();addTile.classList.remove("over");}));
addTile.addEventListener("drop",e=>addFiles(e.dataTransfer.files));
function swatches(host,map,cur,on,none){host.innerHTML=(none?`<button data-v="none" style="background:#fffaf0" aria-label="None" aria-pressed="${cur==="none"}">&times;</button>`:"")+Object.keys(map).map(k=>`<button data-v="${k}" style="background:${map[k]}" aria-label="${k}" aria-pressed="${cur===k}"></button>`).join("");host.onclick=e=>{const b=e.target.closest("button");if(b)on(b.dataset.v);};}
function renderPackPrev(){const h=$("#pack-prev");h.innerHTML="";h.append(packEl(draft));swatches($("#wraps"),WSW,draft.wrap,v=>{draft.wrap=v;renderPackPrev();saveDraft();});}
$("#fam").value=draft.family;$("#note").value=draft.note;
$("#fam").addEventListener("input",e=>{draft.family=e.target.value;renderPackPrev();saveDraft();});
$("#note").addEventListener("input",e=>{draft.note=e.target.value;saveDraft();});
function needCards(){if(draft.cards.length)return true;$("#add-msg").textContent="Add a photo first.";$("#add").scrollIntoView({block:"center"});return false;}
$("#rip-here").addEventListener("click",()=>{if(needCards())location.hash="rip";});

/* ---------- seal: the page saves itself with the pack built in ---------- */
function shellHTML(pack){return SHELL_HEAD+JSON.stringify(pack).replace(/</g,"\\u003c")+SHELL_TAIL;}
$("#seal").addEventListener("click",async()=>{if(!needCards()||!art)return;const b=$("#seal"),n=$("#share-note");
  if(!armed){armed=true;b.textContent="Yes, replace it";n.textContent="Your pack will take the place of the one on this page. Tap again to confirm.";return;}
  b.disabled=true;n.textContent="Sealing\u2026";
  const pack={v:2,family:draft.family.trim().slice(0,16),note:draft.note.trim().slice(0,140),wrap:draft.wrap,cards:draft.cards.map(({id,src,...c})=>c)};
  try{sessionStorage.setItem("hcp.sealed","1");}catch{}
  try{await art.publish(shellHTML(pack));return;}
  catch(e){try{sessionStorage.removeItem("hcp.sealed");}catch{}const code=e&&e.code;if(code==="conflict")n.textContent="This page changed while you were sealing. Reload it and seal again.";else
    if(["not_writer","not_granted","not_declared","capability_disabled","capability_removed","consent_required"].includes(code)){canWrite=false;armed=false;shareUI();}
    else n.textContent=code==="too_large"?"That pack is too big to save. Remove a card or two and try again.":code==="rate_limited"?"Too many saves in a row. Wait a minute and try again.":"Couldn't seal the pack. Try again in a moment.";}
  b.disabled=false;armed=false;b.textContent="Seal my pack";});

/* ---------- decorate ---------- */
let dc=null,sel=-1;const dcard=$("#dcard");
function drawDeco(){dcard.innerHTML=cardSVG(dc,{sel});$("#d-sel").hidden=sel<0;}
function syncDeco(){$("#d-name").value=dc.name;$("#d-title").value=dc.title;$("#d-zoom").value=dc.pz;
  $("#d-frame").innerHTML=Object.keys(FRAMES).map(k=>`<button data-v="${k}" aria-pressed="${dc.frame===k}">${FRAMES[k].label}</button>`).join("");
  swatches($("#d-color"),COL,dc.color,v=>{dc.color=v;changed();});swatches($("#d-bow"),COL,dc.bow,v=>{dc.bow=v;changed();},true);swatches($("#d-paper"),PAPER,dc.paper,v=>{dc.paper=v;changed();});
  const i=draft.cards.indexOf(dc);$("#deco-h").textContent=`Card ${i+1} of ${draft.cards.length}`;$("#d-next").hidden=draft.cards.length<2;drawDeco();}
function changed(){syncDeco();saveDraft();}
function openDeco(id){dc=draft.cards.find(c=>c.id===id);if(!dc)return;sel=-1;document.body.style.overflow="hidden";$("#deco").hidden=false;$("#deco").scrollTop=0;syncDeco();$("#d-done").focus();}
function closeDeco(){$("#deco").hidden=true;document.body.style.overflow="";renderGrid();renderPackPrev();}
$("#d-tray").innerHTML=Object.keys(STK).map(k=>`<button data-k="${k}" aria-label="Add ${k} sticker"><svg viewBox="-36 -36 72 72">${stkG(k,0,0,0,1)}</svg></button>`).join("");
$("#d-tray").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||dc.stickers.length>=8)return;dc.stickers.push({k:b.dataset.k,x:150+Math.round(Math.random()*60-30),y:200+Math.round(Math.random()*60-30),r:Math.round(Math.random()*20-10),s:1});sel=dc.stickers.length-1;drawDeco();saveDraft();});
$("#d-frame").addEventListener("click",e=>{const b=e.target.closest("button");if(b){dc.frame=b.dataset.v;changed();}});
$("#d-name").addEventListener("input",e=>{dc.name=e.target.value;drawDeco();saveDraft();});
$("#d-title").addEventListener("input",e=>{dc.title=e.target.value;drawDeco();saveDraft();});
$("#d-zoom").addEventListener("input",e=>{dc.pz=clamp(e.target.value,1,3);drawDeco();saveDraft();});
$("#d-sel").addEventListener("click",e=>{const b=e.target.closest("button"),s=dc.stickers[sel];if(!b||!s)return;const a=b.dataset.s;
  if(a==="big")s.s=clamp(s.s+.15,.4,2.6);if(a==="small")s.s=clamp(s.s-.15,.4,2.6);if(a==="ccw")s.r=clamp(s.r-12,-180,180);if(a==="cw")s.r=clamp(s.r+12,-180,180);if(a==="del"){dc.stickers.splice(sel,1);sel=-1;}drawDeco();saveDraft();});
$("#d-rand").addEventListener("click",()=>{randDeco(dc);sel=-1;changed();});
$("#d-next").addEventListener("click",()=>{const i=draft.cards.indexOf(dc);dc=draft.cards[(i+1)%draft.cards.length];sel=-1;syncDeco();});
$("#d-done").addEventListener("click",closeDeco);
$("#deco").addEventListener("pointerdown",e=>{if(e.target===e.currentTarget)closeDeco();});
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#deco").hidden)closeDeco();});
let drag=null;
function svgPt(e){const svg=$("svg",dcard),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse());}
dcard.addEventListener("pointerdown",e=>{const st=e.target.closest(".st"),p=svgPt(e);
  if(st){sel=+st.dataset.i;drawDeco();const s=dc.stickers[sel];drag={t:"s",s,ox:s.x-p.x,oy:s.y-p.y};}
  else if(dc.photo){sel=-1;drawDeco();drag={t:"p",sx:p.x,sy:p.y,px:dc.px,py:dc.py};}else return;
  dcard.setPointerCapture(e.pointerId);e.preventDefault();});
dcard.addEventListener("pointermove",e=>{if(!drag)return;const p=svgPt(e);
  if(drag.t==="s"){const s=drag.s;s.x=clamp(p.x+drag.ox,6,294);s.y=clamp(p.y+drag.oy,6,414);const g=dcard.querySelector(`.st[data-i="${sel}"]`);if(g)g.setAttribute("transform",`translate(${s.x} ${s.y}) rotate(${s.r}) scale(${s.s})`);}
  else{const b=photoBox(dc);if(b.dw>b.W+.5)dc.px=clamp(drag.px-(p.x-drag.sx)/(b.dw-b.W),0,1);if(b.dh>b.H+.5)dc.py=clamp(drag.py-(p.y-drag.sy)/(b.dh-b.H),0,1);const nb2=photoBox(dc),im=dcard.querySelector(".ph");if(im){im.setAttribute("x",nb2.x.toFixed(1));im.setAttribute("y",nb2.y.toFixed(1));}}});
const endDrag=()=>{if(!drag)return;drag=null;drawDeco();saveDraft();};
dcard.addEventListener("pointerup",endDrag);dcard.addEventListener("pointercancel",endDrag);

/* ---------- rip ---------- */
let ripTok=0;
function dots(host,x,y,n,spread,sparks){if(reduce)return;for(let i=0;i<n;i++){const d=document.createElement("span");d.className="dot";const s=sparks?3+Math.random()*4:6+Math.random()*11;d.style.cssText=`width:${s}px;height:${s}px;left:${x}px;top:${y}px;background:${sparks?(i%2?"#fff":"#ffe38a"):(i%6===5?"#f6efe2":COL[CK[i%5]])}`;host.append(d);
  const a=sparks?Math.PI*(.15+Math.random()*.7):Math.random()*Math.PI*2,v=spread*(.4+Math.random()*.6);
  d.animate([{transform:"translate(0,0)",opacity:1},{transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v-(sparks?0:60)}px)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*v*1.2}px,${Math.sin(a)*v+(sparks?30:140)}px)`,opacity:0}],{duration:sparks?380+Math.random()*250:900+Math.random()*600,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>d.remove();}}
function tiltOn(el){el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty("--ry",((x-.5)*16).toFixed(1));el.style.setProperty("--rx",((.5-y)*16).toFixed(1));el.style.setProperty("--mx",(x*100).toFixed(0));el.style.setProperty("--my",(y*100).toFixed(0));});
  el.addEventListener("pointerleave",()=>{el.style.setProperty("--ry",0);el.style.setProperty("--rx",0);});}
const makeBtn=red=>`<a class="btn${red?" red":""}" href="#make">Make your own</a>`;
function ripState(text){ripTok++;$("#stage").hidden=true;const pw=$("#pulls-wrap");pw.hidden=false;pw.innerHTML='<div class="slip state"></div>';pw.firstChild.textContent=text;$("#rip-hint").textContent="";$("#rip-from").textContent="";$("#rip-actions").innerHTML='<a class="btn" href="#">Rip the sample</a>';}
function startRip(pack,kind){const tok=++ripTok,stage=$("#stage"),hint=$("#rip-hint"),acts=$("#rip-actions"),pw=$("#pulls-wrap");
  stage.hidden=false;stage.innerHTML="";pw.hidden=true;pw.innerHTML="";$("#rip-from").textContent=kind==="mine"?"Your pack":"";
  const cards=pack.cards.slice().sort(()=>Math.random()-.5),total=cards.length,foil=Math.floor(Math.random()*total);
  const no=c=>"No. "+String(pack.cards.indexOf(c)+1).padStart(2,"0")+" / "+String(total).padStart(2,"0");
  const stack=document.createElement("div");stack.className="stack";
  const scs=cards.map((c,i)=>{const f=document.createElement("div");f.className="sc";f.style.zIndex=total-i;f.innerHTML=`<div class="card${i===foil?" holo":""}">${cardSVG(c,{no:no(c)})}</div>`;stack.append(f);return f;});
  const flash=document.createElement("div");flash.className="flash";
  const pk=packEl(pack,true);stage.append(stack,pk,flash);
  let p=0,dragging=false,opened=false,cur=0,phase="sealed",lastRip=0;
  const setP=v=>pk.style.setProperty("--p",v.toFixed(3));
  function layout(){scs.forEach((f,i)=>{const d=i-cur;if(d<0)return;f.classList.toggle("far",d>3);f.style.setProperty("--dx",(d?(d%2?5:-4)*Math.min(d,3)/1.5:0)+"px");f.style.setProperty("--dy",Math.min(d,3)*5+"px");f.style.setProperty("--rot",(d?(d%2?2.2:-1.8):0)+"deg");});}
  function ui(){if(tok!==ripTok)return;
    if(phase==="sealed"){hint.textContent="Swipe across the top to rip it open";acts.innerHTML='<button class="btn sm" id="ra">Rip it</button>';$("#ra").onclick=open;}
    else if(phase==="pull"){hint.textContent=`${cur+1} / ${total}`+(cur===foil?" · foil!":"")+(cur===0?" · swipe the card":"");acts.innerHTML=`<button class="btn sm" id="ra">Next</button>`;$("#ra").onclick=()=>fling(cur%2?-1:1,-.2);}
    else{hint.textContent="";acts.innerHTML="";}}
  function arrive(){if(cur===foil){const f=scs[cur];f.classList.remove("shine");void f.offsetWidth;f.classList.add("shine");SFX.chime();buzz([10,40,20]);const r=stage.getBoundingClientRect();dots(stage,r.width/2,r.height*.35,26,200);}}
  function open(){if(opened)return;opened=true;phase="opening";ac();setP(1);gl&&gl.open();pk.classList.remove("tearing");pk.classList.add("open","hands");SFX.pop();buzz(30);hint.textContent="";acts.innerHTML="";
    if(!reduce)flash.animate([{opacity:0,transform:"scale(.3)"},{opacity:1,transform:"scale(1.6)",offset:.25},{opacity:0,transform:"scale(3.2)"}],{duration:650,easing:"ease-out"});
    layout();stack.classList.add("up");
    setTimeout(()=>{gl&&gl.dispose();if(tok!==ripTok)return;pk.remove();phase="pull";ui();arrive();},reduce?50:820);}
  function fling(dirx,diry){if(phase!=="pull")return;const f=scs[cur];f.classList.remove("drag");f.style.setProperty("--dx",dirx*innerWidth*.9+"px");f.style.setProperty("--dy",diry*innerHeight*.6+"px");f.style.setProperty("--rot",dirx*28+"deg");f.classList.add("gone");SFX.swish();buzz(8);cur++;
    if(cur>=total){phase="done";ui();setTimeout(finish,reduce?0:380);}else{layout();ui();setTimeout(()=>{if(tok===ripTok)arrive();},200);}}
  function finish(){if(tok!==ripTok)return;stage.hidden=true;pw.hidden=false;
    const g=document.createElement("div");g.className="pulls";cards.forEach((c,i)=>{const d=document.createElement("div");d.className="card tilt"+(i===foil?" holo":"");d.innerHTML=cardSVG(c,{no:no(c)});tiltOn(d);g.append(d);});pw.append(g);
    if(pack.note&&pack.note.trim()){const n=document.createElement("div");n.className="slip gift";n.textContent=pack.note.trim();pw.append(n);}
    acts.innerHTML=`<button class="btn" id="again">Rip again</button>`+(kind==="mine"?(canSave()?'<a class="btn red" href="#make">Back to my pack</a>':'<a class="btn" href="#try">Back to my pack</a><a class="btn red" href="#make">How to send it</a>'):"");$("#again").onclick=()=>{startRip(pack,kind);window.scrollTo(0,0);};}
  /* swipe cards */
  scs.forEach((f,i)=>{tiltOn(f.firstChild);let s=null;
    f.addEventListener("pointerdown",e=>{if(i!==cur||phase!=="pull")return;s={x:e.clientX,y:e.clientY,t:performance.now()};f.classList.add("drag");try{f.setPointerCapture(e.pointerId);}catch{}});
    f.addEventListener("pointermove",e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;f.style.setProperty("--dx",dx+"px");f.style.setProperty("--dy",dy+"px");f.style.setProperty("--rot",(dx*.06).toFixed(1)+"deg");});
    const end=e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y,dist=Math.hypot(dx,dy),dt=performance.now()-s.t;s=null;f.classList.remove("drag");
      if(dist<8||dist>90||(dist>30&&dist/dt>.6)){const n=dist<8?[i%2?-1:1,-.2]:[dx/dist,dy/dist];fling(n[0]||1,n[1]);}else layout();};
    f.addEventListener("pointerup",end);f.addEventListener("pointercancel",e=>{if(s){s=null;f.classList.remove("drag");layout();}});});
  /* rip the pack */
  const tl=$(".pk-tilt",pk);let gl=null;
  (async()=>{const c0=pack.cards[0],img=await loadImg(pack.cover||(c0&&(c0.src||c0.photo)));await fontsReady;await threeReady();if(tok!==ripTok||opened||dragging||!pk.isConnected)return;gl=glPack(pack,pk,img);if(gl){pk.append(gl.el);pk.classList.add("gl");}})();
  pk.addEventListener("pointermove",e=>{if(opened)return;const r=pk.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(!dragging){gl&&gl.tilt(x,y);pk.classList.add("hands");tl.style.setProperty("--ry",((x-.5)*18).toFixed(1));tl.style.setProperty("--rx",((.5-y)*12).toFixed(1));tl.style.setProperty("--sx",(130-x*160).toFixed(0)+"%");return;}
    const np=clamp(x,0,1);if(np>p){p=np;setP(p);gl&&gl.p(p);tl.style.setProperty("--shake",(Math.random()*3-1.5).toFixed(2));
      if(p-lastRip>.035){lastRip=p;SFX.rip();buzz(4);const sr=stage.getBoundingClientRect();dots(stage,e.clientX-sr.left,r.top-sr.top+r.height*.08,3,46,true);}}
    if(p>.94)open();});
  pk.addEventListener("pointerleave",()=>{if(!dragging&&!opened){gl&&gl.rest();pk.classList.remove("hands");tl.style.setProperty("--ry",0);tl.style.setProperty("--rx",0);}});
  pk.addEventListener("pointerdown",e=>{if(opened)return;ac();dragging=true;pk.classList.remove("back");pk.classList.add("hands","tearing");tl.style.setProperty("--ry",0);tl.style.setProperty("--rx",0);try{pk.setPointerCapture(e.pointerId);}catch{}});
  const up=()=>{if(!dragging)return;dragging=false;tl.style.setProperty("--shake",0);if(opened)return;if(p>.6)open();else{p=0;lastRip=0;pk.classList.add("back");pk.classList.remove("tearing","hands");setP(0);gl&&(gl.p(0),gl.rest());}};
  pk.addEventListener("pointerup",up);pk.addEventListener("pointercancel",up);
  layout();ui();}

shareUI();
let sealed=false;try{sealed=sessionStorage.getItem("hcp.sealed")==="1";sessionStorage.removeItem("hcp.sealed");}catch{}
if(sealed){show("done");$("#top-make").hidden=true;$("#top-back").hidden=true;}else fontsReady.then(route,route);
$("#v-done").addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();const h=a.getAttribute("href").slice(1);if(location.hash.slice(1)===h)route();else location.hash=h;});
})();
