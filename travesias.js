// Plataformas de cruce sobre fosos: los descansos de historia quedan en suelo firme.
export function addTraversals(level){
 const more=[], protectedPoints=[level.spawn,level.sword,level.forge,level.exit,...level.stations,...level.checkpoints,...level.merchants,...level.portals,...level.echoes,...level.relics,...level.pickups,...level.enemies,...level.plague.devices,...level.plague.shortcuts,...level.village.tasks,...level.puzzles.flatMap(p=>[p.clue,...p.switches])].filter(Boolean);
 const safe=p=>Number.isFinite(p.x)&&Number.isFinite(p.y);
 function carve(floor,x,w){
  const end=x+w,top=floor.y+floor.h,idx=level.platforms.indexOf(floor),right=floor.x+floor.w;if(idx<0)return false;
  if(x<floor.x+.8||end>right-.8)return false;
  if(protectedPoints.some(p=>safe(p)&&Math.abs(p.y-top)<1.15&&p.x>x-1.1&&p.x<end+1.1))return false;
  if(level.platforms.some(p=>p.gateId&&p.x<end+.35&&p.x+p.w>x-.35))return false;
  if(level.hazards.some(h=>h.x<end+.2&&h.x+h.w>x-.2&&h.y<top+1&&h.y+h.h>top-3))return false;
  if(level.platforms.some(p=>p!==floor&&!p.oneWay&&!p.gateId&&p.x<end&&p.x+p.w>x&&p.y<top+1.7&&p.y+p.h>top-2.8))return false;
  level.platforms.splice(idx,1,{...floor,w:x-floor.x},{...floor,x:end,w:right-end});
  const bottom=top-2.5;
  level.platforms.push({id:'travesia-base-'+more.length,x,y:bottom-1.6,w,h:1.6,kind:'forest-pit'});
  level.hazards.push({id:'travesia-puas-'+more.length,x,y:bottom,w,h:.55,kind:'forest-spikes',fatal:true});
  // La plataforma central es un apoyo real, con colisión por arriba y a una altura alcanzable.
  const mid=x+(w-2.8)/2+.25;
  level.platforms.push({id:'travesia-apoyo-'+more.length,x:mid,y:top+1.18,w:2.8,h:.24,oneWay:true,kind:floor.kind});
  for(const e of level.enemies){if(Math.abs(e.y-top)>1||e.left==null||e.right==null)continue;if(e.x<x&&e.right>x)e.right=Math.min(e.right,x-.45);if(e.x>end&&e.left<end)e.left=Math.max(e.left,end+.45);}
  more.push({x,end,top,mid});return true;
 }
 // Se buscan tramos bajo plataformas en todos los biomas, no solo puntos aislados.
 const originals=level.platforms.filter(p=>!p.oneWay&&!p.gateId&&p.h>=1&&p.w>=8&&!/^(forest-pit|foso-base|grieta-base|travesia-base)/.test(p.id||'')&&!(p.x>=level.archiveAltar.x-27&&p.x<level.plague.start));
 for(const original of originals){
  const top=original.y+original.h;
  for(let x=original.x+1.1;x+5.2<original.x+original.w-.8;x+=2.1){
   if(x>=level.archiveAltar.x-27&&x<level.plague.start)continue;
   const floor=level.platforms.find(p=>!p.oneWay&&!p.gateId&&Math.abs(p.y+p.h-top)<.01&&p.x<=x&&p.x+p.w>=x+5.2&&p.h>=1&&!/base|pit/.test(p.id||''));
   if(!floor)continue;
   if(!level.platforms.some(p=>p!==floor&&p.x<x+5.2&&p.x+p.w>x&&p.y+p.h>top+1.1&&p.y+p.h<top+7))continue;
   if(carve(floor,x,5.2))x+=5.2;
  }
 }
 level.traversals=more;
}
