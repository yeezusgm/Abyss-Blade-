// Los fosos se tallan en tramos con repisas, sin desplazar los accesos ni los objetos de la historia.
export function addPlatformPits(level){
  for(const h of level.hazards)if(h.kind==='forest-spikes'&&String(h.id).startsWith('forest-spikes-'))h.fatal=true;
  // Los estanques están en el fondo de las grietas, no en las rutas inferiores del marjal.
  for(const h of level.plague.hazards)if(h.kind==='charca')h.fatal=true;
  const starts=[10,38,61,76,90,119,145,172,195,234,250,265,295,306,333,350,373,470,536,
    ...[15,30,53,68,99,112,126,134].map(x=>level.village.start+x)];
  const points=[level.spawn,level.sword,level.forge,level.exit,...level.stations,...level.checkpoints,...level.merchants,...level.portals,...level.echoes,...level.relics,...level.pickups,...level.enemies,...level.puzzles.flatMap(p=>[p.clue,...p.switches])].filter(Boolean);
  const gaps=[];
  for(const wanted of starts){
    // Pequeñas variaciones permiten mantener a salvo enemigos, puertas y objetos.
    for(const delta of [0,.5,-.5,1,-1,1.5,-1.5,2,-2,2.5,-2.5,3,-3]){
      const x=wanted+delta,w=3.4,end=x+w;
      if(gaps.some(g=>x<g.end+3&&end>g.x-3))continue;
      const floor=level.platforms.find(p=>!p.oneWay&&!p.gateId&&p.h>1&&p.w>7&&x>=p.x+1.2&&end<=p.x+p.w-1.2);
      if(!floor)continue;
      const top=floor.y+floor.h;
      if(!level.platforms.some(p=>p.oneWay&&p.x<end&&p.x+p.w>x&&p.y+p.h>top+.8&&p.y+p.h<top+5.5))continue;
      if(points.some(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&Math.abs(p.y-top)<1.15&&p.x>x-1.25&&p.x<end+1.25))continue;
      if(level.platforms.some(p=>p!==floor&&!p.oneWay&&!p.gateId&&p.x<end&&p.x+p.w>x&&p.y<top&&p.y+p.h>top-2.6))continue;
      if(level.platforms.some(p=>p.gateId&&p.x<end+1.2&&p.x+p.w>x-1.2))continue;
      if(level.hazards.some(h=>h.x<end+.3&&h.x+h.w>x-.3&&h.y<top+1&&h.y+h.h>top-3))continue;
      const idx=level.platforms.indexOf(floor),right=floor.x+floor.w;
      level.platforms.splice(idx,1,{...floor,w:x-floor.x},{...floor,x:end,w:right-end});
      const bottom=top-2.5;
      level.platforms.push({id:'foso-base-'+gaps.length,x,y:bottom-1.6,w,h:1.6,kind:'forest-pit'});
      level.hazards.push({id:'foso-puas-'+gaps.length,x,y:bottom,w,h:.55,kind:'forest-spikes',fatal:true});
      gaps.push({x,end,top});
      // Evitar que los patrulleros terrestres caminen hacia una caída inevitable.
      for(const e of level.enemies){if(Math.abs(e.y-top)>1||e.left==null||e.right==null)continue;if(e.x<x&&e.right>x)e.right=Math.min(e.right,x-.45);if(e.x>end&&e.left<end)e.left=Math.max(e.left,end+.45);}
      break;
    }
  }
  // También cubrimos las grietas antiguas entre las orillas del camino principal.
  // Los apoyos bajos de la gruta quedan por encima de las puntas.
  const banks=level.platforms.filter(p=>!p.oneWay&&!p.gateId&&p.h>=1&&p.x<385&&!String(p.id||'').startsWith('foso-base-')&&!String(p.id||'').startsWith('forest-pit-')).sort((a,b)=>a.x-b.x);
  let edge=0;
  for(const bank of banks){
    const width=bank.x-edge;
    if(width>.15&&width<=4.5&&!level.hazards.some(h=>h.x<bank.x&&h.x+h.w>edge)){
      level.platforms.push({id:'grieta-base-'+edge.toFixed(2),x:edge,y:-5.1,w:width,h:1.6,kind:'forest-pit'});
      level.hazards.push({id:'grieta-puas-'+edge.toFixed(2),x:edge,y:-3.5,w:width,h:.55,kind:'forest-spikes',fatal:true});
    }
    edge=Math.max(edge,bank.x+bank.w);
  }
  level.platformPits=gaps;
  for(const tip of level.tutorials)if(tip.text.startsWith('Salta a las ramas si quieres'))tip.text='Salta entre las ramas y evita caer en las púas.';
  level.tutorials.push({x:level.village.start+7,text:'Caer en las púas cuesta una vida. Busca las plataformas y calcula cada salto.'});
}
