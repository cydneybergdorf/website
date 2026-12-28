// Use the exported game's existing inputs. Leave taps for its menus and actions.
(()=>{
 const fps=location.pathname.includes('/passing-fps/');
 if(fps && matchMedia("(pointer:coarse)").matches){
  const canvas=document.querySelector("canvas");
  // Pointer lock loses touch coordinates on mobile. Keep touch gestures relative to this canvas.
  canvas.requestPointerLock=()=>Promise.resolve();
 }
 const mapping=fps?[['a',65],['d',68],['w',87],['s',83]]:
   [['ArrowLeft',37],['ArrowRight',39],['ArrowUp',38],['ArrowDown',40]];
 const held=new Set();
 let move=null,look=null;
 // Only a short, stationary touch becomes a click. Keep movement and aiming independent.
 const taps=new Map();
 let releaseShot=null;
 function shoot(canvas,x,y){
  if(releaseShot)return;
  const emit=(type,buttons)=>canvas.dispatchEvent(new MouseEvent(type,{
   view:window,bubbles:true,cancelable:true,button:0,buttons,clientX:x,clientY:y
  }));
  emit('mousedown',1);
  const up=()=>{
   if(releaseShot!==up)return;
   releaseShot=null;emit('mouseup',0);
  };
  releaseShot=up;
  setTimeout(up,95);
 }
 function key(i,on){
  if(held.has(i)===on)return;
  const [key,number]=mapping[i];
  if(on)held.add(i);else held.delete(i);
  const event=new KeyboardEvent(on?'keydown':'keyup',{key,code:fps?'Key'+key.toUpperCase():key,
    keyCode:number,which:number,bubbles:true,cancelable:true});
  (document.querySelector('canvas')||document.body).dispatchEvent(event);
 }
 function reset(){taps.clear();releaseShot?.();for(const i of held)key(i,false);move=null;look=null}
 window.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||(fps&&!(e.target instanceof HTMLCanvasElement)))return;
  if(fps)taps.set(e.pointerId,{x:e.clientX,y:e.clientY,t:performance.now(),target:e.target});
  const p={id:e.pointerId,x:e.clientX,y:e.clientY};
  if(fps&&p.x>innerWidth/2)look??=p;else if(!fps||!move)move=p;
 },true);
 window.addEventListener('pointermove',e=>{
  const tap=taps.get(e.pointerId);
  if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>9)taps.delete(e.pointerId);
  if(move?.id===e.pointerId){
   const dx=e.clientX-move.x,dy=e.clientY-move.y;
   [dx< -9,dx>9,dy< -9,dy>9].forEach((on,i)=>key(i,on));
  }
  if(look?.id===e.pointerId){
   const mouse=new MouseEvent('mousemove',{movementX:e.clientX-look.x,movementY:e.clientY-look.y,
    clientX:e.clientX,clientY:e.clientY,buttons:1,bubbles:true});
   look.x=e.clientX;look.y=e.clientY;
   e.target.dispatchEvent(mouse);
  }
 },true);
 function release(e){
  const tap=taps.get(e.pointerId);
  taps.delete(e.pointerId);
  if(tap&&e.type==='pointerup'&&performance.now()-tap.t<290&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<=9)
    shoot(tap.target,e.clientX,e.clientY);
  if(e.pointerId===move?.id){for(const i of held)key(i,false);move=null}
  if(e.pointerId===look?.id)look=null
 }
 for(const type of ['pointercancel','pointerup'])window.addEventListener(type,release,true);
 addEventListener('blur',reset);
 document.addEventListener('visibilitychange',reset);
})();
