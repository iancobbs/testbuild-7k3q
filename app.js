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
const ROLE={diego:'First responder',kenji:'First responder',jess:'Nurse',dana:'Teacher',theo:'Teacher'};

/* ---------- icons ---------- */
const IC={
 back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="M9 5l7 7-7 7"/>',
 phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/>',person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.500-6 8-6s8 2 8 6"/>',
 sliders:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
 gear:'<circle cx="12" cy="12" r="3.500"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',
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
 notify:{double:false,events:false,group:false},
 statements:[
  {id:'s1',name:'Jordan P.',v:true,when:'Joined with your link · 2 days ago',text:'Best dad I know. He\'ll talk your ear off about tacos, then quietly fix whatever you were stressing about.',state:'pending'},
  {id:'s2',name:'Keisha W.',v:true,when:'Friend',text:'Marc is the friend who shows up with soup when you\'re sick. Fair warning: he will bring up pancakes within five minutes.',state:'shown'},
  {id:'s3',name:'Sam T.',v:true,when:'Coworker',text:'Calmest person in the ER and the first to cover a shift. Terrible at karaoke, great at cheering you on.',state:'shown'}],
 haptics:true,incognito:false,showBand:false,qrBand:true,checkin:true,ai:false,aiMsgs:[],
 trusted:[{n:'Dana R.',r:'Sister'},{n:'Tony M.',r:'Brother'},{n:'Keisha W.',r:'Close friend'}],
 openedPhotoTip:false,shownDateShared:false,likesFilter:'All'
});
let S;
function deepMerge(base,over){
 if(over===undefined||over===null) return base;
 if(Array.isArray(base)||typeof base!=='object') return over;
 const out={...base};
 for(const k of Object.keys(over)){ out[k]= (k in base && base[k] && typeof base[k]==='object' && !Array.isArray(base[k]) && typeof over[k]==='object' && over[k]!==null && !Array.isArray(over[k])) ? deepMerge(base[k],over[k]) : over[k]; }
 return out;
}
function load(){ try{ const j=JSON.parse(localStorage.getItem(KEY)); S=j?deepMerge(defState(),j):defState(); }catch(e){ S=defState(); } meFavs(); if(S.signedUp) syncFounding(); }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} }
const rank=()=>TIER_RANK[S.tier]||0;
const isVer=()=>rank()>=1;
const isPaid=()=>rank()>=2;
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
 const ms=opt.ms||2600; const d=document.createElement('div');
 d.className='toast'+(tabsVisible()?'':' notab'); d.setAttribute('role','status');
 d.innerHTML=`<span>${esc(msg)}</span>${opt.action?`<button data-toast-act>${esc(opt.action)}</button>`:''}${opt.bar?`<i class="bar" style="animation-duration:${ms}ms"></i>`:''}`;
 w.appendChild(d);
 const b=$('[data-toast-act]',d); if(b) b.onclick=()=>{ d.remove(); clearTimeout(toastTimer); opt.fn&&opt.fn(); };
 toastTimer=setTimeout(()=>{ d.remove(); opt.done&&opt.done(); },ms);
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
 return `${bothH}<div class="card favcard"><h2 style="margin-bottom:8px">My Favorites</h2>${rows}${causeH}</div>`;
}
function ideaList(p,isMe){
 const ideas=isMe?(S.me.dateIdeas&&S.me.dateIdeas.length?S.me.dateIdeas:(S.me.date?[S.me.date]:[])):(p.dateIdeas||(p.date?[p.date]:[]));
 const clean=(ideas||[]).map(x=>(x||'').trim()).filter(Boolean);
 if(!clean.length) return '';
 return `<div class="card"><div class="label">DATE IDEAS</div>${clean.map(x=>`<p style="margin:8px 0 0;font-size:16px;line-height:1.4">${esc(x)}</p>`).join('')}</div>`;
}
function voiceBlock(p,isMe){
 const v=isMe?S.me.voice:p.voice;
 if(!v||!v.prompt) return '';
 const who=isMe?'me':p.id;
 return `<div class="pq voiceq"><div class="q">${esc(v.prompt)}</div><button class="voicebtn" data-a="playVoice" data-v="${who}" aria-label="Play voice prompt, ${v.sec} seconds"><span class="favplay">▶</span> Voice prompt · ${v.sec}s <span class="voicet" id="vt-${who}"></span></button></div>`;
}
function pollBlock(p,isMe){
 const poll=isMe?S.me.poll:p.poll;
 if(!poll||!poll.q||!poll.opts) return '';
 const key=isMe?'me':p.id;
 const voted=S.pollVotes&&S.pollVotes[key];
 const opts=poll.opts.filter(Boolean);
 return `<div class="pq pollq"><div class="q">Pick the best one</div><div class="a" style="margin-bottom:8px">${esc(poll.q)}</div>${opts.map((o,i)=>{
  const on=voted===i;
  return isMe?`<div class="pollopt">${esc(o)}</div>`:`<button class="pollopt${on?' on':''}" data-a="pollVote" data-v="${key}|${i}">${esc(o)}</button>`;
 }).join('')}${voted==null||isMe?'':`<div class="tiny sub mt4">Just on this phone, for the test.</div>`}</div>`;
}

function evalP(p){
 const F=S.filt, ver=isVer(); let pref=0,deal=0,hidden=false;
 const want=F.interestedIn.vals;
 if(want.length && !want.includes('Everyone') && !want.some(w=>GMAP[w]===p.gender)) hidden=true;
 const miss=(mode,ok,locked)=>{ if(ok||mode==='any') return; if(mode==='pref') pref++; else if(mode==='deal'){deal++; if(!locked) hidden=true;} };
 miss(F.age.mode, p.age>=F.age.min && (F.age.max>=60||p.age<=F.age.max), false);
 miss(F.dist.mode, F.dist.max>=100||p.dist<=F.dist.max, false);
 for(const k in F.f){
  const c=F.f[k]; if(!c||c.mode==='any'||!c.vals.length) continue;
  const v=p.f[k]; let ok=false;
  if(Array.isArray(v)) ok=v.some(x=>c.vals.includes(x)); else ok = v!==undefined && c.vals.includes(v);
  miss(c.mode,ok,!ver);
 }
 if(ver && F.likely && !p.reply) hidden=true;
 if(ver && F.verifiedOnly && !ROLE[p.id]) hidden=true;
 if(S.blocked.includes(p.id)) hidden=true;
 const bonus=Math.min(8, favOverlaps(p).length*2);
 return {hidden,score:Math.min(99,Math.max(40,100-8*pref-12*deal)+bonus),pref,deal,bonus};
}
const poolCount=()=>PEOPLE.filter(p=>!evalP(p).hidden).length;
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
const bgPhoto=(p,i=0)=>{ const sizes=['cover','auto 150%','auto 112%']; const pos=['center 20%','50% 12%','50% 50%']; return `background-image:url(${p.photo});background-size:${sizes[i%3]};background-position:${pos[i%3]}`; };
const avStyle=(p)=>`background-image:url(${p.photo})`;
const meAv=()=>`background-image:url(img/${S.me.photos[0]||'marcus'}.jpg)`;
const photoUrl=n=>'img/'+n+'.jpg';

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
 const inner=n===1?`<img class="l1" src="img/sha-logo.webp" alt="Steady Hand Apps"><div class="sha-url">SteadyHandApps.com</div>`:n===2?`<img class="l2" src="img/wrist-stamp.png" alt="Wrist Stamp">`:`<img class="icn" src="${accIcon()}" alt=""><div class="brand">Bangle</div>`;
 return {dark:true,tab:null,html:`<div class="intro${n===3?' bg3':''}" data-a="replace" data-v="${next}" role="button" aria-label="Tap to skip">${inner}<div class="sk">TAP TO SKIP</div></div>`,
  after(){ timer(()=>replaceHash(next),n===3?2400:2300); }};
};

SCR.signup=(a,q)=>{
 if(q.step==='code') return {tab:null,html:`<div class="pad" style="padding-top:8px"><button class="ibtn" data-a="back" data-v="#/signup" aria-label="Back">${svg('back')}</button>
  <h1 class="mt12">Enter your code</h1><p class="sub mt8">We texted a 6-digit code to ${esc(S.phone)}.</p>
  <div class="field mt16"><label for="code">6-digit code</label><input id="code" inputmode="numeric" maxlength="6" value="123456" autocomplete="one-time-code"></div>
  <p class="small sub">Test build: any code works. No text is really sent.</p>
  <button class="btn mt16" data-a="signedUp">Continue</button></div>`};
 return {tab:null,html:`<div class="pad" style="padding-top:36px">
  <img src="${accIcon()}" width="64" height="64" style="border-radius:18px;box-shadow:var(--shadow)" alt="">
  <div class="sub mt24" style="font-size:17px">Welcome to</div>
  <div class="brand" style="font-size:52px;line-height:1;margin-top:2px">Bangle</div>
  <div class="sub mt8">Meet real people near you.</div>
  <div class="label g mt24" style="font-size:10.5px">PHONE NUMBER</div>
  <div class="field mt4" style="display:flex;gap:10px;align-items:center;padding:6px 14px"><b>US +1</b><input id="phone" type="tel" inputmode="tel" data-in="phone" value="${esc(S.phone)}" aria-label="Phone number" style="padding:8px 0"></div>
  <button class="btn mt12" data-a="phoneNext">Text me a code</button>
  <div class="center sub small" style="margin:14px 0">or</div>
  <button class="btn sec" data-a="oauth" data-v="Google"><b style="color:#4285F4;font-size:18px">G</b> Continue with Google</button>
  <button class="btn dark mt8" data-a="oauth" data-v="Apple">&#63743; Continue with Apple</button>
  <div class="card mt16" style="padding:12px 14px"><b>Good to know</b>
   <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>You must be 18 or older.</div>
   <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Safety tools are free for everyone.</div>
   <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Verify next to unlock the full app.</div></div>
  <p class="center tiny sub">By continuing you agree to the Terms and Privacy Policy.</p></div>`};
};

SCR.verify=(a,q)=>{
 const s=q.s;
 const stepsBar=n=>`<div class="steps"><div class="step"><i>${n>1?'✓':'1'}</i>Photo of your ID</div><div class="step" style="opacity:${n>=2?1:.6}"><i>2</i>Quick selfie</div></div>`;
 if(s==='id') return {tab:null,html:`<div class="pad">${testBanner()}<div class="row"><button class="ibtn" data-a="back" data-v="#/verify" aria-label="Back">${svg('back')}</button></div><h1 class="mt8">Photo of your ID</h1><p class="sub mt4">Driver's license or passport.</p>${stepsBar(1)}
  <button class="card center" data-a="go" data-v="#/verify?s=selfie" style="width:100%;border:2px dashed #CFC8E8;box-shadow:none;padding:40px 14px"><div style="color:var(--acc-t);display:flex;justify-content:center"><div style="width:44px">${svg('camera')}</div></div><b style="display:block;margin-top:8px">Tap to use a sample ID</b><span class="sub small">Test build: no real ID is read or kept</span></button></div>`};
 if(s==='selfie') return {tab:null,html:`<div class="pad">${testBanner()}<div class="row"><button class="ibtn" data-a="back" data-v="#/verify?s=id" aria-label="Back">${svg('back')}</button></div><h1 class="mt8">Quick selfie</h1><p class="sub mt4">We compare it to your ID.</p>${stepsBar(2)}
  <button class="card center" data-a="go" data-v="#/verify?s=checking" style="width:100%;border:2px dashed #CFC8E8;box-shadow:none;padding:40px 14px"><div style="width:90px;height:90px;border-radius:50%;margin:0 auto;${meAv()};background-size:cover;background-position:center 20%"></div><b style="display:block;margin-top:10px">Tap to use a sample selfie</b><span class="sub small">Test build: no camera is used</span></button></div>`};
 if(s==='checking') return {tab:null,html:`<div class="pad center" style="padding-top:120px"><div class="pulse" style="font-size:44px">🔎</div><h1 class="mt16">Checking…</h1><p class="sub mt8">Comparing your selfie to your ID.</p></div>`,after(){timer(()=>replaceHash('#/verify?s=done'),1500);}};
 if(s==='done'){
  if(!S.welcomed){ S.welcomed=true; if(rank()<1) S.tier='verified'; syncFounding(); S.bal.openers+=15;S.bal.boosts+=1;S.bal.standouts+=3;S.adFreeDays=10; save(); vibe([20,30,40]); }
  return {tab:null,html:`<div class="pad center" style="padding-top:36px"><div style="width:72px;margin:0 auto;color:var(--acc-t)"><span class="vbadge" style="width:72px;height:72px">${svg('check','stroke-width="3" style="width:42px;height:42px"')}</span></div>
  <h1 class="mt16">You're verified</h1><p class="sub mt4">Welcome Pack opened. These are in your account now.</p>
  <img class="band mt16" src="img/band-2.png" alt="Verified band">
  <div class="card mt16" style="text-align:left"><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Verified badge</div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>15 opening messages</div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>1 Glow</div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>3 Front Rows</div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>10 ad-free days</div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>App icon pack: pick yours in Me</div></div>
  <button class="btn mt8" data-a="go" data-v="#/discover">Start swiping</button></div>`};
 }
 return {tab:null,html:`<div class="pad" style="padding-top:10px">${S.signedUp?`<button class="ibtn" data-a="back" data-v="#/discover" aria-label="Close">${svg('x')}</button>`:''}${testBanner()}<h1>Get Verified</h1><p class="sub mt4">Show people you're real. About two minutes.</p>
  <div class="steps"><div class="step"><i>1</i>Photo of your ID</div><div class="step"><i>2</i>Quick selfie</div></div>
  <div class="pack"><div class="label">WELCOME PACK</div><div class="row" style="align-items:baseline;gap:14px;margin:4px 0 10px"><span class="price">$1</span><span class="sub small">one time · one per person</span></div>
  <img class="band" src="img/band-2.png" alt="Verified band">
  <div style="margin-top:12px">${['Verified badge (ID + selfie check)','15 opening messages','1 Glow','3 Front Rows','10 ad-free days','App icon pack (never sold)'].map(t=>`<div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>${t}</div>`).join('')}</div>
  <hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><p class="sub" style="margin:0">Plus, <b style="color:var(--acc-t)">forever</b>: unlimited likes, every filter, Who liked you, Incognito and Travel.</p></div>
  <div class="card mt16"><button class="check" data-a="faceScan" role="checkbox" aria-checked="${S._face?'true':'false'}"><span class="cb${S._face?' on':''}">${svg('check','stroke-width="3"')}</span><span><b>I agree to a face scan</b><span class="sub small" style="display:block;margin-top:2px">We compare your selfie to your ID to check it's you, and to stop banned people coming back. We never sell it.</span></span></button></div>
  <button class="btn" data-a="verifyGo" ${S._face?'':'disabled'}>Get Verified for $1</button>
  <button class="btn quiet mt8" data-a="notNow"><span><b>Not now</b><br><span class="sub small" style="font-weight:400">Keep going on Free (GA)</span></span></button></div>`};
};

/* --- discover --- */
const cardHTML=(p,e,i)=>{
 const pi=photoIdx[p.id]||0;
 return `<div class="pcard" data-id="${p.id}" data-i="${i}" style="${i===0?'':`transform:translateY(${i*10}px) scale(${1-i*.04});`}z-index:${10-i}">
 <div class="ph" style="${bgPhoto(p,pi)}"></div><div class="shade"></div>
 <div class="bars">${[0,1,2].map(k=>`<i class="${k===pi?'on':''}"></i>`).join('')}</div>
 ${fbPhotoP(p.id)}
 <div class="tr">${e.score}% match</div>
 <div class="stamp like">LIKE</div><div class="stamp nope">PASS</div>
 <div class="info"><div class="nm">${esc(p.name)}, ${p.age} ${p.verified?vb():''}</div>
  ${p.nick?`<div class="go">goes by ${esc(p.nick)}</div>`:''}<div class="loc">${svg('pin','style="display:inline;width:14px;height:14px;vertical-align:-2px"')} ${esc(p.city)} · ${miles(p.dist)}</div>
  <div class="chips">${p.reply?`<span class="chip g">${svg('chat','style="width:12px;height:12px"')} Likely to reply</span>`:''}<span class="chip">Looking for: ${esc(lc((p.f.looking||'Long-term').split(',')[0]))}</span>${p.interests.slice(0,3).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div></div>
 </div>`;
};
const photoIdx={};
function discoverShell(tab){
 return `<div id="discover"><div class="dtop"><img class="logo" src="${accIcon()}" alt="Bangle"><div class="dseg" role="tablist"><a href="#/discover" class="${tab==='d'?'on':''}" role="tab">Swipe</a><a href="#/explore" class="${tab==='x'?'on':''}" role="tab">Explore${tab==='x'||allNotified()?'':'<i class="nd"></i>'}</a></div><div class="sp"></div><button class="ibtn w" data-a="go" data-v="#/filters" aria-label="Filters">${svg('sliders')}</button></div>`;
}
const allNotified=()=>S.notify.double&&S.notify.events&&S.notify.group;
SCR.discover=()=>({tab:'discover',html:discoverShell('d')+`<div id="deckwrap"><div id="deck"></div></div><div class="likesleft" id="ll"></div>
 ${actRow({discover:true,undoDis:true,undoA:'undo',passA:'swipeBtn',likeA:'swipeBtn'})}</div>`,
 after(){renderDeck();}});

let busy=false;
function renderDeck(){
 const el=$('#deck'); if(!el) return;
 const d=deck();
 const ll=$('#ll'); if(ll) ll.textContent= !isVer()? `Free: ${Math.max(0,25-S.likesToday)} of 25 likes left today` : '';
 const un=$('#undoBtn'); if(un) un.classList.toggle('dis',!S.hist.length);
 const prof=$('#profBtn');
 const sobd=$('#sobd'); if(sobd){ if(!isVer()) sobd.textContent='Verified'; else { const n=standoutBal(); sobd.textContent=n>0?(S.weeklyStandout>0?S.weeklyStandout+' free':n+' left'):'Get more'; } }
 if(!d.length){
  el.innerHTML=`<div class="empty"><div class="em">🎉</div><h2>You've seen everyone for now</h2><p>${poolCount()===0?'No one matches your filters. Try loosening one.':'Check back soon, or bring the test people back.'}</p><button class="btn sm" style="margin:14px auto 0" data-a="go" data-v="#/filters">Change filters</button><button class="btn sec sm" style="margin:10px auto 0" data-a="resetDeck">Bring the test people back</button></div>`;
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
 const i=((photoIdx[p.id]||0)+dir+3)%3; photoIdx[p.id]=i;
 const ph=$('.ph',el); if(ph) ph.setAttribute('style',bgPhoto(p,i));
 $$('.bars i',el).forEach((b,k)=>b.classList.toggle('on',k===i)); vibe(8);
}
function commitSwipe(dir,fromDx){
 if(busy) return; const d=deck(); const p=d[0]; if(!p) return;
 const el=$('.pcard[data-i="0"]');
 if(dir==='like'&&!isVer()&&S.likesToday>=25){ if(el){el.style.transition='transform .2s';el.style.transform='';$('.stamp.like',el).style.opacity=0;} likeLimitSheet(); return; }
 busy=true;
 if(el){ const sgn=dir==='like'?1:-1; el.style.transition='transform .26s ease-in, opacity .26s'; el.style.transform=`translate(${sgn*520}px,${(fromDx?0:-30)}px) rotate(${sgn*22}deg)`; el.style.opacity='0';
  const st=$('.stamp.'+(dir==='like'?'like':'nope'),el); if(st) st.style.opacity=1; }
 setTimeout(()=>{ busy=false; if(dir==='like') doLike(p.id); else doPass(p.id); },el?240:0);
}
function likeLimitSheet(){
 openSheet(`<h2>That's your 25 likes for today</h2><p class="sub" style="margin:4px 0 14px">Free members get 25 likes a day. They reset tomorrow. Verified members get unlimited likes, forever, for a one-time $1.</p><button class="btn" data-a="sheetgo" data-v="#/verify">Get Verified for $1</button><button class="btn quiet mt8" data-a="sheetclose">Maybe tomorrow</button>`);
}
function doPass(id){
 if(!S.passed.includes(id)) S.passed.push(id); (S.passAt=S.passAt||{})[id]=Date.now(); S.lcGone=(S.lcGone||[]).filter(x=>x!==id); S.hist.push({t:'pass',id}); save(); vibe(12);
 if(curRoute().name==='discover') renderDeck(); else if(curRoute().name==='likes'||curRoute().name==='profile'||curRoute().name==='standouts'){ afterListAct('Passed. They stay in Last Call for 3 days.'); }
}
function doLike(id,note){
 const p=P(id);
 if(!isVer()&&S.likesToday>=25){ likeLimitSheet(); return 'limit'; }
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

/* --- explore --- */
SCR.explore=()=>{
 const cards=[
  {k:'double',t:'Double dates',d:'Bring a friend. Two matches, two friends, one plan.',bg:'linear-gradient(135deg,#FFC9A0,#FF9CC0)',av:['maya','diego','priya','theo']},
  {k:'events',t:'Events',d:'Wrist Stamp "out tonight" nights. Bar events are 21+.',bg:'linear-gradient(135deg,#120a26,#2b1457)',stamp:true},
  {k:'group',t:'Group hangouts',d:'3 to 6 people, one plan, a chat just for the group.',bg:'linear-gradient(135deg,#B9C7FF,#D9B5FF)',av:['dana','jess','leo','andre','nia']}];
 return {tab:'explore',html:discoverShell('x')+`</div>`.replace('</div>','')+`<div style="padding:4px 16px 20px;overflow:visible"><h1>Explore</h1><p class="sub mt4" style="margin-bottom:14px">More ways to meet, coming to Bangle.</p>
  ${cards.map(c=>`<div class="xcard"><div class="ban" style="background:${c.bg}"><span class="soon">COMING SOON</span>${c.stamp?`<img src="img/wrist-stamp.png" alt="Wrist Stamp" style="height:84px">`:c.av.map(a=>`<span class="av" style="background-image:url(img/${a}.jpg)"></span>`).join('')}</div>
   <div class="bd"><b>${c.t}</b><div class="sub small" style="margin:2px 0 10px">${c.d}</div>${S.notify[c.k]?`<span class="notified">${svg('check','style="width:16px;height:16px" stroke-width="3"')} You'll be told</span> <button class="btn quiet sm" data-a="notify" data-v="${c.k}" style="display:inline-flex;width:auto">Undo</button>`:`<button class="btn sm" data-a="notify" data-v="${c.k}" style="width:auto;display:inline-flex">${svg('bell','style="width:16px;height:16px"')} Notify me</button>`}</div></div>`).join('')}
  <p class="center sub small">Tap Notify me on what you want most.<br>We'll tell you the day it opens.</p></div></div>`};
};

/* --- profile of a person (or me) --- */
function profileBody(p,isMe){
 const f=isMe?S.me.f:p.f;
 const groups=Object.entries(KEYGROUPS).map(([g,keys])=>{ const ch=chipsFor(f,keys); return ch.length?`<div class="card"><h2 style="margin-bottom:8px">${g}</h2><div class="chips">${ch.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div></div>`:''; });
 const plan=isMe?S.me.plan:p.plan; const prompts=isMe?S.me.prompts:p.prompts; const tags=isMe?S.me.interests:p.interests;
 const green=isMe?S.me.green:p.green, red=isMe?S.me.red:p.red;
 const fr=isMe?S.statements.filter(s=>s.state==='shown').map(s=>({n:s.name,v:s.v,t:s.text,r:s.when})):(p.friends||[]).map(x=>({n:x.n,v:x.v,t:x.t}));
 return `${(isMe?S.me.bio:p.bio)?`<div class="card"><div class="label g">ABOUT ${isMe?'ME':esc(p.name.toUpperCase())}</div><p style="margin:6px 0 0;font-size:16px;line-height:1.4">${esc(isMe?S.me.bio:p.bio)}</p></div>`:''}
 ${(!isMe||S.showBand)?`<div class="card"><div class="label g">${isMe?'MY BAND':esc((p.nick||p.name).toUpperCase())+"'S BAND"}</div>${bandFig(isMe?S.tier:(p.verified?p.tier:'free'), isMe?(S.me.no||1):p.no)}</div>`:''}
 ${favProfileBlock(p,isMe)}
 ${groups[0]||''}
 ${plan?`<div class="card"><div class="label">MY 5-YEAR PLAN</div><p style="margin:6px 0 0;font-size:16px;line-height:1.4">${esc(plan)}</p></div>`:''}
 ${(prompts||[]).filter(x=>x[1]).map(x=>`<div class="pq" style="margin-bottom:10px"><div class="q">${esc(x[0])}</div><div class="a">${esc(x[1])}</div></div>`).join('')}
 ${voiceBlock(p,isMe)}
 ${pollBlock(p,isMe)}
 ${ideaList(p,isMe)}
 ${groups.slice(1).join('')}
 ${tags&&tags.length?`<div class="card"><h2 style="margin-bottom:8px">Interests</h2><div class="chips">${tags.map(t=>`<span class="chip n">${esc(t)}</span>`).join('')}</div></div>`:''}
 ${(green&&green.length)||(red&&red.length)?`<div class="card"><div class="row" style="align-items:flex-start;gap:12px"><div style="flex:1"><div class="label" style="color:var(--green)">GREEN FLAGS</div>${(green||[]).filter(Boolean).map(g=>`<div class="small" style="margin-top:5px">🟢 ${esc(g)}</div>`).join('')}</div><div style="flex:1"><div class="label" style="color:#D5283A">RED FLAGS</div>${(red||[]).filter(Boolean).map(g=>`<div class="small" style="margin-top:5px">🔴 ${esc(g)}</div>`).join('')}</div></div></div>`:''}
 ${fr.length?`<div class="row" style="margin:6px 2px 8px"><h2 class="sp">From friends</h2><span class="small sub">A friend's take · ${fr.length} of 5 shown</span></div>${fr.map(x=>`<div class="stmt"><div class="small sub" style="font-size:22px;line-height:.6;color:var(--acc-t)">“</div><div style="font-size:15px">${esc(x.t)}</div><div class="by" style="margin:8px 0 0"><span class="a">${esc(x.n[0])}</span><b class="small">${esc(x.n)}</b>${x.v?vb():'<span class="tchip free">Not verified</span>'}</div></div>`).join('')}<div class="center small sub" style="margin:4px 0 10px">Written by friends. ${isMe?'You':esc(p.name)} chose to show these.</div>${isMe?'':`<div class="center"><button class="small" style="color:#D5283A;padding:6px" data-a="reportOpen" data-v="${p.id}">Report a statement</button></div>`}`:''}`;
}
SCR.profile=(a,q)=>{
 const p=P(a[0]); if(!p) return {redirect:'#/discover'};
 const e=evalP(p), pi=photoIdx[p.id]||0, matched=S.matches.includes(p.id);
 return {tab:null,html:`<div class="hero" style="${bgPhoto(p,pi)}" data-a="heroTap" data-v="${p.id}"><div class="bars">${[0,1,2].map(k=>`<i class="${k===pi?'on':''}"></i>`).join('')}</div><div class="shade"></div>
  <div class="top"><button class="ibtn" data-a="back" data-v="#/discover" aria-label="Back">${svg('back')}</button><div class="sp"></div><button class="ibtn" data-a="profMenu" data-v="${p.id}" aria-label="More options">${svg('dots')}</button></div>
  ${fbPhotoP(p.id)}
  <div class="info"><div class="nm">${esc(p.name)}, ${p.age} ${p.verified?vb():''}</div>${p.nick?`<div style="opacity:.9">goes by ${esc(p.nick)}</div>`:''}<div style="opacity:.9;margin:2px 0 8px">${esc(p.city)} · ${miles(p.dist)}</div>
  <div class="chips"><span class="tchip verified" style="background:#fff;color:var(--acc-t)">${e.score}% match</span>${p.reply?`<span class="tchip" style="background:#1F8A5F;color:#fff">Likely to reply</span>`:''}${ROLE[p.id]?`<span class="tchip" style="background:#fff;color:#181328">${ROLE[p.id]}</span>`:''}</div></div></div>
  <div class="pad" style="padding-bottom:6px">${p.standout&&!matched?`<div class="so" style="margin-bottom:12px;display:block"><span class="st" style="position:static">${svg('star','style="width:18px;height:18px;display:inline;color:#E0A81C"')}</span> <b>Front Row from ${esc(p.name)}</b><div class="quote" style="border-color:#E0A81C">“${esc(p.standout)}”</div></div>`:''}${profileBody(p,false)}</div>
  <div class="pad" style="padding-top:0">${matched?`<button class="btn" data-a="go" data-v="#/chat/${p.id}">Message ${esc(p.name)}</button>`:`<div class="profbar">
   <button class="act big pass" data-a="pPass" data-v="${p.id}" aria-label="Pass"><span class="c">${svg('x','stroke-width="3"')}</span>Pass</button>
   <button class="act sto" data-a="standout" data-v="${p.id}" aria-label="Front Row"><span class="c">${svg('star')}</span>Front Row</button>
   <button class="act big like" data-a="pLike" data-v="${p.id}" aria-label="Like"><span class="c">${svg('heart','fill="currentColor"')}</span>Like</button></div>`}</div>`};
};
SCR.preview=()=>({tab:null,html:`<div>${topbar(S.me.name+', '+S.me.age,'#/me',`<span class="sp"></span>`).replace('<h1>','<h1 style="flex:1">')}<div class="pad" style="padding-top:0"><div class="small sub" style="margin:-4px 8px 10px 48px">goes by ${esc(S.me.nick)} · Detroit · this is how others see you</div>${profileBody(null,true)}</div></div>`});

/* --- likes --- */
SCR.likes=()=>{
 const L=likers(); const passed=S.passed.length;
 let body='';
 if(!isVer()){
  const sample=PEOPLE.filter(p=>p.likesYou).slice(0,4);
  body=`<div class="grid2" aria-hidden="true">${sample.map(p=>`<div class="gcard blur" style="${avStyle(p)}"></div>`).join('')}</div>
  <div class="unlock" style="margin-top:-170px;position:relative;text-align:center"><b style="font-size:18px">${L.length} people liked you</b><p class="small" style="opacity:.8;margin:6px 0 0">Who liked you is free with Verified. Get Verified for $1 and see them all.</p><button class="btn" data-a="go" data-v="#/verify">Get Verified for $1</button></div><div style="height:130px"></div>`;
 } else {
  const filt=S.likesFilter; const chips=['All','Verified','Online now','Near me','Age 28–38'];
  let list=L; if(filt==='Verified') list=L.filter(p=>p.verified); if(filt==='Online now') list=L.filter(p=>p.online); if(filt==='Near me') list=L.filter(p=>p.dist<=5); if(filt==='Age 28–38') list=L.filter(p=>p.age>=28&&p.age<=38);
  const so=list.filter(p=>p.standout), rest=list.filter(p=>!p.standout);
  body=`<div class="filtrow" role="tablist">${chips.map(c=>`<button class="fc${c===filt?' on':''}" role="tab" aria-selected="${c===filt}" data-a="likesFilter" data-v="${c}">${c}</button>`).join('')}</div>
  ${so.length?`<div class="row" style="margin:2px 0 8px"><span class="label hinfo" style="color:#B8860B">FRONT ROW ${infoBtn('frontrow','sm')}</span><span class="sp"></span><span class="tiny sub">Pinned for 7 days</span></div>${so.map((p,i)=>`<button class="so" data-a="go" data-v="#/profile/${p.id}"><span class="av" style="${avStyle(p)}"></span><span style="flex:1;min-width:0"><b>${esc(p.name)}, ${p.age}</b><span style="display:block;font-size:13px;margin-top:2px">“${esc(p.standout)}”</span><span class="tiny sub" style="display:block;margin-top:3px">${6-i*3} days left</span></span><span class="st">${svg('star')}</span></button>`).join('')}`:''}
  ${rest.length?`<div class="label g" style="margin:10px 0 8px">ALL LIKES</div><div class="grid2">${rest.map(p=>`<button class="gcard" style="${avStyle(p)}" data-a="go" data-v="#/profile/${p.id}"><span class="shade"></span><span class="nm">${esc(p.name)}, ${p.age} ${p.verified?vb():''}${fb(p.id)}</span></button>`).join('')}</div>`:''}
  ${!list.length?`<div class="empty"><div class="em">💜</div><h2>No one here yet</h2><p>${L.length?'No one fits that filter. Try All.':'You are all caught up. New likes show up here.'}</p></div>`:''}
  `;
 }
 return {tab:'likes',html:`<div class="pad"><h1>Who liked you</h1><p class="sub small mt4" style="margin-bottom:12px">${L.length} ${L.length===1?'person':'people'} · included with Verified</p>${body}${lastCallHTML()}</div>`};
};

/* --- shared feature definitions (one source of truth for how-to, ⓘ sheets, shop and lock sheets) --- */
const PACK_INFO={standouts:'frontrow',boosts:'glow',spotlights:'headliner'};
const packFrom=k=>{ const p=PACKS.find(x=>x.k===k); return p?p.opts[0][0]+' for '+p.opts[0][1]:''; };
const INFO={
 frontrow:{name:'Front Row',def:'A Front Row is a like with a short note that stays pinned at the top of their Likes for 7 days.',who:'Verified members and up.',get:()=>'3 in your $1 Welcome Pack. Then free every week: Verified 1, Violet 2, Gold 3, Holo 5. Packs from '+packFrom('standouts')+'.'},
 showcase:{name:'Showcase',def:'Showcase is a short list of your best matches, fresh every day, for Verified members.',who:'Verified members and up. Free members see it locked.',get:()=>'Up to 10 picks a day. Liking them is free.'},
 glow:{name:'Glow',def:'A Glow puts you among the first profiles people see for 30 minutes.',who:'Verified members and up.',get:()=>'1 in your $1 Welcome Pack. Every month: Violet 1, Gold 2, Holo 4. Packs from '+packFrom('boosts')+'.'},
 headliner:{name:'Headliner',def:'A Headliner puts you at the top of the stack for 3 hours.',who:'Verified members and up.',get:()=>'Every month: Gold 2, Holo 4. Packs from '+packFrom('spotlights')+'.'},
 lastcall:{name:'Last Call',def:'Last Call: people you passed and chats you closed stay here for 3 days, in case you change your mind.',who:'Everyone, free. No band needed.',get:()=>'Three folders: Chats you closed; Liked you, passed; Passed in Discover & Showcase. Each item stays 3 days.'},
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
const infoBody=k=>{ const d=INFO[k]; return `<p class="sub" style="margin:4px 0 10px">${d.def}</p><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span><span><b>Who can use it:</b> ${d.who}</span></div><div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span><span><b>How many you get:</b> ${d.get()}</span></div>`; };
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
 if(st==='so') foot=`<div class="sodone">${svg('star')}<span><b>Front Row sent</b><i>Pinned at the top of their likes for 7 days</i></span></div>`;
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
  <p class="sub" style="margin:6px 0 12px">Every day you get a short list of the people who fit you best. You can like them or send a Front Row so your note lands at the top of their likes.</p>
  <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Daily top picks, up to 10</div>
  <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>3 Front Rows to start, 1 free every week</div>
  <div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Unlimited likes and Who liked you</div>
  <button class="btn mt16" data-a="go" data-v="#/verify">Get Verified for $1</button><button class="btn quiet mt8" data-a="go" data-v="#/discover">Not now</button>
  <p class="tiny sub center" style="margin:10px 0 0">One-time $1. No ads, no timers.</p></div></div>`};
 }
 const ids=soIds(), list=ids.map(P).filter(Boolean), n=standoutBal();
 const todo=list.filter(p=>!soState(p.id)).length;
 return {tab:'standouts',html:`<div class="pad"><div class="row"><h1 class="sp hinfo">Showcase ${infoBtn('showcase')}</h1><span class="chip" aria-label="Front Rows left">${svg('star','style="width:13px;height:13px"')} ${n} ${n===1?'Front Row':'Front Rows'} left</span></div>
  <p class="sub small mt4" style="margin-bottom:14px">${list.length?`Today's top matches for you${list.length<10?'':' (10)'}. Fresh picks tomorrow.`:'Your top matches show up here every day.'}${list.length?` ${todo?todo+' to go.':'You\'re all done for today.'}`:''}</p>
  ${list.length?list.map(soCard).join(''):`<div class="empty"><div class="em">⭐</div><h2>No picks right now</h2><p>${poolCount()===0?'No one matches your filters. Try loosening one.':'You have seen everyone for now. New picks tomorrow.'}</p><button class="btn sm" style="margin:14px auto 0" data-a="go" data-v="#/filters">Change filters</button></div>`}
  <p class="tiny sub center" style="margin:6px 0 0">Picks use the same match score as Swipe. Likes are free. A Front Row uses one of yours.</p></div>`};
};
SCR.hidden=()=>{ setTimeout(()=>{ replaceHash('#/likes'); setTimeout(()=>{ const e=document.getElementById('lastcall'); if(e) e.scrollIntoView(); },60); },0); return {tab:'likes',html:'<div class="pad"></div>'}; }; /* old 30-day Hidden folder now lives in Last Call */

/* --- chats --- */
const lastMsg=id=>{ const m=(S.chats[id]||[]).filter(x=>x.k!=='sys').slice(-1)[0]; if(!m) return 'You matched. Say hi!'; if(m.k==='sens') return 'Sensitive image (blurred)'; return (m.f==='me'?'You: ':'')+m.t; };
SCR.chats=()=>{
 const ids=S.matches.filter(id=>!(S.closed||[]).includes(id)&&!S.blocked.includes(id));
 const fresh=ids.filter(id=>!(S.chats[id]||[]).length), act=ids.filter(id=>(S.chats[id]||[]).length);
 return {tab:'chats',html:`<div class="pad"><h1>Chats</h1>
  ${fresh.length?`<div class="label g" style="margin:14px 0 6px">NEW MATCHES</div><div class="newm">${fresh.map(id=>{const p=P(id);return `<button data-a="go" data-v="#/chat/${id}"><span class="av" style="${avStyle(p)}"></span>${esc(p.name)}</button>`;}).join('')}</div>`:''}
  ${act.length?`<div class="list mt12">${act.map(id=>{const p=P(id),u=S.unread[id];return `<button class="crow" data-a="go" data-v="#/chat/${id}"><span class="av" style="${avStyle(p)}">${p.online?'<i class="on"></i>':''}</span><span style="flex:1;min-width:0"><span class="t">${esc(p.name)}, ${p.age}</span><span class="m${u?' u':''}">${esc(lastMsg(id))}</span></span>${u?'<i class="ud"></i>':''}</button>`;}).join('')}</div>`:''}
  ${!ids.length?`<div class="empty"><div class="em">💬</div><h2>No chats yet</h2><p>When you match, your chat shows up here. Matches message free, and either of you can go first.</p><button class="btn sm" style="margin:14px auto 0" data-a="go" data-v="#/discover">Go swipe</button></div>`:''}</div>`};
};
function msgsHTML(id){
 const p=P(id); const ms=S.chats[id]||[];
 let h=`<div class="sys">You matched ${id==='diego'||id==='kenji'?'on Tuesday':'today'}</div>`;
 ms.forEach((m,i)=>{
  if(m.k==='sens') h+=(sensShown[id]?`<div class="bub them" style="background:#ddd;color:#555">[Image would show here in the real app]</div>`:`<div class="sens"><div style="width:30px;margin:0 auto;opacity:.9">${svg('eyeoff')}</div><b>Sensitive image</b><span style="font-size:12px;opacity:.85">This may show nudity. It's blurred for you.</span><div class="bt"><button data-a="viewSens" data-v="${id}">View</button><button class="r" data-a="reportOpen" data-v="${id}">Report</button></div></div>`);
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
  <div class="brand big">It's a match</div><div style="margin-top:8px;opacity:.92">You and ${esc(p.nick||p.name)} liked each other.</div>
  ${p.reply?`<span class="chip g mt8" style="background:#1F8A5F;color:#fff">Likely to reply</span>`:''}
  <div class="box" style="margin-top:auto"><b>Matches message free.</b><br>Either of you can go first.</div>
  <button class="btn w" data-a="replace" data-v="#/chat/${p.id}">Send a message</button><button class="btn o mt8" data-a="replace" data-v="#/discover">Keep swiping</button></div>`};
};

/* --- me --- */
SCR.me=(a)=>{
 if(a&&a[0]==='band') return SCR.band();
 const t=tierObj(), m=S.me, pct=completePct();
 const chips=chipsFor(m.f,['kids','babyTl','looking','marriage','marriageTl','workSchedule','relocate','longDistance','money']).slice(0,8);
 return {tab:'me',html:`<div class="pad"><div class="row"><h1 class="sp">Me</h1><button class="ibtn w" data-a="go" data-v="#/settings" aria-label="Settings">${svg('gear')}</button></div>
  <div class="hero mehero" style="border-radius:22px;margin-top:12px;aspect-ratio:3/2;${meAv()};background-size:cover;background-position:center 22%;overflow:hidden"><div class="shade"></div>${fbPhotoMe()}<div class="info" style="display:flex;align-items:flex-end"><div style="flex:1"><div class="nm" style="font-size:26px">${esc(m.name)}, ${m.age} ${isVer()?vb():''}</div><div style="opacity:.9">goes by ${esc(m.nick)}</div></div><button class="btn sm" style="background:#fff;color:var(--ink);box-shadow:none;min-height:34px;font-size:14px" data-a="go" data-v="#/edit">Edit</button></div></div>
  <div class="card mt12"><div class="row"><span class="label g">MY BAND</span><span class="sp"></span>${isVer()?`<span class="chip g" style="padding:3px 10px">${t.name==='Verified'?'Verified':t.name}</span>`:`<span class="chip n" style="padding:3px 10px">Not verified</span>`}</div>
   ${bandFig(t.k,S.me.no||1,t.code+' band')}<div class="row gap8 mt8" style="align-items:baseline"><span class="brand" style="font-size:30px">${t.code}</span><span class="sub">${t.k==='free'?'Not verified':t.name+(t.k==='verified'?' with ID':'')}</span></div>
   <button class="btn mt12" data-a="go" data-v="#/me/band">Show my band</button><div class="center sub tiny mt8">Someone scans it. Nothing else is shared.</div></div>
  <div class="card"><div class="row"><div class="sp"><b>Show band on my profile</b><div class="sub small">Off by default. Your chip appears on your card.</div></div>${tog(S.showBand,'tgl','showBand',false,'Show band on my profile')}</div>
   <hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><b>About me</b><div class="sub small" style="margin:2px 0 10px">${esc(m.bio)||'Add a short bio.'}</div><div class="chips">${chips.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div>
   ${m.plan?`<div class="label mt12">MY 5-YEAR PLAN</div><p style="margin:4px 0 0">${esc(m.plan)}</p>`:''}
   <hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><b>Complete your profile</b><div class="prog mt8" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><div class="sub small mt4">${pct}% · ${m.photos.length<6?'Add '+(6-m.photos.length)+' more photos':'Nice, 6 photos'}</div></div>
  <div class="list">
   ${li('Preview my profile','How others see you','', 'go','#/preview')}
   ${li('Photos &amp; tips','Insights and free tips','', 'go','#/photos')}
   ${li('Friend statements','Approve what friends wrote',S.statements.some(s=>s.state==='pending')?`<span class="chip" style="padding:2px 9px">${S.statements.filter(s=>s.state==='pending').length} waiting</span>`:'', 'go','#/statements')}
   ${li('Bands &amp; shop','Switch your band, buy packs','', 'go','#/shop')}
   ${li('Icon pack','Pick your app icon and color','', 'go','#/icons')}
   ${li('Safety','Share my date, check-in, panic','', 'go','#/safety')}
   ${li('How Bangle works','The quick tour','', 'go','#/howto?r=1')}</div></div>`};
};
SCR.band=()=>{ const t=tierObj(); return {tab:null,html:`<div class="bandshow"><div class="row"><button class="ibtn" style="color:#fff" data-a="back" data-v="#/me" aria-label="Back">${svg('back')}</button></div>
 <div class="label" style="color:#fff;opacity:.8;margin-top:6px">MY BAND</div><h1 class="mt4" style="color:#fff">${esc(S.me.name)}</h1>
 ${S.qrBand?`<img class="qr" src="img/qr.png" alt="QR code for my band">`:`<div class="qr" style="display:flex;align-items:center;justify-content:center;color:var(--ink);font-weight:700;padding:30px">QR is off. Turn it on in Settings.</div>`}
 ${bandFig(t.k,S.me.no||1,t.code+' band')}<div style="margin-top:10px;font-weight:700;font-size:18px">${esc(S.me.nick)} · ${t.code} · ${stub(S.me.no||1)}</div><div style="opacity:.85;margin-top:6px">Someone scans it. Nothing else is shared.</div>
 <button class="btn mt24" style="background:#fff;color:var(--ink);box-shadow:none" data-a="back" data-v="#/me">Done</button></div>`}; };

/* --- edit profile --- */
SCR.edit=(a)=>a[0]==='fav'?SCR.favpicker(a[1]):a[0]?SCR.editsec(a):({tab:null,html:`${topbar('Edit profile','#/me','<button class="tact" data-a="back" data-v="#/me" style="font-weight:700;color:var(--acc-t);padding:8px 10px">Done</button>')}<div class="pad" style="padding-top:0">
 <div class="label g" style="margin:2px 0 8px">PHOTOS · 3 MINIMUM, UP TO 9</div>${photosRow()}<p class="sub tiny mt8">Drag to reorder is in the real app. Here, tap + to add a sample photo, or open Photos &amp; tips. Videos up to 60 seconds in the real app.</p>
 ${S.me.photos.length<6?`<div class="tip">${svg('bulb')}<span>Profiles with 6 photos get nearly 2x the likes of profiles with 3. You have ${S.me.photos.length}.</span></div>`:''}
 <div class="list mt12">${SECTIONS.map(s=>{const [d,t]=secProgress(s.k);return `<button class="secrow" data-a="go" data-v="#/edit/${s.k}"><span class="ic">${svg(s.icon)}</span><span class="t"><b>${s.label}</b><span>${s.sub}</span></span><span class="n">${d} of ${t} done${['interests','addons','favorites'].includes(s.k)?'':'<em>used by filters</em>'}</span>${svg('chev','style="width:16px;color:#aaa6bf"')}</button>`;}).join('')}</div>
 <div class="card row"><div class="sp"><b>Friend's take</b><div class="sub small">A friend writes a blurb. You approve it. ${S.statements.filter(s=>s.state==='pending').length} waiting · ${S.statements.filter(s=>s.state==='shown').length} of 5 showing</div></div><button class="btn sm" data-a="go" data-v="#/statements">Review</button></div>
 <p class="center sub tiny">Every field is optional. Changes save on this phone as you go.</p></div>`});
function photosRow(){
 const ph=S.me.photos; let h='<div class="photos">';
 ph.slice(0,8).forEach((n,i)=>{ h+= (n.startsWith('sample')?`<div class="ph sample"><span class="nn">${i+1}</span>${svg('camera')}</div>`:`<div class="ph" style="background-image:url(${photoUrl(n)})"><span class="nn">${i+1}</span></div>`); });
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
function fieldCard(f){
 const v=S.me.f[f.k];
 if(f.t) return `<div class="fcard"><div class="fl">${esc(f.label)}</div><input type="text" value="${esc(v||'')}" placeholder="${esc(f.ph||'')}" maxlength="60" data-in="ftext" data-v="${f.k}" aria-label="${esc(f.label)}"></div>`;
 const sel=Array.isArray(v)?v:(v?[v]:[]);
 return `<div class="fcard"><div class="fl">${esc(f.label)}${f.multi?'<span class="hint">pick any</span>':''}${f.k==='marriageTl'||f.k==='babyTl'?'<span class="hint">pick one</span>':''}</div><div class="chips">${f.opts.map(o=>`<button class="chip pick${sel.includes(o)?' sel':''}" role="${f.multi?'checkbox':'radio'}" aria-checked="${sel.includes(o)}" data-a="setField" data-v="${f.k}|${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
}
function interestsBody(){
 const sel=S.me.interests, q=(S._tq||'').toLowerCase();
 const groups=Object.entries(TAGS).map(([g,ts])=>[g,ts.filter(t=>!q||t.toLowerCase().includes(q))]).filter(([g,ts])=>ts.length);
 return `<div class="fcard"><div class="fl">Your Top 10 <span class="hint">${sel.length} of 10</span></div><div class="chips" id="seltags">${sel.length?sel.map(t=>`<button class="chip sel" data-a="tag" data-v="${esc(t)}">${esc(t)} ✕</button>`).join(''):'<span class="sub small">Pick up to 10 below.</span>'}</div></div>
 <div class="field"><label for="tq">Search interests</label><input id="tq" type="text" data-in="tq" value="${esc(S._tq||'')}" placeholder="Try Tacos or Hiking" autocomplete="off"></div>
 ${groups.map(([g,ts])=>`<div class="fcard"><div class="fl">${esc(g)}</div><div class="chips">${ts.map(t=>`<button class="chip pick${sel.includes(t)?' sel':''}" role="checkbox" aria-checked="${sel.includes(t)}" data-a="tag" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`).join('')||'<div class="empty">No interests match that. This test build has a short list; the real app has 780+.</div>'}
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
 if(!(q||'').trim()) return `<div class="empty" style="padding:22px 8px">Start typing to search ${cat.items.length} ${esc(cat.label.toLowerCase())} from a worldwide sample. The real app searches the full catalog. Try a few letters, like an address search.</div>`;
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
 <div class="fcard"><div class="fl">My 5-year plan <span class="hint">usable as a filter</span></div><textarea rows="3" maxlength="200" data-in="plan" aria-label="My 5-year plan" style="width:100%;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;font-size:16px;outline:0;resize:none">${esc(m.plan)}</textarea><div class="cnt"><span id="plancnt">${(m.plan||'').length}</span> / 200</div></div>
 <div class="fcard"><div class="fl">Prompts <span class="hint">up to 3</span></div>${prompts.map((p,i)=>`<div style="margin-bottom:10px"><div class="label" style="margin-bottom:4px">${esc(p[0])}</div><input type="text" value="${esc(p[1])}" data-in="prompt" data-v="${i}" placeholder="Your answer" maxlength="140" aria-label="Answer to ${esc(p[0])}"></div>`).join('')}${prompts.length<3?`<button class="btn sec sm" data-a="addPrompt">Add a prompt</button>`:''}</div>
 <div class="fcard"><div class="fl">Green flags <span class="hint">3 max</span></div>${flagInputs('green')}</div>
 <div class="fcard"><div class="fl">Red flags <span class="hint">3 max</span></div>${flagInputs('red')}</div>
 <div class="fcard"><div class="fl">Voice prompt <span class="hint">one, up to 30s</span></div>
  ${m.voice&&m.voice.prompt?`<div class="label" style="margin-bottom:6px">${esc(m.voice.prompt)}</div><div class="sub small">${m.voice.sec}s clip in the real app. Here you can tap play on your profile.</div><button class="btn sec sm" data-a="clearVoice">Remove</button>`:`<div class="sub small">Record a short answer to a prompt. This test build uses a stand-in clip, not a real recording.</div><button class="btn sec sm" data-a="addVoice">Add a sample voice prompt</button>`}</div>
 <div class="fcard"><div class="fl">Pick the best one <span class="hint">a poll, 2 or 3 options</span></div>
  ${m.poll&&m.poll.q?`<input type="text" value="${esc(m.poll.q)}" data-in="pollq" maxlength="80" aria-label="Poll question" placeholder="Your question">${(m.poll.opts||[]).map((o,i)=>`<input type="text" style="margin-top:6px" value="${esc(o)}" data-in="pollopt" data-v="${i}" maxlength="40" aria-label="Option ${i+1}" placeholder="Option ${i+1}">`).join('')}${(m.poll.opts||[]).length<3?`<button class="btn sec sm mt8" data-a="addPollOpt">Add an option</button>`:''}<button class="btn quiet sm mt8" data-a="clearPoll">Remove poll</button>`:`<div class="sub small">Ask people to pick their favorite.</div><button class="btn sec sm" data-a="addPoll">Add a sample poll</button>`}</div>
 <div class="fcard"><div class="fl">Date ideas <span class="hint">up to 5</span></div>
  ${(function(){ const ideas=(m.dateIdeas&&m.dateIdeas.length?m.dateIdeas.slice():(m.date?[m.date]:[''])); if(ideas.length<5) ideas.push(''); return ideas.slice(0,5).map((d,i)=>`<input type="text" style="margin-bottom:6px" value="${esc(d||'')}" data-in="dateIdea" data-v="${i}" placeholder="Tacos on a patio?" maxlength="100" aria-label="Date idea ${i+1}">`).join(''); })()}</div>`;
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
 const card=(s,kind)=>`<div class="stmt"${kind==='pend'?' style="border:1.5px solid var(--acc)"':''}><div class="by"><span class="a">${esc(s.name[0])}</span><b>${esc(s.name)}</b>${s.v?vb():'<span class="tchip free">Not verified</span>'}<span class="tiny sub">${esc(s.when||'')}</span></div><div style="font-size:15px">${esc(s.text)}</div><div class="tiny sub mt4">${s.text.length} / 200</div>
  ${kind==='pend'?`<div class="row gap8 mt8"><button class="btn sm" style="flex:1" data-a="stShow" data-v="${s.id}">Show on profile</button><button class="btn sec sm" style="flex:1" data-a="stHide" data-v="${s.id}">Hide</button></div>`:`<div class="ac"><button class="rm" data-a="stRemove" data-v="${s.id}">Remove</button><button data-a="${kind==='hid'?'stShow':'stHide'}" data-v="${s.id}">${kind==='hid'?'Show':'Hide'}</button><button class="rp" data-a="stReport" data-v="${s.id}">Report</button></div>`}</div>`;
 return {tab:null,html:`${topbar('Friend statements','#/edit')}<div class="pad" style="padding-top:0"><p class="sub small" style="margin:0 4px 12px">You choose what shows. Up to 5 are on your profile.</p>
  ${pend.length?`<div class="label" style="margin-bottom:8px">WAITING FOR YOU · ${pend.length}</div>${pend.map(s=>card(s,'pend')).join('')}`:''}
  <div class="label g" style="margin:10px 0 8px">SHOWING ON YOUR PROFILE · ${shown.length} OF 5</div>${shown.map(s=>card(s,'shown')).join('')||'<p class="sub small">Nothing showing yet.</p>'}
  ${hid.length?`<div class="label g" style="margin:10px 0 8px">HIDDEN · ${hid.length}</div>${hid.map(s=>card(s,'hid')).join('')}`:''}
  <div class="card flat mt12"><b>How it works</b><div class="sub small mt4">Hidden until you approve. You can't edit a friend's words. If a friend edits, it comes back to you. Pending ones never expire.</div></div>
  <button class="btn sec mt8" data-a="go" data-v="#/write-statement">See what a friend sees (test)</button></div>`};
};
SCR['write-statement']=()=>({tab:null,html:`<div class="pad" style="padding-top:8px"><div class="row"><button class="ibtn" data-a="back" data-v="#/statements" aria-label="Close">${svg('x')}</button><h1 style="font-size:21px;margin-left:4px">Write about ${esc(S.me.nick)}</h1></div>
  <div class="card mt12 row gap12"><span class="av" style="${meAv()}"></span><div><b>${esc(S.me.nick)} invited you</b><div class="sub small">You joined with his link, so you can write one statement about him.</div></div></div>
  <div class="field"><label for="stxt">Your statement</label><textarea id="stxt" rows="5" maxlength="200" data-in="stmt" style="min-height:120px">${esc(S._stmt||'')}</textarea><div class="cnt"><span id="stcnt">${(S._stmt||'').length}</span> / 200</div></div>
  <div class="card flat"><div class="ck" style="margin:3px 0"><span class="vbadge">${svg('check','stroke-width="3"')}</span>Text only. No links, phone numbers or money asks.</div><div class="ck" style="margin:3px 0"><span class="vbadge">${svg('check','stroke-width="3"')}</span>${esc(S.me.nick)} picks whether it shows. He can't change your words.</div><div class="ck" style="margin:3px 0"><span class="vbadge">${svg('check','stroke-width="3"')}</span>You can edit or delete it any time.</div></div>
  <div class="card row gap12"><span class="av sm" style="background:var(--acc-soft2);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--acc-t)">A</span><div><b>Posting as Alex F.</b><div class="sub small">Your first name and Verified check show.</div></div></div>
  <button class="btn" id="stsend" data-a="stSend" ${(S._stmt||'').trim()?'':'disabled'}>Send to ${esc(S.me.nick)}</button><button class="btn quiet mt8" data-a="back" data-v="#/statements">Not now</button></div>`});

/* --- filters --- */
const fsumm=k=>{ const c=S.filt.f[k]; if(!c||c.mode==='any'||!c.vals.length) return 'Any'; return c.vals.join(', '); };
const fmode=k=>{ const c=S.filt.f[k]; return (!c||!c.vals.length)?'any':c.mode; };
const OPTS_FOR=k=>FBY[k].opts;
SCR.filters=()=>{
 const F=S.filt, ver=isVer(), n=poolCount();
 const ageTxt=`${F.age.min} to ${F.age.max>=60?'60+':F.age.max}`;
 const distTxt=F.dist.max>=100?'Anywhere':F.dist.max+' mi';
 const row=k=>{ const f=FBY[k], lk=!ver; return `<button class="frow${lk?' lk':''}" data-a="${lk?'filterLocked':'go'}" data-v="${lk?'':'#/filter/'+k}"><span class="t"><b>${esc(f.label)}</b><span>${esc(fsumm(k))}</span></span>${lk?`<span class="lockbadge">${svg('lock')}Verified</span>`:modePill(fmode(k))}${svg('chev')}</button>`; };
 const moreOpen=S._moreF;
 return {tab:null,html:`${topbar('Filters','#/discover','<button class="tact" data-a="filtReset" style="font-weight:700;color:var(--acc-t);padding:8px 10px">Reset</button>')}<div class="pad" style="padding-top:0">
  <p class="sub small" style="margin:0 2px 10px;line-height:1.4">${ver?'Preference means shown first.<br>Dealbreaker means hidden if it doesn\'t match.':'Free members can filter by age, distance and who you\'re interested in. Everything else unlocks with Verified.'}</p>
  <div class="card" style="padding:12px 14px 14px"><div class="row"><b class="sp" style="font-size:16px">Age</b><button data-a="cycleMode" data-v="age">${modePill(F.age.mode)}</button><b id="ageTxt" style="color:var(--acc-t);margin-left:12px">${ageTxt}</b></div>
   <div class="rng"><div class="tr"></div><div class="fl" id="agefl"></div><input type="range" id="ageMin" min="18" max="60" value="${F.age.min}" data-in="age" aria-label="Minimum age"><input type="range" id="ageMax" min="18" max="60" value="${F.age.max}" data-in="age" aria-label="Maximum age"></div><div class="row tiny sub"><span>18</span><span class="sp"></span><span>60+</span></div></div>
  <div class="card" style="padding:12px 14px 14px"><div class="row"><b class="sp" style="font-size:16px">Distance</b><button data-a="cycleMode" data-v="dist">${modePill(F.dist.mode)}</button><b id="distTxt" style="color:var(--acc-t);margin-left:12px">${distTxt}</b></div>
   <div class="rng"><div class="tr"></div><div class="fl" id="distfl"></div><input type="range" id="distR" min="1" max="100" value="${F.dist.max}" data-in="dist" aria-label="Maximum distance in miles"></div><div class="row tiny sub"><span>1 mi</span><span class="sp"></span><span>Anywhere</span></div></div>
  <div class="card"><b style="font-size:16px">Interested in</b><div class="chips mt8">${['Women','Men','Everyone'].map(o=>`<button class="chip pick${F.interestedIn.vals.includes(o)?' sel':''}" role="radio" aria-checked="${F.interestedIn.vals.includes(o)}" data-a="interestedIn" data-v="${o}">${o}</button>`).join('')}</div></div>
  ${ver?'':`<div class="unlock"><b style="font-size:18px">Unlock every filter</b><p class="small" style="opacity:.8;margin:6px 0 0">Height, Kids, Looking for, Marriage, Smoking and more. Preference or Dealbreaker. Free forever once you're Verified.</p><button class="btn" data-a="go" data-v="#/verify">Get Verified for $1</button></div>`}
  <div class="list">${FILTER_TOP.map(row).join('')}</div>
  ${moreOpen?`<div class="list">${FILTER_ALL.slice(FILTER_TOP.length).map(row).join('')}</div>`:''}
  <button class="btn sec sm" style="margin:0 auto 12px" data-a="moreFilters">${moreOpen?'Show fewer filters':'Show more filters'}</button>
  <div class="list"><div class="li"><span class="t">Verified Only (role badges)<span class="s">First responders, nurses, teachers, military</span></span>${tog(ver&&F.verifiedOnly,'tgl','verifiedOnly',!ver,'Verified only role badges')}</div>
   <div class="li"><span class="t">Likely to reply<span class="s">People who answer most chats within about 2 days</span></span>${tog(ver&&F.likely,'tgl','likely',!ver,'Likely to reply')}</div></div>
  <div style="height:70px"></div></div><div class="showbar"><button class="btn" id="showN" data-a="go" data-v="#/discover">${n>0?`Show ${n} ${n===1?'person':'people'}`:'No one matches. Loosen a filter'}</button></div>`,
  after(){ syncRanges(); }};
};
function syncRanges(){
 const F=S.filt, mn=$('#ageMin'), mx=$('#ageMax'); if(mn&&mx){ const lo=(F.age.min-18)/42*100, hi=(F.age.max-18)/42*100; const fl=$('#agefl'); fl.style.left=lo+'%'; fl.style.width=(hi-lo)+'%'; }
 const d=$('#distR'); if(d){ const fl=$('#distfl'); fl.style.left='0'; fl.style.width=((F.dist.max-1)/99*100)+'%'; }
}
function updateCount(){ const b=$('#showN'); if(!b) return; const n=poolCount(); b.textContent=n>0?`Show ${n} ${n===1?'person':'people'}`:'No one matches. Loosen a filter'; }
SCR.filter=(a)=>{
 const k=a[0], f=FBY[k]; if(!f||!isVer()) return {redirect:'#/filters'};
 const c=S.filt.f[k]||{mode:'any',vals:[]}; const mode=c.mode||'any';
 const multiNote=(k==='babyTl'||k==='marriageTl')?'Pick every timeline you\'re OK with.':'Pick every answer you\'re OK with.';
 return {tab:null,html:`${topbar(f.label,'#/filters')}<div class="pad" style="padding-top:0"><div class="seg" role="radiogroup" aria-label="Filter type">${['any','pref','deal'].map(m=>`<button class="${mode===m||(mode==='any'&&m==='any')?'on':''}" role="radio" aria-checked="${mode===m}" data-a="setMode" data-v="${k}|${m}">${modeLabel[m]}</button>`).join('')}</div>
  <p class="sub small" style="margin:10px 4px">${mode==='deal'?'Dealbreaker: people who don\'t match are hidden.':mode==='pref'?'Preference: people who match are shown first, with a higher match score.':'Any: this filter is off.'} ${multiNote}</p>
  <div class="list">${f.opts.map(o=>{const on=c.vals.includes(o);return `<button class="li" role="checkbox" aria-checked="${on}" data-a="filtOpt" data-v="${k}|${esc(o)}"><span class="cb${on?' on':''}">${svg('check','stroke-width="3"')}</span><span class="t">${esc(o)}</span></button>`;}).join('')}</div>
  <p class="center small sub" id="fcnt">${poolCount()} ${poolCount()===1?'person matches':'people match'} right now</p><button class="btn" data-a="back" data-v="#/filters">Done</button></div>`};
};

/* --- shop --- */
SCR.shop=(a,q)=>{
 const tab=q.t==='packs'?'packs':'bands'; const ver=isVer();
 const head=`<div class="pad" style="padding-bottom:0"><h1>Bands &amp; shop</h1><p class="sub small mt4" style="margin-bottom:10px">${tab==='bands'?'Pick the band that fits. Switch any time.':'For Verified and paid members. Packs never expire.'}</p>${testBanner()}<div class="seg" style="margin-bottom:12px"><button class="${tab==='bands'?'on':''}" data-a="replace" data-v="#/shop">Bands</button><button class="${tab==='packs'?'on':''}" data-a="replace" data-v="#/shop?t=packs">Packs &amp; add-ons</button></div></div>`;
 if(tab==='bands') return {tab:'shop',html:head+`<div class="pad" style="padding-top:0">${TIERS.map(t=>{const cur=t.k===S.tier;return `<button class="card${cur?' hl':''}" style="width:100%;text-align:left;display:block" data-a="bandPick" data-v="${t.k}">${bandFig(t.k,S.me.no||1,t.code+' band')}<div class="row mt8" style="flex-wrap:wrap;gap:4px 8px"><span class="brand" style="font-size:24px;white-space:nowrap">${t.code}</span><span class="sub">${t.name}</span>${cur?'<span class="chip" style="padding:2px 10px">Your band</span>':''}<span class="sp"></span><span style="text-align:right"><b style="font-size:20px">${t.price}</b><span class="sub tiny" style="display:block">${t.per}</span></span></div><div class="sub small mt4">${t.line.join(' · ')}</div></button>`;}).join('')}</div>`};
 const b=S.bal;
 return {tab:'shop',html:head+`<div class="pad" style="padding-top:0">
  <div class="card flat" aria-label="Your balance"><div class="label g">YOUR BALANCE</div><div class="chips mt8">${(()=>{const n=isVer()?b.standouts+S.weeklyStandout:0; const c=(k,ic,v,one,many)=>`<button class="chip ichip" type="button" data-a="info" data-v="${k}" aria-label="What is ${INFO[k].name}? You have ${v} ${v===1?one:many}.">${ic} ${v} ${v===1?one:many} <span class="ii" aria-hidden="true">ⓘ</span></button>`; return c('frontrow','★',n,'Front Row','Front Rows')+c('glow','⚡',b.boosts,'Glow','Glows')+c('headliner','☀',b.spotlights,'Headliner','Headliners');})()}<span class="chip">💬 ${b.openers} openers</span></div>${S.adFreeDays&&!S.adFree?`<div class="small sub mt8">${S.adFreeDays} ad-free days from your Welcome Pack.</div>`:''}</div>
  <div class="grid2">${PACKS.map(p=>`<div class="packw"><button class="card" style="text-align:left;margin:0;position:relative;width:100%;height:100%" data-a="packOpen" data-v="${p.k}"><span style="color:var(--acc-t);width:22px;display:block">${svg(p.icon)}</span><b style="display:block;margin-top:6px">${p.name}</b><b style="color:var(--acc-t);font-size:17px;display:block">${p.opts[0][0]} for ${p.opts[0][1]}</b><span class="sub tiny">${p.opts.slice(1).map(o=>o[0]+' for '+o[1]).join(' · ')}</span>${ver?'':`<span class="lockbadge" style="position:absolute;top:10px;right:10px">${svg('lock')}</span>`}</button>${PACK_INFO[p.k]?infoBtn(PACK_INFO[p.k],'oncard'+(ver?'':' withlock')):''}</div>`).join('')}</div>
  <div class="card mt12 row gap12"><div class="sp"><b>Remove ads forever</b><div class="sub small">One time. Verified members only.<br>Paid bands already have no ads.</div></div>${S.adFree||isPaid()?`<span class="chip g">${isPaid()?'Included':'Done'}</span>`:`<button class="btn sm" data-a="removeAds">$9.99</button>`}</div>
  <button class="card" style="width:100%;text-align:left;display:block" data-a="aiOpen"><img class="band" src="img/band-ai.png" alt="AI Companion band"><b style="display:block;margin-top:8px;font-size:17px">AI Companion</b><div class="sub tiny">Add-on · 18+ · clearly labeled AI · only you see this band</div><div class="row mt8"><b style="font-size:20px;color:var(--acc-t)">$7.99</b><span class="sub small" style="margin-left:6px">a month</span><span class="sp"></span>${S.ai?'<span class="chip g">On · tap to open</span>':!ver?`<span class="lockbadge">${svg('lock')} Verified</span>`:'<span class="chip">Try it</span>'}</div><div class="sub tiny mt4">$6.49 a month for 6 months · $5.99 for 12 · 15% off with Gold or Holo</div></button>
  <p class="center sub tiny">Buying here is pretend. Counts go up, nothing is charged.</p></div>`};
};

/* --- icons --- */
SCR.icons=()=>{
 const ver=isVer(); const a=ACCENTS.find(x=>x.k===S.accent);
 return {tab:null,html:`${topbar('Icon pack','#/me')}<div class="pad" style="padding-top:0"><div class="center card"><img src="img/icon-${a.k}.png" width="96" height="96" style="border-radius:24px;box-shadow:var(--shadow)" alt="Current icon"><div class="bold mt8">${a.name}</div><div class="sub small">Buttons and highlights match your icon.</div></div>
  ${ver?'':`<div class="banner">The icon pack is free with Verified and every paid band. Never sold. <button data-a="go" data-v="#/verify" style="color:var(--acc-t);font-weight:800;padding:10px 0;display:block">Get Verified for $1</button></div>`}
  <div class="swatches" role="radiogroup" aria-label="Icon colors">${ACCENTS.map(x=>`<button class="${x.k===S.accent?'on':''}" role="radio" aria-checked="${x.k===S.accent}" data-a="pickAccent" data-v="${x.k}" aria-label="${x.name}"><img src="img/icon-${x.k}.png" alt="">${x.name.replace('Electric ','')}${x.k===S.accent?`<span class="ck2">${svg('check','stroke-width="3"')}</span>`:''}</button>`).join('')}</div>
  <p class="sub tiny center mt16">On a real phone this also changes your home-screen icon. In this test build it changes the app color and the browser tab icon.</p></div>`};
};

/* --- settings --- */
SCR.settings=()=>{
 const t=tierObj();
 return {tab:null,html:`${topbar('Settings','#/me')}<div class="pad" style="padding-top:0">
  <div class="label g" style="margin:2px 4px 6px">HELP</div><div class="list"><button class="li" style="background:var(--acc-soft)" data-a="go" data-v="#/intro/1?r=1"><span class="t">Replay intro / how-to<span class="s">Watch the logo screens and the quick tour again</span></span>${svg('undo','style="width:20px;color:var(--acc-t)"')}</button></div>
  <div class="label g" style="margin:2px 4px 6px">ACCOUNT</div><div class="list"><div class="li"><span class="t">Phone number</span><span class="v">${esc(S.phone)}</span></div><button class="li" data-a="go" data-v="#/shop"><span class="t">My band</span><span class="v">${t.code}</span>${svg('chev','class="chev"')}</button></div>
  <div class="label g" style="margin:2px 4px 6px">PRIVACY</div><div class="list">
   <div class="li"><span class="t">Incognito<span class="s">Only people you like can see you</span></span>${tog(isVer()&&S.incognito,'tgl','incognito',!isVer(),'Incognito')}</div>
   <div class="li"><span class="t">QR code on my band<span class="s">Off turns it into a plain download link</span></span>${tog(S.qrBand,'tgl','qrBand',false,'QR code on my band')}</div>
   <div class="li"><span class="t">Show my Founding badge<span class="s">${S.foundingTier?'You have the '+FB_NAME[S.foundingTier]+' Founding badge ('+hashNo(S.me.no||1)+'). You keep it for good, even if you switch bands. Off hides it from others.':'Paid members in the first 6 months after launch get one. You do not have one yet.'}</span></span>${tog(S.showFounding,'tgl','showFounding',!S.foundingTier,'Show my Founding badge')}</div>
   <div class="li"><span class="t">Show band on my profile<span class="s">Off by default</span></span>${tog(S.showBand,'tgl','showBand',false,'Show band on my profile')}</div>
   ${li('Blocked people',S.blocked.length+' blocked','', 'go','#/blocked')}</div>
  <div class="label g" style="margin:2px 4px 6px">APP</div><div class="list"><div class="li"><span class="t">Haptics<span class="s">Little taps when you like or match</span></span>${tog(S.haptics,'tgl','haptics',false,'Haptics')}</div>
   ${li('Safety &amp; trusted contacts','','', 'go','#/safety')}${li('Icon pack','','', 'go','#/icons')}</div>
  <div class="label" style="margin:2px 4px 6px">TEST MODE</div><div class="card" style="border:1.5px dashed var(--acc)"><b>Test mode: switch tier</b><div class="sub small" style="margin:2px 0 10px">Pretend to be any band. Nothing is charged.</div>
   <div class="seg" style="flex-wrap:wrap;border-radius:18px" role="radiogroup" aria-label="Switch tier">${TIERS.map(x=>`<button class="${x.k===S.tier?'on':''}" style="flex:1 0 30%;border-radius:14px" role="radio" aria-checked="${x.k===S.tier}" data-a="setTier" data-v="${x.k}">${x.name}</button>`).join('')}</div>
   <div class="sub tiny mt8">Now: ${t.name} (${t.code}).</div>
   <hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><div class="row gap8" style="flex-wrap:wrap">
   <button class="btn sec sm" data-a="testLikes">Use up likes (24 of 25)</button><button class="btn sec sm" data-a="resetDeck">Bring people back</button><button class="btn sec sm" data-a="testNewDay">New day: refresh Showcase</button><button class="btn sec sm" data-a="testIncoming">Pretend Diego calls</button><button class="btn danger sm" data-a="resetAll">Reset all test data</button></div></div>
  <div class="center sub tiny mt16">Bangle test build · ${t.name} (${t.code})<br><button style="color:#D5283A;font-weight:700;padding:10px" data-a="logout">Log out</button></div></div>`};
};
SCR.blocked=()=>{ const l=S.blocked.map(P).filter(Boolean); return {tab:null,html:`${topbar('Blocked people','#/settings')}<div class="pad" style="padding-top:0">${l.length?`<div class="list">${l.map(p=>`<div class="li"><span class="av sm" style="${avStyle(p)}"></span><span class="t">${esc(p.name)}, ${p.age}</span><button class="btn sec sm" data-a="unblock" data-v="${p.id}">Unblock</button></div>`).join('')}</div>`:'<div class="empty"><div class="em">🛡️</div><h2>No one blocked</h2><p>People you block can\'t see or contact you.</p></div>'}</div>`}; };

/* --- safety --- */
SCR.safety=()=>({tab:'safety',html:`<div class="pad"><h1>Safety</h1><p class="sub small mt4" style="margin-bottom:12px">Free for everyone. Always.</p>
 <div class="card"><div class="row gap12"><span class="ic" style="width:32px;height:32px;border-radius:10px;background:var(--acc-soft);color:var(--acc-t);display:flex;align-items:center;justify-content:center">${svg('pin','style="width:18px"')}</span><div><b>Share my date</b><div class="sub small">Send details to a friend you trust</div></div></div>
  <div class="row mt12" style="background:var(--card2);border-radius:12px;padding:10px 12px"><div class="sp"><b class="small">Sunday, 6:30 PM</b><div class="sub tiny">Casa Verde Tacos with Diego</div></div><button class="btn sm" data-a="shareDate">${S.shownDateShared?'Shared ✓':'Share'}</button></div></div>
 <div class="card"><div class="row"><div class="sp"><b>Check-in</b><div class="sub small">Opt in. Turn off any time.</div></div>${tog(S.checkin,'tgl','checkin',false,'Check-in')}</div><div class="sub small mt8">We ask "all good?" at 9:00 PM. No answer in 15 minutes alerts your trusted friend, only because you turned this on.</div></div>
 <button class="panic" id="panic" aria-label="Panic button. Hold for 3 seconds."><span class="fillb" id="panicfill"></span><span class="sh">${svg('shield')}</span><span class="tt"><b style="color:#C0243A;font-size:17px">Panic button</b><span class="small" style="display:block;color:#7a3a44">Hold for 3 seconds. Sends your location to your trusted contacts.</span></span></button>
 <div class="card"><div class="row"><b class="sp">Trusted contacts</b><button data-a="addTrusted" style="color:var(--acc-t);font-weight:800;padding:4px 6px">Add</button></div>${S.trusted.map(c=>`<div class="row gap12 mt8"><span class="av sm" style="background:var(--acc-soft2);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--acc-t)">${esc(c.n[0])}</span><div><b>${esc(c.n)}</b><div class="sub tiny">${esc(c.r)}</div></div></div>`).join('')}</div>
 <div class="card flat"><b>Need help now?</b><div class="mt4" style="display:flex;flex-direction:column"><a href="tel:988" style="color:var(--acc-t);font-weight:700;padding:10px 0;border-bottom:1px solid var(--line)">Call or text 988 (crisis line)</a><a href="tel:18006564673" style="color:var(--acc-t);font-weight:700;padding:10px 0;border-bottom:1px solid var(--line)">RAINN 1-800-656-4673</a><a href="tel:18007997233" style="color:var(--acc-t);font-weight:700;padding:10px 0">DV hotline 1-800-799-7233</a></div></div></div>`,
 after(){ bindPanic(); }});
function bindPanic(){
 const b=$('#panic'); if(!b) return; let t0=0,raf=0,done=false;
 const fill=$('#panicfill');
 const step=()=>{ const p=Math.min(1,(Date.now()-t0)/3000); fill.style.width=(p*100)+'%'; if(p>=1){ done=true; stop(true); } else raf=requestAnimationFrame(step); };
 const start=e=>{ e.preventDefault(); done=false; t0=Date.now(); raf=requestAnimationFrame(step); vibe(15); };
 const stop=ok=>{ cancelAnimationFrame(raf); if(ok===true){ vibe([60,40,60]); toast('Alert sent to your trusted contacts (pretend). Test build: nothing was really sent.',{ms:3500}); } fill.style.width='0'; };
 b.addEventListener('pointerdown',start); ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{ if(!done) stop(); }));
 b.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ toast('Hold for 3 seconds to send an alert.'); } });
}

/* --- how-to --- */
SCR.howto=(a,q)=>{
 const steps=[['Get your band','Verify with ID for a one-time $1 and you get REAL. Free members start on GA.'],['Swipe and send a Front Row',INFO.frontrow.def+' '+INFO.showcase.def,['frontrow','showcase']],['Get seen',INFO.glow.def+' '+INFO.headliner.def,['glow','headliner']],['Chat safely','Nude images are blurred. A kind goodbye is in the chat menu, with a confirm and 5 seconds to undo. Safety tools are always free.'],['Show your band','Meeting someone out? Tap Show my band and they scan your code.'],['Changed your mind?',INFO.lastcall.def+' It is free for everyone, at the bottom of Likes.',['lastcall']]];
 const done=q.first?'#/signup':'#/settings';
 return {tab:null,html:`<div class="pad" style="padding-top:20px"><div class="row"><span class="sp"></span><button class="tact" data-a="howtoDone" data-v="${done}" style="color:var(--sub);font-weight:600;padding:8px">Skip</button></div>
  <h1 class="mt8" style="font-size:28px">How Bangle works</h1><p class="sub mt4" style="margin-bottom:14px">Six quick things. About 45 seconds.</p>
  ${steps.map((s,i)=>`<div class="hw"><span class="nn">${i+1}</span><div><b>${s[0]}</b><span class="sub small">${s[1]}</span>${s[2]?`<span class="hwinfo">${s[2].map(k=>infoBtn(k,'sm',true)).join('')}</span>`:''}</div></div>`).join('')}
  <div class="tip" style="margin-top:12px">${svg('undo')}<span>Want to see this again? Settings → Replay intro / how-to</span></div>
  <button class="btn mt12" data-a="howtoDone" data-v="${done}">Got it</button></div>`};
};

/* --- AI companion (demo replies only) --- */
SCR.ai=()=>{
 if(!S.ai) return {redirect:'#/shop?t=packs'};
 const ms=S.aiMsgs;
 return {tab:null,html:`<div id="chatpage"><div class="chead"><button class="ibtn" data-a="back" data-v="#/shop?t=packs" aria-label="Back">${svg('back')}</button><div class="who" style="flex:1"><span class="av sm" style="background:#101820;display:flex;align-items:center;justify-content:center;color:#6fe3ff;font-weight:900;font-size:12px">AI</span><div><b>Companion</b><div class="tiny sub">AI, not a person · 18+</div></div></div><button class="ibtn" data-a="aiOff" aria-label="Turn off AI Companion" title="Turn off">${svg('x')}</button></div>
  <div id="msgs"><div class="sys">This is an AI. It can be wrong. Never explicit. Test build: canned replies only.</div>${ms.map(m=>m.f==='me'?`<div class="bub me">${esc(m.t)}</div>`:`<div class="ai-b">${esc(m.t)}</div>`).join('')||'<div class="ai-b">Hi Marc. I\'m your AI Companion. Want to practice a first message, or just talk about your day?</div>'}</div>
  <div class="small center sub" style="padding:4px">In a rough place? <a href="tel:988" style="color:var(--acc-t);font-weight:700;display:inline-block;padding:10px 6px">Call or text 988</a></div>
  <form class="composer" data-form="ai"><input id="msgin" type="text" placeholder="Message your Companion" aria-label="Message your Companion" autocomplete="off"><button class="sendb" type="submit" aria-label="Send">${svg('send')}</button></form></div>`,after(){const m=$('#msgs'); if(m)m.scrollTop=m.scrollHeight;}};
};

/* ---------- router ---------- */
let timers=[], stack=[], replacing=false, lastKey='';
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
 const open=['intro','howto','signup','verify'];
 if(!S.signedUp&&!open.includes(name)){ replaceHash('#/signup'); return; }
 if(S.signedUp&&name==='signup'&&!r.q.step&&false){ }
 const fn=SCR[name]; if(!fn){ replaceHash('#/discover'); return; }
 const out=fn(r.args,r.q);
 if(out.redirect){ replaceHash(out.redirect); return; }
 const key=location.hash; const sc=key===lastKey?view.scrollTop:0; lastKey=key;
 closeSheetNow();
 view.className=out.dark?'dark':''; view.innerHTML=out.html; view.scrollTop=sc;
 renderTabs(out.tab); applyAccent();
 document.title='Bangle';
 if(out.after) out.after();
}
function updateStack(){
 const h=location.hash;
 if(replacing){ replacing=false; stack[stack.length-1]=h; if(stack.length>=2&&stack[stack.length-2]===h) stack.pop(); return; }
 if(stack.length>=2&&stack[stack.length-2]===h) stack.pop(); else stack.push(h);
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
 if(['incognito','likely','verifiedOnly'].includes(k)&&!isVer()){ lockSheet('Free with Verified','This is free forever once you are Verified. One time $1, with a Welcome Pack of extras.'); return; }
 if(k==='likely'||k==='verifiedOnly') S.filt[k]=!S.filt[k]; else S[k]=!S[k];
 save(); vibe(8); render();
};
/* sign-up */
ACT.phoneNext=()=>{ const d=(S.phone||'').replace(/\D/g,''); if(d.length<10){ toast('Enter a 10-digit phone number.'); return; } go('#/signup?step=code'); };
ACT.signedUp=()=>{ const c=($('#code')||{}).value||''; if(c.replace(/\D/g,'').length<6){ toast('Enter the 6-digit code. Any 6 digits work here.'); return; } S.signedUp=true; save(); replaceHash('#/verify'); };
ACT.oauth=v=>{ S.signedUp=true; save(); toast('Signed in with '+v+' (pretend)'); replaceHash('#/verify'); };
ACT.faceScan=()=>{ S._face=!S._face; render(); };
ACT.verifyGo=()=>{ if(!S._face) return; go('#/verify?s=id'); };
ACT.notNow=()=>openSheet(`<h2>Continue on Free (GA)?</h2><p class="sub" style="margin:4px 0 12px">You can verify any time. On Free you get:</p>${['25 likes a day','Age, distance and interested-in filters','Chat with anyone you match (free, either person can go first)','Safety tools, always free'].map(t=>`<div class="ck"><span class="vbadge">${svg('check','stroke-width="3"')}</span>${t}</div>`).join('')}<button class="btn mt12" data-a="sheetgo" data-v="#/verify">Get Verified for $1</button><button class="btn sec mt8" data-a="contFree">Continue on Free (GA)</button>`);
ACT.contFree=()=>closeSheet(()=>replaceHash('#/discover'));
ACT.howtoDone=v=>{ S.seenIntro=true; save(); const r=curRoute(); if(r.q.first) replaceHash(v); else ACT.back(v); };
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
 d.innerHTML=`<button role="menuitem" data-a="reportOpen" data-v="${id}"><b>Report</b><span>Private. We review every report.</span></button><button role="menuitem" data-a="blockOpen" data-v="${id}"><b>Block</b><span>You won't see ${esc(p.name)} again.</span></button><hr><button role="menuitem" data-a="goodbyeOpen" data-v="${id}"><b>Not feeling it</b><span>Kindly ends the chat</span></button>`;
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
ACT.theirDecline=id=>{ toast(P(id).name+' declined (pretend)'); ACT.back('#/call/'+id+'/out'); };
ACT.theirAccept=id=>replaceHash('#/call/'+id+'/live');
ACT.inDecline=id=>{ toast('Declined. '+P(id).name+' was not told why.'); ACT.back('#/chat/'+id); };
ACT.testIncoming=()=>go('#/call/diego/in');
/* report / block / goodbye */
let rep=null;
ACT.reportOpen=id=>{ rep={id,reason:null,text:'',block:true}; openSheet(''); renderReport(); };
function renderReport(){
 const sh=$('#layer .sheet'); if(!sh) return; const p=P(rep.id); const ok=rep.reason&&rep.text.trim().length>2;
 sh.innerHTML=`<div class="grab"></div><h2>Report ${esc(p.name)}</h2><p class="sub small" style="margin:0 0 10px">Private. We review every report.</p>
 ${REPORT_REASONS.map((r,i)=>`<button class="ropt${rep.reason===r?' on':''}" role="radio" aria-checked="${rep.reason===r}" data-a="repReason" data-v="${i}"><span class="rad${rep.reason===r?' on':''}"></span>${r}</button>`).join('')}
 <div class="label g" style="margin:10px 0 6px">TELL US WHAT HAPPENED (REQUIRED)</div><div class="field"><textarea rows="3" data-in="repText" aria-label="What happened" placeholder="What happened?">${esc(rep.text)}</textarea></div>
 <div class="row field" style="padding:10px 14px"><b class="sp">Also block ${esc(p.name)}</b>${tog(rep.block,'repBlock','',false,'Also block')}</div>
 <button class="btn" id="repsend" data-a="repSend" ${ok?'':'disabled'}>Send report</button><p class="center tiny sub mt8">${rep.block?`You won't see ${esc(p.name)} again. `:''}Serious reports block the account while we review.</p>`;
}
ACT.repReason=i=>{ rep.reason=REPORT_REASONS[+i]; renderReport(); };
ACT.repBlock=()=>{ rep.block=!rep.block; renderReport(); };
ACT.repSend=()=>{ if(!rep||!rep.reason||rep.text.trim().length<3) return; const id=rep.id,blk=rep.block; S.reports.push({id,reason:rep.reason,text:rep.text}); if(blk&&!S.blocked.includes(id)) S.blocked.push(id); save();
 closeSheet(()=>{ const r=curRoute(); if(blk&&(r.name==='chat'||r.name==='profile')) replaceHash('#/chats'); else render(); setTimeout(()=>toast('Report sent. Thank you. We review every report.'),80); }); };
ACT.blockOpen=id=>{ const p=P(id); openSheet(`<h2>Block ${esc(p.name)}?</h2><p class="sub" style="margin:4px 0 14px">You won't see each other again, and the chat goes away. You can unblock in Settings.</p><button class="btn danger" data-a="blockDo" data-v="${id}">Block ${esc(p.name)}</button><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>`); };
ACT.blockDo=id=>{ if(!S.blocked.includes(id)) S.blocked.push(id); save(); closeSheet(()=>{ const r=curRoute(); if(r.name==='chat'||r.name==='profile') replaceHash('#/chats'); else render(); setTimeout(()=>toast(P(id).name+' blocked. Unblock in Settings.'),80); }); };
ACT.unblock=id=>{ S.blocked=S.blocked.filter(x=>x!==id); save(); render(); toast(P(id).name+' unblocked'); };
ACT.goodbyeOpen=id=>{ const p=P(id); openSheet(`<h2>Say goodbye to ${esc(p.name)}?</h2><p class="sub" style="margin:4px 0 16px">A kind goodbye note is sent and the chat closes.</p><button class="btn sec" data-a="goodbyeSend" data-v="${id}">Send goodbye</button><button class="btn mt8" data-a="sheetclose">Keep chatting</button>`); };
ACT.goodbyeSend=id=>{
 closeSheet(()=>{
  if(!S.closed.includes(id)) S.closed.push(id); (S.closedAt=S.closedAt||{})[id]=Date.now(); (S.closedBy=S.closedBy||{})[id]='me'; S.lcGone=(S.lcGone||[]).filter(x=>x!==id);
  const note={f:'me',k:'sys',t:'Kind goodbye sent'}; (S.chats[id]=S.chats[id]||[]).push(note); save();
  replaceHash('#/chats');
  setTimeout(()=>toast('Goodbye sent to '+P(id).name+'.',{action:'Undo',ms:5000,bar:true,fn:()=>{ S.closed=S.closed.filter(x=>x!==id); const i=S.chats[id].lastIndexOf(note); if(i>=0) S.chats[id].splice(i,1); save(); if(curRoute().name==='chats') render(); toast('Chat restored'); }}),80);
 });
};
/* explore */
ACT.notify=k=>{ S.notify[k]=!S.notify[k]; save(); render(); if(S.notify[k]) toast('We\'ll tell you the day it opens.'); };
/* edit */
ACT.addPhoto=()=>{ if(S.me.photos.length>=9) return; S.me.photos.push('sample'+(S.me.photos.length+1)); save(); render(); toast('Sample photo added.'); };
ACT.photoFirst=()=>{ const i=S.me.photos.indexOf('marcus-b'); if(i>0){ S.me.photos.splice(i,1); S.me.photos.unshift('marcus-b'); save(); render(); toast('Moved to first.'); } };
ACT.setField=v=>{
 const i=v.indexOf('|'), k=v.slice(0,i), o=v.slice(i+1), f=FBY[k]; const cur=S.me.f[k];
 if(f.multi){ const a=Array.isArray(cur)?cur.slice():[]; const j=a.indexOf(o); if(j>=0) a.splice(j,1); else a.push(o); if(a.length) S.me.f[k]=a; else delete S.me.f[k]; }
 else { if(cur===o) delete S.me.f[k]; else S.me.f[k]=o; }
 FIELDS.filter(x=>x.showIf).forEach(x=>{ if(!x.showIf(S.me.f)) delete S.me.f[x.k]; });
 save(); vibe(6); render();
};
ACT.tag=t=>{ const a=S.me.interests, j=a.indexOf(t); if(j>=0) a.splice(j,1); else { if(a.length>=10){ toast('Your Top 10 is full. Remove one first.'); return; } a.push(t); } save(); render(); };
ACT.addPrompt=()=>{ const used=S.me.prompts.map(p=>p[0]); const next=PROMPTS.find(x=>!used.includes(x))||PROMPTS[0]; S.me.prompts.push([next,'']); save(); render(); };
ACT.wingman=()=>{ S.me.bio='ER nurse and single dad who runs on tacos, pancakes and bad puns. Looking for someone kind and funny, and up for a long walk after a good meal.'; save(); render(); toast('AI-written draft added. Edit it however you like.'); };
/* statements */
ACT.stShow=id=>{ const s=S.statements.find(x=>x.id===id); if(S.statements.filter(x=>x.state==='shown').length>=5){ toast('Up to 5 show on your profile. Hide one first.'); return; } s.state='shown'; save(); render(); };
ACT.stHide=id=>{ S.statements.find(x=>x.id===id).state='hidden'; save(); render(); };
ACT.stRemove=id=>{ const i=S.statements.findIndex(x=>x.id===id); const s=S.statements[i]; S.statements.splice(i,1); save(); render(); toast('Statement removed.',{action:'Undo',ms:4000,fn:()=>{ S.statements.splice(i,0,s); save(); render(); }}); };
ACT.stReport=id=>{ S.statements.find(x=>x.id===id).state='hidden'; save(); render(); toast('Reported and hidden while we review.'); };
ACT.stSend=()=>{ const t=(S._stmt||'').trim(); if(!t) return; S.statements.push({id:'s'+Date.now(),name:'Alex F.',v:true,when:'Joined with your link · just now',text:t,state:'pending'}); S._stmt=''; save(); replaceHash('#/statements'); setTimeout(()=>toast('Sent. It waits for approval.'),80); };
/* filters */
ACT.filtReset=()=>{ S.filt=clone(FILTER_DEFAULT); save(); render(); toast('Filters reset.'); };
ACT.cycleMode=k=>{ const o=S.filt[k]; o.mode=o.mode==='deal'?'pref':'deal'; save(); render(); };
ACT.interestedIn=v=>{ S.filt.interestedIn.vals=[v]; save(); render(); };
ACT.filterLocked=()=>lockSheet('Every filter is free with Verified','Height, Kids, Looking for, Marriage, Smoking and more. Choose Preference or Dealbreaker for each. One time $1.');
ACT.moreFilters=()=>{ S._moreF=!S._moreF; render(); };
ACT.setMode=v=>{ const [k,m]=v.split('|'); const c=S.filt.f[k]||(S.filt.f[k]={mode:'any',vals:[]}); c.mode=m; if(m==='any') c.vals=[]; save(); render(); };
ACT.filtOpt=v=>{ const i=v.indexOf('|'),k=v.slice(0,i),o=v.slice(i+1); const c=S.filt.f[k]||(S.filt.f[k]={mode:'any',vals:[]}); const j=c.vals.indexOf(o); if(j>=0) c.vals.splice(j,1); else c.vals.push(o); if(c.vals.length&&c.mode==='any') c.mode='pref'; if(!c.vals.length) c.mode='any'; save(); render(); };
/* shop */
ACT.bandPick=k=>{
 const t=tierObj(k); if(k===S.tier){ toast('This is your band.'); return; }
 if(k==='verified'&&!S.welcomed){ go('#/verify'); return; }
 if(k!=='free'&&k!=='verified'&&!isVer()&&!S.welcomed){ lockSheet('Verify first','Paid bands need a real ID check first. One time $1, and you get a Welcome Pack.'); return; }
 openSheet(`<h2>Switch to ${t.name} (${t.code})?</h2>${bandFig(t.k,S.me.no||1)}<p class="sub" style="margin:12px 0 4px"><b>${t.price}</b> ${t.per}</p><p class="sub small" style="margin:0 0 14px">${t.line.join(' · ')}</p><div class="banner">Test mode: nothing is charged.</div><button class="btn" data-a="bandSwitch" data-v="${k}">Switch (test mode)</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`);
};
ACT.bandSwitch=k=>{ S.tier=k; if(k==='free') S.accent='violet'; save(); closeSheet(()=>{ render(); setTimeout(()=>toast('You are now '+tierObj(k).code+' ('+tierObj(k).name+').'),80); }); };
ACT.packOpen=k=>{
 if(!isVer()){ lockSheet('Packs are for Verified members','Only Verified and paid members can buy packs. Get Verified for $1 to start.'); return; }
 const p=PACKS.find(x=>x.k===k);
 openSheet(`<h2>${p.name}</h2><p class="sub small" style="margin:0 0 6px">${p.blurb}</p>${PACK_INFO[k]?`<div class="small sub" style="margin:0 0 8px"><b>Who:</b> ${INFO[PACK_INFO[k]].who} <b>You get:</b> ${INFO[PACK_INFO[k]].get()}</div>`:''}<div class="banner">Test mode: nothing is charged.</div>${p.opts.map((o,i)=>`<button class="ropt" data-a="packBuy" data-v="${k}|${i}"><b style="flex:1">${o[0]} for ${o[1]}</b><span class="chip">Buy (test)</span></button>`).join('')}<button class="btn quiet" data-a="sheetclose">Close</button>`);
};
ACT.packBuy=v=>{ const [k,i]=v.split('|'); const p=PACKS.find(x=>x.k===k), o=p.opts[+i]; S.bal[k]+=o[0]; save(); vibe(15); closeSheet(()=>{ render(); setTimeout(()=>toast(`Added ${o[0]} ${o[0]===1?p.unit:(p.name==='Opening messages'?p.name.toLowerCase():p.name)} (pretend purchase)`),80); }); };
ACT.removeAds=()=>{ if(!isVer()){ lockSheet('Verified members only','Get Verified for $1 first, then you can remove ads for good.'); return; } openSheet(`<h2>Remove ads forever?</h2><p class="sub" style="margin:4px 0 12px">$9.99 one time. Paid bands already have no ads.</p><div class="banner">Test mode: nothing is charged.</div><button class="btn" data-a="adsDo">Remove ads (test)</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`); };
ACT.adsDo=()=>{ S.adFree=true; save(); closeSheet(()=>{ render(); setTimeout(()=>toast('Ads removed (pretend).'),80); }); };
ACT.aiOpen=()=>{
 if(S.ai){ go('#/ai'); return; }
 if(!isVer()){ lockSheet('AI Companion is for Verified members','Free has no AI. Verify for $1, then you can add AI Companion for $7.99 a month.'); return; }
 openSheet(`<h2>AI Companion</h2><p class="sub" style="margin:4px 0 10px">An AI you can talk to. 18+, clearly labeled AI, never explicit. It never shows on your profile.</p><div class="banner">Test mode: nothing is charged. Replies are canned, not real AI.</div><button class="btn" data-a="aiStart">Start AI Companion (test)</button><button class="btn quiet mt8" data-a="sheetclose">Not now</button>`);
};
ACT.aiStart=()=>{ S.ai=true; save(); closeSheet(()=>go('#/ai')); };
ACT.aiOff=()=>{ S.ai=false; save(); replaceHash('#/shop?t=packs'); setTimeout(()=>toast('AI Companion turned off.'),80); };
const AI_REPLIES=['That sounds like a lot. Want to talk it through, or practice what you would say?','Nice. What do you want them to know about you in the first message?','I am an AI, so I can only guess, but that sounds kind. Try telling them that.','Want me to help you write something short and specific?'];
ACT.pickAccent=k=>{ if(!isVer()){ lockSheet('The icon pack is free with Verified','Pick from 8 colors. It is never sold, just included with Verified and every paid band.'); return; } S.accent=k; save(); applyAccent(); vibe(10); render(); };
/* settings / test */
ACT.setTier=k=>{ S.tier=k; syncFounding(); if(WEEKLY_SO[k]) S.weeklyStandout=WEEKLY_SO[k]; if(k==='free') S.accent='violet'; if(k!=='free'&&!S.welcomed&&k==='verified'){} save(); render(); toast('Testing as '+tierObj(k).name+' ('+tierObj(k).code+')'); };
ACT.testLikes=()=>{ S.likesToday=24; save(); toast('Likes set to 24 of 25. One more like hits the Free limit.'); };
ACT.resetAll=()=>openSheet(`<h2>Reset all test data?</h2><p class="sub" style="margin:4px 0 14px">This clears everything saved on this phone for the test build, including your profile edits, and starts over from the logo screens.</p><button class="btn danger" data-a="resetAllDo">Reset everything</button><button class="btn quiet mt8" data-a="sheetclose">Cancel</button>`);
ACT.resetAllDo=()=>{ try{localStorage.removeItem(KEY);}catch(e){} location.href=location.pathname; };
ACT.logout=()=>{ S.signedUp=false; save(); replaceHash('#/signup'); };
ACT.shareDate=()=>{ S.shownDateShared=!S.shownDateShared; save(); render(); if(S.shownDateShared) toast('Shared with Dana R. (pretend). Nothing was sent.'); };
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
ACT.addVoice=()=>{ S.me.voice={prompt:'The way to my heart',sec:12}; save(); render(); toast('Sample voice prompt added.'); };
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
 const el=$('#vt-'+who); let left=v.sec;
 const tick=()=>{ if(el) el.textContent=' · '+left+'s'; if(left<=0){ if(el) el.textContent=''; clearInterval(_voiceTimer); _voiceTimer=null; } left--; };
 tick(); _voiceTimer=setInterval(tick,1000);
 toast('Playing a stand-in voice clip');
};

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
function sendAi(){
 const inp=$('#msgin'); const t=(inp.value||'').trim(); if(!t) return; S.aiMsgs.push({f:'me',t}); inp.value=''; save();
 const m=$('#msgs'); m.insertAdjacentHTML('beforeend',`<div class="bub me">${esc(t)}</div><div class="typing" id="aityp"><i></i><i></i><i></i></div>`); m.scrollTop=m.scrollHeight;
 setTimeout(()=>{ const r=AI_REPLIES[S.aiMsgs.length%AI_REPLIES.length]; S.aiMsgs.push({f:'ai',t:r}); save(); const ty=$('#aityp'); if(ty) ty.remove(); const mm=$('#msgs'); if(mm&&curRoute().name==='ai'){ mm.insertAdjacentHTML('beforeend',`<div class="ai-b">${esc(r)}</div>`); mm.scrollTop=mm.scrollHeight; } },1000);
}
document.addEventListener('input',e=>{
 const el=e.target.closest('[data-in]'); if(!el) return; const k=el.dataset.in, v=el.value;
 if(k==='phone'){ S.phone=v; save(); }
 else if(k==='age'){ const mn=$('#ageMin'),mx=$('#ageMax'); let a=+mn.value,b=+mx.value; if(a>b){ if(el===mn){ a=b; mn.value=a; } else { b=a; mx.value=b; } } S.filt.age.min=a;S.filt.age.max=b; $('#ageTxt').textContent=`${a} to ${b>=60?'60+':b}`; syncRanges(); save(); updateCount(); }
 else if(k==='dist'){ S.filt.dist.max=+v; $('#distTxt').textContent=+v>=100?'Anywhere':v+' mi'; syncRanges(); save(); updateCount(); }
 else if(k==='ftext'){ if(v.trim()) S.me.f[el.dataset.v]=v; else delete S.me.f[el.dataset.v]; save(); const [d,t]=secProgress(curRoute().args[0]); const pr=$('#prog'); if(pr) pr.textContent=d+' of '+t+' done'; }
 else if(k==='tq'){ S._tq=v; render(); const n=$('#tq'); if(n){ n.focus(); n.setSelectionRange(v.length,v.length); } }
 else if(k==='bio'){ S.me.bio=v; save(); }
 else if(k==='plan'){ S.me.plan=v; save(); const c=$('#plancnt'); if(c) c.textContent=v.length; }
 else if(k==='date'){ S.me.date=v; save(); }
 else if(k==='dateIdea'){ meFavs(); const i=+el.dataset.v; S.me.dateIdeas=S.me.dateIdeas||[]; S.me.dateIdeas[i]=v; S.me.date=S.me.dateIdeas.filter(x=>x&&x.trim())[0]||''; save(); }
 else if(k==='pollq'){ if(S.me.poll){ S.me.poll.q=v; save(); } }
 else if(k==='pollopt'){ if(S.me.poll){ S.me.poll.opts[+el.dataset.v]=v; save(); } }
 else if(k==='favq'){ S._favq=v; S._favk=el.dataset.v; const hits=$('#favhits'); if(hits) hits.innerHTML=favResultsHTML(el.dataset.v,v); if((v||'').trim()) liftFavSearch(); }
 else if(k==='prompt'){ S.me.prompts[+el.dataset.v][1]=v; save(); }
 else if(k==='flag'){ const [t,i]=el.dataset.v.split('|'); S.me[t]=S.me[t]||[]; const arr=S.me[t]; arr[+i]=v; S.me[t]=arr.map(x=>x||'').filter((x,j,a)=>x.trim()||j<a.length); while(S.me[t].length&&!S.me[t][S.me[t].length-1].trim()) S.me[t].pop(); save(); }
 else if(k==='stmt'){ S._stmt=v; const b=$('#stsend'); if(b) b.disabled=!v.trim(); const c=$('#stcnt'); if(c) c.textContent=v.length; }
 else if(k==='sonote'){ S._soNote=v; const b=$('#sosend'); if(b) b.disabled=!v.trim(); const c=$('#socnt'); if(c) c.textContent=v.length; }
 else if(k==='repText'){ rep.text=v; const b=$('#repsend'); if(b) b.disabled=!(rep.reason&&v.trim().length>2); }
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&sheetOpen) closeSheet(); });

/* ---------- start ---------- */
load();
{ const today=new Date().toDateString(); if(S.likesDay!==today){ S.likesDay=today; S.likesToday=0; } }
applyAccent();
stack=[location.hash||''];
render();
window.__bangle={get state(){return S;},INFO,WEEKLY_SO,save,render,go,dbg(){return PEOPLE.map(p=>{const e=evalP(p);return [p.id,e.score,e.pref,e.deal,e.hidden?'H':'']})}};
})();
