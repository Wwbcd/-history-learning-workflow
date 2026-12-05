'use strict';
// Shallow CSS 3D stage using independently extracted source paintings.
// Camera observations are view state only; never write to learning state.
(() => {
 let motionPreference=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const instances=new Set();
 const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 window.createHistoryDepthStage=(host,config)=>{
  const root=make('div','depth-scene');root.dataset.scene=config.id;const flat=!!config.flat||!CSS.supports('transform-style','preserve-3d');root.dataset.flat=String(flat);root.dataset.renderer=flat?'static-layered':'css-layered-2.5d';
  const viewport=make('div','depth-viewport');viewport.tabIndex=0;viewport.setAttribute('role','group');viewport.setAttribute('aria-label',config.description+'。可按住拖动或用左右方向键观察，Home键复位。');
  const world=make('div','depth-world');viewport.append(world);
  const loads=[];const objects=new Map();let vx=0,vy=0,drag=null,disposed=false,mode=config.initial||'encounter';
  const plane=(cls,depth)=>{const p=make('div','depth-plane '+cls);p.style.setProperty('--z',depth+'px');p.dataset.depth=String(depth);world.append(p);return p;};
  function picture(parent,src,cls,alt=''){const img=make('img',cls);img.src=src;img.alt=alt;img.draggable=false;if(!alt)img.setAttribute('aria-hidden','true');parent.append(img);loads.push(new Promise(resolve=>{if(img.complete&&img.naturalWidth){resolve(true);return;}img.addEventListener('load',()=>resolve(true),{once:true});img.addEventListener('error',()=>{root.dataset.assetError='true';resolve(false);},{once:true});}));return img;}
  picture(plane('depth-environment',-55),config.environment,'depth-background');
  const ground=plane('depth-ground',-10);picture(ground,config.environment,'depth-ground-image');
  for(const a of config.actors){const p=plane('depth-actor',a.z);p.dataset.actor=a.id;
   const anchor=make('div','actor-anchor');anchor.style.setProperty('--x',a.x+'%');anchor.style.setProperty('--foot',a.foot+'%');anchor.style.setProperty('--height',a.height+'%');
   const shadow=make('span','actor-shadow');anchor.append(shadow);const img=picture(anchor,a.src,'actor-image',a.alt||'');
   const name=make('span','actor-name',a.name);anchor.append(name);p.append(anchor);objects.set(a.id,{p,anchor,img,name,definition:a});
  }
  if(config.foreground)picture(plane('depth-foreground',85),config.foreground,'depth-foreground-image');
  const status=make('p','depth-observation');status.setAttribute('aria-live','polite');
  const camera=make('div','camera-controls');camera.setAttribute('role','group');camera.setAttribute('aria-label','观察场景视角');
  function button(label,action,cls=''){const b=make('button',cls,label);b.type='button';b.addEventListener('click',action);camera.append(b);return b;}
  const left=button('向左观察',()=>view(-1,0));left.dataset.view='left';
  const reset=button('视角复位',()=>view(0,0));reset.dataset.view='reset';
  const right=button('向右观察',()=>view(1,0));right.dataset.view='right';
  const motion=button('减弱动态',()=>{motionPreference=!motionPreference;for(const api of instances)api.motion();});motion.dataset.view='motion';
  const hint=make('p','depth-hint','按住画面拖动观察前后景；视角不影响你的判断。');
  function renderMotion(){root.dataset.reduced=String(motionPreference);motion.setAttribute('aria-pressed',String(motionPreference));motion.textContent=motionPreference?'动态已减弱':'减弱动态';}
  function view(x,y){vx=flat?0:Math.max(-1,Math.min(1,x));vy=flat?0:Math.max(-.5,Math.min(.5,y));world.style.setProperty('--yaw',vx*4+'deg');world.style.setProperty('--pitch',-vy*3+'deg');world.style.setProperty('--pan',-vx*5+'px');root.dataset.viewX=vx.toFixed(3);root.dataset.viewY=vy.toFixed(3);status.textContent=flat?'静态分层模式':vx<-.1?'正在从左侧观察':vx>.1?'正在从右侧观察':'正面视角';}
  viewport.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,vx,vy};viewport.setPointerCapture(e.pointerId);viewport.classList.add('is-dragging');});
  viewport.addEventListener('pointermove',e=>{if(!drag)return;view(drag.vx+(e.clientX-drag.x)/viewport.clientWidth*3,drag.vy+(e.clientY-drag.y)/viewport.clientHeight);});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(event,()=>{drag=null;viewport.classList.remove('is-dragging');});
  viewport.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();view(vx-.4,vy);}if(e.key==='ArrowRight'){e.preventDefault();view(vx+.4,vy);}if(e.key==='Home'){e.preventDefault();view(0,0);}});
  root.append(viewport,status,camera,hint);host.append(root);
  // Reserve the actual controls' height before fitting the 16:9 painting.
  function fit(){if(disposed)return;if(config.layout==='panorama'){viewport.style.width=root.clientWidth+'px';viewport.style.height=root.clientHeight+'px';return;}const style=getComputedStyle(root);const gap=parseFloat(style.rowGap)||0;const visible=[status,camera,hint].filter(n=>getComputedStyle(n).display!=='none');const used=visible.reduce((sum,n)=>sum+n.getBoundingClientRect().height,0)+gap*visible.length;const maximum=parseFloat(getComputedStyle(viewport).maxHeight)||Infinity;const available=Math.max(0,Math.min(root.clientHeight-used,maximum));const width=Math.max(0,Math.min(root.clientWidth,available*16/9));viewport.style.width=width+'px';viewport.style.height=width*9/16+'px';}
  const resize=new ResizeObserver(()=>{if(config.layout==='panorama'){world.style.setProperty('--world-width',root.clientWidth+'px');world.style.setProperty('--world-height',root.clientHeight+'px');}fit();});resize.observe(root);requestAnimationFrame(()=>{world.style.setProperty('--world-width',root.clientWidth+'px');world.style.setProperty('--world-height',root.clientHeight+'px');fit();});
  const api={root,objects,ready:Promise.all(loads),view,motion:renderMotion,update(next){mode=next;root.dataset.action=mode;for(const o of objects.values()){const a={...o.definition,...o.definition.states?.[mode]};if(o.img.getAttribute('src')!==a.src)o.img.src=a.src;o.img.alt=a.alt||'';if(a.alt)o.img.removeAttribute('aria-hidden');else o.img.setAttribute('aria-hidden','true');for(const [key,value] of [['--x',a.x],['--foot',a.foot],['--height',a.height]])o.anchor.style.setProperty(key,value+'%');}return mode;},inspect(){return {renderer:root.dataset.renderer,scene:config.id,layers:[...world.children].map(n=>({depth:Number(n.dataset.depth),actor:n.dataset.actor||null})),camera:[vx,vy],mode,reduced:motionPreference,disposed,assetError:root.dataset.assetError==='true'};},dispose(){disposed=true;instances.delete(api);root.remove();}};
  if(flat){left.disabled=true;right.disabled=true;reset.disabled=true;viewport.setAttribute('aria-label',config.description+'。静态分层展示。');}
  const dispose=api.dispose;api.dispose=()=>{resize.disconnect();dispose();};
  instances.add(api);renderMotion();view(0,0);api.update(mode);viewport.__depthStage=api;
  return api;
 };
})();

