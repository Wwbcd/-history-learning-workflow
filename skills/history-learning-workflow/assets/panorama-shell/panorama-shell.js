'use strict';
// Reusable presentation only: no learner records, automatic choices or progression.
(() => {
 const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 window.createHistoryPanoramaShell=({stage,scene})=>{
  const tools=make('div','scene-tools');
  tools.append(make('p','scene-tools-label','拖动画面 · 有限视角'));
  const moved=[];
  function dock(node){if(!node)return;const placeholder=document.createComment('panorama-control-origin');node.before(placeholder);moved.push({node,placeholder});tools.append(node);}
  dock(scene.querySelector('.camera-controls'));
  const art=scene.parentElement.querySelector('.art-controls');dock(art);scene.append(tools);
  const hotspots=make('div','scene-hotspots');scene.append(hotspots);
  const caption=make('div','scene-caption');caption.setAttribute('aria-live','polite');stage.append(caption);
  return {
   caption,tools,hotspots,
   setCaption(text){caption.textContent=text;},
   setHotspots(items){hotspots.replaceChildren();for(const item of items){const b=make('button','scene-hotspot',item.label);b.type='button';b.style.setProperty('--hx',item.x+'%');b.style.setProperty('--hy',item.y+'%');b.addEventListener('click',item.onActivate);hotspots.append(b);}},
   dispose(){for(const {node,placeholder}of moved){if(placeholder.parentNode)placeholder.replaceWith(node);}tools.remove();hotspots.remove();caption.remove();}
  };
 };
})();
