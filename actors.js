import {skinById} from './apariencias.js';
import {elfFrame} from './elfos-combate.js';
import {sheetForType,enemyFrame} from './bestiario.js';
// The Tom atlas is copied unchanged from the Godot project. Nearest-neighbor
// sampling keeps its original pixels; enemies and effects have their own art.
const frames={idle:[0,2,1,3,4,5,6,7,8],run:[9,10,11,12,13,14],jump:[15],hurt:[16,17],dead:[18,19,20,21,22],attack:[23,24,25,26,27]};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const abyssSword=new Image();abyssSword.src='./art/espada-abisal.png';
const spiderBossArt=new Image();spiderBossArt.src='./art/spider-boss.png';
function imagePlane(T,scene,px,size,z,detail=1,pad=0){
  const image=document.createElement('canvas');image.width=image.height=px*detail;
  const c=image.getContext('2d');c.scale(detail,detail);c.translate(pad,pad);c.imageSmoothingEnabled=false;
  const tex=new T.CanvasTexture(image);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=tex.minFilter=T.NearestFilter;tex.generateMipmaps=false;
  const mesh=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide,alphaTest:.005}));
  mesh.position.z=z;mesh.renderOrder=30+Math.round(z*10);scene.add(mesh);
  return {mesh,c,tex,px,size};
}
function place(a,x,y,facing,foot){a.mesh.scale.x=facing<0?-1:1;a.mesh.position.x=x;a.mesh.position.y=y+(foot/a.px-.5)*a.size;}
function box(c,color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h);}
function poly(c,color,points){c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
function shadow(c,x,y,w){box(c,'#19132188',x-w/2,y,w,1);box(c,'#19132150',x-w/2-2,y+1,w+4,1);}
function drawVillager(c,e,t){
  const walking=Math.abs(e.vx)>.12,step=walking?Math.floor(t*8+e.id)%2:0;
  const attacking=e.state==='strike',wind=e.state==='windup';
  shadow(c,24,42,19);
  box(c,'#211b25',16,31,7,10);box(c,'#211b25',25,31,7,10);
  box(c,'#715247',17,32,5,6+(step?1:0));box(c,'#715247',26,32,5,6+(step?0:1));
  poly(c,'#332830',[[16,17],[30,17],[34,31],[30,35],[16,35],[13,30]]);
  poly(c,'#795247',[[17,19],[29,19],[31,30],[28,33],[17,33],[15,30]]);
  box(c,'#b99a77',18,24,12,2);box(c,'#38272b',22,24,3,9);
  box(c,'#34272a',15,7,17,13);box(c,'#c99977',18,10,12,10);
  box(c,'#563b32',16,6,16,5);box(c,'#b47b5d',17,10,3,7);box(c,'#38282a',24,13,2,2);
  // Un ojo conserva su color humano; una grieta tenue anuncia la corrupción.
  box(c,'#d7ad7e',27,13,2,2);box(c,'#a9749b',29,15,2,4);
  const lift=attacking?-5:wind?-3:0;
  box(c,'#bd8d70',29,20+lift,7,4);box(c,'#37242a',35,17+lift,2,21);
  box(c,'#a99581',33,15+lift,6,3);box(c,'#bfa99a',33,12+lift,2,5);box(c,'#bfa99a',37,12+lift,2,5);
  if(e.hurt>0){c.globalAlpha=.5;box(c,'#fff1df',17,8,13,22);c.globalAlpha=1;}
}
// Draw the weapon on its own layer, behind the body. The sheath stays on
// Tom's back; swings pivot from the hand, beyond the hood.
function drawSword(c,x,y,angle,len=15,charges=0){
  if(!abyssSword.complete||!abyssSword.naturalWidth)return;
  c.save();c.translate(x,y);c.rotate(angle);
  const width=len+9,height=width*abyssSword.naturalHeight/abyssSword.naturalWidth;
  if(charges){c.shadowColor='#ca61ff';c.shadowBlur=2+charges;}
  c.drawImage(abyssSword,-5,-height/2,width,height);
  c.restore();
}
function drawCantora(c,e,t){
  const wind=e.state==='windup',strike=e.state==='strike';
  const pace=Math.floor(t*(strike?15:9)+e.id*2), walk=Math.abs(e.vx)>.15;
  const j=walk?(pace%4===1||pace%4===3?1:0):Math.floor(t*3+e.id)%3===1?1:0;
  const n=strike?3:wind?-2:0;
  const core='#654665',rim='#ab758f';
  const light=wind?'#ffd6a1':'#ff9eab', dark='#1d142a';
  shadow(c,23,42,25);
  c.save();c.translate(n, -j);
  poly(c,dark,[[7,29],[13,22],[20,21],[30,22],[36,28],[37,35],[33,39],[27,40],[24,37],[15,40],[9,38],[4,39],[7,35]]);
  poly(c,core,[[9,30],[15,25],[28,23],[33,27],[34,34],[30,36],[25,34],[18,37],[11,37],[9,34],[6,37]]);
  box(c,rim,11,28,3,3);box(c,rim,15,26,5,2);box(c,core,7,34,4,2);
  for(let i=0;i<3;i++){const k=walk?(pace+i*2)%4-2:0;box(c,dark,12+i*7+k,37,5,4);box(c,core,13+i*7+k,37,3,3);}
  const top=5;
  poly(c,dark,[[12,23],[11,top],[15,top+3],[18,top+9],[26,top+7],[30,top+8],[34,top],[36,top+4],[36,19],[33,24],[32,28],[18,30],[14,27]]);
  poly(c,core,[[13,top+2],[16,top+10],[19,top+11],[26,top+9],[32,top+11],[34,top+3],[34,19],[31,23],[30,26],[19,28],[15,25]]);
  box(c,rim,15,top+9,2,4);box(c,rim,18,top+11,7,2);box(c,rim,31,top+9,2,4);
  box(c,dark,19,21,13,4);box(c,light,20,21,4,2);box(c,light,27,21,4,2);
  poly(c,'#d4ad91',[[12,14],[14,4],[19,12],[23,3],[28,11],[34,4],[35,15],[30,17],[18,17]]);
  box(c,e.hp<=e.maxHp/2?'#ff7664':'#f5cc8f',22,10,5,3);
  poly(c,dark,[[27,27],[34,24],[40,27],[41,35],[37,40],[31,38],[28,35]]);
  poly(c,rim,[[30,28],[34,26],[39,28],[39,34],[36,38],[31,36]]);
  poly(c,core,[[32,29],[35,28],[37,30],[37,34],[35,36],[32,34]]);
  box(c,wind||e.guarded?'#ffd69d':'#e6a0bb',34,30,2,4);
  if(e.hurt>0){box(c,'#f49fbe',15,19,2,5);box(c,'#ffcee3',24,15,3,1);}
  c.restore();
  if(wind){
    const f=clamp(1-e.timer/e.windup,0,1);
    box(c,'#6c4356',15,2,18,2);box(c,light,15,2,Math.ceil(18*f),2);
    box(c,light,21,0,2,1);box(c,light,25,0,2,1);
  }
  if(strike){poly(c,'#f3a6af',[[34,24],[44,25],[47,29],[44,33],[36,35],[44,29]]);}
}
export function createActors(T,scene,sim,sprites){
  const villagers=['Villager_sprite_sheet.png','Villager2_sprite_sheet.png','Villager3_sprite_sheet.png'].map(file=>{const img=new Image();img.src='./art/villagers/'+file;return img;});
  const elves={};for(const [type,file] of [['elf-ladina','Elf_Gatuno_sprite_sheet.png'],['elf-lancera','Elf_lancer_sprite_sheet.png'],['elf-maga','Elf_mage_sprite_sheet.png']]){const img=new Image();img.src='./art/elfas/'+file;elves[type]=img;}
  const skinBooks=new Map();let hero,unarmed;
  function setSkin(id){
    const skin=skinById(id);let book=skinBooks.get(skin.id);
    if(!book){book={hero:{},unarmed:{}};
      for(const frame of ['01','03','04','05','06','07','09','10','11','13','16','17']){const img=new Image();img.src=skin.armed+frame+'.png';book.hero[frame]=img;}
      for(const frame of ['01','03','04','05','06','07','16','17']){const img=new Image();img.src=skin.unarmed+frame+'.png';book.unarmed[frame]=img;}
      skinBooks.set(skin.id,book);
    }
    hero=book.hero;unarmed=book.unarmed;
  }
  setSkin('rowena');
  let deathStarted=null;
  const player=imagePlane(T,scene,128,9.12,2.7,2,40);
  const trail=imagePlane(T,scene,128,9.12,2.45,2,40);
  const attack=imagePlane(T,scene,48,3.35,2.9);
  const shades=new Map();
  let clock=0,last=0,wasGrounded=true,land=0,launch=0,lastFacing=1,turn=0,pace=0,lastAnimId=null,animSince=0;
  function heroFrame(a,id,frame,armed){
    const c=a.c;c.clearRect(-40,-40,128,128);
    const img=armed?hero[id]:(unarmed[id]||unarmed['01']);
    if(img.complete&&img.naturalWidth){
      const count=Math.floor(img.naturalHeight/160),n=Math.max(0,Math.min(count-1,frame));
      // Copy at native resolution: resampling the tiny face into the canvas
      // makes individual eye pixels uneven before it ever reaches the screen.
      c.save();c.setTransform(1,0,0,1,0,0);
      c.drawImage(img,0,n*160,160,160,62,64,160,160);
      c.restore();
    }
    a.tex.needsUpdate=true;
  }
  function update(t,cinema,quiet=false){
    const p=sim.player,dt=Math.max(0,Math.min(.10,t-last));clock+=dt;last=t;
    const phase=cinema?.pose;
    let state=cinema?.walk?'run':p.hp<=0?'dead':p.hurt?'hurt':p.wallDir?'wall':p.attack?'attack':!p.grounded?'jump':Math.abs(p.vx)>.12?'run':'idle';
    const facing=cinema?.facing??(p.attack?p.attackDirection:p.dash?p.dashDirection:p.facing);
    if(dt){
      if(p.grounded&&!wasGrounded)land=.17;
      if(!p.grounded&&wasGrounded&&p.vy>0)launch=.15;
      if(facing!==lastFacing)turn=.09;
      wasGrounded=p.grounded;lastFacing=facing;
      pace+=dt*(cinema?.walk?2.2:Math.abs(p.vx??0))*1.77;
    }
    if(state==='dead'){if(deathStarted===null)deathStarted=clock;}else deathStarted=null;
    let id=state==='dead'?'17':state==='hurt'?'16':state==='wall'?'07':p.dash?'06':state==='jump'?(p.vy>0?'04':'05'):state==='run'?'03':'01';
    if(id!==lastAnimId){lastAnimId=id;animSince=clock;}
    let frame=0;
    const img=hero[id],count=img.naturalHeight?Math.floor(img.naturalHeight/160):1;
    if(state==='dead')frame=Math.min(count-1,Math.floor((clock-deathStarted)*8));
    else if(id==='07')frame=Math.floor((clock-animSince)*8)%count;
    else if(['04','05','06','16'].includes(id))frame=Math.min(count-1,Math.floor((clock-animSince)*10));
    else frame=Math.floor((state==='run'?pace:clock*6)%count);
    if(state==='attack'){
      id=p.attackUp?'13':p.combo===2?'10':p.combo>=3?'11':'09';
      const attackImage=hero[id],attackFrames=attackImage.naturalHeight?Math.floor(attackImage.naturalHeight/160):1;
      frame=Math.min(attackFrames-1,Math.floor(clamp(1-p.attack/p.attackDuration,0,.999)*attackFrames));
    }
    if(phase){id=phase==='raise'?'04':'01';frame=0;}
    place(player,cinema?.x??p.x,cinema?.y??p.y,facing,80);
    // The authored frames already animate the body; stretching the whole
    // plane also distorts the face and changes its proportions every frame.
    player.mesh.scale.y=1;
    land=Math.max(0,land-dt);launch=Math.max(0,launch-dt);turn=Math.max(0,turn-dt);
    const armed=p.hasSword||phase==='raise';
    heroFrame(player,id,frame,armed);
    player.mesh.material.opacity=!cinema&&p.invulnerable>0&&Math.sin(t*44)<-.34?.64:1;
    trail.mesh.visible=!!p.dash&&!cinema&&!quiet;
    if(trail.mesh.visible){place(trail,p.x-(facing||1)*.35,p.y,facing,80);heroFrame(trail,id,frame,armed);trail.mesh.material.opacity=.29;}
    attack.mesh.visible=false; // El sprite de ataque ya incluye su propio efecto.
    if(attack.mesh.visible){
      place(attack,p.x+.56*facing,p.y,facing,40);const c=attack.c;c.clearRect(0,0,48,48);
      attack.mesh.rotation.z=p.attackUp?facing*Math.PI/2:0;if(p.attackUp){attack.mesh.position.x=p.x;attack.mesh.position.y+=1.05;}
      const b=p.combo===2?7:0;
      poly(c,'#9d5adca0',[[21,9+b],[34,11+b],[43,18+b],[42,24+b],[35,33],[25,35],[34,27],[37,20+b],[31,15+b]]);
      poly(c,'#f1baff',[[30,12+b],[39,15+b],[43,19+b],[41,24+b],[36,29],[38,23+b],[38,19+b]]);
      box(c,'#f5d7ff',42,18+b,3,2);box(c,'#b672d4',35,12+b,2,1);attack.tex.needsUpdate=true;
    }
    for(const [e,a] of shades)if(!sim.enemies.includes(e)){a.dispose();shades.delete(e);}
    for(const e of sim.enemies){
      let a=shades.get(e);
      if(e.active===false||e.hp<=0||Math.abs(e.x-p.x)>27){if(a)a.mesh.visible=false;continue;}
      const sheet=sheetForType(e.type);
      if(!a){
        if(sheet)a=sprites.actor(scene,sheet,2.4,54);
        else if(e.type==='curator'||e.type==='villager'||e.type==='spider-boss'||elves[e.type]){
          a=e.type==='spider-boss'?imagePlane(T,scene,398,5.2,2.4):e.type==='elf-maga'?imagePlane(T,scene,120,4.8,2.4):elves[e.type]?imagePlane(T,scene,90,4.0,2.4):e.type==='villager'?imagePlane(T,scene,90,3.75,2.4):imagePlane(T,scene,48,2.86,2.4);
          a.dispose=()=>{scene.remove(a.mesh);a.mesh.geometry.dispose();a.mesh.material.dispose();a.tex.dispose();};
        }else continue;
        shades.set(e,a);
      }
      if(sheet)a.pose(e.x,e.y,e.facing,enemyFrame(e,sim.time),(e.hurt>0&&!quiet) ? .76 : 1);
      else if(e.type==='spider-boss'){
        const progress=clamp(1-e.timer/(e.stateDuration||1),0,.999);
        const frame=e.hurt>0&&!quiet?21:e.state==='windup'?6+Math.floor(progress*3):e.state==='strike'?9+Math.floor(progress*2):e.state==='recovery'?11+Math.floor(progress*2):Math.floor(clock*5)%6;
        const feet=[282,281,278,273,273,282,376,386,398,388,388,376,362,360,353,350,316,309,306,282,281,281];
        a.c.clearRect(0,0,398,398);a.mesh.visible=spiderBossArt.complete&&!!spiderBossArt.naturalWidth;
        if(a.mesh.visible){place(a,e.x,e.y,1,feet[frame]);a.c.drawImage(spiderBossArt,frame*334,0,334,398,32,0,334,398);a.tex.needsUpdate=true;}
      }else if(elves[e.type]){
        const img=elves[e.type],mage=e.type==='elf-maga',lancer=e.type==='elf-lancera',cell=mage?120:90,cols=mage?6:lancer?6:5;
        const frame=elfFrame(e,clock);
        a.c.clearRect(0,0,cell,cell);a.mesh.visible=img.complete&&!!img.naturalWidth;
        if(a.mesh.visible){place(a,e.x,e.y,e.facing,mage?80:64);a.c.drawImage(img,(frame%cols)*cell,Math.floor(frame/cols)*cell,cell,cell,0,0,cell,cell);if(e.hurt>0&&!quiet){a.c.globalCompositeOperation='source-atop';a.c.fillStyle='rgba(255,255,255,.65)';a.c.fillRect(0,0,cell,cell);a.c.globalCompositeOperation='source-over';}a.tex.needsUpdate=true;}
      }else if(e.type==='villager'){
        const style=Math.max(0,Math.min(2,e.style|0)),img=villagers[style],idle=style===0?8:7,attack=style===0?16:15;
        let frame;
        if(e.state==='windup')frame=attack+(style===0?Math.min(1,Math.floor(2*(1-e.timer/(e.stateDuration||1)))):0);
        else if(e.state==='strike')frame=attack+(style===0?2:1);
        else if(e.state==='recovery'&&e.timer>e.recovery-.25)frame=attack+(style===0?3:2)+Math.min(1,Math.floor((e.recovery-e.timer)*8));
        else if(Math.abs(e.vx)>.12&&(e.state==='chase'||e.state==='idle'))frame=idle+Math.floor(Math.abs(e.walkTravel)*8/.9)%8;
        else frame=Math.floor(clock*6+e.id)%idle;
        a.c.clearRect(0,0,90,90);a.mesh.visible=img.complete&&!!img.naturalWidth;
        if(a.mesh.visible){frame=Math.min(Math.floor(img.naturalWidth/90)-1,Math.max(0,frame));place(a,e.x,e.y,e.facing,64);a.c.drawImage(img,frame*90,0,90,90,0,0,90,90);if(e.hurt>0&&!quiet){a.c.globalCompositeOperation='source-atop';a.c.fillStyle='rgba(255,255,255,.65)';a.c.fillRect(0,0,90,90);a.c.globalCompositeOperation='source-over';}a.tex.needsUpdate=true;}
      }else{a.mesh.visible=true;place(a,e.x,e.y,e.facing,42);a.c.clearRect(0,0,48,48);drawCantora(a.c,e,clock);a.tex.needsUpdate=true;}
    }
  }
  return {update,setSkin};
}
