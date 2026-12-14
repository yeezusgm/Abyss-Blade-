import {addOssuaryCore} from './nucleo-osario.js';
import {extendRoad,roadX} from './main-road.js';
import {placeForge} from './forja.js';
import {addEncounters} from './encuentros.js';
import {makePlague} from './peste-level.js';
import {makeVillage} from './aldea-level.js';
import {addPlatformPits} from './fosos.js';
import {addTraversals} from './travesias.js';
import {makeElfGrove} from './elfos-level.js';

export function buildCampaign(base){
 const level=extendRoad(base),start=roadX(483),plague=makePlague(start);
 // Otter camps on clear, solid stretches of ground, away from the altar and statues.
 Object.assign(level.merchants[0],{x:147.8,y:.75});
 Object.assign(level.merchants[1],{x:363.5,y:.37});
 // The guide in Bosque 3.0 marks a single floor line. Put a shallow,
 // damaging spike bed below each gap on the first forest's main route.
 const forestEnd=level.sword.x;
 const banks=level.platforms.filter(p=>!p.oneWay&&!p.gateId&&p.x<forestEnd&&p.y<=0&&p.y+p.h>=-.01)
  .map(p=>({x:Math.max(0,p.x),end:Math.min(forestEnd,p.x+p.w)})).sort((a,b)=>a.x-b.x);
 let cursor=0;
 for(const bank of banks){
  if(bank.x>cursor+.08){
   const x=cursor,w=bank.x-cursor;
   level.platforms.push({id:'forest-pit-'+x.toFixed(2),x,y:-4,w,h:1.6,kind:'forest-pit'});
   level.hazards.push({id:'forest-spikes-'+x.toFixed(2),x,y:-2.40,w,h:.55,kind:'forest-spikes'});
  }
  cursor=Math.max(cursor,bank.end);
 }

 // Preserve the original Observatory arena, rest point and west return. Only
 // its east end wall becomes a gate. New room coordinates are already final.
 const endWall=level.platforms.find(p=>Math.abs(p.x-start)<.001&&p.h>10&&!p.gateId);
 if(!endWall)throw Error('Falta el muro oriental del Archivo');
 level.platforms.splice(level.platforms.indexOf(endWall),1,{gateId:'peste-umbral',x:start,y:-16,w:.64,h:36,kind:'peste'});
 level.archiveAltar={...level.exit};level.plague=plague;level.marshExit={...plague.exit};
 for(const key of ['platforms','hazards','pickups','enemies','stations','checkpoints','tutorials'])level[key].push(...plague[key]);
 level.zones.push({x:start,name:'Marjal de la Peste',network:true,plague:true});
 const village=makeVillage(plague.end);level.village=village;level.width=level.maxX=village.end;level.exit=village.exit;
 // The old eastern boundary becomes the guarded entrance to the new chapter.
 level.platforms=level.platforms.filter(p=>!(p.kind==='peste'&&!p.gateId&&Math.abs(p.x-(plague.end-.85))<.02&&p.h>10));
 for(const key of ['platforms','hazards','pickups','enemies','stations','puzzles','echoes','tutorials'])level[key].push(...village[key]);
 level.checkpoints.push(...village.stations.map(({x,y})=>({x,y})));
 level.zones.push({x:village.start,name:'Aldea de las Cenizas',network:true,mapY:112});
 level.echoes.push({...level.archiveAltar,id:'entrada-peste',lines:['EL ECO — Al caer el guardián se abrió la compuerta del este. Escucha: el agua del Marjal vuelve a correr.','ROWENA — Si sigo la corriente hasta el invernadero, encontraré dónde devolver la espada.']});
 level.ending=['ROWENA — Todavía hay quienes recuerdan. El Abismo aún no ha reclamado todo.','EL ECO — La aldea ha abierto su camino. Sigue adelante, Row; la espada aún no ha llegado a su origen.'];
 placeForge(level);addEncounters(level);
 // Fixed positions on the same supporting floors, clear of platforms and nearby interactable objects.
 const statueX={forest:16.3,abyss:271.1,cave:309.65,mist:339.5,crossing:394.75,ossuary:528.45,archive:591.05,'peste-relevo':730.65};
 for(const station of level.stations)if(Object.hasOwn(statueX,station.id))station.x=statueX[station.id];
 addPlatformPits(level);
 addTraversals(level);
 // The glass terrace steps overlap Otter's camp at ground level. Keep their
 // landing heights but open the space underneath for access and interaction.
 for(const p of level.platforms){
  if(p.id==='terraza-escalon'&&p.x<370&&p.x+p.w>359){
   const top=p.y+p.h;p.y=top-.24;p.h=.24;p.oneWay=true;
  }
 }
 // El muro que cerraba la aldea ahora conduce al bosque élfico.
 level.platforms=level.platforms.filter(p=>!(p.kind==='ruin'&&!p.gateId&&Math.abs(p.x-(village.end-.7))<.02&&p.h>10));
 const grove=makeElfGrove(village.end);level.elfGrove=grove;level.width=level.maxX=grove.end;level.exit=grove.exit;
 for(const key of ['platforms','hazards','enemies','pickups','stations','tutorials'])level[key].push(...grove[key]);
 // A self-contained arena at the eastern edge of the village; the elven
 // area's existing coordinates remain unchanged for older saves and warps.
 const left=village.end-18.8,right=village.end-.7,floor=1.23;
 level.spiderArena={left,right,floor,entry:left+1.35};
 level.platforms=level.platforms.filter(p=>!(p.oneWay&&p.x<right&&p.x+p.w>left));
 level.hazards=level.hazards.filter(h=>!(h.x<right&&h.x+h.w>left&&h.y>=floor-.5));
 level.enemies=level.enemies.filter(e=>!(e.x>left&&e.x<right));
 level.platforms.push({x:left,y:-16,w:.6,h:36,kind:'ruin',gateId:'spider-entry'},
  {x:right,y:-16,w:.6,h:36,kind:'ruin',gateId:'spider-exit'});
 level.enemies.push({id:'spider-boss',type:'spider-boss',x:right-5,y:floor,left:left+2,right:right-2,
  width:2.3,height:1.9,hp:28,awareness:20,range:2.0,speed:2.1,windup:.78,recovery:1.05,active:false,patrol:false});
 level.checkpoints.push(...grove.stations.map(({x,y})=>({x,y})));
 level.zones.push({x:grove.start,name:'Jardines de la Luna',network:true,mapY:112});
 level.ending=['ROWENA — Las guardianas protegen este lugar incluso ahora. Pensé que todo lo que tocó el Abismo había desaparecido.', 'EL ECO — Algunos conservaron semillas y mapas. Otros siguieron curando cuando se cerraron las puertas.', 'ROWENA — Quienes siguen aquí recuerdan partes distintas de lo que sucedió.', 'EL ECO — La espada nos trajo hasta aquí, pero todavía no sabemos quién abrió el primer umbral.', 'ROWENA — Entonces seguiré escuchando. Quiero encontrar el origen sin abandonar a quienes todavía están aquí.'];
 level.ossuaryCore=addOssuaryCore(level,roadX);
 return level;
}
export function loadDestination(slot,level,marsh,arena){
 if(slot.inObservatory&&!marsh.admitted)return {x:arena.entry,y:arena.floor};
 const d=slot.checkpoint??level.spawn;
 // The core is a detached room beyond the world map, not part of the marsh.
 if(level.ossuaryCore&&d.x>=level.ossuaryCore.start&&d.x<=level.ossuaryCore.end)return d;
 // Players who finished the previous chapter can walk directly into its continuation.
 if(slot.complete&&slot.finishAt!==level.exit.x&&marsh.admitted&&slot.finishAt<level.village.start)return level.marshExit;
 if(d.x>=level.plague.start){
  if(!marsh.admitted)return {x:arena.left-.7,y:arena.floor};
  for(const g of level.plague.platforms.filter(p=>/^peste-(sal|campanas|injerto)$/.test(p.gateId||'')).sort((a,b)=>a.x-b.x))
   if(d.x>=g.x&&!marsh.solved.has(g.gateId.slice(6)))return level.plague.stations.filter(s=>s.x<g.x).at(-1);
  // Partidas antiguas pueden estar guardadas en el suelo retirado del acueducto.
  if(d.x>=level.plague.start+32.9&&d.x<=level.plague.start+64&&Math.abs(d.y+2)<.3)
   return level.plague.stations.find(s=>s.id==='peste-salina');
  if(d.x>=level.plague.start+128.4&&d.x<=level.plague.start+159.4&&Math.abs(d.y+3.05)<.3)
   return level.plague.stations.find(s=>s.id==='peste-relevo');
  if(d.x>=level.plague.start+136.15&&d.x<=level.plague.start+157.45&&Math.abs(d.y-4.65)<.3)
   return level.plague.stations.find(s=>s.id==='peste-relevo');
 }
 return d;
}
