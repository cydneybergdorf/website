// Original update/render ordering; browser lifecycle and input adapter.
let currentScene=0,gearsCollected=0,hudGearsDisplayed=0,cameraX=0,animTime=0,gameState=GameState.Playing,isPaused=false,victoryMessageShown=false;
const player=newPlayer(), keys=Object.create(null); let ready=false,active=true,accumulator=0,last=0,noticeUntil=0,queuedJumps=0;
const $=id=>document.getElementById(id); const contacts=new Map();
let runner=null;
function clearInput(){queuedJumps=0;for(const key of Object.keys(keys))keys[key]=false;for(const point of contacts.values())clearTimeout(point.timer);contacts.clear();runner=null;}
function ResetGame(){currentScene=0;gearsCollected=0;hudGearsDisplayed=0;cameraX=0;animTime=0;gameState=GameState.Playing;isPaused=false;victoryMessageShown=false;clearInput();ResetPlayer(player);ResetEntities();fishFacingLeft=true;fairyAnimTimer=0;fairyCurrentFrame=0;fishAnimTimer=0;frogAnimTimer=0;frogCurrentFrame=0;gearAnimTimer=0;gearCurrentFrame=0;shipAnimTimer=0;shipCrashFrame=0;portalAnimTimer=0;portalCurrentFrame=0;for(const j of jellyfishes)j.currentY=j.baseY;$('result').hidden=true;$('resume-game').hidden=true;noticeUntil=0;$('hint').hidden=true;}
function showHint(s){$('hint').textContent=s;$('hint').hidden=false;noticeUntil=performance.now()+1800;}
function setPaused(value){if(gameState!==GameState.Playing)return;isPaused=value;clearInput();$('resume-game').hidden=!value;}
function viewport(){let w=innerWidth,h=innerHeight;try{if(parent!==window){w=parent.innerWidth;h=parent.innerHeight;}}catch{}return {w,h};}
function isMobile(){return matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints>0&&Math.min(viewport().w,viewport().h)<700);}
function layout(){const mobile=isMobile();document.body.classList.toggle('mobile',mobile);if(parent!==window)parent.postMessage({type:'school-game-height',height:Math.ceil($('stage').getBoundingClientRect().height+document.querySelector('.toolbar').getBoundingClientRect().height)},location.origin);}
function finish(title,text){$('result-title').textContent=title;$('result-text').textContent=text;$('result').hidden=false;clearInput();}
function UpdateGame(dt){if(gameState===GameState.Won){if(!victoryMessageShown){UpdateShipVictoryFlight(dt);if(HasShipExitedScreen(cameraX)){victoryMessageShown=true;hudGearsDisplayed=5;finish('Success!','You repaired the spaceship and escaped!');}}return;}if(gameState!==GameState.Playing||isPaused)return;animTime+=dt;stepPlayer(dt);if(CheckPortalTransition(player)){cameraX=clamp(player.position.x+PLAYER_WIDTH/2-WINDOW_WIDTH/2,0,GetSceneWidth(currentScene)-WINDOW_WIDTH);return;}UpdateWorld(currentScene,player,dt);UpdateEntities(currentScene,player,cameraX,animTime,dt);if(gameState===GameState.Lost){finish('GAME OVER','Oh no! Turtle Goat passed out…');return;}cameraX=clamp(player.position.x+PLAYER_WIDTH/2-WINDOW_WIDTH/2,0,GetSceneWidth(currentScene)-WINDOW_WIDTH);}
function RenderGame(){renderer.fillStyle='rgb(25,35,70)';renderer.fillRect(0,0,WINDOW_WIDTH,WINDOW_HEIGHT);RenderWorldBackground(renderer,currentScene,cameraX,animTime);RenderEntities(renderer,currentScene,player,cameraX,animTime);RenderPlayer(renderer,player,cameraX,gameState);RenderWorldForeground(renderer,currentScene,cameraX);RenderForegroundEntities(renderer,currentScene,cameraX);RenderHUD(renderer,hudGearsDisplayed,player.health,isPaused);}
function frame(now){requestAnimationFrame(frame);if(!ready)return;const dt=Math.min(.10,(now-(last||now))/1000);last=now;if(noticeUntil&&now>noticeUntil){$('hint').hidden=true;noticeUntil=0;}if(!active||document.hidden)return;accumulator+=dt;while(accumulator>=1/60){UpdateGame(1/60);accumulator-=1/60;}RenderGame();}
window.addEventListener('keydown',e=>{if(!ready||!active)return;if(['KeyA','KeyD','KeyW','Space','KeyP','Escape'].includes(e.code)){e.preventDefault();if(e.code==='Escape'||e.code==='KeyP'){if(!e.repeat)setPaused(!isPaused);return;}if(isPaused)setPaused(false);keys[e.code]=true;}});
window.addEventListener('keyup',e=>{keys[e.code]=false;});window.addEventListener('blur',()=>{if(ready&&active)setPaused(true);});document.addEventListener('visibilitychange',()=>{if(document.hidden&&ready)setPaused(true);});window.addEventListener('resize',layout);
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent)return;if(e.data?.type==='sprite-dungeon-visibility'){active=!!e.data.visible;if(!active)setPaused(true);else layout();}});
// Short taps jump. The most recent held finger steers until it lifts.
const surface=$('game');
// Suppress the browser's long-press menu on the play surface only.
// Pointer events still handle running and simultaneous jumps.
for(const type of ['touchstart','selectstart','contextmenu','dragstart']){
 surface.addEventListener(type,event=>{if(event.cancelable)event.preventDefault();},{passive:false});
}
const holdMs=150;
function queueJump(){queuedJumps=Math.min(2,queuedJumps+1);}
function startRun(point){
 if(contacts.get(point.id)!==point)return;
 clearTimeout(point.timer);
 point.held=true;
 runner=point;
}
surface.addEventListener('pointerdown',e=>{
 if(!ready||!active||gameState!==GameState.Playing)return;
 if(isPaused){setPaused(false);return;}
 if(e.pointerType==='mouse')return;
 e.preventDefault();
 surface.setPointerCapture(e.pointerId);
 // A new primary touch also recovers from a missed pointerup on mobile.
 if(e.isPrimary && contacts.size){
  for(const old of contacts.values())clearTimeout(old.timer);
  contacts.clear();
  runner=null;
 }
 // If the second thumb arrives early, start the first hold now.
 if(!runner && contacts.size)startRun(contacts.values().next().value);
 const bounds=surface.getBoundingClientRect();
 const point={id:e.pointerId,dir:e.clientX<bounds.left+bounds.width/2?-1:1,start:e.timeStamp};
 contacts.set(point.id,point);
 point.timer=setTimeout(()=>startRun(point),holdMs);
});
surface.addEventListener('pointermove',e=>{
 const point=contacts.get(e.pointerId);
 if(!point)return;
 const box=surface.getBoundingClientRect();
 const offset=e.clientX-box.left-box.width/2;
 if(Math.abs(offset)>10)point.dir=Math.sign(offset);
});
function endContact(e){
 const point=contacts.get(e.pointerId);
 if(!point)return;
 clearTimeout(point.timer);
 contacts.delete(point.id);
 if(runner===point){
  runner=null;
  // Keep moving if the other thumb was already down during a direction change.
  const remaining=Array.from(contacts.values()).pop();
  if(remaining)startRun(remaining);
 }else if(!point.held && e.type==='pointerup' && e.timeStamp-point.start<holdMs){
  queueJump();
 }
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,endContact);
function stepPlayer(dt){
 if(!runner&&!queuedJumps){UpdatePlayer(player,currentScene,keys,dt);return;}
 const input=Object.create(keys);
 if(runner){
  input.KeyA=runner.dir<0;
  input.KeyD=runner.dir>0;
 }
 // Consume each tap on its own simulation step. The game's original jump limit still applies.
 if(queuedJumps){
  queuedJumps--;
  player.jumpPressedLastFrame=false;
  input.Space=true;
 }
 UpdatePlayer(player,currentScene,input,dt);
}
$('resume-game').onclick=()=>setPaused(false);$('again').onclick=()=>{active=true;ResetGame();};
if(parent!==window)$('fullscreen').hidden=true;
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('stage').requestFullscreen();}catch{showHint('Fullscreen is unavailable in this browser.');}};
(async()=>{try{await preload();if(!InitializeWorld(renderer)||!InitializePlayer(renderer)||!InitializeEntities(renderer)||!InitializeHUD(renderer))throw Error('Initialization failed');ResetGame();ready=true;$('loading').hidden=true;layout();requestAnimationFrame(frame);}catch(err){console.error(err);$('loading').textContent='Unable to load the game. '+err.message;}})();
