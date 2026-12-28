// Canvas equivalents of SDL3 operations used by the original modules.
const WINDOW_WIDTH=1280, WINDOW_HEIGHT=720, TILE_SIZE=48, GROUND_Y=672;
const PLAYER_WIDTH=48, PLAYER_HEIGHT=48, PLAYER_DRAW_WIDTH=80, PLAYER_DRAW_HEIGHT=80;
const GameState={Playing:'Playing',Won:'Won',Lost:'Lost'}, PlayerAnimState={Idle:'Idle',Run:'Run',Jump:'Jump'};
const SDL_SCANCODE_A='KeyA',SDL_SCANCODE_D='KeyD',SDL_SCANCODE_W='KeyW',SDL_SCANCODE_SPACE='Space';
const SDL_FLIP_NONE=0,SDL_FLIP_HORIZONTAL=1, SDL_BLENDMODE_ADD='lighter',SDL_BLENDMODE_BLEND='source-over',SDL_BLENDMODE_NONE='source-over';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), fmod=(a,b)=>a%b, SDL_rand=n=>Math.floor(Math.random()*n);
const newCloud=()=>({rect:{x:0,y:0,w:0,h:0},speed:0,textureIndex:0});
const newDriftingManOWar=()=>({x:0,baseY:0,speed:0,phase:0});
const newParallaxProp=()=>({worldX:0,textureIndex:0});
const newSwayProp=()=>({worldX:0,worldY:GROUND_Y,textureIndex:0,swayTimer:0,swayDirection:1});
const newPlayer=()=>({position:{x:220,y:300},velocity:{x:0,y:0},moveDirection:{x:0,y:0},jumpsRemaining:2,jumpPressedLastFrame:false,facingRight:true,grounded:false,hasMoved:false,animState:PlayerAnimState.Idle,animTimer:0,currentFrame:0,speedBoostTimer:0,portalCooldown:0,health:3,damageCooldown:0});
const canvas=document.getElementById('game'), renderer=canvas.getContext('2d',{alpha:false});
const textures=new Map(); let drawColor='rgba(0,0,0,1)';
const log=(...args)=>console.debug(...args);
function SDL_HasRectIntersectionFloat(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function LoadTexture(_renderer,path){const t=textures.get(path.split('/').pop().toLowerCase());if(!t)throw Error('Missing texture: '+path);return t;}
function SDL_SetTextureColorMod(t,r,g,b){t.color=[r,g,b];}
function SDL_SetTextureAlphaMod(t,a){t.alpha=a/255;}
function SDL_SetTextureBlendMode(t,mode){t.blend=mode;}
function SDL_SetRenderDrawBlendMode(){}
function SDL_SetRenderDrawColor(_r,r,g,b,a){drawColor=`rgba(${r},${g},${b},${a/255})`;}
function SDL_RenderFillRect(r,d){r.fillStyle=drawColor;r.fillRect(d.x,d.y,d.w,d.h);}
function tinted(t){const key=t.color.join(',');if(key==='255,255,255')return t.image;if(t.cache.has(key))return t.cache.get(key);const c=document.createElement('canvas');c.width=t.image.width;c.height=t.image.height;const x=c.getContext('2d');x.drawImage(t.image,0,0);const im=x.getImageData(0,0,c.width,c.height),a=im.data;for(let i=0;i<a.length;i+=4){a[i]*=t.color[0]/255;a[i+1]*=t.color[1]/255;a[i+2]*=t.color[2]/255;}x.putImageData(im,0,0);t.cache.set(key,c);return c;}
function SDL_RenderTexture(r,t,s,d){SDL_RenderTextureRotated(r,t,s,d,0,null,0);}
function SDL_RenderTextureRotated(r,t,s,d,angle,pivot,flip){if(!t)return;d=d||{x:0,y:0,w:WINDOW_WIDTH,h:WINDOW_HEIGHT};s=s||{x:0,y:0,w:t.image.width,h:t.image.height};if(d.x+d.w+100<0||d.x-100>WINDOW_WIDTH||d.y+d.h+100<0||d.y-100>WINDOW_HEIGHT)return;const p=pivot||{x:d.w/2,y:d.h/2};r.save();r.globalAlpha=t.alpha;r.globalCompositeOperation=t.blend;r.translate(d.x+p.x,d.y+p.y);r.rotate(angle*Math.PI/180);if(flip)r.scale(-1,1);r.drawImage(tinted(t),s.x,s.y,s.w,s.h,flip?p.x-d.w:-p.x,-p.y,d.w,d.h);r.restore();}
async function preload(){const manifest=await fetch('asset-manifest.json').then(r=>{if(!r.ok)throw Error('Asset manifest unavailable');return r.json()});const required=await fetch('required-assets.json').then(r=>r.json());let loaded=0;await Promise.all(required.map(async name=>{const image=new Image();image.src='assets/'+encodeURIComponent(manifest[name]);await image.decode();let source=image;if(name==='tg_health_icon.bmp'){const c=document.createElement('canvas');c.width=image.width;c.height=image.height;const x=c.getContext('2d');x.drawImage(image,0,0);const im=x.getImageData(0,0,c.width,c.height);for(let i=0;i<im.data.length;i+=4){if(im.data[i]===0&&im.data[i+1]===0&&im.data[i+2]===0)im.data[i+3]=0;}x.putImageData(im,0,0);source=c;}textures.set(name,{image:source,color:[255,255,255],alpha:1,blend:'source-over',cache:new Map()});document.getElementById('loading').textContent=`Loading original assets… ${++loaded}/${required.length}`;}));for(let i=0;i<2;i++){const response=await fetch('assets/'+(i?'Level2.txt':'Level.txt'));if(!response.ok)throw Error('Map unavailable');const rows=(await response.text()).trimEnd().split(/\r?\n/);if(rows.length!==15||rows[0].length<27||rows.some(row=>row.length!==rows[0].length))throw Error('Invalid map');sceneColumns[i]=rows[0].length;sceneRows[i]=rows.length;sceneMaps[i]=rows.join('');sceneWidths[i]=TILE_SIZE*sceneColumns[i];}}
