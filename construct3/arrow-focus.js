(()=>{
 const channel=new BroadcastChannel('portfolio-fremandi-layout');
 let playing=false;
 channel.onmessage=e=>{
  playing=['Layout 1','Layout 2','Layout 3'].includes(e.data);
 };
 window.addEventListener('keydown',e=>{
  if(!playing||!document.hasFocus()||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.target.closest?.('input,textarea,select,[contenteditable]'))return;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();
 },true);
})();
