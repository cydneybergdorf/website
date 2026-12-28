let game=new DungeonGame();
let started=false;
function startGame(){started=true;el('title-screen').hidden=true;el('play-screen').hidden=false;el('game').focus({preventScroll:true});render();}
const EMOJI={'@':'🧑‍🚀',t:'🔥',s:'🗡️',S:'🛡️',b:'🌳',p:'🧪',k:'🔑',V:'⛏️',K:'💀',x:'💀',C:'🧰',O:'🪨'};
let emojiMode=true;
const el=id=>document.getElementById(id),input=el('command');
function render(){el('room').textContent=game.current.name;el('health').textContent=`Health: ${game.health}/20`;el('description').textContent=game.view==='inventory'?'Inventory: '+(game.inventory.map(i=>ITEM_NAMES[i]).join(', ')||'Nothing yet.'):game.current.description;el('nearby').textContent=game.nearby();el('status').textContent=game.feedback();const fragment=document.createDocumentFragment();game.tiles().forEach((c,i)=>{const span=document.createElement('span');span.textContent=emojiMode?(EMOJI[c]||c):c;span.title=c==='K'?'Moving skeleton':c==='x'?'Skeleton remains':c==='@'?'Player':c==='C'?'Closed chest':c==='c'?'Open chest':ITEM_ICONS.includes(c)?ITEM_NAMES[ITEM_ICONS.indexOf(c)]:'';span.className=c==='@'?'player':c==='K'?'enemy':c==='#'?'wall':c==='+'?'edge':c==='~'?'water':c==='%'?'lava':c!==' '?'item':game.has(0)&&Math.abs(i%78-game.x)+Math.abs(Math.floor(i/78)-game.y)<=2?'glow':'';span.classList.add('tile');if(emojiMode&&EMOJI[c])span.classList.add('emoji');fragment.append(span);if((i+1)%game.current.width===0)fragment.append(document.createTextNode('\n'));});el('map').classList.toggle('text-mode',!emojiMode);el('map').replaceChildren(fragment);
 const viewport=el('map').parentElement;
 const marker=el('map').querySelector('.player');
 if(marker && viewport.scrollWidth>viewport.clientWidth){
  const shift=marker.getBoundingClientRect().left-viewport.getBoundingClientRect().left;
  if(shift<32||shift>viewport.clientWidth-32)viewport.scrollLeft+=shift-viewport.clientWidth/2;
 }}
function move(dx,dy){game.move(dx,dy);render();}

function submitCommand(text){const cmd=text.trim().toLowerCase();if(cmd==='restart'){game=new DungeonGame();started=false;el('title-screen').hidden=false;el('play-screen').hidden=true;}else if(cmd==='ascii'||cmd==='emoji'){emojiMode=cmd==='emoji';}else if(cmd==='h'||cmd==='help'){game.message='WASD / arrows: move | Space: attack | C: commands\nlook, inventory, get ITEM, use ITEM, open chest, quit\nrestart: new game | ascii / emoji: display | Esc: close command prompt';}else game.command(cmd);render();}
el('commandForm').addEventListener('submit',e=>{e.preventDefault();submitCommand(input.value);input.value='';el('commandForm').hidden=true;el(started?'game':'title-screen').focus({preventScroll:true});});
document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.target.tagName==='BUTTON')return;if(e.target.tagName==='INPUT'){if(e.key==='Escape'){e.preventDefault();input.value='';el('commandForm').hidden=true;el('game').focus({preventScroll:true});}return;}if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('a'))return;if(!started){e.preventDefault();startGame();return;}const k=e.key.toLowerCase(),dirs={w:[0,-1],arrowup:[0,-1],a:[-1,0],arrowleft:[-1,0],s:[0,1],arrowdown:[0,1],d:[1,0],arrowright:[1,0]};if(dirs[k]){e.preventDefault();move(...dirs[k]);}else if(k===' '){e.preventDefault();game.combat(true);render();}else if(k==='c'){e.preventDefault();el('commandForm').hidden=false;input.focus({preventScroll:true});}else if(k==='h'){e.preventDefault();submitCommand('h');}});render();


el('title-screen').onclick=startGame;
document.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>{
 el('game').dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:b.dataset.key}));
});
