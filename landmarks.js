import {sheets,naraFrame} from './bestiario.js';
export function createLandmarks(T,scene,level,sprites){
  const all=[];
  const statueArt=new Image();
  statueArt.onload=()=>{for(const o of all)if(o.kind==='station')o.state=null;};
  statueArt.src='./art/estatua.png';
  function prop(kind,x,y,name,w,h){
    // Keep the fine folds of the statue in a denser texture. Sampling a tiny
    // 64x96 texture as the camera moves can make its vertical details shimmer.
    const density=kind==='station'?4:1;
    const canvas=document.createElement('canvas');canvas.width=64*density;canvas.height=96*density;
    const c=canvas.getContext('2d');c.scale(density,density);
    const t=new T.CanvasTexture(canvas);
    t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=kind==='station'?T.LinearFilter:T.NearestFilter;t.generateMipmaps=false;
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
    mesh.position.set(x,y+h/2,kind==='gate'?1.1:1.15);mesh.renderOrder=9;scene.add(mesh);
    const o={kind,x,y,name,mesh,c,t,state:null};all.push(o);return o;
  }
  function pixel(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h);}
  function paint(o,on){
    const c=o.c;c.clearRect(0,0,64,96);
    const light=on?'#ffe3ab':'#9b72bc', dim=on?'#cfa16c':'#5d4b83';
    if(o.kind==='gate'){
      pixel(c,'#2d2439',2,0,60,96);
      for(let i=0;i<5;i++){pixel(c,'#524261',4+i*12,0,7,96);pixel(c,'#887195',5+i*12,0,1,96);}
      for(let i=8;i<96;i+=16){pixel(c,'#1b1529',0,i,64,3);pixel(c,dim,20,i+3,24,1);}
      pixel(c,light,27,84,10,3);
    }else if(o.kind==='altar'){
      pixel(c,'#242034',3,86,58,10);pixel(c,'#5a4562',10,78,44,11);pixel(c,'#8a6c8e',7,77,50,4);
      pixel(c,'#382840',17,81,30,4);
    }else if(o.kind==='station'){
      if(on){const glow=c.createRadialGradient(32,48,4,32,48,45);glow.addColorStop(0,'#d1b8ff66');glow.addColorStop(1,'#a36dea00');c.fillStyle=glow;c.fillRect(0,0,64,96);}
      if(statueArt.complete&&statueArt.naturalWidth){
        const h=94,w=h*(statueArt.naturalWidth/statueArt.naturalHeight)*(2.5/96)/(1.65/64);
        c.save();c.globalAlpha=on?1:.68;c.imageSmoothingEnabled=false;c.drawImage(statueArt,(64-w)/2,96-h,w,h);c.restore();
      }
    }else if(o.kind==='portal'){
      pixel(c,'#2a223d',6,34,52,62);pixel(c,'#2a223d',13,23,38,15);pixel(c,'#2a223d',21,15,22,14);
      pixel(c,'#6b567f',12,38,4,55);pixel(c,'#6b567f',48,38,4,55);pixel(c,'#856c93',20,30,24,6);
      pixel(c,on?'#30274d':'#181827',18,39,28,54);
      pixel(c,light,28,48,8,2);pixel(c,light,30,46,4,6);pixel(c,'#69577c',7,92,50,4);
    }else if(o.kind==='echo'){
      const glow=c.createRadialGradient(32,43,4,32,43,28);glow.addColorStop(0,'#c8a0e0a0');glow.addColorStop(1,'#8760aa00');c.fillStyle=glow;c.fillRect(0,12,64,76);
      pixel(c,'#6b50879c',21,31,22,34);pixel(c,'#cba4e8',25,25,14,17);pixel(c,'#f3dffb',26,33,4,3);pixel(c,'#f3dffb',35,33,4,3);
      pixel(c,'#9676b8a0',24,64,16,12);pixel(c,'#ae8dc7a0',27,80,10,4);
    }else{
      pixel(c,'#292039',12,84,40,12);pixel(c,'#6d537d',16,54,32,33);pixel(c,'#9b7da9',14,51,36,5);
      pixel(c,'#3d2d53',19,22,26,32);pixel(c,dim,17,19,30,4);
      c.font='bold 22px sans-serif';c.textAlign='center';c.fillStyle=light;c.fillText(o.name,32,46);
    }
    o.t.needsUpdate=true;o.state=on;
  }
  const moteGeometry=new T.PlaneGeometry(1,1);
  function statueLights(s,index){
    const group=new T.Group();group.position.set(s.x,s.y,1.3);scene.add(group);
    const motes=Array.from({length:7},(_,i)=>{
      const mat=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,toneMapped:false});
      const mesh=new T.Mesh(moteGeometry,mat),size=.032+(i%3)*.011;
      mesh.scale.set(size,size,1);mesh.renderOrder=50;group.add(mesh);
      return {mesh,phase:(i*.173+index*.091)%1,side:i%2?1:-1};
    });
    return {group,motes};
  }
  const stations=level.stations.map((s,i)=>({...s,o:prop('station',s.x,s.y,s.name,1.848,2.8),lights:statueLights(s,i)}));
  const puzzles=level.puzzles.flatMap(p=>[...p.switches.map((s,i)=>({...s,p,i,o:prop('switch',s.x,s.y,s.icon,.80,1.30)})),{p,i:-1,o:prop('clue',p.clue.x,p.clue.y,'≋',.95,1.25)}]);
  const routes=level.portals.map(d=>({d,o:prop('portal',d.x,d.y,'',1.95,2.55)}));
  const relics=level.relics.map(r=>({r,o:prop('relic',r.x,r.y,r.icon,.9,1.38)}));
  const villageTasks=(level.village?.tasks??[]).map(r=>({r,o:prop('village-task',r.x,r.y,'✧',.65,.95)}));
  const sideItems=(level.sideCharacters??[]).flatMap(q=>q.items.map(r=>({q,r,o:prop('side-item',r.x,r.y,'✦',.48,.70)})));
  const villagerArts={};for(const [key,file] of [['villager2','Villager2_sprite_sheet.png'],['villager3','Villager3_sprite_sheet.png']]){const img=new Image();img.src='./art/villagers/'+file;villagerArts[key]=img;}
  const sidePeople=(level.sideCharacters??[]).map(q=>q.look==='nara'?{q,actor:sprites.actor(scene,sheets.irianpc,1.18,11)}:{q,o:prop('side-person',q.x,q.y,q.name,1.9,2.5),frame:-1});
  const tentTexture=new T.TextureLoader().load('./art/choza-otter.png');
  tentTexture.colorSpace=T.SRGBColorSpace;tentTexture.magFilter=tentTexture.minFilter=T.NearestFilter;tentTexture.generateMipmaps=false;
  const shelterTexture=new T.TextureLoader().load('./art/otter-tienda.png');
  shelterTexture.colorSpace=T.SRGBColorSpace;shelterTexture.magFilter=shelterTexture.minFilter=T.NearestFilter;shelterTexture.generateMipmaps=false;
  const fireCanvas=document.createElement('canvas');fireCanvas.width=52;fireCanvas.height=34;
  const fireContext=fireCanvas.getContext('2d');fireContext.imageSmoothingEnabled=false;
  const fireTexture=new T.CanvasTexture(fireCanvas);fireTexture.colorSpace=T.SRGBColorSpace;fireTexture.magFilter=fireTexture.minFilter=T.NearestFilter;fireTexture.generateMipmaps=false;
  const fireArt=new Image();fireArt.src='./art/otter-fogata.png';let fireFrame=-1;
  const merchants=level.merchants.map(m=>{
    const piece=(texture,x,w,h,order)=>{
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,side:T.DoubleSide,alphaTest:.008}));
      mesh.position.set(m.x+x,m.y+h/2,1.05);mesh.renderOrder=order;scene.add(mesh);return mesh;
    };
    const stall=piece(tentTexture,-2.2,1.8,1.44,8);
    const fire=piece(fireTexture,1.3,1.55,1.01,10);
    const shelter=piece(shelterTexture,3.05,2.35,1.07,8);
    return {...m,actor:sprites.actor(scene,sheets.nara,1.18,11),camp:[stall,fire,shelter],talking:false,since:0,dir:1};
  });
  const gates=level.platforms.filter(g=>g.gateId).map(g=>({...g,o:prop('gate',g.x+g.w/2,g.y,'',g.w,g.h)}));
  const echoes=[...level.echoes.map(e=>({id:e.id,o:prop('echo',e.x,e.y,'',1.05,1.7)})),{id:null,o:prop('echo',level.exit.x,level.exit.y,'',1.05,1.7)}];
  const altar=prop('altar',level.sword.x,level.sword.y,'',1.45,.64);
  if(level.plague)paint(prop('altar',level.exit.x,level.exit.y,'',1.75,1.2),true);
  const sword=prop('sword',level.sword.x,level.sword.y+.45,'',.85,1.8);
  const swordArt=new Image();swordArt.onload=()=>{
    const c=sword.c;c.clearRect(0,0,64,96);c.imageSmoothingEnabled=false;
    c.save();c.translate(32,12);c.rotate(Math.PI/2);
    const width=73,height=width*swordArt.naturalHeight/swordArt.naturalWidth*(1.8/96)/(.85/64);
    c.drawImage(swordArt,0,-height/2,width,height);c.restore();sword.t.needsUpdate=true;
  };swordArt.src='./art/espada-abisal.png';
  function update(t,journey,hasSword,cinema,sim,talking=false,quiet=false,complete=false,villageFinds=new Set(),sideState={}){
    const nextFireFrame=Math.floor(t*(quiet?3:7))%7;
    if(nextFireFrame!==fireFrame&&fireArt.complete&&fireArt.naturalWidth){fireContext.clearRect(0,0,52,34);fireContext.drawImage(fireArt,nextFireFrame*52,0,52,34,0,0,52,34);fireTexture.needsUpdate=true;fireFrame=nextFireFrame;}
    for(const {d,o} of routes){const on=!d.requires?.some(id=>!journey.relics.has(id));if(o.state!==on)paint(o,on);}
    for(const {r,o} of relics){o.mesh.visible=!journey.relics.has(r.id);if(o.state===null)paint(o,true);}
    for(const {r,o} of villageTasks){o.mesh.visible=!villageFinds.has(r.id);if(o.state===null)paint(o,true);}
    for(const {q,r,o} of sideItems){const st=sideState[q.id];o.mesh.visible=!!st?.accepted&&!st.complete&&!st.found.includes(r.id);if(o.mesh.visible&&o.state===null)paint(o,true);}
    for(const p of sidePeople){
      const dx=sim.player.x-p.q.x,near=Math.abs(dx)<27;
      if(p.actor){if(near)p.actor.pose(p.q.x,p.q.y,dx<0?-1:1,Math.floor(t*5)%7);else p.actor.mesh.visible=false;continue;}
      p.o.mesh.visible=near;const img=villagerArts[p.q.look],frame=Math.floor(t*5)%7;
      if(near&&img?.complete&&img.naturalWidth&&p.frame!==frame){
        const c=p.o.c,feet=p.q.look==='villager2'?[65,66,65,64,65,65,65]:[64,64,64,64,64,64,64];
        // Place the visible feet at the canvas baseline on every idle frame.
        const y=96-(feet[frame]-27)*80/48;
        c.clearRect(0,0,64,96);c.imageSmoothingEnabled=false;
        c.drawImage(img,frame*90+22,27,52,48,0,y,64,80);p.o.t.needsUpdate=true;p.frame=frame;
      }
      if(near)p.o.mesh.scale.x=dx<0?-1:1;
    }
    let portraitFrame=null;
    for(const m of merchants){
      const dx=sim.player.x-m.x,talk=talking&&Math.abs(dx)<3&&Math.abs(sim.player.y-m.y)<1.6;
      if(m.talking!==talk){m.talking=talk;m.since=t;}
      for(const piece of m.camp)piece.visible=Math.abs(dx)<=27;
      if(Math.abs(dx)>27){m.actor.mesh.visible=false;continue;}
      if(Math.abs(dx)<4&&Math.abs(dx)>.16)m.dir=dx<0?-1:1;
      const frame=naraFrame(talk,talk?t-m.since:sim.time+m.x*.074);
      m.actor.pose(m.x,m.y,m.dir,frame);
      if(talk)portraitFrame=frame;
    }
    for(const s of stations){
      const on=journey.unlocked.has(s.id);if(s.o.state!==on)paint(s.o,on);
      s.lights.group.visible=Math.abs(sim.player.x-s.x)<26&&Math.abs(sim.player.y-s.y)<16;
      if(s.lights.group.visible)for(const [i,m] of s.lights.motes.entries()){
        const age=(m.phase+t*(quiet?.10:(.28+i*.012)))%1;
        m.mesh.position.set(m.side*(.50+.40*Math.sin(age*3.14+i*.9)**2),.18+age*2.85,0);
        m.mesh.material.opacity=(on?.85:.60)*(quiet?.70:Math.sin(Math.PI*age));
      }
    }
    for(const a of puzzles){const on=a.i<0?journey.clues.has(a.p.id):(journey.progress.get(a.p.id)||0)>a.p.order.indexOf(a.id);if(a.o.state!==on)paint(a.o,on);}
    for(const g of gates){g.o.mesh.visible=!sim.isGateOpen(g.gateId);if(g.o.state===null)paint(g.o,false);}
    for(const {id,o:e} of echoes){e.mesh.position.y=e.y+.92+Math.sin(t*2+e.x)*.07;e.mesh.visible=hasSword&&(id===null?!complete:!journey.heardEchoes.has(id));if(e.state===null)paint(e,true);}
    if(altar.state===null)paint(altar,false);
    sword.mesh.visible=!hasSword&&(!cinema||cinema.t<1.7);sword.mesh.rotation.z=cinema?Math.sin(cinema.t*2.1)*.08:-.09;
    sword.mesh.position.y=sword.y+.9+(cinema?Math.min(.76,Math.max(0,cinema.t-.55)*.8):0);
    return portraitFrame;
  }
  return {update};
}
