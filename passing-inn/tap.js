// Drive the same canvas mouse handlers Unity uses on desktop.
(()=>{
 const surface=document.querySelector('#unity-canvas');
 let finger=null;
 function send(type,x,y,buttons){
  surface.dispatchEvent(new MouseEvent(type,{bubbles:true,cancelable:true,view:window,clientX:x,clientY:y,button:0,buttons}));
 }
 function stop(){
  if(!finger)return;
  send('mouseup',finger.x,finger.y,0);
  finger=null;
 }
 // Prevent duplicate native mouse emulation and the WebGL touch handler.
 for(const type of ['touchstart','touchmove','touchend','touchcancel']){
  window.addEventListener(type,e=>{
   if(e.target!==surface)return;
   if(e.cancelable)e.preventDefault();
   e.stopImmediatePropagation();
  },{capture:true,passive:false});
 }
 surface.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'||finger)return;
  e.preventDefault();
  surface.focus({preventScroll:true});
  surface.setPointerCapture(e.pointerId);
  finger={id:e.pointerId,x:e.clientX,y:e.clientY};
  send('mousemove',finger.x,finger.y,0);
  send('mousedown',finger.x,finger.y,1);
 });
 surface.addEventListener('pointermove',e=>{
  if(finger?.id!==e.pointerId)return;
  finger.x=e.clientX;finger.y=e.clientY;
  send('mousemove',finger.x,finger.y,1);
 });
 for(const type of ['pointerup','lostpointercapture','pointercancel']){
  surface.addEventListener(type,e=>{if(finger?.id===e.pointerId)stop()});
 }
 addEventListener('blur',stop);
 document.addEventListener('visibilitychange',stop);
})();
