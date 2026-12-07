// Jardines élficos: cinco cruces escalonados y dos desvíos elevados.
export function makeElfGrove(start){
 const top=1.23, platforms=[],hazards=[],enemies=[],pickups=[],stations=[];
 const floor=(a,b)=>platforms.push({x:start+a,y:top-3,w:b-a,h:3,kind:'cyan'});
 const ledge=(a,w,dy)=>platforms.push({x:start+a,y:top+dy-.24,w,h:.24,oneWay:true,kind:'cyan'});
 const foe=(id,type,x,y,a,b)=>enemies.push({id:'elfa-'+id,type,x:start+x,y:top+y,left:start+a,right:start+b,hp:type==='elf-maga'?5:6,awareness:4.1,range:type==='elf-maga'?1.35:1.22,windup:type==='elf-maga'?.56:type==='elf-lancera'?.52:.48,recovery:1.05});
 for(let i=0;i<6;i++)floor(i*40,i*40+12);
 for(let i=0;i<5;i++){
  const x=i*40;
  const heights=[[1.35,2.7,4.05,2.7,1.35,0],[1.45,2.85,4.25,3.2,1.8,.5],[1.2,2.6,3.95,2.55,2,.65]][i%3];
  for(const [j,dx] of [14,18.4,22.8,27.2,31.6,36].entries())ledge(x+dx,j===0?3:2.8,heights[j]);
  hazards.push({id:'elfos-foso-'+i,x:start+x+12,y:top-4.1,w:28,h:.6,kind:'forest-spikes',fatal:true});
  foe('lanza-'+i,'elf-lancera',x+7,0,x+5,x+10);
  foe('guardia-'+i,'elf-ladina',x+19.9,heights[1],x+19,x+20.9);
  foe('maga-'+i,'elf-maga',x+28.6,heights[3],x+28,x+29.6);
  foe('vanguardia-'+i,'elf-lancera',x+36.9,heights[5],x+36.4,x+38.6);
  if(i%2===0){ledge(x+22,3.1,5.55);pickups.push({id:'elfos-secreto-'+i,type:'crystal',x:start+x+23.4,y:top+5.99});}
  else pickups.push({id:'elfos-manzana-'+i,type:'apple',x:start+x+24,y:top+4.5});
 }
 platforms.push({x:start+211.3,y:-16,w:.7,h:40,kind:'cyan'});
 for(const [id,name,x] of [['entrada','Umbral de Plata',3],['jardines','Jardines de Luna',83],['santuario','Santuario del Rocío',163]])stations.push({id:'elfos-'+id,name,x:start+x,y:top});
 return {start,end:start+212,platforms,hazards,enemies,pickups,stations,exit:{x:start+207,y:top},tutorials:[{x:start,text:'Jardines de la Luna · Las guardianas élficas custodian las ramas y los antiguos senderos.'},{x:start+10,text:'Salta entre las ramas. Las lanzas y la magia pueden obligarte a cambiar de altura.'}]};
}
