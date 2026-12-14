// Separate, connected challenge room. All coordinates are in world units.
export function addOssuaryCore(level,roadX){
 const start=level.width+18,end=start+64,back={x:roadX(390)+1,y:-4.9};
 const ledge=(dx,w,y)=>({x:start+dx,y:y-.24,w,h:.24,kind:'cave',oneWay:true});
 const floor=(a,b)=>({x:start+a,y:-3,w:b-a,h:3,kind:'cave'});
 const platforms=[floor(0,9),floor(12,21),floor(24,33),floor(36,45),floor(48,64),
  ledge(7.1,3.3,1.65),ledge(12.1,3,3.25),ledge(16.2,3.5,4.8),
  ledge(21.1,3.3,1.65),ledge(25,3,3.25),ledge(29,3.4,4.8),
  ledge(33.1,3.3,1.65),ledge(37,3,3.25),ledge(41,3.4,4.8),
  ledge(45.1,3.3,1.65),ledge(49,3.2,3.25),ledge(53,3.4,4.8),
  {x:start-.8,y:-4,w:.8,h:16,kind:'cave'}, {x:end,y:-4,w:.8,h:16,kind:'cave'}];
 const gaps=[[9,12],[21,24],[33,36],[45,48]];
 for(const [a,b] of gaps)platforms.push({x:start+a,y:-5.1,w:b-a,h:1.6,kind:'forest-pit'});
 const hazards=gaps.map(([a,b],i)=>({id:'nucleo-puas-'+i,x:start+a,y:-3.5,w:b-a,h:.55,kind:'forest-spikes',fatal:true}));
 const mechanisms=[{id:'volante',name:'Volante del eco',x:start+17.8,y:4.8},{id:'contrapeso',name:'Contrapeso del osario',x:start+30.5,y:4.8},{id:'corona',name:'Corona de engranajes',x:start+54.3,y:4.8}];
 const gears=[{x:start+10.5,y:2.15,amp:.65,phase:0},{x:start+22.5,y:2.55,amp:.8,phase:1.3},{x:start+34.5,y:2.35,amp:.7,phase:2.6},{x:start+46.5,y:2.45,amp:.75,phase:4}];
 const enemies=[{id:'nucleo-vigia1',type:'sentry',x:start+19,y:0,left:start+15,right:start+20,hp:4},{id:'nucleo-polilla1',type:'moth',x:start+26,y:5.6,left:start+24,right:start+30,hp:4},{id:'nucleo-salto',type:'hopper',x:start+39,y:0,left:start+37,right:start+44,hp:4},{id:'nucleo-polilla2',type:'moth',x:start+50,y:5.6,left:start+48,right:start+54,hp:4}];
 level.platforms.push(...platforms);level.hazards.push(...hazards);level.enemies.push(...enemies);
 level.portals.push({id:'nucleo-entrada',name:'Entrar al Núcleo del Osario',...back,to:{x:start+2,y:0}},{id:'nucleo-salida',name:'Regresar al Osario',x:start+61,y:0,to:back});
 level.zones.push({x:start,name:'Núcleo del Osario',network:true,mapY:168});level.width=level.maxX=end+.7;
 level.lighting.push({x:start-2,end:end+2,fadeIn:1,fadeOut:1,darkness:.55,palette:'cave'});
 return {start,end,back,mechanisms,gears};
}
export function gearY(gear,time){return gear.y+Math.sin(time*1.25+gear.phase)*gear.amp;}
export function createCoreArt(T,scene,core){
 const group=new T.Group();scene.add(group);
 const material=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:false,side:T.DoubleSide});
 function rect(x,y,w,h,color,z=-1.5,opacity=1){const m=new T.Mesh(new T.PlaneGeometry(w,h),material(color,opacity));m.position.set(x,y,z);group.add(m);return m;}
 rect((core.start+core.end)/2,4,68,20,0x111d22,-5);for(let i=0;i<17;i++){let x=core.start+i*4;rect(x,4,.16,18,0x344849,-4);rect(x+1,7,1.1,14,0x273b3c,-4,.55);}
 for(let i=0;i<9;i++)rect(core.start+i*8,7.5,7.5,.15,0x4b5550,-3,.7);
 const wheels=core.gears.map(g=>{const o=new T.Group();o.position.set(g.x,g.y,1);const rim=new T.Mesh(new T.RingGeometry(.53,.72,16),material(0xb5a776));o.add(rim);for(let i=0;i<8;i++){const spoke=new T.Mesh(new T.PlaneGeometry(.12,1.24),material(0x77857a));spoke.rotation.z=i*Math.PI/4;o.add(spoke);}const center=new T.Mesh(new T.CircleGeometry(.15,12),material(0xd5c092));o.add(center);group.add(o);return o;});
 const markers=core.mechanisms.map(g=>{const o=new T.Group();o.position.set(g.x,g.y+.72,1);const rim=new T.Mesh(new T.RingGeometry(.28,.38,8),material(0xe5ce8d));o.add(rim);const coreMesh=new T.Mesh(new T.CircleGeometry(.18,8),material(0xb181b3));o.add(coreMesh);group.add(o);return {o,coreMesh};});
 return {update(t,found){wheels.forEach((w,i)=>{w.position.y=gearY(core.gears[i],t);w.rotation.z=t*(i%2?-.85:.85);});markers.forEach((m,i)=>{m.o.rotation.z=t*.4;m.coreMesh.material.color.setHex(found.has(core.mechanisms[i].id)?0xffdc80:0x9b609d);});}};
}
