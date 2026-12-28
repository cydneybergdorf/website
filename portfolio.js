const links=[...document.querySelectorAll('nav a')],resume=document.querySelector('#resume');
const triggers=[...document.querySelectorAll('nav a[href="#resume"],a.zoom,a[data-book]')];
let panel,opener;
const anchors=new Map();
for(const a of triggers){
 const id=a.closest('nav')?'resume':a.dataset.book||'view-'+a.getAttribute('href').split('/').pop().split('.')[0];
 a.dataset.reader=id;
 a.setAttribute('aria-expanded','false');
 if(!anchors.has(id)||!a.querySelector('img'))anchors.set(id,a);
}
function highlight(){
 const items=links.filter(a=>a.hash!=='#resume');
 let active=items.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=128).pop()||items[0];
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=items.at(-1);
 if(!resume.hidden&&resume.getBoundingClientRect().bottom>128)active=anchors.get('resume');
 for(const a of links)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
}
addEventListener('scroll',highlight,{passive:true});
addEventListener('resize',highlight);
function dismiss(back=false){
 if(!panel)return;
 const a=opener,old=panel;
 panel=opener=null;
 a.setAttribute('aria-expanded','false');
 const below=old.getBoundingClientRect().bottom<=0?old.nextElementSibling:null;
 const prev=below?.getBoundingClientRect().top;
 if(old===resume)old.hidden=true;else old.remove();
 if(location.hash==='#'+old.id)history.replaceState(null,'',location.pathname+location.search);
 if(back){
  const target=a.closest('nav')?document.querySelector('#games'):a;
  target.scrollIntoView({block:target===a?'center':'start'});
  a.focus({preventScroll:true});
 }else if(below)scrollBy(0,below.getBoundingClientRect().top-prev);
 highlight();
}
function show(a){
 dismiss();
 opener=a;
 a.setAttribute('aria-expanded','true');
 const id=a.dataset.reader;
 if(id==='resume'){
  panel=resume;resume.hidden=false;
 }else{
  const book=a.dataset.book;
  const label=book?anchors.get(id).textContent:a.querySelector('img')?.alt||a.textContent;
  panel=document.createElement('div');
  panel.className=book?'reader book':'reader';
  panel.id=id;panel.tabIndex=-1;panel.setAttribute('role','region');panel.setAttribute('aria-label',label);
  panel.innerHTML='<div class="bar"><strong></strong><button data-close type="button">Close</button></div>';
  panel.querySelector('strong').textContent=label;
  if(book){
   const link=document.createElement('a');
   link.href=a.href;link.download='';link.textContent='Download PDF';
   panel.querySelector('button').before(link);
  }
  for(let i=1;i<=Number(a.dataset.pages||1);i++){
   const img=new Image(),sheet=document.createElement('div');
   sheet.className='sheet';
   img.alt=book?label+' · '+i+' / '+a.dataset.pages:label;
   if(book){
    img.width=book==='design'?1125:1500;img.height=book==='design'?1500:844;
    if(i>2)img.loading='lazy';
   }
   img.src=book?'images/full-sail/'+book+'-'+String(i).padStart(2,'0')+'.jpg':a.href;
   img.onclick=()=>img.classList.toggle('enlarged');
   sheet.append(img);panel.append(sheet);
  }
  a.closest('article').after(panel);
 }
 const current=panel;
 function center(){
  if(panel!==current)return;
  const first=panel.querySelector('.sheet');
  const top=matchMedia('(max-width:1080px)').matches?document.querySelector('nav').offsetHeight:0;
  const height=first?first.offsetHeight+panel.querySelector('.bar').offsetHeight:innerHeight;
  scrollBy(0,panel.getBoundingClientRect().top-top-Math.max(0,(innerHeight-top-height)/2));
  highlight();
 }
 panel.focus({preventScroll:true});
 const image=panel.querySelector('img');
 if(image&&!image.complete)image.addEventListener('load',center,{once:true});else center();
}
document.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest('a');
 if(a?.dataset.reader){
  e.preventDefault();
  if(panel?.id===a.dataset.reader){dismiss(true);return}
  show(a);history.replaceState(null,'','#'+a.dataset.reader);return;
 }
 if(!panel)return;
 if(e.target.closest('[data-close]'))dismiss(true);
 else if(!panel.contains(e.target)||e.target.classList.contains('sheet'))dismiss();
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&panel)dismiss(true)});
addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement instanceof HTMLIFrameElement)dismiss()},0));
const legacy={'#school-projects':'games','#games-module':'games','#programming-module':'games','#art-module':'art','#narrative-module':'writing','#projects':'games','#about':'top'};
// Navigation and direct links reveal the requested project without resetting a game.
function setOpen(control,open){
 const items=document.getElementById(control.getAttribute('aria-controls'));
 control.setAttribute('aria-expanded',String(open));
 if(!open){
  items.querySelectorAll('video').forEach(video=>video.pause());
  if(panel && items.contains(panel))dismiss();
  const movie=items.querySelector('#ai-coach iframe');
  if(movie && movie.hasAttribute('src')){
   movie.dataset.video=movie.getAttribute('src');
   movie.removeAttribute('src');
  }
 }else{
  const movie=items.querySelector('iframe[data-video]');
  if(movie&&!movie.hasAttribute('src'))movie.src=movie.dataset.video;
 }
 items.hidden=!open;
 highlight();
}
function reveal(target){
 const control=target.closest('.collection')?.querySelector('.fold');
 if(control?.getAttribute('aria-expanded')!=='false')return false;
 setOpen(control,true);
 return true;
}
for(const control of document.querySelectorAll('.fold')){
 control.addEventListener('click',()=>setOpen(control,control.getAttribute('aria-expanded')!=='true'));
}
for(const link of links){
 link.addEventListener('click',e=>{
  if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;
  const section=document.getElementById(link.hash.slice(1));
  if(section&&reveal(section))section.scrollIntoView({block:'start'});
 });
}
function route(){
 const destination=anchors.get(location.hash.slice(1))||document.getElementById(location.hash.slice(1));
 if(destination&&reveal(destination))destination.scrollIntoView({block:'start'});
 const a=anchors.get(location.hash.slice(1));
 if(a)show(a);
 else{dismiss();if(legacy[location.hash])location.replace('#'+legacy[location.hash]);}
 highlight();
}
addEventListener('hashchange',route);
route();
const frames = [...document.querySelectorAll('[data-url]')];
addEventListener('message',e=>{
 if(e.origin!==location.origin || e.data?.type!=='school-game-height') return;
 const f=frames.find(f=>f.contentWindow===e.source);
 if(f && !f.closest('.wide') && f.dataset.url.startsWith('games/') && Number.isFinite(e.data.height)) f.style.height=Math.min(1600,Math.max(120,e.data.height))+'px';
});
const near = new IntersectionObserver(entries=>{
 for(const entry of entries){
  const frame=entry.target;
  if(!entry.isIntersecting) continue;
  frame.src=frame.dataset.url;
  near.unobserve(frame);
 }
},{rootMargin:'0px'});
frames.forEach(f=>near.observe(f));
const sdl=document.querySelector('#sdl-intro iframe');
new IntersectionObserver(([e])=>sdl.contentWindow.postMessage({type:'sdl-intro-visibility',visible:e.isIntersecting},location.origin)).observe(sdl);
const dungeon=document.querySelector('#sprite-dungeon iframe');
dungeon.addEventListener('load',()=>{
 new IntersectionObserver(([e])=>dungeon.contentWindow.postMessage({type:'sprite-dungeon-visibility',visible:e.isIntersecting},location.origin)).observe(dungeon);
},{once:true});

// Keep each game in its original iframe so resizing never restarts a run.
let expanded=null;
function screenButton(label,paths){
 const button=document.createElement('button');
 button.type='button';
 button.className='screen-control';
 button.title=label;
 button.setAttribute('aria-label',label);
 button.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths+'"/></svg>';
 button.addEventListener('mousedown',e=>e.preventDefault());
 return button;
}
function syncGame(item,on){
 item.frame.contentDocument?.documentElement.classList.toggle('expanded',on);
}
function collapse(){
 const item=expanded;
 if(!item)return;
 expanded=null;
 if(item.locked)screen.orientation?.unlock?.();
 if(document.fullscreenElement===item.screen)document.exitFullscreen().catch(()=>{});
 item.screen.classList.remove('wide');
 item.media.style.height='';
 document.documentElement.classList.remove('playing-wide');
 item.open.setAttribute('aria-expanded','false');
 syncGame(item,false);
 item.open.focus({preventScroll:true});
 item.media.scrollIntoView({block:'center'});
}
async function expandGame(item){
 if(expanded)return;
 expanded=item;
 item.media.style.height=item.media.offsetHeight+'px';
 item.screen.classList.add('wide');
 document.documentElement.classList.add('playing-wide');
 item.open.setAttribute('aria-expanded','true');
 syncGame(item,true);
 if(document.activeElement!==item.frame)item.close.focus({preventScroll:true});
 try{
  await item.screen.requestFullscreen({navigationUI:'hide'});
  if(expanded!==item||!matchMedia('(any-pointer:coarse)').matches)return;
  if(screen.orientation?.lock){
   await screen.orientation.lock('landscape');
   if(expanded===item)item.locked=true;
   else screen.orientation.unlock();
  }
 }catch{
  // The fixed viewport and portrait rotation also work without native fullscreen.
 }
}
function escapeGame(e){
 if(expanded&&e.key==='Escape'){
  e.preventDefault();e.stopImmediatePropagation();collapse();
 }
}
addEventListener('keydown',escapeGame,true);
document.addEventListener('fullscreenchange',()=>{
 if(expanded?.native&&!document.fullscreenElement)collapse();
 else if(expanded&&document.fullscreenElement===expanded.screen)expanded.native=true;
});
for(const frame of frames){
 const media=frame.closest('.media'),article=frame.closest('article');
 const screen=frame.closest('.game-screen');
 const open=screenButton('Fullscreen — '+frame.title,'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5');
 const close=screenButton('Exit fullscreen','M6 6l12 12M18 6L6 18');
 close.append('Exit');
 const item={frame,screen,media,open,close};
 open.setAttribute('aria-expanded','false');
 article.querySelector('h3').append(open);
 frame.parentElement.append(close);
 open.onclick=()=>{item.native=item.locked=false;expandGame(item)};
 close.onclick=collapse;
 frame.addEventListener('load',()=>{
  syncGame(item,expanded===item);
  frame.contentDocument?.defaultView?.addEventListener('keydown',escapeGame,true);
 });
}
