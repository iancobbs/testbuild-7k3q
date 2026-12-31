/* Bangle clickable test prototype. Fake people, fake payments, fake ID check, fake video call. */
(()=>{
'use strict';
const KEY='bangle_proto_v1';
const $=(s,r=document)=>r.querySelector(s);
const clone=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=id=>PEOPLE.find(p=>p.id===id);
/* Founding badge: earned by paying in the first 6 months after launch. Colour = highest level paid for in that window. Permanent. */
const FOUNDING={maya:'violet',jess:'white',priya:'white',dana:'gold',rhea:'gold',diego:'gold',kenji:'holo',theo:'white',andre:'holo'};
const FB_NAME={white:'White',violet:'Violet',gold:'Gold',holo:'Holo'};
const FB_ORDER=['','white','violet','gold','holo'];
const pad5=n=>String(n==null?'':n).padStart(5,'0');
const stub=n=>'B4N6L3-'+pad5(n);
const hashNo=n=>'#'+pad5(n);
const fbHtml=(c,no)=>!c?'':`<span class="fbadge ${c}" role="img" aria-label="Founding member, ${FB_NAME[c]}, ${hashNo(no)}"><i></i><b>${hashNo(no)}</b></span>`;
const fb=id=>{ const p=P(id); return p&&FOUNDING[id]?fbHtml(FOUNDING[id],p.no):''; };
const fbMe=()=>S.foundingTier&&S.showFounding?fbHtml(S.foundingTier,S.me.no||1):'';
const fbChip=id=>{ const p=P(id); return p&&FOUNDING[id]?`<span class="tchip fbchip">Founding member · ${FB_NAME[FOUNDING[id]]}</span>`:''; };
function fbPhoto(c,no){
 if(!c) return '';
 return `<span class="fbphoto ${c}" role="img" aria-label="Founding member, ${FB_NAME[c]}, ${hashNo(no)}"><img src="img/badge-founding-${c}.png" alt=""><b>${hashNo(no)}</b></span>`;
}
const fbPhotoP=id=>FOUNDING[id]?fbPhoto(FOUNDING[id],P(id).no):'';
const fbPhotoMe=()=>S.foundingTier&&S.showFounding?fbPhoto(S.foundingTier,S.me.no||1):'';
function bandSrc(tier,no){ return 'img/bands/'+(tier||'free')+'-'+pad5(no)+'.png'; }
function bandFig(tier,no,alt){
 const t=tierObj(tier)||tierObj('free');
 const src=bandSrc(t.k,no);
 return `<figure class="bandfig"><img class="band" src="${src}" alt="${esc(alt||(t.code+' band, member '+stub(no)))}"><figcaption class="bandno">Member ${stub(no)}</figcaption></figure>`;
}
function syncFounding(){
 const lvl=Math.max(0,Math.min(4,TIER_RANK[S.tier]||0)); const cur=FB_ORDER.indexOf(S.foundingTier||'');
 if(lvl>cur) S.foundingTier=FB_ORDER[lvl];
}
const ROLE={diego:'firefighter',kenji:'emt',jess:'nurse',priya:'doctor',dana:'teacher',theo:'teacher'};

/* ---------- icons ---------- */
const IC={
 back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="M9 5l7 7-7 7"/>',
 phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.500-6 8-6s8 2 8 6"/>',
 sliders:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.400 15a1.650 1.650 0 0 0 .330 1.820l.060.060a2 2 0 1 1-2.830 2.830l-.060-.060a1.650 1.650 0 0 0-1.820-.330 1.650 1.650 0 0 0-1 1.510V21a2 2 0 1 1-4 0v-.090A1.650 1.650 0 0 0 9 19.400a1.650 1.650 0 0 0-1.820.330l-.060.060a2 2 0 1 1-2.830-2.830l.060-.060A1.650 1.650 0 0 0 4.680 15a1.650 1.650 0 0 0-1.510-1H3a2 2 0 1 1 0-4h.090A1.650 1.650 0 0 0 4.600 9a1.650 1.650 0 0 0-.330-1.820l-.060-.060a2 2 0 1 1 2.830-2.830l.060.060A1.650 1.650 0 0 0 9 4.680a1.650 1.650 0 0 0 1-1.510V3a2 2 0 1 1 4 0v.090a1.650 1.650 0 0 0 1 1.510 1.650 1.650 0 0 0 1.820-.330l.060-.060a2 2 0 1 1 2.830 2.830l-.060.060A1.650 1.650 0 0 0 19.400 9a1.650 1.650 0 0 0 1.510 1H21a2 2 0 1 1 0 4h-.090a1.650 1.650 0 0 0-1.510 1z"/>',
 ruler:'<rect x="2.500" y="8" width="19" height="8" rx="1.500"/><path d="M6.500 8v3M10 8v4M13.500 8v3M17 8v4"/>',
 briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
 cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.100 15.900M14.500 14.500L20 20M8.100 8.100L12 12"/>',
 pen:'<path d="M12 20h9"/><path d="M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 moon:'<path d="M21 12.800A9 9 0 1 1 11.200 3a7 7 0 0 0 9.800 9.800z"/>',
 book:'<path d="M4 4.500A2.500 2.500 0 0 1 6.500 2H20v17H6.500A2.500 2.500 0 0 0 4 21.500z"/><path d="M4 19.500A2.500 2.500 0 0 1 6.500 17H20"/>',
 landmark:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-6 10 6z"/>',
 up:'<path d="M6 15l6-6 6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',
 quote:'<path fill="currentColor" stroke="none" d="M4 18v-5.500C4 8.400 6.300 5.600 10 5l.700 1.800C8.400 7.700 7.300 9.300 7.200 11H10v7zm10 0v-5.500C14 8.400 16.300 5.600 20 5l.700 1.800c-2.300.900-3.400 2.500-3.500 4.200H20v7z"/>',
 video:'<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.500l5-3v9l-5-3z"/>',
 vidoff:'<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.500l5-3v9l-5-3zM3 3l18 18"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/>',
 dots:'<circle cx="5" cy="12" r="1.600" fill="currentColor"/><circle cx="12" cy="12" r="1.600" fill="currentColor"/><circle cx="19" cy="12" r="1.600" fill="currentColor"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 star:'<path fill="currentColor" d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.300L12 17.200l-5.600 3 1.200-6.300L3 9.600l6.300-.8z"/>',
 undo:'<path d="M4 9v5h5"/><path d="M5.200 14A8 8 0 1 0 7.500 7"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
 bolt:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M5.300 18.700l1.800-1.800M16.900 7.100l1.800-1.800"/>',
 home:'<path d="M4 11l8-7 8 7v9H4z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 send:'<path fill="currentColor" d="M3 11l18-8-8 18-2-8z"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500V16h8v-2.500A6 6 0 0 0 12 3z"/>',
 camera:'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.500" r="3.500"/><path d="M8 7l1.500-3h5L16 7"/>',
 mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 micoff:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M3 3l18 18"/>',
 eyeoff:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>',
 hang:'<path d="M3 15c5-5 13-5 18 0l-3 3-3-2v-3c-3-1-6-1-6 0v3l-3 2z"/>',
 bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
 pin:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
 users:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-5.500 6.500-5.500s6.500 2 6.500 5.500M16 5a3.500 3.500 0 0 1 0 6.500M18 15c2 .8 3.500 2.500 3.500 5"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 fav:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
};
const svg=(n,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra} aria-hidden="true">${IC[n]||''}</svg>`;
const vb=()=>`<span class="vbadge" aria-label="Verified">${svg('check','stroke-width="3"')}</span>`;

/* ---------- state ---------- */
const defState=()=>({
 v:1,seenIntro:false,signedUp:false,phone:'(313) 555-0142',tier:'free',accent:'violet',welcomed:false,
 me:clone(ME_DEFAULT),filt:clone(FILTER_DEFAULT),
 likesToday:0,liked:[],passed:['jess','hannah'],matches:['diego','kenji','nia','leo','andre'],hist:[],
 /* Last Call demo seeds: times are set when the state is first made */
 passAt:{jess:Date.now()-26*36e5,hannah:Date.now()-5*36e5},closedAt:{nia:Date.now()-30*36e5,leo:Date.now()-55*36e5,andre:Date.now()-20*36e5},closedBy:{nia:'me',leo:'auto',andre:'them'},lcGone:[],lcTab:'closed',
 chats:{
  diego:[{f:'diego',t:'Hey Marc. Saw you\'re a first responder too. Long week?',at:'Tue'},{f:'me',t:'Ha, yes. Three doubles. Hi Diego.',at:'Tue'},{f:'diego',t:'Rough. Want to grab tacos Sunday?',at:'Tue'},{f:'me',t:'Sunday works. Somewhere public and bright.',at:'Tue',seen:true},{f:'diego',k:'sens',at:'Tue'}],
  kenji:[{f:'kenji',t:'Hey! There is a ramen spot in Midtown I have been wanting to try. You in?',at:'9:12 PM'}],
  nia:[{f:'nia',t:'Hi Marc! Your pancake photo made me laugh.',at:'Mon'},{f:'me',t:'Ha, thank you. They were good pancakes.',at:'Mon'},{f:'me',k:'sys',t:'Kind goodbye sent'}],
  leo:[{f:'leo',t:'Hey, how is your week going?',at:'Sun'},{f:'me',k:'sys',t:'Chat closed after 14 quiet days'}],
  andre:[{f:'me',t:'Hey Andre, nice to match.',at:'Mon'},{f:'andre',k:'sys',t:'Andre closed the chat'}]},
 unread:{kenji:1},closed:['nia','leo','andre'],blocked:[],reports:[],
 bal:{standouts:0,boosts:0,spotlights:0,openers:0},weeklyStandout:1,foundingTier:'',showFounding:true,so:{day:'',sig:'',ids:[]},soAct:{},adFree:false,adFreeDays:0,
 notify:{outTonight:false,double:false,events:false,group:false},
 account:{signedIn:true,provider:'Phone number',idNum:1,linked:['Phone number'],everSignedIn:false},
 statements:[
  {id:'s1',name:'Jordan P.',v:true,rel:'Best friend',when:'Joined with your link · 2 days ago',text:'Best dad I know. He\'ll talk your ear off about tacos, then quietly fix whatever you were stressing about.',state:'pending'},
  {id:'s2',name:'Keisha W.',v:true,rel:'Friend',when:'Friend',text:'Marc is the friend who shows up with soup when you\'re sick. Fair warning: he will bring up pancakes within five minutes.',state:'shown'},
  {id:'s3',name:'Sam T.',v:true,rel:'Coworker',when:'Coworker',text:'Calmest person in the ER and the first to cover a shift. Terrible at karaoke, great at cheering you on.',state:'shown'}],
 haptics:true,incognito:false,showOnline:false,showBand:false,qrBand:true,checkin:true,ai:false,aiMsgs:[],
 trusted:[{n:'Dana R.',r:'Sister'},{n:'Tony M.',r:'Brother'},{n:'Keisha W.',r:'Close friend'}],
 openedPhotoTip:false,shownDateShared:false,likesFilter:'All',
 /* Free day extras (Dec 8 2026): timestamps they run until, plus extra likes for one day */
 dayPass:{likesDay:'',likes:0,wly:0,filters:0},aiMode:'',aiStep:0,
 acctStatus:{status:'active',breakLen:'',breakUntil:0,awayNote:'',pausedAt:0,pausePaidBand:false}
});
let S;
function deepMerge(base,over){
 if(over===undefined||over===null) return base;
 if(Array.isArray(base)||typeof base!=='object') return over;
 const out={...base};
 for(const k of Object.keys(over)){ out[k]= (k in base && base[k] && typeof base[k]==='object' && !Array.isArray(base[k]) && typeof over[k]==='object' && over[k]!==null && !Array.isArray(over[k])) ? deepMerge(base[k],over[k]) : over[k]; }
 return out;
}
function load(){ try{ const j=JSON.parse(localStorage.getItem(KEY)); S=j?deepMerge(defState(),j):defState(); }catch(e){ S=defState(); } meFavs(); migrate(); migrateFrontDoor(); if(S.signedUp) syncFounding(); }
/* Dec 19 2026: sign-in is the front door. Older test-build saves that already finished sign-up become signed in with their phone number. */
function migrateFrontDoor(){
 const a=S.account=S.account||{};
 if(!Array.isArray(a.linked)) a.linked=a.signedIn&&a.provider?[a.provider]:[];
 if(S.signedUp&&!a.everSignedIn){ a.signedIn=true; a.provider=a.provider||'Phone number'; if(!a.linked.length) a.linked=[a.provider]; a.everSignedIn=true; }
 if(S.signedUp&&!a.signedIn){ S.signedUp=false; }
 }
/* 05b: move answers saved by older test builds onto the new height, body type and order fields */
/* v=33 (Dec 27 2026): only Band and Basics stay locked at the top; About me, Background, Lifestyle, Family and future and Interests can be moved too. */
const ORDER_KEYS=['about','background','lifestyle','family','interests','prompts','voice','poll','dates','flags','favs','plan','friends'];
const ORDER_NEW33=['about','background','lifestyle','family','interests'];
const ORDER_NAMES={about:'About me',background:'Background',lifestyle:'Lifestyle',family:'Family and future',interests:'Interests',prompts:'Prompts',voice:'Voice prompt',poll:'Poll',dates:'Date ideas',flags:'Green and red flags',favs:'My Favorites',plan:'My 5-year plan',friends:'From friends'};
const OLD_H={'Under 5\'4"':[55,63,62],'5\'4" to 5\'8"':[64,68,66],'5\'8" to 6\'0"':[68,72,71],'Over 6\'0"':[72,84,74]};
function migrate(){
 const m=S.me, f=m.f;
 if(!m.gender) m.gender='man';
 if(f.height!=null&&hInches(f.height)==null){ if(OLD_H[f.height]) f.height=hLabel(OLD_H[f.height][2]); else delete f.height; }
 if(f.body&&BODY_OLD[f.body]) f.body=BODY_OLD[f.body];
 if(f.body&&!bodySet(m.gender).includes(f.body)) delete f.body;
 const h=S.filt.f.height;
 if(h&&(h.min==null||h.max==null)){ const vs=(h.vals||[]).filter(v=>OLD_H[v]); S.filt.f.height={mode:vs.length?h.mode:'any',min:vs.length?Math.min(...vs.map(v=>OLD_H[v][0])):64,max:vs.length?Math.max(...vs.map(v=>OLD_H[v][1])):72,vals:[]}; }
 const b=S.filt.f.body; if(b&&Array.isArray(b.vals)){ b.vals=[...new Set(b.vals.map(v=>BODY_OLD[v]||v))].filter(v=>BODY_ALL.includes(v)); if(!b.vals.length) b.mode='any'; }
 if(!m.captions||typeof m.captions!=='object') m.captions={};
 if(!Array.isArray(m.order)) m.order=ORDER_KEYS.slice();
 if(f.politics&&!FBY.politics.opts.includes(f.politics)) delete f.politics;
 m.order=m.order.filter((k,i,a)=>ORDER_KEYS.includes(k)&&a.indexOf(k)===i);
 /* older saves only ordered the 8 add-on sections: put the newly movable sections in front, in their old top-of-profile order */
 if(!ORDER_NEW33.some(k=>m.order.includes(k))) m.order=ORDER_NEW33.concat(m.order);
 ORDER_KEYS.forEach(k=>{ if(!m.order.includes(k)) m.order.push(k); });
 (S.statements||[]).forEach(st=>{ if(!st.rel&&['Best friend','Friend','Family','Coworker','Roommate'].includes(st.when)) st.rel=st.when; });
 if(!S.dayPass) S.dayPass={likesDay:'',likes:0,wly:0,filters:0};
}
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} try{ if(typeof scheduleLiveSync==='function') scheduleLiveSync(); }catch(e){} }
const rank=()=>TIER_RANK[S.tier]||0;
const isVer=()=>rank()>=1;
const isPaid=()=>rank()>=2;
/* Free day extras and the free "Looking for" filter (Dec 8 2026) */
const FREE_FILTERS=['looking'];
const passOn=k=>((S.dayPass||{})[k]||0)>Date.now();
const canF=k=>FREE_FILTERS.includes(k)||isVer()||passOn('filters');
const canWho=()=>isVer()||passOn('wly');
const likeCap=()=>25+((S.dayPass&&S.dayPass.likesDay===new Date().toDateString())?(S.dayPass.likes||0):0);
const hoursLeft=k=>Math.max(1,Math.ceil((((S.dayPass||{})[k]||0)-Date.now())/36e5));
const tierObj=k=>TIERS.find(t=>t.k===(k||S.tier));

/* ---------- accent ---------- */
function applyAccent(){
 const a=ACCENTS.find(x=>x.k===S.accent)||ACCENTS[0];
 const r=document.documentElement.style;
 const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(',');
 r.setProperty('--acc',a.c);r.setProperty('--acc-d',a.d);r.setProperty('--acc-on',a.on);
 r.setProperty('--acc-t',a.k==='yellow'?'#8A6A00':a.k==='black'?'#181818':a.c);
 r.setProperty('--acc-soft',`rgba(${rgb(a.c)},.10)`);r.setProperty('--acc-soft2',`rgba(${rgb(a.c)},.20)`);r.setProperty('--acc-glow',`rgba(${rgb(a.c)},.35)`);
 const tc=document.getElementById('themeColor'); if(tc) tc.content='#FAF9FD';
 const ic=document.querySelectorAll('link[rel=icon],link[rel=apple-touch-icon]'); ic.forEach(l=>l.href='img/icon-'+a.k+'.png');
}
const accIcon=()=>'img/icon-'+S.accent+'.png';

/* ---------- haptics, toast, sheets ---------- */
function vibe(p){ if(S&&S.haptics&&navigator.vibrate){ try{navigator.vibrate(p);}catch(e){} } }
const layer=()=>document.getElementById('layer');
function lw(){ let w=$('#layer .lw'); if(!w){ layer().innerHTML='<div class="lw"></div>'; w=$('#layer .lw'); } return w; }
let toastTimer=null;
function toast(msg,opt={}){
 const w=lw(); const old=$('.toast',w); if(old) old.remove(); clearTimeout(toastTimer);
 const ms=opt.ms||Math.min(5000,Math.max(2600,String(msg).length*50)); const d=document.createElement('div');
 d.className='toast'+(tabsVisible()?'':' notab'); d.setAttribute('role','status');
 d.innerHTML=`<span>${esc(msg)}</span>${opt.action?`<button data-toast-act>${esc(opt.action)}</button>`:''}${opt.bar?`<i class="bar" style="animation-duration:${ms}ms"></i>`:''}`;
 w.appendChild(d);
 const b=$('[data-toast-act]',d); if(b) b.onclick=()=>{ d.remove(); clearTimeout(toastTimer); opt.fn&&opt.fn(); };
 toastTimer=setTimeout(()=>{ d.classList.add('out36'); setTimeout(()=>d.remove(),160); opt.done&&opt.done(); },ms);
}
let sheetOpen=false, afterBack=null;
function openSheet(html,opt={}){
 closeSheetNow();
 const w=lw();
 const bg=document.createElement('div'); bg.className='sbg'; bg.dataset.a='sheetclose';
 const sh=document.createElement('div'); sh.className='sheet'; sh.setAttribute('role','dialog'); sh.setAttribute('aria-modal','true');
 sh.innerHTML='<div class="grab"></div>'+html;
 w.appendChild(bg); w.appendChild(sh); sheetOpen=true;
 history.pushState({sheet:1},'');
 const f=$('textarea,input',sh); if(f&&opt.focus) setTimeout(()=>f.focus(),250);
}
function closeSheetNow(){ const w=$('#layer .lw'); if(!w) return; $$('.sbg,.sheet',w).forEach(e=>e.remove()); sheetOpen=false; }
function closeSheet(cb){
 if(!sheetOpen){ cb&&cb(); return; }
 afterBack=cb||null; history.back();
}
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));

/* ---------- filter engine ---------- */
const GMAP={Women:'woman',Men:'man'};
/* ---------- favorites ---------- */
function meFavs(){
 if(!S.me.favs) S.me.favs=emptyFavs();
 FAV_KEYS.forEach(k=>{ if(!Array.isArray(S.me.favs[k])) S.me.favs[k]=[]; });
 if(!Array.isArray(S.me.causes)) S.me.causes=[];
 if(!Array.isArray(S.me.dateIdeas)) S.me.dateIdeas=S.me.date?[S.me.date]:[];
 return S.me.favs;
}
function personFavs(p,isMe){ return isMe?meFavs():((p&&p.favs)||emptyFavs()); }
function favItem(k,id){ return (FAV_BY[k]||{})[id]; }
function bothTxt(k,it){
 if(!it) return '';
 if(k==='teams') return "You're both "+(it.short||it.name)+" fans";
 if(k==='artists') return 'You both like '+it.name;
 if(k==='songs') return 'You both have '+it.name+' on your profile';
 if(k==='movies') return 'You both love '+it.name;
 if(k==='shows') return "You're both watching "+it.name;
 if(k==='books') return "You're both reading "+it.name;
 if(k==='games') return 'You both play '+it.name;
 return 'You both like '+it.name;
}
function favOverlaps(p){
 if(!p||p.id==null) return [];
 const me=meFavs(), out=[];
 FAV_CATS.forEach(c=>{
  const have=new Set(me[c.k]||[]);
  (p.favs&&p.favs[c.k]||[]).forEach(id=>{ if(have.has(id)&&favItem(c.k,id)) out.push({k:c.k,id,it:favItem(c.k,id),txt:bothTxt(c.k,favItem(c.k,id))}); });
 });
 return out;
}
function favArt(it,play=''){
 const icon=it.icon||'book', color=it.color||'#1a1624';
 return `<span class="favart favswatch" style="background:${color}">${play}<img class="favico" src="img/fav/icons/${icon}.svg" alt=""></span>`;
}
function favTile(k,it,opts={}){
 if(!it) return '';
 const play=opts.play?`<span class="favplay" aria-hidden="true">▶</span>`:'';
 const by=it.by?`<span class="by">${esc(it.by)}</span>`:'';
 const tag=opts.btn?'button':'div';
 const act=opts.act?` data-a="${opts.act}" data-v="${opts.v||(k+'|'+it.id)}"`:'';
 const aria=opts.aria?` aria-label="${esc(opts.aria)}"`:'';
 return `<${tag} class="favtile"${act}${aria}>${favArt(it,play)}<span class="nm">${esc(it.name)}</span>${by}</${tag}>`;
}
function favRow(k,ids,opts={}){
 const items=(ids||[]).map(id=>favItem(k,id)).filter(Boolean);
 if(!items.length) return '';
 return `<div class="favrow">${items.map((it,i)=>favTile(k,it,{play:opts.play&&k==='songs'&&i===0,act:opts.play&&k==='songs'&&i===0?'playSong':opts.act,v:opts.play&&k==='songs'&&i===0?it.id:undefined,aria:opts.play&&k==='songs'&&i===0?'Play a short preview of '+it.name:undefined,btn:opts.play&&k==='songs'&&i===0})).join('')}</div>`;
}
function favProfileBlock(p,isMe){
 const favs=personFavs(p,isMe);
 const causes=isMe?(S.me.causes||[]):(p.causes||[]);
 const rows=FAV_CATS.map(c=>{
  const ids=favs[c.k]||[];
  if(!ids.length) return '';
  return `<div class="favcat"><div class="favcat-h">${esc(c.label)}</div>${favRow(c.k,ids,{play:true})}</div>`;
 }).join('');
 if(!rows && !causes.length) return '';
 const both=(!isMe)?favOverlaps(p):[];
 const bothH=both.length?`<div class="chips bothlike" style="margin:0 0 10px">${both.map(x=>`<span class="chip g">${esc(x.txt)}</span>`).join('')}</div>`:'';
 const causeH=causes.length?`<div class="favcat"><div class="favcat-h">Causes I care about</div><div class="chips">${causes.map(c=>`<span class="chip n">${esc(c)}</span>`).join('')}</div></div>`:'';
 return `<section class="psec card favcard favsm">${sech('🎵','My Favorites')}${bothH}${rows}${causeH}</section>`;
}
const genderOk=p=>{ const want=S.filt.interestedIn.vals; return !(want.length && !want.includes('Everyone') && !want.some(w=>GMAP[w]===p.gender)); };
const ageOk=p=>p.age>=S.filt.age.min && (S.filt.age.max>=60||p.age<=S.filt.age.max);
const distOk=p=>S.filt.dist.max>=100||p.dist<=S.filt.dist.max;
/* is this field filter switched on? (height uses a range, the rest use picked answers) */
function fActive(k,c){ if(!c||c.mode==='any') return false; if(k==='height') return !((c.min==null||c.min<=H_MIN)&&(c.max==null||c.max>=H_MAX)); return !!(c.vals&&c.vals.length); }
function fieldOk(p,k,c){
 const v=p.f[k];
 if(k==='height'){ const hi=hInches(v); return hi!=null && (c.min<=H_MIN||hi>=c.min) && (c.max>=H_MAX||hi<=c.max); }
 return Array.isArray(v)?v.some(x=>c.vals.includes(x)):(v!==undefined && c.vals.includes(v));
}
function evalP(p){
 const F=S.filt, ver=isVer(); let pref=0,deal=0,hidden=false;
 if(!genderOk(p)) hidden=true;
 const miss=(mode,ok,locked)=>{ if(ok||mode==='any') return; if(mode==='pref') pref++; else if(mode==='deal'){deal++; if(!locked) hidden=true;} };
 miss(F.age.mode, ageOk(p), false);
 miss(F.dist.mode, distOk(p), false);
 for(const k in F.f){
  const c=F.f[k]; if(!fActive(k,c)) continue;
  miss(c.mode,fieldOk(p,k,c),!canF(k));
 }
 if(ver && F.likely && !p.reply) hidden=true;
 if(ver && F.verifiedOnly && !personBadge(p)) hidden=true;
 if(S.blocked.includes(p.id)) hidden=true;
 const bonus=Math.min(8, favOverlaps(p).length*2);
 return {hidden,score:Math.min(99,Math.max(40,100-8*pref-12*deal)+bonus),pref,deal,bonus};
}
const poolCount=()=>PEOPLE.filter(p=>!evalP(p).hidden).length;
/* No-matches helper (item 13): name the dealbreakers hiding the most people */
function hiders(){
 const F=S.filt, base=PEOPLE.filter(p=>!S.blocked.includes(p.id)&&genderOk(p)), out=[];
 const test=(k,label,fails)=>{ const n=base.filter(fails).length; if(n) out.push({k,label,n}); };
 if(F.age.mode==='deal') test('age','Age',p=>!ageOk(p));
 if(F.dist.mode==='deal') test('dist','Distance',p=>!distOk(p));
 for(const k in F.f){ const c=F.f[k]; if(!fActive(k,c)||c.mode!=='deal'||!canF(k)) continue; test(k,FBY[k].label,p=>!fieldOk(p,k,c)); }
 return out.sort((a,b)=>b.n-a.n);
}
function hiderHTML(){
 const h=hiders().slice(0,2);
 if(!h.length) return `<div class="hider"><span>${PEOPLE.some(p=>!S.blocked.includes(p.id)&&genderOk(p))?'Your Age and Distance settings leave no one right now. Try widening one.':'No one in this test build fits your Interested in setting.'}</span></div>`;
 return h.map(x=>`<div class="hider"><span>Your <b>${esc(x.label)}</b> dealbreaker hides ${x.n} ${x.n===1?'person':'people'}.</span><button class="btn sm" data-a="makePref" data-v="${x.k}">Make it a Preference</button></div>`).join('');
}
function deck(){
 return PEOPLE.filter(p=>!S.liked.includes(p.id)&&!S.passed.includes(p.id)&&!S.matches.includes(p.id)&&!S.blocked.includes(p.id)&&!(S.closed||[]).includes(p.id))
  .map((p,i)=>({p,i,e:evalP(p)})).filter(x=>!x.e.hidden)
  .sort((a,b)=>b.e.score-a.e.score||a.i-b.i).map(x=>x.p);
}
const likers=()=>PEOPLE.filter(p=>p.likesYou&&!S.liked.includes(p.id)&&!S.passed.includes(p.id)&&!S.matches.includes(p.id)&&!S.blocked.includes(p.id));
const standoutBal=()=>S.weeklyStandout+S.bal.standouts;

/* ---------- profile helpers ---------- */
function visibleFields(f,sec){ return FIELDS.filter(x=>x.sec===sec&&(!x.showIf||x.showIf(f))); }
const filled=(f,x)=>{ const v=f[x.k]; return Array.isArray(v)?v.length>0:(v!==undefined&&v!==null&&String(v).trim()!==''); };
function secProgress(k){
 const m=S.me;
 if(k==='interests') return [Math.min(m.interests.length,10),10];
 if(k==='favorites'){ meFavs(); const filled=FAV_KEYS.filter(k=>S.me.favs[k]&&S.me.favs[k].length).length+(S.me.causes&&S.me.causes.length?1:0); return [filled,FAV_KEYS.length+1]; }
 if(k==='addons'){ const a=[m.bio,m.plan,m.prompts&&m.prompts.some(x=>x[1]),m.green&&m.green.length,m.red&&m.red.length,(m.dateIdeas&&m.dateIdeas.some(x=>x&&x.trim()))||m.date,m.voice&&m.voice.prompt,m.poll&&m.poll.q]; return [a.filter(Boolean).length,a.length]; }
 const fl=visibleFields(m.f,k); return [fl.filter(x=>filled(m.f,x)).length,fl.length];
}
function completePct(){
 let d=0,t=0; SECTIONS.forEach(s=>{const [a,b]=secProgress(s.k); d+=a; t+=b;});
 const ph=Math.min(S.me.photos.length,6); d+=ph; t+=6;
 return Math.round(100*d/t);
}
function chipsFor(f,keys){
 const out=[]; keys.forEach(k=>{ const fd=FBY[k]; if(!fd||(fd.showIf&&!fd.showIf(f))||!filled(f,fd)) return; const v=f[k]; (Array.isArray(v)?v:[v]).forEach(x=>out.push(fd.chip?fd.chip(x):fd.label+': '+x)); });
 return out;
}
const KEYGROUPS={
 'Family and future':['kids','babyTl','looking','marriage','marriageTl','workSchedule','relocate','longDistance','money','living','pets'],
 'Lifestyle':['drinking','smoking','workout','diet','sleep','social','weekends','travel','cooking'],
 'Basics':['height','body','eyes','hair','tattoos','zodiac','hometown'],
 'Background':['education','languages','religion','howReligious','politics'],
};
const tierChip=(p)=>{
 const t=p.verified?p.tier:'free';
 if(t==='free') return `<span class="tchip free">Not verified</span>`;
 const label=TIER_CHIP[t]; return `<span class="tchip ${t}">${svg('check','stroke-width="3"')}${label}</span>`;
};
const miles=d=>d<=1?'1 mile away':d+' miles away';
const timeNow=()=>{const d=new Date();let h=d.getHours(),m=d.getMinutes();const ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+ap;};
const photoCrops=['center 18%','center 8%','center 40%'];
const bgPhoto=(p,i=0)=>{ if(p.livePhotos&&p.livePhotos.length){ return 'background-image:url('+p.livePhotos[i%p.livePhotos.length]+');background-size:cover;background-position:center 20%'; } const sizes=['cover','auto 150%','auto 112%']; const pos=['center 20%','50% 12%','50% 50%']; return `background-image:url(${p.photo});background-size:${sizes[i%3]};background-position:${pos[i%3]}`; };
const avStyle=(p)=>`background-image:url(${p.photo})`;
const meAv=()=>`background-image:url(${photoUrl(S.me.photos[0]||'marcus')})`;
const photoUrl=n=>{ n=String(n||'marcus'); if(n.startsWith('data:image/')) return n; const up=S.me.photoData&&S.me.photoData[n]; if(up) return up; if(n.startsWith('up-')) return 'img/icon-violet.png'; return 'img/'+n+'.jpg'; };

/* ---------- small view helpers ---------- */
const back=(to,right='')=>`<div class="top"><button class="ibtn" data-a="back" data-v="${to}" aria-label="Back">${svg('back')}</button>`;
const topbar=(title,to,right='')=>`<div class="top"><button class="ibtn" data-a="back" data-v="${to}" aria-label="Back">${svg('back')}</button><h1>${esc(title)}</h1>${right}</div>`;
const tog=(on,a,v='',lock=false,label='')=>`<button class="tog${on?' on':''}${lock?' lock':''}" role="switch" aria-checked="${on?'true':'false'}" aria-label="${esc(label)}" data-a="${a}" data-v="${esc(v)}"></button>`;
const li=(t,s,right,a,v,chev=true)=>`<button class="li" data-a="${a}" data-v="${esc(v)}"><span class="t">${t}${s?`<span class="s">${s}</span>`:''}</span>${right||''}${chev?svg('chev','class="chev"'):''}</button>`;
const modeLabel={any:'Any',pref:'Preference',deal:'Dealbreaker'};
const modePill=m=>`<span class="mode ${m}">${modeLabel[m]}</span>`;
const testBanner=()=>`<div class="banner">TEST MODE · nothing is charged. No real payments or ID checks in this build.</div>`;
function lockSheet(title,body,btn='Get Verified for $1',to='#/verify'){
 openSheet(`<h2>${esc(title)}</h2><p class="sub" style="margin:4px 0 16px">${body}</p><button class="btn" data-a="sheetgo" data-v="${to}">${esc(btn)}</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`);
}

/* ---------- screens ---------- */
const SCR={};
const SAMPLE_TAB={discover:1,explore:1,likes:1,chats:1,me:1,shop:1,safety:1};

SCR.intro=(a,q)=>{
 const n=+a[0]||1;
 const next=n<3?'#/intro/'+(n+1)+(q.r?'?r=1':''):'#/howto'+(q.r?'?r=1':'?first=1');
 const inner=n===1?`<img class="l1" src="img/sha-logo.webp" alt="Steady Hand Apps"><div class="sha-url">SteadyHandApps.com</div>`:n===2?`<img class="l2" src="img/wrist-stamp.png" alt="Wrist Stamp">`:`<img class="icn" src="${accIcon()}" alt="Bangle logo"><div class="brand">Bangle</div>`;
 return {dark:true,tab:null,html:`<div class="intro${n===3?' bg3':''}" data-a="replace" data-v="${next}" role="button" tabindex="0" aria-label="Tap to skip">${inner}<div class="sk">TAP TO SKIP</div></div>`,
  after(){ const ms=n===3?2400:2300; timer(()=>{ const e=$('#view .intro'); if(e) e.classList.add('out36'); },ms-350); timer(()=>replaceHash(next),ms); }};
};


/* ---------- Style 3 Body-Type Visual Picker helpers ---------- */
const bodySlug=lbl=>String(lbl||'').toLowerCase().trim().replace(/\s+/g,'-');
const bodyImgSrc=(sex,lbl)=>'assets/body-types/'+(sex==='women'?'women':'men')+'/'+bodySlug(lbl)+'.png';
function bodyGridHtml({sex,opts,selected,multi,action,fieldKey}){
 const selArr=Array.isArray(selected)?selected:(selected?[selected]:[]);
 return `<div class="bt-grid" role="${multi?'group':'radiogroup'}" aria-label="Body type">${opts.map(o=>{
  const on=selArr.includes(o);
  return `<button type="button" class="bt-card${on?' sel':''}" role="${multi?'checkbox':'radio'}" aria-checked="${on}" data-a="${action}" data-v="${fieldKey}|${esc(o)}">${on?`<span class="bt-chk" aria-hidden="true">${svg('check','stroke-width="3"')}</span>`:''}<img class="bt-img" src="${bodyImgSrc(sex,o)}" alt="${esc(o)}" loading="lazy"><span class="bt-lbl">${esc(o)}</span></button>`;
 }).join('')}</div>`;
}

/* ---------- Official Sign-in Button Stack (Apple, Google, Steady Hand ID) ---------- */
const APPLE_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.48c-.02-2.01 1.64-2.98 1.72-3.03-.94-1.37-2.4-1.56-2.91-1.58-1.24-.13-2.42.73-3.05.73-.63 0-1.6-.71-2.63-.69-1.35.02-2.6.79-3.3 2-.14.24-1.42 2.47-.34 5.93.53 1.68 1.48 3.57 2.54 3.5 1.01-.04 1.4-.66 2.63-.66 1.22 0 1.57.66 2.64.64 1.09-.02 1.78-1.69 2.45-2.67.77-1.13 1.09-2.22 1.11-2.28-.02-.01-2.13-.82-2.16-3.25zM14.35 6.46c.56-.68.94-1.62.84-2.56-.81.03-1.8.54-2.38 1.22-.52.6-.98 1.56-.85 2.48.91.07 1.83-.46 2.39-1.14z"/></svg>';
const GOOGLE_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.3z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.5l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.9v2.6C4.6 19.7 8 22 12 22z"/><path fill="#FBBC05" d="M6.2 13.7c-.2-.6-.3-1.2-.3-1.7s.1-1.1.3-1.7V7.7H2.9C2.3 9 2 10.5 2 12s.3 3 .9 4.3l3.3-2.6z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 3 14.7 2 12 2 8 2 4.6 4.3 2.9 7.7l3.3 2.6C7 7.8 9.3 6 12 6z"/></svg>';
const X_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L1.6 2H8l4.4 5.9L18.9 2zm-1.1 18.1h1.7L7.1 3.8H5.3l12.5 16.3z"/></svg>';
function authStackHtml(actionName){
 return `<div class="auth-stack">
  <button type="button" class="auth-btn auth-btn-apple" data-a="${actionName}" data-v="Apple">${APPLE_SVG}<span>Sign in with Apple</span></button>
  <button type="button" class="auth-btn auth-btn-google" data-a="${actionName}" data-v="Google">${GOOGLE_SVG}<span>Sign in with Google</span></button>
  <button type="button" class="auth-btn auth-btn-x" data-a="${actionName}" data-v="X">${X_SVG}<span>Sign in with X</span></button>
  <button type="button" class="shid-btn" data-a="${actionName}" data-v="Steady Hand ID"><img class="shid-btn__icon" src="assets/shid/sha-id-hand-white.svg" alt="" aria-hidden="true"><span>Sign in with Steady Hand ID</span></button>
 </div>`;
}

SCR.signup=(a,q)=>({tab:null,html:frontSignInHtml(q)});

SCR.verify=()=>({tab:null,html:''}); /* filled in by the Didit flow below */

/* --- discover --- */
let cardHTML=(p,e,i)=>{
 const pi=photoIdx[p.id]||0;
 return `<div class="pcard" data-id="${p.id}" data-i="${i}" style="z-index:${10-i}">
 <div class="ph" style="${bgPhoto(p,pi)}"></div><div class="shade"></div>
 <div class="bars">${(p.livePhotos&&p.livePhotos.length?p.livePhotos.map((_,k)=>k):[0,1,2]).map(k=>`<i class="${k===pi?'on':''}"></i>`).join('')}</div>
 ${fbPhotoP(p.id)}
 <div class="tr">${e.score}% match</div>
 <div class="stamp like">LIKE</div><div class="stamp nope">PASS</div>
 <div class="info"><div class="nm">${esc(p.name)}, ${p.age} ${p.verified?vb():''}</div>
  ${p.nick?`<div class="go">goes by ${esc(p.nick)}</div>`:''}<div class="loc">${svg('pin','style="display:inline;width:14px;height:14px;vertical-align:-2px"')} ${esc(p.city)}${p.live?'':' · '+miles(p.dist)}</div>
  <div class="chips">${p.reply?`<span class="chip g">${svg('chat','style="width:12px;height:12px"')} Likely to reply</span>`:''}<span class="chip">Looking for: ${esc(lc((p.f.looking||'Long-term').split(',')[0]))}</span>${p.interests.slice(0,3).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div></div>
 </div>`;
};
const photoIdx={};
function discoverShell(tab){
 return `<div id="discover">${statusBanner('disc')}<div class="dtop"><img class="logo" src="${accIcon()}" alt="Bangle"><div class="dseg" role="tablist"><a href="#/discover" class="${tab==='d'?'on':''}" role="tab" aria-selected="${tab==='d'}">Swipe</a><a href="#/explore" class="${tab==='x'?'on':''}" role="tab" aria-selected="${tab==='x'}">Explore${tab==='x'||allNotified()?'':'<i class="nd"></i>'}</a></div><div class="sp"></div><button class="ibtn w" data-a="go" data-v="#/filters" aria-label="Filters">${svg('sliders')}</button></div>`;
}
const allNotified=()=>S.notify.outTonight&&S.notify.double&&S.notify.events&&S.notify.group;
SCR.discover=()=>({tab:'discover',html:discoverShell('d')+'<h1 class="vh36">Discover</h1>'+`<div id="deckwrap"><div id="deck"></div></div><div class="likesleft" id="ll"></div>
 ${actRow({discover:true,undoDis:true,undoA:'undo',passA:'swipeBtn',likeA:'swipeBtn'})}</div>`,
 after(){renderDeck();}});

let busy=false;
function renderDeck(){
 const el=$('#deck'); if(!el) return;
 const d=deck();
 const ll=$('#ll'); if(ll) ll.textContent= !isVer()? `Free: ${Math.max(0,likeCap()-S.likesToday)} of ${likeCap()} likes left today` : '';
 const un=$('#undoBtn'); if(un) un.classList.toggle('dis',!S.hist.length);
 const prof=$('#profBtn');
 const sobd=$('#sobd'); if(sobd){ if(!isVer()) sobd.textContent='Verified'; else { const n=standoutBal(); sobd.textContent=n>0?(S.weeklyStandout>0?S.weeklyStandout+' free':n+' left'):'Get more'; } }
 if(!d.length){
  el.innerHTML=`<div class="empty"><div class="em" aria-hidden="true">🎉</div><h2>${poolCount()===0?'No matches for these filters':"You've seen everyone for now"}</h2>${poolCount()===0?`<p>No one matches your filters right now.</p><div class="hiders">${hiderHTML()}</div>`:'<p>Check back soon, or bring the test people back.</p>'}<button class="btn sm" style="margin:14px auto 0" data-a="go" data-v="#/filters">Change filters</button><button class="btn sec sm" style="margin:10px auto 0" data-a="resetDeck">Bring the test people back</button></div>`;
  $$('#acts .act').forEach(b=>{ if(!b.classList.contains('undo')) b.classList.add('dis'); });
  if(un) un.classList.toggle('dis',!S.hist.length);
  if(prof){ prof.removeAttribute('data-v'); prof.setAttribute('aria-label','Open profile'); }
  return;
 }
 $$('#acts .act').forEach(b=>b.classList.remove('dis')); if(un) un.classList.toggle('dis',!S.hist.length);
 if(prof){ prof.dataset.v=d[0].id; prof.setAttribute('aria-label',"Open "+d[0].name+"'s profile"); }
 el.innerHTML=d.slice(0,3).map((p,i)=>cardHTML(p,evalP(p),i)).reverse().join('');
 bindCard($('.pcard[data-i="0"]',el),d[0]);
}
function bindCard(el,p){
 if(!el) return;
 let sx=0,sy=0,dx=0,dy=0,down=false,moved=false;
 const likeS=$('.stamp.like',el),nopeS=$('.stamp.nope',el);
 el.addEventListener('pointerdown',e=>{ if(busy||e.target.closest('button')) return; down=true;moved=false;sx=e.clientX;sy=e.clientY;dx=dy=0; el.style.transition='none'; try{el.setPointerCapture(e.pointerId);}catch(_){} });
 el.addEventListener('pointermove',e=>{ if(!down) return; dx=e.clientX-sx; dy=e.clientY-sy; if(Math.abs(dx)>8||Math.abs(dy)>8) moved=true;
  el.style.transform=`translate(${dx}px,${dy*.35}px) rotate(${dx/18}deg)`;
  likeS.style.opacity=Math.max(0,Math.min(1,dx/90)); nopeS.style.opacity=Math.max(0,Math.min(1,-dx/90)); });
 const end=e=>{ if(!down) return; down=false;
  if(!moved){ // tap
   const r=el.getBoundingClientRect(), x=e.clientX-r.left;
   if(x<r.width*.28) cyclePhoto(p,-1,el); else if(x>r.width*.72) cyclePhoto(p,1,el); else go('#/profile/'+p.id);
   return; }
  if(dx>95) commitSwipe('like',dx); else if(dx<-95) commitSwipe('pass',dx);
  else { el.style.transition='transform .22s cubic-bezier(.2,.9,.3,1.2)'; el.style.transform=''; likeS.style.opacity=0;nopeS.style.opacity=0; } };
 el.addEventListener('pointerup',end); el.addEventListener('pointercancel',end);
}
function cyclePhoto(p,dir,el){
 const nP=p.livePhotos&&p.livePhotos.length?p.livePhotos.length:3; const i=((photoIdx[p.id]||0)+dir+nP)%nP; photoIdx[p.id]=i;
 const ph=$('.ph',el); if(ph) ph.setAttribute('style',bgPhoto(p,i));
 $$('.bars i',el).forEach((b,k)=>b.classList.toggle('on',k===i)); vibe(8);
}
function commitSwipe(dir,fromDx){
 if(busy) return; const d=deck(); const p=d[0]; if(!p) return;
 const el=$('.pcard[data-i="0"]');
 if(dir==='like'&&!isVer()&&S.likesToday>=likeCap()){ if(el){el.style.transition='transform .2s';el.style.transform='';$('.stamp.like',el).style.opacity=0;} likeLimitSheet(); return; }
 busy=true;
 if(el){ const sgn=dir==='like'?1:-1; el.style.transition='transform .26s ease-in, opacity .26s'; el.style.transform=`translate(${sgn*520}px,${(fromDx?0:-30)}px) rotate(${sgn*22}deg)`; el.style.opacity='0';
  const st=$('.stamp.'+(dir==='like'?'like':'nope'),el); if(st) st.style.opacity=1; }
 setTimeout(()=>{ busy=false; if(dir==='like') doLike(p.id); else doPass(p.id); },el?240:0);
}
function likeLimitSheet(){
 openSheet(`<h2>That's your ${likeCap()} likes for today</h2><p class="sub" style="margin:4px 0 14px">Free members get 25 likes a day. They reset tomorrow. Verified members get unlimited likes, forever, for a one-time $1.</p><button class="btn" data-a="sheetgo" data-v="#/verify">Get Verified for $1</button>${dayOfferBtn('likes')}<button class="btn quiet mt8" data-a="sheetclose">Maybe tomorrow</button>`);
}
/* Free day extras (Dec 8 2026). None of them put a Free member in front of anyone. */
const DAY_X={likes:{name:'25 extra likes for today',price:'$1.99'},wly:{name:'Who liked you for 24 hours',price:'$2.99'},filters:{name:'All filters for 24 hours',price:'$1.99'}};
const VERIFY_LINE='Or verify once for $1 and get all of this for good.';
const dayOfferBtn=k=>`<button class="dayx mt8" data-a="dayBuy" data-v="${k}"><span><b>${DAY_X[k].name}</b><i>${VERIFY_LINE}</i></span><em>${DAY_X[k].price}</em></button>`;
function doPass(id){
 if(!S.passed.includes(id)) S.passed.push(id); (S.passAt=S.passAt||{})[id]=Date.now(); S.lcGone=(S.lcGone||[]).filter(x=>x!==id); S.hist.push({t:'pass',id}); save(); vibe(12);
 if(curRoute().name==='discover') renderDeck(); else if(curRoute().name==='likes'||curRoute().name==='profile'||curRoute().name==='standouts'){ afterListAct('Passed. They stay in Last Call for 3 days.'); }
}
function doLike(id,note){
 const p=P(id);
 if(!isVer()&&S.likesToday>=likeCap()){ likeLimitSheet(); return 'limit'; }
 S.likesToday++;
 if(p.likesYou){
  S.matches.push(id); S.chats[id]=S.chats[id]||[]; S.liked=S.liked.filter(x=>x!==id); S.hist=[]; if(note) S.chats[id].push({f:'me',t:note,at:timeNow(),standout:true}); save();
  vibe([40,50,90]); if(curRoute().name==='profile') replaceHash('#/match/'+id); else go('#/match/'+id); return 'match';
 }
 S.liked.push(id); S.hist.push({t:'like',id}); save(); vibe(25);
 if(note) toast(`Front Row sent to ${p.name} ★`);
 if(curRoute().name==='discover') renderDeck(); else afterListAct(note?`Front Row sent to ${p.name} ★`:`Liked ${p.name}. If they like you back, it's a match.`);
 return 'ok';
}
function afterListAct(msg){
 const r=curRoute();
 if(r.name==='profile') { if(stack.length>1) history.back(); else replaceHash('#/discover'); setTimeout(()=>toast(msg),120); }
 else { render(); toast(msg); }
}

SCR.waitlist=()=>({tab:null,html:''});
/* --- explore --- */
SCR.explore=()=>{
 const cards=[
  {k:'outTonight',t:'Out Tonight',d:'Meet up in public on a night out without matching first. 21+ and Verified only. Off by default.',bg:'linear-gradient(135deg,#2b1457,#6C3CE9)',av:['maya','kenji','priya']},
  {k:'double',t:'Double dates',d:'Bring a friend. Four people, one plan.',bg:'linear-gradient(135deg,#FFC9A0,#FF9CC0)',av:['maya','diego','priya','theo']},
  {k:'events',t:'Events',d:'Wrist Stamp nights near you. Bar events are 21+.',bg:'linear-gradient(135deg,#120a26,#2b1457)',stamp:true},
  {k:'group',t:'Group hangouts',d:'3 to 6 people, one plan, a chat just for the group.',bg:'linear-gradient(135deg,#B9C7FF,#D9B5FF)',av:['dana','jess','leo','andre','nia']}];
 return {tab:'explore',html:discoverShell('x')+`</div>`.replace('</div>','')+`<div style="padding:4px 16px 20px;overflow:visible"><h1>Explore</h1><p class="sub mt4" style="margin-bottom:14px">More ways to meet people.</p>
  ${cards.map(c=>`<div class="xcard"${c.k==='events'?' data-a="explorePreview" data-v="events"':''}><div class="ban" style="background:${c.bg}">${c.stamp?`<img src="img/wrist-stamp.png" alt="Wrist Stamp" style="height:84px">`:c.av.map(a=>`<span class="av" style="background-image:url(img/${a}.jpg)"></span>`).join('')}</div>
   <div class="bd"><b>${c.t}</b><div class="sub small" style="margin:2px 0 10px">${c.d}</div><div class="row gap8" style="flex-wrap:wrap">${S.notify[c.k]?`<span class="notified">${svg('check','style="width:16px;height:16px" stroke-width="3"')} You're in</span> <button class="btn quiet sm" data-a="notify" data-v="${c.k}" style="display:inline-flex;width:auto">Undo</button>`:`<button class="btn sm" data-a="notify" data-v="${c.k}" style="width:auto;display:inline-flex">${svg('plus','style="width:16px;height:16px"')} Count me in</button>`}<button class="btn sec sm" data-a="explorePreview" data-v="${c.k}" style="width:auto;display:inline-flex">Preview</button></div></div></div>`).join('')}
  <p class="center sub small">Tap Count me in on what you'd use most.<br>It helps us see what people near you want.</p></div></div>`};
};

/* --- profile of a person (or me) --- */
/* ---------- full profile (items 19, 20, 21): locked top sections, then the person's own order, photos spread between ---------- */
const openSecs=new Set();
const secKey=(p,isMe,k)=>(isMe?'me':p.id)+'|'+k;
function moreBtn(key,total,shown){ if(total<=shown) return ''; const open=openSecs.has(key); return `<button class="morebtn" data-a="secToggle" data-v="${esc(key)}" aria-expanded="${open}">${open?'Show less':'Show all '+total}${svg(open?'up':'down')}</button>`; }
const take=(arr,key,n)=>openSecs.has(key)?arr:arr.slice(0,n);
const sech=(ic,title,cls='')=>`<div class="sech ${cls}"><span class="sechi">${ic}</span><h2>${esc(title)}</h2></div>`;
const BASIC_ROWS=[['height','ruler','Height'],['job','briefcase','Work'],['hometown','pin','Hometown'],['body','person','Body type'],['school','cap','School'],['eyes','eye','Eyes'],['hair','scissors','Hair'],['tattoos','pen','Tattoos'],['zodiac','moon','Zodiac']];
const BG_TILES=[['education','cap','Education'],['languages','chat','Languages'],['religion','book','Religion'],['howReligious','book','How religious'],['politics','landmark','Politics']];
const PILL_IC={drinking:'🍷',smoking:'🚭',marijuana:'🌿',vaping:'💨',drugs:'💊',workout:'🏋️',diet:'🥗',sleep:'🌙',social:'🗣️',weekends:'🗓️',travel:'✈️',cooking:'🍳',phone:'📱',kids:'👶',babyTl:'🍼',looking:'💞',marriage:'💍',marriageTl:'💍',workSchedule:'⏰',relocate:'🧳',longDistance:'📍',money:'💰',living:'🏠',pets:'🐾'};
const TAG_EMO={Tacos:'🌮',Pancakes:'🥞',Coffee:'☕',BBQ:'🍖',Pizza:'🍕',Ramen:'🍜',Brunch:'🥂','Craft Beer':'🍺',Baking:'🧁','Wine Tasting':'🍷',Hiking:'🥾',Camping:'🏕️',Fishing:'🎣',Kayaking:'🛶','Road Trips':'🚗',Gardening:'🌱',Stargazing:'🔭',Biking:'🚲',Weightlifting:'🏋️',Running:'🏃',Yoga:'🧘',Pickleball:'🏓',Basketball:'🏀','Detroit Lions':'🦁',Pistons:'🏀',Boxing:'🥊',Soccer:'⚽',Vinyl:'💿',Karaoke:'🎤','Live Music':'🎸',Techno:'🎧',Jazz:'🎷','Hip-Hop':'🎤',Concerts:'🎟️',Dancing:'💃','Horror Movies':'🎃','Sci-Fi':'🚀','Rom-Coms':'💕',Documentaries:'🎬',Podcasts:'🎙️','Board Games':'🎲','Video Games':'🎮',Reading:'📚','Dog Mom':'🐶','Dog Dad':'🐶','Cat Person':'🐱',Thrifting:'🛍️',Woodworking:'🪚',DIY:'🔨',Photography:'📷',Painting:'🎨',Volunteering:'🤝',Mentoring:'🧑‍🏫','Animal Rescue':'🐾','Local Business':'🏪',Sneakers:'👟',Books:'📚',Travel:'✈️',Cooking:'🍳'};
function pillsFor(f,keys,isMe){ const out=[]; keys.forEach(k=>{ const fd=FBY[k]; if(!fd||(fd.showIf&&!fd.showIf(f))||!filled(f,fd)) return; const v=f[k]; (Array.isArray(v)?v:[v]).forEach(x=>out.push({ic:PILL_IC[k]||'•',t:pillText(f,fd,k,x,isMe)})); }); return out; }
function pillText(f,fd,k,x,isMe){ const c=x==='Other'?otherCustom(f,k,isMe):''; if(c){ if(k==='pets') return 'Has a '+lc(c); return fd.label+': '+lc(c); } return fd.chip?fd.chip(x):fd.label+': '+x; }
function rowVal(f,k){ const v=f[k]; if(v==null||v===''||(Array.isArray(v)&&!v.length)) return ''; if(k==='tattoos') return v==='None'?'No tattoos':v; if(k==='eyes') return v; if(k==='hair') return v; return Array.isArray(v)?v.join(', '):String(v); }
function photoSlot(p,isMe,i,matched){
 if(isMe){ const n=S.me.photos[i]; if(!n) return ''; const cap=(S.me.captions||{})[n]||''; return `<figure class="pphoto">${n.startsWith('sample')?`<div class="pimg sample">${svg('camera')}</div>`:`<div class="pimg" style="background-image:url(${photoUrl(n)})"></div>`}${cap?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`; }
 if(i>2) return ''; const cap=(p.captions||[])[i-1]||'';
 return `<figure class="pphoto"><div class="pimg" style="${bgPhoto(p,i)}"></div>${cap?`<figcaption>${esc(cap)}</figcaption>`:''}${matched?'':`<button class="plike" data-a="photoLike" data-v="${p.id}" aria-label="Like this photo of ${esc(p.name)}">${svg('heart','fill="currentColor"')}</button>`}</figure>`;
}
function ideaList(p,isMe){
 const ideas=isMe?(S.me.dateIdeas&&S.me.dateIdeas.length?S.me.dateIdeas:(S.me.date?[S.me.date]:[])):(p.dateIdeas||(p.date?[p.date]:[]));
 const clean=(ideas||[]).map(x=>(x||'').trim()).filter(Boolean);
 if(!clean.length) return '';
 return `<section class="psec dcard">${sech('📍','Date ideas')}<ul class="dlist">${clean.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`;
}
const WAVE=[5,9,14,8,18,11,6,15,20,12,7,16,10,19,8,13,17,6,11,15,9,18,7,12,16,8,10,5];
function voiceBlock(p,isMe){
 const v=isMe?S.me.voice:p.voice;
 if(!v||!v.prompt) return '';
 const who=isMe?'me':p.id;
 return `<section class="psec vcard"><div class="vq">${svg('mic')}<span>${esc(v.prompt)}</span></div><button class="vplay" data-a="playVoice" data-v="${who}" aria-label="Play voice prompt, ${v.sec} seconds"><span class="vbtn">▶</span><span class="wave" id="wv-${who}">${WAVE.map((h,i)=>`<i style="height:${h}px;animation-delay:${(i%7)*.09}s"></i>`).join('')}</span><span class="vt" id="vt-${who}">0:${String(v.sec).padStart(2,'0')}</span></button></section>`;
}
function pollBlock(p,isMe){
 const poll=isMe?S.me.poll:p.poll;
 if(!poll||!poll.q||!poll.opts) return '';
 const key=isMe?'me':p.id;
 const voted=S.pollVotes&&S.pollVotes[key];
 const opts=poll.opts.filter(Boolean);
 const showRes=isMe||voted!=null;
 const base=(POLL_VOTES[key]||opts.map((o,i)=>6+((i*7+key.length)%9))).slice(0,opts.length);
 const counts=base.map((n,i)=>n+(voted===i?1:0)); const tot=counts.reduce((a,b)=>a+b,0)||1;
 return `<section class="psec pollc"><div class="pollk">Poll</div><div class="pollq2">${esc(poll.q)}</div>${opts.map((o,i)=>{
  const pct=Math.round(100*counts[i]/tot), on=voted===i;
  const inner=`<span class="pbfill" style="width:${showRes?pct:0}%"></span><span class="pbt">${esc(o)}</span>${showRes?`<span class="pbp">${pct}%</span>`:''}`;
  return isMe?`<div class="pbub res">${inner}</div>`:`<button class="pbub${showRes?' res':''}${on?' on':''}" data-a="pollVote" data-v="${key}|${i}" aria-pressed="${on}">${inner}</button>`;
 }).join('')}<div class="tiny sub mt4">${isMe?'Sample results. In the real app you see real picks.':voted==null?'Tap an answer to see what others picked.':'Sample results, just on this phone.'}</div></section>`;
}
/* Politics visibility (Ian, Dec 19 2026): "Visible on profile" toggle; "Prefer not to say" never shows. */
const polShown=()=>!!S.me.f.politics && S.me.f.politics!=='Prefer not to say' && S.me.politicsVisible!==false;
/* Universal "Other" write-your-own (Ian, Dec 19 2026): wherever a profile field has an "Other" option,
   picking Other reveals an optional "Write your own" box; the typed text shows on the profile in place of "Other".
   Saved in S.me.customOther[fieldKey]. Politics keeps its older S.me.politicsOther key in sync for backward compatibility. */
const OTHER_FIELDS = FIELDS.filter(f=>Array.isArray(f.opts)&&f.opts.includes('Other')).map(f=>f.k);
const otherOn = (f,k)=>{ const v=f[k]; return Array.isArray(v)?v.includes('Other'):v==='Other'; };
function otherCustom(f,k,isMe){
 if(!otherOn(f,k)) return '';
 let c='';
 if(isMe){ c=(S.me.customOther&&S.me.customOther[k])||''; if(!c&&k==='politics') c=S.me.politicsOther||''; }
 else { c=(f.customOther&&f.customOther[k])||f[k+'Other']||''; }
 return String(c||'').trim();
}
const otherShown = (f,k,x,isMe)=> x==='Other' ? (otherCustom(f,k,isMe)||'Other') : x;
function otherBox(f){
 if(!OTHER_FIELDS.includes(f.k)||!otherOn(S.me.f,f.k)) return '';
 const id=f.k==='politics'?'polOther':'other_'+f.k;
 return `<div class="pol-other"><label class="tiny sub" for="${id}">Write your own (optional)</label><input type="text" id="${id}" maxlength="40" placeholder="Write your own" value="${esc(otherCustom(S.me.f,f.k,true))}" data-in="otherCustom" data-v="${f.k}" aria-label="Write your own ${esc(f.label)}"></div>`;
}
function polExtra(){
 const v=S.me.f.politics, on=polShown();
 const note=!v?'Pick an answer above to show it.':v==='Prefer not to say'?'"Prefer not to say" always stays private.':on?'Shown in Background on your profile.':'Hidden. Only you can see it.';
 return `<div class="pol-vis"><span class="t"><b>Visible on profile</b><span class="s">${note}</span></span>${tog(on,'polVis','','','Visible on profile')}</div>`;
}
function profileOrder(){ const o=Array.isArray(S.me.order)?S.me.order.filter((k,i,a)=>ORDER_KEYS.includes(k)&&a.indexOf(k)===i):[]; ORDER_KEYS.forEach(k=>{ if(!o.includes(k)) o.push(k); }); return o; }
function profileBody(p,isMe){
 const f=isMe?S.me.f:p.f, id=isMe?'me':p.id, matched=!isMe&&S.matches.includes(p.id);
 const K=k=>secKey(p,isMe,k);
 const bio=isMe?S.me.bio:p.bio;
 const plan=isMe?S.me.plan:p.plan; const prompts=(isMe?S.me.prompts:p.prompts)||[]; const tags=(isMe?S.me.interests:p.interests)||[];
 const green=((isMe?S.me.green:p.green)||[]).filter(Boolean), red=((isMe?S.me.red:p.red)||[]).filter(Boolean);
 const fr=isMe?S.statements.filter(s=>s.state==='shown').map(s=>({n:s.name,v:s.v,t:s.text,rel:s.rel,web:s.web})):(p.friends||[]).map(x=>({n:x.n,v:x.v,t:x.t,rel:x.rel,web:x.web}));
 const L={};
 /* locked top, in the agreed order: Band, About me, Basics, Background, Lifestyle, Family and future, Interests */
 L.band=(!isMe||S.showBand)?`<section class="psec card bandc"><div class="label g">${isMe?'MY BAND':esc((p.nick||p.name).toUpperCase())+"'S BAND"}</div>${bandFig(isMe?S.tier:(p.verified?p.tier:'free'), isMe?(S.me.no||1):p.no)}</section>`:'';
 L.about=bio?`<section class="psec aboutc"><div class="sech plain"><h2>About ${isMe?'me':esc(p.name)}</h2></div><p class="aboutt">${esc(bio)}</p></section>`:'';
 const rows=BASIC_ROWS.map(([k,ic,lab])=>{ let v=rowVal(f,k); if(v&&otherOn(f,k)) v=otherShown(f,k,v,isMe); return v?`<div class="irow"><span class="ii">${svg(ic)}</span><span class="il">${lab}</span><span class="iv">${esc(v)}</span></div>`:''; }).filter(Boolean);
 L.basics=rows.length?`<section class="psec basicsc">${sech(svg('person'),'Basics','plain')}<div class="ilist">${take(rows,K('basics'),4).join('')}</div>${moreBtn(K('basics'),rows.length,4)}</section>`:'';
 const tiles=BG_TILES.map(([k,ic,lab])=>{ let v=rowVal(f,k); if(k==='politics'){ if(isMe&&!polShown()) v=''; else if(v==='Prefer not to say') v=''; else if(v==='Other'){ const c=otherCustom(f,'politics',isMe); if(c) v=c; } } else if(v&&otherOn(f,k)){ v=Array.isArray(f[k])?f[k].map(x=>otherShown(f,k,x,isMe)).join(', '):otherShown(f,k,v,isMe); } return v?`<div class="btile"><span class="ii">${svg(ic)}</span><span class="il">${lab}</span><b>${esc(v)}</b></div>`:''; }).filter(Boolean);
 L.background=tiles.length?`<section class="psec bgc">${sech(svg('globe'),'Background','plain')}<div class="bgrid">${take(tiles,K('bg'),4).join('')}</div>${moreBtn(K('bg'),tiles.length,4)}</section>`:'';
 const life=pillsFor(f,KEYGROUPS['Lifestyle'],isMe), fam=pillsFor(f,KEYGROUPS['Family and future'],isMe);
 const pill=x=>`<span class="ipill"><i>${x.ic}</i>${esc(x.t)}</span>`;
 L.lifestyle=life.length?`<section class="psec card lifec">${sech('🌿','Lifestyle')}<div class="chips">${take(life,K('life'),4).map(pill).join('')}</div>${moreBtn(K('life'),life.length,4)}</section>`:'';
 L.family=fam.length?`<section class="psec card famc">${sech('🏡','Family and future')}<div class="chips">${take(fam,K('fam'),4).map(pill).join('')}</div>${moreBtn(K('fam'),fam.length,4)}</section>`:'';
 L.interests=tags.length?`<section class="psec intc">${sech('✨','Interests','plain')}<div class="chips">${take(tags,K('int'),6).map(t=>`<span class="tpill"><i>${TAG_EMO[t]||'✨'}</i>${esc(t)}</span>`).join('')}</div>${moreBtn(K('int'),tags.length,6)}</section>`:'';
 /* movable sections */
 const M={};
 M.prompts=prompts.filter(x=>x[1]).map(x=>`<section class="psec qcard"><span class="qm">${svg('quote')}</span><div class="qq">${esc(x[0])}</div><div class="qa">${esc(x[1])}</div></section>`).join('');
 M.voice=voiceBlock(p,isMe);
 M.poll=pollBlock(p,isMe);
 M.dates=ideaList(p,isMe);
 M.flags=(green.length||red.length)?`<section class="psec card flagc">${green.length?`<div class="flh g">Green flags</div><div class="chips">${green.map(g=>`<span class="fchip g">${svg('check','stroke-width="3"')}${esc(g)}</span>`).join('')}</div>`:''}${red.length?`<div class="flh r">Red flags</div><div class="chips">${red.map(g=>`<span class="fchip r">${svg('x','stroke-width="3"')}${esc(g)}</span>`).join('')}</div>`:''}</section>`:'';
 M.favs=favProfileBlock(p,isMe);
 M.plan=plan?`<section class="psec planc"><div class="plank">My 5-year plan</div><p>${esc(plan)}</p></section>`:'';
 M.friends=fr.length?`<section class="psec friendsc"><div class="row" style="margin:2px 2px 10px"><h2 class="sp">From friends</h2><span class="small sub">${fr.length} of 5 shown</span></div>${fr.map((x,i)=>{ const first=x.n.split(' ')[0]; const lab=x.web?'<span class="tchip webf">Friend, not on Bangle</span>':(x.v?`<span class="tchip verified">${svg('check','stroke-width="3"')}Verified</span>`:'<span class="tchip free">Not verified</span>'); return `<div class="note${i%2?' alt':''}"><div class="notet">${esc(x.t)}</div><div class="notesig">— ${esc(x.rel?first+', '+lc(x.rel):x.n)}</div><div class="notelab">${lab}</div></div>`; }).join('')}<div class="center small sub" style="margin:4px 0 10px">Written by friends. ${isMe?'You':esc(p.name)} chose to show these.</div>${isMe?'':`<div class="center"><button class="small" style="color:#D5283A;padding:6px" data-a="reportOpen" data-v="${p.id}">Report a statement</button></div>`}</section>`:'';
 const order=isMe?profileOrder():ORDER_KEYS;
 /* photos: main photo is the hero (or first here for your own preview); the rest go between sections */
 const nPh=isMe?S.me.photos.length:3; let next=1; const ph=()=>{ if(next>=nPh) return ''; return photoSlot(p,isMe,next++,matched); };
 /* v=33: locked top is Band, then Basics. About me and the other sections follow the person's own order. */
 const top=[isMe?photoSlot(p,true,0,false):'',L.band,L.basics,ph()];
 const ALL=Object.assign({},L,M); delete ALL.band; delete ALL.basics;
 const moved=[]; order.forEach((k,i)=>{ if(ALL[k]){ moved.push(ALL[k]); if(moved.length%2===0) moved.push(ph()); } });
 let rest=''; while(next<nPh) rest+=ph();
 return top.join('')+moved.join('')+rest;
}
SCR.profile=(a,q)=>{
 const p=P(a[0]); if(!p) return {redirect:'#/discover'};
 const e=evalP(p), matched=S.matches.includes(p.id);
 return {tab:null,html:`<div class="hero" style="${bgPhoto(p,0)}"><div class="shade"></div>
  <div class="top"><button class="ibtn" data-a="back" data-v="#/discover" aria-label="Back">${svg('back')}</button><div class="sp"></div><button class="ibtn" data-a="profMenu" data-v="${p.id}" aria-label="More options">${svg('dots')}</button></div>
  ${fbPhotoP(p.id)}
  <div class="info"><div class="nm">${esc(p.name)}, ${p.age} ${p.verified?vb():''}</div>${p.nick?`<div style="opacity:.9">goes by ${esc(p.nick)}</div>`:''}<div style="opacity:.9;margin:2px 0 8px">${esc(p.city)}${p.live?'':' · '+miles(p.dist)}</div>
  <div class="chips"><span class="tchip verified" style="background:#fff;color:var(--acc-t)">${e.score}% match</span>${p.reply?`<span class="tchip" style="background:#1F8A5F;color:#fff">Likely to reply</span>`:''}${personBadge(p)?sbChip(personBadge(p),'onphoto'):''}</div></div></div>
  <div class="pad" style="padding-bottom:6px">${p.standout&&!matched?`<div class="so" style="margin-bottom:12px;display:block"><span class="st" style="position:static">${svg('star','style="width:18px;height:18px;display:inline;color:#E0A81C"')}</span> <b>Front Row from ${esc(p.name)}</b><div class="quote" style="border-color:#E0A81C">“${esc(p.standout)}”</div></div>`:''}${profileBody(p,false)}</div>
  <div class="pad" style="padding-top:0">${matched?`<button class="btn" data-a="go" data-v="#/chat/${p.id}">Message ${esc(p.name)}</button>`:`<div class="profbar">
   <button class="act big pass" data-a="pPass" data-v="${p.id}" aria-label="Pass"><span class="c">${svg('x','stroke-width="3"')}</span>Pass</button>
   <button class="act sto" data-a="standout" data-v="${p.id}" aria-label="Front Row"><span class="c">${svg('star')}</span>Front Row</button>
   <button class="act big like" data-a="pLike" data-v="${p.id}" aria-label="Like"><span class="c">${svg('heart','fill="currentColor"')}</span>Like</button></div>`}</div>`};
};
SCR.preview=()=>({tab:null,html:`<div>${topbar(S.me.name+', '+S.me.age,'#/me',`<span class="sp"></span>`).replace('<h1>','<h1 style="flex:1">')}<div class="pad" style="padding-top:0"><div class="small sub" style="margin:-4px 8px 10px 48px">${S.me.nick?'goes by '+esc(S.me.nick)+' · ':''}${esc(S.me.city||'Detroit')} · this is how others see you</div>${profileBody(null,true)}<button class="btn sec mt8" data-a="go" data-v="#/edit/order">Change the order</button></div></div>`});

/* --- Likes card callouts (Ian, Dec 21 2026): Things in common, Explored your profile, Recently Active. Always unblurred for anyone who can see Who liked you. --- */
const LK_FIELDS=[['looking',v=>v],['style',v=>'Dating style: '+lc(v)],['marriage',v=>({'Interested':'Interested in marriage','Not interested':'Not interested in marriage'})[v]],['kids',v=>v],['pets',v=>v==='None'?'No pets':v+' person'],['drinking',v=>({Never:'Never drinks',Socially:'Drinks socially',Sober:'Sober'})[v]],['workSchedule',v=>({'Shift work':'Works shift work','Nights':'Works nights','9 to 5':'Works 9 to 5'})[v]],['money',v=>v+' with money'],['smoking',v=>v==='Never'?'Never smokes':null],['politics',v=>v]];
function thingsInCommon(p){
 const me=S.me, out=[], add=x=>{ if(x&&!out.includes(x)) out.push(x); };
 const mf=(me.f||{}), pf=(p.f||{});
 const same=(k)=>mf[k]!==undefined&&mf[k]!==null&&mf[k]!==''&&String(mf[k])===String(pf[k]);
 if(same('looking')) add(LK_FIELDS[0][1](mf.looking));
 if(same('style')) add(LK_FIELDS[1][1](mf.style));
 const mine=(me.interests||[]).map(x=>String(x).trim().toLowerCase());
 (p.interests||[]).forEach(x=>{ if(mine.includes(String(x).trim().toLowerCase())) add(x); });
 LK_FIELDS.slice(2).forEach(([k,lab])=>{ if(same(k)) add(lab(mf[k])); });
 return out.slice(0,4);
}
const lkRecent=p=>p.recentlyActive?`<span class="lkra"><i aria-hidden="true"></i>Recently Active</span>`:'';
function lkCallouts(p,compact){
 const c=thingsInCommon(p);
 const ex=p.exploredProfile?`<span class="lkex">${svg('eye')}Explored your profile</span>`:'';
 const tic=c.length?`<span class="lkt"><span class="lkh">${svg('check','stroke-width="3"')}Things in common</span><span class="lkc">${c.map(x=>`<span class="lkchip">${esc(x)}</span>`).join('')}</span></span>`:'';
 if(!ex&&!tic) return '';
 return `<span class="lkco${compact?' compact':''}">${ex}${tic}</span>`;
}
/* --- likes --- */
SCR.likes=()=>{
 const L=likers(); const passed=S.passed.length;
 let body='';
 if(!canWho()){
  const sample=PEOPLE.filter(p=>p.likesYou).slice(0,4);
  body=`<div class="grid2" aria-hidden="true">${sample.map(p=>`<div class="gcard blur" style="${avStyle(p)}"></div>`).join('')}</div>
  <div class="unlock" style="margin-top:-170px;position:relative;text-align:center"><b style="font-size:18px">${L.length} people liked you</b><p class="small" style="opacity:.8;margin:6px 0 0">Who liked you is free with Verified. Get Verified for $1 and see them all.</p><button class="btn" data-a="go" data-v="#/verify">Get Verified for $1</button></div>${dayOfferBtn('wly')}<div style="height:40px"></div>`;
 } else {
  const filt=S.likesFilter; const chips=['All','Verified','Online now','Near me','Age 28–38'];
  let list=L; if(filt==='Verified') list=L.filter(p=>p.verified); if(filt==='Online now') list=L.filter(p=>p.online); if(filt==='Near me') list=L.filter(p=>p.dist<=5); if(filt==='Age 28–38') list=L.filter(p=>p.age>=28&&p.age<=38);
  const so=list.filter(p=>p.standout), rest=list.filter(p=>!p.standout);
  body=`<div class="filtrow" role="tablist">${chips.map(c=>`<button class="fc${c===filt?' on':''}" role="tab" aria-selected="${c===filt}" data-a="likesFilter" data-v="${c}">${c}</button>`).join('')}</div>
  ${so.length?`<div class="row" style="margin:2px 0 8px"><span class="label hinfo gold36">FRONT ROW ${infoBtn('frontrow','sm')}</span><span class="sp"></span><span class="tiny sub">Pinned for 7 days</span></div>${so.map((p,i)=>`<button class="so soco" data-a="go" data-v="#/profile/${p.id}"><span class="av" style="${avStyle(p)}"></span><span style="flex:1;min-width:0"><b>${esc(p.name)}, ${p.age}</b>${lkRecent(p)}<span style="display:block;font-size:13px;margin-top:2px">“${esc(p.standout)}”</span><span class="tiny sub" style="display:block;margin-top:3px">${6-i*3} days left</span>${lkCallouts(p)}</span><span class="st">${svg('star')}</span></button>`).join('')}`:''}
  ${rest.length?`<div class="label g" style="margin:10px 0 8px">ALL LIKES</div><div class="grid2">${rest.map(p=>`<button class="lkcard" data-a="go" data-v="#/profile/${p.id}" aria-label="${esc(p.name)}, ${p.age}"><span class="gcard" style="${avStyle(p)}"><span class="shade"></span>${lkRecent(p)}<span class="nm">${esc(p.name)}, ${p.age} ${p.verified?vb():''}${fb(p.id)}</span></span>${lkCallouts(p,true)}</button>`).join('')}</div>`:''}
  ${!list.length?`<div class="empty"><div class="em" aria-hidden="true">💜</div><h2>No one here yet</h2><p>${L.length?'No one fits that filter. Try All.':'You\'re all caught up. New likes will show up here.'}</p></div>`:''}
  `;
 }
 return {tab:'likes',html:`<div class="pad"><h1>Who liked you</h1><p class="sub small mt4" style="margin-bottom:12px">${L.length?L.length+' '+(L.length===1?'person':'people')+' · ':''}${isVer()?(L.length?'included':'Included')+' with Verified':canWho()?'day extra, '+hoursLeft('wly')+' hours left':'included with Verified'}</p>${body}${lastCallHTML()}</div>`};
};

/* --- shared feature definitions (one source of truth for how-to, ⓘ sheets, shop and lock sheets) --- */
const PACK_INFO={standouts:'frontrow',boosts:'glow',spotlights:'headliner'};
const packFrom=k=>{ const p=PACKS.find(x=>x.k===k); return p?p.opts[0][0]+' for '+p.opts[0][1]:''; };
const INFO={
 frontrow:{name:'Front Row',short:true,def:'Send a like with a short note. It stays at the top of their Likes for 7 days.',who:'Verified members and up.',get:()=>'3 in your $1 Welcome Pack. Then free every week: Verified 1, Violet 2, Gold 3, Holo 5. Packs from '+packFrom('standouts')+'.'},
 showcase:{name:'Showcase',def:'Showcase is a short list of your best matches, fresh every day, for Verified members.',who:'Verified members and up. Free members see it locked.',get:()=>'Up to 10 picks a day. Liking them is free.'},
 glow:{name:'Glow',short:true,def:'Show up near the front for 30 minutes while people swipe.',who:'Verified members and up.',get:()=>'1 in your $1 Welcome Pack. Every month: Violet 1, Gold 2, Holo 4. Packs from '+packFrom('boosts')+'.'},
 headliner:{name:'Headliner',short:true,def:'Be the first profile people see for 3 hours.',who:'Verified members and up.',get:()=>'Every month: Gold 2, Holo 4. Packs from '+packFrom('spotlights')+'.'},
 lastcall:{name:'Last Call',getL:'How it works:',def:'Last Call: people you passed and chats you closed stay here for 3 days, in case you change your mind.',who:'Everyone, free.',get:()=>'Three folders: Chats you closed; Liked you, passed; Passed in Discover & Showcase. Each item stays 3 days.'},
};
/* --- Last Call: free for everyone, bottom of Likes --- */
const LC_MS=3*864e5, LC_DEAD=['deleted','paused','moderated'];
const LC_FOLDERS=[['closed','Chats you closed'],['liked','Liked you, passed'],['passed','Passed in Discover & Showcase']];
function lcOk(id){ const p=P(id); if(!p||LC_DEAD.includes(p.status)) return false; if((S.blocked||[]).includes(id)) return false; if((S.reports||[]).some(r=>(r&&r.id||r)===id)) return false; return !(S.lcGone||[]).includes(id); }
const lcLeftMs=ts=>ts+LC_MS-Date.now();
function lcLeft(ts){ const ms=lcLeftMs(ts); if(ms>=864e5){ const d=Math.ceil(ms/864e5); return d+(d===1?' day left':' days left'); } const h=Math.max(1,Math.ceil(ms/36e5)); return h+(h===1?' hour left':' hours left'); }
function lcItems(f){
 const live=(id,ts)=>ts&&lcLeftMs(ts)>0&&lcOk(id);
 if(f==='closed') return (S.closed||[]).filter(id=>(S.closedBy||{})[id]!=='them'&&S.matches.includes(id)&&live(id,(S.closedAt||{})[id])).map(id=>({id,ts:S.closedAt[id]}));
 const ps=(S.passed||[]).filter(id=>!S.matches.includes(id)&&live(id,(S.passAt||{})[id]));
 /* Free members can't see who liked them, so their passed likers sit in the Discover folder */
 const liker=id=>isVer()&&P(id).likesYou;
 return ps.filter(id=>f==='liked'?liker(id):!liker(id)).map(id=>({id,ts:S.passAt[id]}));
}
function lastCallHTML(){
 const tab=LC_FOLDERS.some(x=>x[0]===S.lcTab)?S.lcTab:'closed'; const items=lcItems(tab).sort((a,b)=>b.ts-a.ts);
 const row=({id,ts})=>{ const p=P(id); const main=tab==='closed'?`<button class="btn sm" data-a="lcReopen" data-v="${id}">Reopen</button>`:tab==='liked'?`<button class="btn sm" data-a="lcLike" data-v="${id}" aria-label="Like ${esc(p.name)} back. It's a match.">${svg('heart')} Like</button>`:`<button class="btn sm" data-a="lcLike" data-v="${id}" aria-label="Like ${esc(p.name)}">${svg('heart')} Like</button><button class="btn sm gold" data-a="lcFront" data-v="${id}" aria-label="Send ${esc(p.name)} a Front Row">${svg('star')} Front Row</button>`;
  return `<div class="lci" data-id="${id}"><span class="av" style="${avStyle(p)}"></span><span class="lct"><b>${esc(p.name)}, ${p.age}</b><span class="lcleft">${svg('clock')} ${lcLeft(ts)}</span></span><span class="lcb">${main}<button class="btn sm sec" data-a="go" data-v="#/profile/${id}" aria-label="See ${esc(p.name)}'s profile">Profile</button></span><button class="lcx" data-a="lcGone" data-v="${id}" aria-label="Remove ${esc(p.name)} from Last Call for good">${svg('x')}</button></div>`; };
 const empty={closed:'No closed chats. Chats you end with a kind goodbye stay here for 3 days.',liked:'No one here. If you pass on someone who liked you, they stay here for 3 days.',passed:'No one here. People you pass in Discover and Showcase stay here for 3 days.'}[tab];
 return `<section class="lastcall mt16" id="lastcall" aria-labelledby="lch"><div class="row hinfo"><h2 id="lch" style="margin:0;font-size:20px">Last Call</h2>${infoBtn('lastcall','sm')}<span class="sp"></span><span class="tiny lcfree">Free</span></div>
 <p class="sub small" style="margin:2px 0 10px">Changed your mind? Everything here goes away after 3 days.</p>
 <div class="seg lcseg" role="tablist" aria-label="Last Call folders">${LC_FOLDERS.map(([k,n])=>{ const c=lcItems(k).length; return `<button role="tab" aria-selected="${k===tab}" class="${k===tab?'on':''}" data-a="lcTab" data-v="${k}">${n}<i>${c}</i></button>`; }).join('')}</div>
 <div class="lclist" role="tabpanel">${items.length?items.map(row).join(''):`<p class="sub small center" style="padding:16px 6px">${empty}</p>`}</div></section>`;
}
PACKS.forEach(p=>{ if(PACK_INFO[p.k]) p.blurb=INFO[PACK_INFO[p.k]].def; });
const infoBtn=(k,cls='',lbl=false)=>`<button class="infob ${cls}${lbl?' lbl':''}" type="button" data-a="info" data-v="${k}" aria-label="What is ${INFO[k].name}?">ⓘ${lbl?' '+INFO[k].name:''}</button>`;
const infoBody=k=>{ const d=INFO[k]; if(d.short) return `<p class="sub" style="margin:4px 0 6px">${d.def}</p><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span><b>Verified members only.</b></div>`; return `<p class="sub" style="margin:4px 0 10px">${d.def}</p><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span><span><b>Who can use it:</b> ${d.who}</span></div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span><span><b>${d.getL||'How many you get:'}</b> ${d.get()}</span></div>`; };
function actInfo(k){
 if(!INFO[k]) return;
 const sh=$('#layer .sheet');
 if(sheetOpen&&sh){ // inside an open sheet: toggle the explanation in place, so nothing typed is lost
  const ex=$('.infoline',sh); if(ex&&ex.dataset.k===k){ ex.remove(); return; } if(ex) ex.remove();
  const d=document.createElement('div'); d.className='infoline'; d.dataset.k=k; d.setAttribute('role','note'); d.innerHTML=infoBody(k);
  const h=$('h2',sh); (h||sh.firstChild).insertAdjacentElement('afterend',d); return;
 }
 openSheet(`<h2>What is ${INFO[k].name}?</h2>${infoBody(k)}<button class="btn mt12" data-a="sheetclose">Got it</button>`);
};
/* shared round action row (Discover and Showcase cards use the same buttons) */
function actRow(o){
 const ids=o.discover;
 return `<div class="actions${ids?'':' soacts'}"${ids?' id="acts"':''}>
  <button class="act sm undo${o.undoDis?' dis':''}"${ids?' id="undoBtn"':''} data-a="${o.undoA}" aria-label="Undo"><span class="c">${svg('undo')}</span>Undo</button>
  <button class="act big pass" data-a="${o.passA}"${o.id?` data-v="${o.passV||o.id}"`:` data-v="pass"`} aria-label="Pass${o.name?' on '+esc(o.name):''}"><span class="c">${svg('x','stroke-width="3"')}</span>Pass</button>
  <span class="stow"><button class="act sto" data-a="standout"${o.id?` data-v="${o.id}"`:''} aria-label="${o.name?'Send '+esc(o.name)+' a Front Row':'Front Row'}"><span class="bd"${ids?' id="sobd"':''}>${o.bdg||''}</span><span class="c">${svg('star')}</span>Front Row</button>${infoBtn('frontrow','onact')}</span>
  <button class="act big like" data-a="${o.likeA}"${o.id?` data-v="${o.id}"`:` data-v="like"`} aria-label="Like${o.name?' '+esc(o.name):''}"><span class="c">${svg('heart','fill="currentColor"')}</span>Like</button>
  <button class="act sm prof"${ids?' id="profBtn"':''} data-a="openProfile"${o.id?` data-v="${o.id}"`:''} aria-label="${o.name?'Open '+esc(o.name)+"'s profile":'Open profile'}"><span class="c">${svg('person')}</span>Profile</button></div>`;
}
/* --- standouts tab (Verified and up; Free sees it locked) --- */
const WEEKLY_SO={verified:1,violet:2,gold:3,holo:5};
const todayKey=()=>new Date().toDateString();
function soSig(){ return JSON.stringify([S.filt,isVer(),S.blocked.length]); }
function soIds(){
 const acted=id=>S.liked.includes(id)||S.passed.includes(id)||S.matches.includes(id);
 const sig=soSig(), day=todayKey();
 if(S.so&&S.so.day===day&&S.so.sig===sig) return S.so.ids;
 const keep=(S.so&&S.so.day===day?S.so.ids:[]).filter(id=>acted(id)&&!S.blocked.includes(id)&&!(S.closed||[]).includes(id));
 const fresh=PEOPLE.filter(p=>!acted(p.id)&&!S.blocked.includes(p.id)&&!(S.closed||[]).includes(p.id)&&!keep.includes(p.id))
  .map((p,i)=>({p,i,e:evalP(p)})).filter(x=>!x.e.hidden).sort((a,b)=>b.e.score-a.e.score||a.i-b.i).map(x=>x.p.id);
 const ids=keep.concat(fresh).slice(0,10);
 S.so={day,sig,ids}; save(); return ids;
}
function soState(id){
 if(S.matches.includes(id)) return 'match';
 if(S.liked.includes(id)) return S.soAct[id]==='so'?'so':'liked';
 if(S.passed.includes(id)) return 'passed';
 return '';
}
function soCard(p){
 const e=evalP(p), st=soState(p.id), n=standoutBal();
 const bdg=n>0?(S.weeklyStandout>0?S.weeklyStandout+' free':n+' left'):'Get more';
 let foot;
 if(st==='so') foot=`<div class="sodone">${svg('star')}<span><b>Front Row sent</b><i>Pinned at the top of their Likes for 7 days</i></span></div>`;
 else if(st==='liked') foot=`<div class="sodone">${svg('heart','fill="currentColor"')}<span><b>Liked</b><i>If ${esc(p.nick||p.name)} likes you back, it's a match</i></span></div>`;
 else if(st==='match') foot=`<div class="sodone">${svg('heart','fill="currentColor"')}<span><b>It's a match</b><i>You can message now</i></span></div><button class="btn sm" data-a="go" data-v="#/chat/${p.id}">Message</button>`;
 else if(st==='passed') foot=`<div class="sodone">${svg('x')}<span><b>Passed</b><i>In Last Call for 3 days</i></span></div><button class="btn sec sm" data-a="unpass" data-v="${p.id}">Bring back</button>`;
 else foot=actRow({id:p.id,name:p.name,bdg,undoDis:!(S.soHist||[]).length,undoA:'soUndo',passA:'soPass',likeA:'soLike'});
 return `<div class="socard" data-id="${p.id}"><button class="sophoto" style="${bgPhoto(p,0)}" data-a="go" data-v="#/profile/${p.id}" aria-label="Open ${esc(p.name)}'s profile"><span class="shade"></span>${fbPhotoP(p.id)}<span class="tr">${e.score}% match</span><span class="inf"><b>${esc(p.name)}, ${p.age} ${p.verified?vb():''}</b><span class="loc">${esc(p.city)} · ${miles(p.dist)}</span></span></button>
 <div class="sochips">${p.reply?`<span class="chip g">${svg('chat','style="width:12px;height:12px"')} Likely to reply</span>`:''}<span class="chip">Looking for: ${esc(lc((p.f.looking||'Long-term').split(',')[0]))}</span>${p.interests.slice(0,2).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div>${foot}</div>`;
}
SCR.standouts=()=>{
 if(!isVer()){
  return {tab:'standouts',html:`<div class="pad"><h1 class="hinfo">Showcase ${infoBtn('showcase')}</h1>
  <div class="card solock"><div class="solk">${svg('star')}</div><h2>Showcase comes with Verified</h2>
  <p class="sub" style="margin:6px 0 12px">Every day you get a short list of the people who fit you best. You can like them or send a Front Row so your note lands at the top of their Likes.</p>
  <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Daily top picks, up to 10</div>
  <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>3 Front Rows to start, 1 free every week</div>
  <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Unlimited likes and Who liked you</div>
  <button class="btn mt16" data-a="go" data-v="#/verify">Get Verified for $1</button><button class="btn quiet mt8" data-a="go" data-v="#/discover">Not now</button>
  <p class="tiny sub center" style="margin:10px 0 0">One-time $1, with 10 ad-free days. Showcase never shows ads.</p></div></div>`};
 }
 const ids=soIds(), list=ids.map(P).filter(Boolean), n=standoutBal();
 const todo=list.filter(p=>!soState(p.id)).length;
 return {tab:'standouts',html:`<div class="pad"><div class="row"><h1 class="sp hinfo">Showcase ${infoBtn('showcase')}</h1><span class="chip" aria-label="Front Rows left">${svg('star','style="width:13px;height:13px"')} ${n} ${n===1?'Front Row':'Front Rows'} left</span></div>
  <p class="sub small mt4" style="margin-bottom:14px">${list.length?`Today's top matches for you${list.length<10?'':' (10)'}. Fresh picks tomorrow.`:'Your top matches show up here every day.'}${list.length?` ${todo?todo+' to go.':'You\'re all done for today.'}`:''}</p>
  ${list.length?list.map(soCard).join(''):`<div class="empty"><div class="em" aria-hidden="true">⭐</div><h2>No picks right now</h2>${poolCount()===0?`<p>No one matches your filters right now.</p><div class="hiders">${hiderHTML()}</div>`:'<p>You have seen everyone for now. New picks tomorrow.</p>'}<button class="btn sm" style="margin:14px auto 0" data-a="go" data-v="#/filters">Change filters</button></div>`}
  <p class="tiny sub center" style="margin:6px 0 0">Picks use the same match score as Swipe. Likes are free. A Front Row uses one of yours.</p></div>`};
};
SCR.hidden=()=>{ setTimeout(()=>{ replaceHash('#/likes'); setTimeout(()=>{ const e=document.getElementById('lastcall'); if(e) e.scrollIntoView(); },60); },0); return {tab:'likes',html:'<div class="pad"></div>'}; }; /* old 30-day Hidden folder now lives in Last Call */

/* --- chats --- */
let lastMsg=id=>{ const m=(S.chats[id]||[]).filter(x=>x.k!=='sys').slice(-1)[0]; if(!m) return 'You matched. Say hi!'; if(m.k==='sens') return 'Sensitive image (blurred)'; return (m.f==='me'?'You: ':'')+m.t; };
SCR.chats=()=>{
 const ids=S.matches.filter(id=>!(S.closed||[]).includes(id)&&!S.blocked.includes(id));
 const fresh=ids.filter(id=>!(S.chats[id]||[]).length), act=ids.filter(id=>(S.chats[id]||[]).length);
 return {tab:'chats',html:`<div class="pad"><h1>Chats</h1>
  ${fresh.length?`<div class="label g" style="margin:14px 0 6px">NEW MATCHES</div><div class="newm">${fresh.map(id=>{const p=P(id);return `<button data-a="go" data-v="#/chat/${id}"><span class="av" style="${avStyle(p)}"></span>${esc(p.name)}</button>`;}).join('')}</div>`:''}
  ${act.length?`<div class="list mt12">${act.map(id=>{const p=P(id),u=S.unread[id];return `<button class="crow" data-a="go" data-v="#/chat/${id}"><span class="av" style="${avStyle(p)}">${p.online?'<i class="on"></i>':''}</span><span style="flex:1;min-width:0"><span class="t">${esc(p.name)}, ${p.age}</span><span class="m${u?' u':''}">${esc(lastMsg(id))}</span></span>${u?'<i class="ud"></i>':''}</button>`;}).join('')}</div>`:''}
  ${!ids.length?`<div class="empty"><div class="em" aria-hidden="true">💬</div><h2>No chats yet</h2><p>When you match, your chat shows up here. Matches message free, and either of you can go first.</p><button class="btn sm" style="margin:14px auto 0" data-a="go" data-v="#/discover">Go swipe</button></div>`:''}</div>`};
};
function msgsHTML(id){
 const p=P(id); const ms=S.chats[id]||[];
 let h=`<div class="sys">You matched ${id==='diego'||id==='kenji'?'on Tuesday':'today'}</div>`;
 ms.forEach((m,i)=>{
  if(m.k==='sens') h+=(sensShown[id]?`<div class="bub them" style="background:#ddd;color:#555">Sample image. The real photo would show here.</div>`:`<div class="sens"><div style="width:30px;margin:0 auto;opacity:.9">${svg('eyeoff')}</div><b>Sensitive image</b><span style="font-size:12px;opacity:.85">This may show nudity. It's blurred for you.</span><div class="bt"><button data-a="viewSens" data-v="${id}">View</button><button class="r" data-a="reportOpen" data-v="${id}">Report</button></div></div>`);
  else if(m.k==='sys') h+=`<div class="sys">${esc(m.t)}</div>`;
  else h+=`<div class="bub ${m.f==='me'?'me':'them'}">${m.standout?'★ ':''}${esc(m.t)}</div>${m.seen?'<div class="seen">Seen</div>':''}`;
 });
 if(typing[id]) h+='<div class="typing" aria-label="typing"><i></i><i></i><i></i></div>';
 return h;
}
const sensShown={}, typing={};
SCR.chat=(a)=>{
 const id=a[0],p=P(id); if(!p||!S.matches.includes(id)||(S.closed||[]).includes(id)||S.blocked.includes(id)) return {redirect:'#/chats'};
 S.unread[id]=0; save();
 return {tab:null,html:`<div id="chatpage"><div class="chead"><button class="ibtn" data-a="back" data-v="#/chats" aria-label="Back">${svg('back')}</button>
  <button class="who" data-a="go" data-v="#/profile/${id}" aria-label="Open ${esc(p.name)}'s profile"><span class="av sm" style="${avStyle(p)}"></span><span style="min-width:0"><span class="nm" style="display:block">${esc(p.name)}, ${p.age} ${p.verified?vb():''}</span>${tierChip(p)}</span></button>
  <button class="pillbtn" data-a="startCall" data-v="${id}" aria-label="Video call"><span class="c">${svg('video')}</span>Video</button>
  <button class="pillbtn red" data-a="go" data-v="#/safety" aria-label="Safety"><span class="c">${svg('shield')}</span>Safety</button>
  <button class="ibtn" data-a="chatMenu" data-v="${id}" aria-label="More options" aria-haspopup="menu">${svg('dots')}</button></div>
  ${acctStatus().status==='break'&&acctStatus().awayNote?`<div class="away-chat" role="note"><b>Your Away note:</b> “${esc(acctStatus().awayNote)}” <span>· ${esc(p.name)} sees this while you're on a break</span></div>`:''}
  <div id="msgs" role="log">${msgsHTML(id)}</div>
  <form class="composer" data-form="send" data-v="${id}"><input id="msgin" type="text" placeholder="Message ${esc(p.name)}" aria-label="Message ${esc(p.name)}" autocomplete="off" enterkeyhint="send"><button type="submit" class="sendb" aria-label="Send">${svg('send')}</button></form></div>`,
  after(){ const m=$('#msgs'); if(m) m.scrollTop=m.scrollHeight; }};
};
function refreshMsgs(id){ const m=$('#msgs'); if(m&&curRoute().name==='chat'&&curRoute().args[0]===id){ m.innerHTML=msgsHTML(id); m.scrollTop=m.scrollHeight; } }
const REPLIES=['Ha, love that. Tell me more?','That sounds great. When are you free this week?','Same here. What are you up to this weekend?','Ok now I\'m curious. Go on.','Sounds like a plan. Somewhere public and bright?'];

/* --- video call (fake) --- */
SCR.call=(a,q)=>{
 const id=a[0],mode=a[1]||'out',p=P(id); if(!p) return {redirect:'#/chats'};
 const cam=!S._camOff, aud=!!S._audioOnly;
 if(mode==='out') return {tab:null,dark:true,html:`<div class="call"><button class="ibtn" style="position:absolute;left:8px;top:10px;color:#fff" data-a="callEnd" data-v="${id}" aria-label="Cancel call">${svg('back')}</button>
  <div class="sub" style="color:#c9bfe6">Calling…</div><div style="font-size:26px;font-weight:800;margin-top:2px">${esc(p.name)}</div>
  <div class="big" style="${avStyle(p)}"></div><div class="pulse" style="color:#c9bfe6">Ringing…</div>
  <div class="private"><b>${svg('eyeoff','style="width:16px;display:inline;vertical-align:-3px"')} Private preview.</b> Only you can see this, and ${esc(p.name)} won't until they answer.</div>
  <div class="self ${cam&&!aud?'':'off'}" style="${cam&&!aud?meAv():''}">${cam&&!aud?'':(aud?'Audio only':'Camera off')}</div>
  <div class="ctr"><button class="cbtn" data-a="camToggle" aria-pressed="${!cam}"><span class="c ${cam?'':'on'}">${svg(cam?'camera':'vidoff')}</span>Camera ${cam?'on':'off'}</button>
   <button class="cbtn" data-a="audioToggle" aria-pressed="${aud}"><span class="c ${aud?'on':''}">${svg('mic')}</span>Audio only</button>
   <button class="cbtn" data-a="callEnd" data-v="${id}"><span class="c end">${svg('hang')}</span>End</button></div>
  <div class="small" style="margin-top:16px;color:#a99fca">Test build: no camera or mic is used.</div>
  <div class="row gap8 mt8" style="flex-wrap:wrap;justify-content:center"><button class="btn sec sm" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.3)" data-a="go" data-v="#/call/${id}/theirview">What ${esc(p.name)} sees</button><button class="btn sm" data-a="go" data-v="#/call/${id}/live">Pretend they answered</button></div></div>`};
 if(mode==='theirview') return {tab:null,dark:true,html:`<div class="call"><button class="ibtn" style="position:absolute;left:8px;top:10px;color:#fff" data-a="back" data-v="#/call/${id}/out" aria-label="Back">${svg('back')}</button>
  <div class="small" style="color:#c9bfe6">This is ${esc(p.name)}'s screen</div><div class="sub" style="color:#c9bfe6;margin-top:6px">Incoming video call</div><div style="font-size:26px;font-weight:800">${esc(S.me.name)}</div>
  <div class="big" style="${meAv()}"></div><div class="private">They only see your profile photo and name while it rings. <b>Never your live camera.</b></div>
  <div class="ctr"><button class="cbtn" data-a="theirDecline" data-v="${id}"><span class="c end">${svg('hang')}</span>Decline</button><button class="cbtn" data-a="theirAccept" data-v="${id}"><span class="c ok">${svg('video')}</span>Accept</button></div></div>`};
 if(mode==='in') return {tab:null,dark:true,html:`<div class="call"><div class="sub" style="color:#c9bfe6;margin-top:10px">Incoming video call</div><div style="font-size:26px;font-weight:800;margin-top:2px">${esc(p.name)}</div>
  <div class="big pulse" style="${avStyle(p)}"></div><div class="private">You only see ${esc(p.name)}'s profile photo and name while it rings. No phone numbers are shared.</div>
  <div class="ctr"><button class="cbtn" data-a="inDecline" data-v="${id}"><span class="c end">${svg('hang')}</span>Decline</button><button class="cbtn" data-a="go" data-v="#/call/${id}/live"><span class="c ok">${svg('video')}</span>Accept</button></div></div>`};
 // live
 return {tab:null,dark:true,html:`<div class="call" style="padding-top:20px"><div class="small" style="color:#9ee7be">● Connected · <span id="ctimer">0:00</span></div>
  <div style="width:100%;flex:1;margin-top:10px;border-radius:22px;${avStyle(p)};background-size:cover;background-position:center 18%;position:relative"><span style="position:absolute;left:12px;bottom:10px;background:rgba(0,0,0,.45);padding:3px 10px;border-radius:999px;font-weight:700">${esc(p.name)}</span></div>
  <div class="self ${cam&&!aud?'':'off'}" style="top:40px;${cam&&!aud?meAv():''}">${cam&&!aud?'':'Camera off'}</div>
  <div class="small" style="margin-top:8px;color:#a99fca">Pretend call. No real video, no phone numbers shared.</div>
  <div class="ctr"><button class="cbtn" data-a="camToggle" aria-pressed="${!cam}"><span class="c ${cam?'':'on'}">${svg(cam?'camera':'vidoff')}</span>Camera</button><button class="cbtn" data-a="micToggle" aria-pressed="${!!S._muted}"><span class="c ${S._muted?'on':''}">${svg(S._muted?'micoff':'mic')}</span>${S._muted?'Unmute':'Mute'}</button><button class="cbtn" data-a="callEnd" data-v="${id}"><span class="c end">${svg('hang')}</span>End</button></div></div>`,
  after(){ let t=0; const el=$('#ctimer'); timer(function tick(){ t++; const e=$('#ctimer'); if(!e) return; e.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0'); timer(tick,1000); },1000); }};
};

/* --- match --- */
SCR.match=(a)=>{
 const p=P(a[0]); if(!p) return {redirect:'#/discover'};
 const stars=[[8,12],[84,18],[20,40],[70,52],[44,8],[90,72],[6,66]].map(([x,y],i)=>`<span class="fl" style="left:${x}%;top:${y}%;animation-delay:${i*.35}s">${i%2?'★':'♥'}</span>`).join('');
 return {tab:null,html:`<div class="match">${stars}<div class="pair"><span class="c a" style="${meAv()}"></span><span class="c b" style="${avStyle(p)}"></span><span class="hrt">${svg('heart','fill="currentColor"')}</span></div>
  <h1 class="brand big">It's a match</h1><div style="margin-top:8px;opacity:.92">You and ${esc(p.nick||p.name)} liked each other.</div>
  ${p.reply?`<span class="chip g mt8" style="background:#1F8A5F;color:#fff">Likely to reply</span>`:''}
  <div class="box" style="margin-top:auto"><b>Matches message free.</b><br>Either of you can go first.</div>
  <button class="btn w" data-a="replace" data-v="#/chat/${p.id}">Send a message</button><button class="btn o mt8" data-a="replace" data-v="#/discover">Keep swiping</button></div>`};
};

/* --- me --- */
SCR.me=(a)=>{
 if(a&&a[0]==='band') return SCR.band();
 const t=tierObj(), m=S.me, pct=completePct();
 const chips=chipsFor(m.f,['kids','babyTl','looking','marriage','marriageTl','workSchedule','relocate','longDistance','money']).slice(0,8);
 return {tab:'me',html:`<div class="pad">${statusBanner('me')}<div class="row"><h1 class="sp">Me</h1><button class="ibtn w" data-a="go" data-v="#/settings" aria-label="Settings">${svg('gear')}</button></div>
  <div class="hero mehero" style="border-radius:22px;margin-top:12px;aspect-ratio:3/2;${meAv()};background-size:cover;background-position:center 22%;overflow:hidden"><div class="shade"></div>${fbPhotoMe()}<div class="info" style="display:flex;align-items:flex-end"><div style="flex:1"><div class="nm" style="font-size:26px">${esc(m.name)}, ${m.age} ${isVer()?vb():''}</div><div style="opacity:.9">${m.nick?'goes by '+esc(m.nick):''}</div></div><button class="btn sm" style="background:#fff;color:var(--ink);box-shadow:none;min-height:34px;font-size:14px" data-a="go" data-v="#/edit">Edit</button></div></div>
  <div class="card mt12"><div class="row"><span class="label g">MY BAND</span><span class="sp"></span>${isVer()?`<span class="chip g" style="padding:3px 10px">${t.name==='Verified'?'Verified':t.name}</span>`:`<span class="chip n" style="padding:3px 10px">Not verified</span>`}</div>
   ${bandFig(t.k,S.me.no||1,t.code+' band')}<div class="row gap8 mt8" style="align-items:baseline"><span class="brand" style="font-size:30px">${t.code}</span><span class="sub">${t.k==='free'?'Free member':t.name+(t.k==='verified'?' with ID':'')}</span></div>
   <button class="btn mt12" data-a="go" data-v="#/me/band">Show my band</button><div class="center sub tiny mt8">Someone scans it. Nothing else is shared.</div></div>
  <div class="card"><div class="row"><div class="sp"><b>Show band on my profile</b><div class="sub small">Off by default. Turn it on to show your band at the top of your profile.</div></div>${tog(S.showBand,'tgl','showBand',false,'Show band on my profile')}</div>
   <hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><b>About me</b><div class="sub small" style="margin:2px 0 10px">${esc(m.bio)||'Add a short bio.'}</div><div class="chips">${chips.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div>
   ${m.plan?`<div class="label mt12">MY 5-YEAR PLAN</div><p style="margin:4px 0 0">${esc(m.plan)}</p>`:''}
   <hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><b>Complete your profile</b><div class="prog mt8" role="progressbar" aria-label="Profile completeness" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><div class="sub small mt4">${pct}% · ${m.photos.length<6?'Add '+(6-m.photos.length)+(m.photos.length===5?' more photo':' more photos'):m.photos.length+' photos. Nice!'}</div></div>
  <div class="list">
   ${li('Preview my profile','How others see you','', 'go','#/preview')}
   ${li('Photos &amp; tips','Insights and free tips','', 'go','#/photos')}
   ${li('Friend statements','Approve what friends wrote',S.statements.some(s=>s.state==='pending')?`<span class="chip" style="padding:2px 9px">${S.statements.filter(s=>s.state==='pending').length} waiting</span>`:'', 'go','#/statements')}
   ${li('Bands &amp; shop','Switch your band, buy packs','', 'go','#/shop')}
   ${li('App icon pack','Pick your app icon and color','', 'go','#/icons')}
   ${li('Safety','Share my date, check-in, panic','', 'go','#/safety')}
   ${li('How Bangle works','The quick tour','', 'go','#/howto?r=1')}</div></div>`};
};
SCR.band=()=>{ const t=tierObj(); return {tab:null,html:`<div class="bandshow"><div class="row"><button class="ibtn" style="color:#fff" data-a="back" data-v="#/me" aria-label="Back">${svg('back')}</button></div>
 <div class="label" style="color:#fff;opacity:.8;margin-top:6px">MY BAND</div><h1 class="mt4" style="color:#fff">${esc(S.me.name)}</h1>
 ${S.qrBand?`<img class="qr" src="img/qr.png" alt="QR code for my band">`:`<div class="qr" style="display:flex;align-items:center;justify-content:center;color:var(--ink);font-weight:700;padding:30px">QR is off. Turn it on in Settings.</div>`}
 ${bandFig(t.k,S.me.no||1,t.code+' band')}<div style="margin-top:10px;font-weight:700;font-size:18px">${esc(S.me.nick)} · ${t.code} · ${stub(S.me.no||1)}</div><div style="opacity:.85;margin-top:6px">Someone scans it. Nothing else is shared.</div>
 <button class="btn mt24" style="background:#fff;color:var(--ink);box-shadow:none" data-a="back" data-v="#/me">Done</button></div>`}; };

/* --- edit profile --- */
SCR.edit=(a)=>a[0]==='fav'?SCR.favpicker(a[1]):a[0]==='order'?SCR.order():a[0]?SCR.editsec(a):({tab:null,html:`${topbar('Edit profile','#/me','<button class="tact" data-a="back" data-v="#/me" style="font-weight:700;color:var(--acc-t);padding:8px 10px">Done</button>')}<div class="pad" style="padding-top:0">
 <div class="label g" style="margin:2px 0 8px">PHOTOS · 3 MINIMUM, UP TO 9</div>${photosRow()}<p class="sub tiny mt8">Tap + to add a photo from your phone. Tap a photo to add a caption, move it or remove it.</p>
 ${S.me.photos.length<6?`<div class="tip">${svg('bulb')}<span>Profiles with 6 photos get nearly 2x the likes of profiles with 3. You have ${S.me.photos.length}.</span></div>`:''}
 <div class="list mt12">${SECTIONS.map(s=>{const [d,t]=secProgress(s.k);return `<button class="secrow" data-a="go" data-v="#/edit/${s.k}"><span class="ic">${svg(s.icon)}</span><span class="t"><b>${s.label}</b><span>${s.sub}</span></span><span class="n">${d} of ${t} done${['interests','addons','favorites'].includes(s.k)?'':'<em>used by filters</em>'}</span>${svg('chev','style="width:16px;color:#aaa6bf"')}</button>`;}).join('')}</div>
 <button class="secrow" data-a="go" data-v="#/edit/order" style="margin-bottom:12px"><span class="ic">${svg('sliders')}</span><span class="t"><b>Profile order</b><span>Choose the order of your sections</span></span>${svg('chev','style="width:16px;color:#aaa6bf"')}</button>
 <div class="card row"><div class="sp"><b>Friend's take</b><div class="sub small">A friend writes a blurb. You approve it. ${S.statements.filter(s=>s.state==='pending').length} waiting · ${S.statements.filter(s=>s.state==='shown').length} of 5 showing</div></div><button class="btn sm" data-a="go" data-v="#/statements">Review</button></div>
 <p class="center sub tiny">Every field is optional. Changes save as you go.</p></div>`});
SCR.order=()=>{ const o=profileOrder(); S.me.order=o;
 return {tab:null,html:`${topbar('Profile order','#/edit')}<div class="pad" style="padding-top:0"><p class="sub small" style="margin:0 4px 10px">These always stay at the top, in this order.</p>
 <div class="list">${['Band','Basics'].map(n=>`<div class="li ordl"><span class="t">${n}</span>${svg('lock','style="width:16px;color:#aaa6bf"')}</div>`).join('')}</div>
 <p class="sub small" style="margin:6px 4px 10px">Put the rest in any order you like. Your photos sit between them.</p>
 <div class="list ordlist" id="ordlist">${o.map((k,i)=>`<div class="li ordm" data-ord="${k}"><span class="grip" data-grip="1" role="button" aria-label="Drag to move ${ORDER_NAMES[k]}"><i></i><i></i><i></i></span><span class="t">${ORDER_NAMES[k]}</span><button class="ibtn" data-a="ordMove" data-v="${k}|-1" ${i===0?'disabled':''} aria-label="Move ${ORDER_NAMES[k]} up">${svg('up')}</button><button class="ibtn" data-a="ordMove" data-v="${k}|1" ${i===o.length-1?'disabled':''} aria-label="Move ${ORDER_NAMES[k]} down">${svg('down')}</button></div>`).join('')}</div>
 <p class="tiny sub center">Drag the handle or use the arrows to reorder.</p><button class="btn sec" data-a="go" data-v="#/preview">Preview my profile</button><button class="btn mt8" data-a="back" data-v="#/edit">Done</button></div>`}; };
function photosRow(){
 const ph=S.me.photos; let h='<div class="photos">';
 const caps=S.me.captions||{};
 ph.slice(0,8).forEach((n,i)=>{ const c=caps[n]; const capH=`<span class="phcap${c?'':' add'}">${c?esc(c):'+ Caption'}</span>`; h+= (n.startsWith('sample')?`<button class="ph sample" data-a="capOpen" data-v="${esc(n)}" aria-label="Photo ${i+1}, ${c?'caption: '+esc(c):'add a caption'}"><span class="nn">${i+1}</span>${svg('camera')}${capH}</button>`:`<button class="ph" style="background-image:url(${photoUrl(n)})" data-a="capOpen" data-v="${esc(n)}" aria-label="Photo ${i+1}, ${c?'caption: '+esc(c):'add a caption'}"><span class="nn">${i+1}</span>${capH}</button>`); });
 if(ph.length<9) h+=`<button class="ph add" data-a="addPhoto" aria-label="Add a sample photo">${svg('plus')}</button>`;
 return h+'</div>';
}
SCR.editsec=(a)=>{
 const k=a[0], sec=SECTIONS.find(s=>s.k===k); if(!sec) return {redirect:'#/edit'};
 const [d,t]=secProgress(k);
 let body='';
 if(k==='interests') body=interestsBody();
 else if(k==='favorites') body=favoritesBody();
 else if(k==='addons') body=addonsBody();
 else body=visibleFields(S.me.f,k).map(f=>fieldCard(f)).join('');
 const hint=k==='basics'?'':'';
 return {tab:null,html:`${topbar(sec.label,'#/edit')}<div class="pad" style="padding-top:0"><div class="sub small" style="margin:0 4px 10px"><span id="prog">${d} of ${t} done</span> · every field is optional. Tap a chosen answer again to clear it.</div>${body}<button class="btn mt12" data-a="back" data-v="#/edit">Done</button></div>`};
};
const hRange=(mn,mx)=>{ const lo=mn<=H_MIN, hi=mx>=H_MAX; if(lo&&hi) return 'Any height'; if(lo) return 'Up to '+hLabel(mx); if(hi) return hLabel(mn)+' and up'; return hLabel(mn)+' to '+hLabel(mx); };
const bodyFor=()=>{ const w=S.filt.interestedIn.vals[0]; return w==='Women'?BODY_W:w==='Men'?BODY_M:BODY_ALL; };
function fieldCard(f){
 const v=S.me.f[f.k];
 if(f.slider){ const n=hInches(v); return `<div class="fcard"><div class="fl">${esc(f.label)}<span class="hint" id="meHTxt">${n==null?'Not set':esc(hLabel(n))}</span></div><div class="rng single"><div class="tr"></div><div class="fl" id="mehfl" style="left:0;width:${n==null?0:(n-H_MIN)/(H_MAX-H_MIN)*100}%"></div><input type="range" id="meH" min="${H_MIN}" max="${H_MAX}" step="1" value="${n==null?68:n}" data-in="meHeight" aria-label="Your height"></div><div class="row tiny sub"><span>Under 4'8"</span><span class="sp"></span><span>7'0"+</span></div>${n==null?'':`<button class="chip pick mt8" data-a="clearField" data-v="height">Clear height</button>`}</div>`; }
 if(f.bySex){
  const sex=S._btEditSex||(S.me.gender==='woman'?'women':'men');
  const opts=sex==='women'?BODY_W:BODY_M;
  return `<div class="fcard"><div class="fl" style="align-items:center">${esc(f.label)}<div class="bt-seg" role="tablist" aria-label="Figure set"><button type="button" role="tab" aria-selected="${sex==='women'}" class="${sex==='women'?'on':''}" data-a="btEditSex" data-v="women">Women</button><button type="button" role="tab" aria-selected="${sex==='men'}" class="${sex==='men'?'on':''}" data-a="btEditSex" data-v="men">Men</button></div></div>${bodyGridHtml({sex,opts,selected:v,multi:false,action:'setField',fieldKey:f.k})}${v?`<div class="row mt8" style="align-items:center"><span class="tiny sub">Selected: <b style="color:var(--ink)">${esc(v)}</b></span><span class="sp"></span><button type="button" class="chip pick" data-a="clearField" data-v="body">Clear</button></div>`:''}</div>`;
 }
 if(f.t) return `<div class="fcard"><div class="fl">${esc(f.label)}</div><input type="text" value="${esc(v||'')}" placeholder="${esc(f.ph||'')}" maxlength="60" data-in="ftext" data-v="${f.k}" aria-label="${esc(f.label)}"></div>`;
 const sel=Array.isArray(v)?v:(v?[v]:[]);
 return `<div class="fcard"><div class="fl">${esc(f.label)}${f.multi?'<span class="hint">pick any</span>':''}${f.k==='marriageTl'||f.k==='babyTl'?'<span class="hint">pick one</span>':''}</div><div class="chips">${f.opts.map(o=>`<button class="chip pick${sel.includes(o)?' sel':''}" role="${f.multi?'checkbox':'radio'}" aria-checked="${sel.includes(o)}" data-a="setField" data-v="${f.k}|${esc(o)}">${esc(o)}</button>`).join('')}</div>${otherBox(f)}${f.k==='politics'?polExtra():''}</div>`;
}
function interestsBody(){
 const sel=S.me.interests, q=(S._tq||'').toLowerCase();
 const groups=Object.entries(TAGS).map(([g,ts])=>[g,ts.filter(t=>!q||t.toLowerCase().includes(q))]).filter(([g,ts])=>ts.length);
 return `<div class="fcard"><div class="fl">Your Top 10 <span class="hint">${sel.length} of 10</span></div><div class="chips" id="seltags">${sel.length?sel.map(t=>`<button class="chip sel" data-a="tag" data-v="${esc(t)}">${esc(t)} ✕</button>`).join(''):'<span class="sub small">Pick up to 10 below.</span>'}</div></div>
 <div class="field"><label for="tq">Search interests</label><input id="tq" type="text" data-in="tq" value="${esc(S._tq||'')}" placeholder="Try Tacos or Hiking" autocomplete="off"></div>
 <div id="tqres">${groups.map(([g,ts])=>`<div class="fcard"><div class="fl">${esc(g)}</div><div class="chips">${ts.map(t=>`<button class="chip pick${sel.includes(t)?' sel':''}" role="checkbox" aria-checked="${sel.includes(t)}" data-a="tag" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`).join('')||'<div class="empty">No interests match that. Try another word.</div>'}</div>
 <p class="sub tiny center">This test build shows a short list. The real app has 782 tags in 31 groups.</p>`;
}
function favoritesBody(){
 meFavs();
 const cats=FAV_CATS.map(c=>{
  const ids=S.me.favs[c.k]||[];
  const n=ids.length;
  return `<button class="favsec" data-a="go" data-v="#/edit/fav/${c.k}"><span class="t"><b>${esc(c.label)}</b><span>${n?n+' of '+FAV_MAX:'Up to '+FAV_MAX+' · type to search'}</span></span>${svg('chev','style="width:16px;color:#aaa6bf"')}</button>${n?favRow(c.k,ids):''}`;
 }).join('');
 const sel=S.me.causes||[];
 return `${cats}
 <div class="fcard"><div class="fl">Causes I care about <span class="hint">${sel.length} of 10</span></div><div class="chips">${CAUSES.map(c=>`<button class="chip pick${sel.includes(c)?' sel':''}" role="checkbox" aria-checked="${sel.includes(c)}" data-a="cause" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
 <p class="sub tiny center">Every line is optional. Pictures in this test build are stand-in art, not real logos or posters.</p>`;
}
function favSearch(k,q){
 const cat=FAV_CATS.find(c=>c.k===k); if(!cat) return [];
 q=(q||'').trim().toLowerCase();
 if(!q) return [];
 return cat.items.filter(it=>{
  const blob=[it.name,it.short,it.by,it.sub,it.league,it.country,it.year,it.platform].filter(Boolean).join(' ').toLowerCase();
  return blob.includes(q);
 });
}
function favResultRow(k,it,on){
 const sub=it.sub?`<span class="s">${esc(it.sub)}</span>`:(it.by?`<span class="s">${esc(it.by)}</span>`:'');
 const icon=it.icon||'book', color=it.color||'#1a1624';
 return `<button class="favac${on?' on':''}" data-a="favToggle" data-v="${k}|${it.id}" aria-label="${on?'Remove':'Add'} ${esc(it.name)}"><span class="favswatch sm" style="background:${color}"><img class="favico" src="img/fav/icons/${icon}.svg" alt=""></span><span class="t"><b>${esc(it.name)}</b>${sub}</span>${on?'<span class="tag">Added</span>':''}</button>`;
}
function favResultsHTML(k,q){
 meFavs();
 const sel=new Set(S.me.favs[k]||[]);
 const cat=FAV_CATS.find(c=>c.k===k);
 const hits=favSearch(k,q);
 if(!(q||'').trim()) return `<div class="empty" style="padding:22px 8px">Start typing to search ${cat.items.length} sample ${({teams:'teams',artists:'artists',songs:'songs',movies:'movies',shows:'shows',books:'books',games:'games'})[cat.k]||'picks'}. A few letters is enough. The real app searches the full list.</div>`;
 if(!hits.length) return `<div class="empty" style="padding:22px 8px">Nothing matches “${esc(q)}”. Try another spelling.</div>`;
 const show=hits.slice(0,24);
 const more=hits.length>show.length?`<div class="tiny sub center" style="padding:8px">Keep typing to narrow ${hits.length} matches.</div>`:'';
 return show.map(it=>favResultRow(k,it,sel.has(it.id))).join('')+more;
}
function liftFavSearch(){
 const el=document.activeElement;
 if(!el||el.id!=='favq') return;
 if(!(el.value||'').trim()) return;
 const box=el.closest('.favsearch')||el;
 box.scrollIntoView({block:'start'});
}
SCR.favpicker=(k)=>{
 const cat=FAV_CATS.find(c=>c.k===k); if(!cat) return {redirect:'#/edit/favorites'};
 meFavs();
 const ids=S.me.favs[k]||[];
 const q=S._favq&&S._favk===k?S._favq:'';
 return {tab:null,html:`${topbar(cat.label,'#/edit/favorites')}<div class="pad" style="padding-top:0">
  <div class="sub small" style="margin:0 4px 10px">${ids.length} of ${FAV_MAX} · type a name and tap to add</div>
  ${ids.length?`<div class="fcard"><div class="fl">On your profile</div>${ids.map(id=>{const it=favItem(k,id); return it?`<div class="favsel">${favTile(k,it)}<button class="chip sel" data-a="favToggle" data-v="${k}|${id}">Remove</button></div>`:''}).join('')}</div>`:''}
  <div class="field favsearch"><label for="favq">Search</label><input id="favq" type="search" data-in="favq" data-v="${k}" value="${esc(q)}" placeholder="Start typing…" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
  <div id="favhits" class="favhits">${favResultsHTML(k,q)}</div>
 </div>`,after:()=>{ const n=$('#favq'); if(n){ n.focus(); const v=n.value||''; n.setSelectionRange(v.length,v.length); if(v.trim()) liftFavSearch(); } }};
};

function addonsBody(){
 const m=S.me, prompts=m.prompts&&m.prompts.length?m.prompts:[[PROMPTS[0],'']];
 const paid=isPaid();
 return `<div class="fcard"><div class="fl">About me</div><textarea class="ta" rows="3" maxlength="300" data-in="bio" aria-label="About me" style="width:100%;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;font-size:16px;outline:0;resize:none">${esc(m.bio)}</textarea>
  <div class="tip">${svg('bulb')}<span>Tip: be specific. "Tacos on Michigan Ave" gives someone something to reply to. Two or three lines is plenty.</span></div>
  ${paid?`<button class="btn sec sm" data-a="wingman">✨ Draft with Wingman (AI)</button><div class="tiny sub mt4">AI bio help. You edit it. Nothing posts until you tap Save.</div>`:`<div class="row gap8"><span class="lockbadge">${svg('lock')} Wingman bio help is on Violet, Gold and Holo</span></div>`}</div>
 <div class="fcard"><div class="fl">My 5-year plan <span class="hint">can be used as a filter</span></div><textarea rows="3" maxlength="200" data-in="plan" aria-label="My 5-year plan" style="width:100%;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;font-size:16px;outline:0;resize:none">${esc(m.plan)}</textarea><div class="cnt"><span id="plancnt">${(m.plan||'').length}</span> / 200</div></div>
 <div class="fcard"><div class="fl">Prompts <span class="hint">up to 3</span></div>${prompts.map((p,i)=>`<div style="margin-bottom:12px"><button class="ppick" data-a="promptPick" data-v="w|${i}" aria-label="Prompt: ${esc(p[0])}. Tap to change"><span>${esc(p[0])}</span><em>Change</em></button><input type="text" value="${esc(p[1])}" data-in="prompt" data-v="${i}" placeholder="Your answer" maxlength="140" aria-label="Answer to ${esc(p[0])}"></div>`).join('')}${prompts.length<3?`<button class="btn sec sm" data-a="promptPick" data-v="w|new">Add a prompt</button>`:''}<div class="tiny sub mt8">Tap a prompt to pick a different one, or write your own.</div></div>
 <div class="fcard"><div class="fl">Green flags <span class="hint">3 max</span></div>${flagInputs('green')}</div>
 <div class="fcard"><div class="fl">Red flags <span class="hint">3 max</span></div>${flagInputs('red')}</div>
 <div class="fcard"><div class="fl">Voice prompt <span class="hint">one, up to 30s</span></div>
  ${m.voice&&m.voice.prompt?`<button class="ppick" data-a="promptPick" data-v="v" aria-label="Voice prompt: ${esc(m.voice.prompt)}. Tap to change"><span>${esc(m.voice.prompt)}</span><em>Change</em></button><div id="vrec34">${vrecHtml34()}</div><button class="btn quiet sm mt8" data-a="clearVoice">Remove voice prompt</button>`:`<div class="sub small">Pick a prompt from the list, or write your own, then record your answer. Up to 30 seconds.</div><button class="btn sec sm mt8" data-a="promptPick" data-v="v">Pick a voice prompt</button>`}</div>
`;
}

const flagInputs=k=>[0,1,2].map(i=>`<input type="text" style="margin-bottom:6px" value="${esc((S.me[k]||[])[i]||'')}" data-in="flag" data-v="${k}|${i}" placeholder="${k==='green'?'A green flag':'A red flag'}" maxlength="30" aria-label="${k} flag ${i+1}">`).join('');

/* --- photos & tips --- */
SCR.photos=()=>{
 const ph=S.me.photos;
 const best=ph.length>1&&ph[0]!=='marcus-b'?1:0; // pretend photo 2 performs best until moved
 const topIdx=ph.indexOf('marcus-b'), showIns=ph.length>1&&topIdx>0;
 return {tab:null,html:`${topbar('Photos & tips','#/me')}<div class="pad" style="padding-top:0">
  <div class="card"><div class="label g">YOUR PHOTOS</div><div class="mt8">${photosRow()}</div>${ph.length<6?`<div class="tip">${svg('bulb')}<span>You have ${ph.length}. Profiles with 6 photos get nearly 2x the likes of profiles with 3.</span></div>`:''}</div>
  <div class="card"><div class="label">PHOTO INSIGHTS · ONLY YOU SEE THIS</div>${showIns?`<div class="ins mt8"><span class="av sm" style="background-image:url(img/marcus-b.jpg);border-radius:12px"></span><div style="flex:1"><b>Photo ${topIdx+1} gets the most likes</b><div class="sub small">Smiling, solo, good light. It gets about 1.6x more likes than your first photo.</div></div></div><button class="btn sm mt12" data-a="photoFirst">Move it to first</button>`:`<div class="ins mt8"><span class="av sm" style="background-image:url(img/${ph[0]}.jpg);border-radius:12px"></span><div style="flex:1"><b>Your best photo is already first</b><div class="sub small">Nice. We'll tell you if another one starts doing better.</div></div></div>`}<div class="tiny sub mt8">Free for everyone. Private to you.</div></div>
  <div class="label g" style="margin:14px 0 8px">FREE TIPS (NOT AI)</div>
  ${TIPS.map(t=>`<div class="tipcard"><span class="chip" style="padding:2px 9px;font-size:11px">${t.tag}</span><b>${esc(t.t)}</b><div class="sub" style="font-size:13.5px">${esc(t.d)}</div></div>`).join('')}</div>`};
};

/* --- statements --- */
SCR.statements=()=>{
 const pend=S.statements.filter(s=>s.state==='pending'), shown=S.statements.filter(s=>s.state==='shown'), hid=S.statements.filter(s=>s.state==='hidden');
 const card=(s,kind)=>`<div class="stmt"${kind==='pend'?' style="border:1.5px solid var(--acc)"':''}><div class="by"><span class="a">${esc(s.name[0])}</span><b>${esc(s.name.split(' ')[0])}${s.rel?', '+esc(lc(s.rel)):''}</b>${s.web?'<span class="tchip webf">Friend, not on Bangle</span>':s.v?vb():'<span class="tchip free">Not verified</span>'}<span class="tiny sub">${esc(s.when&&s.when!==s.rel?s.when:'')}</span></div><div style="font-size:15px">${esc(s.text)}</div><div class="tiny sub mt4">${s.text.length} / 200</div>
  ${kind==='pend'?`<div class="row gap8 mt8"><button class="btn sm" style="flex:1" data-a="stShow" data-v="${s.id}">Show on profile</button><button class="btn sec sm" style="flex:1" data-a="stHide" data-v="${s.id}">Hide</button></div>`:`<div class="ac"><button class="rm" data-a="stRemove" data-v="${s.id}">Remove</button><button data-a="${kind==='hid'?'stShow':'stHide'}" data-v="${s.id}">${kind==='hid'?'Show':'Hide'}</button><button class="rp" data-a="stReport" data-v="${s.id}">Report</button></div>`}</div>`;
 return {tab:null,html:`${topbar('Friend statements','#/edit')}<div class="pad" style="padding-top:0"><p class="sub small" style="margin:0 4px 12px">You choose what shows. Up to 5 are on your profile.</p>
  ${pend.length?`<div class="label" style="margin-bottom:8px">WAITING FOR YOU · ${pend.length}</div>${pend.map(s=>card(s,'pend')).join('')}`:''}
  <div class="label g" style="margin:10px 0 8px">SHOWING ON YOUR PROFILE · ${shown.length} OF 5</div>${shown.map(s=>card(s,'shown')).join('')||'<div class="empty sm36"><div class="em" aria-hidden="true">💌</div><h2>Nothing showing yet</h2><p>When you approve a statement from a friend, it shows up here.</p></div>'}
  ${hid.length?`<div class="label g" style="margin:10px 0 8px">HIDDEN · ${hid.length}</div>${hid.map(s=>card(s,'hid')).join('')}`:''}
  <div class="card flat mt12"><b>How it works</b><div class="sub small mt4">Hidden until you approve. You can't edit a friend's words. If a friend edits, it comes back to you. Pending ones never expire.</div></div>
  <div class="card mt12"><b>Ask a friend</b><div class="sub small mt4">Friends on Bangle write in the app. Friends who aren't on Bangle can use your link on the web. No app, account, $1 or ID needed.</div><button class="btn mt12" data-a="go" data-v="#/friend-link">Share my friend link</button></div>
  <button class="btn sec mt8" data-a="go" data-v="#/write-statement">See what a member friend sees (test mode)</button></div>`};
};
const REL_OPTS=['Best friend','Friend','Family','Coworker','Roommate'];
function relPicker(){ const r=S._stRel||''; const custom=r&&!REL_OPTS.includes(r); return `<div class="fcard"><div class="fl">Who are you to ${esc(S.me.nick)}?</div><div class="chips">${REL_OPTS.map(o=>`<button class="chip pick${r===o?' sel':''}" role="radio" aria-checked="${r===o}" data-a="stRel" data-v="${o}">${o}</button>`).join('')}<button class="chip pick${S._stRelOwn||custom?' sel':''}" data-a="stRelOwn">Write your own</button></div>${S._stRelOwn||custom?`<input type="text" class="mt8" value="${esc(custom?r:'')}" data-in="stRelTxt" maxlength="24" placeholder="Like: Cousin, or Old teammate" aria-label="Who you are to ${esc(S.me.nick)}">`:''}</div>`; }
SCR['write-statement']=()=>({tab:null,html:`<div class="pad" style="padding-top:8px"><div class="row"><button class="ibtn" data-a="back" data-v="#/statements" aria-label="Close">${svg('x')}</button><h1 style="font-size:21px;margin-left:4px">Write about ${esc(S.me.nick)}</h1></div>
  <div class="card mt12 row gap12"><span class="av" style="${meAv()}"></span><div><b>${esc(S.me.nick)} invited you</b><div class="sub small">You joined with his link, so you can write one statement about him.</div></div></div>
  <div class="field"><label>Name</label><div style="padding:6px 0;font-weight:700">Alex F. <span class="tiny sub" style="font-weight:500">from your Bangle account</span></div></div>
  ${relPicker()}
  <div class="field"><label for="stxt">Your statement</label><textarea id="stxt" rows="5" maxlength="200" data-in="stmt" style="min-height:120px">${esc(S._stmt||'')}</textarea><div class="cnt"><span id="stcnt">${(S._stmt||'').length}</span> / 200</div></div>
  <div class="card flat"><div class="ck" style="margin:3px 0"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Text only. No links, phone numbers or money asks.</div><div class="ck" style="margin:3px 0"><span class="vbadge">${svg('check','stroke-width="3"')}</span>${esc(S.me.nick)} picks whether it shows. He can't change your words.</div><div class="ck" style="margin:3px 0"><span class="vbadge">${svg('check','stroke-width="3"')}</span>You can edit or delete it any time.</div></div>
  <div class="card row gap12"><span class="av sm" style="background:var(--acc-soft2);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--acc-t)">A</span><div><b>Posting as Alex F.</b><div class="sub small">Your first name and Verified check show.</div></div></div>
  <button class="btn" id="stsend" data-a="stSend" ${(S._stmt||'').trim()?'':'disabled'}>Send to ${esc(S.me.nick)}</button><button class="btn quiet mt8" data-a="back" data-v="#/statements">Not now</button></div>`});
/* No-account friend link (Dec 6 2026). Demo only: no link is made and no text is sent. */
const FRIEND_URL='bangle.app/f/marc-7Q2K';
SCR['friend-link']=()=>({tab:null,html:`${topbar('My friend link','#/statements')}<div class="pad" style="padding-top:0">${testBanner()}
  <div class="card center"><div class="label g">YOUR LINK</div><div class="flink">${FRIEND_URL}</div><div class="row gap8 mt12"><button class="btn sm" style="flex:1" data-a="fakeShare" data-v="copy">Copy link</button><button class="btn sec sm" style="flex:1" data-a="fakeShare" data-v="share">Share</button></div><div class="tiny sub mt8">Test build: this link is pretend and doesn't open anything.</div></div>
  <div class="card"><b>What your friend sees</b><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>A simple web page. No app, no account, no $1, no ID.</div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Their first name, who they are to you, and a statement (200 characters).</div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>A text code to their phone. You never see their number.</div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>It shows "Friend, not on Bangle" next to their name, after you approve it.</div></div>
  <button class="btn" data-a="go" data-v="#/friend-web">Preview the web page</button></div>`});
SCR['friend-web']=(a,q)=>{
 const st=q.step||'';
 if(st==='code') return {tab:null,html:`<div class="webpage"><div class="webbar">${svg('lock')} ${FRIEND_URL}</div><div class="pad"><h1 style="font-size:22px">Enter your code</h1><p class="sub mt4">We texted a 6-digit code to the number you typed. Test build: nothing is sent, any 6 digits work.</p><div class="field mt12"><label for="fwcode">6-digit code</label><input id="fwcode" inputmode="numeric" maxlength="6" value="123456"></div><button class="btn" data-a="fwSubmit">Send my statement</button><button class="btn quiet mt8" data-a="back" data-v="#/friend-web">Back</button></div></div>`};
 if(st==='done') return {tab:null,html:`<div class="webpage"><div class="webbar">${svg('lock')} ${FRIEND_URL}</div><div class="pad center" style="padding-top:40px"><div style="font-size:44px">💌</div><h1 class="mt8">Sent to ${esc(S.me.nick)}</h1><p class="sub mt4">He picks whether it shows. You can't be contacted through this page.</p><button class="btn mt16" data-a="replace" data-v="#/statements">Back to the app (test mode)</button></div></div>`};
 const ok=(S._fwName||'').trim()&&(S._stRel||'').trim()&&(S._stmt||'').trim()&&(S._fwPhone||'').replace(/\D/g,'').length>=10;
 return {tab:null,html:`<div class="webpage"><div class="webbar">${svg('lock')} ${FRIEND_URL}</div><button class="webback" data-a="back" data-v="#/friend-link">${svg('back')} Back to the app (test build only)</button><div class="pad" style="padding-top:6px">
  <div class="row gap12"><span class="av" style="${meAv()}"></span><div><b role="heading" aria-level="1" style="font-size:18px">Write something about ${esc(S.me.nick)}</b><div class="sub small">${esc(S.me.nick)} asked you for a friend statement on Bangle.</div></div></div>
  <div class="field mt12"><label for="fwname">Name</label><input id="fwname" type="text" maxlength="20" data-in="fwName" value="${esc(S._fwName||'')}" placeholder="Your first name"></div>
  ${relPicker()}
  <div class="field"><label for="fwtxt">Your statement</label><textarea id="fwtxt" rows="4" maxlength="200" data-in="stmt" style="min-height:100px">${esc(S._stmt||'')}</textarea><div class="cnt"><span id="stcnt">${(S._stmt||'').length}</span> / 200</div></div>
  <div class="field"><label for="fwphone">Your phone number</label><input id="fwphone" type="tel" inputmode="tel" data-in="fwPhone" value="${esc(S._fwPhone||'')}" placeholder="(313) 555-0199"><div class="tiny sub mt4">Only to send you a code. ${esc(S.me.nick)} never sees it. One statement per phone number.</div></div>
  <button class="btn" id="fwnext" data-a="fwNext" ${ok?'':'disabled'}>Text me a code</button>
  <p class="tiny sub center mt8">Text only. No links, phone numbers or money asks. It shows as "Friend, not on Bangle."</p></div></div>`};
};

/* --- filters --- */
const fsumm=k=>{ const c=S.filt.f[k]; if(!fActive(k,c)) return 'Any'; if(k==='height') return hRange(c.min,c.max); return c.vals.join(', '); };
const fmode=k=>{ const c=S.filt.f[k]; return fActive(k,c)?c.mode:'any'; };
const OPTS_FOR=k=>FBY[k].opts;
SCR.filters=()=>{
 const F=S.filt, ver=isVer(), n=poolCount();
 const ageTxt=`${F.age.min} to ${F.age.max>=60?'60+':F.age.max}`;
 const distTxt=F.dist.max>=100?'Anywhere':F.dist.max+' mi';
 const row=k=>{ const f=FBY[k], lk=!canF(k); return `<button class="frow${lk?' lk':''}" data-a="${lk?'filterLocked':'go'}" data-v="${lk?'':'#/filter/'+k}"><span class="t"><b>${esc(f.label)}</b><span>${esc(fsumm(k))}</span></span>${lk?`<span class="lockbadge">${svg('lock')}Verified</span>`:modePill(fmode(k))}${svg('chev')}</button>`; };
 const moreOpen=S._moreF;
 return {tab:null,html:`${topbar('Filters','#/discover','<button class="tact" data-a="filtReset" style="font-weight:700;color:var(--acc-t);padding:8px 10px">Reset</button>')}<div class="pad" style="padding-top:0">
  <p class="sub small" style="margin:0 2px 10px;line-height:1.4">${ver?'Preference means shown first.<br>Dealbreaker means hidden if it doesn\'t match.':passOn('filters')?`All filters are unlocked for ${hoursLeft('filters')} more hours (day extra).`:'Free members can filter by age, distance, who you\'re interested in and what they\'re looking for. Everything else unlocks with Verified.'}</p>
  <div class="card" style="padding:12px 14px 14px"><div class="row"><b class="sp" style="font-size:16px">Age</b><button data-a="cycleMode" data-v="age">${modePill(F.age.mode)}</button><b id="ageTxt" style="color:var(--acc-t);margin-left:12px">${ageTxt}</b></div>
   <div class="rng"><div class="tr"></div><div class="fl" id="agefl"></div><input type="range" id="ageMin" min="18" max="60" value="${F.age.min}" data-in="age" aria-label="Minimum age"><input type="range" id="ageMax" min="18" max="60" value="${F.age.max}" data-in="age" aria-label="Maximum age"></div><div class="row tiny sub"><span>18</span><span class="sp"></span><span>60+</span></div></div>
  <div class="card" style="padding:12px 14px 14px"><div class="row"><b class="sp" style="font-size:16px">Distance</b><button data-a="cycleMode" data-v="dist">${modePill(F.dist.mode)}</button><b id="distTxt" style="color:var(--acc-t);margin-left:12px">${distTxt}</b></div>
   <div class="rng"><div class="tr"></div><div class="fl" id="distfl"></div><input type="range" id="distR" min="1" max="100" value="${F.dist.max}" data-in="dist" aria-label="Maximum distance in miles"></div><div class="row tiny sub"><span>1 mi</span><span class="sp"></span><span>Anywhere</span></div></div>
  <div class="card"><b style="font-size:16px">Interested in</b><div class="chips mt8">${['Women','Men','Everyone'].map(o=>`<button class="chip pick${F.interestedIn.vals.includes(o)?' sel':''}" role="radio" aria-checked="${F.interestedIn.vals.includes(o)}" data-a="interestedIn" data-v="${o}">${o}</button>`).join('')}</div></div>
  ${ver||passOn('filters')?'':`<div class="unlock"><b style="font-size:18px">Unlock every filter</b><p class="small" style="opacity:.8;margin:6px 0 0">Height, Kids, Marriage, Smoking and more. Preference or Dealbreaker. Free forever once you're Verified.</p><button class="btn" data-a="go" data-v="#/verify">Get Verified for $1</button></div>${dayOfferBtn('filters')}<div style="height:12px"></div>`}
  <div class="list">${FILTER_TOP.map(row).join('')}</div>
  ${moreOpen?`<div class="list">${FILTER_ALL.slice(FILTER_TOP.length).map(row).join('')}</div>`:''}
  <button class="btn sec sm" style="margin:0 auto 12px" data-a="moreFilters">${moreOpen?'Show fewer filters':'Show more filters'}</button>
  <div class="list"><div class="li sb-frow"><span class="t">Service Badges Only<span class="s">First responders, medical staff, teachers and military</span><button type="button" class="sb-link" data-a="sbInfo35">How Service Badges work</button></span>${tog(ver&&F.verifiedOnly,'tgl','verifiedOnly',!ver,'Service Badges Only')}</div>
   <div class="li"><span class="t">Likely to reply<span class="s">People who answer most chats within about 2 days</span></span>${tog(ver&&F.likely,'tgl','likely',!ver,'Likely to reply')}</div></div>
  <div style="height:70px"></div></div><div class="showbar"><div id="hiders" class="hiders">${n>0?'':hiderHTML()}</div><button class="btn" id="showN" data-a="go" data-v="#/discover">${n>0?`Show ${n} ${n===1?'person':'people'}`:'No one matches yet'}</button></div>`,
  after(){ syncRanges(); }};
};
function syncRanges(){
 const hm=$('#hMin'), hx=$('#hMax'); if(hm&&hx){ const fl=$('#hfl'), lo=(+hm.value-H_MIN)/(H_MAX-H_MIN)*100, hi=(+hx.value-H_MIN)/(H_MAX-H_MIN)*100; fl.style.left=lo+'%'; fl.style.width=(hi-lo)+'%'; }
 const F=S.filt, mn=$('#ageMin'), mx=$('#ageMax'); if(mn&&mx){ const lo=(F.age.min-18)/42*100, hi=(F.age.max-18)/42*100; const fl=$('#agefl'); fl.style.left=lo+'%'; fl.style.width=(hi-lo)+'%'; }
 const d=$('#distR'); if(d){ const fl=$('#distfl'); fl.style.left='0'; fl.style.width=((F.dist.max-1)/99*100)+'%'; }
}
function updateCount(){ const n=poolCount(); const b=$('#showN'); if(b) b.textContent=n>0?`Show ${n} ${n===1?'person':'people'}`:'No one matches yet'; const h=$('#hiders'); if(h) h.innerHTML=n>0?'':hiderHTML(); const fc=$('#fcnt'); if(fc) fc.textContent=`${n} ${n===1?'person matches':'people match'} right now`; }
SCR.filter=(a)=>{
 const k=a[0], f=FBY[k]; if(!f||!canF(k)) return {redirect:'#/filters'};
 const c=S.filt.f[k]||(k==='height'?{mode:'any',min:H_MIN,max:H_MAX,vals:[]}:{mode:'any',vals:[]});
 const anyOn=!fActive(k,c), dealOn=!anyOn&&c.mode==='deal', n=poolCount();
 let choices;
 if(k==='height'){
  const mn=c.min==null?H_MIN:c.min, mx=c.max==null?H_MAX:c.max;
  choices=`<div class="card" style="padding:14px 14px 16px"><div class="row"><b class="sp" style="font-size:16px">Height</b><b id="hTxt" style="color:var(--acc-t)">${hRange(mn,mx)}</b></div>
   <div class="rng"><div class="tr"></div><div class="fl" id="hfl"></div><input type="range" id="hMin" min="${H_MIN}" max="${H_MAX}" step="1" value="${mn}" data-in="hrange" aria-label="Shortest height"><input type="range" id="hMax" min="${H_MIN}" max="${H_MAX}" step="1" value="${mx}" data-in="hrange" aria-label="Tallest height"></div><div class="row tiny sub"><span>Under 4'8"</span><span class="sp"></span><span>7'0"+</span></div></div>`;
 } else {
  if(k==='body'){
   const w=S.filt.interestedIn.vals[0];
   const showToggle=(w!=='Women'&&w!=='Men');
   const sex=w==='Women'?'women':w==='Men'?'men':(S._btFiltSex||'women');
   const opts=sex==='women'?BODY_W:BODY_M;
   const note=`<div class="row" style="align-items:center;margin:0 4px 8px;gap:8px"><span class="sub small sp">${w==='Women'?"Women's figures (interested in women)":w==='Men'?"Men's figures (interested in men)":"Switch between Women & Men figures"}</span>${showToggle?`<div class="bt-seg" role="tablist" aria-label="Figure set"><button type="button" role="tab" aria-selected="${sex==='women'}" class="${sex==='women'?'on':''}" data-a="btFiltSex" data-v="women">Women</button><button type="button" role="tab" aria-selected="${sex==='men'}" class="${sex==='men'?'on':''}" data-a="btFiltSex" data-v="men">Men</button></div>`:''}</div>`;
   choices=`${note}${bodyGridHtml({sex,opts,selected:c.vals,multi:true,action:'filtOpt',fieldKey:k})}${c.vals.length?`<p class="sub tiny mt8" style="margin-left:4px">Selected: ${esc(c.vals.join(', '))}</p>`:''}`;
  } else {
   const opts=f.opts;
   choices=`<div class="list">${opts.map(o=>{const on=c.vals.includes(o);return `<button class="li" role="checkbox" aria-checked="${on}" data-a="filtOpt" data-v="${k}|${esc(o)}"><span class="cb${on?' on':''}">${svg('check','stroke-width="3"')}</span><span class="t">${esc(o)}</span></button>`;}).join('')}</div>`;
  }
 }
 const multiNote=k==='height'?'Slide both ends to the heights you want.':(k==='babyTl'||k==='marriageTl')?'Pick every timeline you\'re OK with.':'Pick every answer you\'re OK with.';
 return {tab:null,html:`${topbar(f.label,'#/filters')}<div class="pad fdetail" style="padding-top:0"><p class="sub small" style="margin:0 4px 10px">${multiNote}</p>${choices}
  <div class="list fmodes"><button class="li" role="checkbox" aria-checked="${anyOn}" data-a="fAny" data-v="${k}"><span class="cb${anyOn?' on':''}">${svg('check','stroke-width="3"')}</span><span class="t">Any<span class="s">${k==='height'?'All heights. This filter is off.':'Allow everyone. This filter is off.'}</span></span></button>
  <button class="li" role="checkbox" aria-checked="${dealOn}" data-a="fDeal" data-v="${k}"><span class="cb${dealOn?' on':''}">${svg('check','stroke-width="3"')}</span><span class="t">Dealbreaker<span class="s">Hide anyone who doesn't match.</span></span></button></div>
  <p class="sub small" id="fmodeTxt" style="margin:2px 4px 8px">${anyOn?'Any is on, so this filter is off.':dealOn?'Dealbreaker: people who don\'t match are hidden.':'Neither box checked means Preference: people who match are shown first, with a higher match score.'}</p></div>
  <div class="showbar"><div id="hiders" class="hiders">${n>0?'':hiderHTML()}</div><p class="center small sub" id="fcnt" style="margin:0 0 8px">${n} ${n===1?'person matches':'people match'} right now</p><button class="btn" data-a="back" data-v="#/filters">Done</button></div>`,
  after(){ syncRanges(); }};
};

/* --- shop --- */
SCR.shop=(a,q)=>{
 const tab=q.t==='packs'?'packs':'bands'; const ver=isVer();
 const head=`<div class="pad" style="padding-bottom:0"><h1>Bands &amp; shop</h1><p class="sub small mt4" style="margin-bottom:10px">${tab==='bands'?'Pick the band that fits. Switch any time.':ver?'Packs never expire.':'Packs are for Verified and paid members. Free members can get day extras.'}</p>${testBanner()}<div class="seg" style="margin-bottom:12px"><button class="${tab==='bands'?'on':''}" data-a="replace" data-v="#/shop">Bands</button><button class="${tab==='packs'?'on':''}" data-a="replace" data-v="#/shop?t=packs">Packs &amp; add-ons</button></div></div>`;
 if(tab==='bands') return {tab:'shop',html:head+`<div class="pad" style="padding-top:0">${TIERS.map(t=>{const cur=t.k===S.tier;return `<button class="card${cur?' hl':''}" style="width:100%;text-align:left;display:block" data-a="bandPick" data-v="${t.k}">${bandFig(t.k,S.me.no||1,t.code+' band')}<div class="row mt8" style="flex-wrap:wrap;gap:4px 8px"><span class="brand" style="font-size:24px;white-space:nowrap">${t.code}</span><span class="sub">${t.name}</span>${cur?'<span class="chip" style="padding:2px 10px">Your band</span>':''}<span class="sp"></span><span style="text-align:right"><b style="font-size:20px">${t.price}</b><span class="sub tiny" style="display:block">${t.per}</span></span></div><div class="sub small mt4">${t.line.join(' · ')}</div></button>`;}).join('')}</div>`};
 const b=S.bal;
 return {tab:'shop',html:head+`<div class="pad" style="padding-top:0">
  <div class="card flat" aria-label="Your balance"><div class="label g">YOUR BALANCE</div><div class="chips mt8">${(()=>{const n=isVer()?b.standouts+S.weeklyStandout:0; const c=(k,ic,v,one,many)=>`<button class="chip ichip" type="button" data-a="info" data-v="${k}" aria-label="What is ${INFO[k].name}? You have ${v} ${v===1?one:many}.">${ic} ${v} ${v===1?one:many} <span class="ii" aria-hidden="true">ⓘ</span></button>`; return c('frontrow','★',n,'Front Row','Front Rows')+c('glow','⚡',b.boosts,'Glow','Glows')+c('headliner','☀',b.spotlights,'Headliner','Headliners');})()}<span class="chip">💬 ${b.openers} opening message${b.openers===1?'':'s'}</span></div>${S.adFreeDays&&!S.adFree?`<div class="small sub mt8">${S.adFreeDays} ad-free days from your Welcome Pack.</div>`:''}</div>
  ${ver?'':`<div class="card dayxc"><div class="label g">DAY EXTRAS FOR FREE MEMBERS</div><div class="sub small" style="margin:4px 0 4px">For people who'd rather not verify yet. None of these put you in front of anyone.</div>${Object.keys(DAY_X).map(k=>passOn(k)||(k==='likes'&&likeCap()>25)?`<div class="dayx on"><span><b>${DAY_X[k].name}</b><i>${k==='likes'?'Added for today':hoursLeft(k)+(hoursLeft(k)===1?' hour left':' hours left')}</i></span><em>On</em></div>`:dayOfferBtn(k)).join('')}<button class="btn mt12" data-a="go" data-v="#/verify">Verify once for $1</button></div>`}
  <div class="grid2">${PACKS.map(p=>`<div class="packw"><button class="card" style="text-align:left;margin:0;position:relative;width:100%;height:100%" data-a="packOpen" data-v="${p.k}"><span style="color:var(--acc-t);width:22px;display:block">${svg(p.icon)}</span><b style="display:block;margin-top:6px">${p.name}</b><b style="color:var(--acc-t);font-size:17px;display:block">${p.opts[0][0]} for ${p.opts[0][1]}</b><span class="sub tiny">${p.opts.slice(1).map(o=>o[0]+' for '+o[1]).join(' · ')}</span>${ver?'':`<span class="lockbadge" style="position:absolute;top:10px;right:10px">${svg('lock')}</span>`}</button>${PACK_INFO[p.k]?infoBtn(PACK_INFO[p.k],'oncard'+(ver?'':' withlock')):''}</div>`).join('')}</div>
  <div class="card mt12 row gap12"><div class="sp"><b>Ad-free for 1 year</b><div class="sub small">$9.99 for 1 year. Verified members only.<br>Paid bands already have no ads.</div></div>${S.adFree||isPaid()?`<span class="chip g">${isPaid()?'Included':'Done'}</span>`:`<button class="btn sm" data-a="removeAds">$9.99</button>`}</div>
  <button class="card" style="width:100%;text-align:left;display:block" data-a="aiOpen"><img class="band" src="img/band-ai.png" alt="AI Companion band"><b style="display:block;margin-top:8px;font-size:17px">AI Companion</b><div class="sub tiny">Add-on · 18+ · clearly labeled AI · only you see this band</div><div class="row mt8"><b style="font-size:20px;color:var(--acc-t)">$7.99</b><span class="sub small" style="margin-left:6px">a month</span><span class="sp"></span>${S.ai?'<span class="chip g">On · tap to open</span>':!ver?`<span class="lockbadge">${svg('lock')} Verified</span>`:'<span class="chip">Try it</span>'}</div><div class="sub tiny mt4">$6.49 a month for 6 months · $5.99 for 12 · 15% off with Gold or Holo</div></button>
  <p class="center sub tiny">Test mode: packs are added to your balance, and nothing is charged.</p></div>`};
};

/* --- icons --- */
SCR.icons=()=>{
 const ver=isVer(); const a=ACCENTS.find(x=>x.k===S.accent);
 return {tab:null,html:`${topbar('App icon pack','#/me')}<div class="pad" style="padding-top:0"><div class="center card"><img src="img/icon-${a.k}.png" width="96" height="96" style="border-radius:24px;box-shadow:var(--shadow)" alt="Current icon"><div class="bold mt8">${a.name}</div><div class="sub small">Buttons and highlights match your icon.</div></div>
  ${ver?'':`<div class="banner">The icon pack is free with Verified and every paid band. Never sold. <button data-a="go" data-v="#/verify" style="color:var(--acc-t);font-weight:800;padding:10px 0;display:block">Get Verified for $1</button></div>`}
  <div class="swatches" role="radiogroup" aria-label="Icon colors">${ACCENTS.map(x=>`<button class="${x.k===S.accent?'on':''}" role="radio" aria-checked="${x.k===S.accent}" data-a="pickAccent" data-v="${x.k}" aria-label="${x.name}"><img src="img/icon-${x.k}.png" alt="">${x.name.replace('Electric ','')}${x.k===S.accent?`<span class="ck2">${svg('check','stroke-width="3"')}</span>`:''}</button>`).join('')}</div>
  <p class="sub tiny center mt16">On a real phone this also changes your home-screen icon. In this test build it changes the app color and the browser tab icon.</p></div>`};
};

/* --- settings --- */
SCR.settings=()=>{
 const t=tierObj();
 return {tab:null,html:`${topbar('Settings','#/me')}<div class="pad" style="padding-top:0">
  ${statusBanner('settings')}  <div class="label g" style="margin:2px 4px 6px">HELP</div><div class="list"><button class="li" style="background:var(--acc-soft)" data-a="go" data-v="#/intro/1?r=1"><span class="t">Replay intro / how-to<span class="s">See the logos, the quick tour and the sign-in screen again</span></span>${svg('undo','style="width:20px;color:var(--acc-t)"')}</button></div>
  <div class="label g" style="margin:2px 4px 6px">ACCOUNT</div>
  <div class="acct-card" role="region" aria-label="Account">
   <span class="acct-av" aria-hidden="true">${svg('person')}</span>
   <div class="acct-meta">
    <div class="acct-title">Account</div>
    <div class="acct-sub"><span class="acct-id">${idLabel34()}</span><span class="acct-pill${acctIn34()?' in':''}">${acctIn34()?'Signed in':'Guest'}</span></div>
   </div>
   ${acctIn34()?'<button type="button" class="acct-btn" data-a="openAccountManage">Manage</button>':'<button type="button" class="acct-btn" data-a="openSignIn34">Sign in</button>'}
  </div>
  <div class="list"><div class="li"><span class="t">Phone number</span><span class="v">${esc(S.phone)}</span></div><button class="li" data-a="openRedeem"><span class="t">Redeem code<span class="s">Enter a coupon or perk code</span></span>${svg('chev','class="chev"')}</button><button class="li" data-a="previewSignIn"><span class="t">Preview sign-in screen<span class="s">See the sign-in screen people get when they open Bangle</span></span>${svg('chev','class="chev"')}</button><button class="li" data-a="go" data-v="#/shop"><span class="t">My band</span><span class="v">${t.code}</span>${svg('chev','class="chev"')}</button></div>
  ${accountActionsHTML()}
  <div class="label g" style="margin:2px 4px 6px">PRIVACY</div><div class="list">
   <div class="li"><span class="t">Incognito<span class="s">Only people you like can see you</span></span>${tog(isVer()&&S.incognito,'tgl','incognito',!isVer(),'Incognito')}</div>
   <div class="li"><span class="t">QR code on my band<span class="s">Off turns it into a plain download link</span></span>${tog(S.qrBand,'tgl','qrBand',false,'QR code on my band')}</div>
   <div class="li"><span class="t">Show my Founding badge<span class="s">${S.foundingTier?'You have the '+FB_NAME[S.foundingTier]+' Founding badge ('+hashNo(S.me.no||1)+'). You keep it for good, even if you switch bands. Off hides it from others.':'Paid members in the first 6 months after launch get one. You do not have one yet.'}</span></span>${tog(S.showFounding,'tgl','showFounding',!S.foundingTier,'Show my Founding badge')}</div>
   <div class="li"><span class="t">Show band on my profile<span class="s">Off by default</span></span>${tog(S.showBand,'tgl','showBand',false,'Show band on my profile')}</div>
   <div class="li"><span class="t">Show "Online now" status<span class="s">Off by default. Turn on to show a green dot when you're active right now. When off, people only see general activity like Active today or this week.</span></span>${tog(!!S.showOnline,'tgl','showOnline',false,'Show "Online now" status')}</div>
   ${li('Blocked people',S.blocked.length+' blocked','', 'go','#/blocked')}</div>
  <div class="label g" style="margin:2px 4px 6px">APP</div><div class="list"><div class="li"><span class="t">Haptics<span class="s">Little taps when you like or match</span></span>${tog(S.haptics,'tgl','haptics',false,'Haptics')}</div>
   ${li('Safety &amp; trusted contacts','','', 'go','#/safety')}${li('App icon pack','','', 'go','#/icons')}</div>
  <div class="label" style="margin:2px 4px 6px">TEST MODE</div><div class="card" style="border:1.5px dashed var(--acc)"><b>Test mode: switch tier</b><div class="sub small" style="margin:2px 0 10px">Pretend to be any band. Nothing is charged.</div>
   <div class="seg" style="flex-wrap:wrap;border-radius:18px" role="radiogroup" aria-label="Switch tier">${TIERS.map(x=>`<button class="${x.k===S.tier?'on':''}" style="flex:1 0 30%;border-radius:14px" role="radio" aria-checked="${x.k===S.tier}" data-a="setTier" data-v="${x.k}">${x.name}</button>`).join('')}</div>
   <div class="sub tiny mt8">Now: ${t.name} (${t.code}).</div>
   <hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><b>Test mode: my profile is a</b><div class="sub small" style="margin:2px 0 8px">Changes which body type set you pick from in Edit profile.</div><div class="seg" role="radiogroup" aria-label="My profile is a">${[['man','Man'],['woman','Woman']].map(([g,l])=>`<button class="${S.me.gender===g?'on':''}" role="radio" aria-checked="${S.me.gender===g}" data-a="setGender" data-v="${g}">${l}</button>`).join('')}</div>
   <hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><div class="row gap8" style="flex-wrap:wrap">
   <button class="btn sec sm" data-a="testLikes">Use up likes (24 of 25)</button><button class="btn sec sm" data-a="resetDeck">Bring people back</button><button class="btn sec sm" data-a="testNewDay">New day: refresh Showcase</button><button class="btn sec sm" data-a="testIncoming">Pretend Diego calls</button><button class="btn danger sm" data-a="resetAll">Reset all test data</button></div></div>
  <div class="center sub tiny mt16">Bangle test build · ${t.name} (${t.code})</div></div>`};
};
SCR.blocked=()=>{ const l=S.blocked.map(P).filter(Boolean); return {tab:null,html:`${topbar('Blocked people','#/settings')}<div class="pad" style="padding-top:0">${l.length?`<div class="list">${l.map(p=>`<div class="li"><span class="av sm" style="${avStyle(p)}"></span><span class="t">${esc(p.name)}, ${p.age}</span><button class="btn sec sm" data-a="unblock" data-v="${p.id}">Unblock</button></div>`).join('')}</div>`:'<div class="empty"><div class="em" aria-hidden="true">🛡️</div><h2>No one blocked</h2><p>People you block can\'t see or contact you.</p></div>'}</div>`}; };

/* --- safety --- */
SCR.safety=()=>({tab:'safety',html:`<div class="pad"><h1>Safety</h1><p class="sub small mt4" style="margin-bottom:12px">Free for everyone. Always.</p>
 <div class="card"><div class="row gap12"><span class="ic" style="width:32px;height:32px;border-radius:10px;background:var(--acc-soft);color:var(--acc-t);display:flex;align-items:center;justify-content:center">${svg('pin','style="width:18px"')}</span><div><b>Share my date</b><div class="sub small">Send details to a friend you trust</div></div></div>
  <div class="row mt12" style="background:var(--card2);border-radius:12px;padding:10px 12px"><div class="sp"><b class="small">Sunday, 6:30 PM</b><div class="sub tiny">Casa Verde Tacos with Diego</div></div><button class="btn sm" data-a="shareDate">${S.shownDateShared?'Shared ✓':'Share'}</button></div></div>
 <div class="card"><div class="row"><div class="sp"><b>Check-in</b><div class="sub small">Your choice. Turn it off any time.</div></div>${tog(S.checkin,'tgl','checkin',false,'Check-in')}</div><div class="sub small mt8">We ask "all good?" at 9:00 PM. No answer in 15 minutes alerts your trusted friend, only because you turned this on.</div></div>
 <button class="panic" id="panic" aria-label="Panic button. Hold for 3 seconds."><span class="fillb" id="panicfill"></span><span class="sh">${svg('shield')}</span><span class="tt"><b style="color:#C0243A;font-size:17px">Panic button</b><span class="small" style="display:block;color:#7a3a44">Hold for 3 seconds. Sends your location to your trusted contacts.</span></span></button>
 <div class="card"><div class="row"><b class="sp">Trusted contacts</b><button data-a="addTrusted" style="color:var(--acc-t);font-weight:800;padding:4px 6px">Add</button></div>${!S.trusted.length?'<p class="sub small mt8">No trusted contacts yet. Tap Add to choose someone.</p>':''}${S.trusted.map(c=>`<div class="row gap12 mt8"><span class="av sm" style="background:var(--acc-soft2);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--acc-t)">${esc(c.n[0])}</span><div><b>${esc(c.n)}</b><div class="sub tiny">${esc(c.r)}</div></div></div>`).join('')}</div>
 <div class="card flat"><b>Need help now?</b><div class="mt4" style="display:flex;flex-direction:column"><a href="tel:988" style="color:var(--acc-t);font-weight:700;padding:10px 0;border-bottom:1px solid var(--line)">Crisis line: call or text 988</a><a href="tel:18006564673" style="color:var(--acc-t);font-weight:700;padding:10px 0;border-bottom:1px solid var(--line)">RAINN sexual assault hotline: 1-800-656-4673</a><a href="tel:18007997233" style="color:var(--acc-t);font-weight:700;padding:10px 0">Domestic violence hotline: 1-800-799-7233</a></div></div></div>`,
 after(){ bindPanic(); }});
function bindPanic(){
 const b=$('#panic'); if(!b) return; let t0=0,raf=0,done=false;
 const fill=$('#panicfill');
 const step=()=>{ const p=Math.min(1,(Date.now()-t0)/3000); fill.style.width=(p*100)+'%'; if(p>=1){ done=true; stop(true); } else raf=requestAnimationFrame(step); };
 const start=e=>{ e.preventDefault(); done=false; t0=Date.now(); raf=requestAnimationFrame(step); vibe(15); };
 const stop=ok=>{ cancelAnimationFrame(raf); if(ok===true){ vibe([60,40,60]); toast('Test mode: this is when your trusted contacts would get an alert. Nothing was sent.',{ms:3500}); } fill.style.width='0'; };
 b.addEventListener('pointerdown',start); ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{ if(!done) stop(); }));
 b.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ toast('Hold for 3 seconds to send an alert.'); } });
}

/* --- how-to --- */
SCR.howto=(a,q)=>{
 const steps=[['Get your band','Everyone starts on the free GA band. Verify your ID once for $1 and get the REAL band. We ask to keep out scammers, fake accounts and bots.'],['Swipe and send a Front Row','Front Row: '+INFO.frontrow.def+' '+INFO.showcase.def,['frontrow','showcase']],['Get seen','Glow: show up near the front for 30 minutes while people swipe. Headliner: be the first profile people see for 3 hours.',['glow','headliner']],['Chat safely','Nude images are blurred. A kind goodbye is in the chat menu, with a confirm and 5 seconds to undo. Safety tools are always free.'],['Show your band','Meeting someone out? Tap Show my band and they scan your code.'],['Changed your mind?',INFO.lastcall.def+' It is free for everyone, at the bottom of Likes.',['lastcall']]];
 const done=q.first?'#/signup':'#/settings';
 return {tab:null,html:`<div class="pad" style="padding-top:20px"><div class="row"><span class="sp"></span><button class="tact" data-a="howtoDone" data-v="${done}" style="color:var(--sub);font-weight:600;padding:8px">Skip</button></div>
  <h1 class="mt8" style="font-size:28px">How Bangle works</h1><p class="sub mt4" style="margin-bottom:14px">Six quick things. About 45 seconds.</p>
  ${steps.map((s,i)=>`<div class="hw"><span class="nn">${i+1}</span><div><b>${s[0]}</b><span class="sub small">${s[1]}</span>${s[2]?`<span class="hwinfo">${s[2].map(k=>infoBtn(k,'sm',true)).join('')}</span>`:''}</div></div>`).join('')}
  <div class="card flat mt12 hwpriv"><b>Your ID stays private</b><div class="sub small mt4">Bangle never keeps your ID photo, ID number, selfie or address. We save that you passed, your birth date for the age rules, and your legal name privately so we can match a Service Badge if you add one. Matches never see your legal name.</div></div>
  <div class="tip" style="margin-top:12px">${svg('undo')}<span>Want to see this again? Settings → Replay intro / how-to</span></div>
  <button class="btn mt12" data-a="howtoDone" data-v="${done}">Got it</button></div>`};
};

/* --- AI companion (demo replies only) --- */
SCR.ai=()=>{
 if(!S.ai) return {redirect:'#/shop?t=packs'};
 const ms=S.aiMsgs;
 return {tab:null,html:`<div id="chatpage"><div class="chead"><button class="ibtn" data-a="back" data-v="#/shop?t=packs" aria-label="Back">${svg('back')}</button><div class="who" style="flex:1"><span class="av sm" style="background:#101820;display:flex;align-items:center;justify-content:center;color:#6fe3ff;font-weight:900;font-size:12px">AI</span><div><b>Companion</b><div class="tiny sub">AI, not a person · 18+</div></div></div><button class="ibtn" data-a="aiOff" aria-label="Turn off AI Companion" title="Turn off">${svg('x')}</button></div>
  <div id="msgs"><div class="sys">This is an AI. It can be wrong. Never explicit. Test build: sample replies, not real AI yet.</div><div class="ai-b">Hi Marc. I'm your AI Companion. Want to practice a first message, or just talk about your day?</div>${ms.map(m=>m.f==='me'?`<div class="bub me">${esc(m.t)}</div>`:`<div class="ai-b">${esc(m.t)}</div>`).join('')}</div>
  <div class="aiquick" id="aiquick"><button class="chip pick" data-a="aiQuick" data-v="day">Talk about my day</button><button class="chip pick" data-a="aiQuick" data-v="practice">Practice a first message</button></div>
  <div class="small center sub" style="padding:4px">In a rough place? <a href="tel:988" style="color:var(--acc-t);font-weight:700;display:inline-block;padding:10px 6px">Call or text 988</a></div>
  <form class="composer" data-form="ai"><input id="msgin" type="text" placeholder="Message your Companion" aria-label="Message your Companion" autocomplete="off"><button class="sendb" type="submit" aria-label="Send">${svg('send')}</button></form></div>`,after(){const m=$('#msgs'); if(m)m.scrollTop=m.scrollHeight;}};
};

/* ---------- router ---------- */
let timers=[], stack=[], replacing=false, lastKey='', navBack=false; const scrollMem={};
const timer=(fn,ms)=>{ const id=setTimeout(fn,ms); timers.push(id); return id; };
function parseHash(){
 let h=(location.hash||'').replace(/^#\/?/,''); const [path,qs]=h.split('?'); const parts=path.split('/').filter(Boolean).map(decodeURIComponent);
 const q={}; (qs||'').split('&').filter(Boolean).forEach(kv=>{const [k,v]=kv.split('=');q[k]=decodeURIComponent(v||'1');});
 return {name:parts[0]||'',args:parts.slice(1),q};
}
const curRoute=()=>parseHash();
function go(h){ if(location.hash===h){ render(); return; } location.hash=h; }
function replaceHash(h){ if(location.hash===h){ render(); return; } replacing=true; location.replace(h); }
const tabsVisible=()=>{ const t=$('#tabs'); return t&&!t.hidden; };
const unreadN=()=>Object.values(S.unread||{}).reduce((a,b)=>a+(b||0),0);
function renderTabs(active){
 const t=$('#tabs'); if(!active){ t.hidden=true; return; } t.hidden=false;
 const on={discover:'discover',explore:'discover',standouts:'standouts',likes:'likes',chats:'chats',me:'me',shop:'me',safety:'me'}[active];
 t.innerHTML=[['discover','Discover','phone'],['standouts','Showcase','star'],['likes','Likes','heart'],['chats','Chats','chat'],['me','Me','person']].map(([k,l,i])=>`<a href="#/${k}" class="${k===on?'on':''}" ${k===on?'aria-current="page"':''}>${svg(i)}${k==='standouts'&&!isVer()?'<i class="tlock">'+svg('lock','stroke-width="3"')+'</i>':''}${l}${k==='chats'&&unreadN()?'<i class="dot"></i>':''}</a>`).join('');
}
function render(){
 timers.forEach(clearTimeout); timers=[];
 const view=$('#view'); const r=parseHash(); let name=r.name;
 if(!name){ replaceHash(!S.seenIntro?'#/intro/1':!S.signedUp?'#/signup':'#/discover'); return; }
 const open=['intro','howto','signup'];
 if(!S.signedUp&&!open.includes(name)){ replaceHash('#/signup'); return; }
 if(S.signedUp&&S.account.signedIn&&name==='signup'&&!r.q.preview){ replaceHash('#/discover'); return; }
 const fn=SCR[name]; if(!fn){ replaceHash('#/discover'); return; }
 const out=fn(r.args,r.q);
 if(out.redirect){ replaceHash(out.redirect); return; }
 const key=location.hash; let sc=0;
 if(key===lastKey) sc=view.scrollTop; else { if(lastKey) scrollMem[lastKey]=view.scrollTop; sc=navBack?(scrollMem[key]||0):0; }
 lastKey=key; navBack=false;
 closeSheetNow();
 view.className=out.dark?'dark':''; view.innerHTML=out.html; view.scrollTop=sc;
 renderTabs(out.tab); applyAccent();
 document.title='Bangle';
 if(out.after) out.after();
}
function updateStack(){
 const h=location.hash;
 if(replacing){ replacing=false; stack[stack.length-1]=h; if(stack.length>=2&&stack[stack.length-2]===h) stack.pop(); return; }
 if(stack.length>=2&&stack[stack.length-2]===h){ stack.pop(); navBack=true; } else stack.push(h);
}
window.addEventListener('hashchange',()=>{ updateStack(); render(); });
window.addEventListener('resize',()=>{ if((document.activeElement||{}).id==='favq') liftFavSearch(); });
if(window.visualViewport) visualViewport.addEventListener('resize',()=>{ if((document.activeElement||{}).id==='favq') liftFavSearch(); });
window.addEventListener('popstate',()=>{ if(sheetOpen){ closeSheetNow(); const cb=afterBack; afterBack=null; if(cb) cb(); } });

/* ---------- actions ---------- */
const ACT={};
const closePop=()=>{ const p=$('.pop'); if(p) p.remove(); };
ACT.back=v=>{ if(stack.length>1) history.back(); else replaceHash(v||'#/discover'); };
ACT.go=v=>go(v);
ACT.replace=v=>replaceHash(v);
ACT.sheetclose=()=>closeSheet();
ACT.sheetgo=v=>closeSheet(()=>go(v));
ACT.tgl=k=>{
 if(k==='showFounding'&&!S.foundingTier){ toast('Founding badges go to members who pay in the first 6 months after launch.'); return; }
 if(['incognito','likely','verifiedOnly'].includes(k)&&!isVer()){ lockSheet('Free with Verified','This is free forever once you are Verified. One-time $1, with a Welcome Pack of extras.'); return; }
 if(k==='likely'||k==='verifiedOnly') S.filt[k]=!S.filt[k]; else S[k]=!S[k];
 save(); vibe(8); render();
 if(k==='showOnline') toast(S.showOnline?"Online now is on. People can see a green dot when you're active right now.":"Online now is off. People only see general activity like Active today or this week.");
};
/* sign-up */
ACT.phoneNext=()=>{ const d=(S.phone||'').replace(/\D/g,''); if(d.length<10){ toast('Enter a 10-digit phone number.'); return; } go('#/signup?step=code'); };
ACT.signedUp=()=>{ const c=($('#code')||{}).value||''; if(c.replace(/\D/g,'').length<6){ toast('Enter the 6-digit code. Any 6 digits work here.'); return; } S.signedUp=true; save(); replaceHash('#/verify'); };
ACT.oauth=v=>{ S.signedUp=true; S.account={...S.account,signedIn:true,provider:v,everSignedIn:true}; save(); toast('Signed in with '+v+' (pretend)'); replaceHash('#/verify'); };
ACT.faceScan=()=>{ S._face=!S._face; render(); };
ACT.verifyGo=()=>{ if(!S._face) return; go('#/verify?s=id'); };
ACT.notNow=()=>openSheet(`<h2>Continue on Free (GA)?</h2><p class="sub" style="margin:4px 0 12px">You can verify any time. On Free you get:</p>${['25 likes a day','Age, distance, interested-in and looking-for filters','Chat with anyone you match (free, either person can go first)','Safety tools, always free'].map(t=>`<div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>${t}</div>`).join('')}<button class="btn mt12" data-a="sheetgo" data-v="#/verify">Get Verified for $1</button><button class="btn sec mt8" data-a="contFree">Continue on Free (GA)</button>`);
ACT.contFree=()=>closeSheet(()=>replaceHash('#/discover'));
ACT.howtoDone=v=>{ S.seenIntro=true; save(); const r=curRoute(); if(r.q.first) replaceHash(v); else if(S.signedUp&&S.account.signedIn) replaceHash('#/signup?preview=1'); else replaceHash('#/signup'); };
/* swipe */
ACT.swipeBtn=d=>{ if(deck().length) commitSwipe(d); };
ACT.undo=()=>{
 const h=S.hist.pop(); if(!h){ toast('Nothing to undo yet.'); return; }
 if(h.t==='like'){ delete S.soAct[h.id]; S.liked=S.liked.filter(x=>x!==h.id); S.likesToday=Math.max(0,S.likesToday-1); } else S.passed=S.passed.filter(x=>x!==h.id);
 save(); vibe(10); if(curRoute().name==='discover') renderDeck(); else render(); toast('Undone');
};
ACT.standout=id=>{
 const p=id?P(id):deck()[0]; if(!p) return;
 if(!isVer()){ openSheet(`<h2 class="hinfo">Front Row is for Verified members ${infoBtn('frontrow')}</h2><p class="sub" style="margin:4px 0 16px">${INFO.frontrow.def} Verify for $1 and you get 3 to start.</p><button class="btn" data-a="sheetgo" data-v="#/verify">Get Verified for $1</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`); return; }
 if(standoutBal()<=0){ lockSheet('You are out of Front Rows','Verified members get 1 free a week. You can also buy more in the shop.','Get Front Rows','#/shop?t=packs'); return; }
 S._so=p.id; S._soNote='';
 openSheet(`<h2 class="hinfo">Send ${esc(p.name)} a Front Row ${infoBtn('frontrow')}</h2><p class="sub small" style="margin:2px 0 10px">Say something real. They'll see it first. You have ${standoutBal()} ${standoutBal()===1?'Front Row':'Front Rows'}.</p><div class="field"><label for="sonote">Your note</label><textarea id="sonote" rows="3" maxlength="140" data-in="sonote" placeholder="What caught your eye?"></textarea></div><div class="cnt"><span id="socnt">0</span> / 140</div><button class="btn mt8" id="sosend" data-a="sendStandout" disabled>Send Front Row</button><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>`,{focus:true});
};
ACT.sendStandout=()=>{
 const note=(S._soNote||'').trim(); if(!note) return; const id=S._so;
 if(S.weeklyStandout>0) S.weeklyStandout--; else S.bal.standouts--;
 S.soAct[id]='so'; S.passed=S.passed.filter(x=>x!==id); save(); closeSheet(()=>{ doLike(id,note); });
};
ACT.info=actInfo;
ACT.lcTab=v=>{ S.lcTab=v; save(); render(); setTimeout(()=>{ const e=document.querySelector('.lcseg [aria-selected=true]'); if(e) e.focus(); },30); };
ACT.lcReopen=id=>{ const p=P(id); S.closed=S.closed.filter(x=>x!==id); delete S.closedAt[id]; delete S.closedBy[id];
 (S.chats[id]=S.chats[id]||[]).push({f:'me',k:'sys',t:'You reopened the chat. '+p.name+' sees a small "reopened the chat" note.'}); save(); go('#/chat/'+id); setTimeout(()=>toast('Chat with '+p.name+' reopened'),120); };
ACT.lcLike=id=>{ const p=P(id); S.passed=S.passed.filter(x=>x!==id); delete S.passAt[id]; save(); const r=doLike(id); if(r==='limit'){ S.passed.push(id); S.passAt[id]=Date.now(); save(); return; } if(r!=='match'){ render(); toast('Liked '+p.name+'. They\'re back in the mix.'); } };
ACT.lcFront=id=>ACT.standout(id);
ACT.lcGone=id=>{ const p=P(id); (S.lcGone=S.lcGone||[]).push(id); save(); render(); toast('Removed '+p.name+' from Last Call',{action:'Undo',ms:5000,fn:()=>{ S.lcGone=S.lcGone.filter(x=>x!==id); save(); render(); }}); };
ACT.soPass=id=>{ (S.soHist=S.soHist||[]).push({t:'pass',id}); doPass(id); };
ACT.soLike=id=>{ (S.soHist=S.soHist||[]).push({t:'like',id}); const r=doLike(id); if(r!=='ok'){ S.soHist.pop(); save(); } };
ACT.soUndo=()=>{
 const h=(S.soHist||[]).pop(); if(!h){ toast('Nothing to undo yet.'); return; }
 const i=S.hist.map(x=>x.t+'|'+x.id).lastIndexOf(h.t+'|'+h.id); if(i>=0) S.hist.splice(i,1);
 if(h.t==='like'){ delete S.soAct[h.id]; S.liked=S.liked.filter(x=>x!==h.id); S.likesToday=Math.max(0,S.likesToday-1); } else S.passed=S.passed.filter(x=>x!==h.id);
 save(); vibe(10); render(); toast('Undone');
};
ACT.testNewDay=()=>{ S.so={day:'',sig:'',ids:[]}; S.soAct={}; S.soHist=[]; S.weeklyStandout=WEEKLY_SO[S.tier]||S.weeklyStandout; save(); toast('Showcase refreshed for a new day.'); };
ACT.openProfile=id=>{ const p=id?P(id):deck()[0]; if(!p) return; go('#/profile/'+p.id); };
ACT.heroTap=(id,el,e)=>{ const r=el.getBoundingClientRect(); const x=e.clientX-r.left; if(e.target.closest('button')) return; if(x<r.width*.3) photoStep(id,-1); else if(x>r.width*.7) photoStep(id,1); };
function photoStep(id,d){ const p=P(id); photoIdx[id]=((photoIdx[id]||0)+d+3)%3; const h=$('.hero'); if(h){ h.style.cssText=bgPhoto(p,photoIdx[id]); $$('.bars i',h).forEach((b,k)=>b.classList.toggle('on',k===photoIdx[id])); } }
ACT.pLike=id=>{ doLike(id); };
ACT.pPass=id=>{ doPass(id); };
ACT.profMenu=id=>{ const p=P(id); openSheet(`<h2>${esc(p.name)}</h2><button class="ropt mt8" data-a="reportOpenS" data-v="${id}"><b>Report</b>&nbsp;<span class="sub small">Private. We review every report.</span></button><button class="ropt" data-a="blockOpenS" data-v="${id}"><b>Block</b>&nbsp;<span class="sub small">You won't see ${esc(p.name)} again.</span></button><button class="btn quiet" data-a="sheetclose">Cancel</button>`); };
ACT.reportOpenS=id=>closeSheet(()=>ACT.reportOpen(id));
ACT.blockOpenS=id=>closeSheet(()=>ACT.blockOpen(id));
ACT.likesFilter=v=>{ S.likesFilter=v; save(); render(); };
ACT.unpass=id=>{ S.passed=S.passed.filter(x=>x!==id); save(); render(); toast('Back in your stack.'); };
ACT.resetDeck=()=>{
 S.liked=[];S.passed=[];S.hist=[];S.closed=[];S.blocked=[];S.matches=['diego','kenji'];S.passAt={};S.closedAt={};S.closedBy={};S.lcGone=[];
 Object.keys(S.chats).forEach(k=>{ if(!['diego','kenji'].includes(k)) delete S.chats[k]; });
 S.so={day:'',sig:'',ids:[]}; S.soAct={}; save(); toast('The test people are back.'); render();
};
/* chat */
ACT.chatMenu=id=>{
 if($('.pop')){ closePop(); return; }
 const p=P(id), cp=$('#chatpage'); if(!cp) return;
 const d=document.createElement('div'); d.className='pop'; d.setAttribute('role','menu');
 d.innerHTML=`<button role="menuitem" data-a="reportOpen" data-v="${id}"><b>Report</b><span>Private. We review every report.</span></button><button role="menuitem" data-a="blockOpen" data-v="${id}"><b>Block</b><span>You won't see ${esc(p.name)} again.</span></button><hr><button role="menuitem" data-a="goodbyeOpen" data-v="${id}"><b>Not feeling it</b><span>End the chat with a kind goodbye.</span></button>`;
 cp.appendChild(d);
};
ACT.viewSens=id=>{ sensShown[id]=true; refreshMsgs(id); };
function sendMsg(id){
 const inp=$('#msgin'); const t=(inp.value||'').trim(); if(!t) return;
 (S.chats[id]=S.chats[id]||[]).push({f:'me',t,at:timeNow()}); inp.value=''; save(); vibe(6); refreshMsgs(id);
 const n=S.chats[id].filter(m=>m.f===id).length;
 typing[id]=true; timer(()=>{ refreshMsgs(id); },10);
 setTimeout(()=>{ typing[id]=false; const m={f:id,t:REPLIES[n%REPLIES.length],at:timeNow()}; (S.chats[id]=S.chats[id]||[]).push(m);
  if(curRoute().name==='chat'&&curRoute().args[0]===id){ refreshMsgs(id); vibe(8);} else { S.unread[id]=(S.unread[id]||0)+1; } save(); },1400);
}
ACT.startCall=id=>{ S._camOff=false;S._audioOnly=false;S._muted=false; go('#/call/'+id+'/out'); };
ACT.callEnd=id=>{ S._camOff=false;S._audioOnly=false;S._muted=false; const r=curRoute(); if(r.args[1]==='live'||r.args[1]==='out'){ if(stack.length>1&&stack.some(h=>h.indexOf('#/chat/'+id)===0)) { let n=0; for(let i=stack.length-1;i>=0;i--){ if(stack[i].indexOf('#/chat/'+id)===0) break; n++; } history.go(-n); } else replaceHash('#/chat/'+id); } else replaceHash('#/chat/'+id); };
ACT.camToggle=()=>{ S._camOff=!S._camOff; if(!S._camOff) S._audioOnly=false; render(); };
ACT.audioToggle=()=>{ S._audioOnly=!S._audioOnly; render(); };
ACT.micToggle=()=>{ S._muted=!S._muted; render(); };
ACT.theirDecline=id=>{ toast(P(id).name+' declined (test mode).'); ACT.back('#/call/'+id+'/out'); };
ACT.theirAccept=id=>replaceHash('#/call/'+id+'/live');
ACT.inDecline=id=>{ toast('Declined. '+P(id).name+' was not told why.'); ACT.back('#/chat/'+id); };
ACT.testIncoming=()=>go('#/call/diego/in');
/* report / block / goodbye */
let rep=null;
ACT.reportOpen=id=>{ rep={id,reason:null,text:'',block:true}; openSheet(''); renderReport(); };
function renderReport(){
 const sh=$('#layer .sheet'); if(!sh) return; const p=P(rep.id); const ok=rep.reason&&rep.text.trim().length>2;
 sh.innerHTML=`<div class="grab"></div><h2>Report ${esc(p.name)}</h2><p class="sub small" style="margin:0 0 10px">Your report is private, and we read every one. Pick what happened below.</p>
 ${REPORT_REASONS.map((r,i)=>`<button class="ropt${rep.reason===r?' on':''}" role="radio" aria-checked="${rep.reason===r}" data-a="repReason" data-v="${i}"><span class="rad${rep.reason===r?' on':''}"></span>${r}</button>`).join('')}
 <div class="label g" style="margin:10px 0 6px">TELL US WHAT HAPPENED (REQUIRED)</div><div class="field"><textarea rows="3" data-in="repText" aria-label="What happened" placeholder="What happened?">${esc(rep.text)}</textarea></div>
 <div class="row field" style="padding:10px 14px"><b class="sp">Also block ${esc(p.name)}</b>${tog(rep.block,'repBlock','',false,'Also block')}</div>
 <button class="btn" id="repsend" data-a="repSend" ${ok?'':'disabled'}>Send report</button><p class="center tiny sub mt8">${rep.block?`You won't see ${esc(p.name)} again. `:''}Serious reports block the account while we review.  If you're in immediate danger, call 911.</p><button class="btn quiet mt4" data-a="sheetclose">Cancel</button>`;
}
ACT.repReason=i=>{ rep.reason=REPORT_REASONS[+i]; renderReport(); };
ACT.repBlock=()=>{ rep.block=!rep.block; renderReport(); };
ACT.repSend=()=>{ if(!rep||!rep.reason||rep.text.trim().length<3) return; const id=rep.id,blk=rep.block; S.reports.push({id,reason:rep.reason,text:rep.text}); if(blk&&!S.blocked.includes(id)) S.blocked.push(id); save();
 closeSheet(()=>{ const r=curRoute(); if(blk&&(r.name==='chat'||r.name==='profile')) replaceHash('#/chats'); else render(); setTimeout(()=>toast('Thanks for telling us. We review every report.',{ms:3500}),80); }); };
ACT.blockOpen=id=>{ const p=P(id); openSheet(`<h2>Block ${esc(p.name)}?</h2><p class="sub" style="margin:4px 0 14px">You won't see each other again, and the chat goes away. You can unblock them any time in Settings.</p><button class="btn danger" data-a="blockDo" data-v="${id}">Block ${esc(p.name)}</button><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>`); };
ACT.blockDo=id=>{ if(!S.blocked.includes(id)) S.blocked.push(id); save(); closeSheet(()=>{ const r=curRoute(); if(r.name==='chat'||r.name==='profile') replaceHash('#/chats'); else render(); setTimeout(()=>toast('You blocked '+P(id).name+'. You can unblock them in Settings.',{ms:3500}),80); }); };
ACT.unblock=id=>{ S.blocked=S.blocked.filter(x=>x!==id); save(); render(); toast(P(id).name+' unblocked'); };
ACT.goodbyeOpen=id=>{ const p=P(id); openSheet(`<h2>Say goodbye to ${esc(p.name)}?</h2><p class="sub" style="margin:4px 0 16px">${esc(p.name)} gets a kind goodbye note and the chat closes. You have 5 seconds to undo, and you can reopen it from Last Call for 3 days.</p><button class="btn sec" data-a="goodbyeSend" data-v="${id}">Send goodbye</button><button class="btn mt8" data-a="sheetclose">Keep chatting</button>`); };
ACT.goodbyeSend=id=>{
 closeSheet(()=>{
  if(!S.closed.includes(id)) S.closed.push(id); (S.closedAt=S.closedAt||{})[id]=Date.now(); (S.closedBy=S.closedBy||{})[id]='me'; S.lcGone=(S.lcGone||[]).filter(x=>x!==id);
  const note={f:'me',k:'sys',t:'Kind goodbye sent'}; (S.chats[id]=S.chats[id]||[]).push(note); save();
  replaceHash('#/chats');
  setTimeout(()=>toast('Goodbye sent to '+P(id).name+'.',{action:'Undo',ms:5000,bar:true,fn:()=>{ S.closed=S.closed.filter(x=>x!==id); const i=S.chats[id].lastIndexOf(note); if(i>=0) S.chats[id].splice(i,1); save(); if(curRoute().name==='chats') render(); toast('Chat restored'); }}),80);
 });
};
/* explore */
ACT.notify=k=>{ S.notify[k]=!S.notify[k]; save(); render(); if(S.notify[k]) toast("You're counted in. Thanks for letting us know."); };
const EXPLORE_PREVIEW={
 outTonight:{t:'Out Tonight',d:'Meet up in public on a night out without matching first. Turn it on for 1–4 hours or Rest of the night (always shuts off by 4 AM).',pts:['Off by default. Only people who turn it on can see each other','Pick a city, neighborhood or spot (never your live location)','Wave first. Chat only opens if they wave back','21+ and Verified only']},
 double:{t:'Double dates',d:'You and a friend match with another pair. All four of you chat in one group chat and plan something together.',pts:['Pick a friend to team up with','Match with another pair of friends','One group chat for all four of you']},
 events:{t:'Events',d:'Wrist Stamp nights near you. See who is going, then meet in person.',pts:['Browse nights happening near you','See which members are going','Bar events are 21+']},
 group:{t:'Group hangouts',d:'3 to 6 people, one plan, like bowling, trivia or a hike, with a chat just for the group.',pts:['Join a small group with one plan','A chat just for that group','Easy way to meet new people']}};
ACT.explorePreview=k=>{ if(k==='events'){ go('#/events'); return; } const x=EXPLORE_PREVIEW[k]; if(!x) return; openSheet(`<h2>${x.t}</h2><p class="sub" style="margin:4px 0 12px">${x.d}</p><div class="list">${x.pts.map(t=>`<div class="li"><span style="color:var(--acc-t);display:inline-flex">${svg('check','style="width:18px;height:18px" stroke-width="3"')}</span><span class="t">${t}</span></div>`).join('')}</div>${S.notify[k]?`<button class="btn sec mt12" data-a="sheetclose">You're in</button>`:`<button class="btn mt12" data-a="exploreCountIn" data-v="${k}">Count me in</button>`}<button class="btn quiet mt8" data-a="sheetclose">Close</button>`); };
ACT.exploreCountIn=k=>{ if(!S.notify[k]) S.notify[k]=true; save(); closeSheet(()=>{ render(); setTimeout(()=>toast("You're counted in. Thanks for letting us know."),80); }); };
/* edit */
ACT.addPhoto=()=>{ if(S.me.photos.length>=9) return; S.me.photos.push('sample'+(S.me.photos.length+1)); save(); render(); toast('Sample photo added.'); };
ACT.photoFirst=()=>{ const i=S.me.photos.indexOf('marcus-b'); if(i>0){ S.me.photos.splice(i,1); S.me.photos.unshift('marcus-b'); save(); render(); toast('Moved to first.'); } };
ACT.setField=v=>{
 const i=v.indexOf('|'), k=v.slice(0,i), o=v.slice(i+1), f=FBY[k]; const cur=S.me.f[k];
 if(f.multi){ const a=Array.isArray(cur)?cur.slice():[]; const j=a.indexOf(o); if(j>=0) a.splice(j,1); else a.push(o); if(a.length) S.me.f[k]=a; else delete S.me.f[k]; }
 else { if(cur===o) delete S.me.f[k]; else S.me.f[k]=o; }
 if(k==='politics'){ const now=S.me.f.politics; if(!now){ delete S.me.politicsVisible; delete S.me.politicsUserHid; } else if(now==='Prefer not to say') S.me.politicsVisible=false; else S.me.politicsVisible=!S.me.politicsUserHid; }
 FIELDS.filter(x=>x.showIf).forEach(x=>{ if(!x.showIf(S.me.f)) delete S.me.f[x.k]; });
 save(); vibe(6); render();
};
ACT.tag=t=>{ const a=S.me.interests, j=a.indexOf(t); if(j>=0) a.splice(j,1); else { if(a.length>=10){ toast('Your Top 10 is full. Remove one first.'); return; } a.push(t); } save(); render(); };
ACT.addPrompt=()=>ACT.promptPick('w|new');
ACT.wingman=()=>{ S.me.bio='ER nurse and single dad who runs on tacos, pancakes and bad puns. Looking for someone kind and funny, and up for a long walk after a good meal.'; save(); render(); toast('AI-written draft added. Edit it however you like.'); };
ACT.polVis=()=>{ if(!S.me.f.politics||S.me.f.politics==='Prefer not to say'){ toast(!S.me.f.politics?'Pick a Politics answer first.':'"Prefer not to say" always stays private.'); return; } const on=polShown(); S.me.politicsVisible=!on; S.me.politicsUserHid=on; save(); vibe(6); render(); };
/* statements */
ACT.stShow=id=>{ const s=S.statements.find(x=>x.id===id); if(S.statements.filter(x=>x.state==='shown').length>=5){ toast('Up to 5 show on your profile. Hide one first.'); return; } s.state='shown'; save(); render(); };
ACT.stHide=id=>{ S.statements.find(x=>x.id===id).state='hidden'; save(); render(); };
ACT.stRemove=id=>{ const i=S.statements.findIndex(x=>x.id===id); const s=S.statements[i]; S.statements.splice(i,1); save(); render(); toast('Statement removed.',{action:'Undo',ms:4000,fn:()=>{ S.statements.splice(i,0,s); save(); render(); }}); };
ACT.stReport=id=>{ S.statements.find(x=>x.id===id).state='hidden'; save(); render(); toast('Reported and hidden while we review.'); };
ACT.stSend=()=>{ const t=(S._stmt||'').trim(); if(!t) return; S.statements.push({id:'s'+Date.now(),name:'Alex F.',v:true,rel:(S._stRel||'').trim(),when:'Joined with your link · just now',text:t,state:'pending'}); S._stmt=''; S._stRel=''; S._stRelOwn=false; save(); replaceHash('#/statements'); setTimeout(()=>toast('Sent. It waits for approval.'),80); };
ACT.stRel=v=>{ S._stRel=v; S._stRelOwn=false; render(); };
ACT.stRelOwn=()=>{ S._stRelOwn=true; if(REL_OPTS.includes(S._stRel)) S._stRel=''; render(); setTimeout(()=>{ const i=$('[data-in=stRelTxt]'); if(i) i.focus(); },30); };
ACT.fakeShare=v=>toast(v==='copy'?'Link copied (pretend).':'Share sheet would open here (pretend).');
ACT.fwNext=()=>go('#/friend-web?step=code');
ACT.fwSubmit=()=>{ const c=($('#fwcode')||{}).value||''; if(c.replace(/\D/g,'').length<6){ toast('Enter the 6-digit code. Any 6 digits work here.'); return; }
 S.statements.push({id:'s'+Date.now(),name:(S._fwName||'Friend').trim(),v:false,web:true,rel:(S._stRel||'').trim(),when:'Friend link · just now',text:(S._stmt||'').trim(),state:'pending'});
 S._stmt=''; S._stRel=''; S._stRelOwn=false; S._fwName=''; S._fwPhone=''; save(); replaceHash('#/friend-web?step=done'); };
/* filters */
ACT.filtReset=()=>{ S.filt=clone(FILTER_DEFAULT); save(); render(); toast('Filters reset.'); };
ACT.cycleMode=k=>{ const o=S.filt[k]; o.mode=o.mode==='deal'?'pref':'deal'; save(); render(); };
ACT.interestedIn=v=>{ S.filt.interestedIn.vals=[v]; const b=S.filt.f.body; if(b&&b.vals){ const ok=bodyFor(); b.vals=b.vals.filter(x=>ok.includes(x)); if(!b.vals.length) b.mode='any'; } save(); render(); };
ACT.filterLocked=()=>openSheet(`<h2>Every filter is free with Verified</h2><p class="sub" style="margin:4px 0 14px">Height, Kids, Marriage, Smoking and more. Choose Preference or Dealbreaker for each. One-time $1.</p><button class="btn" data-a="sheetgo" data-v="#/verify">Get Verified for $1</button>${dayOfferBtn('filters')}<button class="btn quiet mt8" data-a="sheetclose">Not now</button>`);
/* day extras (test mode) */
ACT.dayBuy=k=>{ const d=DAY_X[k]; if(!d) return; const go2=()=>openSheet(`<h2>${d.name}</h2><p class="sub" style="margin:4px 0 10px"><b>${d.price}</b> · ${k==='likes'?'resets at midnight':'runs for 24 hours'}. It never puts you in front of anyone.</p><div class="banner">Test mode: nothing is charged.</div><button class="btn" data-a="dayDo" data-v="${k}">Buy for ${d.price} (test mode)</button><div class="verline">${VERIFY_LINE}</div><button class="btn sec mt8" data-a="sheetgo" data-v="#/verify">Get Verified for $1</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`); if(sheetOpen) closeSheet(()=>setTimeout(go2,30)); else go2(); };
ACT.dayDo=k=>{ const dp=S.dayPass||(S.dayPass={}); const today=new Date().toDateString();
 if(k==='likes'){ if(dp.likesDay!==today){ dp.likesDay=today; dp.likes=0; } dp.likes+=25; } else dp[k]=Date.now()+864e5;
 save(); vibe(15); closeSheet(()=>{ render(); setTimeout(()=>toast(k==='likes'?'25 more likes added for today (pretend).':DAY_X[k].name+' is on (pretend).'),80); }); };
ACT.makePref=k=>{ if(k==='age'||k==='dist') S.filt[k].mode='pref'; else if(S.filt.f[k]) S.filt.f[k].mode='pref'; save(); vibe(8); render(); toast((k==='age'?'Age':k==='dist'?'Distance':FBY[k].label)+' is now a Preference.'); };
ACT.fAny=k=>{ const c=S.filt.f[k]||(S.filt.f[k]=k==='height'?{mode:'any',min:H_MIN,max:H_MAX,vals:[]}:{mode:'any',vals:[]});
 if(fActive(k,c)){ c.mode='any'; }
 else { if(k==='height'){ if((c.min==null||c.min<=H_MIN)&&(c.max==null||c.max>=H_MAX)){ toast('Slide the ends first to pick a height range.'); return; } c.mode='pref'; }
  else { if(!c.vals.length){ toast('Pick at least one answer first.'); return; } c.mode='pref'; } }
 save(); vibe(6); render(); };
ACT.fDeal=k=>{ const c=S.filt.f[k]||(S.filt.f[k]=k==='height'?{mode:'any',min:H_MIN,max:H_MAX,vals:[]}:{mode:'any',vals:[]});
 if(c.mode==='deal'&&fActive(k,c)){ c.mode='pref'; }
 else { const has=k==='height'?!((c.min==null||c.min<=H_MIN)&&(c.max==null||c.max>=H_MAX)):c.vals.length>0; if(!has){ toast(k==='height'?'Slide the ends first to pick a height range.':'Pick at least one answer first.'); return; } c.mode='deal'; }
 save(); vibe(6); render(); };
ACT.secToggle=key=>{ if(openSecs.has(key)) openSecs.delete(key); else openSecs.add(key); render(); };
ACT.photoLike=id=>{ doLike(id); };
ACT.ordMove=v=>{ const [k,d]=v.split('|'); const o=S.me.order, i=o.indexOf(k), j=i+(+d); if(i<0||j<0||j>=o.length) return; o.splice(i,1); o.splice(j,0,k); save(); vibe(6); render(); };

ACT.btEditSex=sex=>{ S._btEditSex=sex; S.me.gender=sex==='women'?'woman':'man'; if(S.me.f.body&&!bodySet(S.me.gender).includes(S.me.f.body)) delete S.me.f.body; save(); render(); };
ACT.btFiltSex=sex=>{ S._btFiltSex=sex; render(); };
/* ---------- Phase 3: real sign-in through the shared Steady Hand ID backend, with demo fallback ---------- */
const BB=()=>window.BangleBackend;
const bbLive=()=>!!(BB()&&BB().state&&BB().state.mode==='live');
const PROV_NAME={'google.com':'Google','apple.com':'Apple','twitter.com':'X','password':'Steady Hand ID','phone':'Phone number'};
function syncAccountFromBackend(){
 const b=BB(); if(!b||!b.state||b.state.mode!=='live') return false;
 const st=b.state;
 if(st.uid&&!st.isGuest){ S.account={...S.account,signedIn:true,provider:PROV_NAME[st.provider]||'Account',live:true}; }
 else if(S.account.live){ S.account={...S.account,signedIn:false,provider:'',live:false}; }
 return true;
}
async function refreshIdNum(){
 try{ const n=BB()&&await BB().getIdNumber(); if(n){ S.account.idNum=n; S.account.idLive=true; save(); softRender34(['settings']); } }catch(e){} finally{ idLoading34=false; if(curRoute().name==='settings') softRender34(['settings']); }
}
window.addEventListener('bangle-backend-ready',()=>{ if(syncAccountFromBackend()){ save(); softRender34(); refreshIdNum(); } else { idLoading34=false; softRender34(['settings']); } pullLiveState(); });

const emailFormHtml=(mode)=>'<div class="shid-email" style="margin-top:12px;text-align:left">'
 +'<div class="field"><label for="shidEmail">Email</label><input id="shidEmail" type="email" autocomplete="email" placeholder="you@example.com"></div>'
 +'<div class="field mt8"><label for="shidPass">Password</label><input id="shidPass" type="password" autocomplete="'+(mode==='create'?'new-password':'current-password')+'" placeholder="'+(mode==='create'?'At least 6 characters':'Your password')+'"></div>'
 +'<div id="shidErr" class="small" role="alert" style="color:#D5283A;min-height:18px;margin-top:6px"></div>'
 +(mode==='create'
  ?'<button type="button" class="btn mt8" data-a="shidCreate">Create account</button><button type="button" class="btn quiet mt8" data-a="shidEmailForm" data-v="signin">I already have an account</button>'
  :mode==='link'?'<button type="button" class="btn mt8" data-a="connectShid">Connect Steady Hand ID</button>'
  :'<button type="button" class="btn mt8" data-a="shidSignIn">Sign in</button><button type="button" class="btn sec mt8" data-a="shidEmailForm" data-v="create">Create a Steady Hand ID</button><button type="button" class="btn quiet mt8" data-a="shidReset">Forgot password?</button>')
 +'</div>';
/* ---------- Dec 19 2026: front-door Sign in screen (Ian) ----------
   Sign in is the first thing after the intro logos and how-to. Four equal ways in:
   Continue with phone number (phone + 6-digit text code), Apple, Google, Steady Hand ID.
   No guest dating: there is no "Continue as guest". Settings -> Account is for Connected accounts. */
const PROV_IDS={'Phone number':'phone','Apple':'apple.com','X':'twitter.com','Google':'google.com','Steady Hand ID':'password'};
const PHONE_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>';
const SI={panel:null,step:'number',num:'',emailMode:'signin',link:null,confirm:null,busy:false};
const siPreview=()=>!!curRoute().q.preview && S.signedUp && S.account.signedIn;
function fmtPhone(v){
 let d=String(v||'').replace(/\D/g,'');
 if(d.length===11&&d[0]==='1') d=d.slice(1);
 d=d.slice(0,10);
 if(d.length<4) return d;
 if(d.length<7) return '('+d.slice(0,3)+') '+d.slice(3);
 return '('+d.slice(0,3)+') '+d.slice(3,6)+'-'+d.slice(6);
}
const linkedList=()=>{ const a=S.account; if(!Array.isArray(a.linked)) a.linked=a.signedIn&&a.provider?[a.provider]:[]; return a.linked; };

function signInStackHtml(){
 return `<div class="auth-stack">
  <button type="button" class="auth-btn auth-btn-phone${SI.panel==='phone'?' on':''}" data-a="phoneOpen" aria-expanded="${SI.panel==='phone'}">${PHONE_SVG}<span>Continue with phone number</span></button>
  ${SI.panel==='phone'?phonePanelHtml('signin'):''}
  <button type="button" class="auth-btn auth-btn-apple" data-a="signInProvider" data-v="Apple">${APPLE_SVG}<span>Sign in with Apple</span></button>
  <button type="button" class="auth-btn auth-btn-google" data-a="signInProvider" data-v="Google">${GOOGLE_SVG}<span>Sign in with Google</span></button>
  <button type="button" class="auth-btn auth-btn-x" data-a="signInProvider" data-v="X">${X_SVG}<span>Sign in with X</span></button>
  <button type="button" class="shid-btn" data-a="signInProvider" data-v="Steady Hand ID"><img class="shid-btn__icon" src="assets/shid/sha-id-hand-white.svg" alt="" aria-hidden="true"><span>Sign in with Steady Hand ID</span></button>
  ${SI.panel==='email'?emailFormHtml(SI.emailMode):''}
 </div>`;
}
function phonePanelHtml(ctx){
 const link=ctx==='link';
 const demoNote=bbLive()?'':`<p class="small sub phone-demo">Test mode: no text is sent. Any 6-digit code works.</p>`;
 const err='<div id="phoneErr" class="small" role="alert" style="color:#D5283A;min-height:18px;margin-top:2px"></div><div id="phoneRecaptcha"></div>';
 if(SI.step==='code') return `<div class="phone-flow" id="phoneFlow">
  <p class="small" style="margin:0 0 8px"><b>${link?'Connect your phone number':'Enter your code'}</b></p>
  <p class="small sub" style="margin:0 0 8px">We texted a 6-digit code to ${esc(SI.num)}.</p>
  <div class="field"><label for="phoneCode">6-digit code</label><input id="phoneCode" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="123456"></div>
  ${err}
  <button type="button" class="btn" data-a="phoneVerify">${link?'Verify &amp; connect':'Verify &amp; sign in'}</button>
  <div class="phone-links"><button type="button" data-a="phoneChange">Change number</button><span aria-hidden="true">·</span><button type="button" data-a="phoneResend">Resend code</button></div>
  ${demoNote}
 </div>`;
 return `<div class="phone-flow" id="phoneFlow">
  <p class="small" style="margin:0 0 8px"><b>${link?'Connect your phone number':'Sign in with your phone number'}</b></p>
  <div class="field" style="display:flex;gap:10px;align-items:center;padding:6px 14px"><b>US +1</b><input id="phoneSignNum" type="tel" inputmode="tel" autocomplete="tel" data-in="phoneSign" placeholder="(313) 555-0142" value="${esc(SI.num)}" aria-label="Phone number" style="padding:8px 0"></div>
  ${err}
  <button type="button" class="btn" data-a="phoneSend">Send 6-digit code</button>
  ${demoNote}
 </div>`;
}
function frontSignInHtml(q){
 const preview=!!q.preview && S.signedUp && S.account.signedIn;
 return `<div class="pad signin-front" style="padding-top:${preview?'8':'36'}px">
  ${preview?`<div class="row"><button class="ibtn" data-a="previewDone" aria-label="Back to Settings">${svg('back')}</button><span class="sp"></span><span class="acct-pill">Preview</span></div>`:''}
  <img src="${accIcon()}" width="64" height="64" style="border-radius:18px;box-shadow:var(--shadow)${preview?';margin-top:10px':''}" alt="">
  <div class="sub mt24" style="font-size:17px">Welcome to</div>
  <h1 class="brand" style="font-size:52px;line-height:1;margin-top:2px" aria-label="Welcome to Bangle">Bangle</h1>
  <div class="sub mt8">Meet real people near you. Sign in to get started.</div>
  ${signInStackHtml()}
  <div class="card mt16" style="padding:12px 14px"><b>Good to know</b>
   <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>You must be 18 or older. Bar and nightlife events are 21+.</div>
   <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Safety tools are free for everyone.</div>
   <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Verify next to unlock the full app.</div></div>
  <p class="center tiny sub">By continuing you agree to the <a class="legal37" href="https://steadyhandapps.com/pages/terms-of-service" target="_blank" rel="noopener noreferrer">Terms</a> and <button type="button" class="legal37" data-a="legalSheet" data-v="privacy">Privacy Policy</button>.</p>
  ${preview?`<button type="button" class="btn sec mt8" data-a="previewDone">Back to Settings</button>`:''}
 </div>`;
}
function rerenderSignIn(){ if(SI.sheet&&$('#layer .signin34')){ openSignInSheet34(); return; } const y=$('#view').scrollTop; render(); $('#view').scrollTop=y; }
const phoneErr=msg=>{ const e=$('#phoneErr'); if(e) e.textContent=msg||''; };

/* where to go after signing in from the front door */
function enterAfterSignIn(label,demo){
 if(SI.sheet&&S.signedUp){ finishSheetSignIn34(label,demo); return; }
 const firstTime=!S.account.everSignedIn;
 S.account={...S.account,signedIn:true,provider:label,everSignedIn:true};
 const L=linkedList(); if(!L.includes(label)) L.push(label);
 S.signedUp=true; SI.panel=null; SI.step='number'; SI.confirm=null;
 save();
 const to=firstTime?'#/verify':'#/discover';
 replaceHash(to);
 setTimeout(()=>toast('Signed in with '+label+(demo?' (test mode). Real sign-in is not turned on here yet.':'.')),120);
}

ACT.previewSignIn=()=>{ SI.panel=null; SI.step='number'; go('#/signup?preview=1'); };
ACT.previewDone=()=>{ SI.panel=null; SI.step='number'; replaceHash('#/settings'); };
ACT.phoneOpen=()=>{ if(SI.panel==='phone'){ SI.panel=null; } else { SI.panel='phone'; if(SI.step!=='code') SI.step='number'; } rerenderSignIn(); if(SI.panel==='phone'){ const f=$('#phoneSignNum')||$('#phoneCode'); if(f) setTimeout(()=>f.focus(),60); } };

ACT.phoneSend=async()=>{
 const raw=(($('#phoneSignNum')||{}).value||SI.num||'');
 const d=raw.replace(/\D/g,'');
 if(!(d.length===10||(d.length===11&&d[0]==='1'))){ phoneErr('Enter a 10-digit phone number.'); return; }
 SI.num=fmtPhone(raw);
 const link=SI.link==='Phone number';
 if(bbLive()){
  phoneErr('');
  const r=await BB().startPhoneSignIn(SI.num,'phoneRecaptcha',{link});
  if(!r.ok){ if(r.demo){ phoneErr('Sign-in by text is not turned on here yet.'); return; } phoneErr(r.message); return; }
  SI.confirm=r.confirmationResult;
 }
 SI.step='code';
 if(link){ openConnectedSheet(); } else rerenderSignIn();
 const f=$('#phoneCode'); if(f) setTimeout(()=>f.focus(),80);
};
ACT.phoneChange=()=>{ SI.step='number'; SI.confirm=null; if(SI.link==='Phone number') openConnectedSheet(); else rerenderSignIn(); };
ACT.phoneResend=async()=>{
 if(bbLive()){ const r=await BB().startPhoneSignIn(SI.num,'phoneRecaptcha',{link:SI.link==='Phone number'}); if(!r.ok){ phoneErr(r.message||'Could not resend the code.'); return; } SI.confirm=r.confirmationResult; toast('New code sent to '+SI.num+'.'); return; }
 toast('Test mode: no text is sent. Any 6-digit code works.');
};
ACT.phoneVerify=async()=>{
 const c=((($('#phoneCode')||{}).value)||'').replace(/\D/g,'');
 if(c.length!==6){ phoneErr('Enter the 6-digit code.'); return; }
 const link=SI.link==='Phone number';
 if(bbLive()){
  const r=await BB().confirmPhoneCode(SI.confirm,c,{link});
  if(!r.ok){ if(r.existingAccount){ handleAuthResult(r,'Phone number'); return; } phoneErr(r.message||'That code did not work.'); return; }
 }
 if(link){
  SI.link=null; SI.panel=null; SI.step='number';
  if(!linkedList().includes('Phone number')) linkedList().push('Phone number');
  S.phone=SI.num; save();
  openConnectedSheet(); setTimeout(()=>toast('Phone number connected'+(bbLive()?'':' (test mode)')+'.'),80);
  return;
 }
 S.phone=SI.num;
 enterAfterSignIn('Phone number',!bbLive());
};

/* ---------- Connected accounts (Settings -> Account -> Manage) ---------- */
function connectedSheetHtml(){
 const L=linkedList();
 const rows=['Phone number','Apple','Google','X','Steady Hand ID'].map(m=>{
  const on=L.includes(m);
  const detail=m==='Phone number'&&on&&S.phone?`<span class="s">${esc(S.phone)}</span>`:'';
  return `<div class="li conn-row"><span class="conn-ic" aria-hidden="true">${m==='Apple'?APPLE_SVG:m==='Google'?GOOGLE_SVG:m==='X'?X_SVG:m==='Phone number'?PHONE_SVG:`<img src="assets/shid/sha-id-hand-white.svg" alt="" style="width:24px;height:24px;background:#1FA7B8;border-radius:7px;padding:2px">`}</span><span class="t">${m}${detail}</span>${on?`<span class="acct-pill in">Connected</span>`:`<button type="button" class="acct-btn" data-a="connectMethod" data-v="${m}">Connect</button>`}</div>`;
 }).join('');
 const phoneLink=SI.link==='Phone number'&&SI.panel==='phone'?phonePanelHtml('link'):'';
 const emailLink=SI.link==='Steady Hand ID'?emailFormHtml('link'):'';
 return '<h2>Connected accounts</h2><p class="sub small" style="margin:4px 0 10px">Sign-in methods connected to your Bangle account. Connect another so you can always get back in.</p>'
  +'<div class="list"><div class="li"><span class="t">Account ID</span><span class="v">'+idLabel34()+'</span></div><div class="li"><span class="t">Status</span><span class="v">Signed in · '+esc(S.account.provider||'Account')+'</span></div></div>'
  +'<div class="label g" style="margin:12px 4px 6px">SIGN-IN METHODS</div><div class="list conn-list">'+rows+'</div>'
  +phoneLink+emailLink
  +'<p class="sub tiny" style="margin:12px 4px 0">Sign out, Take a break and Pause account are in Settings, under Account actions.</p><button type="button" class="btn quiet mt8 acct-del" data-a="askDeleteAccount">Delete my account</button><button type="button" class="btn quiet mt8" data-a="sheetclose">Close</button>';
}
function openConnectedSheet(){ openSheet(connectedSheetHtml()); }
ACT.connectMethod=async m=>{
 if(linkedList().includes(m)) return;
 if(m==='Phone number'){ SI.link='Phone number'; SI.panel='phone'; SI.step='number'; SI.num=''; openConnectedSheet(); return; }
 if(m==='Steady Hand ID'){ SI.link='Steady Hand ID'; SI.panel=null; openConnectedSheet(); return; }
 if(bbLive()){
  const r=await BB().connectProvider(m);
  if(!(r&&r.ok)){ toast((r&&r.message)||('Could not connect '+m+'.')); return; }
 }
 linkedList().push(m); save();
 openConnectedSheet(); setTimeout(()=>toast(m+' connected'+(bbLive()?'':' (test mode)')+'.'),80);
};
ACT.connectShid=()=>{
 const {email,pass}=shidVals();
 if(!email||pass.length<6){ shidErr('Enter your email and a password with at least 6 characters.'); return; }
 SI.link=null;
 if(!linkedList().includes('Steady Hand ID')) linkedList().push('Steady Hand ID');
 save(); openConnectedSheet(); setTimeout(()=>toast('Steady Hand ID connected'+(bbLive()?'':' (test mode)')+'.'),80);
};

ACT.shidEmailForm=mode=>{ if(SI.link==='Steady Hand ID'){ openConnectedSheet(); return; } SI.emailMode=mode==='create'?'create':'signin'; SI.panel='email'; rerenderSignIn(); };
const shidErr=msg=>{ const e=$('#shidErr'); if(e) e.textContent=msg||''; };
const shidVals=()=>({email:(($('#shidEmail')||{}).value||'').trim(),pass:(($('#shidPass')||{}).value||'')});

function finishSignIn(providerLabel){
 syncAccountFromBackend();
 enterAfterSignIn(providerLabel,false);
 refreshIdNum();
}
function handleAuthResult(r,providerLabel){
 if(r&&r.ok){ finishSignIn(providerLabel); return; }
 if(r&&r.existingAccount){
  window._bbPending=r;
  openSheet('<h2>This sign-in already has an account</h2><p class="sub small" style="margin:6px 0 14px">Switch to it? Your Bangle profile on that account will open.</p><button type="button" class="btn" data-a="shidSwitch" data-v="'+esc(providerLabel)+'">Switch to my account</button><button type="button" class="btn quiet mt8" data-a="sheetclose">Cancel</button>');
  return;
 }
 if(r&&r.demo){ toast(providerLabel+' sign-in is not turned on here yet.'); return; }
 const msg=(r&&r.message)||'Something went wrong. Please try again.';
 if($('#shidErr')) shidErr(msg); else if($('#phoneErr')) phoneErr(msg); else toast(msg);
}
ACT.shidSwitch=async label=>{
 const p=window._bbPending||{}; window._bbPending=null;
 let r;
 if(p.credential) r=await BB().switchToExistingAccount(p.credential);
 else if(p.email&&p.password) r=await BB().signInExistingEmail(p.email,p.password);
 else r={ok:false,message:'Please sign in again.'};
 if(r.ok) finishSignIn(label||'your account'); else closeSheet(()=>toast(r.message||'Could not switch accounts.'));
};

ACT.signInProvider=async prov=>{
 if(prov==='Steady Hand ID'){ SI.panel=SI.panel==='email'?null:'email'; SI.emailMode='signin'; rerenderSignIn(); return; }
 if(!bbLive()){ enterAfterSignIn(prov,true); return; }
 toast('Opening '+prov+'…');
 const r=await providerSignIn34(prov);
 handleAuthResult(r,prov);
};
ACT.shidSignIn=async()=>{
 const {email,pass}=shidVals();
 if(!email||!pass){ shidErr('Enter your email and password.'); return; }
 if(!bbLive()){ enterAfterSignIn('Steady Hand ID',true); return; }
 shidErr('');
 const r=await BB().signInWithSteadyHandEmail(email,pass);
 if(r.existingAccount) r.password=pass;
 handleAuthResult(r,'Steady Hand ID');
};
ACT.shidCreate=async()=>{
 const {email,pass}=shidVals();
 if(!email||pass.length<6){ shidErr('Enter your email and a password with at least 6 characters.'); return; }
 if(!bbLive()){ shidErr('Real accounts are not turned on here yet.'); return; }
 const r=await BB().createSteadyHandAccount(email,pass);
 handleAuthResult(r,'Steady Hand ID');
};
ACT.shidReset=async()=>{
 const {email}=shidVals();
 if(!email){ shidErr('Enter your email first.'); return; }
 if(!bbLive()){ shidErr('Real accounts are not turned on here yet.'); return; }
 const r=await BB().resetPassword(email);
 shidErr(r.ok?'Check your email for a reset link.':r.message);
};

ACT.openAccountManage=()=>{ SI.link=null; if(SI.panel==='phone') SI.panel=null; SI.step='number'; openConnectedSheet(); };
ACT.signOutAccount=async()=>{
 if(bbLive()&&S.account.live){ await BB().signOut(); }
 S.account={...S.account,signedIn:false,provider:'',live:false,linked:[]};
 S.signedUp=false; SI.panel=null; SI.step='number'; SI.link=null;
 save();
 const goGate=()=>{ replaceHash('#/signup'); setTimeout(()=>toast('Signed out.'),80); };
 if(sheetOpen) closeSheet(goGate); else goGate();
};
ACT.askDeleteAccount=()=>{
 const live=bbLive()&&S.account.live;
 openSheet('<h2>Delete my account?</h2><p class="sub small" style="margin:6px 0 14px">This removes your Bangle profile, matches, chats, and account ID.'+(live?'':' In this test build, it clears your sample account and takes you back to the sign-in screen.')+'</p><button type="button" class="btn" style="background:#D5283A;color:#fff" data-a="confirmDeleteAccount">Yes, delete my account</button><button type="button" class="btn quiet mt8" data-a="sheetclose">Cancel</button>');
};
ACT.confirmDeleteAccount=async()=>{
 if(bbLive()&&S.account.live){
  const r=await BB().deleteMyAccount();
  if(r.needsReauth){ closeSheet(()=>toast('For safety, please sign in again, then delete your account.')); return; }
  if(!r.ok){ closeSheet(()=>toast(r.message||'Could not delete the account. Please try again.')); return; }
 }
 S.account={signedIn:false,provider:'',live:false,linked:[],everSignedIn:false,idNum:1};
 S.signedUp=false;
 S.acctStatus={status:'active',breakLen:'',breakUntil:0,awayNote:'',pausedAt:0,pausePaidBand:false};
 save();
 closeSheet(()=>{ replaceHash('#/signup'); setTimeout(()=>toast('Account deleted.'),80); });
};

/* ---------- Account actions (Ian, Dec 20 2026): Sign out, Take a break, Pause account, Delete account ----------
   Four separate options, each with its own job:
   - Sign out: signs out on this phone only. The profile stays active.
   - Take a break: timed (24 hours / 72 hours / 1 week), turns back on by itself. Hides you from Discover; matches and chats stay.
   - Pause account: stays paused until you unpause. Same hiding. Paid bands can also ask to pause billing (Section 22).
   - Delete account: permanent, with the existing confirm sheet.
   Take a break and Pause account clear each other, so you are never in both. Neither is "Take a breath" (the Discover nudge). */
const BREAK_LEN={ '24h':{ms:864e5,label:'24 hours'}, '72h':{ms:3*864e5,label:'72 hours'}, '1w':{ms:7*864e5,label:'1 week'} };
const AWAY_PRESETS=['Taking a quick break — back soon','Traveling'];
const AWAY_MAX=60;
function acctStatus(){
 const a=S.acctStatus=S.acctStatus||{status:'active',breakLen:'',breakUntil:0,awayNote:'',pausedAt:0,pausePaidBand:false};
 if(a.status==='break'&&a.breakUntil&&a.breakUntil<=Date.now()){ S.acctStatus={status:'active',breakLen:'',breakUntil:0,awayNote:'',pausedAt:0,pausePaidBand:false}; save(); }
 return S.acctStatus;
}
function breakLeftText(){
 const a=acctStatus(); if(a.status!=='break') return '';
 const ms=Math.max(0,a.breakUntil-Date.now()), h=Math.ceil(ms/36e5);
 if(h>=48) return Math.ceil(h/24)+' days left';
 if(h>=24) return '1 day left';
 if(h>=2) return h+' hours left';
 const m=Math.max(1,Math.ceil(ms/6e4)); return m+' minute'+(m===1?'':'s')+' left';
}
function backOnText(){ const d=new Date(acctStatus().breakUntil); return d.toLocaleDateString([], {weekday:'short',month:'short',day:'numeric'})+' at '+d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}); }
function statusBanner(where){
 const a=acctStatus(); if(a.status==='active') return '';
 if(a.status==='break') return '<div class="acct-status brk '+where+'" role="status"><span class="as-ic" aria-hidden="true">☕</span><span class="as-t"><b>On a break · '+esc(breakLeftText())+'</b><span>Hidden from Discover. Matches and chats stay.'+(a.awayNote?' Your matches see: “'+esc(a.awayNote)+'”':'')+'</span></span><button type="button" class="as-btn" data-a="endBreak">End break now</button></div>';
 return '<div class="acct-status pau '+where+'" role="status"><span class="as-ic" aria-hidden="true">⏸</span><span class="as-t"><b>Account paused</b><span>Hidden from Discover until you unpause. Matches and chats stay.'+(a.pausePaidBand?' Paid band billing pause requested.':'')+'</span></span><button type="button" class="as-btn" data-a="unpauseAccount">Unpause account</button></div>';
}
function accountActionsHTML(){
 const a=acctStatus();
 return '<div class="label g" style="margin:2px 4px 6px">ACCOUNT ACTIONS</div><div class="list acct-actions">'
  +'<button class="li" data-a="signOutAccount"><span class="t">Sign out<span class="s">Signs you out on this phone. Your profile stays active.</span></span>'+svg('chev','class="chev"')+'</button>'
  +'<button class="li" data-a="openBreak"><span class="t">Take a break<span class="s">'+(a.status==='break'?'On a break · '+esc(breakLeftText())+'. Change it or end it early.':'Hide from Discover for 24 hours, 72 hours or 1 week. Turns back on by itself.')+'</span></span>'+(a.status==='break'?'<span class="acct-pill brk">On a break</span>':'')+svg('chev','class="chev"')+'</button>'
  +'<button class="li" data-a="openPause"><span class="t">Pause account<span class="s">'+(a.status==='paused'?'Paused until you turn it back on.':'Hide from Discover until you turn it back on.')+'</span></span>'+(a.status==='paused'?'<span class="acct-pill pau">Paused</span>':'')+svg('chev','class="chev"')+'</button>'
  +'<button class="li" data-a="askDeleteAccount"><span class="t" style="color:#D5283A">Delete my account<span class="s">Permanently removes your profile, matches and chats.</span></span>'+svg('chev','class="chev"')+'</button>'
  +'</div>';
}
const bbCall=(fn,...args)=>{ try{ const B=window.BangleBackend; if(B&&typeof B[fn]==='function') Promise.resolve(B[fn](...args)).catch(()=>{}); }catch(e){} };
/* Dec 20 2026: live sync (ready for the separate "bangle" database).
   Only runs when the live backend is on AND a real (non-guest) account is signed in.
   Otherwise the app keeps its local state exactly as before (preview / offline / demo). */
const bbSignedIn=()=>{ try{ const B=BB(); return !!(B&&B.state&&B.state.mode==='live'&&B.state.uid&&!B.state.isGuest); }catch(e){ return false; } };
const bbSync={timer:null,lastProfile:'',lastStatus:'',busy:false,pending:false,pulledFor:null,lastError:''};
function liveProfileDoc(){
 const m=S.me||{}, f={...(m.f||{})};
 const co={...(m.customOther||{})}; if(m.politicsOther&&!co.politics) co.politics=m.politicsOther;
 const doc={
  displayName:String(m.name||'Member').slice(0,40), age:Math.floor(+m.age||0), adultConfirmed:true,
  gender:String(m.gender||''), interestedIn:[...((S.filt&&S.filt.interestedIn&&S.filt.interestedIn.vals)||[])].slice(0,10),
  city:String(m.city||'').slice(0,80), bio:String(m.bio||'').slice(0,1000),
  photos:(m.photos||[]).slice(0,9).map(String), photoCount:Math.min(9,(m.photos||[]).length),
  fields:{...f, nick:m.nick||'', captions:m.captions||{}, order:m.order||[], plan:m.plan||'', dateIdeas:m.dateIdeas||[], favs:m.favs||{}, causes:m.causes||[], voice:m.voice||null, poll:m.poll||null},
  customOther:co, politicsVisible:typeof polShown==='function'?!!polShown():S.me.politicsVisible!==false,
  prompts:(m.prompts||[]).slice(0,6).map(p=>Array.isArray(p)?(p[0]+' | '+p[1]):String(p)),
  interests:(m.interests||[]).slice(0,10).map(String),
  greenFlags:(m.green||[]).filter(Boolean).slice(0,3).map(String), redFlags:(m.red||[]).filter(Boolean).slice(0,3).map(String),
  showOnlineNow:!!S.showOnline, showFoundingBadge:S.showFounding!==false, incognito:!!S.incognito,
 };
 return JSON.parse(JSON.stringify(doc));
}
async function pushLiveProfile(force){
 if(!bbSignedIn()) return;
 const d=liveProfileDoc(); if(!(d.age>=18)){ bbSync.lastError='Bangle is 18+. You need to be 18 or older to join.'; return; }
 const sig=JSON.stringify(d); if(!force&&sig===bbSync.lastProfile) return;
 try{ const r=await BB().saveProfile(d); if(r&&r.ok){ bbSync.lastProfile=sig; bbSync.lastError=''; } else bbSync.lastError=(r&&(r.message||r.reason))||'profile not saved'; }
 catch(e){ bbSync.lastError=String(e&&e.message||e); }
}
async function pushLiveStatus(){
 if(!bbSignedIn()) return;
 const a=acctStatus(); const sig=JSON.stringify([a.status,a.breakUntil,a.awayNote,a.breakLen,!!a.pausePaidBand]);
 if(sig===bbSync.lastStatus) return;
 bbSync.lastStatus=sig;
 try{
  await pushLiveProfile(false);
  let r;
  if(a.status==='break') r=await BB().startBreak(BREAK_LEN[a.breakLen]?a.breakLen:'24h',a.awayNote||'');
  else if(a.status==='paused') r=await BB().pauseAccount({pausePaidBand:!!a.pausePaidBand});
  else { const cur=await BB().getAccountStatus(); const cs=cur&&cur.status&&cur.status.accountStatus; r=cs==='break'?await BB().endBreak():cs==='paused'?await BB().unpauseAccount():{ok:true}; }
  if(r&&!r.ok&&!r.demo) bbSync.lastError=r.message||'status not saved';
 }catch(e){ bbSync.lastError=String(e&&e.message||e); }
}
async function pullLiveState(){
 if(!bbSignedIn()) return;
 const uid=BB().state.uid; if(bbSync.pulledFor===uid) return; bbSync.pulledFor=uid;
 try{
  const lp=await BB().loadProfile(uid);
  if(lp&&lp.ok&&!lp.profile){ await pushLiveProfile(true); }
  else if(lp&&lp.ok&&lp.profile){ bbSync.lastProfile=JSON.stringify(liveProfileDoc()); }
  const st=await BB().getAccountStatus();
  if(st&&st.ok&&st.status){
   const s=st.status, a=acctStatus();
   if(lp&&lp.profile){
    if(s.accountStatus==='break'){ const len=a.breakLen&&BREAK_LEN[a.breakLen]?a.breakLen:'24h'; S.acctStatus={status:'break',breakLen:len,breakUntil:s.breakUntil||Date.now(),awayNote:s.breakAwayNote||'',pausedAt:0,pausePaidBand:false}; }
    else if(s.accountStatus==='paused'){ S.acctStatus={status:'paused',breakLen:'',breakUntil:0,awayNote:'',pausedAt:s.pausedAt||Date.now(),pausePaidBand:!!s.pausePaidBand}; }
    else { S.acctStatus={status:'active',breakLen:'',breakUntil:0,awayNote:'',pausedAt:0,pausePaidBand:false}; }
    save(); render();
   }
   const b=acctStatus(); bbSync.lastStatus=JSON.stringify([b.status,b.breakUntil,b.awayNote,b.breakLen,!!b.pausePaidBand]);
  }
 }catch(e){ bbSync.lastError=String(e&&e.message||e); }
}
function scheduleLiveSync(){
 if(!bbSignedIn()) return;
 clearTimeout(bbSync.timer);
 bbSync.timer=setTimeout(async()=>{ if(bbSync.busy){ bbSync.pending=true; return; } bbSync.busy=true; try{ await pushLiveProfile(false); await pushLiveStatus(); } finally{ bbSync.busy=false; if(bbSync.pending){ bbSync.pending=false; scheduleLiveSync(); } } },1200);
}


/* Take a break sheet */
let BRK={len:'24h',note:''};
function breakSheetHtml(){
 const a=acctStatus();
 const chips=AWAY_PRESETS.map(t=>'<button type="button" class="chip pick'+(BRK.note===t?' sel':'')+'" data-a="breakNotePick" data-v="'+esc(t)+'" aria-pressed="'+(BRK.note===t)+'">'+esc(t)+'</button>').join('');
 return '<h2>Take a break</h2><p class="sub small" style="margin:4px 0 12px">Hide your profile from Discover for a little while. Your profile, matches and chats stay, and your profile turns back on by itself when the time is up.</p>'
  +(a.status==='break'?'<div class="acct-status brk" role="status"><span class="as-ic" aria-hidden="true">☕</span><span class="as-t"><b>On a break · '+esc(breakLeftText())+'</b><span>Back on '+esc(backOnText())+'</span></span></div>':'')
  +(a.status==='paused'?'<div class="banner">Your account is paused right now. Starting a break ends the pause.</div>':'')
  +'<div class="label g" style="margin:2px 4px 6px">HOW LONG?</div><div class="seg" role="radiogroup" aria-label="Break length">'+Object.keys(BREAK_LEN).map(k=>'<button type="button" class="'+(BRK.len===k?'on':'')+'" role="radio" aria-checked="'+(BRK.len===k)+'" data-a="breakLen" data-v="'+k+'">'+BREAK_LEN[k].label+'</button>').join('')+'</div>'
  +'<div class="label g" style="margin:14px 4px 6px">AWAY NOTE FOR YOUR MATCHES (OPTIONAL)</div><div class="chips" role="group" aria-label="Away note">'+chips+'</div>'
  +'<input type="text" class="away-in" id="awayNote" data-in="awayNote" maxlength="'+AWAY_MAX+'" placeholder="Or write your own short note" aria-label="Write your own away note" value="'+esc(AWAY_PRESETS.includes(BRK.note)?'':BRK.note)+'">'
  +'<div class="sub tiny" style="margin:4px 4px 12px">Only your existing matches see this note. Leave it blank for no note.</div>'
  +'<button type="button" class="btn" data-a="breakStart">'+(a.status==='break'?'Update my break':'Start my break')+'</button>'
  +(a.status==='break'?'<button type="button" class="btn sec mt8" data-a="endBreak">End break now</button>':'')
  +'<button type="button" class="btn quiet mt8" data-a="sheetclose">Cancel</button>';
}
ACT.openBreak=()=>{ const a=acctStatus(); BRK={len:a.status==='break'&&BREAK_LEN[a.breakLen]?a.breakLen:'24h',note:a.status==='break'?(a.awayNote||''):''}; openSheet(breakSheetHtml()); };
ACT.breakLen=k=>{ if(!BREAK_LEN[k]) return; BRK.len=k; openSheet(breakSheetHtml()); };
ACT.breakNotePick=t=>{ BRK.note=BRK.note===t?'':t; openSheet(breakSheetHtml()); };
ACT.breakStart=()=>{
 const was=acctStatus().status, note=(BRK.note||'').trim().slice(0,AWAY_MAX);
 S.acctStatus={status:'break',breakLen:BRK.len,breakUntil:Date.now()+BREAK_LEN[BRK.len].ms,awayNote:note,pausedAt:0,pausePaidBand:false};
 save(); bbCall('startBreak',BRK.len,note);
 closeSheet(()=>{ render(); setTimeout(()=>toast((was==='break'?'Break updated. ':'You\'re on a break for '+BREAK_LEN[BRK.len].label+'. ')+(was==='paused'?'Your pause is off. ':'')+'Back on '+backOnText()+'.'),80); });
};
ACT.endBreak=()=>{
 if(acctStatus().status!=='break') return;
 S.acctStatus={status:'active',breakLen:'',breakUntil:0,awayNote:'',pausedAt:0,pausePaidBand:false};
 save(); bbCall('endBreak');
 const done=()=>{ render(); setTimeout(()=>toast('Break ended. You\'re back in Discover.'),80); };
 if(sheetOpen) closeSheet(done); else done();
};

/* Pause account sheet */
let PAUSE_BAND=false;
function pauseSheetHtml(){
 const a=acctStatus(), paid=isPaid(), t=tierObj();
 return '<h2>Pause account</h2><p class="sub small" style="margin:4px 0 12px">Hide your profile from Discover until you turn it back on. It stays paused for as long as you like. Your profile, matches and chats stay.</p>'
  +(a.status==='paused'?'<div class="acct-status pau" role="status"><span class="as-ic" aria-hidden="true">⏸</span><span class="as-t"><b>Account paused</b><span>Since '+esc(new Date(a.pausedAt||Date.now()).toLocaleDateString([], {month:'short',day:'numeric'}))+(a.pausePaidBand?' · paid band billing pause requested':'')+'</span></span></div>':'')
  +(a.status==='break'?'<div class="banner">You\'re on a break right now. Pausing ends the break.</div>':'')
  +(paid?'<div class="list" style="margin-bottom:12px"><div class="li"><span class="t">Also pause my '+esc(t.name)+' band billing<span class="s">Up to 30 days, once every 6 months. Your paid days freeze and pick up when you unpause. Paid perks pause too; you keep Verified, and bought packs still work.</span></span>'+tog(a.status==='paused'?!!a.pausePaidBand:PAUSE_BAND,'pauseBandTgl','',false,'Also pause my paid band billing')+'</div></div>':'')
  +(a.status==='paused'?'<button type="button" class="btn" data-a="unpauseAccount">Unpause account</button>':'<button type="button" class="btn" data-a="pauseDo">Pause my account</button>')
  +'<button type="button" class="btn quiet mt8" data-a="sheetclose">'+(a.status==='paused'?'Close':'Cancel')+'</button>';
}
ACT.openPause=()=>{ PAUSE_BAND=false; openSheet(pauseSheetHtml()); };
ACT.pauseBandTgl=()=>{
 const a=acctStatus();
 if(a.status==='paused'){ a.pausePaidBand=!a.pausePaidBand; save(); bbCall('pauseAccount',{pausePaidBand:a.pausePaidBand}); openSheet(pauseSheetHtml()); setTimeout(()=>toast(a.pausePaidBand?'Paid band billing pause requested.':'Paid band billing pause turned off.'),80); return; }
 PAUSE_BAND=!PAUSE_BAND; openSheet(pauseSheetHtml());
};
ACT.pauseDo=()=>{
 const was=acctStatus().status, band=isPaid()&&PAUSE_BAND;
 S.acctStatus={status:'paused',breakLen:'',breakUntil:0,awayNote:'',pausedAt:Date.now(),pausePaidBand:band};
 save(); bbCall('pauseAccount',{pausePaidBand:band});
 closeSheet(()=>{ render(); setTimeout(()=>toast('Account paused. Hidden from Discover until you unpause.'+(was==='break'?' Your break is off.':'')+(band?' Paid band billing pause requested.':'')),80); });
};
ACT.unpauseAccount=()=>{
 if(acctStatus().status!=='paused') return;
 S.acctStatus={status:'active',breakLen:'',breakUntil:0,awayNote:'',pausedAt:0,pausePaidBand:false};
 save(); bbCall('unpauseAccount');
 const done=()=>{ render(); setTimeout(()=>toast('Account unpaused. You\'re back in Discover.'),80); };
 if(sheetOpen) closeSheet(done); else done();
};

/* Settings: Redeem code (first-party code redemption) */
ACT.openRedeem=()=>{
 openSheet('<h2>Redeem code</h2><p class="sub small" style="margin:4px 0 10px">Enter a coupon or perk code.</p><div class="field"><label for="redeemCode">Code</label><input id="redeemCode" type="text" autocomplete="off" autocapitalize="characters" placeholder="Enter code" style="text-transform:uppercase"></div><div id="redeemMsg" class="small" role="status" style="min-height:18px;margin-top:6px"></div><button type="button" class="btn mt8" data-a="doRedeem">Redeem</button><button type="button" class="btn quiet mt8" data-a="sheetclose">Close</button>');
};
ACT.doRedeem=async()=>{
 const code=(($('#redeemCode')||{}).value||'').trim();
 const m=$('#redeemMsg');
 if(!code){ if(m) m.textContent='Enter a code first.'; return; }
 if(!bbLive()){ if(m) m.textContent='Codes are not turned on here yet. Your code was not used.'; return; }
 if(BB().state.isGuest){ if(m) m.textContent='Sign in first to redeem a code.'; return; }
 const r=await BB().redeemPromoCode(code);
 if(m) m.textContent=r.ok?(r.message||'Code received.'):(r.message||"That code isn't valid.");
};

ACT.setGender=g=>{ S.me.gender=g; if(S.me.f.body&&!bodySet(g).includes(S.me.f.body)) delete S.me.f.body; save(); render(); toast('Body type now uses the '+(g==='woman'?"women's":"men's")+' set.'); };
ACT.clearField=k=>{ delete S.me.f[k]; if(k==='politics'){ delete S.me.politicsVisible; delete S.me.politicsUserHid; } save(); render(); };
/* photo captions (item 17) */
const CAPTION_STARTERS=['My happy place','Proof I can cook','Ask me about this','Best day of the year','Weekend mode','Dad duty','Off-duty mode','Still laughing about this'];
ACT.capOpen=n=>{ S._capFor=n; const cur=(S.me.captions||{})[n]||''; S._capTxt=cur;
 openSheet(`<h2>Photo caption</h2><p class="sub small" style="margin:0 0 10px">Optional. Pick a starter or write your own.</p><div class="chips">${CAPTION_STARTERS.map(c=>`<button class="chip pick${cur===c?' sel':''}" data-a="capSet" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>
 <div class="field mt12"><label for="captxt">Write your own</label><input id="captxt" type="text" maxlength="60" data-in="capTxt" value="${esc(cur)}" placeholder="Say something about this photo"></div>
 ${isPaid()?`<button class="btn sec sm" data-a="capWing">✨ Caption with Wingman</button><div class="tiny sub mt4">AI suggestion. You edit it. Nothing posts until you tap Save.</div>`:`<span class="lockbadge">${svg('lock')} Caption with Wingman is on Violet, Gold and Holo</span>`}
 <button class="btn mt12" data-a="capSave">Save</button>${cur?`<button class="btn quiet mt8" data-a="capClear">Remove caption</button>`:`<button class="btn quiet mt8" data-a="sheetclose">Cancel</button>`}`); };
ACT.capSet=c=>{ S._capTxt=c; const i=$('#captxt'); if(i) i.value=c; $$('#layer .sheet .chip').forEach(b=>b.classList.toggle('sel',b.dataset.v===c)); };
ACT.capWing=()=>{ const sug=['Saturday pancakes, extra syrup','Sunday walk by the river','Happiest at a taco truck'][S.me.photos.indexOf(S._capFor)%3]||'Happiest at a taco truck'; ACT.capSet(sug); toast('Wingman suggestion added. Edit it how you like.'); };
ACT.capSave=()=>{ const t=(S._capTxt||'').trim(); S.me.captions=S.me.captions||{}; if(t) S.me.captions[S._capFor]=t; else delete S.me.captions[S._capFor]; save(); closeSheet(()=>{ render(); setTimeout(()=>toast(t?'Caption saved.':'Caption removed.'),60); }); };
ACT.capClear=()=>{ S._capTxt=''; ACT.capSave(); };
/* prompt picker (item 16): written prompts (w|index or w|new) and the voice prompt (v) */
ACT.promptPick=v=>{ S._pp=v; const voice=v==='v'; const cur=voice?(S.me.voice&&S.me.voice.prompt):(v.split('|')[1]!=='new'?(S.me.prompts[+v.split('|')[1]]||[])[0]:'');
 const used=voice?[]:S.me.prompts.map(p=>p[0]).filter(x=>x!==cur);
 openSheet(`<h2>${voice?'Pick a voice prompt':'Pick a prompt'}</h2><p class="sub small" style="margin:0 0 8px">${voice?'You record your answer, up to 30 seconds.':'You write your answer next.'}</p><div class="plist">${PROMPTS.map(x=>`<button class="ropt${x===cur?' on':''}" data-a="promptSet" data-v="${esc(x)}" ${used.includes(x)?'disabled':''}><span class="rad${x===cur?' on':''}"></span>${esc(x)}${used.includes(x)?' <span class="tiny sub">(already used)</span>':''}</button>`).join('')}</div>
 <div class="field mt8"><label for="ownp">Write your own</label><input id="ownp" type="text" maxlength="60" data-in="ownPrompt" value="" placeholder="Like: The best taco in Detroit is"></div><button class="btn sec" data-a="promptOwn">Use my own prompt</button><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>`); };
function applyPrompt(x){ const v=S._pp; if(v==='v'){ S.me.voice=Object.assign({},S.me.voice||{},{prompt:x,sec:(S.me.voice&&S.me.voice.sec)||12}); } else { const i=v.split('|')[1]; if(i==='new'){ if(S.me.prompts.length<3) S.me.prompts.push([x,'']); } else S.me.prompts[+i][0]=x; } save(); closeSheet(()=>{ render(); setTimeout(()=>toast(v==='v'?'Voice prompt set. Tap Record to add your voice.':'Prompt set. Now write your answer.'),60); }); }
ACT.promptSet=x=>applyPrompt(x);
ACT.promptOwn=()=>{ const t=(S._ownP||'').trim(); if(t.length<3){ toast('Type your own prompt first.'); return; } S._ownP=''; applyPrompt(t); };
ACT.moreFilters=()=>{ S._moreF=!S._moreF; render(); };
ACT.setMode=v=>{ const [k,m]=v.split('|'); const c=S.filt.f[k]||(S.filt.f[k]={mode:'any',vals:[]}); c.mode=m; if(m==='any') c.vals=[]; save(); render(); };
ACT.filtOpt=v=>{ const i=v.indexOf('|'),k=v.slice(0,i),o=v.slice(i+1); const c=S.filt.f[k]||(S.filt.f[k]={mode:'any',vals:[]}); const j=c.vals.indexOf(o); if(j>=0) c.vals.splice(j,1); else c.vals.push(o); if(c.vals.length&&c.mode==='any') c.mode='pref'; if(!c.vals.length) c.mode='any'; save(); render(); };
/* shop */
ACT.bandPick=k=>{
 const t=tierObj(k); if(k===S.tier){ toast('This is your band.'); return; }
 if(k==='verified'&&!S.welcomed){ go('#/verify'); return; }
 if(k!=='free'&&k!=='verified'&&!isVer()&&!S.welcomed){ lockSheet('Verify first','Paid bands need a real ID check first. One-time $1, and you get a Welcome Pack.'); return; }
 openSheet(`<h2>Switch to ${t.name} (${t.code})?</h2>${bandFig(t.k,S.me.no||1)}<p class="sub" style="margin:12px 0 4px"><b>${t.price}</b> ${t.per}</p><p class="sub small" style="margin:0 0 14px">${t.line.join(' · ')}</p><div class="banner">Test mode: nothing is charged.</div><button class="btn" data-a="bandSwitch" data-v="${k}">Switch (test mode)</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`);
};
ACT.bandSwitch=k=>{ S.tier=k; if(k==='free') S.accent='violet'; save(); closeSheet(()=>{ render(); setTimeout(()=>toast('You are now '+tierObj(k).code+' ('+tierObj(k).name+').'),80); }); };
ACT.packOpen=k=>{
 if(!isVer()){ lockSheet('Packs are for Verified members','Only Verified and paid members can buy packs. Get Verified for $1 to start.'); return; }
 const p=PACKS.find(x=>x.k===k);
 openSheet(`<h2>${p.name}</h2><p class="sub small" style="margin:0 0 6px">${p.blurb}</p>${PACK_INFO[k]?`<div class="small sub" style="margin:0 0 8px"><b>Who:</b> ${INFO[PACK_INFO[k]].who} <b>You get:</b> ${INFO[PACK_INFO[k]].get()}</div>`:''}<div class="banner">Test mode: nothing is charged.</div>${p.opts.map((o,i)=>`<button class="ropt" data-a="packBuy" data-v="${k}|${i}"><b style="flex:1">${o[0]} for ${o[1]}</b><span class="chip">Buy (test mode)</span></button>`).join('')}<button class="btn quiet" data-a="sheetclose">Close</button>`);
};
ACT.packBuy=v=>{ const [k,i]=v.split('|'); const p=PACKS.find(x=>x.k===k), o=p.opts[+i]; S.bal[k]+=o[0]; save(); vibe(15); closeSheet(()=>{ render(); setTimeout(()=>toast(`Added ${o[0]} ${o[0]===1?p.unit:(p.name==='Opening messages'?p.name.toLowerCase():p.name)} (test mode)`),80); }); };
ACT.removeAds=()=>{ if(!isVer()){ lockSheet('Verified members only','Get Verified for $1 first, then you can get ad-free for 1 year.'); return; } openSheet(`<h2>Ad-free for 1 year?</h2><p class="sub" style="margin:4px 0 12px">$9.99 for 1 year. Paid bands already have no ads.</p><div class="banner">Test mode: nothing is charged.</div><button class="btn" data-a="adsDo">Get ad-free for 1 year (test mode)</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`); };
ACT.adsDo=()=>{ S.adFree=true; save(); closeSheet(()=>{ render(); setTimeout(()=>toast('Ad-free for 1 year is on (test mode).'),80); }); };
ACT.aiOpen=()=>{
 if(S.ai){ go('#/ai'); return; }
 if(!isVer()){ lockSheet('AI Companion is for Verified members','Free has no AI. Verify for $1, then you can add AI Companion for $7.99 a month.'); return; }
 openSheet(`<h2>AI Companion</h2><p class="sub" style="margin:4px 0 10px">An AI you can talk to. 18+, clearly labeled AI, never explicit. It never shows on your profile.</p><div class="banner">Test mode: nothing is charged. Replies are samples, not real AI.</div><button class="btn" data-a="aiStart">Start AI Companion (test mode)</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`);
};
ACT.aiStart=()=>{ S.ai=true; save(); closeSheet(()=>go('#/ai')); };
ACT.aiQuick=v=>{ S.aiMode=v; S.aiStep=0; const inp=$('#msgin'); if(inp){ inp.value=v==='day'?'Talk about my day':'Practice a first message'; } sendAi(true); };
ACT.aiOff=()=>{ S.ai=false; S.aiMsgs=[]; S.aiMode=''; S.aiStep=0; save(); replaceHash('#/shop?t=packs'); setTimeout(()=>toast('AI Companion turned off.'),80); };
/* Test build: two scripted paths that match the two starting options, until the real AI is connected. */
const AI_SCRIPT={
 day:['Okay, tell me about your day. What was the best part, and what was the hardest part?','That sounds like a lot to carry. What would help you unwind tonight?','Makes sense. Want to keep talking, or turn some of this into something to tell a match?','I hear you. Anything else on your mind, or want to switch to practicing a first message?'],
 practice:['Let\'s practice. Who is the message for? Tell me one thing from their profile that caught your eye.','Good pick. Now try a first line that asks about that one thing. Type it here and I\'ll react.','Nice. Short, specific, and it ends with a question. That gives them an easy way to reply. Want to try another version?','Try one that sounds more like you. Read it out loud. If you wouldn\'t say it in person, change it.']};
function aiReply(t){
 const x=t.toLowerCase();
 if(/\b(wrong|no|nope|not what|huh|what\?|that's not|thats not)\b/.test(x)&&S.aiMsgs.length>1) return 'Sorry about that. In this test build I can only do two things: talk about your day, or practice a first message. Tap one below, or tell me which.';
 if(/(first message|opener|practice|message|match|text (her|him|them)|say to)/.test(x)){ if(S.aiMode!=='practice'){ S.aiMode='practice'; S.aiStep=0; } }
 else if(/(my day|day|work|shift|tired|week|today|stress|long)/.test(x)){ if(S.aiMode!=='day'){ S.aiMode='day'; S.aiStep=0; } }
 if(!S.aiMode) return 'I can talk about your day, or help you practice a first message. Which one sounds good?';
 const list=AI_SCRIPT[S.aiMode]; const r=list[Math.min(S.aiStep,list.length-1)]; S.aiStep++; return r;
}
ACT.pickAccent=k=>{ if(!isVer()){ lockSheet('The icon pack is free with Verified','Pick from 8 colors. It is never sold, just included with Verified and every paid band.'); return; } S.accent=k; save(); applyAccent(); vibe(10); render(); };
/* settings / test */
ACT.setTier=k=>{ S.tier=k; syncFounding(); if(WEEKLY_SO[k]) S.weeklyStandout=WEEKLY_SO[k]; if(k==='free') S.accent='violet'; if(k!=='free'&&!S.welcomed&&k==='verified'){} save(); render(); toast('Testing as '+tierObj(k).name+' ('+tierObj(k).code+')'); };
ACT.testLikes=()=>{ S.likesToday=24; save(); toast('Likes set to 24 of 25. One more like hits the Free limit.'); };
ACT.resetAll=()=>openSheet(`<h2>Reset all test data?</h2><p class="sub" style="margin:4px 0 14px">This clears everything saved on this phone for the test build, including your profile edits, and starts over from the logo screens.</p><button class="btn danger" data-a="resetAllDo">Reset everything</button><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>`);
ACT.resetAllDo=()=>{ try{localStorage.removeItem(KEY);}catch(e){} location.href=location.pathname; };
ACT.logout=()=>ACT.signOutAccount();
ACT.shareDate=()=>{ S.shownDateShared=!S.shownDateShared; save(); render(); if(S.shownDateShared) toast('Test mode: shared with Dana R. Nothing was sent.'); };
ACT.addTrusted=()=>{ if(S.trusted.length>=6){ toast('That is plenty for a test.'); return; } const n=['Priya K.','Marcus L.','Jo B.'][S.trusted.length%3]; S.trusted.push({n,r:'Friend'}); save(); render(); toast('Added '+n+' (sample)'); };

ACT.cause=v=>{ meFavs(); const a=S.me.causes; const i=a.indexOf(v); if(i>=0) a.splice(i,1); else { if(a.length>=10){ toast('Up to 10 causes.'); return; } a.push(v);} save(); render(); };
ACT.favToggle=v=>{
 const [k,id]=v.split('|'); meFavs(); const a=S.me.favs[k]||(S.me.favs[k]=[]);
 const i=a.indexOf(id);
 if(i>=0) a.splice(i,1);
 else {
  if(a.length>=FAV_MAX){ toast('Up to 10 in this list.'); return; }
  a.push(id);
 }
 save();
 if(curRoute().name==='edit'&&curRoute().args[0]==='fav'){
  const inp=$('#favq'); S._favq=inp?inp.value:(S._favq||''); S._favk=k; render();
  const n=$('#favq'); if(n){ n.focus(); const val=n.value; n.setSelectionRange(val.length,val.length); }
 } else render();
};
ACT.addVoice=()=>ACT.promptPick('v');
ACT.clearVoice=()=>{ S.me.voice=null; save(); render(); };
ACT.addPoll=()=>{ S.me.poll={q:'Best Saturday morning?',opts:['Pancakes with the kids','A long run, then coffee','Record store wander']}; save(); render(); };
ACT.clearPoll=()=>{ S.me.poll=null; save(); render(); };
ACT.addPollOpt=()=>{ if(!S.me.poll) return; if(S.me.poll.opts.length>=3) return; S.me.poll.opts.push(''); save(); render(); };
ACT.pollVote=v=>{ const [id,i]=v.split('|'); S.pollVotes=S.pollVotes||{}; S.pollVotes[id]=+i; save(); render(); };
let _songCtx,_songNodes=[];
function stopSong(){ _songNodes.forEach(n=>{try{n.stop?n.stop():n.disconnect();}catch(e){}}); _songNodes=[]; }
ACT.playSong=id=>{
 stopSong();
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext; if(!Ctx){ toast('Playing a short preview'); return; }
  _songCtx=_songCtx||new Ctx(); const ctx=_songCtx; if(ctx.state==='suspended') ctx.resume();
  // Original stand-in arpeggio, not a real track. Seeded by the song id.
  let h=0; for(let i=0;i<id.length;i++) h=(h*33+id.charCodeAt(i))&255;
  const base=196+(h%16)*12, notes=[0,3,7,10,12,7,3,0];
  const now=ctx.currentTime;
  notes.forEach((st,i)=>{
   const o=ctx.createOscillator(), g=ctx.createGain();
   o.type=i%2?'triangle':'sine';
   o.frequency.value=base*Math.pow(2,st/12);
   g.gain.setValueAtTime(0, now+i*0.28);
   g.gain.linearRampToValueAtTime(0.08, now+i*0.28+0.04);
   g.gain.exponentialRampToValueAtTime(0.001, now+i*0.28+0.5);
   o.connect(g); g.connect(ctx.destination); o.start(now+i*0.28); o.stop(now+i*0.28+0.55);
   _songNodes.push(o);
  });
  toast('Short preview · stand-in audio, not the real song');
 }catch(e){ toast('Could not play the preview on this phone.'); }
};
let _voiceTimer=null;
ACT.playVoice=who=>{
 if(_voiceTimer){ clearInterval(_voiceTimer); _voiceTimer=null; }
 const v=who==='me'?S.me.voice:(P(who)||{}).voice; if(!v) return;
 const el=$('#vt-'+who), wv=$('#wv-'+who); let left=v.sec; $$('.wave.playing').forEach(w=>w.classList.remove('playing')); if(wv) wv.classList.add('playing');
 const fmt=n=>'0:'+String(Math.max(0,n)).padStart(2,'0');
 const tick=()=>{ if(el) el.textContent=fmt(left); if(left<=0){ if(el) el.textContent=fmt(v.sec); if(wv) wv.classList.remove('playing'); clearInterval(_voiceTimer); _voiceTimer=null; } left--; };
 tick(); _voiceTimer=setInterval(tick,1000);
 toast('Playing a stand-in voice clip');
};


/* ===== Dec 18 2026: Events check-in + post-event connect preview ===== */
const EVENTS=[
 {id:'wsfri',tab:'up',t:'Wrist Stamp Friday Night (21+)',short:'Tonight',when:'Fri, Dec 18 · 8 PM',place:'Batch Brewing, Corktown',tag:'Wrist Stamp night · 21+',bg:'linear-gradient(135deg,#120a26,#4F0BC4)',stamp:true,d:'A hosted 21+ Wrist Stamp night with music, drink specials and a room full of singles. Check in at the door to connect with people you meet there.',going:['maya','diego','priya','kenji','dana','theo']},
 {id:'game',tab:'up',t:'Singles Game Night',short:'Saturday',when:'Sat, Dec 19 · 7 PM',place:'Board game café, Midtown',tag:'Themed night',bg:'linear-gradient(135deg,#FFC9A0,#FF9CC0)',d:'Board games, trivia rounds and easy icebreakers. Teams get shuffled every round, so you meet lots of new people.',going:['jess','leo','hannah','andre']},
 {id:'ddn',tab:'up',t:'Double Date Night',short:'Sunday',when:'Sun, Dec 20 · 6 PM',place:'Trivia bar, Royal Oak',tag:'Themed night · bring a friend',bg:'linear-gradient(135deg,#B9C7FF,#D9B5FF)',d:'Come with a friend and meet other pairs over team trivia. Great if meeting someone feels easier with a friend along.',going:['rhea','nia','kenji','diego']},
 {id:'mixer',tab:'past',t:'Wrist Stamp Holiday Mixer (21+)',short:'Last Saturday',when:'Sat, Dec 12 · 8 PM',place:'Event hall, Eastern Market',tag:'Wrist Stamp night · 21+',bg:'linear-gradient(135deg,#2b1457,#6C3CE9)',stamp:true,d:'Thanks for coming out! You can still connect with people who checked in here for a few more days.',going:['priya','andre','maya','leo','rhea','jess']},
 {id:'trivia',tab:'past',t:'Singles Trivia Night',short:'Last Thursday',when:'Thu, Dec 10 · 7 PM',place:'Brewery taproom, Ferndale',tag:'Themed night',bg:'linear-gradient(135deg,#FFD58A,#FFA27A)',d:'Teams, trivia and prizes. Connect with people who checked in here before the window closes.',going:['dana','theo','hannah','nia']}
];
/* Sample event dates follow today's date so they never look stale. */
(()=>{ const now=new Date(); const fmt=(d,t)=>d.toLocaleDateString('en-US',{weekday:'short'})+', '+d.toLocaleDateString('en-US',{month:'short',day:'numeric'})+' · '+t;
 const add=n=>{ const d=new Date(now); d.setDate(d.getDate()+n); return d; };
 const last=w=>{ let n=(now.getDay()-w+7)%7; if(n<2) n+=7; return add(-n); };
 const plan={wsfri:[add(0),'Tonight','8 PM'],game:[add(1),'Tomorrow','7 PM'],ddn:[add(2),null,'6 PM'],mixer:[last(6),'Last Saturday','8 PM'],trivia:[last(4),'Last Thursday','7 PM']};
 EVENTS.forEach(e=>{ const x=plan[e.id]; if(x){ e.short=x[1]||x[0].toLocaleDateString('en-US',{weekday:'long'}); e.when=fmt(x[0],x[2]); } }); })();
const EV=id=>EVENTS.find(e=>e.id===id);
const evS=()=>{ if(!S.events||typeof S.events!=='object') S.events={}; const e=S.events; e.interested=e.interested||{}; e.checked=e.checked||{}; e.tab=e.tab||'up'; e.city=e.city||'Detroit'; return e; };
const evGoing=e=>e.going.filter(id=>!S.blocked.includes(id)).length+(evS().checked[e.id]?1:0);
const evHeart=e=>{ const on=!!evS().interested[e.id]; return '<button class="evheart'+(on?' on':'')+'" data-a="evInterest" data-v="'+e.id+'" aria-pressed="'+on+'" aria-label="'+(on?'Remove from Interested':'Save to Interested')+'">'+svg('heart',on?'fill="currentColor"':'')+'</button>'; };
const evCard=e=>{ const s=evS(), past=e.tab==='past', me=!!s.checked[e.id];
 return '<div class="evcard" data-a="evOpen" data-v="'+e.id+'" role="button" tabindex="0" aria-label="Open '+esc(e.t)+'">'
  +'<div class="evban" style="background:'+e.bg+'">'+(e.stamp?'<img src="img/wrist-stamp.png" alt="Wrist Stamp">':'<span class="evavs">'+e.going.slice(0,3).map(a=>'<i style="background-image:url(img/'+a+'.jpg)"></i>').join('')+'</span>')+'<span class="evday">'+esc(e.short)+'</span></div>'
  +'<div class="evbd"><div class="evtag">'+esc(e.tag)+'</div><b>'+esc(e.t)+'</b>'
  +'<div class="evmeta">'+svg('clock')+'<span>'+esc(e.when)+'</span></div>'
  +'<div class="evmeta">'+svg('pin')+'<span>'+esc(e.place)+'</span></div>'
  +'<div class="evfoot"><span class="evcount">'+(past||me?'Checked in':"Who's going")+' · '+evGoing(e)+'</span>'+(me?'<span class="evme">'+svg('check','stroke-width="3"')+' You checked in</span>':'')+'</div></div>'
  +evHeart(e)+'</div>'; };
SCR.events=()=>{ const s=evS(); const list=EVENTS.filter(e=>e.tab===s.tab); const nInt=EVENTS.filter(e=>s.interested[e.id]).length;
 const shown=s.onlyInt?list.filter(e=>s.interested[e.id]):list;
 return {tab:'explore',html:topbar('Events','#/explore','<span class="sp"></span>')+'<div class="pad" style="padding-top:0">'
  +'<div class="evtop"><button class="evcity" data-a="evCity" aria-label="Change city">'+svg('pin')+'<span>'+esc(s.city)+'</span>'+svg('down')+'</button>'
  +'<button class="chip '+(s.onlyInt?'sel':'n')+' evint" data-a="evOnlyInt" aria-pressed="'+!!s.onlyInt+'">'+svg('heart',(s.onlyInt?'fill="currentColor" ':'')+'style="width:14px;height:14px"')+'Interested · '+nInt+'</button></div>'
  +'<div class="seg mt8" role="tablist"><button class="'+(s.tab==='up'?'on':'')+'" data-a="evTab" data-v="up" role="tab">Upcoming</button><button class="'+(s.tab==='past'?'on':'')+'" data-a="evTab" data-v="past" role="tab">Attended</button></div>'
  +'<p class="sub small" style="margin:10px 2px 12px">'+(s.tab==='up'?'Hosted Wrist Stamp and themed nights near you. Tap the heart to save one.':'Events from past nights. Connect with people who checked in for a few days after.')+'</p>'
  +(shown.length?shown.map(evCard).join(''):'<div class="empty sm36"><div class="em" aria-hidden="true">💜</div><h2>No saved events yet</h2><p>Tap the heart on an event to keep it here.</p><button class="btn sec sm" data-a="evOnlyInt">Show all events</button></div>')
  +'<div class="evnote">'+svg('shield')+'<span>Check-in is always your choice. Nothing is tracked automatically, and you can hide yourself or leave any time. This is separate from Out Tonight and from your safety check-in.</span></div>'
  +'<p class="center sub tiny" style="margin-top:10px">Preview with sample events and sample people.</p></div>'}; };
SCR.event=a=>{ const e=EV(a[0]); if(!e) return {redirect:'#/events'}; const s=evS(); const past=e.tab==='past'; const me=!!s.checked[e.id];
 const ids=e.going.filter(id=>!S.blocked.includes(id));
 const tile=(id,you)=>{ const p=you?null:P(id); const name=you?S.me.name:p.name, age=you?S.me.age:p.age; const img=you?photoUrl(S.me.photos[0]||'marcus'):p.photo;
  return '<div class="evp'+(you?' you':'')+'"'+(you?'':' data-a="go" data-v="#/profile/'+id+'" role="button" tabindex="0"')+'><div class="evph" style="background-image:url('+img+')">'+(you?'<span class="evyou">You</span>':((past||me)?'<span class="evck">Checked in</span>':''))+'</div><div class="evpn"><b>'+esc(name)+', '+age+'</b>'+(you?'':vb())+'</div></div>'; };
 const ci=past||me;
 return {tab:'explore',html:topbar('Event','#/events','<span class="sp"></span>'+evHeart(e).replace('class="evheart','class="evheart top'))+'<div class="evhero" style="background:'+e.bg+'">'+(e.stamp?'<img src="img/wrist-stamp.png" alt="Wrist Stamp">':'<span class="evavs big">'+e.going.slice(0,3).map(x=>'<i style="background-image:url(img/'+x+'.jpg)"></i>').join('')+'</span>')+'</div>'
  +'<div class="pad evdetail"><div class="evtag">'+esc(e.tag)+(past?' · Attended':'')+'</div><h1 style="font-size:24px">'+esc(e.t)+'</h1>'
  +'<div class="evmeta mt8">'+svg('clock')+'<span>'+esc(e.when)+'</span></div><div class="evmeta">'+svg('pin')+'<span>'+esc(e.place)+', '+esc(s.city)+'</span></div>'
  +'<p class="mt8" style="line-height:1.45">'+esc(e.d)+'</p>'
  +'<div class="row" style="align-items:baseline;justify-content:space-between;margin:18px 0 10px"><h2 style="font-size:18px">'+(ci?"Checked in / Who's going":"Who's going / Checked in")+'</h2><span class="sub small">'+(ids.length+(me?1:0))+' '+(ci?'checked in':'going')+'</span></div>'
  +'<div class="evgrid">'+(me?tile(null,true):'')+ids.map(id=>tile(id)).join('')+'</div>'+(me||ids.length?'':'<div class="empty sm36"><p>No one is here yet. Check back soon.</p></div>')
  +'<p class="sub tiny" style="margin-top:10px">'+(past?'Connect window: a few days after the event. Tap someone to see their profile.':'Only people who tap Check in now at the venue appear as checked in. Tap someone to see their profile.')+'</p>'
  +'</div>'
  +'<div class="evbar"><div class="evbarin"><div class="evbt"><b>'+(me?(past?'You checked in at this event':"You're checked in ✓"):(past?'Were you there?':'Check in at the venue'))+'</b><span>'+(me?'Only people who checked in can see you here. Tap Checked in ✓ to undo.':(past?'Check in here in this preview to test the Attended view.':'Tap only when you are there. Never automatic.'))+'</span></div>'
  +(me?'<button class="btn evdone" data-a="evCheckOut" data-v="'+e.id+'">Checked in ✓</button>':'<button class="btn" data-a="evCheckIn" data-v="'+e.id+'">Check in now</button>')+'</div></div>'}; };
ACT.evOpen=id=>{ const e=EV(id); if(e) go('#/event/'+id); };
ACT.evTab=v=>{ evS().tab=v; save(); render(); };
ACT.evInterest=(v,el,e)=>{ if(e) e.stopPropagation(); const s=evS(); if(s.interested[v]) delete s.interested[v]; else s.interested[v]=true; save(); render(); toast(s.interested[v]?'Saved to Interested':'Removed from Interested'); };
ACT.evOnlyInt=()=>{ const s=evS(); s.onlyInt=!s.onlyInt; save(); render(); };
ACT.evCity=()=>{ openSheet('<h2>Choose a city</h2><p class="sub" style="margin:4px 0 12px">See hosted events in another city.</p><div class="list">'+['Detroit','Ann Arbor','Grand Rapids'].map(c=>'<button class="li" data-a="evSetCity" data-v="'+c+'" style="width:100%;text-align:left"><span class="t">'+c+'</span>'+(evS().city===c?'<span style="color:var(--acc-t);display:inline-flex">'+svg('check','style="width:18px;height:18px" stroke-width="3"')+'</span>':'')+'</button>').join('')+'</div><button class="btn quiet mt8" data-a="sheetclose">Close</button>'); };
ACT.evSetCity=c=>{ evS().city=c; save(); closeSheet(()=>render()); };
ACT.evCheckIn=id=>{ const s=evS(); s.checked[id]=true; save(); render(); vibe([30,40,60]); toast('Checked in ✓ You now show under Checked in.'); };
ACT.evCheckOut=id=>{ const s=evS(); delete s.checked[id]; save(); render(); toast("Check-in removed. You're hidden from Checked in."); };

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');
 if(!e.target.closest('.pop')&&!(el&&el.dataset.a==='chatMenu')) closePop();
 if(!el) return;
 const fn=ACT[el.dataset.a]; if(!fn) return;
 e.preventDefault();
 const inPop=!!el.closest('.pop'); if(inPop) closePop();
 fn(el.dataset.v,el,e);
});
document.addEventListener('submit',e=>{
 const f=e.target.closest('[data-form]'); if(!f) return; e.preventDefault();
 if(f.dataset.form==='send') sendMsg(f.dataset.v);
 if(f.dataset.form==='ai') sendAi();
});
function sendAi(fromQuick){
 const inp=$('#msgin'); const t=(inp.value||'').trim(); if(!t) return; S.aiMsgs.push({f:'me',t}); inp.value=''; save();
 const m=$('#msgs'); m.insertAdjacentHTML('beforeend',`<div class="bub me">${esc(t)}</div><div class="typing" id="aityp"><i></i><i></i><i></i></div>`); m.scrollTop=m.scrollHeight;
 const r=aiReply(t);
 setTimeout(()=>{ S.aiMsgs.push({f:'ai',t:r}); save(); const ty=$('#aityp'); if(ty) ty.remove(); const mm=$('#msgs'); if(mm&&curRoute().name==='ai'){ mm.insertAdjacentHTML('beforeend',`<div class="ai-b">${esc(r)}</div>`); mm.scrollTop=mm.scrollHeight; } },1000);
}
document.addEventListener('input',e=>{
 const el=e.target.closest('[data-in]'); if(!el) return; const k=el.dataset.in, v=el.value;
 if(k==='phone'){ S.phone=v; save(); }
 else if(k==='awayNote'){ BRK.note=v; $$('#layer .sheet .chip.pick[data-a="breakNotePick"]').forEach(b=>b.classList.toggle('sel',b.dataset.v===v.trim())); }
 else if(k==='phoneSign'){ const f=fmtPhone(v); el.value=f; SI.num=f; }
 else if(k==='age'){ const mn=$('#ageMin'),mx=$('#ageMax'); let a=+mn.value,b=+mx.value; if(a>b){ if(el===mn){ a=b; mn.value=a; } else { b=a; mx.value=b; } } S.filt.age.min=a;S.filt.age.max=b; $('#ageTxt').textContent=`${a} to ${b>=60?'60+':b}`; syncRanges(); save(); updateCount(); }
 else if(k==='hrange'){ const mn=$('#hMin'),mx=$('#hMax'); let a=+mn.value,b=+mx.value; if(a>b){ if(el===mn){ a=b; mn.value=a; } else { b=a; mx.value=b; } } const c=S.filt.f.height||(S.filt.f.height={mode:'any',vals:[]}); c.min=a; c.max=b; if(c.mode==='any'&&fActive('height',{mode:'pref',min:a,max:b})) { c.mode='pref'; S._hModeFlip=true; } $('#hTxt').textContent=hRange(a,b); syncRanges(); save(); updateCount(); }
 else if(k==='meHeight'){ const n=+v; S.me.f.height=hLabel(n); const t=$('#meHTxt'); if(t) t.textContent=hLabel(n); const fl=$('#mehfl'); if(fl) fl.style.width=((n-H_MIN)/(H_MAX-H_MIN)*100)+'%'; save(); }
 else if(k==='capTxt'){ S._capTxt=v; $$('#layer .sheet .chip').forEach(b=>b.classList.toggle('sel',b.dataset.v===v)); }
 else if(k==='ownPrompt'){ S._ownP=v; }
 else if(k==='fwName'){ S._fwName=v; updFw(); }
 else if(k==='fwPhone'){ S._fwPhone=v; updFw(); }
 else if(k==='stRelTxt'){ S._stRel=v; updFw(); }
 else if(k==='dist'){ S.filt.dist.max=+v; $('#distTxt').textContent=+v>=100?'Anywhere':v+' mi'; syncRanges(); save(); updateCount(); }
 else if(k==='polOther'||k==='otherCustom'){ const fk=k==='polOther'?'politics':el.dataset.v, t=v.trim(); S.me.customOther=S.me.customOther||{}; if(t) S.me.customOther[fk]=t; else delete S.me.customOther[fk]; if(fk==='politics'){ if(t) S.me.politicsOther=t; else delete S.me.politicsOther; } save(); }
 else if(k==='ftext'){ if(v.trim()) S.me.f[el.dataset.v]=v; else delete S.me.f[el.dataset.v]; save(); const [d,t]=secProgress(curRoute().args[0]); const pr=$('#prog'); if(pr) pr.textContent=d+' of '+t+' done'; }
 else if(k==='tq'){ S._tq=v; const res36=$('#tqres'), tmp36=document.createElement('div'); tmp36.innerHTML=interestsBody(); if(res36) res36.innerHTML=$('#tqres',tmp36).innerHTML; else render(); }
 else if(k==='bio'){ S.me.bio=v; save(); }
 else if(k==='plan'){ S.me.plan=v; save(); const c=$('#plancnt'); if(c) c.textContent=v.length; }
 else if(k==='date'){ S.me.date=v; save(); }
 else if(k==='dateIdea'){ meFavs(); const i=+el.dataset.v; S.me.dateIdeas=S.me.dateIdeas||[]; S.me.dateIdeas[i]=v; S.me.date=S.me.dateIdeas.filter(x=>x&&x.trim())[0]||''; save(); }
 else if(k==='pollq'){ if(S.me.poll){ S.me.poll.q=v; save(); } }
 else if(k==='pollopt'){ if(S.me.poll){ S.me.poll.opts[+el.dataset.v]=v; save(); } }
 else if(k==='favq'){ S._favq=v; S._favk=el.dataset.v; const hits=$('#favhits'); if(hits) hits.innerHTML=favResultsHTML(el.dataset.v,v); if((v||'').trim()) liftFavSearch(); }
 else if(k==='prompt'){ S.me.prompts[+el.dataset.v][1]=v; save(); }
 else if(k==='flag'){ const [t,i]=el.dataset.v.split('|'); S.me[t]=S.me[t]||[]; const arr=S.me[t]; arr[+i]=v; S.me[t]=arr.map(x=>x||'').filter((x,j,a)=>x.trim()||j<a.length); while(S.me[t].length&&!S.me[t][S.me[t].length-1].trim()) S.me[t].pop(); save(); }
 else if(k==='stmt'){ S._stmt=v; const b=$('#stsend'); if(b) b.disabled=!v.trim(); const c=$('#stcnt'); if(c) c.textContent=v.length; updFw(); }
 else if(k==='sonote'){ S._soNote=v; const b=$('#sosend'); if(b) b.disabled=!v.trim(); const c=$('#socnt'); if(c) c.textContent=v.length; }
 else if(k==='repText'){ rep.text=v; const b=$('#repsend'); if(b) b.disabled=!(rep.reason&&v.trim().length>2); }
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&sheetOpen) closeSheet(); });
function updFw(){ const b=$('#fwnext'); if(!b) return; b.disabled=!((S._fwName||'').trim()&&(S._stRel||'').trim()&&(S._stmt||'').trim()&&(S._fwPhone||'').replace(/\D/g,'').length>=10); }
/* height range: when the slider turns the filter on, refresh the Any / Dealbreaker boxes once you let go */
document.addEventListener('change',e=>{ const el=e.target.closest('[data-in]'); if(!el) return; if(el.dataset.in==='hrange'&&S._hModeFlip){ S._hModeFlip=false; render(); } if(el.dataset.in==='meHeight') render(); });

/* ---------- start ---------- */
load();
{ const today=new Date().toDateString(); if(S.likesDay!==today){ S.likesDay=today; S.likesToday=0; } }
applyAccent();
stack=[location.hash||''];
render();
window.__bangle={liveSync:bbSync,liveSignedIn:bbSignedIn,liveProfileDoc,get state(){return S;},INFO,WEEKLY_SO,save,render,go,dbg(){return PEOPLE.map(p=>{const e=evalP(p);return [p.id,e.score,e.pref,e.deal,e.hidden?'H':'']})}};

/* keep Shared Spark at the top of the thread when messages refresh */
const _refreshMsgs27=refreshMsgs;
refreshMsgs=function(id){ _refreshMsgs27(id); const m=$('#msgs'); if(m&&curRoute().name==='chat'&&curRoute().args[0]===id&&!$('.spark,.sparkmini',m)){ m.insertAdjacentHTML('afterbegin',sparkHTML(id)); } };
/* ===================== v=27 (Ian, Dec 22 2026): Interactive Profile Bundle & Dec 22 upgrades ===================== */
Object.assign(IC,{
 note:"<path d='M6 3h9l4 4v14H6z'/><path d='M15 3v4h4'/><path d='M9 12h7M9 16h5'/>",
 spark:"<path d='M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'/><path d='M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z'/>",
 game:"<path d='M7.2 6.5h9.6c2.6 0 4.4 2.2 4.9 5.6l.4 3.1c.3 2.2-1 3.8-2.7 3.8-1.1 0-1.9-.6-2.6-1.6l-.8-1.1H8l-.8 1.1c-.7 1-1.5 1.6-2.6 1.6-1.7 0-3-1.6-2.7-3.8l.4-3.1c.5-3.4 2.3-5.6 4.9-5.6z'/><path d='M7.8 10.4v3.6M6 12.2h3.6'/><circle cx='15.6' cy='11.3' r='.95' fill='currentColor' stroke='none'/><circle cx='17.6' cy='13.3' r='.95' fill='currentColor' stroke='none'/>",
 trivia:"<circle cx='12' cy='12' r='9'/><path d='M9.4 9.3a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1 .8-1 1.6'/><circle cx='12' cy='16.6' r='.6' fill='currentColor'/>",
 draw:"<path d='M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z'/><path d='M14.5 6.5l3 3'/>",
 seat:"<path d='M7 11V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5'/><path d='M5 11h14v4H5z'/><path d='M7 15v5M17 15v5'/>",
 word:"<rect x='3' y='7' width='8' height='10' rx='1.5'/><rect x='13' y='7' width='8' height='10' rx='1.5'/><path d='M6 14l1.2-4 1.2 4M6.4 12.8h1.6'/><path d='M15.6 10h2.8l-2.8 4h2.8'/>",
 dots:"<circle cx='5' cy='5' r='1.3' fill='currentColor'/><circle cx='12' cy='5' r='1.3' fill='currentColor'/><circle cx='19' cy='5' r='1.3' fill='currentColor'/><circle cx='5' cy='12' r='1.3' fill='currentColor'/><circle cx='12' cy='12' r='1.3' fill='currentColor'/><circle cx='19' cy='12' r='1.3' fill='currentColor'/><circle cx='5' cy='19' r='1.3' fill='currentColor'/><circle cx='12' cy='19' r='1.3' fill='currentColor'/><circle cx='19' cy='19' r='1.3' fill='currentColor'/><path d='M5 5h7M12 5v7' stroke-width='2.4'/>",
 fleet:"<circle cx='12' cy='12' r='7'/><circle cx='12' cy='12' r='2.5'/><path d='M12 2v4M12 18v4M2 12h4M18 12h4'/>",
 ttt:"<path d='M9 3v18M15 3v18M3 9h18M3 15h18'/><path d='M4.5 4.5l3 3M7.5 4.5l-3 3'/><circle cx='12' cy='12' r='1.6'/>",
 chess:"<path d='M8 20h8'/><path d='M9 20c0-3 1-4 1-6H8l1-3.5a3 3 0 1 1 6 0L16 14h-2c0 2 1 3 1 6'/><path d='M12 4.5v2M11 5.5h2'/>",
});
const v27S=()=>{ ['ans','myBundle','matchNotes','datePlans','sparkClosed'].forEach(k=>{ if(!S[k]||typeof S[k]!=='object'||Array.isArray(S[k])) S[k]={}; }); };
/* sample interactive cards per person (test build) */
const IC27={
 maya:{recent:true,poll:{q:'Best taco night?',opts:['Street tacos on Vernor','Taco truck by the river','Homemade, messy kitchen']},wyr:['A sunrise hike','A midnight diner run'],ttl:['I have run a half marathon','I collect vintage concert tees','I hate dogs'],lie:2,hot:'Breakfast food is good at any hour.',vibe:{q:'How spicy can you handle food?',lo:'Mild',hi:'Fire',pick:9},guess:{q:'My #1 way to spend a Sunday',items:['Record store digging','Farmers market','Long dog walk'],top:0},dates:['Tacos somewhere loud, then ice cream somewhere quiet.','A record store wander, then coffee.']},
 jess:{recent:false,poll:{q:'Pick our first hangout',opts:['Bowling','Trivia night','Food hall crawl']},wyr:['Cook together','Try a new restaurant'],ttl:['I make my own pasta','I have a cat named Biscuit','I have never left Michigan'],lie:2,hot:'Board games beat a loud bar any night.',vibe:{q:'How competitive are you at game night?',lo:'Just for fun',hi:'Here to win',pick:6},guess:{q:'My #1 comfort food',items:['Mac and cheese','Ramen','Grilled cheese'],top:1},dates:['Game night at a cozy cafe.','Mini golf, loser buys dessert.']},
 priya:{recent:true,poll:{q:'Best way to spend a day off?',opts:['Farmers market','Sleep in, then brunch','A long bike ride']},wyr:['Picnic in the park','Brunch on a patio'],ttl:['I bake my own bread every week','I speak three languages','I have never burned toast'],lie:2,hot:'Sourdough is worth the wait.',vibe:{q:'How much of a morning person are you?',lo:'Night owl',hi:'Up with the sun',pick:8},guess:{q:'My #1 weekend treat',items:['Fresh croissants','Bagels','Cinnamon rolls'],top:2},dates:['Bakery crawl on a Saturday morning.']},
 dana:{recent:true,poll:{q:'Best first date vibe?',opts:['Coffee and a walk','Live music','Cooking class']},wyr:['Front row at a concert','Quiet jazz bar'],ttl:['I teach second grade','I can juggle','I have run three marathons'],lie:2,hot:'Kids make you funnier.',vibe:{q:'How spontaneous are you?',lo:'Planner',hi:'Last-minute',pick:4},guess:{q:'My #1 happy place',items:['A bookstore','My garden','A lake up north'],top:1},dates:['Walk through the Eastern Market, then lunch.']},
 hannah:{recent:false,poll:{q:'Pick a snack',opts:['Popcorn','Trail mix','Cookies']},wyr:['Sunrise','Sunset'],ttl:['I run before work','I have a dog','I dislike coffee'],lie:2,hot:'Morning people are just smug night people.',vibe:{q:'How adventurous are you with travel?',lo:'Stay close',hi:'Anywhere',pick:7},guess:{q:'My #1 post-run treat',items:['Smoothie','Bagel','Fruit bowl'],top:0},dates:['A morning walk, good coffee, no phones.']},
 rhea:{recent:true,poll:{q:'Best Sunday?',opts:['Pancakes','Farmers market','Lazy movie day']},wyr:['Big family dinner','Quiet night in'],ttl:['I have two kids','I make great pancakes','I have never watched a cartoon'],lie:2,hot:'Pancakes are a love language.',vibe:{q:'How cozy is your perfect weekend?',lo:'Out and about',hi:'Blanket fort',pick:8},guess:{q:'My #1 pancake topping',items:['Blueberries','Chocolate chips','Maple syrup'],top:0},dates:['Brunch, then a walk in the park.']},
 nia:{recent:false,poll:{q:'Pick a Saturday',opts:['Ribs on the grill','Fishing','Nap']},wyr:['Lake day','Campfire night'],ttl:['I build furniture','I fish every summer','I have never been camping'],lie:2,hot:'Slow Saturdays beat busy ones.',vibe:{q:'How outdoorsy are you?',lo:'Indoors',hi:'Always outside',pick:7},guess:{q:'My #1 weekend plan',items:['Fishing','Building something','Cookout'],top:0},dates:['Ribs and a slow Saturday.']},
 diego:{recent:true,poll:{q:'Best after-shift meal?',opts:['Tacos','Pizza','Breakfast for dinner']},wyr:['Taco Tuesday','Pizza Friday'],ttl:['I am a firefighter','I make my own salsa','I am scared of spicy food'],lie:2,hot:'Tacos are a perfectly good first date.',vibe:{q:'How spicy can you handle food?',lo:'Mild',hi:'Fire',pick:8},guess:{q:'My #1 day off',items:['Fishing','Basketball with friends','Cooking for family'],top:2},dates:['Tacos on a patio. Somewhere public and bright.']},
 kenji:{recent:false,poll:{q:'Pick a noodle',opts:['Ramen','Udon','Soba']},wyr:['Ramen in winter','Sushi in summer'],ttl:['I make ramen broth from scratch','I play piano','I dislike noodles'],lie:2,hot:'Good broth takes all day, and that is fine.',vibe:{q:'How spontaneous are you?',lo:'Planner',hi:'Last-minute',pick:5},guess:{q:'My #1 ramen topping',items:['Soft egg','Extra pork','Corn and butter'],top:0},dates:['Ramen in Midtown, then a walk.']}
};
const ic27=p=>(p&&IC27[p.id])||null;
/* 1-10 Vibe Slider (Ian, Dec 22 2026). Draft slider positions live only in memory until locked in. */
const vibeDraft={};
const vibePos=(id,a)=>vibeDraft[id]||(a.vibe!=null?a.vibe:5);
function vibeClose(v,pick){ const d=Math.abs(v-pick); return d===0?'Same vibe!':d<=2?'Close match':'Pretty different'; }

/* ---------- answer drafts (collected, not sent until you tap Like) ---------- */
const ansOf=id=>{ v27S(); return S.ans[id]||(S.ans[id]={}); };
function ansCount(id){ const a=(S.ans||{})[id]||{}; let n=0; ['poll','wyr','ttl','hot','guess','date','vibe'].forEach(k=>{ if(a[k]!=null) n++; }); n+=(a.photos||[]).length+(a.prompts||[]).length; return n; }
const keepScroll=fn=>{ const v=$('#view'); const y=v?v.scrollTop:0; fn(); if(v) v.scrollTop=y; };
const canAnswer=p=>!!p&&!S.matches.includes(p.id);

/* ---------- Recent photo pill (optional; location details stripped) ---------- */
const recentPill=(p,cls='')=>{ const c=ic27(p); return c&&c.recent?'<span class="recpill '+cls+'" title="Taken recently. Location details removed.">'+svg('camera')+'Recent</span>':''; };

/* ---------- interactive cards ---------- */
const lockNote=(id,kind)=>{ const a=ansOf(id); return a[kind]==null?'':'<div class="iclock">'+svg('lock')+'Locked in. Reveals when you match.</div>'; };
function icPoll(p){
 const c=ic27(p); const poll=(c&&c.poll)||p.poll; if(!poll||!poll.opts) return '';
 const a=ansOf(p.id); const ok=canAnswer(p); const opts=poll.opts.filter(Boolean);
 return '<section class="psec pollc icard" data-ic="poll"><div class="pollk">Poll</div><div class="pollq2">'+esc(poll.q)+'</div>'+opts.map((o,i)=>{
  const on=a.poll===i;
  return ok?'<button class="pbub'+(on?' on':'')+'" data-a="icPick" data-v="'+p.id+'|poll|'+i+'" aria-pressed="'+on+'"><span class="pbt">'+esc(o)+'</span>'+(on?'<span class="pbp">'+svg('check','stroke-width="3"')+'</span>':'')+'</button>':'<div class="pbub res"><span class="pbt">'+esc(o)+'</span></div>';
 }).join('')+(ok?'<div class="tiny sub mt4">Tap an answer. It goes out with your Like.</div>':'')+'</section>';
}
function icWyr(p){
 const c=ic27(p); if(!c||!c.wyr) return ''; const a=ansOf(p.id), ok=canAnswer(p);
 return '<section class="psec icard wyr" data-ic="wyr"><div class="ick">Would You Rather</div><div class="wyrrow">'+c.wyr.map((o,i)=>'<button class="wyro'+(a.wyr===i?' on':'')+'" '+(ok?'data-a="icPick" data-v="'+p.id+'|wyr|'+i+'"':'')+' aria-pressed="'+(a.wyr===i)+'"><span class="wyrl">'+(i?'B':'A')+'</span><span>'+esc(o)+'</span></button>'+(i===0?'<span class="wyror">or</span>':'')).join('')+'</div></section>';
}
function icTtl(p){
 const c=ic27(p); if(!c||!c.ttl) return ''; const a=ansOf(p.id), ok=canAnswer(p); const matched=!ok;
 return '<section class="psec icard ttl" data-ic="ttl"><div class="ick">Two Truths and a Lie</div><div class="icsub">'+(matched?'Here is the lie.':'Tap the one you think is the lie.')+'</div>'+c.ttl.map((o,i)=>{
  let cls='', tag='';
  if(matched){ if(i===c.lie){ cls=' reveal'; tag='<span class="ictag">The lie</span>'; } if(a.ttl===i) tag+='<span class="ictag me">Your pick</span>'; }
  else if(a.ttl===i) cls=' on';
  return '<button class="ttlo'+cls+'" '+(ok?'data-a="icPick" data-v="'+p.id+'|ttl|'+i+'"':'')+' aria-pressed="'+(a.ttl===i)+'"><span class="sp">'+esc(o)+'</span>'+tag+'</button>';
 }).join('')+(matched?'':lockNote(p.id,'ttl'))+'</section>';
}
function icHot(p){
 const c=ic27(p); if(!c||!c.hot) return ''; const a=ansOf(p.id), ok=canAnswer(p);
 return '<section class="psec icard hot" data-ic="hot"><div class="ick">Hot Take</div><div class="hotq">“'+esc(c.hot)+'”</div><div class="hotrow">'+[['agree','Agree'],['disagree','Disagree'],['debate','Debate me']].map(([k,l])=>'<button class="hoto'+(a.hot===k?' on':'')+'" '+(ok?'data-a="icPick" data-v="'+p.id+'|hot|'+k+'"':'')+' aria-pressed="'+(a.hot===k)+'">'+l+'</button>').join('')+'</div></section>';
}
function icVibe(p){
 const c=ic27(p); if(!c||!c.vibe) return ''; const v=c.vibe; const a=ansOf(p.id), ok=canAnswer(p); const locked=a.vibe!=null; const pos=vibePos(p.id,a);
 const pct=(pos-1)/9*100;
 return '<section class="psec icard vibe" data-ic="vibe"><div class="vibeh"><div class="ick">1-10 Vibe Slider</div><span class="viben'+(locked?' on':'')+'" id="viben-'+p.id+'">'+pos+'<small>/10</small></span></div>'
 +'<div class="vibeq">“'+esc(v.q)+'”</div>'
 +'<div class="vibewrap"><input type="range" class="vibeslider" min="1" max="10" step="1" value="'+pos+'" data-vibe="'+p.id+'" style="--p:'+pct+'%" aria-label="'+esc(v.q)+' slide from 1 to 10"'+(ok?'':' disabled')+'></div>'
 +'<div class="vibelabels"><span>1 = '+esc(v.lo)+'</span><span>10 = '+esc(v.hi)+'</span></div>'
 +(ok?'<div class="vibeact">'+(locked?'<button class="vibebtn locked" data-a="vibeLock" data-v="'+p.id+'" aria-pressed="true">'+svg('check','stroke-width="3"')+'<span id="vibelockt-'+p.id+'">Locked in '+a.vibe+'/10 · tap to remove</span></button>':'<button class="vibebtn" data-a="vibeLock" data-v="'+p.id+'" aria-pressed="false" id="vibelockb-'+p.id+'">Lock in '+pos+'/10</button>')+'</div>':'')
 +(locked&&ok?'<div class="vibematch">'+svg('spark')+esc(vibeClose(a.vibe,v.pick))+' · '+esc(p.name)+' picked '+v.pick+'/10</div>':'')
 +(ok&&!locked?'<div class="tiny sub mt4">Slide to your number, then tap Lock in. It goes out with your Like.</div>':'')+'</section>';
}
function icGuess(p){
 const c=ic27(p); if(!c||!c.guess) return ''; const a=ansOf(p.id), ok=canAnswer(p); const matched=!ok;
 return '<section class="psec icard guess" data-ic="guess"><div class="ick">Guess my #1</div><div class="icsub">'+esc(c.guess.q)+'</div>'+c.guess.items.map((o,i)=>{
  let cls='', tag='';
  if(matched){ if(i===c.guess.top){ cls=' reveal'; tag='<span class="ictag">Their #1</span>'; } if(a.guess===i) tag+='<span class="ictag me">Your pick</span>'; }
  else if(a.guess===i) cls=' on';
  return '<button class="ttlo'+cls+'" '+(ok?'data-a="icPick" data-v="'+p.id+'|guess|'+i+'"':'')+' aria-pressed="'+(a.guess===i)+'"><span class="sp">'+esc(o)+'</span>'+tag+'</button>';
 }).join('')+(matched?'':lockNote(p.id,'guess'))+'</section>';
}
function icDates(p){
 const c=ic27(p); const ideas=((c&&c.dates)||p.dateIdeas||(p.date?[p.date]:[])).map(x=>(x||'').trim()).filter(Boolean);
 if(!ideas.length) return ''; const a=ansOf(p.id), ok=canAnswer(p);
 return '<section class="psec dcard icard" data-ic="date">'+sech('📍','First date idea')+'<ul class="dlist pick">'+ideas.map((x,i)=>'<li><button class="dopt'+(a.date===i?' on':'')+'" '+(ok?'data-a="icPick" data-v="'+p.id+'|date|'+i+'"':'')+' aria-pressed="'+(a.date===i)+'"><span class="sp">'+esc(x)+'</span>'+(a.date===i?'<span class="dpick">'+svg('check','stroke-width="3"')+'Your pick</span>':ok?'<span class="dpick ghost">Pick</span>':'')+'</button></li>').join('')+'</ul></section>';
}
ACT.icPick=v=>{ const [id,k,val]=v.split('|'); const p=P(id); if(!canAnswer(p)) return; const a=ansOf(id); const nv=k==='hot'?val:+val; if(a[k]===nv) delete a[k]; else a[k]=nv; save(); vibe(8); keepScroll(()=>render()); };
ACT.vibeLock=id=>{ const p=P(id); if(!canAnswer(p)) return; const a=ansOf(id); if(a.vibe!=null){ vibeDraft[id]=a.vibe; delete a.vibe; } else { a.vibe=vibePos(id,a); } save(); vibe(8); keepScroll(()=>render()); };
const vibePaint=(el)=>{
 const id=el.dataset.vibe, pos=+el.value; vibeDraft[id]=pos; el.style.setProperty('--p',((pos-1)/9*100)+'%');
 const n=document.getElementById('viben-'+id); if(n) n.innerHTML=pos+'<small>/10</small>';
 const b=document.getElementById('vibelockb-'+id); if(b) b.textContent='Lock in '+pos+'/10';
 const a=(S.ans||{})[id];
 if(a&&a.vibe!=null){ a.vibe=pos; save(); const t=document.getElementById('vibelockt-'+id); if(t) t.textContent='Locked in '+pos+'/10 · tap to remove'; }
};
document.addEventListener('input',e=>{ const el=e.target; if(el&&el.matches&&el.matches('input.vibeslider')) vibePaint(el); });
document.addEventListener('change',e=>{ const el=e.target; if(el&&el.matches&&el.matches('input.vibeslider')){ vibePaint(el); const a=(S.ans||{})[el.dataset.vibe]; if(a&&a.vibe!=null) keepScroll(()=>render()); } });
ACT.photoPick=v=>{ const [id,i]=v.split('|'); const p=P(id); if(!canAnswer(p)) return; const a=ansOf(id); a.photos=a.photos||[]; const n=+i; a.photos=a.photos.includes(n)?a.photos.filter(x=>x!==n):a.photos.concat(n); save(); vibe(8); keepScroll(()=>render()); };
ACT.promptLike=v=>{ const [id,i]=v.split('|'); const p=P(id); if(!canAnswer(p)) return; const a=ansOf(id); a.prompts=a.prompts||[]; const n=+i; a.prompts=a.prompts.includes(n)?a.prompts.filter(x=>x!==n):a.prompts.concat(n); save(); vibe(8); keepScroll(()=>render()); };

/* ---------- full profile of a person: same locked top + movable sections, now with the new interactive cards ---------- */
const _photoSlot27=photoSlot;
photoSlot=function(p,isMe,i,matched){
 if(isMe||(i>2&&!(p.livePhotos&&p.livePhotos.length))) return _photoSlot27(p,isMe,i,matched);
 const cap=(p.captions||[])[i-1]||''; const on=((((S.ans||{})[p.id])||{}).photos||[]).includes(i);
 return '<figure class="pphoto"><div class="pimg" style="'+bgPhoto(p,i)+'"></div>'+recentPill(p,'onphoto')+(cap?'<figcaption>'+esc(cap)+'</figcaption>':'')+(matched?'':'<button class="plike'+(on?' on':'')+'" data-a="photoPick" data-v="'+p.id+'|'+i+'" aria-pressed="'+on+'" aria-label="Like this photo of '+esc(p.name)+'">'+svg('heart','fill="currentColor"')+'</button>')+'</figure>';
};
const _profileBody27=profileBody;
profileBody=function(p,isMe){
 if(isMe) return _profileBody27(p,isMe);
 v27S();
 const f=p.f, matched=S.matches.includes(p.id);
 const K=k=>secKey(p,false,k);
 const prompts=p.prompts||[], tags=p.interests||[];
 const green=(p.green||[]).filter(Boolean), red=(p.red||[]).filter(Boolean);
 const fr=(p.friends||[]).map(x=>({n:x.n,v:x.v,t:x.t,rel:x.rel,web:x.web}));
 const L={};
 L.band='<section class="psec card bandc"><div class="label g">'+esc((p.nick||p.name).toUpperCase())+"'S BAND"+'</div>'+bandFig(p.verified?p.tier:'free', p.no)+'</section>';
 L.about=p.bio?'<section class="psec aboutc"><div class="sech plain"><h2>About '+esc(p.name)+'</h2></div><p class="aboutt">'+esc(p.bio)+'</p></section>':'';
 const rows=BASIC_ROWS.map(([k,ic,lab])=>{ let v=rowVal(f,k); if(v&&otherOn(f,k)) v=otherShown(f,k,v,false); return v?'<div class="irow"><span class="ii">'+svg(ic)+'</span><span class="il">'+lab+'</span><span class="iv">'+esc(v)+'</span></div>':''; }).filter(Boolean);
 L.basics=rows.length?'<section class="psec basicsc">'+sech(svg('person'),'Basics','plain')+'<div class="ilist">'+take(rows,K('basics'),4).join('')+'</div>'+moreBtn(K('basics'),rows.length,4)+'</section>':'';
 const tiles=BG_TILES.map(([k,ic,lab])=>{ let v=rowVal(f,k); if(k==='politics'){ if(v==='Prefer not to say') v=''; else if(v==='Other'){ const c=otherCustom(f,'politics',false); if(c) v=c; } } else if(v&&otherOn(f,k)){ v=Array.isArray(f[k])?f[k].map(x=>otherShown(f,k,x,false)).join(', '):otherShown(f,k,v,false); } return v?'<div class="btile"><span class="ii">'+svg(ic)+'</span><span class="il">'+lab+'</span><b>'+esc(v)+'</b></div>':''; }).filter(Boolean);
 L.background=tiles.length?'<section class="psec bgc">'+sech(svg('globe'),'Background','plain')+'<div class="bgrid">'+take(tiles,K('bg'),4).join('')+'</div>'+moreBtn(K('bg'),tiles.length,4)+'</section>':'';
 const life=pillsFor(f,KEYGROUPS['Lifestyle'],false), fam=pillsFor(f,KEYGROUPS['Family and future'],false);
 const pill=x=>'<span class="ipill"><i>'+x.ic+'</i>'+esc(x.t)+'</span>';
 L.lifestyle=life.length?'<section class="psec card lifec">'+sech('🌿','Lifestyle')+'<div class="chips">'+take(life,K('life'),4).map(pill).join('')+'</div>'+moreBtn(K('life'),life.length,4)+'</section>':'';
 L.family=fam.length?'<section class="psec card famc">'+sech('🏡','Family and future')+'<div class="chips">'+take(fam,K('fam'),4).map(pill).join('')+'</div>'+moreBtn(K('fam'),fam.length,4)+'</section>':'';
 L.interests=tags.length?'<section class="psec intc">'+sech('✨','Interests','plain')+'<div class="chips">'+take(tags,K('int'),6).map(t=>'<span class="tpill"><i>'+(TAG_EMO[t]||'✨')+'</i>'+esc(t)+'</span>').join('')+'</div>'+moreBtn(K('int'),tags.length,6)+'</section>':'';
 const a=ansOf(p.id);
 const M={};
 M.prompts=prompts.filter(x=>x[1]).map((x,i)=>{ const on=(a.prompts||[]).includes(i); return '<section class="psec qcard pq"><span class="qm">'+svg('quote')+'</span><div class="qq">'+esc(x[0])+'</div><div class="qa">'+esc(x[1])+'</div>'+(matched?'':'<button class="plike qlike'+(on?' on':'')+'" data-a="promptLike" data-v="'+p.id+'|'+i+'" aria-pressed="'+on+'" aria-label="Like this prompt answer">'+svg('heart','fill="currentColor"')+'</button>')+'</section>'; }).join('');
 M.voice=voiceBlock(p,false);
 M.poll=icPoll(p);
 M.dates=icDates(p);
 M.flags=(green.length||red.length)?'<section class="psec card flagc">'+(green.length?'<div class="flh g">Green flags</div><div class="chips">'+green.map(g=>'<span class="fchip g">'+svg('check','stroke-width="3"')+esc(g)+'</span>').join('')+'</div>':'')+(red.length?'<div class="flh r">Red flags</div><div class="chips">'+red.map(g=>'<span class="fchip r">'+svg('x','stroke-width="3"')+esc(g)+'</span>').join('')+'</div>':'')+'</section>':'';
 M.favs=favProfileBlock(p,false);
 M.plan=p.plan?'<section class="psec planc"><div class="plank">My 5-year plan</div><p>'+esc(p.plan)+'</p></section>':'';
 M.friends=fr.length?'<section class="psec friendsc"><div class="row" style="margin:2px 2px 10px"><h2 class="sp">From friends</h2><span class="small sub">'+fr.length+' of 5 shown</span></div>'+fr.map((x,i)=>{ const first=x.n.split(' ')[0]; const lab=x.web?'<span class="tchip webf">Friend, not on Bangle</span>':(x.v?'<span class="tchip verified">'+svg('check','stroke-width="3"')+'Verified</span>':'<span class="tchip free">Not verified</span>'); return '<div class="note'+(i%2?' alt':'')+'"><div class="notet">'+esc(x.t)+'</div><div class="notesig">— '+esc(x.rel?first+', '+lc(x.rel):x.n)+'</div><div class="notelab">'+lab+'</div></div>'; }).join('')+'<div class="center small sub" style="margin:4px 0 10px">Written by friends. '+esc(p.name)+' chose to show these.</div><div class="center"><button class="small" style="color:#D5283A;padding:6px" data-a="reportOpen" data-v="'+p.id+'">Report a statement</button></div></section>':'';
 /* new interactive cards (Dec 22 2026) */
 M.wyr=icWyr(p); M.ttl=icTtl(p); M.hot=icHot(p); M.vibe=icVibe(p); M.guess=icGuess(p);
 const base=isMe?(S.me.order||ORDER_KEYS):(p.live&&Array.isArray(p.order)&&p.order.length?p.order:ORDER_KEYS);
 const order=[]; base.forEach(k=>{ order.push(k); if(k==='poll') order.push('wyr','ttl','hot','vibe','guess'); });
 ['wyr','ttl','hot','vibe','guess'].forEach(k=>{ if(!order.includes(k)) order.push(k); });
 const nPh=p.livePhotos&&p.livePhotos.length?p.livePhotos.length:3;
 if(p.live){ const ph0=()=>{ if(next>=nPh) return ''; return photoSlot(p,false,next++,matched); }; let next=1;
  const ALL=Object.assign({},L,M); delete ALL.band; delete ALL.basics; const out=[L.band,L.basics,ph0()]; let n=0;
  order.forEach(k=>{ if(ALL[k]){ out.push(ALL[k]); n++; if(n%2===0) out.push(ph0()); } });
  while(next<nPh) out.push(ph0()); return out.join(''); } let next=1; const ph=()=>{ if(next>=nPh) return ''; return photoSlot(p,false,next++,matched); };
 const top=[L.band,L.about,L.basics,ph(),L.background,L.lifestyle,L.family,L.interests,ph()];
 const moved=[]; order.forEach(k=>{ if(M[k]){ moved.push(M[k]); if(moved.length%2===0) moved.push(ph()); } });
 let rest=''; while(next<nPh) rest+=ph();
 return top.join('')+moved.join('')+rest;
};

/* ---------- bundle lines ---------- */
function bundleLines(p,a,reveal){
 const c=ic27(p)||{}; const out=[]; a=a||{};
 (a.photos||[]).forEach(i=>{ const cap=(p.captions||[])[i-1]; out.push({k:'Photo',t:'Liked '+(cap?'the “'+cap+'” photo':'a photo')}); });
 (a.prompts||[]).forEach(i=>{ const pr=(p.prompts||[])[i]; if(pr) out.push({k:'Prompt',t:'Liked “'+pr[0]+'”'}); });
 if(a.poll!=null){ const poll=c.poll||p.poll; if(poll&&poll.opts[a.poll]) out.push({k:'Poll',t:'Poll: '+poll.opts[a.poll]}); }
 if(a.wyr!=null&&c.wyr) out.push({k:'Would You Rather',t:'Would You Rather: '+c.wyr[a.wyr]});
 if(a.ttl!=null&&c.ttl){ let t='Two Truths and a Lie: picked “'+c.ttl[a.ttl]+'”'; if(reveal) t+= a.ttl===c.lie?' · You guessed right!':' · Not the lie this time'; out.push({k:'Two Truths and a Lie',t,reveal:!!reveal,ok:a.ttl===c.lie}); }
 if(a.hot) out.push({k:'Hot Take',t:'Hot Take “'+(c.hot||'')+'”: '+({agree:'Agree',disagree:'Disagree',debate:'Debate me'})[a.hot]});
 if(a.vibe!=null&&c.vibe){ const v=c.vibe; out.push({k:'Vibe Slider',t:'Vibe Slider “'+v.q+'”: '+a.vibe+'/10'+(reveal?' · '+vibeClose(a.vibe,v.pick)+' ('+(p.gender==='woman'?'her':p.gender==='man'?'his':'their')+' pick: '+v.pick+'/10)':'')}); }
 if(a.guess!=null&&c.guess){ let t='Guess My #1: picked “'+c.guess.items[a.guess]+'”'; if(reveal) t+= a.guess===c.guess.top?' · You guessed right!':' · Their #1 is “'+c.guess.items[c.guess.top]+'”'; out.push({k:'Guess My #1',t,reveal:!!reveal,ok:a.guess===c.guess.top}); }
 if(a.date!=null){ const ideas=(c.dates||p.dateIdeas||[]); if(ideas[a.date]) out.push({k:'Date Idea',t:'First date idea: '+ideas[a.date]}); }
 return out;
}

/* ---------- Multi-Answer Like tray ---------- */
let trayReview=false;
function trayHTML(p){
 const n=ansCount(p.id); if(!n||!canAnswer(p)) return '';
 const lines=bundleLines(p,ansOf(p.id),false);
 return '<div class="matray" role="region" aria-label="Multi-Answer Like"><div class="marow"><button class="macount" data-a="trayReview" aria-expanded="'+trayReview+'"><b>'+n+' '+(n===1?'answer':'answers')+' ready</b><span>'+(trayReview?'Hide':'Review')+' '+svg(trayReview?'down':'up')+'</span></button><button class="maclear" data-a="trayClear" data-v="'+p.id+'">Clear</button></div>'
 +(trayReview?'<ul class="malist">'+lines.map(l=>'<li>'+esc(l.t)+'</li>').join('')+'</ul>':'')
 +'<div class="mabtns"><button class="btn sec" data-a="trayFront" data-v="'+p.id+'">'+svg('star')+'Send Front Row</button><button class="btn" data-a="trayLike" data-v="'+p.id+'">'+svg('heart','fill="currentColor"')+'Send Like</button></div>'
 +'<div class="tiny sub center" style="margin-top:6px">Everything goes out together as one Like.</div></div>';
}
ACT.trayReview=()=>{ trayReview=!trayReview; keepScroll(()=>render()); };
ACT.trayClear=id=>{ v27S(); delete S.ans[id]; trayReview=false; save(); keepScroll(()=>render()); toast('Answers cleared'); };
ACT.trayLike=id=>{ doLike(id); };
ACT.trayFront=id=>{ ACT.standout(id); };

/* any Like (or Front Row) from a profile carries the collected answers as ONE Like */
const _doLike27=doLike;
doLike=function(id,note){
 v27S();
 const p=P(id);
 if(p&&ansCount(id)&&canAnswer(p)) S.myBundle[id]=clone(ansOf(id));
 const r=_doLike27.apply(this,arguments);
 if(r!=='limit'){ if(S.ans[id]) delete S.ans[id]; trayReview=false; save(); }
 return r;
};

/* profile screen: Recent pill on the hero + tray above the action bar */
const _prof27=SCR.profile;
SCR.profile=(a,q)=>{
 const out=_prof27(a,q); if(out.redirect) return out; const p=P(a[0]); if(!p) return out;
 v27S();
 out.html=out.html.replace('<div class="shade"></div>','<div class="shade"></div>'+recentPill(p,'onhero'));
 const tray=trayHTML(p);
 if(tray){
  const pb=out.html.indexOf('<div class="profbar">'); if(pb>=0) out.html=out.html.slice(0,pb)+tray+'<div style="height:150px" aria-hidden="true"></div>'+out.html.slice(pb).replace('<div class="profbar">','<div class="profbar" hidden>');
 }
 return out;
};
/* discover card Recent pill */
const _card27=cardHTML;
cardHTML=(p,e,i)=>_card27(p,e,i).replace('<div class="stamp like">', recentPill(p,'oncard')+'<div class="stamp like">');

/* ---------- Likes tab: "What they liked" preview (sample incoming bundles) ---------- */
const THEIR27={
 maya:{photo:'Proof I can cook',answers:[{k:'Hot Take',t:'Hot Take “Pancakes are a love language”: Agree'},{k:'Date Idea',t:'First date idea: Tacos on a patio, then a walk by the river.'}]},
 jess:{prompt:'My ideal Sunday',answers:[{k:'Poll',t:'Poll: Pancakes with the kids'}]},
 priya:{photo:'My happy place',answers:[]},
 dana:{prompt:'My ideal Sunday',answers:[{k:'Would You Rather',t:'Would You Rather: Cook together'},{k:'Vibe Slider',t:'Vibe Slider “How spontaneous are you?”: 5/10'}]},
 theo:{photo:'Proof I can cook',answers:[{k:'Guess My #1',t:'Guess My #1: picked “Tacos”'}]},
 kenji:{}
};
function whatTheyLiked(p,compact){
 const t=THEIR27[p.id]; if(!t) return '';
 const bits=[];
 if(t.photo) bits.push('Liked your “'+t.photo+'” photo');
 if(t.prompt) bits.push('Liked your “'+t.prompt+'” prompt');
 (t.answers||[]).forEach(x=>bits.push(x.t));
 if(!bits.length) return '';
 const n=(t.answers||[]).length+(t.photo||t.prompt?1:0);
 return '<span class="lkw"><span class="lkwh">'+svg('heart','fill="currentColor"')+'What they liked'+(n>1?' <i>'+n+'</i>':'')+'</span>'+bits.map(b=>'<span class="lkwt">'+esc(b)+'</span>').join('')+'</span>';
}
const _lkCallouts27=lkCallouts;
lkCallouts=function(p,compact){
 const base=_lkCallouts27(p,compact); const w=whatTheyLiked(p,compact);
 if(!w) return base;
 if(base) return base.replace(/<\/span>$/, w+'</span>');
 return '<span class="lkco'+(compact?' compact':'')+'">'+w+'</span>';
};

/* ---------- Chats: Shared Spark, Private Notes, Date Plan ---------- */
/* sample: what THEY liked / answered on YOUR profile */
const SPARK_THEM={
 diego:{liked:'Liked your “Proof I can cook” photo',items:[['Poll','Poll: Pancakes with the kids'],['Two Truths and a Lie','Two Truths and a Lie: picked “I am an ER nurse” · They guessed right!',true],['Hot Take','Hot Take: Agree']]},
 kenji:{liked:'Liked your “My happy place” photo',items:[['Guess My #1','Guess My #1: picked “Pancakes” · They guessed right!',true],['Date Idea','First date idea: Saturday farmers market with the kids.']]}
};
function sparkHTML(id){
 const p=P(id); v27S();
 if(S.sparkClosed[id]) return '<button class="sparkmini" data-a="sparkToggle" data-v="'+id+'">'+svg('spark')+'Shared Spark '+svg('down')+'</button>';
 const mine=S.myBundle[id]?bundleLines(p,S.myBundle[id],true):[];
 const them=SPARK_THEM[id];
 const common=thingsInCommon(p).slice(0,3);
 let body='';
 if(mine.length) body+='<div class="spkh">You sent with your Like</div><ul class="spklist">'+mine.map(l=>'<li'+(l.reveal?(l.ok?' class="ok"':' class="no"'):'')+'>'+esc(l.t)+'</li>').join('')+'</ul>';
 if(them){ body+='<div class="spkh">'+esc(p.name)+' liked you</div><ul class="spklist"><li>'+esc(them.liked)+'</li>'+them.items.map(x=>'<li'+(x[2]?' class="ok"':'')+'>'+esc(x[1])+'</li>').join('')+'</ul>'; }
 if(!mine.length&&!them) body+='<div class="spkempty">You matched. Here is what you have in common to get started.</div>';
 if(common.length) body+='<div class="spkh">'+svg('check','stroke-width="3"')+'Things in common</div><div class="spkchips">'+common.map(x=>'<span class="lkchip">'+esc(x)+'</span>').join('')+'</div>';
 return '<section class="spark" aria-label="Shared Spark"><div class="sparkh"><span class="sparkt">'+svg('spark')+'Shared Spark</span><span class="sparkfree">Free</span><button class="sparkx" data-a="sparkToggle" data-v="'+id+'" aria-label="Hide Shared Spark">'+svg('up')+'</button></div>'+body
 +'<button class="sparkgame" data-a="sparkGame" data-v="'+id+'">'+svg('game')+'Play 21 Questions</button></section>';
}
ACT.sparkToggle=id=>{ v27S(); S.sparkClosed[id]=!S.sparkClosed[id]; save(); const m=$('#msgs'); const y=m?m.scrollTop:0; render(); const m2=$('#msgs'); if(m2) m2.scrollTop=y; };
ACT.sparkGame=id=>{
 const p=P(id);
 openSheet('<h2 class="hinfo">21 Questions with '+esc(p.name)+'</h2><p class="sub small" style="margin:2px 0 10px">You both get the same questions and answer privately. You only see each other’s answers once you have both submitted, then it shows what you matched on.</p><div class="g21q"><span class="tiny sub">Question 1 of 21</span><b>What does your perfect Sunday look like?</b></div><button class="btn mt12" data-a="sparkGameStart" data-v="'+id+'">Start 21 Questions</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>');
};
ACT.sparkGameStart=id=>{ const p=P(id); closeSheet(()=>{ (S.chats[id]=S.chats[id]||[]).push({f:'me',k:'sys',t:'You invited '+p.name+' to play 21 Questions. Waiting for them to join.'}); save(); refreshMsgs(id); toast('Invite sent to '+p.name); }); };

/* Private Match Notes */
const notesCount=id=>((S.matchNotes||{})[id]||'').trim().length;
function notesSheet(id){
 const p=P(id); const txt=(S.matchNotes||{})[id]||'';
 return '<h2 class="hinfo">'+svg('note','style="width:20px;height:20px;display:inline;vertical-align:-3px;color:var(--acc-t)"')+' Notes on '+esc(p.name)+'</h2><p class="sub small" style="margin:2px 0 10px">Private notes. Only you can see these.</p><div class="field"><label for="mnote" class="sr-only" style="position:absolute;left:-9999px">Private notes</label><textarea id="mnote" rows="6" maxlength="600" placeholder="Names, shift schedule, allergies, gift or date reminders…">'+esc(txt)+'</textarea></div><div class="cnt"><span id="mnotecnt">'+txt.length+'</span> / 600</div><button class="btn mt8" data-a="notesSave" data-v="'+id+'">Save</button><button class="btn sec mt8" data-a="notesClear" data-v="'+id+'">Clear</button><div class="tiny sub center" style="margin-top:8px">Deleted automatically if you unmatch.</div>';
}
ACT.notesOpen=id=>{ v27S(); openSheet(notesSheet(id)); };
ACT.notesSave=id=>{ const t=$('#mnote'); v27S(); const v=t?t.value.trim():''; if(v) S.matchNotes[id]=v; else delete S.matchNotes[id]; save(); closeSheet(()=>{ render(); toast(v?'Private notes saved':'Private notes cleared'); }); };
ACT.notesClear=id=>{ v27S(); delete S.matchNotes[id]; save(); const t=$('#mnote'); if(t){ t.value=''; const c=$('#mnotecnt'); if(c) c.textContent='0'; } toast('Notes cleared'); };
document.addEventListener('input',e=>{ if(e.target&&e.target.id==='mnote'){ const c=$('#mnotecnt'); if(c) c.textContent=String(e.target.value.length); } });
/* delete notes when a match ends (goodbye, block, report + block) */
function dropNotes(id){ v27S(); if(S.matchNotes[id]!=null){ delete S.matchNotes[id]; } if(S.datePlans[id]) delete S.datePlans[id]; }
const _good27=ACT.goodbyeSend; ACT.goodbyeSend=id=>{ dropNotes(id); save(); _good27(id); };
const _block27=ACT.blockDo; ACT.blockDo=id=>{ dropNotes(id); save(); _block27(id); };
const _rep27=ACT.repSend; ACT.repSend=()=>{ if(rep&&rep.block) { dropNotes(rep.id); save(); } _rep27(); };

/* In-chat Date Plan */
let dpDraft={day:0,time:'7:00 PM',spot:''};
function dpDays(){
 const out=[]; const d=new Date(); d.setHours(12,0,0,0);
 for(let i=1;i<=7;i++){ const x=new Date(d.getTime()+i*864e5); const wd=x.getDay(); out.push({label:x.toLocaleDateString([], {weekday:'short'}), num:x.toLocaleDateString([], {month:'short',day:'numeric'}), full:x.toLocaleDateString([], {weekday:'long',month:'short',day:'numeric'}), free:(wd===0||wd===3||wd===6)}); }
 return out;
}
function dpSheet(id){
 const p=P(id); const days=dpDays();
 const spots=['Coffee shop','Tacos on a patio','Walk by the river','Mini golf'];
 return '<h2 class="hinfo">'+svg('cal','style="width:20px;height:20px;display:inline;vertical-align:-3px;color:var(--acc-t)"')+' Plan a date with '+esc(p.name)+'</h2><p class="sub small" style="margin:2px 0 10px">Pick a day, time, and spot. '+esc(p.name)+' can confirm it in the chat.</p>'
 +'<div class="dpl">Day <span class="dpfree"><i></i>Both free (My Schedule)</span></div><div class="dpdays" role="radiogroup" aria-label="Day">'+days.map((d,i)=>'<button class="dpday'+(dpDraft.day===i?' on':'')+(d.free?' free':'')+'" role="radio" aria-checked="'+(dpDraft.day===i)+'" data-a="dpDay" data-v="'+i+'"><span>'+esc(d.label)+'</span><b>'+esc(d.num.replace(/^[A-Za-z]+ /,''))+'</b>'+(d.free?'<i aria-label="Both free"></i>':'')+'</button>').join('')+'</div>'
 +'<div class="dpl">Time</div><div class="dpchips">'+['5:30 PM','6:30 PM','7:00 PM','8:00 PM'].map(t=>'<button class="dpchip'+(dpDraft.time===t?' on':'')+'" data-a="dpTime" data-v="'+t+'">'+t+'</button>').join('')+'</div>'
 +'<div class="dpl">Spot</div><div class="dpchips">'+spots.map(s=>'<button class="dpchip'+(dpDraft.spot===s?' on':'')+'" data-a="dpSpot" data-v="'+esc(s)+'">'+esc(s)+'</button>').join('')+'</div>'
 +'<div class="field mt8"><label for="dpspot">Or type a spot</label><input id="dpspot" type="text" maxlength="60" placeholder="Somewhere public" value="'+esc(spots.includes(dpDraft.spot)?'':dpDraft.spot)+'"></div>'
 +'<button class="btn mt12" data-a="dpSend" data-v="'+id+'">Send date invite</button><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>';
}
const rerenderSheet=(id)=>{ const sh=$('#layer .sheet'); const typed=$('#dpspot'); if(typed&&typed.value.trim()&&!['Coffee shop','Tacos on a patio','Walk by the river','Mini golf'].includes(typed.value.trim())) dpDraft.spot=typed.value.trim(); if(sh) sh.innerHTML='<div class="grab"></div>'+dpSheet(id); };
ACT.planDate=id=>{ const days=dpDays(); const fi=days.findIndex(d=>d.free); dpDraft={day:fi<0?0:fi,time:'7:00 PM',spot:'Tacos on a patio'}; openSheet(dpSheet(id)); };
ACT.dpDay=i=>{ dpDraft.day=+i; rerenderSheet(curRoute().args[0]); };
ACT.dpTime=t=>{ dpDraft.time=t; rerenderSheet(curRoute().args[0]); };
ACT.dpSpot=s=>{ dpDraft.spot=s; const t=$('#dpspot'); if(t) t.value=''; rerenderSheet(curRoute().args[0]); };
ACT.dpSend=id=>{
 const typed=$('#dpspot'); if(typed&&typed.value.trim()) dpDraft.spot=typed.value.trim();
 const days=dpDays(); const d=days[dpDraft.day]||days[0]; const p=P(id);
 v27S(); S.datePlans[id]={day:d.full,free:d.free,time:dpDraft.time,spot:dpDraft.spot||'Somewhere public',confirmed:false,safety:false};
 (S.chats[id]=S.chats[id]||[]).push({f:'me',k:'dateplan',at:timeNow()});
 save();
 closeSheet(()=>{ refreshMsgs(id); toast('Date invite sent to '+p.name); });
};
ACT.dpConfirm=id=>{ v27S(); const dp=S.datePlans[id]; if(!dp) return; dp.confirmed=true; save(); refreshMsgs(id); vibe([20,40]); toast('Date confirmed'); };
ACT.dpSafety=id=>{ v27S(); const dp=S.datePlans[id]; if(!dp) return; dp.safety=!dp.safety; save(); refreshMsgs(id); toast(dp.safety?'Safety Check-in armed for '+dp.day+', '+dp.time:'Safety Check-in turned off for this date'); };
function datePlanCard(id,m){
 const dp=(S.datePlans||{})[id]; if(!dp) return '';
 const p=P(id);
 return '<div class="dpcard'+(dp.confirmed?' ok':'')+'"><div class="dph">'+svg('cal')+'<b>Date plan</b><span class="dpst">'+(dp.confirmed?'Confirmed':'Waiting for a yes')+'</span></div>'
 +'<div class="dprow"><span>Day</span><b>'+esc(dp.day)+(dp.free?' <i class="dpfb">Both free</i>':'')+'</b></div><div class="dprow"><span>Time</span><b>'+esc(dp.time)+'</b></div><div class="dprow"><span>Spot</span><b>'+esc(dp.spot)+'</b></div>'
 +(dp.confirmed?'<div class="dpdone">'+svg('check','stroke-width="3"')+'You and '+esc(p.name)+' confirmed this date.</div><div class="dpsafe"><span class="sp"><b>'+svg('shield')+'Safety Check-in armed for this date</b><span class="tiny sub">Optional. We ask “all good?” after your date and alert your trusted contact only if you don’t answer.</span></span>'+tog(dp.safety,'dpSafety',id,false,'Safety Check-in for this date')+'</div>'
 :'<button class="btn sm dpconf" data-a="dpConfirm" data-v="'+id+'">Confirm date</button>')+'</div>';
}

/* messages: render date plan cards */
const _msgs27=msgsHTML;
msgsHTML=function(id){
 const p=P(id); const ms=S.chats[id]||[];
 let h='<div class="sys">You matched '+(id==='diego'||id==='kenji'?'on Tuesday':'today')+'</div>';
 ms.forEach(m=>{
  if(m.k==='dateplan') h+=datePlanCard(id,m);
  else if(m.k==='game') h+=gameCard(id,m);
  else if(m.k==='sens') h+=(sensShown[id]?'<div class="bub them" style="background:#ddd;color:#555">Sample image. The real photo would show here.</div>':'<div class="sens"><div style="width:30px;margin:0 auto;opacity:.9">'+svg('eyeoff')+'</div><b>Sensitive image</b><span style="font-size:12px;opacity:.85">This may show nudity. It\'s blurred for you.</span><div class="bt"><button data-a="viewSens" data-v="'+id+'">View</button><button class="r" data-a="reportOpen" data-v="'+id+'">Report</button></div></div>');
  else if(m.k==='sys') h+='<div class="sys">'+esc(m.t)+'</div>';
  else h+='<div class="bub '+(m.f==='me'?'me':'them')+'">'+(m.standout?'★ ':'')+esc(m.t)+'</div>'+(m.seen?'<div class="seen">Seen</div>':'');
 });
 if(typing[id]) h+='<div class="typing" aria-label="typing"><i></i><i></i><i></i></div>';
 return h;
};

/* chat screen: Notes in header, Plan a date above composer, Shared Spark at top of thread */
const _chat27=SCR.chat;
SCR.chat=(a)=>{
 const out=_chat27(a); if(out.redirect) return out; const id=a[0]; const p=P(id); v27S();
 const has=notesCount(id)>0;
 out.html=out.html.replace('<button class="pillbtn" data-a="startCall"', '<button class="pillbtn notes'+(has?' has':'')+'" data-a="notesOpen" data-v="'+id+'" aria-label="Private notes on '+esc(p.name)+(has?', saved':'')+'"><span class="c">'+svg('note')+(has?'<i class="ndot"></i>':'')+'</span>Notes</button><button class="pillbtn" data-a="startCall"');
 out.html=out.html.replace('<div id="msgs" role="log">', '<div id="msgs" role="log">'+sparkHTML(id));
 out.html=out.html.replace('<form class="composer"', '<div class="planbar"><button class="planbtn" data-a="planDate" data-v="'+id+'">'+svg('cal')+'Plan a date</button></div><form class="composer"');
 return out;
};


/* ===================== v=29 (Ian, Dec 22 2026): clean Shared Spark + chat "+" composer menu ===================== */
Object.assign(IC,{
 images:"<rect x='3' y='5' width='18' height='14' rx='3'/><circle cx='8.5' cy='10' r='1.6'/><path d='M21 16l-5-5-8 8'/>",
 clip:"<path d='M20 11.5l-7.8 7.8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.6 1.6 0 0 1-2.3-2.3L15 7.3'/>",
 grid4:"<rect x='3' y='3' width='7.5' height='7.5' rx='1.5'/><rect x='13.5' y='3' width='7.5' height='7.5' rx='1.5'/><rect x='3' y='13.5' width='7.5' height='7.5' rx='1.5'/><rect x='13.5' y='13.5' width='7.5' height='7.5' rx='1.5'/>",
 cards:"<rect x='4' y='6' width='10' height='14' rx='2'/><path d='M9 3.5h9a2 2 0 0 1 2 2V17'/>"
});
/* Shared Spark without the Play 21 Questions button */
const _sparkHTML28=sparkHTML;
sparkHTML=function(id){
 return _sparkHTML28(id).replace(/<button class="sparkgame"[\s\S]*?<\/button>/,'');
};
/* chat screen: remove Plan a date pill, add + button left of the message box, add the + tray */
const plusOpen={};
const _chat28=SCR.chat;
SCR.chat=(a)=>{
 const out=_chat28(a); if(out.redirect) return out; const id=a[0]; const p=P(id);
 out.html=out.html.replace(/<div class="planbar">[\s\S]*?<\/div>(?=<form class="composer")/,'');
 const open=!!plusOpen[id];
 out.html=out.html.replace('<form class="composer" data-form="send" data-v="'+id+'">', plusTrayHTML(id,p,open)+'<form class="composer" data-form="send" data-v="'+id+'"><button type="button" class="plusb'+(open?' open':'')+'" data-a="plusToggle" data-v="'+id+'" aria-label="'+(open?'Close':'Open')+' attach menu" aria-expanded="'+open+'">'+svg('plus','stroke-width="2.6"')+'</button>');
 return out;
};
function plusTrayHTML(id,p,open){
 if(!open) return '';
 const tiles=[
  ['camera','Camera','plusCamera'],
  ['images','Gallery','plusGallery'],
  ['game','Games','plusGames'],
  ['cal','Plan a date','plusPlan'],
  ['clip','File','plusFile']
 ];
 return '<div class="plustray" role="menu" aria-label="Add to chat">'+tiles.map(([ic,l,a])=>'<button class="plustile" role="menuitem" data-a="'+a+'" data-v="'+id+'"><span class="ptic">'+svg(ic)+'</span><span class="ptl">'+l+'</span></button>').join('')+'</div>';
}
const chatRerender=()=>{ const m=$('#msgs'); const atBottom=m? (m.scrollHeight-m.scrollTop-m.clientHeight<40):true; const y=m?m.scrollTop:0; render(); const m2=$('#msgs'); if(m2) m2.scrollTop=atBottom?m2.scrollHeight:y; };
ACT.plusToggle=id=>{ plusOpen[id]=!plusOpen[id]; chatRerender(); };
const closePlus=id=>{ if(plusOpen[id]){ plusOpen[id]=false; } };
ACT.plusCamera=id=>{ closePlus(id); chatRerender(); toast('Camera preview (test build). No photo is taken.'); };
ACT.plusGallery=id=>{ closePlus(id); chatRerender(); toast('Test mode: gallery preview. Nothing is uploaded.'); };
ACT.plusFile=id=>{ closePlus(id); chatRerender(); toast('File picker preview (test build). Nothing is uploaded.'); };
ACT.plusPlan=id=>{ closePlus(id); chatRerender(); ACT.planDate(id); };
const GAMES29={
 q21:{name:'21 Questions',ic:'chat',grp:'c',d:'Answer privately, reveal side by side.'},
 nhie:{name:'Never Have I Ever',ic:'cards',grp:'c',d:'Secret picks, then compare together.'},
 trivia:{name:'Trivia Duel',ic:'trivia',grp:'c',d:'5 fast questions on a topic you both pick.'},
 draw:{name:'Draw & Guess',ic:'draw',grp:'c',d:'Quick finger doodle, guess what it is.'},
 hotseat:{name:'Hot Seat',ic:'seat',grp:'c',d:'3 honest questions each, 1 free Skip card.'},
 four:{name:'Four in a Row',ic:'grid4',grp:'b',d:'Classic turn-based disc drop in chat.'},
 word:{name:'Word Duel',ic:'word',grp:'b',d:'Same 5-letter word, fewest tries wins.'},
 dots:{name:'Dots & Boxes',ic:'dots',grp:'b',d:'Fast draw-a-line grid battle.'},
 fleet:{name:'Fleet Strike',ic:'fleet',grp:'b',d:'Hide 4 ships on a grid and take turns firing.'},
 sttt:{name:'Super Tic-Tac-Toe',ic:'ttt',grp:'b',d:'3×3 grid of mini boards.'},
 chess:{name:'Checkers / Chess',ic:'chess',grp:'b',d:'Classic turn-based board at your own pace.'}
};
const GAME_GROUPS30=[['c','Conversation & Banter'],['b','Board & Puzzle']];
ACT.plusGames=id=>{
 const p=P(id); closePlus(id); chatRerender();
 const row=k=>{ const g=GAMES29[k]; return '<button class="gopt" data-a="gameSend" data-v="'+id+'|'+k+'"><span class="gic">'+svg(g.ic)+'</span><span class="gtxt"><b>'+esc(g.name)+'</b><span>'+esc(g.d)+'</span></span>'+svg('chev','class="gchev"')+'</button>'; };
 openSheet('<h2 class="hinfo">'+svg('game','style="width:20px;height:20px;display:inline;vertical-align:-3px;color:var(--acc-t)"')+' Games with '+esc(p.name)+'</h2><p class="sub small" style="margin:2px 0 6px">Free for everyone. '+esc(p.name)+' can accept or decline.</p><div class="gscroll">'+GAME_GROUPS30.map(([gk,gt])=>{ const keys=Object.keys(GAMES29).filter(k=>GAMES29[k].grp===gk); return '<div class="ggh">'+esc(gt)+'<i>'+keys.length+'</i></div><div class="glist">'+keys.map(row).join('')+'</div>'; }).join('')+'</div><div class="tiny sub center" style="margin-top:10px">Tap a game to send an invite.</div><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>',{});
};
ACT.gameSend=v=>{
 const [id,k]=v.split('|'); const p=P(id); if(!GAMES29[k]) return;
 (S.chats[id]=S.chats[id]||[]).push({f:'me',k:'game',g:k,at:timeNow()}); save();
 closeSheet(()=>{ refreshMsgs(id); toast(GAMES29[k].name+' invite sent to '+p.name); });
};
function gameCard(id,m){
 const g=GAMES29[m.g]; if(!g) return ''; const p=P(id);
 return '<div class="gcardchat"><div class="gch">'+svg('game')+'<b>Game invite</b><span class="gcst">Waiting for '+esc(p.name)+'</span></div><div class="gcbody"><span class="gic">'+svg(g.ic)+'</span><span class="gtxt"><b>'+esc(g.name)+'</b><span>'+esc(g.d)+'</span></span></div><div class="tiny sub" style="margin-top:8px">You invited '+esc(p.name)+' to play. Free for everyone.</div></div>';
}


/* ===================== v=31 (Phase 2, Dec 24 2026): Dark mode, chat emoji reactions, write-your-own interactive cards, playable chat games ===================== */
const P31_esc=esc;

/* ---------- 1. Dark mode ---------- */
Object.assign(IC,{ moon:"<path d='M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z'/>", smile:"<circle cx='12' cy='12' r='9'/><path d='M8.5 14.2a4.5 4.5 0 0 0 7 0'/><circle cx='9' cy='10' r='.9' fill='currentColor'/><circle cx='15' cy='10' r='.9' fill='currentColor'/>", pencil:"<path d='M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z'/>" });
const darkOn=()=>!!S.dark;
const _applyAccent31=applyAccent;
applyAccent=function(){
 _applyAccent31();
 const d=darkOn(); const root=document.documentElement;
 root.classList.toggle('dark',d);
 root.style.colorScheme=d?'dark':'light';
 if(d){
  const a=ACCENTS.find(x=>x.k===S.accent)||ACCENTS[0];
  const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)).join(',');
  root.style.setProperty('--acc-soft','rgba('+rgb(a.c)+',.24)');
  root.style.setProperty('--acc-soft2','rgba('+rgb(a.c)+',.36)');
  root.style.setProperty('--acc-t', a.k==='black'?'#E6E1F5' : a.k==='yellow'?'#F2CE5A' : 'color-mix(in srgb, '+a.c+' 55%, #ffffff)');
 }
 const tc=document.getElementById('themeColor'); if(tc) tc.content=d?'#12101A':'#FAF9FD';
 const mc=document.querySelector('meta[name="color-scheme"]'); if(mc) mc.content=d?'dark':'light';
};
ACT.tgl=(()=>{ const _t=ACT.tgl; return k=>{ if(k==='dark'){ S.dark=!S.dark; save(); applyAccent(); render(); vibe(8); return; } return _t(k); }; })();
const _settings31=SCR.settings;
SCR.settings=()=>{
 const out=_settings31(); if(!out||!out.html) return out;
 const row='<div class="li darkrow"><span class="t">Dark mode<span class="s">A darker look that is easy on the eyes at night. Your pick is saved on this phone.</span></span>'+tog(darkOn(),'tgl','dark',false,'Dark mode')+'</div>';
 const anchor='<div class="label g" style="margin:2px 4px 6px">APP</div><div class="list">';
 if(out.html.includes(anchor)) out.html=out.html.replace(anchor, anchor+row);
 else out.html=out.html.replace('<div class="label" style="margin:2px 4px 6px">TEST MODE</div>', '<div class="list">'+row+'</div><div class="label" style="margin:2px 4px 6px">TEST MODE</div>');
 return out;
};

/* ---------- 2. Chat emoji reactions ---------- */
const RX31=['❤️','😂','😮','😢','🔥','👍'];
let rxOpen=null; /* {id,i} */
const rxKeep=fn=>{ const m=$('#msgs'); const y=m?m.scrollTop:0; fn(); const m2=$('#msgs'); if(m2) m2.scrollTop=y; };
function rxWrap(id,i,m,inner){
 const me=m.f==='me'; const rx=(m.rx&&typeof m.rx==='object')?m.rx:{};
 const open=rxOpen&&rxOpen.id===id&&rxOpen.i===i;
 const pills=Object.keys(rx).filter(w=>rx[w]).map(w=>'<button class="rxpill'+(w==='me'?' mine':'')+'" data-a="rxOpen" data-v="'+id+'|'+i+'" aria-label="'+(w==='me'?'Your':esc(P(id).name)+"'s")+' reaction '+esc(rx[w])+'">'+esc(rx[w])+'</button>').join('');
 const pick=open?'<div class="rxpick '+(me?'me':'them')+'" role="menu" aria-label="Pick a reaction">'+RX31.map(e=>'<button class="rxe'+(rx.me===e?' on':'')+'" role="menuitem" data-a="rxPick" data-v="'+id+'|'+i+'|'+e+'" aria-label="React '+e+'" aria-pressed="'+(rx.me===e)+'">'+e+'</button>').join('')+'</div>':'';
 return '<div class="mwrap '+(me?'me':'them')+(pills?' hasrx':'')+'" data-mid="'+i+'">'+pick+'<div class="mline"><button class="rxbtn'+(open?' on':'')+'" data-a="rxOpen" data-v="'+id+'|'+i+'" aria-label="React to this message" aria-expanded="'+!!open+'">'+svg('smile')+'</button>'+inner+'</div>'+(pills?'<div class="rxrow">'+pills+'</div>':'')+'</div>';
}
const _msgs31=msgsHTML;
msgsHTML=function(id){
 const html=_msgs31(id); const ms=S.chats[id]||[];
 const tpl=document.createElement('template'); tpl.innerHTML=html;
 const kids=Array.from(tpl.content.children);
 /* children: [sys matched] then one (or bub + seen) per message, then typing */
 let ci=1;
 ms.forEach((m,i)=>{
  const el=kids[ci]; if(!el) return;
  const isBub=el.classList.contains('bub')&&!m.k;
  if(m.k==='sens'||m.k==='sys'||m.k==='dateplan'||m.k==='game'||m.k==='gp'){ ci++; return; }
  if(isBub){ const wrap=document.createElement('div'); el.replaceWith(wrap); wrap.outerHTML=rxWrap(id,i,m,el.outerHTML); ci++; if(kids[ci]&&kids[ci].classList.contains('seen')) ci++; }
  else ci++;
 });
 const d=document.createElement('div'); d.appendChild(tpl.content); return d.innerHTML;
};
ACT.rxOpen=(v)=>{ const [id,i0]=v.split('|'); const i=+i0; rxOpen=(rxOpen&&rxOpen.id===id&&rxOpen.i===i)?null:{id,i}; rxKeep(()=>refreshMsgs(id)); };
ACT.rxPick=(v)=>{ const p=v.split('|'); const id=p[0], i=+p[1], e=p.slice(2).join('|'); const m=(S.chats[id]||[])[i]; if(!m) return; if(!m.rx||typeof m.rx!=='object') m.rx={}; const had=m.rx.me===e; if(had) delete m.rx.me; else m.rx.me=e; rxOpen=null; save(); vibe(8); rxKeep(()=>refreshMsgs(id));
 /* the match reacts back sometimes, so solo testing shows both sides */
 if(!had&&!m.rx[id]&&Math.random()<0.6){ setTimeout(()=>{ const mm=(S.chats[id]||[])[i]; if(!mm||mm!==m) return; mm.rx=mm.rx||{}; if(!mm.rx[id]){ mm.rx[id]=RX31[(i+e.length)%RX31.length]; save(); if(curRoute().name==='chat'&&curRoute().args[0]===id) rxKeep(()=>refreshMsgs(id)); } },1600); }
};
document.addEventListener('click',e=>{ if(rxOpen&&!e.target.closest('.rxpick,.rxbtn,.rxpill')){ const id=rxOpen.id; rxOpen=null; if(curRoute().name==='chat') rxKeep(()=>refreshMsgs(id)); } },true);

/* ---------- 3. Write-your-own interactive cards (profile editing) ---------- */
const IC31_TYPES=[
 ['poll','Poll','Pick the best one'],
 ['wyr','Would You Rather','Two options, A or B'],
 ['ttl','Two Truths and a Lie','Three statements, one is the lie'],
 ['hot','Hot Take','Agree, Disagree, or Debate me'],
 ['vibe','1-10 Vibe Slider','A 1-10 question with your own number'],
 ['guess','Guess My #1','Three options, one is your #1'],
 ['dates','Date ideas','Up to 5 first date ideas']
];
const IC31_NAME=Object.fromEntries(IC31_TYPES.map(t=>[t[0],t[1]]));
const IC31_BANK={
 poll:[['Best Saturday morning?',['Pancakes with the kids','A long run, then coffee','Record store wander']],['Best taco night?',['Street tacos','Taco truck by the river','Homemade, messy kitchen']],['Pick our first hangout',['Bowling','Trivia night','Food hall crawl']],['Best way to spend a day off?',['Farmers market','Sleep in, then brunch','A long bike ride']]],
 wyr:[['A sunrise hike','A midnight diner run'],['Cook together','Try a new restaurant'],['Front row at a concert','Quiet jazz bar'],['Lake day','Campfire night'],['Big family dinner','Quiet night in']],
 ttl:[['I have run a half marathon','I collect vintage concert tees','I hate dogs'],['I make my own pasta','I have a cat named Biscuit','I have never left Michigan'],['I can juggle','I speak three languages','I have never burned toast']],
 hot:['Breakfast food is good at any hour.','Board games beat a loud bar any night.','Pineapple belongs on pizza.','A first date should be coffee, not dinner.','Pancakes are a love language.'],
 vibe:[['How spicy can you handle food?','Mild','Fire'],['How spontaneous are you?','Planner','Last-minute'],['How competitive are you at game night?','Just for fun','Here to win'],['How much of a morning person are you?','Night owl','Up with the sun'],['How adventurous are you with travel?','Stay close','Anywhere']],
 guess:[['My #1 way to spend a Sunday',['Record store digging','Farmers market','Long dog walk']],['My #1 comfort food',['Mac and cheese','Ramen','Grilled cheese']],['My #1 happy place',['A bookstore','My garden','A lake up north']],['My #1 weekend treat',['Fresh croissants','Bagels','Cinnamon rolls']]],
 dates:['Tacos on a patio, then a walk by the river.','Saturday farmers market with the kids.','A record store wander, then coffee.','Mini golf, loser buys dessert.','Walk through Eastern Market, then lunch.','Game night at a cozy cafe.']
};
const ic31S=()=>{ if(!S.me.icards||typeof S.me.icards!=='object'||Array.isArray(S.me.icards)) S.me.icards={}; };
/* current saved card (falls back to the existing poll / date ideas fields) */
function ic31Get(t){
 ic31S(); const c=S.me.icards[t]; if(c&&typeof c==='object') return c;
 if(t==='poll'&&S.me.poll&&S.me.poll.q) return {q:S.me.poll.q,opts:(S.me.poll.opts||[]).slice(),custom:false};
 if(t==='dates'){ const d=(S.me.dateIdeas&&S.me.dateIdeas.length?S.me.dateIdeas:(S.me.date?[S.me.date]:[])).filter(x=>x&&x.trim()); if(d.length) return {items:d.slice(0,5),custom:false}; }
 return null;
}
function ic31Summary(t,c){
 if(!c) return 'Not added yet';
 if(t==='poll') return c.q+' · '+(c.opts||[]).filter(Boolean).length+' options';
 if(t==='wyr') return (c.a||'')+' or '+(c.b||'');
 if(t==='ttl') return (c.items||[]).filter(Boolean).join(' · ');
 if(t==='hot') return '“'+(c.q||'')+'”';
 if(t==='vibe') return c.q+' · you: '+c.pick+'/10';
 if(t==='guess') return c.q;
 if(t==='dates') return (c.items||[]).filter(Boolean).length+' ideas';
 return '';
}
let ic31Draft=null; /* {t, mode:'pick'|'custom', bank, d:{...}} */
function ic31Blank(t){
 if(t==='poll') return {q:'',opts:['','']};
 if(t==='wyr') return {a:'',b:''};
 if(t==='ttl') return {items:['','',''],lie:2};
 if(t==='hot') return {q:''};
 if(t==='vibe') return {q:'',lo:'',hi:'',pick:5};
 if(t==='guess') return {q:'',items:['','',''],top:0};
 if(t==='dates') return {items:['']};
 return {};
}
function ic31FromBank(t,i){
 const b=IC31_BANK[t][i];
 if(t==='poll') return {q:b[0],opts:b[1].slice()};
 if(t==='wyr') return {a:b[0],b:b[1]};
 if(t==='ttl') return {items:b.slice(),lie:2};
 if(t==='hot') return {q:b};
 if(t==='vibe') return {q:b[0],lo:b[1],hi:b[2],pick:5};
 if(t==='guess') return {q:b[0],items:b[1].slice(),top:0};
 return {};
}
function ic31BankLabel(t,i){ const b=IC31_BANK[t][i]; if(t==='hot'||t==='dates') return b; if(t==='wyr') return b[0]+' or '+b[1]; return b[0]; }
function ic31Open(t){
 const cur=ic31Get(t);
 let d=ic31Blank(t);
 if(cur){ d=Object.assign(d,clone(cur)); if(t==='poll'&&d.opts.length<2) d.opts.push(''); }
 const mode=cur&&cur.custom?'custom':'pick';
 let bank=-1;
 if(mode==='pick'&&t!=='dates'){ bank=IC31_BANK[t].findIndex((b,i)=>JSON.stringify(ic31FromBank(t,i).q||'')===JSON.stringify(d.q||'') && (t!=='wyr'||ic31FromBank(t,i).a===d.a)); if(bank<0&&!cur) bank=-1; }
 ic31Draft={t,mode,bank,d,had:!!cur};
 ic31Sheet();
}
function ic31Sheet(){
 const D=ic31Draft; if(!D) return; const t=D.t, d=D.d;
 const inp=(f,val,ph,max,lab,extra='')=>'<input type="text" class="ic31in" data-in="ic31" data-v="'+f+'" value="'+esc(val||'')+'" placeholder="'+esc(ph)+'" maxlength="'+(max||60)+'" aria-label="'+esc(lab||ph)+'" '+extra+'>';
 let body='';
 const seg='<div class="seg ic31seg" role="tablist" aria-label="Pick one or write your own"><button role="tab" aria-selected="'+(D.mode==='pick')+'" class="'+(D.mode==='pick'?'on':'')+'" data-a="ic31Mode" data-v="pick">Pick one</button><button role="tab" aria-selected="'+(D.mode==='custom')+'" class="'+(D.mode==='custom'?'on':'')+'" data-a="ic31Mode" data-v="custom">'+svg('pencil')+'Write your own</button></div>';
 if(D.mode==='pick'){
  if(t==='dates'){
   body+='<div class="ic31k">Tap the ideas you like</div><div class="ic31bank">'+IC31_BANK.dates.map((x,i)=>'<button class="ic31b'+((d.items||[]).includes(x)?' on':'')+'" data-a="ic31BankDate" data-v="'+i+'" aria-pressed="'+(d.items||[]).includes(x)+'"><span>'+esc(x)+'</span>'+((d.items||[]).includes(x)?svg('check','stroke-width="3"'):'')+'</button>').join('')+'</div>';
   const extra=(d.items||[]).filter(x=>x&&!IC31_BANK.dates.includes(x));
   if(extra.length) body+='<div class="tiny sub mt8">Also on your card: '+extra.map(esc).join(' · ')+'</div>';
  } else {
   body+='<div class="ic31k">Choose a prompt</div><div class="ic31bank">'+IC31_BANK[t].map((x,i)=>'<button class="ic31b'+(D.bank===i?' on':'')+'" data-a="ic31Bank" data-v="'+i+'" aria-pressed="'+(D.bank===i)+'"><span>'+esc(ic31BankLabel(t,i))+'</span>'+(D.bank===i?svg('check','stroke-width="3"'):'')+'</button>').join('')+'</div>';
   if(t==='wyr'&&D.bank>=0) body+='';
  }
 } else {
  body+='<div class="tiny sub" style="margin:-2px 0 8px">Write your own question and labels. Keep it friendly, same rules as the rest of your profile.</div>';
 }
 const editLabels = D.mode==='custom' || (D.mode==='pick'&&D.bank>=0) || (t==='dates');
 if(editLabels){
  const custom=D.mode==='custom';
  if(t==='poll'){
   body+='<div class="ic31k">'+(custom?'Your question':'Question')+'</div>'+(custom?inp('q',d.q,'Ask a question',80,'Poll question'):'<div class="ic31ro">'+esc(d.q)+'</div>');
   body+='<div class="ic31k">Options</div>'+d.opts.map((o,i)=>'<div class="ic31opt"><span class="pnum">'+(i+1)+'</span>'+inp('opt'+i,o,'Option '+(i+1),40,'Option '+(i+1))+'</div>').join('');
   if(d.opts.length<3) body+='<button class="btn sec sm mt4" data-a="ic31AddOpt">Add an option</button>';
  } else if(t==='wyr'){
   if(custom){ body+='<div class="ic31k">Your question <span class="hint">optional</span></div>'+inp('q',d.q,'Would you rather...?',80,'Would You Rather question'); }
   body+='<div class="ic31k">Option A</div>'+inp('a',d.a,'Option A',50,'Option A')+'<div class="ic31k">Option B</div>'+inp('b',d.b,'Option B',50,'Option B');
  } else if(t==='ttl'){
   if(custom){ body+='<div class="ic31k">Your heading <span class="hint">optional</span></div>'+inp('q',d.q,'Two truths and a lie',80,'Two Truths heading'); }
   body+='<div class="ic31k">Three statements · tap the circle to mark the lie</div>'+d.items.map((o,i)=>'<div class="ic31opt"><button class="ic31rad'+(d.lie===i?' on':'')+'" data-a="ic31Lie" data-v="'+i+'" aria-pressed="'+(d.lie===i)+'" aria-label="Statement '+(i+1)+' is the lie">'+(d.lie===i?'Lie':'')+'</button>'+inp('it'+i,o,'Statement '+(i+1),60,'Statement '+(i+1))+'</div>').join('');
  } else if(t==='hot'){
   body+='<div class="ic31k">'+(custom?'Your hot take':'Hot Take')+'</div>'+(custom?inp('q',d.q,'Say your hot take',100,'Hot Take'):'<div class="ic31ro">“'+esc(d.q)+'”</div>');
   body+='<div class="tiny sub mt4">People answer with Agree, Disagree, or Debate me.</div>';
  } else if(t==='vibe'){
   body+='<div class="ic31k">'+(custom?'Your question':'Question')+'</div>'+(custom?inp('q',d.q,'How ... are you?',80,'Vibe Slider question'):'<div class="ic31ro">'+esc(d.q)+'</div>');
   body+='<div class="ic31two"><div><div class="ic31k">Label for 1</div>'+inp('lo',d.lo,'e.g. Mild',20,'Label for 1')+'</div><div><div class="ic31k">Label for 10</div>'+inp('hi',d.hi,'e.g. Fire',20,'Label for 10')+'</div></div>';
   body+='<div class="ic31k">Your number: <b id="ic31vn">'+d.pick+'</b>/10</div><input type="range" class="ic31range" min="1" max="10" step="1" value="'+d.pick+'" data-ic31range aria-label="Your number from 1 to 10">';
  } else if(t==='guess'){
   body+='<div class="ic31k">'+(custom?'Your question':'Question')+'</div>'+(custom?inp('q',d.q,'My #1 ...',80,'Guess My #1 question'):'<div class="ic31ro">'+esc(d.q)+'</div>');
   body+='<div class="ic31k">Three options · tap the circle to mark your #1</div>'+d.items.map((o,i)=>'<div class="ic31opt"><button class="ic31rad'+(d.top===i?' on':'')+'" data-a="ic31Top" data-v="'+i+'" aria-pressed="'+(d.top===i)+'" aria-label="Option '+(i+1)+' is my #1">'+(d.top===i?'#1':'')+'</button>'+inp('it'+i,o,'Option '+(i+1),40,'Option '+(i+1))+'</div>').join('');
  } else if(t==='dates'){
   const items=(d.items||[]).slice(); if(custom){ while(items.length<5 && (items.length===0||items[items.length-1])) items.push(''); }
   body+='<div class="ic31k">'+(custom?'Your date ideas':'Your date ideas (edit freely)')+'</div>'+items.slice(0,5).map((x,i)=>'<div class="ic31opt">'+inp('dt'+i,x,'A first date idea',100,'Date idea '+(i+1))+'</div>').join('');
   if(!custom){ const n=items.filter(Boolean).length; body+='<div class="tiny sub">'+n+' of 5 picked.</div>'; }
  }
 }
 const canSave=ic31Valid(t,d)==='';
 const sh=$('#layer .sheet');
 const html='<h2 class="hinfo">'+esc(IC31_NAME[t])+'</h2><p class="sub small" style="margin:2px 0 10px">Pick one from the list or write your own.</p>'+seg+'<div class="ic31body">'+body+'</div>'
  +'<button class="btn mt12" data-a="ic31Save"'+(canSave?'':' disabled')+'>Save card</button>'
  +(D.had&&t!=='poll'&&t!=='dates'?'<button class="btn quiet mt4" data-a="ic31Remove">Remove this card</button>':'')
  +(D.had&&(t==='poll'||t==='dates')?'<button class="btn quiet mt4" data-a="ic31Remove">Remove this card</button>':'')
  +'<button class="btn quiet" data-a="sheetclose">Cancel</button>';
 if(sh&&sh.classList.contains('ic31sheet')) sh.innerHTML='<div class="grab"></div>'+html;
 else { openSheet(html,{}); const s2=$('#layer .sheet'); if(s2) s2.classList.add('ic31sheet'); }
}
function ic31Valid(t,d){
 const f=x=>(x||'').trim();
 if(t==='poll'){ if(!f(d.q)) return 'question'; if((d.opts||[]).filter(f).length<2) return 'options'; }
 if(t==='wyr'){ if(!f(d.a)||!f(d.b)) return 'options'; }
 if(t==='ttl'){ if((d.items||[]).filter(f).length<3) return 'statements'; }
 if(t==='hot'){ if(!f(d.q)) return 'take'; }
 if(t=='vibe'){ if(!f(d.q)) return 'question'; }
 if(t==='guess'){ if(!f(d.q)) return 'question'; if((d.items||[]).filter(f).length<3) return 'options'; }
 if(t==='dates'){ if(!(d.items||[]).filter(f).length) return 'ideas'; }
 return '';
}
const ic31Refresh=()=>{ const a=document.activeElement; const key=a&&a.dataset&&a.dataset.in==='ic31'?a.dataset.v:null; const pos=key?a.selectionStart:0; ic31Sheet(); if(key){ const n=$('#layer [data-in=ic31][data-v="'+key+'"]'); if(n){ n.focus(); try{n.setSelectionRange(pos,pos);}catch(e){} } } };
ACT.ic31Open=t=>{ ic31Open(t); };
ACT.ic31Mode=m=>{ if(!ic31Draft) return; const D=ic31Draft;
 /* Leaving Write your own: remember the unsaved custom edits. Coming back: keep them only if nothing was picked on Pick one since; otherwise start from the current pick. */
 if(D.mode==='custom'&&m!=='custom'){ D.customSnap=clone(D.d); }
 if(m==='custom'&&D.mode!=='custom'&&D.customSnap&&!D.pickDirty){ D.d=clone(D.customSnap); }
 if(m==='custom') D.pickDirty=false;
 D.mode=m; ic31Sheet(); if(m==='custom'){ const f=$('#layer .ic31in'); if(f) setTimeout(()=>f.focus(),50); } };
ACT.ic31Bank=i=>{ const D=ic31Draft; if(!D) return; i=+i; D.pickDirty=true; const keepPick={}; if(D.t==='vibe') keepPick.pick=D.d.pick; D.bank=i; D.d=Object.assign(ic31FromBank(D.t,i),keepPick); ic31Sheet(); };
ACT.ic31BankDate=i=>{ const D=ic31Draft; if(!D) return; D.pickDirty=true; const x=IC31_BANK.dates[+i]; D.d.items=(D.d.items||[]).filter(Boolean); const k=D.d.items.indexOf(x); if(k>=0) D.d.items.splice(k,1); else { if(D.d.items.length>=5){ toast('Up to 5 date ideas.'); return; } D.d.items.push(x); } ic31Sheet(); };
ACT.ic31AddOpt=()=>{ const D=ic31Draft; if(!D||D.d.opts.length>=3) return; D.d.opts.push(''); ic31Sheet(); };
ACT.ic31Lie=i=>{ if(ic31Draft){ ic31Draft.d.lie=+i; ic31Sheet(); } };
ACT.ic31Top=i=>{ if(ic31Draft){ ic31Draft.d.top=+i; ic31Sheet(); } };
ACT.ic31Save=()=>{
 const D=ic31Draft; if(!D) return; const t=D.t, d=D.d; const f=x=>(x||'').trim();
 if(ic31Valid(t,d)){ toast('Fill in the card first.'); return; }
 ic31S(); let c={custom:D.mode==='custom'};
 if(t==='poll'){ c.q=f(d.q); c.opts=d.opts.map(f).filter(Boolean).slice(0,3); S.me.poll={q:c.q,opts:c.opts.slice()}; }
 else if(t==='wyr'){ c.q=f(d.q); c.a=f(d.a); c.b=f(d.b); }
 else if(t==='ttl'){ c.q=f(d.q); c.items=d.items.map(f); c.lie=+d.lie||0; }
 else if(t==='hot'){ c.q=f(d.q); }
 else if(t==='vibe'){ c.q=f(d.q); c.lo=f(d.lo)||'Low'; c.hi=f(d.hi)||'High'; c.pick=Math.min(10,Math.max(1,+d.pick||5)); }
 else if(t==='guess'){ c.q=f(d.q); c.items=d.items.map(f); c.top=+d.top||0; }
 else if(t==='dates'){ c.items=d.items.map(f).filter(Boolean).slice(0,5); S.me.dateIdeas=c.items.slice(); S.me.date=c.items[0]||''; }
 S.me.icards[t]=c; save(); ic31Draft=null; vibe(8);
 closeSheet(()=>{ render(); toast(IC31_NAME[t]+' card saved'); });
};
ACT.ic31Remove=()=>{ const D=ic31Draft; if(!D) return; ic31S(); const t=D.t; delete S.me.icards[t]; if(t==='poll'){ S.me.poll=null; S.me.icards.poll={removed:true}; } if(t==='dates'){ S.me.dateIdeas=[]; S.me.date=''; S.me.icards.dates={removed:true}; } save(); ic31Draft=null; closeSheet(()=>{ render(); toast(IC31_NAME[t]+' card removed'); }); };
document.addEventListener('input',e=>{
 const el=e.target; if(!el||!el.dataset) return;
 if(el.dataset.in==='ic31'&&ic31Draft){
  const f=el.dataset.v, v=el.value, d=ic31Draft.d;
  if(f==='q') d.q=v; else if(f==='a') d.a=v; else if(f==='b') d.b=v; else if(f==='lo') d.lo=v; else if(f==='hi') d.hi=v;
  else if(f.startsWith('opt')) d.opts[+f.slice(3)]=v;
  else if(f.startsWith('it')) d.items[+f.slice(2)]=v;
  else if(f.startsWith('dt')) { d.items=d.items||[]; d.items[+f.slice(2)]=v; }
  const b=$('#layer [data-a=ic31Save]'); if(b) b.disabled=!!ic31Valid(ic31Draft.t,d);
  if(ic31Draft.mode==='custom') ic31Draft.customSnap=clone(d); else ic31Draft.pickDirty=true;
 }
 if(el.matches&&el.matches('[data-ic31range]')&&ic31Draft){ ic31Draft.d.pick=+el.value; const n=document.getElementById('ic31vn'); if(n) n.textContent=el.value; }
});
/* keep legacy poll / date idea inputs in sync with saved cards */
document.addEventListener('change',e=>{ const el=e.target.closest&&e.target.closest('[data-in]'); if(!el) return; ic31S(); const k=el.dataset.in;
 if((k==='pollq'||k==='pollopt')&&S.me.icards.poll&&!S.me.icards.poll.removed&&S.me.poll) S.me.icards.poll=Object.assign({},S.me.icards.poll,{q:S.me.poll.q,opts:(S.me.poll.opts||[]).slice()});
 if(k==='dateIdea'&&S.me.icards.dates&&!S.me.icards.dates.removed) S.me.icards.dates=Object.assign({},S.me.icards.dates,{items:(S.me.dateIdeas||[]).filter(x=>x&&x.trim())});
 if(k==='pollq'||k==='pollopt'||k==='dateIdea') save();
});
const _clearPoll31=ACT.clearPoll; ACT.clearPoll=()=>{ ic31S(); S.me.icards.poll={removed:true}; _clearPoll31(); };
const _addPoll31=ACT.addPoll; ACT.addPoll=()=>{ ic31S(); delete S.me.icards.poll; _addPoll31(); };

function ic31EditorCard(){
 ic31S();
 const rows=IC31_TYPES.map(([t,name,sub])=>{ const c=ic31Get(t); const ok=c&&!c.removed;
  return '<div class="ic31row'+(ok?' has':'')+'" data-ic31="'+t+'"><span class="ic31meta"><b>'+esc(name)+'</b><span>'+esc(ok?ic31Summary(t,c):sub)+'</span>'+(ok&&c.custom?'<em class="ic31tag">Your own</em>':'')+'</span><button class="btn '+(ok?'sec ':'')+'sm" data-a="ic31Open" data-v="'+t+'">'+(ok?'Edit':'Add')+'</button></div>';
 }).join('');
 return '<div class="fcard ic31card" id="ic31editor"><div class="fl">Interactive cards <span class="hint">pick one or write your own</span></div><div class="sub small" style="margin:-4px 0 8px">Add cards people can answer when they like you. For each one, choose a built-in prompt or write your own question and labels.</div>'+rows+'</div>';
}
const _edit31=SCR.edit;
SCR.edit=(a)=>{
 const out=_edit31(a); if(!out||!out.html) return out;
 if(!a[0]){
  const row='<button class="secrow ic31entry" data-a="go" data-v="#/edit/addons"><span class="ic">'+svg('spark')+'</span><span class="t"><b>Interactive cards</b><span>Poll, Would You Rather, Two Truths and a Lie, Hot Take, Vibe Slider, Guess My #1, Date ideas</span></span>'+svg('chev','style="width:16px;color:#aaa6bf"')+'</button>';
  out.html=out.html.replace('<button class="secrow" data-a="go" data-v="#/edit/order"', row+'<button class="secrow" data-a="go" data-v="#/edit/order"');
 } else if(a[0]==='addons'){
  out.html=out.html.replace('<button class="btn mt12" data-a="back" data-v="#/edit">Done</button>', ic31EditorCard()+'<button class="btn mt12" data-a="back" data-v="#/edit">Done</button>');
 }
 return out;
};

/* ----- render my saved interactive cards on my preview ----- */
function ic31MeCard(t){
 const c=ic31Get(t); if(!c||c.removed) return '';
 const foot='<div class="tiny sub mt4">How people see your card. They answer it when they like you.</div>';
 if(t==='wyr') return '<section class="psec icard wyr" data-ic="wyr" data-mine="1"><div class="ick">Would You Rather</div>'+(c.q&&c.q.toLowerCase()!=='would you rather'&&c.q.toLowerCase()!=='would you rather...'?'<div class="icsub">'+esc(c.q)+'</div>':'')+'<div class="wyrrow"><div class="wyro"><span class="wyrl">A</span><span>'+esc(c.a)+'</span></div><span class="wyror">or</span><div class="wyro"><span class="wyrl">B</span><span>'+esc(c.b)+'</span></div></div>'+foot+'</section>';
 if(t==='ttl') return '<section class="psec icard ttl" data-ic="ttl" data-mine="1"><div class="ick">'+esc(c.q||'Two truths and a lie')+'</div><div class="icsub">People tap the one they think is the lie. It reveals when you match.</div>'+(c.items||[]).map((o,i)=>'<div class="ttlo'+(i===c.lie?' reveal':'')+'"><span class="sp">'+esc(o)+'</span>'+(i===c.lie?'<span class="ictag">Your lie</span>':'')+'</div>').join('')+'</section>';
 if(t==='hot') return '<section class="psec icard hot" data-ic="hot" data-mine="1"><div class="ick">Hot take</div><div class="hotq">“'+esc(c.q)+'”</div><div class="hotrow"><span class="hoto">Agree</span><span class="hoto">Disagree</span><span class="hoto">Debate me</span></div></section>';
 if(t==='vibe'){ const pct=((+c.pick||5)-1)/9*100; return '<section class="psec icard vibe" data-ic="vibe" data-mine="1"><div class="vibeh"><div class="ick">1-10 Vibe Slider</div><span class="viben on">'+c.pick+'<small>/10</small></span></div><div class="vibeq">“'+esc(c.q)+'”</div><div class="vibewrap"><input type="range" class="vibeslider" min="1" max="10" step="1" value="'+c.pick+'" style="--p:'+pct+'%" aria-label="Your number" disabled></div><div class="vibelabels"><span>1 = '+esc(c.lo)+'</span><span>10 = '+esc(c.hi)+'</span></div><div class="tiny sub mt4">Your number: '+c.pick+'/10. People slide to theirs and see how close they landed.</div></section>'; }
 if(t==='guess') return '<section class="psec icard guess" data-ic="guess" data-mine="1"><div class="ick">Guess my #1</div><div class="icsub">'+esc(c.q)+'</div>'+(c.items||[]).map((o,i)=>'<div class="ttlo'+(i===c.top?' reveal':'')+'"><span class="sp">'+esc(o)+'</span>'+(i===c.top?'<span class="ictag">Your #1</span>':'')+'</div>').join('')+'<div class="tiny sub mt4">Your #1 stays secret until you match.</div></section>';
 return '';
}
function ic31MeDates(){
 const c=ic31Get('dates');
 if(c&&c.removed) return '';
 if(c&&c.custom!==undefined&&S.me.icards.dates){ const ideas=(c.items||[]).filter(Boolean); if(!ideas.length) return ''; return '<section class="psec dcard icard" data-ic="date" data-mine="1">'+sech('📍','Date ideas')+'<ul class="dlist pick">'+ideas.map(x=>'<li><div class="dopt"><span class="sp">'+esc(x)+'</span></div></li>').join('')+'</ul><div class="tiny sub mt4">People pick the one they would like to do.</div></section>'; }
 return ideaList(null,true);
}
const _profileBody31=profileBody;
profileBody=function(p,isMe){
 const html=_profileBody31(p,isMe);
 if(!isMe) return html;
 ic31S();
 const tpl=document.createElement('template'); tpl.innerHTML=html;
 const root=tpl.content;
 const pollC=ic31Get('poll');
 const oldPoll=root.querySelector('section.pollc');
 if(pollC&&pollC.removed&&oldPoll) oldPoll.remove();
 const anchorPoll=root.querySelector('section.pollc');
 const extra=['wyr','ttl','hot','vibe','guess'].map(ic31MeCard).filter(Boolean).join('');
 if(extra){ const t=document.createElement('template'); t.innerHTML=extra; if(anchorPoll) anchorPoll.after(t.content); else { const plan=root.querySelector('section.planc'); if(plan) plan.before(t.content); else root.appendChild(t.content); } }
 const oldD=root.querySelector('section.dcard');
 if(oldD){ const t=document.createElement('template'); t.innerHTML=ic31MeDates(); oldD.replaceWith(t.content); }
 const d=document.createElement('div'); d.appendChild(tpl.content); return d.innerHTML;
};
/* Me tab: quick link + summary of interactive cards */
const _me31=SCR.me;
SCR.me=(a)=>{
 const out=_me31(a); if(!out||!out.html||(a&&a[0])) return out;
 ic31S();
 const n=IC31_TYPES.filter(([t])=>{ const c=ic31Get(t); return c&&!c.removed; }).length;
 const row='<button class="li ic31meli" data-a="go" data-v="#/edit/addons"><span class="t">Interactive cards<span class="s">'+n+' of 7 added · pick one or write your own</span></span>'+svg('chev','class="chev"')+'</button>';
 const anchor='<div class="list">';
 const i=out.html.indexOf(anchor);
 if(i>=0) out.html=out.html.slice(0,i+anchor.length)+row+out.html.slice(i+anchor.length);
 return out;
};

/* ---------- 4. Playable chat games ---------- */
const G31_ALL=Object.keys(GAMES29);
const g31rnd=(seed)=>{ let s=seed>>>0||7; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; };
const g31hash=s=>{ let h=2166136261; for(const ch of String(s)){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; };
const g31pick=(arr,r)=>arr[Math.floor(r()*arr.length)];
const g31msg=(id,i)=>(S.chats[id]||[])[i];
const g31keep=fn=>{ const m=$('#msgs'); const y=m?m.scrollTop:0; fn(); const m2=$('#msgs'); if(m2) m2.scrollTop=y; };
const g31later=(id,i,ms,fn)=>{ setTimeout(()=>{ const m=g31msg(id,i); if(!m||m.k!=='gp'||!m.st) return; fn(m.st,m); save(); if(curRoute().name==='chat'&&curRoute().args[0]===id) g31keep(()=>refreshMsgs(id)); },ms); };

/* content (flirty but never explicit) */
const G31_Q21=['What does your perfect Sunday look like?','Beach or mountains?','What song always gets you dancing?','Coffee date or dinner date?','What is your go-to comfort food?','Early bird or night owl?','What is a small thing that makes your day?','Dogs, cats, or both?','What is your favorite way to spend a day off?','Sweet or savory snacks?','What is the best trip you have taken?','Texting or calling?','What is a talent you wish you had?','What is your karaoke go-to?','Cook at home or eat out?','What show could you rewatch forever?','Summer or winter?','What is your love language?','Big party or small get-together?','What is something on your bucket list?','What makes you laugh every time?'];
const G31_Q21_OPTS=[['Slow morning, good food, no alarms','Out exploring somewhere new','Friends, games, and laughs'],['Beach','Mountains','Both, honestly'],['Old school R&B','Pop','Hip-hop','Anything with a good beat'],['Coffee date','Dinner date','Something active'],['Mac and cheese','Pizza','Tacos','Soup and bread'],['Early bird','Night owl','Depends on the day'],['A sweet text','Sunshine','Good coffee','A hug'],['Dogs','Cats','Both'],['Sleeping in','A hobby project','Time with family','Outdoors'],['Sweet','Savory','Both'],['Somewhere warm','A big city','A road trip','Right here at home'],['Texting','Calling','Voice notes'],['Singing','Dancing','Cooking like a chef','Speaking another language'],['A power ballad','A throwback jam','I just cheer from the crowd'],['Cook at home','Eat out','Takeout on the couch'],['A comedy','A drama','A reality show'],['Summer','Winter','Fall'],['Quality time','Words','Acts of service','Gifts'],['Big party','Small get-together','Just us two'],['See the northern lights','Learn to surf','Visit another country','Write a book'],['My friends','A funny movie','My own jokes','Cute animal videos']];
const G31_NHIE=['Never have I ever sung karaoke in front of strangers.','Never have I ever traveled somewhere on a whim.','Never have I ever stayed up all night talking.','Never have I ever cooked a meal for someone I liked.','Never have I ever gone dancing on a weeknight.','Never have I ever sent a text to the wrong person.','Never have I ever tried food so spicy I regretted it.','Never have I ever written someone a love letter.'];
const G31_TRIVIA=[
 ['Which planet is known as the Red Planet?',['Venus','Mars','Jupiter','Mercury'],1],
 ['How many strings does a standard guitar have?',['4','5','6','7'],2],
 ['What is the largest ocean on Earth?',['Atlantic','Indian','Arctic','Pacific'],3],
 ['Which city is nicknamed the Motor City?',['Detroit','Chicago','Cleveland','Pittsburgh'],0],
 ['What is the tallest animal in the world?',['Elephant','Giraffe','Moose','Camel'],1],
 ['How many sides does a hexagon have?',['5','6','7','8'],1],
 ['Which fruit is known for having its seeds on the outside?',['Strawberry','Apple','Grape','Peach'],0],
 ['What do bees collect to make honey?',['Water','Nectar','Leaves','Pollen only'],1]];
const G31_TOPICS=['General','Music','Food','Travel'];
const G31_DRAW=[['sun','a sun'],['house','a house'],['heart','a heart'],['star','a star'],['tree','a tree'],['smiley','a smiley face']];
const G31_SEAT=['What is your idea of a perfect first date?','What is one thing you are really proud of?','What does a great Sunday look like for you?','What song describes your life right now?','What is a small kindness you never forget?','If you could have dinner with anyone, who would it be?'];
const G31_SEAT_THEM=['Something simple, good food and easy conversation.','Raising a kind, funny kid.','Pancakes, a long walk, and zero alarms.','Something upbeat with a great bass line.'];
const G31_WORDS=['SMILE','HEART','DANCE','BEACH','MUSIC','PIZZA','SUNNY','CANDY','PEACH','HONEY','SPARK','BLOOM','CHARM','LUCKY','DREAM','BRAVE','SWEET','LAUGH','PARTY','MOVIE'];
const G31_FS=5; /* Fleet Strike grid size */

function g31New(g,id,seed){
 const r=g31rnd(seed); const p=P(id);
 const st={g,ph:'play',seed};
 if(g==='q21'||g==='nhie'){ const n=g==='q21'?21:G31_NHIE.length; Object.assign(st,{i:0,n,mine:[],theirs:Array.from({length:n},()=>g==='q21'?Math.floor(r()*G31_Q21_OPTS[0].length):Math.floor(r()*2)),done:false}); if(g==='q21') st.theirs=st.theirs.map((x,k)=>Math.floor(r()*G31_Q21_OPTS[k].length)); }
 if(g==='trivia'){ const idx=[0,1,2,3,4,5,6,7].sort(()=>r()-0.5).slice(0,5); Object.assign(st,{ph:'topic',topic:null,qs:idx,i:0,my:0,their:0,picked:null,theirPick:null,res:idx.map(()=>r()<0.6)}); }
 if(g==='draw'){ const mine=Math.floor(r()*G31_DRAW.length); let theirs=Math.floor(r()*G31_DRAW.length); if(theirs===mine) theirs=(theirs+1)%G31_DRAW.length; Object.assign(st,{ph:'draw',round:1,word:mine,theirWord:theirs,strokes:[],myScore:0,theirScore:0,theirGuess:null,myGuess:null}); }
 if(g==='hotseat'){ const qs=G31_SEAT.slice().sort(()=>r()-0.5); Object.assign(st,{qs,i:0,turn:'me',skips:1,theirSkips:1,ans:[],done:false}); }
 if(g==='four'){ Object.assign(st,{b:Array(42).fill(0),turn:'me',win:null,line:[],last:null}); }
 if(g==='word'){ const w=g31pick(G31_WORDS,r); Object.assign(st,{w,rows:[],cur:'',theirTries:2+Math.floor(r()*4),done:false,won:false}); }
 if(g==='dots'){ Object.assign(st,{h:Array(12).fill(0),v:Array(12).fill(0),box:Array(9).fill(0),turn:'me',my:0,their:0}); }
 if(g==='fleet'){ Object.assign(st,{ph:'place',ships:[3,2,2],placed:[],dir:'h',sel:0,myShots:Array(25).fill(0),theirShots:Array(25).fill(0),theirShips:[],turn:'me',winner:null}); }
 if(g==='sttt'){ Object.assign(st,{b:Array(81).fill(0),mini:Array(9).fill(0),active:-1,turn:'me',win:0,line:[]}); }
 if(g==='chess'){ Object.assign(st,{b:g31ckInit(),turn:'me',sel:null,win:0,mustCont:null}); }
 return st;
}
function g31Start(id,g){
 const p=P(id); const seed=g31hash(id+g+Date.now()+Math.random());
 (S.chats[id]=S.chats[id]||[]).push({f:'me',k:'gp',g,at:timeNow(),st:g31New(g,id,seed)});
}

/* ---- board helpers ---- */
const G31_DIRS=[[0,1],[1,0],[1,1],[1,-1]];
function g31FourCheck(b){
 for(let rr=0;rr<6;rr++) for(let c=0;c<7;c++){ const v=b[rr*7+c]; if(!v) continue;
  for(const [dr,dc] of G31_DIRS){ const line=[rr*7+c]; for(let k=1;k<4;k++){ const r2=rr+dr*k,c2=c+dc*k; if(r2<0||r2>5||c2<0||c2>6||b[r2*7+c2]!==v) break; line.push(r2*7+c2); } if(line.length===4) return {w:v,line}; } }
 if(b.every(x=>x)) return {w:'draw',line:[]};
 return null;
}
const g31DropRow=(b,c)=>{ for(let rr=5;rr>=0;rr--) if(!b[rr*7+c]) return rr; return -1; };
function g31FourAI(b){
 const cols=[3,2,4,1,5,0,6].filter(c=>g31DropRow(b,c)>=0);
 for(const who of [2,1]) for(const c of cols){ const rr=g31DropRow(b,c); const t=b.slice(); t[rr*7+c]=who; const w=g31FourCheck(t); if(w&&w.w===who) return c; }
 /* avoid giving me a win */
 const safe=cols.filter(c=>{ const rr=g31DropRow(b,c); const t=b.slice(); t[rr*7+c]=2; if(rr>0){ t[(rr-1)*7+c]=1; const w=g31FourCheck(t); if(w&&w.w===1) return false; } return true; });
 const pool=safe.length?safe:cols; return pool[Math.floor(Math.random()*Math.min(3,pool.length))];
}
/* dots & boxes: h edges index r*3+c (rows 0..3 of 3 edges), v edges index r*4+c */
const g31BoxEdges=k=>{ const r=Math.floor(k/3), c=k%3; return [['h',r*3+c],['h',(r+1)*3+c],['v',r*4+c],['v',r*4+c+1]]; };
const g31EdgeBoxes=(t,i)=>{ const out=[]; for(let k=0;k<9;k++) if(g31BoxEdges(k).some(([tt,ii])=>tt===t&&ii===i)) out.push(k); return out; };
const g31BoxCount=(st,k)=>g31BoxEdges(k).filter(([t,i])=>st[t][i]).length;
function g31DotsAI(st){
 const free=[]; for(let i=0;i<12;i++){ if(!st.h[i]) free.push(['h',i]); if(!st.v[i]) free.push(['v',i]); }
 const closes=free.filter(([t,i])=>g31EdgeBoxes(t,i).some(k=>g31BoxCount(st,k)===3));
 if(closes.length) return closes[0];
 const safe=free.filter(([t,i])=>g31EdgeBoxes(t,i).every(k=>g31BoxCount(st,k)<2));
 const pool=safe.length?safe:free; return pool[Math.floor(Math.random()*pool.length)];
}
function g31DotsApply(st,t,i,who){
 if(st[t][i]) return false; st[t][i]=who; let got=0;
 g31EdgeBoxes(t,i).forEach(k=>{ if(!st.box[k]&&g31BoxCount(st,k)===4){ st.box[k]=who; got++; } });
 if(who===1) st.my+=got; else st.their+=got;
 return got>0;
}
const g31DotsDone=st=>st.box.every(x=>x);
/* super tic-tac-toe */
const G31_L3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function g31Line3(get){ for(const l of G31_L3){ const a=get(l[0]); if(a&&a===get(l[1])&&a===get(l[2])) return {w:a,line:l}; } return null; }
function g31StttCell(st,b,c){
 const res=g31Line3(k=>st.b[b*9+k]); if(res){ st.mini[b]=res.w; return; }
 if(Array.from({length:9},(_,k)=>st.b[b*9+k]).every(x=>x)) st.mini[b]=3;
}
function g31StttWin(st){ const r=g31Line3(k=>st.mini[k]===3?0:st.mini[k]); if(r) return r; if(st.mini.every(x=>x)) return {w:3,line:[]}; return null; }
const g31StttLegal=(st)=>{ const out=[]; for(let b=0;b<9;b++){ if(st.mini[b]) continue; if(st.active>=0&&st.active!==b) continue; for(let c=0;c<9;c++) if(!st.b[b*9+c]) out.push([b,c]); } return out; };
function g31StttPlace(st,b,c,who){ st.b[b*9+c]=who; g31StttCell(st,b,c); st.active=st.mini[c]?-1:c; const w=g31StttWin(st); if(w){ st.win=w.w; st.line=w.line; } }
function g31StttAI(st){
 const L=g31StttLegal(st); if(!L.length) return null;
 for(const who of [2,1]) for(const [b,c] of L){ const t=clone(st); g31StttPlace(t,b,c,who); if(t.mini[b]===who){ const w=who===2||t.win===1; if(w) return [b,c]; } }
 const mid=L.filter(([b,c])=>c===4); if(mid.length&&Math.random()<0.6) return mid[0];
 return L[Math.floor(Math.random()*L.length)];
}
/* checkers (you are dark, move up; kings move both ways) */
function g31ckInit(){ const b=Array(64).fill(0); for(let r=0;r<8;r++) for(let c=0;c<8;c++){ if((r+c)%2===1){ if(r<3) b[r*8+c]=-1; if(r>4) b[r*8+c]=1; } } return b; }
const g31ckSide=v=>v>0?1:v<0?2:0;
function g31ckDirs(v){ const k=Math.abs(v)===2; if(k) return [[-1,-1],[-1,1],[1,-1],[1,1]]; return v>0?[[-1,-1],[-1,1]]:[[1,-1],[1,1]]; }
function g31ckMovesFrom(b,i,onlyJumps){
 const v=b[i]; if(!v) return []; const r=Math.floor(i/8), c=i%8; const out=[];
 for(const [dr,dc] of g31ckDirs(v)){
  const r1=r+dr,c1=c+dc; if(r1<0||r1>7||c1<0||c1>7) continue; const j=r1*8+c1;
  if(!b[j]){ if(!onlyJumps) out.push({to:j,cap:null}); }
  else if(g31ckSide(b[j])!==g31ckSide(v)){ const r2=r+2*dr,c2=c+2*dc; if(r2<0||r2>7||c2<0||c2>7) continue; const k=r2*8+c2; if(!b[k]) out.push({to:k,cap:j}); }
 }
 return out;
}
function g31ckAll(b,side,onlyFrom){
 const jumps=[], steps=[];
 for(let i=0;i<64;i++){ if(g31ckSide(b[i])!==side) continue; if(onlyFrom!=null&&i!==onlyFrom) continue; g31ckMovesFrom(b,i,onlyFrom!=null).forEach(m=>{ (m.cap!=null?jumps:steps).push(Object.assign({from:i},m)); }); }
 return jumps.length?jumps:steps;
}
function g31ckApply(st,m){
 const b=st.b; let v=b[m.from]; b[m.from]=0; if(m.cap!=null) b[m.cap]=0; const r=Math.floor(m.to/8);
 if(v===1&&r===0) v=2; if(v===-1&&r===7) v=-2; b[m.to]=v;
 const side=g31ckSide(v);
 if(m.cap!=null){ const more=g31ckMovesFrom(b,m.to,true).filter(x=>x.cap!=null); if(more.length){ return {cont:m.to}; } }
 return {cont:null};
}
function g31ckEnd(st){ if(!g31ckAll(st.b,1).length) return 2; if(!g31ckAll(st.b,2).length) return 1; if(!st.b.some(x=>x>0)) return 2; if(!st.b.some(x=>x<0)) return 1; return 0; }
function g31ckAI(st){ const ms=g31ckAll(st.b,2,st.aiCont); if(!ms.length) return null; const caps=ms.filter(m=>m.cap!=null); const pool=caps.length?caps:ms; return pool[Math.floor(Math.random()*pool.length)]; }
/* fleet strike */
function g31FleetPlace(len,dir,start,taken){ const r=Math.floor(start/G31_FS), c=start%G31_FS; const cells=[]; for(let k=0;k<len;k++){ const rr=r+(dir==='v'?k:0), cc=c+(dir==='h'?k:0); if(rr>=G31_FS||cc>=G31_FS) return null; const i=rr*G31_FS+cc; if(taken.has(i)) return null; cells.push(i); } return cells; }
function g31FleetRandom(r){ const ships=[3,2,2], placed=[], taken=new Set(); for(const len of ships){ let ok=null, tries=0; while(!ok&&tries++<200){ const dir=r()<0.5?'h':'v'; ok=g31FleetPlace(len,dir,Math.floor(r()*25),taken); } ok=ok||[]; ok.forEach(i=>taken.add(i)); placed.push(ok); } return placed; }
/* word duel */
function g31WordScore(guess,w){ const res=Array(5).fill('x'), left={}; for(let i=0;i<5;i++){ if(guess[i]===w[i]) res[i]='g'; else left[w[i]]=(left[w[i]]||0)+1; } for(let i=0;i<5;i++){ if(res[i]==='g') continue; if(left[guess[i]]){ res[i]='y'; left[guess[i]]--; } } return res; }

/* ---- rendering ---- */
const g31btn=(label,a,v,cls='')=>'<button class="gpb '+cls+'" data-a="'+a+'" data-v="'+v+'">'+label+'</button>';
function g31Head(id,m,status){ const g=GAMES29[m.g]; return '<div class="gch">'+svg(g.ic)+'<b>'+esc(g.name)+'</b><span class="gcst'+(m.st.ph==='over'||m.st.done?' done':'')+'">'+esc(status)+'</span></div>'; }
function g31Foot(id,i,extra=''){ return '<div class="gpfoot">'+extra+'<button class="gplink" data-a="gpReset" data-v="'+id+'|'+i+'">Restart</button><button class="gplink" data-a="gpEnd" data-v="'+id+'|'+i+'">End game</button></div>'; }
function g31TurnTxt(st,p){ return st.turn==='me'?'Your turn':st.turn==='them'?p.name+' is thinking…':''; }

function gpCard(id,idx,m){
 const st=m.st, g=m.g, p=P(id); if(!st||!GAMES29[g]) return '';
 const V=x=>id+'|'+idx+(x!=null?'|'+x:'');
 let status='', body='';
 if(g==='q21'||g==='nhie'){
  const isQ=g==='q21';
  if(!st.done){
   status='Question '+(st.i+1)+' of '+st.n;
   const q=isQ?G31_Q21[st.i]:G31_NHIE[st.i];
   const opts=isQ?G31_Q21_OPTS[st.i]:['I have','Never'];
   body='<div class="gpq">'+esc(q)+'</div><div class="gpopts'+(isQ?'':' two')+'">'+opts.map((o,k)=>g31btn(esc(o),'gpAns',V(k))).join('')+'</div><div class="gpdots">'+Array.from({length:st.n},(_,k)=>'<i class="'+(k<st.i?'on':k===st.i?'cur':'')+'"></i>').join('')+'</div><div class="tiny sub mt4">Answers stay hidden until you both finish, then you see them side by side.</div>';
  } else {
   let match=0; st.mine.forEach((a,k)=>{ if(a===st.theirs[k]) match++; });
   status='Results';
   body='<div class="gpresult">'+svg('spark')+'You matched on <b>'+match+' of '+st.n+'</b></div><div class="gpcmp"><div class="gpcmph"><span></span><b>You</b><b>'+esc(p.name)+'</b></div>'+st.mine.map((a,k)=>{ const lab=x=>isQ?G31_Q21_OPTS[k][x]:(x===0?'I have':'Never'); return '<div class="gpcmpr'+(a===st.theirs[k]?' same':'')+'"><span>'+(k+1)+'. '+esc(isQ?G31_Q21[k]:G31_NHIE[k].replace('Never have I ever ','').replace(/\.$/,''))+'</span><b>'+esc(lab(a))+'</b><b>'+esc(lab(st.theirs[k]))+'</b></div>'; }).join('')+'</div>';
  }
 }
 else if(g==='trivia'){
  if(st.ph==='topic'){ status='5 questions'; body='<div class="gpq">Pick a topic for 5 quick questions</div><div class="gpopts two">'+G31_TOPICS.map((t,k)=>g31btn(esc(t),'gpTriviaTopic',V(k))).join('')+'</div>'; }
  else if(st.ph==='over'){ status='Final'; const r=st.my>st.their?'You win! 🎉':st.my<st.their?esc(p.name)+' wins this one':'It is a tie!'; body='<div class="gpresult">'+r+'</div><div class="gpscore"><span>You <b>'+st.my+'</b></span><span>'+esc(p.name)+' <b>'+st.their+'</b></span></div>'; }
  else {
   const [q,opts,ans]=G31_TRIVIA[st.qs[st.i]]; status='Question '+(st.i+1)+' of 5';
   body='<div class="gpscore sm"><span>You <b>'+st.my+'</b></span><span>'+esc(st.topic)+'</span><span>'+esc(p.name)+' <b>'+st.their+'</b></span></div><div class="gpq">'+esc(q)+'</div><div class="gpopts">'+opts.map((o,k)=>{ let cls=''; if(st.picked!=null){ if(k===ans) cls='good'; else if(k===st.picked) cls='bad'; } return g31btn(esc(o),'gpTriviaAns',V(k),cls); }).join('')+'</div>';
   if(st.picked!=null) body+='<div class="tiny sub mt4">'+esc(p.name)+' answered: '+esc(opts[st.theirPick])+(st.theirPick===ans?' ✓':' ✗')+'</div>'+g31btn(st.i<4?'Next question':'See results','gpTriviaNext',V(),'pri mt8');
  }
 }
 else if(g==='draw'){
  const words=G31_DRAW;
  body='<div class="gpscore sm"><span>You <b>'+st.myScore+'</b></span><span>Round '+st.round+' of 2</span><span>'+esc(p.name)+' <b>'+st.theirScore+'</b></span></div>';
  if(st.ph==='draw'){ status='Your turn to draw'; body+='<div class="gpq">Draw: <b>'+esc(words[st.word][1])+'</b></div><canvas class="gpcanvas" id="gpc-'+idx+'" data-gid="'+id+'" data-gi="'+idx+'" width="320" height="220" aria-label="Drawing canvas"></canvas><div class="gpdrawtools"><button class="gplink" data-a="gpDrawClear" data-v="'+V()+'">Clear</button>'+g31btn('Done drawing','gpDrawDone',V(),'pri sm')+'</div>'; }
  else if(st.ph==='theirGuess'){ status=esc(p.name)+' is guessing…'; body+='<canvas class="gpcanvas locked" id="gpc-'+idx+'" data-gid="'+id+'" data-gi="'+idx+'" width="320" height="220"></canvas>'; }
  else if(st.ph==='guess'){ status='Your turn to guess'; body+='<div class="gpq">What did '+esc(p.name)+' draw?</div><canvas class="gpcanvas locked" id="gpc-'+idx+'" data-gid="'+id+'" data-gi="'+idx+'" data-their="1" width="320" height="220"></canvas><div class="gpopts two">'+words.map((w,k)=>g31btn(esc(w[1]),'gpDrawGuess',V(k))).join('')+'</div>'; }
  else { status='Final'; const r=st.myScore>st.theirScore?'You win! 🎉':st.myScore<st.theirScore?esc(p.name)+' wins this one':'It is a tie!'; body='<div class="gpresult">'+r+'</div>'+(st.myGuess!=null?'<div class="tiny sub center">'+esc(p.name)+' drew '+esc(words[st.theirWord][1])+'. You guessed '+esc(words[st.myGuess][1])+'.</div>':''); }
 }
 else if(g==='hotseat'){
  if(st.done){ status='Done'; body='<div class="gpresult">Hot Seat finished!</div>'+st.ans.map(a=>'<div class="gphs"><span class="tiny sub">'+(a.who==='me'?'You':esc(p.name))+' · '+esc(a.q)+'</span><b>'+esc(a.a)+'</b></div>').join(''); }
  else {
   const q=st.qs[st.i%st.qs.length];
   status=st.turn==='me'?'Your turn':'Waiting for '+p.name;
   body='<div class="gpq">'+esc(q)+'</div>';
   if(st.turn==='me') body+='<div class="gphsin"><input type="text" class="gpin" id="gphs-'+idx+'" maxlength="120" placeholder="Your honest answer" aria-label="Your answer"><button class="gpb pri sm" data-a="gpSeatSend" data-v="'+V()+'">Send</button></div>'+(st.skips?'<button class="gplink" data-a="gpSeatSkip" data-v="'+V()+'">Use my Skip card (1 left)</button>':'<div class="tiny sub">Skip card used.</div>');
   else body+='<div class="typing" aria-label="typing"><i></i><i></i><i></i></div>';
   if(st.ans.length) body+=st.ans.map(a=>'<div class="gphs"><span class="tiny sub">'+(a.who==='me'?'You':esc(p.name))+' · '+esc(a.q)+'</span><b>'+esc(a.a)+'</b></div>').join('');
   body+='<div class="tiny sub mt4">'+Math.min(st.ans.length+1,6)+' of 6 · 3 questions each</div>';
  }
 }
 else if(g==='four'){
  const over=!!st.win;
  status=over?(st.win==='draw'?'Draw':st.win===1?'You won!':p.name+' won'):st.turn==='me'?'Your turn':p.name+'’s turn';
  body='<div class="g4" role="grid" aria-label="Four in a Row board">'+Array.from({length:7},(_,c)=>'<button class="g4col" data-a="gpFour" data-v="'+V(c)+'" aria-label="Drop a disc in column '+(c+1)+'"'+(over||st.turn!=='me'?' disabled':'')+'>'+Array.from({length:6},(_,r)=>{ const v=st.b[r*7+c]; const k=r*7+c; return '<span class="g4c'+(v===1?' me':v===2?' them':'')+(st.line.includes(k)?' win':'')+(st.last===k?' last':'')+'"></span>'; }).join('')+'</button>').join('')+'</div>';
  body+='<div class="gplegend"><span><i class="me"></i>You</span><span><i class="them"></i>'+esc(p.name)+'</span></div>';
  if(over) body+='<div class="gpresult">'+(st.win==='draw'?'It is a draw!':st.win===1?'Four in a row! You win 🎉':'Four in a row for '+esc(p.name)+'.')+'</div>'+g31btn('Play again','gpReset',V(),'pri');
  else body+='<div class="tiny sub center mt4">'+(st.turn==='me'?'Tap a column to drop your disc.':'')+'</div>';
 }
 else if(g==='word'){
  status=st.done?(st.won?(st.rows.length<=st.theirTries?'You won!':'Done'):'Done'):'Try '+(st.rows.length+1)+' of 6';
  body='<div class="gpwgrid">'+Array.from({length:6},(_,r)=>{ const row=st.rows[r]; const cur=r===st.rows.length&&!st.done?st.cur:''; return '<div class="gpwrow">'+Array.from({length:5},(_,c)=>{ if(row) return '<span class="gpwc '+row.s[c]+'">'+row.g[c]+'</span>'; const ch=cur[c]||''; return '<span class="gpwc'+(ch?' f':'')+'">'+ch+'</span>'; }).join('')+'</div>'; }).join('')+'</div>';
  if(!st.done){ const key=(k,cls='')=>'<button class="gpk '+cls+'" data-a="gpWordKey" data-v="'+V(k)+'" aria-label="'+(k==='<'?'Delete':k==='>'?'Enter':k)+'">'+(k==='<'?'⌫':k==='>'?'Enter':k)+'</button>';
   const used={}; st.rows.forEach(r=>r.g.split('').forEach((ch,c)=>{ const s=r.s[c]; if(used[ch]!=='g') used[ch]=s; }));
   body+='<div class="gpkeys">'+['QWERTYUIOP','ASDFGHJKL','>ZXCVBNM<'].map(row=>' '+'<div class="gpkrow">'+row.split('').map(k=>key(k,(k==='<'||k==='>'?'wide ':'')+(used[k]||''))).join('')+'</div>').join('')+'</div>';
  } else {
   const mine=st.won?st.rows.length:7;
   body+='<div class="gpresult">'+(mine<st.theirTries?'You win! 🎉':mine>st.theirTries?esc(p.name)+' wins this one':'It is a tie!')+'</div><div class="tiny sub center">The word was <b>'+st.w+'</b>. You: '+(st.won?st.rows.length+' tries':'not solved')+' · '+esc(p.name)+': '+st.theirTries+' tries.</div>';
  }
 }
 else if(g==='dots'){
  const over=g31DotsDone(st);
  status=over?(st.my>st.their?'You won!':st.my<st.their?p.name+' won':'Draw'):st.turn==='me'?'Your turn':p.name+'’s turn';
  let h='<div class="gpdotsb" role="grid" aria-label="Dots and Boxes">';
  for(let r=0;r<4;r++){
   h+='<div class="gpdrow">'; for(let c=0;c<4;c++){ h+='<i class="gpdot"></i>'; if(c<3){ const k=r*3+c; h+='<button class="gphe'+(st.h[k]?' on'+(st.h[k]===2?' t':''):'')+'" data-a="gpDots" data-v="'+V('h'+k)+'" aria-label="Draw line"'+(st.h[k]||over||st.turn!=='me'?' disabled':'')+'></button>'; } } h+='</div>';
   if(r<3){ h+='<div class="gpdrow mid">'; for(let c=0;c<4;c++){ const k=r*4+c; h+='<button class="gpve'+(st.v[k]?' on'+(st.v[k]===2?' t':''):'')+'" data-a="gpDots" data-v="'+V('v'+k)+'" aria-label="Draw line"'+(st.v[k]||over||st.turn!=='me'?' disabled':'')+'></button>'; if(c<3){ const b=st.box[r*3+c]; h+='<span class="gpbox'+(b===1?' me':b===2?' them':'')+'">'+(b===1?'You':b===2?esc(p.name[0]):'')+'</span>'; } } h+='</div>'; }
  }
  body=h+'</div><div class="gpscore sm"><span>You <b>'+st.my+'</b></span><span>'+esc(p.name)+' <b>'+st.their+'</b></span></div>';
  if(over) body+='<div class="gpresult">'+(st.my>st.their?'You win! 🎉':st.my<st.their?esc(p.name)+' wins this one':'It is a tie!')+'</div>'+g31btn('Play again','gpReset',V(),'pri');
 }
 else if(g==='fleet'){
  if(st.ph==='place'){
   status='Place your ships';
   const len=st.ships[st.placed.length];
   body='<div class="gpq">Place your '+len+'-square ship ('+(st.placed.length+1)+' of 3)</div><div class="gpfleet">'+Array.from({length:25},(_,k)=>{ const own=st.placed.some(s=>s.includes(k)); return '<button class="gpfcell'+(own?' ship':'')+'" data-a="gpFleetPlace" data-v="'+V(k)+'" aria-label="Place ship at square '+(k+1)+'"></button>'; }).join('')+'</div><div class="gpdrawtools"><button class="gplink" data-a="gpFleetDir" data-v="'+V()+'">Direction: '+(st.dir==='h'?'Across ↔':'Down ↕')+'</button><button class="gplink" data-a="gpFleetRand" data-v="'+V()+'">Place for me</button></div><div class="tiny sub">Tap the square where the ship starts.</div>';
  } else {
   const over=!!st.winner;
   status=over?(st.winner===1?'You won!':p.name+' won'):st.turn==='me'?'Your shot':p.name+' is aiming…';
   const flat=st.theirShips.flat();
   body='<div class="tiny sub">'+(over?'Both fleets revealed.':'Fire at '+esc(p.name)+'’s fleet')+'</div><div class="gpfleet fire">'+Array.from({length:25},(_,k)=>{ const s=st.myShots[k]; const show=over&&flat.includes(k)&&!s; return '<button class="gpfcell'+(s===2?' hit':s===1?' miss':'')+(show?' reveal':'')+'" data-a="gpFleetFire" data-v="'+V(k)+'" aria-label="Fire at square '+(k+1)+'"'+(s||over||st.turn!=='me'?' disabled':'')+'>'+(s===2?'✕':s===1?'•':'')+'</button>'; }).join('')+'</div>';
   const mine=st.placed.flat();
   body+='<div class="tiny sub mt8">Your fleet</div><div class="gpfleet mini">'+Array.from({length:25},(_,k)=>{ const s=st.theirShots[k]; return '<span class="gpfcell'+(mine.includes(k)?' ship':'')+(s===2?' hit':s===1?' miss':'')+'"></span>'; }).join('')+'</div>';
   if(over) body+='<div class="gpresult">'+(st.winner===1?'You sank their fleet! 🎉':esc(p.name)+' sank your fleet.')+'</div>'+g31btn('Play again','gpReset',V(),'pri');
  }
 }
 else if(g==='sttt'){
  const over=!!st.win;
  status=over?(st.win===3?'Draw':st.win===1?'You won!':p.name+' won'):st.turn==='me'?'Your turn':p.name+'’s turn';
  body='<div class="gpsttt">'+Array.from({length:9},(_,b)=>{ const mn=st.mini[b]; const act=!over&&st.turn==='me'&&!mn&&(st.active<0||st.active===b); return '<div class="gpmini'+(act?' act':'')+(mn===1?' me':mn===2?' them':mn===3?' tie':'')+(st.win===1&&st.line.includes(b)?' winb':'')+'">'+(mn===1||mn===2?'<span class="gpminiwin">'+(mn===1?'✕':'◯')+'</span>':'')+Array.from({length:9},(_,c)=>{ const v=st.b[b*9+c]; return '<button class="gpstc'+(v===1?' me':v===2?' them':'')+'" data-a="gpSttt" data-v="'+V(b+'_'+c)+'" aria-label="Board '+(b+1)+' cell '+(c+1)+'"'+(v||!act?' disabled':'')+'>'+(v===1?'✕':v===2?'◯':'')+'</button>'; }).join('')+'</div>'; }).join('')+'</div>';
  if(over) body+='<div class="gpresult">'+(st.win===3?'It is a draw!':st.win===1?'You win! 🎉':esc(p.name)+' wins this one.')+'</div>'+g31btn('Play again','gpReset',V(),'pri');
  else body+='<div class="tiny sub center mt4">'+(st.turn==='me'?(st.active<0?'Play in any open board.':'Play in the highlighted board.'):'')+'</div>';
 }
 else if(g==='chess'){
  const over=!!st.win;
  status=over?(st.win===1?'You won!':p.name+' won'):st.turn==='me'?'Your turn':p.name+'’s turn';
  const moves=st.turn==='me'&&!over?g31ckAll(st.b,1,st.mustCont):[];
  const targets=st.sel!=null?moves.filter(m=>m.from===st.sel):[];
  const movable=new Set(moves.map(m=>m.from));
  body='<div class="gpck">'+Array.from({length:64},(_,k)=>{ const r=Math.floor(k/8),c=k%8; const v=st.b[k]; const tg=targets.find(m=>m.to===k); return '<button class="gpcks'+((r+c)%2?' d':'')+(st.sel===k?' sel':'')+(tg?' tgt':'')+(movable.has(k)&&st.sel==null?' can':'')+'" data-a="gpCk" data-v="'+V(k)+'" aria-label="Square '+(k+1)+'">'+(v?'<i class="ckp'+(v>0?' me':' them')+(Math.abs(v)===2?' king':'')+'">'+(Math.abs(v)===2?'♛':'')+'</i>':'')+'</button>'; }).join('')+'</div>';
  if(over) body+='<div class="gpresult">'+(st.win===1?'You win! 🎉':esc(p.name)+' wins this one.')+'</div>'+g31btn('Play again','gpReset',V(),'pri');
  else body+='<div class="tiny sub center mt4">'+(st.turn==='me'?(st.mustCont!=null?'Jump again with the same piece!':'Tap your piece, then a highlighted square.'):'')+'</div>';
 }
 return '<div class="gcardchat gp" data-gp="'+g+'" data-gpi="'+idx+'">'+g31Head(id,m,status)+body+g31Foot(id,idx)+'<div class="tiny sub gpnote">Test build: '+esc(p.name)+' plays along so you can try it solo.</div></div>';
}

/* ---- message list rendering: playable game cards ---- */
const _msgsG31=msgsHTML;
msgsHTML=function(id){
 const ms=S.chats[id]||[];
 if(!ms.some(m=>m.k==='gp'||m.k==='game')) return _msgsG31(id);
 const copy=ms.map(m=>m.k==='gp'?{f:'me',k:'sys',t:'\u0001GP\u0001'}:m.k==='game'?{f:'me',k:'sys',t:'\u0001GI\u0001'}:m);
 const save0=S.chats[id]; S.chats[id]=copy;
 let html; try{ html=_msgsG31(id); } finally { S.chats[id]=save0; }
 let gi=0, gp=0;
 html=html.replace(/<div class="sys">\u0001GP\u0001<\/div>/g,()=>{ while(gp<ms.length&&ms[gp].k!=='gp') gp++; const i=gp++; return gpCard(id,i,ms[i]); });
 html=html.replace(/<div class="sys">\u0001GI\u0001<\/div>/g,()=>{ while(gi<ms.length&&ms[gi].k!=='game') gi++; const i=gi++; return gameCard31(id,i,ms[i]); });
 return html;
};
/* old invite cards (v=30) get a Play now button */
function gameCard31(id,i,m){
 const g=GAMES29[m.g]; if(!g) return ''; const p=P(id);
 return '<div class="gcardchat"><div class="gch">'+svg('game')+'<b>Game invite</b><span class="gcst">'+esc(g.name)+'</span></div><div class="gcbody"><span class="gic">'+svg(g.ic)+'</span><span class="gtxt"><b>'+esc(g.name)+'</b><span>'+esc(g.d)+'</span></span></div><button class="gpb pri mt8" data-a="gpPlayInvite" data-v="'+id+'|'+i+'">Play now</button></div>';
}
ACT.gpPlayInvite=(v)=>{ const pp_=v.split('|'); const id=pp_[0], i=+pp_[1]; const m=g31msg(id,i); if(!m||m.k!=='game') return; m.k='gp'; m.st=g31New(m.g,id,g31hash(id+m.g+Date.now())); save(); refreshMsgs(id); g31Resume(id); };

/* picker: starts a playable game */
ACT.plusGames=id=>{
 const p=P(id); closePlus(id); chatRerender();
 const row=k=>{ const g=GAMES29[k]; return '<button class="gopt" data-a="gameSend" data-v="'+id+'|'+k+'"><span class="gic">'+svg(g.ic)+'</span><span class="gtxt"><b>'+esc(g.name)+'</b><span>'+esc(g.d)+'</span></span><span class="gpplay">Play</span></button>'; };
 openSheet('<h2 class="hinfo">'+svg('game','style="width:20px;height:20px;display:inline;vertical-align:-3px;color:var(--acc-t)"')+' Games with '+esc(p.name)+'</h2><p class="sub small" style="margin:2px 0 6px">Free for everyone. Pick a game and play it right here in chat.</p><div class="gscroll">'+GAME_GROUPS30.map(([gk,gt])=>{ const keys=Object.keys(GAMES29).filter(k=>GAMES29[k].grp===gk); return '<div class="ggh">'+esc(gt)+'<i>'+keys.length+'</i></div><div class="glist">'+keys.map(row).join('')+'</div>'; }).join('')+'</div><div class="tiny sub center" style="margin-top:10px">Tap a game to start playing.</div><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>',{});
};
ACT.gameSend=v=>{
 const [id,k]=v.split('|'); if(!GAMES29[k]) return;
 closeSheet(()=>{ g31Start(id,k); save(); refreshMsgs(id); g31Resume(id); });
};
ACT.gpReset=v=>{ const [id,i]=v.split('|'); const m=g31msg(id,+i); if(!m||m.k!=='gp') return; m.st=g31New(m.g,id,g31hash(id+m.g+Date.now()+Math.random())); save(); g31keep(()=>refreshMsgs(id)); g31Resume(id); };
ACT.gpEnd=v=>{ const [id,i]=v.split('|'); const arr=S.chats[id]||[]; const m=arr[+i]; if(!m||m.k!=='gp') return; arr.splice(+i,1,{f:'me',k:'sys',t:'You ended '+GAMES29[m.g].name+'.'}); save(); g31keep(()=>refreshMsgs(id)); };

/* answers games */
ACT.gpAns=v=>{ const [id,i,k]=v.split('|'); const m=g31msg(id,+i); if(!m||m.k!=='gp'||m.st.done) return; const st=m.st; st.mine.push(+k); st.i++; if(st.i>=st.n) st.done=true; save(); vibe(6); g31keep(()=>refreshMsgs(id)); };
ACT.gpTriviaTopic=v=>{ const [id,i,k]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st) return; m.st.topic=G31_TOPICS[+k]; m.st.ph='play'; save(); g31keep(()=>refreshMsgs(id)); };
ACT.gpTriviaAns=v=>{ const [id,i,k]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st||m.st.picked!=null||m.st.ph!=='play') return; const st=m.st; const ans=G31_TRIVIA[st.qs[st.i]][2]; st.picked=+k; if(+k===ans) st.my++; const ok=st.res[st.i]; st.theirPick=ok?ans:(ans+1+Math.floor(Math.random()*3))%4; if(ok) st.their++; save(); g31keep(()=>refreshMsgs(id)); };
ACT.gpTriviaNext=v=>{ const [id,i]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st||m.st.picked==null) return; const st=m.st; if(st.i<4){ st.i++; st.picked=null; st.theirPick=null; } else st.ph='over'; save(); g31keep(()=>refreshMsgs(id)); };
/* hot seat */
ACT.gpSeatSend=v=>{ const [id,i]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st||m.st.turn!=='me'||m.st.done) return; const inp=document.getElementById('gphs-'+i); const t=((inp&&inp.value)||'').trim(); if(!t){ toast('Type your answer first.'); return; } g31SeatNext(id,+i,m.st,'me',t); };
ACT.gpSeatSkip=v=>{ const [id,i]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st||!m.st.skips||m.st.turn!=='me') return; m.st.skips--; m.st.i++; save(); g31keep(()=>refreshMsgs(id)); };
function g31SeatNext(id,i,st,who,t){ st.ans.push({who,q:st.qs[st.i%st.qs.length],a:t}); st.i++; if(st.ans.length>=6){ st.done=true; st.turn=''; } else st.turn=who==='me'?'them':'me'; save(); g31keep(()=>refreshMsgs(id)); g31Resume(id); }
/* draw & guess */
ACT.gpDrawClear=v=>{ const [id,i]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st) return; m.st.strokes=[]; save(); g31PaintDraw(id,+i); };
ACT.gpDrawDone=v=>{ const [id,i]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st||m.st.ph!=='draw') return; if(!m.st.strokes.length){ toast('Draw something first.'); return; } m.st.ph='theirGuess'; save(); g31keep(()=>refreshMsgs(id)); g31Resume(id); };
ACT.gpDrawGuess=v=>{ const [id,i,k]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st||m.st.ph!=='guess') return; const st=m.st; st.myGuess=+k; if(+k===st.theirWord) st.myScore++; st.ph='over'; save(); g31keep(()=>refreshMsgs(id)); };
/* four in a row */
ACT.gpFour=v=>{ const pp_=v.split('|'); const id=pp_[0], i=+pp_[1], c=+pp_[2]; const m=g31msg(id,i); if(!m||!m.st) return; const st=m.st; if(st.win||st.turn!=='me') return; const r=g31DropRow(st.b,c); if(r<0) return; st.b[r*7+c]=1; st.last=r*7+c; const w=g31FourCheck(st.b); vibe(6); if(w){ st.win=w.w; st.line=w.line; st.turn=''; } else st.turn='them'; save(); g31keep(()=>refreshMsgs(id)); g31Resume(id); };
/* word duel */
ACT.gpWordKey=v=>{ const parts=v.split('|'); const id=parts[0], i=+parts[1], k=parts.slice(2).join('|'); const m=g31msg(id,i); if(!m||!m.st||m.st.done) return; const st=m.st;
 if(k==='<') st.cur=st.cur.slice(0,-1);
 else if(k==='>'){ if(st.cur.length<5){ toast('Need 5 letters.'); return; } const s=g31WordScore(st.cur,st.w); st.rows.push({g:st.cur,s}); if(st.cur===st.w){ st.done=true; st.won=true; } else if(st.rows.length>=6) st.done=true; st.cur=''; vibe(6); }
 else if(/^[A-Z]$/.test(k)&&st.cur.length<5) st.cur+=k;
 save(); g31keep(()=>refreshMsgs(id)); };
/* dots */
ACT.gpDots=v=>{ const [id,i,e]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st) return; const st=m.st; if(st.turn!=='me'||g31DotsDone(st)) return; const t=e[0], k=+e.slice(1); if(st[t][k]) return; const got=g31DotsApply(st,t,k,1); if(!got&&!g31DotsDone(st)) st.turn='them'; vibe(6); save(); g31keep(()=>refreshMsgs(id)); g31Resume(id); };
/* fleet */
ACT.gpFleetDir=v=>{ const [id,i]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st) return; m.st.dir=m.st.dir==='h'?'v':'h'; save(); g31keep(()=>refreshMsgs(id)); };
ACT.gpFleetRand=v=>{ const [id,i]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st) return; m.st.placed=g31FleetRandom(Math.random); g31FleetBegin(id,+i,m.st); };
ACT.gpFleetPlace=v=>{ const pp_=v.split('|'); const id=pp_[0], i=+pp_[1], k=+pp_[2]; const m=g31msg(id,i); if(!m||!m.st||m.st.ph!=='place') return; const st=m.st; const taken=new Set(st.placed.flat()); const cells=g31FleetPlace(st.ships[st.placed.length],st.dir,k,taken); if(!cells){ toast('That ship does not fit there. Try another square or direction.'); return; } st.placed.push(cells); if(st.placed.length>=st.ships.length) g31FleetBegin(id,i,st); else { save(); g31keep(()=>refreshMsgs(id)); } };
function g31FleetBegin(id,i,st){ st.ph='play'; st.theirShips=g31FleetRandom(g31rnd(st.seed+3)); st.turn='me'; save(); g31keep(()=>refreshMsgs(id)); }
ACT.gpFleetFire=v=>{ const pp_=v.split('|'); const id=pp_[0], i=+pp_[1], k=+pp_[2]; const m=g31msg(id,i); if(!m||!m.st||m.st.ph!=='play'||m.st.winner||m.st.turn!=='me') return; const st=m.st; if(st.myShots[k]) return; const flat=st.theirShips.flat(); st.myShots[k]=flat.includes(k)?2:1; vibe(6); if(flat.every(c=>st.myShots[c]===2)){ st.winner=1; st.turn=''; } else st.turn='them'; save(); g31keep(()=>refreshMsgs(id)); g31Resume(id); };
/* super tic-tac-toe */
ACT.gpSttt=v=>{ const [id,i,bc]=v.split('|'); const m=g31msg(id,+i); if(!m||!m.st||m.st.win||m.st.turn!=='me') return; const st=m.st; const [b,c]=bc.split('_').map(Number); if(!g31StttLegal(st).some(([bb,cc])=>bb===b&&cc===c)) return; g31StttPlace(st,b,c,1); if(!st.win) st.turn='them'; vibe(6); save(); g31keep(()=>refreshMsgs(id)); g31Resume(id); };
/* checkers */
ACT.gpCk=v=>{ const pp_=v.split('|'); const id=pp_[0], i=+pp_[1], k=+pp_[2]; const m=g31msg(id,i); if(!m||!m.st||m.st.win||m.st.turn!=='me') return; const st=m.st; const moves=g31ckAll(st.b,1,st.mustCont);
 if(st.sel!=null){ const mv=moves.find(x=>x.from===st.sel&&x.to===k); if(mv){ const r=g31ckApply(st,mv); vibe(6); if(r.cont!=null){ st.mustCont=r.cont; st.sel=r.cont; } else { st.mustCont=null; st.sel=null; st.win=g31ckEnd(st); if(!st.win) st.turn='them'; } save(); g31keep(()=>refreshMsgs(id)); g31Resume(id); return; } }
 if(g31ckSide(st.b[k])===1&&moves.some(x=>x.from===k)) st.sel=k; else st.sel=null;
 save(); g31keep(()=>refreshMsgs(id)); };

/* simulated match turns (test build) */
function g31Resume(id){
 (S.chats[id]||[]).forEach((m,i)=>{
  if(m.k!=='gp'||!m.st||m._busy) return; const st=m.st, g=m.g;
  const run=(ms,fn)=>{ m._busy=true; g31later(id,i,ms,(s,mm)=>{ mm._busy=false; fn(s); if(s.turn==='them'||s.ph==='theirGuess') setTimeout(()=>g31Resume(id),30); }); };
  if((g==='four')&&st.turn==='them'&&!st.win) run(800,s=>{ const c=g31FourAI(s.b); if(c==null) return; const r=g31DropRow(s.b,c); s.b[r*7+c]=2; s.last=r*7+c; const w=g31FourCheck(s.b); if(w){ s.win=w.w; s.line=w.line; s.turn=''; } else s.turn='me'; });
  else if(g==='dots'&&st.turn==='them'&&!g31DotsDone(st)) run(700,s=>{ let guard=0; while(s.turn==='them'&&!g31DotsDone(s)&&guard++<20){ const mv=g31DotsAI(s); if(!mv) break; const got=g31DotsApply(s,mv[0],mv[1],2); if(!got) s.turn='me'; } if(g31DotsDone(s)) s.turn=''; });
  else if(g==='sttt'&&st.turn==='them'&&!st.win) run(700,s=>{ const mv=g31StttAI(s); if(!mv) return; g31StttPlace(s,mv[0],mv[1],2); s.turn=s.win?'':'me'; });
  else if(g==='chess'&&st.turn==='them'&&!st.win) run(800,s=>{ let guard=0; do { const mv=g31ckAI(s); if(!mv){ s.win=1; break; } const r=g31ckApply(s,mv); s.aiCont=r.cont; } while(s.aiCont!=null&&guard++<6); s.aiCont=null; if(!s.win) s.win=g31ckEnd(s); s.turn=s.win?'':'me'; });
  else if(g==='fleet'&&st.ph==='play'&&st.turn==='them'&&!st.winner) run(800,s=>{ const mine=s.placed.flat(); const hits=s.theirShots.map((x,k)=>x===2?k:-1).filter(k=>k>=0); let target=-1;
    for(const h of hits){ const r=Math.floor(h/5),c=h%5; for(const [dr,dc] of [[0,1],[0,-1],[1,0],[-1,0]]){ const rr=r+dr,cc=c+dc; if(rr<0||rr>4||cc<0||cc>4) continue; const k=rr*5+cc; if(!s.theirShots[k]&&mine.includes(k)===mine.includes(h)&&Math.random()<0.8){ target=k; break; } } if(target>=0) break; }
    if(target<0){ const free=s.theirShots.map((x,k)=>x?-1:k).filter(k=>k>=0); target=free[Math.floor(Math.random()*free.length)]; }
    if(target==null||target<0) return; s.theirShots[target]=mine.includes(target)?2:1; if(mine.every(c=>s.theirShots[c]===2)){ s.winner=2; s.turn=''; } else s.turn='me'; });
  else if(g==='hotseat'&&st.turn==='them'&&!st.done) run(1500,s=>{ const t=G31_SEAT_THEM[s.ans.length%G31_SEAT_THEM.length]; s.ans.push({who:'them',q:s.qs[s.i%s.qs.length],a:t}); s.i++; if(s.ans.length>=6){ s.done=true; s.turn=''; } else s.turn='me'; });
  else if(g==='draw'&&st.ph==='theirGuess') run(1600,s=>{ const ok=Math.random()<0.6; s.theirGuess=ok?s.word:(s.word+1)%G31_DRAW.length; if(ok) s.theirScore++; s.ph='guess'; s.round=2; });
 });
}
/* canvas painting + drawing input */
function g31Shape(kind){
 const S_={sun:[[[0.5,0.5,0.18]]],house:[],heart:[],star:[],tree:[],smiley:[]};
 const circ=(cx,cy,r,n=28)=>Array.from({length:n+1},(_,k)=>[cx+r*Math.cos(k/n*2*Math.PI),cy+r*Math.sin(k/n*2*Math.PI)]);
 if(kind==='sun'){ const rays=[]; for(let k=0;k<8;k++){ const a=k/8*2*Math.PI; rays.push([[0.5+0.25*Math.cos(a),0.5+0.25*Math.sin(a)],[0.5+0.36*Math.cos(a),0.5+0.36*Math.sin(a)]]); } return [circ(0.5,0.5,0.17),...rays]; }
 if(kind==='house') return [[[0.25,0.85],[0.25,0.5],[0.75,0.5],[0.75,0.85],[0.25,0.85]],[[0.2,0.52],[0.5,0.2],[0.8,0.52]],[[0.44,0.85],[0.44,0.64],[0.56,0.64],[0.56,0.85]]];
 if(kind==='heart'){ const pts=[]; for(let k=0;k<=40;k++){ const t=k/40*2*Math.PI; const x=16*Math.pow(Math.sin(t),3), y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t); pts.push([0.5+x/40,0.5-y/40]); } return [pts]; }
 if(kind==='star'){ const pts=[]; for(let k=0;k<=10;k++){ const a=-Math.PI/2+k*Math.PI/5, r=k%2?0.15:0.36; pts.push([0.5+r*Math.cos(a),0.52+r*Math.sin(a)]); } return [pts]; }
 if(kind==='tree') return [[[0.5,0.15],[0.25,0.55],[0.75,0.55],[0.5,0.15]],[[0.32,0.55],[0.2,0.78],[0.8,0.78],[0.68,0.55]],[[0.46,0.78],[0.46,0.92],[0.54,0.92],[0.54,0.78]]];
 if(kind==='smiley') return [circ(0.5,0.5,0.36),circ(0.38,0.42,0.03,12),circ(0.62,0.42,0.03,12),Array.from({length:15},(_,k)=>{ const a=Math.PI*0.2+k/14*Math.PI*0.6; return [0.5+0.22*Math.cos(a),0.5+0.22*Math.sin(a)]; })];
 return [];
}
function g31PaintDraw(id,i){
 const cv=document.querySelector('canvas.gpcanvas[data-gi="'+i+'"]'); const m=g31msg(id,i); if(!cv||!m||!m.st) return;
 const ctx=cv.getContext('2d'); const W=cv.width,H=cv.height; const dark=document.documentElement.classList.contains('dark');
 ctx.clearRect(0,0,W,H); ctx.fillStyle=dark?'#221E30':'#F7F6FB'; ctx.fillRect(0,0,W,H);
 ctx.lineWidth=4; ctx.lineCap='round'; ctx.lineJoin='round';
 const stroke=(pts,color)=>{ if(!pts.length) return; ctx.strokeStyle=color; ctx.beginPath(); pts.forEach(([x,y],k)=>{ const X=x*W,Y=y*H; if(k) ctx.lineTo(X,Y); else ctx.moveTo(X,Y); }); ctx.stroke(); };
 if(cv.dataset.their){ g31Shape(G31_DRAW[m.st.theirWord][0]).forEach(p=>stroke(p,dark?'#F2CE5A':'#C2410C')); }
 else (m.st.strokes||[]).forEach(p=>stroke(p,dark?'#C9B2FF':'#4F0BC4'));
}
const _refreshG31=refreshMsgs;
refreshMsgs=function(id){ _refreshG31(id); g31PaintAll(id); };
function g31PaintAll(id){ document.querySelectorAll('canvas.gpcanvas').forEach(cv=>{ g31PaintDraw(cv.dataset.gid,+cv.dataset.gi); }); }
let g31DrawCur=null;
document.addEventListener('pointerdown',e=>{ const cv=e.target.closest&&e.target.closest('canvas.gpcanvas'); if(!cv||cv.classList.contains('locked')) return; const id=cv.dataset.gid, i=+cv.dataset.gi; const m=g31msg(id,i); if(!m||!m.st||m.st.ph!=='draw') return; e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){} const r=cv.getBoundingClientRect(); const pt=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]; m.st.strokes.push([pt]); g31DrawCur={id,i,cv}; g31PaintDraw(id,i); });
document.addEventListener('pointermove',e=>{ if(!g31DrawCur) return; const {id,i,cv}=g31DrawCur; const m=g31msg(id,i); if(!m||!m.st) return; const r=cv.getBoundingClientRect(); const s=m.st.strokes[m.st.strokes.length-1]; if(s) s.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]); g31PaintDraw(id,i); });
const g31DrawEnd=()=>{ if(!g31DrawCur) return; g31DrawCur=null; save(); };
document.addEventListener('pointerup',g31DrawEnd); document.addEventListener('pointercancel',g31DrawEnd);
/* after any render of a chat, paint canvases and resume pending match turns */
const _renderG31=render;
render=function(){ _renderG31(); const r=curRoute(); if(r.name==='chat'&&r.args[0]){ g31PaintAll(r.args[0]); g31Resume(r.args[0]); } };
/* chats list preview for game messages */
const _lastMsgG31=lastMsg;
lastMsg=function(id){ const m=(S.chats[id]||[]).filter(x=>x.k!=='sys').slice(-1)[0]; if(m&&(m.k==='gp'||m.k==='game')&&GAMES29[m.g]) return (m.k==='gp'?'🎮 ':'🎮 Invite: ')+GAMES29[m.g].name; return _lastMsgG31(id); };


/* ===================== v=33 (Dec 27 2026): Phase 2 cleanup ===================== */
/* 1. Typing fix: never rebuild the screen while a text box has focus (for example when the
   sign-in backend finishes loading a moment after the page opens). The refresh waits until
   the person leaves the text box, so the cursor never jumps and words never scramble. */
const isTypingField33=el=>{
 if(!el||!el.tagName) return false;
 if(el.isContentEditable) return true;
 if(el.tagName==='TEXTAREA') return true;
 if(el.tagName!=='INPUT') return false;
 const t=(el.getAttribute('type')||'text').toLowerCase();
 return ['text','search','tel','email','url','password','number'].includes(t);
};
let deferredRender33=false;
const _render33=render;
render=function(){
 const a=document.activeElement;
 if(a&&a.isConnected&&isTypingField33(a)&&location.hash===lastKey&&(a.closest('#view')||a.closest('#layer'))){
  deferredRender33=true; return;
 }
 deferredRender33=false;
 return _render33();
};
const flushDeferredRender33=()=>{ setTimeout(()=>{
 if(!deferredRender33) return;
 const a=document.activeElement;
 if(a&&a.isConnected&&isTypingField33(a)) return;
 deferredRender33=false; render();
},60); };
document.addEventListener('focusout',flushDeferredRender33,true);
window.__bangle.deferredRender=()=>deferredRender33;
window.__bangle.render=render;

/* 4. Profile order: real drag-and-drop on the grip handle (touch, pen and mouse). */
let ordDrag33=null;
const ordRows33=list=>Array.from(list.querySelectorAll('.ordm'));
function ordAutoScroll33(){
 const D=ordDrag33; if(!D) return;
 const view=document.getElementById('view'); if(!view){ D.raf=0; return; }
 const vr=view.getBoundingClientRect(); const y=D.y; let dy=0;
 if(y<vr.top+80) dy=-Math.ceil((vr.top+80-y)/6); else if(y>vr.bottom-80) dy=Math.ceil((y-(vr.bottom-80))/6);
 if(dy){ const was=view.scrollTop; view.scrollTop=was+dy; if(view.scrollTop!==was) ordPlace33(y); D.raf=requestAnimationFrame(ordAutoScroll33); } else D.raf=0;
}
function ordPlace33(y){
 const D=ordDrag33, list=D.list, row=D.row;
 const others=ordRows33(list).filter(r=>r!==row);
 let before=null;
 for(const r of others){ const b=r.getBoundingClientRect(); if(y<b.top+b.height/2){ before=r; break; } }
 if(before){ if(row.nextElementSibling!==before) list.insertBefore(row,before); }
 else if(list.lastElementChild!==row) list.appendChild(row);
}
document.addEventListener('pointerdown',e=>{
 const grip=e.target.closest&&e.target.closest('.ordm .grip'); if(!grip) return;
 if(e.pointerType==='mouse'&&e.button!==0) return;
 const row=grip.closest('.ordm'), list=row&&row.closest('.ordlist'); if(!list) return;
 e.preventDefault();
 ordDrag33={grip,row,list,id:e.pointerId,y:e.clientY,startY:e.clientY,raf:0};
 row.classList.add('dragging'); list.classList.add('isdragging');
 try{ grip.setPointerCapture(e.pointerId); }catch(err){}
},true);
document.addEventListener('pointermove',e=>{
 const D=ordDrag33; if(!D||e.pointerId!==D.id) return;
 e.preventDefault();
 D.y=e.clientY;
 ordPlace33(e.clientY);
 if(!D.raf) D.raf=requestAnimationFrame(ordAutoScroll33);
},{passive:false});
function ordEnd33(e){
 const D=ordDrag33; if(!D||(e&&e.pointerId!==D.id)) return;
 ordDrag33=null; if(D.raf) cancelAnimationFrame(D.raf);
 D.row.classList.remove('dragging'); D.list.classList.remove('isdragging');
 const keys=ordRows33(D.list).map(r=>r.dataset.ord);
 const changed=keys.join('|')!==(S.me.order||[]).join('|');
 if(keys.length){ S.me.order=keys; save(); }
 if(changed) vibe(6);
 render();
}
document.addEventListener('pointerup',ordEnd33);
document.addEventListener('pointercancel',ordEnd33);


/* ===================== v=34 (Dec 27 2026): Phase 3 Milestone 1 ===================== */
/* Background refreshes never close an open sheet and never interrupt typing (render() already waits while typing). */
var softPending34=false;
function softRender34(only){
 const r=curRoute();
 if(only&&!only.includes(r.name)) return;
 if(sheetOpen||(typeof vrec34!=='undefined'&&vrec34&&vrec34.state==='rec')){ softPending34=true; return; }
 softPending34=false; render();
}
window.addEventListener('popstate',()=>{ setTimeout(()=>{ if(softPending34&&!sheetOpen) softRender34(); },120); });

/* ---------- 1. Account row + Sign in sheet ---------- */
var idLoading34=true;
function idLabel34(){
 const a=S.account||{};
 if(idLoading34!==false&&window.BANGLE_LIVE_BACKEND===true&&!window.BangleBackendState&&a.live) return 'Loading your ID...';
 const n=a.idLive&&a.idNum?a.idNum:1;
 return 'ID #'+String(n).replace(/\D/g,'').padStart(9,'0');
}
function acctIn34(){ const a=S.account||{}; if(bbSignedIn()) return true; return !!(a.signedIn&&a.demoSigned&&!bbLive()); }
function providerSignIn34(prov){ const B=BB(); return prov==='Apple'?B.signInWithApple():prov==='X'?B.signInWithX():B.signInWithGoogle(); }
function signInSheet34(){
 const stack=authStackHtml('signInProvider');
 return '<div class="signin34"><h2>Sign in</h2><p class="sub small" style="margin:4px 0 4px">Sign in to back up your data on all your devices.</p>'
  +stack+(SI.panel==='email'?emailFormHtml(SI.emailMode):'')
  +'<button type="button" class="auth-guest" data-a="guest34">Continue as guest</button></div>';
}
function openSignInSheet34(){
 const cur=$('#layer .sheet');
 if(cur&&cur.querySelector('.signin34')){ cur.innerHTML='<div class="grab"></div>'+signInSheet34(); return; }
 openSheet(signInSheet34());
}
ACT.openSignIn34=()=>{ SI.sheet=true; SI.link=null; SI.panel=null; SI.emailMode='signin'; openSignInSheet34(); };
ACT.guest34=()=>{ SI.sheet=false; SI.panel=null; closeSheet(()=>toast('You are browsing as a guest. Sign in any time to save your profile online.')); };
function finishSheetSignIn34(label,demo){
 SI.sheet=false; SI.panel=null;
 S.account={...S.account,signedIn:true,provider:label,everSignedIn:true,linked:[label],demoSigned:!!demo};
 save();
 closeSheet(()=>{ render(); setTimeout(()=>toast('Signed in with '+label+(demo?' (test mode).':'.')),80); });
 if(!demo) pullLiveState();
}
const _enter34=enterAfterSignIn;
enterAfterSignIn=function(label,demo){ if(!(SI.sheet&&S.signedUp)){ S.account.demoSigned=!!demo; } return _enter34(label,demo); };
const _finish34=finishSignIn;
finishSignIn=function(label){ _finish34(label); if(bbSignedIn()) pullLiveState(); };
window.addEventListener('popstate',()=>{ setTimeout(()=>{ if(SI.sheet&&!$('#layer .signin34')&&!window._bbPending){ SI.sheet=false; SI.panel=null; } },50); });
window.addEventListener('hashchange',()=>{ SI.sheet=false; });
const _signOut34=ACT.signOutAccount;
ACT.signOutAccount=async()=>{ stopLive34(); S.account.idLive=false; S.account.demoSigned=false; return _signOut34(); };
const _del34=ACT.confirmDeleteAccount;
ACT.confirmDeleteAccount=async()=>{ stopLive34(); const r=await _del34(); if(bbSignedIn()) pullLiveState(); return r; };

/* ---------- 2. Real photo uploads ---------- */
const PHOTO_MAX34=9;
function photoData34(){ if(!S.me.photoData||typeof S.me.photoData!=='object') S.me.photoData={}; return S.me.photoData; }
function photosTools34(){
 if(bbSignedIn()||S.me.photos.length>=PHOTO_MAX34) return '';
 return '<button type="button" class="ph-sample34" data-a="addSamplePhoto34">Add sample photo</button>';
}
photosRow=function(){
 const ph=S.me.photos; const caps=S.me.captions||{}; let h='<div class="photos">';
 ph.slice(0,PHOTO_MAX34).forEach((n,i)=>{ const c=caps[n]; const capH='<span class="phcap'+(c?'':' add')+'">'+(c?esc(c):'+ Caption')+'</span>';
  const lab='Photo '+(i+1)+', '+(c?'caption: '+esc(c):'add a caption');
  h+=n.startsWith('sample')?'<button class="ph sample" data-a="capOpen" data-v="'+esc(n)+'" aria-label="'+lab+'"><span class="nn">'+(i+1)+'</span>'+svg('camera')+capH+'</button>'
   :'<button class="ph'+(n.startsWith('up-')?' uploaded':'')+'" style="background-image:url('+photoUrl(n)+')" data-a="capOpen" data-v="'+esc(n)+'" aria-label="'+lab+'"><span class="nn">'+(i+1)+'</span>'+capH+'</button>'; });
 if(ph.length<PHOTO_MAX34) h+='<button class="ph add" data-a="addPhoto" aria-label="Add a photo from your phone">'+svg('plus')+'</button>';
 return h+'</div>'+photosTools34();
};
ACT.addSamplePhoto34=()=>{ if(S.me.photos.length>=PHOTO_MAX34) return; let k=S.me.photos.length+1; while(S.me.photos.includes('sample'+k)) k++; S.me.photos.push('sample'+k); save(); render(); toast('Sample photo added.'); };
function photoInput34(){
 let inp=document.getElementById('photoFile34');
 if(!inp){ inp=document.createElement('input'); inp.type='file'; inp.accept='image/*'; inp.multiple=true; inp.id='photoFile34'; inp.hidden=true; inp.setAttribute('aria-hidden','true'); document.body.appendChild(inp);
  inp.addEventListener('change',()=>{ const files=Array.from(inp.files||[]); inp.value=''; if(files.length) addPhotoFiles34(files); }); }
 return inp;
}
ACT.addPhoto=()=>{ if(S.me.photos.length>=PHOTO_MAX34){ toast('You already have 9 photos.'); return; } photoInput34().click(); };
function loadImage34(file){
 return new Promise((res,rej)=>{ const url=URL.createObjectURL(file); const im=new Image();
  im.onload=()=>res({im,url}); im.onerror=()=>{ URL.revokeObjectURL(url); rej(new Error('bad image')); }; im.src=url; });
}
async function compressPhoto34(file){
 const {im,url}=await loadImage34(file);
 try{
  let max=900, q=0.78, out='';
  for(let tries=0;tries<6;tries++){
   const w0=im.naturalWidth||im.width, h0=im.naturalHeight||im.height; if(!w0||!h0) throw new Error('empty image');
   const sc=Math.min(1,max/Math.max(w0,h0)); const w=Math.max(1,Math.round(w0*sc)), h=Math.max(1,Math.round(h0*sc));
   const cv=document.createElement('canvas'); cv.width=w; cv.height=h; const cx=cv.getContext('2d');
   cx.fillStyle='#fff'; cx.fillRect(0,0,w,h); cx.drawImage(im,0,0,w,h);
   out=cv.toDataURL('image/jpeg',q);
   if(out.length*0.75<=150*1024) break;
   if(q>0.6) q-=0.08; else max=Math.round(max*0.85);
  }
  return out;
 } finally { URL.revokeObjectURL(url); }
}
async function addPhotoFiles34(files){
 let added=0, bad=0;
 for(const f of files){
  if(S.me.photos.length>=PHOTO_MAX34){ toast('You can have up to 9 photos.'); break; }
  if(f.type&&!f.type.startsWith('image/')){ bad++; continue; }
  try{
   const data=await compressPhoto34(f);
   const id='up-'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
   photoData34()[id]=data; S.me.photos.push(id);
   try{ localStorage.setItem(KEY,JSON.stringify(S)); }
   catch(e){ S.me.photos.pop(); delete photoData34()[id]; toast('This phone is out of space for more photos.'); break; }
   added++;
  }catch(e){ bad++; }
 }
 save(); render();
 if(added) toast(added===1?'Photo added.':added+' photos added.');
 else if(bad) toast("That photo couldn't be opened. Try a different one.");
}
const _capOpen34=ACT.capOpen;
ACT.capOpen=n=>{
 _capOpen34(n);
 const sh=$('#layer .sheet'); if(!sh) return;
 const i=S.me.photos.indexOf(n), len=S.me.photos.length; if(i<0) return;
 const box=document.createElement('div'); box.className='phctl34';
 box.innerHTML='<div class="label g" style="margin:14px 0 6px">PHOTO '+(i+1)+' OF '+len+'</div><div class="phctl-row">'
  +'<button type="button" class="btn sec sm" data-a="photoMove34" data-v="first"'+(i===0?' disabled':'')+'>Move to first</button>'
  +'<button type="button" class="btn sec sm" data-a="photoMove34" data-v="-1"'+(i===0?' disabled':'')+'>Move left</button>'
  +'<button type="button" class="btn sec sm" data-a="photoMove34" data-v="1"'+(i===len-1?' disabled':'')+'>Move right</button>'
  +'<button type="button" class="btn quiet sm phdel34" data-a="photoRemove34">Remove photo</button></div>';
 sh.appendChild(box);
};
ACT.photoMove34=d=>{
 const ph=S.me.photos, i=ph.indexOf(S._capFor); if(i<0) return;
 const j=d==='first'?0:i+(+d); if(j<0||j>=ph.length||j===i) return;
 const [n]=ph.splice(i,1); ph.splice(j,0,n); save(); vibe(6);
 closeSheet(()=>{ render(); setTimeout(()=>toast(j===0?'Moved to first.':'Moved to photo '+(j+1)+'.'),60); });
};
ACT.photoRemove34=()=>{
 const n=S._capFor, ph=S.me.photos, i=ph.indexOf(n); if(i<0) return;
 const data=photoData34()[n], cap=(S.me.captions||{})[n];
 ph.splice(i,1); delete photoData34()[n]; if(S.me.captions) delete S.me.captions[n]; save();
 closeSheet(()=>{ render(); setTimeout(()=>toast('Photo removed.',{action:'Undo',ms:5000,fn:()=>{ if(S.me.photos.length>=PHOTO_MAX34) return; S.me.photos.splice(Math.min(i,S.me.photos.length),0,n); if(data) photoData34()[n]=data; if(cap){ S.me.captions=S.me.captions||{}; S.me.captions[n]=cap; } save(); render(); }}),60); });
};
const _photos34=SCR.photos;
SCR.photos=()=>{ const out=_photos34(); if(out&&out.html) out.html=out.html.replace('<div class="label g">YOUR PHOTOS</div>','<div class="label g">YOUR PHOTOS</div><p class="sub tiny mt4" style="margin-bottom:0">Tap + to add a photo from your phone. Tap a photo to move or remove it.</p>'); return out; };

/* ---------- 3. Real 30-second voice prompt recording ---------- */
var vrec34={state:'idle',stream:null,rec:null,chunks:[],t0:0,tick:null,draft:null,draftSec:0,msg:'',secs:0};
const VMAX34=30;
function vfmt34(n){ return '0:'+String(Math.max(0,Math.min(59,Math.floor(n)))).padStart(2,'0'); }
function vrecHtml34(){
 const V=vrec34||{state:'idle'}; const v=S.me.voice||{};
 const msg=V.msg?'<div class="vrec-msg" role="alert">'+esc(V.msg)+'</div>':'';
 if(V.state==='rec') return '<div class="vrec on"><div class="vrec-top"><span class="vrec-dot" aria-hidden="true"></span><b>Recording</b><span class="sp"></span><span class="vrec-time" id="vrecTime">'+vfmt34(V.secs)+' / 0:30</span></div><div class="vrec-bar"><i id="vrecBar" style="width:'+(V.secs/VMAX34*100)+'%"></i></div><div class="vrec-btns"><button type="button" class="btn sm danger" data-a="vrecStop34">Stop</button></div></div>';
 if(V.state==='wait') return '<div class="vrec"><div class="sub small">Asking for your microphone…</div></div>';
 if(V.state==='draft') return '<div class="vrec"><div class="vrec-top"><b>New recording</b><span class="sp"></span><span class="vrec-time">'+vfmt34(V.draftSec)+' / 0:30</span></div><div class="vrec-btns"><button type="button" class="btn sec sm" data-a="vrecPlay34" data-v="draft">Play back</button><button type="button" class="btn sec sm" data-a="vrecStart34">Re-record</button><button type="button" class="btn sm" data-a="vrecSave34">Save</button></div>'+msg+'</div>';
 if(v.audio) return '<div class="vrec"><div class="vrec-top"><b>Your recording</b><span class="sp"></span><span class="vrec-time">'+vfmt34(v.sec)+' / 0:30</span></div><div class="vrec-btns"><button type="button" class="btn sec sm" data-a="vrecPlay34" data-v="saved">Play back</button><button type="button" class="btn sec sm" data-a="vrecStart34">Re-record</button></div>'+msg+'</div>';
 return '<div class="vrec"><div class="vrec-top"><span class="sub small">Record your answer, up to 30 seconds.</span><span class="sp"></span><span class="vrec-time">0:00 / 0:30</span></div><div class="vrec-btns"><button type="button" class="btn sm" data-a="vrecStart34">'+svg('mic','style="width:16px;height:16px;margin-right:6px"')+'Record</button></div>'+msg+'</div>';
}
function vrecPaint34(){ const el=$('#vrec34'); if(el) el.innerHTML=vrecHtml34(); }
function vrecRelease34(){ const V=vrec34; clearInterval(V.tick); V.tick=null; if(V.stream){ V.stream.getTracks().forEach(t=>{ try{ t.stop(); }catch(e){} }); V.stream=null; } }
function vrecFail34(msg){ vrecRelease34(); vrec34.state=vrec34.draft?'draft':'idle'; vrec34.msg=msg; vrecPaint34(); }
function blobToData34(b){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(String(r.result)); r.onerror=()=>rej(r.error); r.readAsDataURL(b); }); }
ACT.vrecStart34=async()=>{
 const V=vrec34; if(V.state==='rec'||V.state==='wait') return;
 stopVoiceAudio34(); V.msg='';
 const md=navigator.mediaDevices;
 if(!md||!md.getUserMedia||typeof window.MediaRecorder!=='function'){ vrecFail34("This device can't record audio here. Your voice prompt will play a sample for now."); return; }
 V.state='wait'; vrecPaint34();
 let stream;
 try{ stream=await md.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,channelCount:1}}); }
 catch(e){ const n=e&&e.name; vrecFail34(n==='NotAllowedError'||n==='SecurityError'?'Microphone access is off. Allow the microphone for Bangle in your settings, then try again.':n==='NotFoundError'?"We couldn't find a microphone on this device.":"We couldn't start the microphone. Please try again."); return; }
 if(!$('#vrec34')){ stream.getTracks().forEach(t=>t.stop()); V.state='idle'; return; }
 V.stream=stream;
 const types=['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4'];
 const mime=types.find(t=>{ try{ return MediaRecorder.isTypeSupported(t); }catch(e){ return false; } });
 let rec;
 try{ rec=new MediaRecorder(stream,Object.assign({audioBitsPerSecond:24000},mime?{mimeType:mime}:{})); }
 catch(e){ try{ rec=new MediaRecorder(stream); }catch(e2){ vrecFail34("This device can't record audio here. Your voice prompt will play a sample for now."); return; } }
 V.rec=rec; V.chunks=[];
 rec.ondataavailable=ev=>{ if(ev.data&&ev.data.size) V.chunks.push(ev.data); };
 rec.onerror=()=>vrecFail34('Recording stopped unexpectedly. Please try again.');
 rec.onstop=async()=>{
  const secs=Math.max(1,Math.min(VMAX34,Math.round((Date.now()-V.t0)/1000)));
  vrecRelease34(); V.rec=null;
  if(V.cancel){ V.cancel=false; V.state='idle'; return; }
  const type=rec.mimeType||mime||'audio/webm';
  const blob=new Blob(V.chunks,{type});
  if(!blob.size){ vrecFail34("We didn't catch any sound. Please try again."); return; }
  try{ let d=await blobToData34(blob); if(!d.startsWith('data:audio/')) d=d.replace(/^data:[^,]*,/,'data:audio/webm;base64,');
   if(d.length>390000){ vrecFail34('That recording is too large. Try a shorter one.'); return; }
   V.draft=d; V.draftSec=secs; V.state='draft'; V.msg=''; vrecPaint34();
  }catch(e){ vrecFail34("We couldn't keep that recording. Please try again."); }
 };
 try{ rec.start(500); }catch(e){ vrecFail34("We couldn't start recording. Please try again."); return; }
 V.t0=Date.now(); V.secs=0; V.state='rec'; vrecPaint34();
 V.tick=setInterval(()=>{ const s=(Date.now()-V.t0)/1000; V.secs=Math.min(VMAX34,s); const t=$('#vrecTime'), b=$('#vrecBar'); if(t) t.textContent=vfmt34(V.secs)+' / 0:30'; if(b) b.style.width=(V.secs/VMAX34*100)+'%'; if(s>=VMAX34) ACT.vrecStop34(); },200);
};
ACT.vrecStop34=()=>{ const V=vrec34; clearInterval(V.tick); V.tick=null; if(V.rec&&V.rec.state!=='inactive'){ try{ V.rec.stop(); }catch(e){ vrecFail34('Recording stopped unexpectedly. Please try again.'); } } };
ACT.vrecSave34=()=>{
 const V=vrec34; if(!V.draft||!S.me.voice) return;
 stopVoiceAudio34();
 S.me.voice=Object.assign({},S.me.voice,{audio:V.draft,sec:V.draftSec});
 V.draft=null; V.state='idle'; V.msg=''; save(); vrecPaint34(); toast('Voice prompt saved.');
};
let voiceAudio34=null, voiceWho34=null;
function stopVoiceAudio34(){
 if(voiceAudio34){ try{ voiceAudio34.pause(); }catch(e){} voiceAudio34=null; }
 if(voiceWho34){ const wv=$('#wv-'+voiceWho34), el=$('#vt-'+voiceWho34); const v=voiceWho34==='me'?S.me.voice:(P(voiceWho34)||{}).voice; if(wv) wv.classList.remove('playing'); if(el&&v) el.textContent=vfmt34(v.sec); voiceWho34=null; }
}
function playAudio34(src,onEnd,onTime){
 stopVoiceAudio34();
 const a=new Audio(src); voiceAudio34=a;
 a.onended=()=>{ if(voiceAudio34===a){ stopVoiceAudio34(); onEnd&&onEnd(); } };
 if(onTime) a.ontimeupdate=()=>onTime(a.currentTime);
 const p=a.play(); if(p&&p.catch) p.catch(()=>{ if(voiceAudio34===a){ stopVoiceAudio34(); toast("Couldn't play that recording."); } });
 return a;
}
ACT.vrecPlay34=which=>{
 if(voiceAudio34){ stopVoiceAudio34(); return; }
 const src=which==='draft'?vrec34.draft:(S.me.voice&&S.me.voice.audio); if(!src) return;
 playAudio34(src);
};
const _playVoice34=ACT.playVoice;
ACT.playVoice=who=>{
 const v=who==='me'?S.me.voice:(P(who)||{}).voice; if(!v) return;
 if(!v.audio){ stopVoiceAudio34(); return _playVoice34(who); }
 if(_voiceTimer){ clearInterval(_voiceTimer); _voiceTimer=null; }
 if(voiceWho34===who){ stopVoiceAudio34(); return; }
 $$('.wave.playing').forEach(w=>w.classList.remove('playing'));
 playAudio34(v.audio,null,t=>{ const el=$('#vt-'+who); if(el) el.textContent=vfmt34(Math.max(0,Math.ceil((v.sec||0)-t))); });
 voiceWho34=who; const wv=$('#wv-'+who); if(wv) wv.classList.add('playing');
};
const _clearVoice34=ACT.clearVoice;
ACT.clearVoice=()=>{ stopVoiceAudio34(); if(vrec34.rec){ vrec34.cancel=true; ACT.vrecStop34(); } vrec34.draft=null; vrec34.state='idle'; vrec34.msg=''; _clearVoice34(); };
window.addEventListener('hashchange',()=>{
 stopVoiceAudio34();
 if(location.hash!=='#/edit/addons'){ if(vrec34.rec){ vrec34.cancel=true; ACT.vrecStop34(); } if(vrec34.state!=='draft'){ vrec34.state='idle'; vrec34.msg=''; } }
});
/* Me tab: play your own voice prompt */
const _me34=SCR.me;
SCR.me=a=>{ const out=_me34(a); if(!out||!out.html||(a&&a[0])) return out; const vb34=voiceBlock(null,true); if(!vb34) return out;
 const i=out.html.indexOf('<div class="list">'); if(i>=0) out.html=out.html.slice(0,i)+'<div class="mevoice34">'+vb34+'</div>'+out.html.slice(i); return out; };

/* ---------- 4. Live multi-user sync ---------- */
const DEMO_PEOPLE34=PEOPLE.slice();
const L34={uid:null,unsubs:[],msgSubs:{},matchOf:{},media:{},likes:{},count:0,city:null,wl:{},cs:{}};
const isLive34=id=>{ const p=P(id); return !!(p&&p.live); };
function interactive34(){
 const out={}; IC31_TYPES.forEach(([t])=>{ const c=ic31Get(t); if(c&&!c.removed) out[t]=clone(c); }); return out;
}
liveProfileDoc=function(){
 const m=S.me||{}, f={...(m.f||{})};
 const co={...(m.customOther||{})}; if(m.politicsOther&&!co.politics) co.politics=m.politicsOther;
 const photos=(m.photos||[]).slice(0,9).map(String);
 const green=(m.green||[]).filter(Boolean).slice(0,3).map(String), red=(m.red||[]).filter(Boolean).slice(0,3).map(String);
 const prompts=(m.prompts||[]).slice(0,6).filter(p=>Array.isArray(p));
 const v=m.voice&&m.voice.prompt?{prompt:String(m.voice.prompt).slice(0,80),sec:Math.max(1,Math.min(30,Math.round(+m.voice.sec||12))),hasAudio:!!m.voice.audio}:null;
 const doc={
  displayName:String(m.name||'Member').slice(0,40), age:Math.floor(+m.age||0), adultConfirmed:true,
  gender:String(m.gender||''), interestedIn:[...((S.filt&&S.filt.interestedIn&&S.filt.interestedIn.vals)||[])].slice(0,10),
  city:String(m.city||'').slice(0,80), bio:String(m.bio||'').slice(0,1000),
  photos, photoCount:photos.length,
  fields:f, customOther:co, politicsVisible:typeof polShown==='function'?!!polShown():S.me.politicsVisible!==false,
  prompts:prompts.map(p=>p[0]+' | '+p[1]), promptPairs:prompts.map(p=>({q:String(p[0]||''),a:String(p[1]||'')})),
  interests:(m.interests||[]).slice(0,10).map(String),
  greenFlags:green, redFlags:red, flags:{green,red},
  order:profileOrder(), interactive:interactive34(), voice:v,
  extras:{nick:m.nick||'', captions:m.captions||{}, plan:m.plan||'', dateIdeas:m.dateIdeas||[], favs:m.favs||{}, causes:m.causes||[]},
  showOnlineNow:!!S.showOnline, showFoundingBadge:S.showFounding!==false, incognito:!!S.incognito,
 };
 return JSON.parse(JSON.stringify(doc));
};
window.__bangle.liveProfileDoc=liveProfileDoc;
function myMedia34(){
 const out={}; const pd=photoData34();
 (S.me.photos||[]).forEach(id=>{ if(pd[id]) out[id]=pd[id]; });
 if(S.me.voice&&S.me.voice.audio) out.voice=S.me.voice.audio;
 return out;
}
async function syncMedia34(){
 const want=myMedia34();
 for(const id of Object.keys(want)){
  if(L34.media[id]===want[id]) continue;
  const r=await BB().saveMedia(id,id==='voice'?'voice':'photo',want[id]);
  if(r&&r.ok) L34.media[id]=want[id]; else bbSync.lastError=(r&&(r.message||r.reason))||'media not saved';
 }
 for(const id of Object.keys(L34.media)){ if(!want[id]){ const r=await BB().deleteMedia(id); if(r&&r.ok) delete L34.media[id]; } }
}
const _push34=pushLiveProfile;
pushLiveProfile=async function(force){
 if(!bbSignedIn()) return;
 if(bbSync.pulledFor!==BB().state.uid||L34.pulling) return;
 await _push34(force);
 if(!bbSync.lastError) await syncMedia34();
};
const EXTRA34=['nick','captions','order','plan','dateIdeas','favs','causes','voice','poll'];
function splitProfile34(d){
 const f={...(d.fields||{})}; const x={...(d.extras||{})};
 EXTRA34.forEach(k=>{ if(k in f){ if(x[k]===undefined) x[k]=f[k]; delete f[k]; } });
 const order=Array.isArray(d.order)?d.order:(Array.isArray(x.order)?x.order:ORDER_KEYS.slice());
 const voice=d.voice!==undefined?d.voice:(x.voice||null);
 const prompts=Array.isArray(d.promptPairs)?d.promptPairs.map(p=>[p.q||'',p.a||'']):(d.prompts||[]).map(s=>{ const t=String(s); const i=t.indexOf(' | '); return i<0?[t,'']:[t.slice(0,i),t.slice(i+3)]; });
 const inter=d.interactive||(x.poll?{poll:x.poll}:{});
 return {f,x,order,voice,prompts,inter};
}
function applyMyProfile34(d,media){
 const {f,x,order,voice,prompts,inter}=splitProfile34(d);
 const m=S.me; media=media||{};
 m.name=d.displayName||m.name; m.age=d.age||m.age; m.gender=d.gender||m.gender; m.city=d.city||m.city; m.bio=d.bio||'';
 m.f=f; m.customOther={...(d.customOther||{})};
 m.nick=x.nick||''; m.captions={...(x.captions||{})}; m.plan=x.plan||''; m.dateIdeas=(x.dateIdeas||[]).slice(); m.date=m.dateIdeas[0]||'';
 m.favs=clone(x.favs||{}); m.causes=(x.causes||[]).slice();
 m.photoData={}; Object.keys(media).forEach(k=>{ if(k.startsWith('up-')) m.photoData[k]=media[k]; });
 m.photos=(d.photos||[]).filter(id=>!String(id).startsWith('up-')||m.photoData[id]).slice(0,9);
 m.order=order.slice(); m.prompts=prompts; m.interests=(d.interests||[]).slice();
 m.green=(d.greenFlags||[]).slice(); m.red=(d.redFlags||[]).slice();
 m.voice=voice&&voice.prompt?Object.assign({prompt:voice.prompt,sec:voice.sec||12},media.voice?{audio:media.voice}:{}):null;
 m.icards={}; IC31_TYPES.forEach(([t])=>{ if(inter[t]) m.icards[t]=clone(inter[t]); });
 m.poll=inter.poll?{q:inter.poll.q,opts:(inter.poll.opts||[]).slice()}:null; if(!inter.poll) m.icards.poll={removed:true};
 if(inter.dates){ m.dateIdeas=(inter.dates.items||[]).slice(); m.date=m.dateIdeas[0]||''; } else if(d.interactive){ m.dateIdeas=[]; m.date=''; m.icards.dates={removed:true}; }
 m.politicsVisible=d.politicsVisible!==false;
 if(Array.isArray(d.interestedIn)&&d.interestedIn.length) S.filt.interestedIn.vals=d.interestedIn.slice();
 S.showOnline=!!d.showOnlineNow; S.incognito=!!d.incognito;
 migrate();
}
function liveIc34(inter){
 const c={}; if(!inter) return c;
 if(inter.poll&&inter.poll.q) c.poll={q:inter.poll.q,opts:(inter.poll.opts||[]).filter(Boolean)};
 if(inter.wyr&&inter.wyr.a&&inter.wyr.b) c.wyr=[inter.wyr.a,inter.wyr.b];
 if(inter.ttl&&Array.isArray(inter.ttl.items)){ c.ttl=inter.ttl.items.slice(); c.lie=+inter.ttl.lie||0; }
 if(inter.hot&&inter.hot.q) c.hot=inter.hot.q;
 if(inter.vibe&&inter.vibe.q) c.vibe={q:inter.vibe.q,lo:inter.vibe.lo||'',hi:inter.vibe.hi||'',pick:+inter.vibe.pick||5};
 if(inter.guess&&Array.isArray(inter.guess.items)) c.guess={q:inter.guess.q||'',items:inter.guess.items.slice(),top:+inter.guess.top||0};
 if(inter.dates&&Array.isArray(inter.dates.items)) c.dates=inter.dates.items.filter(Boolean);
 return c;
}
const safeImg34=s=>typeof s==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s)?s:'';
const safeAudio34=s=>typeof s==='string'&&/^data:audio\/[a-z0-9.+-]+(;[a-z0-9=.,-]+)*;base64,[A-Za-z0-9+/=]+$/i.test(s)?s:'';
function livePerson34(d,media){
 const {f,x,order,voice,prompts,inter}=splitProfile34(d); media=media||{};
 const ids=(d.photos||[]).map(String); const caps=x.captions||{};
 const urls=[], capList=[];
 ids.forEach(id=>{ let u=''; if(id.startsWith('up-')) u=safeImg34(media[id]); else if(/^[a-z0-9-]+$/.test(id)&&!id.startsWith('sample')) u='img/'+id+'.jpg'; if(u){ urls.push(u); capList.push(caps[id]||''); } });
 if(!urls.length) urls.push('img/icon-violet.png');
 if(d.politicsVisible===false) delete f.politics;
 if(d.customOther) f.customOther={...d.customOther};
 const ic=liveIc34(inter);
 const p={id:d.uid,live:true,no:1,name:d.displayName||'Member',age:d.age||21,nick:x.nick||'',gender:d.gender||'',dist:0,city:d.city||'',
  tier:'verified',verified:d.verified===true,roleBadges:Array.isArray(d.roleBadges)?d.roleBadges.slice():[],reply:false,online:false,likesYou:false,bio:d.bio||'',interests:(d.interests||[]).slice(),job:f.job||'',f,
  prompts,plan:x.plan||'',green:(d.greenFlags||[]).slice(),red:(d.redFlags||[]).slice(),friends:[],photo:urls[0],livePhotos:urls,captions:capList.slice(1),
  favs:x.favs||{},causes:x.causes||[],dateIdeas:ic.dates||(x.dateIdeas||[]),poll:ic.poll||null,
  order:order.filter((k,i,a)=>ORDER_KEYS.includes(k)&&a.indexOf(k)===i).concat(ORDER_KEYS.filter(k=>!order.includes(k))),
  voice:voice&&voice.prompt?{prompt:voice.prompt,sec:voice.sec||12,audio:safeAudio34(media.voice)||undefined}:null};
 IC27[p.id]=ic;
 const lk=L34.likes[p.id]; if(lk) markLiker34(p,lk);
 return p;
}
function markLiker34(p,lk){
 p.likesYou=true; p.standout=lk.kind==='frontRow'?(lk.note||'Sent you a Front Row'):undefined;
 const ans=(lk.answers||[]).filter(a=>a&&a.t);
 if(ans.length){ THEIR27[p.id]={answers:ans}; SPARK_THEM[p.id]={liked:ans[0].t,items:ans.slice(1).map(a=>[a.k,a.t])}; }
 else { delete THEIR27[p.id]; delete SPARK_THEM[p.id]; }
}
function upsertPerson34(p){ const i=PEOPLE.findIndex(q=>q.id===p.id); if(i>=0) PEOPLE[i]=p; else PEOPLE.push(p); return p; }
async function fetchPerson34(uid,d){
 if(!d){ const r=await BB().loadProfile(uid); if(!r||!r.ok||!r.profile) return null; d=r.profile; }
 const needMedia=(d.photos||[]).some(id=>String(id).startsWith('up-'))||(d.voice&&d.voice.hasAudio);
 let media={}; if(needMedia){ const r=await BB().loadMedia(uid); if(r&&r.ok) media=r.media; }
 return livePerson34(d,media);
}
function stopLive34(){
 L34.unsubs.forEach(u=>{ try{ u(); }catch(e){} }); L34.unsubs=[];
 Object.values(L34.msgSubs).forEach(u=>{ try{ u(); }catch(e){} }); L34.msgSubs={};
 L34.uid=null; L34.wlAll=false; L34.seenInit={}; L34.matchOf={}; L34.media={}; L34.likes={}; L34.count=0; L34.wl={}; L34.cs={};
 bbSync.pulledFor=null; bbSync.lastProfile=''; bbSync.lastStatus='';
 PEOPLE.splice(0,PEOPLE.length,...DEMO_PEOPLE34);
}
/* Live people only exist after the backend loads; drop stale live ids from the saved state until then. */
(function cleanStale34(){
 const known=id=>!!P(id);
 S.matches=(S.matches||[]).filter(known); S.liked=(S.liked||[]).filter(known); S.passed=(S.passed||[]).filter(known);
 S.blocked=(S.blocked||[]).filter(known); S.closed=(S.closed||[]).filter(known); S.hist=(S.hist||[]).filter(h=>known(h.id));
 Object.keys(S.chats||{}).forEach(k=>{ if(!known(k)) delete S.chats[k]; });
 Object.keys(S.unread||{}).forEach(k=>{ if(!known(k)) delete S.unread[k]; });
 if(S.so&&Array.isArray(S.so.ids)) S.so.ids=S.so.ids.filter(known);
})();

const _pull34=pullLiveState;
pullLiveState=async function(){
 if(!bbSignedIn()) return;
 const uid=BB().state.uid; if(L34.uid===uid) return;
 if(L34.uid) stopLive34();
 L34.uid=uid; L34.pulling=true;
 try{
  const lp=await BB().loadProfile(uid);
  if(L34.uid!==uid) return;
  if(lp&&lp.ok&&lp.profile){
   const mr=await BB().loadMedia(uid); const media=mr&&mr.ok?mr.media:{};
   L34.media={...media};
   if(S.account.syncedUid!==uid){ applyMyProfile34(lp.profile,media); bbSync.lastProfile=JSON.stringify(liveProfileDoc()); }
   else bbSync.lastProfile='';
   S.account.syncedUid=uid;
  } else if(lp&&lp.ok){ S.account.syncedUid=uid; }
  L34.pulling=false;
  if(lp&&lp.ok&&!lp.profile){ await pushLiveProfile(true); }
  bbSync.pulledFor=null;
  const keep=bbSync.lastProfile;
  await _pull34();
  bbSync.lastProfile=keep;
  scheduleLiveSync();
  await startLive34(uid);
 }catch(e){ L34.pulling=false; bbSync.lastError=String(e&&e.message||e); }
};
async function startLive34(uid){
 const feed=await BB().queryDiscoverFeed({limit:40});
 if(L34.uid!==uid) return;
 const docs=(feed&&feed.ok&&feed.profiles)||[];
 const people=(await Promise.all(docs.map(d=>fetchPerson34(d.uid,d).catch(()=>null)))).filter(Boolean);
 if(L34.uid!==uid) return;
 L34.count=people.length;
 PEOPLE.splice(0,PEOPLE.length,...people,...(people.length<5?DEMO_PEOPLE34:DEMO_PEOPLE34.filter(p=>S.matches.includes(p.id))));
 L34.unsubs.push(BB().subscribeIncomingLikes(async list=>{
  if(L34.uid!==uid) return;
  const next={}; list.forEach(l=>{ next[l.fromUid]=l; });
  Object.keys(L34.likes).forEach(id=>{ if(!next[id]){ const p=P(id); if(p&&p.live){ p.likesYou=false; p.standout=undefined; } } });
  L34.likes=next;
  for(const id of Object.keys(next)){ let p=P(id); if(!p){ p=await fetchPerson34(id); if(p&&L34.uid===uid) upsertPerson34(p); } if(p&&p.live) markLiker34(p,next[id]); }
  softRender34(['likes','discover']);
 }));
 L34.unsubs.push(BB().subscribeMatches(async list=>{
  if(L34.uid!==uid) return;
  const active=new Set();
  for(const mt of list){
   const other=(mt.members||[]).find(x=>x!==uid); if(!other) continue;
   active.add(other); L34.matchOf[other]=mt.id;
   let p=P(other); if(!p){ p=await fetchPerson34(other); if(L34.uid!==uid) return; if(!p) continue; upsertPerson34(p); }
   if(!S.matches.includes(other)){ S.matches.push(other); S.liked=S.liked.filter(x=>x!==other); }
   S.chats[other]=S.chats[other]||[];
   if(!L34.msgSubs[other]) L34.msgSubs[other]=BB().subscribeMessages(mt.id,msgs=>onLiveMsgs34(other,msgs));
  }
  Object.keys(L34.matchOf).forEach(id=>{ if(!active.has(id)){ if(L34.msgSubs[id]){ L34.msgSubs[id](); delete L34.msgSubs[id]; } delete L34.matchOf[id]; S.matches=S.matches.filter(x=>x!==id); } });
  save(); softRender34(['chats','likes','discover']);
 }));
 await loadCounters34();
 softRender34(['discover','likes','chats','me','explore','settings','standouts','edit','preview','photos']);
}
function msgTime34(ts){ const d=ts&&ts.toDate?ts.toDate():new Date(); let h=d.getHours(); const m=d.getMinutes(), ap=h>=12?'PM':'AM'; h=h%12||12; return h+':'+String(m).padStart(2,'0')+' '+ap; }
function onLiveMsgs34(id,msgs){
 const me=L34.uid; if(!me) return;
 const old=S.chats[id]||[]; const oldIds=new Set(old.filter(m=>m.mid).map(m=>m.mid));
 const local=old.filter(m=>!m.mid&&m.k);
 const pending=old.filter(m=>m.pending);
 const next=msgs.map(d=>{
  const rx={}; Object.keys(d.reactions||{}).forEach(u=>{ rx[u===me?'me':id]=d.reactions[u]; });
  const o={f:d.senderUid===me?'me':id,t:d.text||'',at:msgTime34(d.createdAt),mid:d.id,rx};
  if(d.type==='goodbye'){ o.k='sys'; }
  return o;
 });
 const fresh=next.filter(m=>m.f===id&&!oldIds.has(m.mid));
 const r=curRoute(); const open=r.name==='chat'&&r.args[0]===id;
 S.chats[id]=next.concat(pending.filter(pm=>!next.some(n=>n.f==='me'&&n.t===pm.t&&!oldIds.has(n.mid))),local);
 if(fresh.length&&!open&&L34.seenInit&&L34.seenInit[id]) S.unread[id]=(S.unread[id]||0)+fresh.length;
 L34.seenInit=L34.seenInit||{}; L34.seenInit[id]=true;
 if(open){ rxKeep(()=>refreshMsgs(id)); if(fresh.length){ const el=$('#msgs'); if(el) el.scrollTop=el.scrollHeight; } }
 else softRender34(['chats']);
}
const _doLike34=doLike;
doLike=function(id,note){
 const p=P(id); if(!p||!p.live||!bbSignedIn()) return _doLike34(id,note);
 if(!isVer()&&S.likesToday>=likeCap()){ likeLimitSheet(); return 'limit'; }
 v27S();
 const a=ansCount(id)&&canAnswer(p)?clone(ansOf(id)):null;
 const lines=a?bundleLines(p,a,false).map(l=>({k:l.k,t:l.t})):[];
 if(a) S.myBundle[id]=a;
 delete S.ans[id]; trayReview=false;
 S.likesToday++; if(!S.liked.includes(id)) S.liked.push(id); S.hist.push({t:'like',id}); save(); vibe(25);
 const kind=note?'frontRow':'like';
 if(curRoute().name==='discover') renderDeck(); else afterListAct(note?'Front Row sent to '+p.name+' ★':'Liked '+p.name+'. If they like you back, it\'s a match.');
 if(note&&curRoute().name==='discover') toast('Front Row sent to '+p.name+' ★');
 (async()=>{
  await pushLiveProfile(false);
  const r=await BB().recordSwipeAndCheckMatch(id,kind,note||'',lines);
  if(!r||!r.ok){ S.liked=S.liked.filter(x=>x!==id); S.hist=S.hist.filter(h=>h.id!==id); S.likesToday=Math.max(0,S.likesToday-1); save(); toast("That like didn't go through. Please try again."); softRender34(['discover']); return; }
  if(r.matched){
   L34.matchOf[id]=r.matchId;
   if(!S.matches.includes(id)) S.matches.push(id); S.chats[id]=S.chats[id]||[]; S.liked=S.liked.filter(x=>x!==id); S.hist=[]; save();
   if(note) BB().sendChatMessage(r.matchId,note);
   vibe([40,50,90]); go('#/match/'+id);
  }
 })();
 return 'ok';
};
const _doPass34=doPass;
doPass=function(id){ _doPass34(id); if(isLive34(id)&&bbSignedIn()) bbCall('recordSwipeAndCheckMatch',id,'pass'); };
const _undo34=ACT.undo;
ACT.undo=()=>{ const h=S.hist[S.hist.length-1]; _undo34(); if(h&&isLive34(h.id)&&bbSignedIn()) bbCall('undoSwipe',h.id); };
const _sendMsg34=sendMsg;
sendMsg=function(id){
 const mid=L34.matchOf[id]; if(!isLive34(id)||!mid||!bbSignedIn()) return _sendMsg34(id);
 const inp=$('#msgin'); const t=(inp.value||'').trim(); if(!t) return;
 const m={f:'me',t,at:timeNow(),pending:true};
 (S.chats[id]=S.chats[id]||[]).push(m); inp.value=''; vibe(6); refreshMsgs(id);
 BB().sendChatMessage(mid,t).then(r=>{ if(!r||!r.ok){ S.chats[id]=(S.chats[id]||[]).filter(x=>x!==m); refreshMsgs(id); toast("Message didn't send. Please try again."); } });
};
const _rxPick34=ACT.rxPick;
ACT.rxPick=v=>{
 const parts=v.split('|'); const id=parts[0], i=+parts[1], e=parts.slice(2).join('|');
 const m=(S.chats[id]||[])[i]; const mid=L34.matchOf[id];
 if(!isLive34(id)||!mid||!m||!m.mid||!bbSignedIn()) return _rxPick34(v);
 m.rx=m.rx||{}; const had=m.rx.me===e; if(had) delete m.rx.me; else m.rx.me=e;
 rxOpen=null; vibe(8); rxKeep(()=>refreshMsgs(id));
 BB().setReaction(mid,m.mid,had?'':e).then(r=>{ if(!r||!r.ok) toast("That reaction didn't save."); });
};
const _block34=ACT.blockDo; ACT.blockDo=id=>{ if(isLive34(id)&&bbSignedIn()) bbCall('blockUser',id); return _block34(id); };
const _unblock34=ACT.unblock; ACT.unblock=id=>{ if(isLive34(id)&&bbSignedIn()) bbCall('unblockUser',id); return _unblock34(id); };
const _rep34=ACT.repSend; ACT.repSend=()=>{ if(rep&&rep.reason&&rep.text.trim().length>=3&&isLive34(rep.id)&&bbSignedIn()){ bbCall('submitReport',rep.id,rep.reason,rep.text,L34.matchOf[rep.id]||''); if(rep.block) bbCall('blockUser',rep.id); } return _rep34(); };
const _good34=ACT.goodbyeSend; ACT.goodbyeSend=id=>{ const mid=L34.matchOf[id]; _good34(id); if(isLive34(id)&&mid&&bbSignedIn()) setTimeout(()=>{ if((S.closed||[]).includes(id)) bbCall('unmatch',mid,'Thanks for chatting. Wishing you the best.'); },5600); };
const _reset34=ACT.resetDeck; ACT.resetDeck=()=>{ _reset34(); Object.keys(L34.matchOf).forEach(id=>{ if(!S.matches.includes(id)) S.matches.push(id); S.chats[id]=S.chats[id]||[]; }); save(); };

/* ---------- City waitlist + Coming Soon Notify me ---------- */
const CITIES34=['Detroit','Ann Arbor','Grand Rapids','Chicago','New York City','Los Angeles','Atlanta','Houston','Miami','Seattle'];
const cityId34=c=>String(c||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60);
const cityGoal34=c=>['new-york','new-york-city','nyc','los-angeles','la'].includes(cityId34(c))?1500:500;
const NOTIFY_GOAL34=1000;
const CS34=['double','events','group'];
const homeCity34=()=>S.me.city||'Detroit';
const num34=n=>Number(n||0).toLocaleString('en-US');
function wlLocal34(){ if(!S.waitlist||typeof S.waitlist!=='object') S.waitlist={}; return S.waitlist; }
function wlState34(city){
 const id=cityId34(city), goal=cityGoal34(id);
 if(bbSignedIn()&&L34.wl[id]) return L34.wl[id];
 const joined=!!wlLocal34()[id];
 return {cityId:id,city,members:joined?1:0,verified:joined&&isVer()?1:0,goal,open:false,joined};
}
function csState34(k){
 if(bbSignedIn()&&L34.cs[k]) return L34.cs[k];
 const on=!!S.notify[k]; return {taps:on?1:0,goal:NOTIFY_GOAL34,unlocked:false,on};
}
async function loadCounters34(){
 if(!bbSignedIn()) return;
 const city=homeCity34();
 await Promise.all(CS34.map(async k=>{ const r=await BB().getNotifyMe(city,k); if(r&&r.ok){ L34.cs[k]=r.counter; S.notify[k]=!!r.counter.on; } }));
 const w=await BB().getWaitlist(city); if(w&&w.ok) L34.wl[cityId34(city)]=w.waitlist;
}
const bar34=(n,goal,label)=>{ const pct=Math.max(0,Math.min(100,n/goal*100)); return '<div class="cnt34"><div class="cnt34-t"><span>'+num34(n)+' of '+num34(goal)+' '+label+'</span></div><div class="prog" role="progressbar" aria-label="Profile completeness" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="'+goal+'"><i style="width:'+(n>0?Math.max(pct,2):0)+'%"></i></div></div>'; };
function wlCard34(city){
 const w=wlState34(city); const goal=cityGoal34(city); const open=w.open||w.verified>=goal;
 return '<div class="card wl34" data-city="'+esc(cityId34(city))+'"><div class="row"><b class="sp">'+esc(city)+'</b><span class="acct-pill'+(open?' in':'')+'">'+(open?'Open':'Waitlist')+'</span></div>'
  +bar34(w.verified||0,goal,'Verified to open')
  +'<div class="sub tiny mt4">'+num34(w.members||0)+' '+(w.members===1?'person':'people')+' on the list</div>'
  +(open?'':'<button type="button" class="btn '+(w.joined?'sec ':'')+'sm mt8" data-a="wlToggle34" data-v="'+esc(city)+'">'+(w.joined?'Leave waitlist':'Join waitlist')+'</button>')+'</div>';
}
SCR.waitlist=()=>({tab:null,html:topbar('City waitlist','#/explore')+'<div class="pad" style="padding-top:0"><p class="sub small" style="margin:0 4px 12px">A city opens once 500 Verified members join. New York City and Los Angeles open at 1,500.</p>'
 +[homeCity34()].concat(CITIES34.filter(c=>cityId34(c)!==cityId34(homeCity34()))).map(wlCard34).join('')+'</div>',
 after(){ if(bbSignedIn()&&!L34.wlAll){ L34.wlAll=true; Promise.all(CITIES34.map(async c=>{ const r=await BB().getWaitlist(c); if(r&&r.ok) L34.wl[cityId34(c)]=r.waitlist; })).then(()=>softRender34(['waitlist'])); } }});
ACT.wlToggle34=async city=>{
 const id=cityId34(city); const w=wlState34(city); const on=!w.joined;
 if(bbSignedIn()){
  await pushLiveProfile(false);
  const r=await BB().setWaitlist(city,on);
  if(!r||!r.ok){ toast("Couldn't update the waitlist. Please try again."); return; }
  L34.wl[id]=r.waitlist;
 } else { if(on) wlLocal34()[id]=true; else delete wlLocal34()[id]; save(); }
 render(); toast(on?"You're on the "+city+' waitlist.':'You left the '+city+' waitlist.');
};
SCR.explore=()=>{
 const cards=[
  {k:'outTonight',t:'Out Tonight',d:'Meet up in public on a night out without matching first. 21+ and Verified only. Off by default.',bg:'linear-gradient(135deg,#2b1457,#6C3CE9)',av:['maya','kenji','priya']},
  {k:'double',t:'Double dates',d:'Bring a friend. Four people, one plan.',bg:'linear-gradient(135deg,#FFC9A0,#FF9CC0)',av:['maya','diego','priya','theo']},
  {k:'events',t:'Events',d:'Wrist Stamp nights near you. Bar events are 21+.',bg:'linear-gradient(135deg,#120a26,#2b1457)',stamp:true},
  {k:'group',t:'Group hangouts',d:'3 to 6 people, one plan, a chat just for the group.',bg:'linear-gradient(135deg,#B9C7FF,#D9B5FF)',av:['dana','jess','leo','andre','nia']}];
 const city=homeCity34();
 const body=cards.map(c=>{
  const cs=CS34.includes(c.k); const st=cs?csState34(c.k):{on:!!S.notify[c.k]};
  const unlocked=cs&&(st.unlocked||st.taps>=NOTIFY_GOAL34);
  const tag=cs?'<span class="acct-pill'+(unlocked?' in':'')+' cs34">'+(unlocked?'Unlocked':'Coming Soon')+'</span>':'';
  const btn=unlocked?'<button class="btn sm" data-a="explorePreview" data-v="'+c.k+'" style="width:auto;display:inline-flex">Open</button>'
   :st.on?'<span class="notified">'+svg('check','style="width:16px;height:16px" stroke-width="3"')+(cs?" We'll notify you":" You're in")+'</span> <button class="btn quiet sm" data-a="notify" data-v="'+c.k+'" style="display:inline-flex;width:auto">Undo</button>'
   :'<button class="btn sm" data-a="notify" data-v="'+c.k+'" style="width:auto;display:inline-flex">'+svg('plus','style="width:16px;height:16px"')+(cs?' Notify me':' Count me in')+'</button>';
  return '<div class="xcard" data-x="'+c.k+'"'+(c.k==='events'?' data-a="explorePreview" data-v="events"':'')+'><div class="ban" style="background:'+c.bg+'">'+(c.stamp?'<img src="img/wrist-stamp.png" alt="Wrist Stamp" style="height:84px">':c.av.map(a=>'<span class="av" style="background-image:url(img/'+a+'.jpg)"></span>').join(''))+'</div>'
   +'<div class="bd"><div class="row gap8"><b>'+c.t+'</b>'+tag+'</div><div class="sub small" style="margin:2px 0 10px">'+c.d+'</div>'
   +(cs?bar34(st.taps||0,NOTIFY_GOAL34,'taps to unlock in '+esc(city)):'')
   +'<div class="row gap8" style="flex-wrap:wrap">'+btn+(unlocked?'':'<button class="btn sec sm" data-a="explorePreview" data-v="'+c.k+'" style="width:auto;display:inline-flex">Preview</button>')+'</div></div></div>';
 }).join('');
 const w=wlState34(city);
 const wl='<button type="button" class="card wlentry34" data-a="go" data-v="#/waitlist"><div class="row"><b class="sp">'+esc(city)+' city waitlist</b>'+svg('chev','style="width:18px;height:18px;color:#aaa6bf"')+'</div>'+bar34(w.verified||0,cityGoal34(city),'Verified to open')+'</button>';
 return {tab:'explore',html:discoverShell('x')+'<div style="padding:4px 16px 20px;overflow:visible"><h1>Explore</h1><p class="sub mt4" style="margin-bottom:14px">More ways to meet people.</p>'+wl+body
  +'<p class="center sub small">Tap Notify me on what you\'d use most.<br>Each one unlocks in '+esc(city)+' at 1,000 taps.</p></div></div>'};
};
async function setNotify34(k,on){
 if(CS34.includes(k)&&bbSignedIn()){
  await pushLiveProfile(false);
  const r=await BB().setNotifyMe(homeCity34(),k,on);
  if(!r||!r.ok){ toast("Couldn't save that. Please try again."); return false; }
  L34.cs[k]=r.counter;
 }
 S.notify[k]=on; save(); return true;
}
const notifyMsg34=k=>CS34.includes(k)?"We'll notify you when it unlocks.":"You're counted in. Thanks for letting us know.";
ACT.notify=async k=>{ const on=!(CS34.includes(k)?csState34(k).on:S.notify[k]); if(await setNotify34(k,on)){ render(); if(on) toast(notifyMsg34(k)); } };
ACT.exploreCountIn=async k=>{ if(await setNotify34(k,true)) closeSheet(()=>{ render(); setTimeout(()=>toast(notifyMsg34(k)),80); }); };
const _xprev34=ACT.explorePreview;
ACT.explorePreview=k=>{ _xprev34(k); if(!CS34.includes(k)) return; const b=$('#layer [data-a=exploreCountIn]'); if(b) b.textContent='Notify me'; };

window.__bangle.p3={L:L34,livePerson34,applyMyProfile34,wlState34,csState34,cityGoal34,vrec:vrec34,compressPhoto34,doLike:(id,n)=>doLike(id,n),sendMsg:id=>sendMsg(id),act:(n,v)=>ACT[n](v),people:()=>PEOPLE};

/* ================= Phase 3 M2a (Dec 27 2026, v=35): Didit ID check + Service Badges ================= */
const SB_GROUPS=[
 ['First Responders',['firefighter','police','emt']],
 ['Medical',['doctor','nurse','medical']],
 ['Education',['teacher']],
 ['Military',['military']]];
const SB_ROLES={
 firefighter:{t:'Firefighter',s:'Firefighter',e:'🚒',g:'resp',doc:'your department ID or union card'},
 police:{t:'Police',s:'Police',e:'🚓',g:'resp',doc:'your department ID or union card'},
 emt:{t:'EMT / Paramedic',s:'EMT / Paramedic',e:'🚑',g:'resp',doc:'your EMS ID or EMT/paramedic license'},
 doctor:{t:'Doctor (MD/DO)',s:'Doctor',e:'🩺',g:'med',npi:true,doc:'your hospital ID or medical license'},
 nurse:{t:'Nurse (RN/LPN/APRN)',s:'Nurse',e:'💉',g:'med',npi:true,doc:'your hospital ID or nursing license'},
 medical:{t:'Medical Staff',s:'Medical Staff',e:'🏥',g:'med',npi:true,doc:'your work ID or license'},
 teacher:{t:'Teacher / Educator',s:'Teacher',e:'🍎',g:'edu',doc:'your school ID or teaching license'},
 military:{t:'Military / Veteran',s:'Military / Veteran',e:'🎖️',g:'mil',doc:'your military or veteran ID'}};
const sbRoleKey=v=>{ if(SB_ROLES[v]) return v; const l=String(v||'').toLowerCase(); return Object.keys(SB_ROLES).find(k=>SB_ROLES[k].t.toLowerCase()===l||SB_ROLES[k].s.toLowerCase()===l)||''; };
const sbChip=(k,cls='')=>{ const r=SB_ROLES[k]; return r?'<span class="sbchip '+cls+'" data-sb="'+k+'" aria-label="Service Badge: '+esc(r.s)+'"><span aria-hidden="true">'+r.e+'</span>'+esc(r.s)+svg('check','stroke-width="3"')+'</span>':''; };
function sbS(){ if(!S.sb||typeof S.sb!=='object') S.sb={badges:{},req:null}; if(!S.sb.badges) S.sb.badges={}; return S.sb; }
const myBadges=()=>isVer()?Object.keys(sbS().badges).filter(k=>SB_ROLES[k]):[];
const myBadgeChips=(cls='')=>myBadges().map(k=>sbChip(k,cls)).join('');
const personBadge=p=>{ if(!p) return ''; if(p.live) return p.verified&&Array.isArray(p.roleBadges)?(p.roleBadges.map(sbRoleKey).find(Boolean)||''):''; return ROLE[p.id]||''; };
const capName=s=>String(s||'').toLowerCase().replace(/(^|[\s'-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());

/* ---- Didit ---- */
const diditIsLive=()=>!!(BB()&&BB().diditLive&&BB().diditLive());
const badgeTestMode=()=>!diditIsLive();
function sandboxLegal(){
 const parts=String(S.me.name||'Alex').trim().split(/\s+/).filter(Boolean);
 return {first:capName(parts[0]||'Alex'),last:parts.length>1?capName(parts[parts.length-1]):'Brooks'};
}
function legalName35(){
 const v=S.idCheck;
 if(v&&v.status==='approved'&&v.legalName&&v.legalName.first) return v.legalName;
 if(badgeTestMode()&&isVer()) return sandboxLegal();
 return null;
}
const fullLegal=n=>n?(n.first+' '+(n.last||'')).trim():'';
const diditBanner=()=>diditIsLive()?'':'<div class="banner didit-test" role="note">TEST MODE · No real ID is read or kept, and nothing is charged.</div>';
const diditTag='<div class="didit-tag"><span class="didit-mark" aria-hidden="true">D</span><span>ID check by <b>Didit</b></span></div>';
const diditSteps=n=>'<ol class="didit-steps" aria-label="Verification steps">'+['ID photo','Selfie','Verified'].map((t,i)=>'<li class="'+(i+1<n?'done':i+1===n?'on':'')+'"'+(i+1===n?' aria-current="step"':'')+'><i>'+(i+1<n?'✓':i+1)+'</i>'+t+'</li>').join('')+'</ol>';
const diditTop=to=>'<div class="row"><button type="button" class="ibtn" data-a="back" data-v="'+to+'" aria-label="Back">'+svg('back')+'</button></div>';
let diditUnsub=null, diditBusy=false;
function grantVerified35(){
 if(!S.welcomed){ S.welcomed=true; if(rank()<1) S.tier='verified'; syncFounding(); S.bal.openers+=15;S.bal.boosts+=1;S.bal.standouts+=3;S.adFreeDays=10; vibe([20,30,40]); }
 else if(rank()<1){ S.tier='verified'; syncFounding(); }
 save();
}
function handleDiditStatus35(v){
 if(!v) return;
 const st=v.status;
 if(st==='approved'){
  S.idCheck={status:'approved',provider:'didit',mode:'live',legalName:v.legalName||null,at:Date.now()};
  grantVerified35();
  if(diditUnsub){ diditUnsub(); diditUnsub=null; }
  if(curRoute().name==='verify') replaceHash('#/verify?s=done'); else softRender34();
  return;
 }
 if(st==='declined'||st==='review'||st==='pending'||st==='error'){
  S.idCheck={status:st,provider:'didit',mode:'live',at:Date.now()}; save();
  const r=curRoute(); if(r.name==='verify'&&r.q.s==='live') render();
 }
}
function watchDidit35(){ if(diditUnsub||!bbSignedIn()||!BB().subscribeDiditStatus) return; diditUnsub=BB().subscribeDiditStatus(handleDiditStatus35); }
ACT.verifyGo=async()=>{
 if(!S._face||diditBusy) return;
 const B=BB();
 if(!B||!B.startDiditVerification){ go('#/verify?s=id'); return; }
 diditBusy=true;
 let r; try{ r=await B.startDiditVerification({consent:true,callback:location.origin+location.pathname+'#/verify?s=live'}); } finally{ diditBusy=false; }
 if(r&&r.sandbox){ go('#/verify?s=id'); return; }
 if(!r||!r.ok){ toast((r&&r.message)||"Couldn't start the ID check. Please try again."); return; }
 S.idCheck={status:'pending',provider:'didit',mode:'live',at:Date.now()}; save();
 watchDidit35();
 location.assign(r.url);
};
ACT.diditRetry35=async()=>{ const r=BB()&&BB().getDiditStatus?await BB().getDiditStatus():null; if(r&&r.ok) handleDiditStatus35(r.verification); render(); };
SCR.verify=(a,q)=>{
 const s=q.s, liveD=diditIsLive();
 if(s==='live'){
  const st=(S.idCheck&&S.idCheck.status)||'pending';
  const msg={pending:['Finishing your ID check','Didit is checking your ID and selfie. This page updates by itself.'],review:['Your ID check is in review','We will unlock Verified as soon as the review is done.'],declined:["We couldn't verify your ID",'Please try again with a clear photo of your ID and a well-lit selfie.'],error:["Couldn't check your status",'Check your connection and try again.']}[st]||['Finishing your ID check','This page updates by itself.'];
  return {tab:null,html:'<div class="pad center" style="padding-top:90px" role="status">'+diditTag+'<h1 class="mt16">'+msg[0]+'</h1><p class="sub mt8">'+msg[1]+'</p>'+(st==='declined'?'<button class="btn mt16" data-a="replace" data-v="#/verify">Try again</button>':'<button class="btn sec mt16" data-a="diditRetry35">Check again</button>')+'<button class="btn quiet mt8" data-a="go" data-v="#/discover">Back to Discover</button></div>',after(){ watchDidit35(); }};
 }
 if(liveD&&['id','selfie','idok','selfieok','checking'].includes(s)) return {redirect:'#/verify'};
 if(s==='id') return {tab:null,html:'<div class="pad">'+diditTop('#/verify')+diditBanner()+diditTag+'<h1 class="mt8">Photo of your ID</h1><p class="sub mt4">Driver\'s license, state ID or passport.</p>'+diditSteps(1)
  +'<button type="button" class="card center didit-drop" data-a="go" data-v="#/verify?s=idok"><span class="didit-ic">'+svg('camera')+'</span><b>Tap to use a sample ID</b><span class="sub small">Test mode: no real ID is read or kept</span></button></div>'};
 if(s==='idok'){ const n=sandboxLegal(); return {tab:null,html:'<div class="pad">'+diditTop('#/verify?s=id')+diditBanner()+diditTag+'<h1 class="mt8">Check your ID photo</h1><p class="sub mt4">Make sure every corner is in the frame and the text is easy to read.</p>'+diditSteps(1)
  +'<div class="didit-idcard" role="img" aria-label="Sample ID card for '+esc(fullLegal(n))+'"><div class="didit-idtop">SAMPLE ID</div><div class="didit-idbody"><span class="didit-idph" style="'+meAv()+'"></span><span><small>Name</small><b>'+esc(fullLegal(n))+'</b><small>Age</small><b>'+esc(S.me.age)+'</b></span></div></div>'
  +'<button type="button" class="btn mt16" data-a="go" data-v="#/verify?s=selfie">Use this ID photo</button><button type="button" class="btn quiet mt8" data-a="back" data-v="#/verify?s=id">Retake</button></div>'}; }
 if(s==='selfie') return {tab:null,html:'<div class="pad">'+diditTop('#/verify?s=idok')+diditBanner()+diditTag+'<h1 class="mt8">Quick selfie</h1><p class="sub mt4">Didit compares your selfie to your ID photo.</p>'+diditSteps(2)
  +'<button type="button" class="card center didit-drop" data-a="go" data-v="#/verify?s=selfieok"><span class="didit-face" style="'+meAv()+'"></span><b>Tap to use a sample selfie</b><span class="sub small">Test mode: no camera is used</span></button></div>'};
 if(s==='selfieok') return {tab:null,html:'<div class="pad">'+diditTop('#/verify?s=selfie')+diditBanner()+diditTag+'<h1 class="mt8">Check your selfie</h1><p class="sub mt4">Your whole face should be visible, with no sunglasses or hat.</p>'+diditSteps(2)
  +'<div class="didit-pair"><div><span class="didit-mini" style="'+meAv()+'"></span><small>ID photo</small></div><div><span class="didit-face" style="'+meAv()+'"></span><small>Selfie</small></div></div>'
  +'<button type="button" class="btn mt16" data-a="replace" data-v="#/verify?s=checking">Confirm and verify</button><button type="button" class="btn quiet mt8" data-a="back" data-v="#/verify?s=selfie">Retake</button></div>'};
 if(s==='checking') return {tab:null,html:'<div class="pad center" style="padding-top:110px" role="status" aria-live="polite">'+diditTag+'<div class="didit-spin" aria-hidden="true"></div><h1 class="mt16">Checking with Didit…</h1><p class="sub mt8">Matching your selfie to your ID.</p></div>',
  after(){ timer(()=>{ S.idCheck={status:'approved',provider:'didit',mode:'sandbox',legalName:sandboxLegal(),at:Date.now()}; grantVerified35(); replaceHash('#/verify?s=done'); },1300); }};
 if(s==='done'){
  if(liveD&&!(S.idCheck&&S.idCheck.status==='approved'&&S.idCheck.mode==='live')) return {redirect:'#/verify?s=live'};
  if(!liveD&&!(S.idCheck&&S.idCheck.status==='approved')) S.idCheck={status:'approved',provider:'didit',mode:'sandbox',legalName:sandboxLegal(),at:Date.now()};
  grantVerified35();
  return {tab:null,html:'<div class="pad center" style="padding-top:30px"><div style="width:72px;margin:0 auto;color:var(--acc-t)"><span class="vbadge" style="width:72px;height:72px">'+svg('check','stroke-width="3" style="width:42px;height:42px"')+'</span></div>'
   +'<h1 class="mt16">You\'re verified</h1><p class="sub mt4">Verified with Didit'+(liveD?'':' (test mode)')+'. Welcome Pack opened. These are in your account now.</p>'
   +'<img class="band mt16" src="img/band-2.png" alt="Verified band">'
   +'<div class="card mt16" style="text-align:left">'+['Verified badge','15 opening messages','1 Glow','3 Front Rows','10 ad-free days','App icon pack: pick yours in Me'].map(t=>'<div class="ck"><span class="vbadge">'+svg('check','stroke-width="3"')+'</span>'+t+'</div>').join('')+'</div>'
   +'<button class="btn mt8" data-a="go" data-v="#/discover">Start swiping</button><button class="btn sec mt8" data-a="go" data-v="#/badges">Add a Service Badge</button></div>'};
 }
 return {tab:null,html:'<div class="pad" style="padding-top:10px">'+(S.signedUp?'<button class="ibtn" data-a="back" data-v="#/discover" aria-label="Close">'+svg('x')+'</button>':'')+diditBanner()+'<h1>Get Verified</h1><p class="sub mt4">Show people you\'re real. About two minutes.</p>'
  +'<div class="card didit-card mt12" role="region" aria-label="Didit ID check">'+diditTag+'<p class="small" style="margin:8px 0 6px">Didit runs an encrypted ID + selfie check. Bangle deletes your ID photo and selfie after verification, and matches never see them.</p>'+diditSteps(0)+'</div>'
  +'<div class="pack"><div class="label">VERIFIED WELCOME PACK</div><div class="row" style="align-items:baseline;gap:14px;margin:4px 0 10px"><span class="price">$1</span><span class="sub small">one time · one per person</span></div>'
  +'<img class="band" src="img/band-2.png" alt="Verified band">'
  +'<div style="margin-top:12px">'+['Verified badge (ID + selfie check)','15 opening messages','1 Glow','3 Front Rows','10 ad-free days','App icon pack (never sold)'].map(t=>'<div class="ck"><span class="vbadge">'+svg('check','stroke-width="3"')+'</span>'+t+'</div>').join('')+'</div>'
  +'<hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><p class="sub" style="margin:0">Plus, <b style="color:var(--acc-t)">forever</b>: unlimited likes, every filter, Who liked you, Incognito and Travel.</p></div>'
  +'<div class="card flat mt12"><b>Why we ask</b><div class="sub small mt4">To keep out scammers, fake accounts and bots. Bangle never keeps your ID photo, ID number, selfie or address. We save that you passed, your birth date for the age rules, and your legal name privately so we can match a Service Badge if you add one. Matches never see your legal name.</div></div>'
  +'<div class="card mt16"><button class="check" data-a="faceScan" role="checkbox" aria-checked="'+(S._face?'true':'false')+'"><span class="cb'+(S._face?' on':'')+'">'+svg('check','stroke-width="3"')+'</span><span><b>I agree to a face scan</b><span class="sub small" style="display:block;margin-top:2px">We compare your selfie to your ID to check it\'s you, and to stop banned people coming back. We never sell it.</span></span></button></div>'
  +'<button class="btn" data-a="verifyGo" '+(S._face?'':'disabled')+'>Get Verified for $1</button>'
  +'<button class="btn quiet mt8" data-a="notNow"><span><b>Not now</b><br><span class="sub small" style="font-weight:400">Keep going on Free (GA)</span></span></button></div>'};
};

/* ---- NPI ---- */
function npiValid35(n){
 n=String(n||''); if(!/^[12]\d{9}$/.test(n)) return false;
 const d='80840'+n; let sum=0;
 for(let i=0;i<d.length;i++){ let x=+d[d.length-1-i]; if(i%2===1){ x*=2; if(x>9) x-=9; } sum+=x; }
 return sum%10===0;
}
const NPI_SAMPLES35={ok:'1234567893',other:'1999999992',org:'1888888884'};
const NPI_TAX35={doctor:['207Q00000X','Family Medicine','MD'],nurse:['363LF0000X','Nurse Practitioner, Family','APRN'],medical:['363A00000X','Physician Assistant','PA-C']};
function sampleNpi35(n,role){
 const me=legalName35()||sandboxLegal(); const tx=NPI_TAX35[role]||NPI_TAX35.doctor;
 const base={created_epoch:'1161885579000',endpoints:[],identifiers:[],last_updated_epoch:'1764953073000',number:n,other_names:[],practiceLocations:[],
  addresses:[{address_1:'100 SAMPLE ST',address_purpose:'LOCATION',address_type:'DOM',city:'DETROIT',country_code:'US',country_name:'United States',postal_code:'482010000',state:'MI'}]};
 let r;
 if(n===NPI_SAMPLES35.org) r={...base,enumeration_type:'NPI-2',basic:{organization_name:'SAMPLE CLINIC LLC',status:'A',enumeration_date:'2010-01-01'},taxonomies:[{code:'261Q00000X',desc:'Clinic/Center',primary:true,state:'MI',license:null,taxonomy_group:''}]};
 else { const nm=n===NPI_SAMPLES35.other?{first:'Jordan',last:'Sample'}:me;
  r={...base,enumeration_type:'NPI-1',basic:{first_name:nm.first.toUpperCase(),last_name:String(nm.last||'').toUpperCase(),credential:tx[2],status:'A',enumeration_date:'2012-06-01',last_updated:'2025-12-05',sole_proprietor:'NO'},taxonomies:[{code:tx[0],desc:tx[1],primary:true,state:'MI',license:null,taxonomy_group:''}]}; }
 return {result_count:1,results:[r]};
}
const normName35=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');
function checkNpi35(resp,legal,role){
 const r=resp&&Array.isArray(resp.results)?resp.results[0]:null;
 if(!r) return {ok:false,msg:'We couldn\'t find that NPI number. Check it and try again.'};
 if(r.enumeration_type!=='NPI-1') return {ok:false,msg:'That NPI belongs to an organization. Use your own individual NPI.'};
 const b=r.basic||{};
 if(b.status&&b.status!=='A') return {ok:false,msg:'That NPI is not active.'};
 if(!legal||!legal.first||!legal.last) return {ok:false,msg:'We need your verified legal name first.'};
 if(normName35(b.first_name)!==normName35(legal.first)||normName35(b.last_name)!==normName35(legal.last)) return {ok:false,msg:'The name on that NPI doesn\'t match your verified legal name.'};
 const taxes=Array.isArray(r.taxonomies)?r.taxonomies:[];
 const fit={doctor:/^20/,nurse:/^(16|36[34])/,medical:/^[0-9A-Z]/}[role]||/^/;
 const t=taxes.find(x=>x.primary&&fit.test(x.code||''))||taxes.find(x=>fit.test(x.code||''));
 if(!t) return {ok:false,msg:'That NPI\'s specialty doesn\'t fit this badge. Try Medical Staff or use another way to verify.'};
 return {ok:true,specialty:t.desc||'Medical provider',credential:b.credential||'',name:capName(b.first_name)+' '+capName(b.last_name)};
}

/* ---- Work email ---- */
const PERSONAL35=['gmail.com','googlemail.com','yahoo.com','ymail.com','icloud.com','me.com','mac.com','outlook.com','hotmail.com','live.com','msn.com','aol.com','proton.me','protonmail.com','gmx.com','mail.com','comcast.net','att.net','verizon.net','sbcglobal.net'];
/* Reviewed official domains. The live backend keeps the authoritative list. */
const WORK_DOMAINS35={
 resp:['detroitmi.gov','michigan.gov','detroitpolice.org','detroitfire.org'],
 med:['hfhs.org','henryford.com','umich.edu','med.umich.edu','corewellhealth.org','beaumont.org','dmc.org','ascension.org','mayoclinic.org','mayoclinic.com','clevelandclinic.org','ccf.org','jhmi.edu','kp.org','hcahealthcare.com','va.gov'],
 edu:['detroitk12.org','aaps.k12.mi.us','umich.edu','wayne.edu','msu.edu'],
 mil:['va.gov','army.mil','navy.mil','us.af.mil','usmc.mil','uscg.mil','mail.mil']};
const WORK_SAMPLE35={resp:'detroitmi.gov',med:'hfhs.org',edu:'aaps.k12.mi.us',mil:'army.mil'};
function checkWorkEmail35(email,role){
 const e=String(email||'').trim().toLowerCase();
 const m=e.match(/^[a-z0-9._%+-]+@([a-z0-9-]+(\.[a-z0-9-]+)+)$/);
 if(!m) return {ok:false,msg:'Enter a full work email, like you@school.org.'};
 const d=m[1], g=(SB_ROLES[role]||{}).g;
 const inList=l=>l.some(x=>d===x||d.endsWith('.'+x));
 if(inList(PERSONAL35)) return {ok:false,msg:'Personal email can\'t be used. Use your official work email.'};
 const mil=/\.mil$/.test(d), gov=/\.gov$/.test(d), edu=/\.edu$/.test(d), k12=/\.k12\.[a-z]{2}\.us$/.test(d), city=/(^|\.)(ci|co)\.[a-z0-9-]+\.[a-z]{2}\.us$/.test(d);
 let ok=inList(WORK_DOMAINS35[g]||[]);
 if(!ok){
  if(g==='mil') ok=mil;
  else if(g==='edu') ok=edu||k12||/(^|\.)[a-z0-9-]*(schools?|isd|usd|k12)[a-z0-9-]*\.(org|us|net)$/.test(d);
  else if(g==='resp') ok=(gov&&!/^(va|ed)\.gov$/.test(d))||city||/(^|\.)[a-z0-9-]*(fire|police|sheriff|ems|rescue)[a-z0-9-]*\.(org|us|gov)$/.test(d);
  else if(g==='med') ok=/(^|\.)(hhs|cdc|nih|ihs)\.gov$/.test(d)||/(^|\.)[a-z0-9-]*(hospital|health|medical|clinic)[a-z0-9-]*\.(org|gov|edu)$/.test(d);
 }
 if(!ok){ const known=mil||gov||edu||k12||city||Object.values(WORK_DOMAINS35).some(inList);
  return {ok:false,msg:known?'That work email doesn\'t match this badge. Use the email for this job, or try the photo option.':'We don\'t recognize that work email yet. Try the photo option instead.'}; }
 return {ok:true,email:e,domain:d};
}

/* ---- Service Badges screen ---- */
const SBUI={role:'',lane:'',npi:'',email:'',code:'',sent:'',testCode:'',photo:'',err:'',busy:false,just:''};
function sbReset(role){ Object.assign(SBUI,{role,lane:SB_ROLES[role]&&SB_ROLES[role].npi?'npi':'email',npi:'',email:'',code:'',sent:'',testCode:'',photo:'',err:'',busy:false}); }
const sbPaint=()=>{ const a=document.activeElement; if(a&&a.blur&&a.closest&&a.closest('#view')) a.blur(); render(); };
function sbGrant(role,info){ sbS().badges[role]={...info,at:Date.now()}; SBUI.just=role; save(); vibe([20,30,40]); replaceHash('#/badges'); }
const sbErr=()=>SBUI.err?'<div class="sb-err" role="alert">'+esc(SBUI.err)+'</div>':'';
const sbTest=t=>'<div class="sb-test" role="note"><b>Test mode</b> · '+t+'</div>';
function sbApprovedCard(k){
 const b=sbS().badges[k], r=SB_ROLES[k];
 const how=b.via==='npi'?'NPI match'+(b.specialty?' · '+b.specialty:''):b.via==='email'?'Work email confirmed'+(b.domain?' · '+b.domain:''):b.via==='photo'?'Photo approved and deleted':'Approved';
 return '<div class="card sb-done'+(SBUI.just===k?' just':'')+'" data-sbdone="'+k+'"><div class="row gap8"><span class="sb-em" aria-hidden="true">'+r.e+'</span><span class="sp"><b>'+esc(r.t)+'</b><span class="sub small" style="display:block">'+esc(how)+'</span></span><span class="chip g">Approved</span></div>'
  +(badgeTestMode()?'<button type="button" class="sb-link mt8" data-a="sbRemove35" data-v="'+k+'">Remove (test mode)</button>':'')+'</div>';
}
function sbReqCard(){
 const q=sbS().req; if(!q||!SB_ROLES[q.role]) return '';
 const r=SB_ROLES[q.role];
 return '<div class="card sb-req" data-sbreq="'+q.role+'"><div class="row gap8"><span class="sb-em" aria-hidden="true">'+r.e+'</span><span class="sp"><b>'+esc(r.t)+'</b><span class="sub small" style="display:block">Photo sent for review. It is deleted right after approval.</span></span><span class="chip sb-pend">Pending review</span></div>'
  +'<div class="row gap8 mt12" style="flex-wrap:wrap"><button type="button" class="btn sec sm" data-a="sbCancelReq35">Cancel request</button>'+(badgeTestMode()?'<button type="button" class="sb-link" data-a="sbSimApprove35">Pretend this was approved (test mode)</button>':'')+'</div></div>';
}
SCR.badges=a=>{
 const role=a&&a[0];
 if(!isVer()) return {tab:null,html:topbar('Service Badges','#/me')+'<div class="pad" style="padding-top:0"><div class="card sb-gate center"><span class="didit-ic">'+svg('lock')+'</span><h2 class="mt8">Get Verified first</h2><p class="sub mt4">Service Badges need the $1 ID check first. We match your badge to the legal name from your ID.</p><div class="sb-free" role="note">'+svg('check','stroke-width="3"')+'<span><b>Service Badges are included free with Verified.</b></span></div><button type="button" class="btn mt12" data-a="go" data-v="#/verify">Get Verified for $1</button></div>'
  +SB_GROUPS.map(([g,ks])=>'<div class="label g sb-gl">'+g+'</div><div class="list">'+ks.map(k=>'<div class="li sb-locked"><span class="sb-em" aria-hidden="true">'+SB_ROLES[k].e+'</span><span class="t">'+esc(SB_ROLES[k].t)+'</span>'+svg('lock','class="chev"')+'</div>').join('')+'</div>').join('')+'</div>'};
 if(role&&SB_ROLES[role]) return sbRoleScreen(role);
 const legal=legalName35(), mine=myBadges();
 return {tab:null,html:topbar('Service Badges','#/me')+'<div class="pad" style="padding-top:0">'
  +'<p class="sub small" style="margin:0 4px 12px">Show the work you do. Each badge is matched to your verified legal name'+(legal?' (<b>'+esc(fullLegal(legal))+'</b>)':'')+'. Matches only see the badge.</p>'
  +'<div class="sb-free" role="note">'+svg('check','stroke-width="3"')+'<span><b>Service Badges are included free with Verified.</b></span></div>'
  +(badgeTestMode()?sbTest('try any badge here. Nothing is sent.'):'')
  +(mine.length?'<div class="label g sb-gl">YOUR BADGES</div>'+mine.map(sbApprovedCard).join('')+'<button type="button" class="btn sec sm" style="margin:0 0 14px" data-a="go" data-v="#/preview">See it on my profile</button>':'')
  +sbReqCard()
  +SB_GROUPS.map(([g,ks])=>'<section aria-label="'+g+'"><div class="label g sb-gl">'+g+'</div><div class="list">'+ks.map(k=>{ const r=SB_ROLES[k], has=mine.includes(k), pend=sbS().req&&sbS().req.role===k;
    return '<button type="button" class="li" data-a="go" data-v="#/badges/'+k+'"><span class="sb-em" aria-hidden="true">'+r.e+'</span><span class="t">'+esc(r.t)+'<span class="s">'+(r.npi?'NPI number, work email or photo':'Work email or photo')+'</span></span>'+(has?'<span class="chip g">Approved</span>':pend?'<span class="chip sb-pend">Pending</span>':'')+svg('chev','class="chev"')+'</button>'; }).join('')+'</div></section>').join('')
  +'</div>'};
};
function sbRoleScreen(role){
 if(SBUI.role!==role) sbReset(role);
 const r=SB_ROLES[role];
 if(myBadges().includes(role)) return {tab:null,html:topbar(r.s,'#/badges')+'<div class="pad" style="padding-top:0">'+sbApprovedCard(role)+'</div>'};
 const lanes=(r.npi?[['npi','NPI number']]:[]).concat([['email','Work email'],['photo','Photo']]);
 if(!lanes.some(l=>l[0]===SBUI.lane)) SBUI.lane=lanes[0][0];
 let body='';
 if(SBUI.lane==='npi'){
  const liveN=!!(BB()&&BB().npiLive&&BB().npiLive());
  body='<div class="label">INSTANT CHECK</div><h2 class="mt4">Look up your NPI</h2><p class="sub small mt4">We check the official U.S. NPI Registry and match it to your verified legal name.</p>'
   +(liveN?'':sbTest('use the sample NPI <button type="button" class="sb-link" data-a="sbNpiSample35">'+NPI_SAMPLES35.ok+'</button> to see an approval.'))
   +'<div class="field"><label for="sbNpi">10-digit NPI number</label><input id="sbNpi" type="text" inputmode="numeric" autocomplete="off" maxlength="10" data-sb35="npi" value="'+esc(SBUI.npi)+'" placeholder="1234567893"></div>'+sbErr()
   +'<button type="button" class="btn" data-a="sbNpi35"'+(SBUI.busy?' disabled':'')+'>'+(SBUI.busy?'Checking…':'Check my NPI')+'</button>';
 } else if(SBUI.lane==='email'){
  const liveE=!!(BB()&&BB().workEmailLive&&BB().workEmailLive());
  if(!SBUI.sent) body='<div class="label">INSTANT CHECK</div><h2 class="mt4">Confirm your work email</h2><p class="sub small mt4">We send a 6-digit code to your official work email. Personal email doesn\'t count, and your email stays private.</p>'
   +(liveE?'':sbTest('try <button type="button" class="sb-link" data-a="sbEmailSample35">me@'+WORK_SAMPLE35[r.g]+'</button>'))
   +'<div class="field"><label for="sbEmail">Work email</label><input id="sbEmail" type="email" inputmode="email" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120" data-sb35="email" value="'+esc(SBUI.email)+'" placeholder="you@'+WORK_SAMPLE35[r.g]+'"></div>'+sbErr()
   +'<button type="button" class="btn" data-a="sbSend35"'+(SBUI.busy?' disabled':'')+'>'+(SBUI.busy?'Sending…':'Send 6-digit code')+'</button>';
  else body='<div class="label">INSTANT CHECK</div><h2 class="mt4">Enter your code</h2><p class="sub small mt4">We sent a 6-digit code to <b>'+esc(SBUI.sent)+'</b>.</p>'
   +(liveE?'':sbTest('your code is <b class="sb-code" id="sbTestCode">'+SBUI.testCode+'</b>'))
   +'<div class="field"><label for="sbCode">6-digit code</label><input id="sbCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" data-sb35="code" value="'+esc(SBUI.code)+'" placeholder="000000"></div>'+sbErr()
   +'<button type="button" class="btn" data-a="sbCode35"'+(SBUI.busy?' disabled':'')+'>'+(SBUI.busy?'Checking…':'Confirm code')+'</button><div class="row gap8 mt8" style="justify-content:center"><button type="button" class="sb-link" data-a="sbResend35">Resend code</button><button type="button" class="sb-link" data-a="sbChangeEmail35">Change email</button></div>';
 } else {
  body='<div class="label">PHOTO BACKUP</div><h2 class="mt4">Upload a photo</h2><p class="sub small mt4">Use '+esc(r.doc)+'. Your name should be readable.</p>'
   +'<div class="sb-privacy" role="note">'+svg('shield')+'<span>Cover your Social Security number and any badge numbers you don\'t want shown. We match the photo to your verified name and delete it right after review.</span></div>'
   +(SBUI.photo?'<img class="sb-prev" src="'+SBUI.photo+'" alt="Your uploaded badge photo">':'')
   +'<label class="btn sec sb-file" for="sbFile">'+svg('camera','style="width:18px;height:18px"')+(SBUI.photo?'Choose a different photo':'Choose a photo')+'</label><input id="sbFile" class="sb-filein" type="file" accept="image/*">'
   +sbErr()+'<button type="button" class="btn mt12" data-a="sbSubmit35"'+(SBUI.photo&&!SBUI.busy?'':' disabled')+'>'+(SBUI.busy?'Sending…':'Send for review')+'</button>';
 }
 return {tab:null,html:topbar(r.s,'#/badges')+'<div class="pad" style="padding-top:0"><div class="row gap8" style="margin:0 4px 12px"><span class="sb-em" aria-hidden="true">'+r.e+'</span><span class="sub small">Matching to <b>'+esc(fullLegal(legalName35())||'your verified name')+'</b></span></div>'
  +'<div class="seg sb-lanes" role="tablist" aria-label="How to verify">'+lanes.map(([k,t])=>'<button type="button" role="tab" aria-selected="'+(SBUI.lane===k)+'" class="'+(SBUI.lane===k?'on':'')+'" data-a="sbLane35" data-v="'+k+'">'+t+'</button>').join('')+'</div>'
  +'<div class="card mt12 sb-lane" data-lane="'+SBUI.lane+'">'+body+'</div></div>'};
}
document.addEventListener('input',e=>{ const el=e.target; const k=el&&el.dataset&&el.dataset.sb35; if(!k) return;
 if(k==='npi'||k==='code'){ const v=el.value.replace(/\D/g,'').slice(0,k==='npi'?10:6); if(v!==el.value) el.value=v; }
 SBUI[k]=el.value; });
document.addEventListener('change',async e=>{ const el=e.target; if(!el||el.id!=='sbFile') return; const f=el.files&&el.files[0]; if(!f) return;
 SBUI.err='';
 if(f.type&&!f.type.startsWith('image/')){ SBUI.err='Please pick a photo.'; sbPaint(); return; }
 try{ SBUI.photo=await compressPhoto34(f); }catch(err){ SBUI.photo=''; SBUI.err='We couldn\'t open that photo. Try another one.'; }
 sbPaint(); });
ACT.sbLane35=k=>{ SBUI.lane=k; SBUI.err=''; sbPaint(); };
ACT.sbNpiSample35=()=>{ SBUI.npi=NPI_SAMPLES35.ok; SBUI.err=''; sbPaint(); };
ACT.sbEmailSample35=()=>{ SBUI.email='me@'+WORK_SAMPLE35[SB_ROLES[SBUI.role].g]; SBUI.err=''; sbPaint(); };
const sbFail=m=>{ SBUI.err=m; SBUI.busy=false; sbPaint(); };
ACT.sbNpi35=async()=>{
 if(SBUI.busy||!isVer()) return; const role=SBUI.role, n=SBUI.npi.replace(/\D/g,'');
 if(n.length!==10) return sbFail('Enter all 10 digits of your NPI.');
 if(!npiValid35(n)) return sbFail('That doesn\'t look like a valid NPI number. Check the digits.');
 SBUI.err=''; SBUI.busy=true; sbPaint();
 let resp;
 if(BB()&&BB().npiLive&&BB().npiLive()){ const r=await BB().lookupNpi(n,role); if(!r||!r.ok) return sbFail((r&&r.message)||'Couldn\'t check that NPI right now.'); resp=r.response; }
 else if(badgeTestMode()){ await new Promise(z=>setTimeout(z,400)); resp=sampleNpi35(n,role); }
 else return sbFail('The NPI check isn\'t available yet. Try another way.');
 const c=checkNpi35(resp,legalName35(),role); SBUI.busy=false;
 if(!c.ok) return sbFail(c.msg);
 sbGrant(role,{via:'npi',specialty:c.specialty+(c.credential?' ('+c.credential+')':'')});
};
ACT.sbSend35=async()=>{
 if(SBUI.busy||!isVer()) return; const role=SBUI.role; const c=checkWorkEmail35(SBUI.email,role);
 if(!c.ok) return sbFail(c.msg);
 SBUI.err=''; SBUI.busy=true; sbPaint();
 if(BB()&&BB().workEmailLive&&BB().workEmailLive()){ const r=await BB().sendWorkEmailCode(c.email,role); if(!r||!r.ok) return sbFail((r&&r.message)||'Couldn\'t send the code.'); SBUI.testCode=''; }
 else if(badgeTestMode()){ await new Promise(z=>setTimeout(z,300)); SBUI.testCode=String(100000+Math.floor(Math.random()*900000)); }
 else return sbFail('Work email codes aren\'t available yet. Try another way.');
 SBUI.sent=c.email; SBUI.code=''; SBUI.busy=false; sbPaint();
};
ACT.sbResend35=()=>{ SBUI.email=SBUI.sent; ACT.sbSend35(); };
ACT.sbChangeEmail35=()=>{ SBUI.sent=''; SBUI.code=''; SBUI.err=''; sbPaint(); };
ACT.sbCode35=async()=>{
 if(SBUI.busy||!isVer()||!SBUI.sent) return; const role=SBUI.role, code=SBUI.code.replace(/\D/g,'');
 if(code.length!==6) return sbFail('Enter the 6-digit code.');
 const domain=SBUI.sent.split('@')[1];
 if(BB()&&BB().workEmailLive&&BB().workEmailLive()){ SBUI.busy=true; const r=await BB().confirmWorkEmailCode(SBUI.sent,code,role); SBUI.busy=false; if(!r||!r.ok) return sbFail((r&&r.message)||'That code doesn\'t match.'); }
 else if(!badgeTestMode()||code!==SBUI.testCode) return sbFail('That code doesn\'t match. Check it and try again.');
 SBUI.sent=''; SBUI.testCode=''; SBUI.err='';
 sbGrant(role,{via:'email',domain});
};
ACT.sbSubmit35=async()=>{
 if(SBUI.busy||!isVer()||!SBUI.photo) return; const role=SBUI.role;
 SBUI.busy=true; SBUI.err=''; sbPaint();
 let synced=false;
 if(bbSignedIn()&&BB().submitServiceBadgeRequest){ const r=await BB().submitServiceBadgeRequest(role,SBUI.photo); if(!r||!r.ok) return sbFail((r&&r.message)||'Couldn\'t send your photo. Please try again.'); synced=true; }
 else if(!badgeTestMode()) return sbFail('Please sign in to your account first.');
 sbS().req={role,status:'pending',at:Date.now(),synced,photo:synced?'':SBUI.photo};
 SBUI.photo=''; SBUI.busy=false; save(); replaceHash('#/badges');
};
ACT.sbCancelReq35=async()=>{ const q=sbS().req; if(q&&q.synced&&bbSignedIn()) await BB().deleteServiceBadgeRequest(); sbS().req=null; save(); render(); toast('Request canceled and photo deleted.'); };
ACT.sbSimApprove35=async()=>{ const q=sbS().req; if(!q||!badgeTestMode()) return; if(q.synced&&bbSignedIn()) await BB().deleteServiceBadgeRequest(); sbS().req=null; sbGrant(q.role,{via:'photo'}); };
ACT.sbRemove35=k=>{ if(!badgeTestMode()) return; delete sbS().badges[k]; save(); render(); toast('Service Badge removed.'); };

/* ---- entry points + display ---- */
const sbSub=()=>{ if(!isVer()) return 'Unlocks after the $1 ID check'; const m=myBadges(); if(m.length) return m.map(k=>SB_ROLES[k].s).join(', '); if(sbS().req) return 'Pending review'; return 'Included free with Verified'; };
const _me35=SCR.me;
SCR.me=a=>{ const out=_me35(a); if(!out||!out.html||(a&&a[0])) return out;
 const row=li('Service Badges',esc(sbSub()),'','go','#/badges').replace('class="li"','class="li sb-meli"');
 const i=out.html.indexOf('<div class="list">'); if(i>=0) out.html=out.html.slice(0,i+18)+row+out.html.slice(i+18);
 const chips=myBadgeChips('onphoto'); if(chips){ const anchor='<div style="opacity:.9">'+(S.me.nick?'goes by '+esc(S.me.nick):'')+'</div>'; out.html=out.html.replace(anchor,anchor+'<div class="chips sb-row">'+chips+'</div>'); }
 return out; };
const _prev35=SCR.preview;
SCR.preview=()=>{ const out=_prev35(); const chips=myBadgeChips(); if(chips&&out.html) out.html=out.html.replace('this is how others see you</div>','this is how others see you</div><div class="chips sb-row sb-prevrow">'+chips+'</div>'); return out; };
const _set35=SCR.settings;
SCR.settings=()=>{ const out=_set35(); if(!out||!out.html) return out;
 const anchor='<div class="label g" style="margin:2px 4px 6px">PRIVACY</div>';
 out.html=out.html.replace(anchor,'<div class="label g" style="margin:2px 4px 6px">VERIFICATION</div><div class="list">'+li('ID check',isVer()?'Verified with Didit':'Not verified yet · $1',isVer()?'<span class="chip g">Verified</span>':'','go',isVer()?'#/me/band':'#/verify')+li('Service Badges',esc(sbSub()),'','go','#/badges')+'</div>'+anchor);
 return out; };
const _card35=cardHTML;
cardHTML=(p,e,i)=>{ const h=_card35(p,e,i); const k=personBadge(p); return k?h.replace('<div class="chips">','<div class="chips">'+sbChip(k,'onphoto')):h; };
const _disc35=SCR.discover;
SCR.discover=()=>{ const out=_disc35(); if(isVer()&&S.filt.verifiedOnly&&out.html) out.html=out.html.replace('<div id="deckwrap">','<button type="button" class="sb-on" data-a="sbInfo35">'+svg('shield')+'Service Badges Only is on</button><div id="deckwrap">'); return out; };
const _exp35=SCR.explore;
SCR.explore=()=>{ const out=_exp35(); if(!out||!out.html) return out; const on=isVer()&&S.filt.verifiedOnly;
 const card='<div class="card sb-explore"><div class="row gap8"><span class="sp"><b>Service Badges Only</b><span class="sub small" style="display:block">See first responders, medical staff, teachers and military in Discover.</span></span>'+tog(on,'tgl','verifiedOnly',!isVer(),'Service Badges Only')+'</div><button type="button" class="sb-link mt8" data-a="sbInfo35">How Service Badges work</button></div>';
 out.html=out.html.replace('More ways to meet people.</p>','More ways to meet people.</p>'+card); return out; };
ACT.sbInfo35=()=>{ const ver=isVer();
 openSheet('<h2>Service Badges Only</h2><p class="sub" style="margin:4px 0 12px">This filter shows people with a Service Badge: first responders, medical staff, teachers and educators, and military and veterans. Each badge is matched to the legal name from their $1 ID check.</p>'
  +'<div class="sb-free" role="note">'+svg('check','stroke-width="3"')+'<span><b>Service Badges are included free with Verified.</b></span></div>'
  +(ver?'<button type="button" class="btn" data-a="sheetgo" data-v="#/badges">'+(myBadges().length?'See my Service Badges':'Add my Service Badge')+'</button>'
   :'<p class="sub small" style="margin:0 0 12px">Get Verified for $1 to use this filter and add your own Service Badge.</p><button type="button" class="btn" data-a="sheetgo" data-v="#/verify">Get Verified for $1</button><button type="button" class="btn sec mt8" data-a="sheetgo" data-v="#/badges">See Service Badges</button>')
  +'<button type="button" class="btn quiet mt8" data-a="sheetclose">Close</button>'); };
const _tgl35=ACT.tgl;
ACT.tgl=k=>{ if(k==='verifiedOnly'&&!isVer()){ ACT.sbInfo35(); return; } return _tgl35(k); };

/* ---- live sync ---- */

const _pull35=pullLiveState;
pullLiveState=async function(){
 await _pull35();
 if(!bbSignedIn()||!BB().getDiditStatus) return;
 const uid=BB().state.uid; if(L34.sbUid===uid) return; L34.sbUid=uid;
 try{
  const [v,rq,lp]=await Promise.all([BB().getDiditStatus(),BB().getServiceBadgeRequest(),BB().loadProfile(uid)]);
  if(v&&v.ok&&v.verification.status==='approved'){ S.idCheck={status:'approved',provider:'didit',mode:'live',legalName:v.verification.legalName||null,at:Date.now()}; if(rank()<1){ S.tier='verified'; S.welcomed=true; } }
  else if(diditIsLive()) watchDidit35();
  if(lp&&lp.ok&&lp.profile&&Array.isArray(lp.profile.roleBadges)) lp.profile.roleBadges.map(sbRoleKey).filter(Boolean).forEach(k=>{ if(!sbS().badges[k]) sbS().badges[k]={via:'live',at:Date.now()}; });
  if(rq&&rq.ok){ const q=rq.request; if(q&&q.status==='pending'&&SB_ROLES[q.role]) sbS().req={role:q.role,status:'pending',at:Date.now(),synced:true,photo:''}; else if(sbS().req&&sbS().req.synced) sbS().req=null; }
  save(); softRender34(['me','badges','settings','preview']);
 }catch(e){}
};
const _del35=ACT.confirmDeleteAccount;
ACT.confirmDeleteAccount=async()=>{ const r=await _del35(); if(!S.signedUp){ delete S.sb; delete S.idCheck; if(diditUnsub){ diditUnsub(); diditUnsub=null; } save(); } return r; };
window.__bangle.p35={npiValid35,checkNpi35,checkWorkEmail35,sampleNpi35,NPI_SAMPLES35,personBadge,deck:()=>deck().map(p=>p.id),handleDiditStatus35};


/* ===================== v=36 (Dec 28 2026): polish pass ===================== */
const calm36=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
let kbd36=false;
document.addEventListener('keydown',e=>{ if(e.key==='Tab'||e.key==='Enter'||e.key===' ') kbd36=true; },true);
document.addEventListener('pointerdown',()=>{ kbd36=false; },true);

/* Accent text that stays readable for every icon color, in both themes. */
const rgb36=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix36=(a,b,t)=>a.map((v,i)=>Math.round(v*(1-t)+b[i]*t));
const lum36=c=>{ const v=c.map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4);}); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
const cr36=(a,b)=>{ const x=lum36(a),y=lum36(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
function legible36(c,bg,to,min){ for(let t=0;t<=1;t+=.04){ const m=mix36(c,to,t); if(cr36(m,bg)>=min) return 'rgb('+m.join(',')+')'; } return 'rgb('+to.join(',')+')'; }
const _acc36=applyAccent;
applyAccent=function(){
 _acc36();
 const a=ACCENTS.find(x=>x.k===S.accent)||ACCENTS[0], c=rgb36(a.c), d=darkOn(), r=document.documentElement.style;
 r.setProperty('--acc-on-w',legible36(c,[255,255,255,1],[20,16,32],4.8));
 if(a.on==='#fff'&&cr36(c,[255,255,255])<4){ r.setProperty('--acc',legible36(c,[255,255,255],[0,0,0],4)); r.setProperty('--acc-d',legible36(rgb36(a.d),[255,255,255],[0,0,0],5)); }
 else if(d&&a.k==='black'){ r.setProperty('--acc','#4A4560'); r.setProperty('--acc-d','#34304A'); }
 if(d) r.setProperty('--acc-t',a.k==='black'?'#E6E1F5':legible36(c,mix36(rgb36('#3A3016').map((v,i)=>Math.max(v,rgb36('#262233')[i])),c,.3),[255,255,255],4.8));
 else if(a.k!=='violet'&&a.k!=='black') r.setProperty('--acc-t',legible36(a.k==='yellow'?rgb36('#8A6A00'):c,mix36(rgb36('#FAF9FD'),c,.12),[20,16,32],4.6));
};

/* Friendly errors only. */
const RAW36=/firebase|firestore|auth\/|permission|exception|undefined|\bnull\b|network ?error|failed to fetch|typeerror|\[object|NaN|^unknown /i;
const nice36=(m,fb)=>!m||RAW36.test(String(m))?(navigator.onLine===false?"You're offline. Check your connection and try again.":fb||'Something went wrong. Please try again.'):m;
const _toast36=toast;
toast=function(msg,opt){ return _toast36(RAW36.test(String(msg||''))||msg==null||msg===''?nice36(null):msg,opt); };
if(window.MutationObserver) new MutationObserver(ms=>{ for(const m of ms){ const n=m.target.nodeType===1?m.target:m.target.parentElement; if(n&&(n.id==='shidErr'||n.id==='phoneErr'||n.id==='redeemMsg'||n.classList&&n.classList.contains('sb-err'))&&RAW36.test(n.textContent)) n.textContent=nice36(null); } }).observe(document.body,{childList:true,subtree:true});

/* Screening transitions: only when the screen changes, never on a refresh of the same screen. */
const TABROOT36=['discover','standouts','likes','chats','me'];
let key36='', name36='';
const _render36=render;
render=function(){
 _render36();
 if(deferredRender33) return;
 const key=location.hash; if(key===key36){ sem36(); return; }
 const first=!key36, r=curRoute(), view=$('#view');
 const same=r.name===name36&&r.name!=='chat'&&r.name!=='profile'&&r.name!=='badges';
 key36=key; name36=r.name; sem36();
 if(first||same||r.name==='intro'||calm36()||!view.animate) return;
 const tab=TABROOT36.includes(r.name)&&!r.args.length;
 view.animate(tab?[{opacity:.35},{opacity:1}]:[{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:tab?140:180,easing:'ease-out'});
};
window.__bangle.render=render;

/* Semantics for screens built from plain divs. */
function sem36(){
 const view=$('#view');
 view.querySelectorAll('[role=tab]:not([aria-selected])').forEach(t=>t.setAttribute('aria-selected',t.classList.contains('on')?'true':'false'));
 view.querySelectorAll('.seg:not([role]) button[data-a=replace], .seg:not([role]) button[data-a=evTab]').forEach(t=>t.setAttribute('aria-pressed',t.classList.contains('on')?'true':'false'));
 view.querySelectorAll('.filtrow .fc').forEach(t=>t.setAttribute('aria-pressed',t.classList.contains('on')?'true':'false'));
 if(!view.querySelector('h1,[role=heading][aria-level="1"]')){
  const h=view.querySelector('.chead .nm, .chead .who b, .call div[style*="font-size:26px"], .hero .nm');
  if(h){ const t=document.createElement('h1'); t.className='vh36'; t.textContent=(h.closest('.chead')?'Chat with ':'')+h.textContent.trim(); view.prepend(t); }
 }
}

/* Sheets: no re-slide when one sheet swaps to another, labelled for screen readers, keyboard focus kept inside. */
let opener36=null, closedAt36=0;
const _close36=closeSheetNow;
closeSheetNow=function(){ if(sheetOpen){ closedAt36=Date.now(); if(kbd36&&opener36) setTimeout(()=>{ if(!sheetOpen&&opener36&&opener36.isConnected) opener36.focus({preventScroll:true}); },0); } return _close36(); };
const _open36=openSheet;
openSheet=function(html,opt){
 const a=document.activeElement; if(!sheetOpen&&a&&a!==document.body&&!a.closest('#layer')) opener36=a;
 _open36(html,opt);
 const sh=$('#layer .sheet'), bg=$('#layer .sbg'); if(!sh) return;
 if(Date.now()-closedAt36<30){ sh.style.animation='none'; if(bg) bg.style.animation='none'; }
 sh.tabIndex=-1; sh.setAttribute('aria-label','Details');
 setTimeout(()=>{ const h=$('h2,h1',sh); if(h) sh.setAttribute('aria-label',h.textContent.trim()); },0);
 if(kbd36&&!(opt&&opt.focus)) setTimeout(()=>{ if(sh.isConnected&&!sh.contains(document.activeElement)) sh.focus({preventScroll:true}); },30);
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!sheetOpen) closePop();
 const t=e.target;
 if((e.key==='Enter'||e.key===' ')&&t.matches&&t.matches('div[data-a][role=button],span[data-a][role=button]')){ e.preventDefault(); t.click(); return; }
 if(e.key==='Tab'&&sheetOpen){ const sh=$('#layer .sheet'); if(!sh) return; const f=$$('button:not([disabled]),a[href],input,textarea,select,[tabindex="0"]',sh).filter(x=>x.offsetParent!==null); if(!f.length) return; const i0=f[0],i1=f[f.length-1];
  if(e.shiftKey&&(t===i0||t===sh)){ e.preventDefault(); i1.focus(); } else if(!e.shiftKey&&(t===i1||!sh.contains(t))){ e.preventDefault(); i0.focus(); } }
});

/* Busy spinners while a real request is running. */
const busyAct36=n=>{ const f=ACT[n]; if(!f) return; ACT[n]=function(v,el,e){ const b=el&&el.tagName==='BUTTON'?el:$('[data-a="'+n+'"]'); if(b&&b.getAttribute('aria-busy')==='true') return; const out=f(v,el,e); if(out&&out.then&&b){ const tm=setTimeout(()=>{ if(b.isConnected) b.setAttribute('aria-busy','true'); },250); const end=()=>{ clearTimeout(tm); b.removeAttribute('aria-busy'); }; out.then(end,end); } return out; }; };
['shidSignIn','shidCreate','shidSwitch','phoneSend','phoneVerify','doRedeem','wlToggle34','notify','verifyGo','confirmDeleteAccount'].forEach(busyAct36);

/* Loading bar while live profiles or waitlist counts arrive. */
let loading36=0;
const loadBar36=()=>{ let b=$('#load36'); const on=loading36>0&&['discover','explore','standouts','likes','chats','waitlist','me'].includes(curRoute().name); if(on&&!b){ b=document.createElement('div'); b.id='load36'; b.setAttribute('role','progressbar'); b.setAttribute('aria-label','Loading'); $('#app').appendChild(b); } else if(!on&&b) b.remove(); };
const track36=p=>{ loading36++; loadBar36(); const end=()=>{ loading36=Math.max(0,loading36-1); loadBar36(); }; Promise.resolve(p).then(end,end); return p; };
const _live36=startLive34; startLive34=uid=>track36(_live36(uid));
const _wl36=SCR.waitlist;
SCR.waitlist=()=>{ const out=_wl36(); out.after=function(){ if(bbSignedIn()&&!L34.wlAll){ L34.wlAll=true; track36(Promise.all(CITIES34.map(async c=>{ const r=await BB().getWaitlist(c); if(r&&r.ok) L34.wl[cityId34(c)]=r.waitlist; })).then(()=>softRender34(['waitlist']))); } }; return out; };
window.addEventListener('hashchange',()=>setTimeout(loadBar36,0));
window.addEventListener('offline',()=>toast("You're offline. Some things may not load until you reconnect."));

/* A little feedback when a like or answer is tapped. */
['icPick','promptLike','photoLike','rxPick','evInterest'].forEach(n=>{ const f=ACT[n]; if(!f) return; ACT[n]=function(v,el,e){ const r=f(v,el,e); vibe(8);
 if(!calm36()&&el&&el.animate){ const t=el.isConnected?el:$$('[data-a="'+n+'"]').find(x=>x.dataset.v===el.dataset.v); const u=n==='rxPick'?($$('.rxrow .rxpill').slice(-1)[0]):t; if(u&&u.animate&&n!=='icPick') u.animate([{transform:'scale(.82)'},{transform:'scale(1.12)'},{transform:'none'}],{duration:260,easing:'ease-out'}); } return r; }; });
/* Next card eases forward after a swipe. */
const _deck36=renderDeck; let deckTop36='';
renderDeck=function(){ _deck36(); const d=deck(), top=d[0]&&d[0].id; if(deckTop36&&top&&top!==deckTop36&&!calm36()){ const c=$('.pcard[data-i="0"]'); if(c&&c.animate) c.animate([{opacity:.6},{opacity:1}],{duration:160}); } deckTop36=top||''; };

applyAccent();
window.__bangle.p36={toast:(m,o)=>toast(m,o)};

/* ===================== v=37 (Dec 29 2026): 18+ to join, 21+ bar events, ad-free wording, Terms/Privacy ===================== */
/* Bar and nightlife events stay 21+ (master list). Only events marked 21+ are gated; joining the app is 18+. */
const ev21_37=e=>!!e&&(+e.minAge>=21||/21\+/.test(String(e.tag||'')+' '+String(e.t||'')));
const _evCheckIn37=ACT.evCheckIn;
ACT.evCheckIn=id=>{ const e=EV(id); const age=Math.floor(+(S.me&&S.me.age)||0);
 if(ev21_37(e)&&age<21){ openSheet('<h2>This event is 21+</h2><p class="sub" style="margin:4px 0 12px">Bar and nightlife events are for members 21 and older. You can still browse events and join the ones open to 18+.</p><button class="btn" data-a="sheetclose">Got it</button>'); return; }
 return _evCheckIn37(id); };
/* Terms opens the published Steady Hand Apps terms. Privacy has no published Bangle page yet, so it shows a test-build summary from the master list. */
const LEGAL37={
 privacy:{t:'Privacy Policy',items:['Bangle never keeps your ID photo, ID number, selfie or address, and matches never see them.','We save that you passed the ID check and your birth date, because age shows on profiles and runs the 18+ and 21+ rules.','Your legal name is kept privately so Service Badges can be matched to it. It is never shown to matches.','You can block or report anyone.','You can delete your account anytime in Settings.']}
};
ACT.legalSheet=k=>{ const L=LEGAL37.privacy;
 openSheet('<h2>'+L.t+'</h2><div class="banner" style="margin:6px 0 10px">Test-build summary. The full '+L.t+' will be posted before launch.</div><div class="list">'+L.items.map(t=>'<div class="ck" style="align-items:flex-start"><span class="vbadge">'+svg('check','stroke-width="3"')+'</span><span>'+t+'</span></div>').join('')+'</div><button class="btn mt12" data-a="sheetclose">Close</button>'); };

/* first paint happened before these Phase 3 pieces were wired */
if(location.hash) render();
})();
