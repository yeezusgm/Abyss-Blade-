const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export const times=Object.freeze({intro:1.30,windup:.72,strike:.62,recover:.75});
export function observatory(offset=0){
 const left=466.7+offset,right=479.75+offset;
 return Object.freeze({left,right,trigger:left+.72,entry:left+1.05,center:(left+right)/2,
  x:473.85+offset,floor:.28,core:2.3,sky:5.95,staffReach:2.9});
}
export function arenaView(arena,aspect,short=false){
 const height=Math.max(short?11.6:10.4,(arena.right-arena.left+1.8)/Math.max(.1,aspect));
 return {x:arena.center,y:arena.floor+Math.min(height*(short?.235:.255),3.15),width:height*aspect,height};
}
export function ritual(offset=0){
 const arena=observatory(offset),b={};
 const locked=()=>!b.won&&b.phase!=='quiet';
 function reset(won=false){Object.assign(b,{won,phase:won?'won':'quiet',t:0,x:arena.x,y:arena.floor,clock:0,
  charges:0,hp:30,maxHp:30,hand:-1,attackKind:'side',flash:0,lastHit:-1,hit:false,waveSpawned:false,waves:[],pause:times.recover});}
 reset();
 function phase(name){b.phase=name;b.t=0;}
 function tick(dt,p,damage,signal=()=>{}){
  if(b.won||p.hp<=0)return;
  if(b.phase==='quiet'){
   if(p.x<arena.trigger||p.x>arena.right+.5||p.y<arena.floor-.6)return;
   phase('intro');signal('seal');
  }
  const half=(p.width||.6)/2,lo=arena.left+half,hi=arena.right-half;
  if(p.x<=lo){p.x=lo;if(p.vx<0)p.vx=0;}else if(p.x>=hi){p.x=hi;if(p.vx>0)p.vx=0;}
  b.t+=dt;b.clock+=dt;b.flash=Math.max(0,b.flash-dt);
  // Shockwaves continue across the arena even after the boss begins another action.
  for(const wave of b.waves){
   const old=wave.x;wave.x+=wave.dir*4.5*dt;
   const radius=(p.width||.6)/2+.23;
   if(!wave.hit && p.x>=Math.min(old,wave.x)-radius && p.x<=Math.max(old,wave.x)+radius && p.y<arena.floor+2.65 && p.y+(p.height||1.25)>arena.floor){
    wave.hit=true;if(!p.dash)damage(1,wave.dir);
   }
  }
  b.waves=b.waves.filter(w=>w.x>arena.left-.6&&w.x<arena.right+.6);
  // One hit per swing, even when the active animation spans many frames.
  if(b.phase!=='intro'&&p.attackPhase==='active'&&p.swingId!=null&&p.swingId!==b.lastHit){
   const dx=b.x-p.x,near=Math.abs(dx)<3.4+(p.mods?.reach||0);
   const facing=p.attackUp||Math.abs(dx)<.65||dx*(p.attackDirection||p.facing||1)>0;
   const vertical=p.y<arena.floor+3.1&&p.y+(p.height||1.25)>arena.floor+.1;
   if(near&&facing&&vertical){
    b.lastHit=p.swingId;b.hp=Math.max(0,b.hp-Math.max(1,p.damage||1));b.flash=.14;signal('bossHit',{x:p.x,y:p.y+.8});
    if(b.hp===0){b.won=true;phase('won');signal('win');return;}
   }
  }
  switch(b.phase){
   case 'intro':if(b.t>=times.intro){b.pause=times.recover;phase('recover');}break;
   case 'recover':if(b.t>=b.pause){b.attackKind=Math.random()<.34?'slam':'side';b.hand=Math.random()<.5?-1:1;b.hit=false;b.waveSpawned=false;phase('windup');signal('raise');}break;
   case 'windup':if(b.t>=times.windup){phase('strike');}break;
   case 'strike':{
    const x=b.x+b.hand*2.9,slam=b.attackKind==='slam';
    if(!b.waveSpawned&&b.t>=.10){
     b.waveSpawned=true;
     if(slam){
      for(const side of [-1,1]){const px=b.x+side*2.9;b.waves.push({x:px,dir:-1,hit:false},{x:px,dir:1,hit:false});signal('slam',{x:px,y:arena.floor});}
     }
    }
    const fist=slam?(Math.abs(p.x-(b.x-2.9))<Math.abs(p.x-(b.x+2.9))?b.x-2.9:b.x+2.9):x;
    if(!b.hit&&b.t>=.10&&b.t<=.38&&Math.abs(p.x-fist)<1.15+(p.width||.6)/2&&p.y<arena.floor+1.20&&!p.dash){b.hit=!!damage(1,Math.sign(fist-b.x)||b.hand);}
    if(b.t>=times.strike){b.pause=times.recover+Math.random()*.25;phase('recover');}
    break;
   }
  }
 }
 return {b,arena,tick,reset,get locked(){return locked();}};
}
export function mageCel(b,idleClock=0){
 if(b.phase==='windup')return b.attackKind==='slam'?7+Math.min(2,Math.floor(b.t/times.windup*3)):b.hand<0?14+Math.min(2,Math.floor(b.t/times.windup*3)):30+Math.min(2,Math.floor(b.t/times.windup*3));
 if(b.phase==='strike')return (b.attackKind==='slam'?10:b.hand<0?17:33)+Math.min(5,Math.floor(b.t/times.strike*6));
 return Math.floor((b.phase==='quiet'?idleClock:b.clock)*5)%7;
}
