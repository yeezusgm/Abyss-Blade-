// A single looping track follows the initial forest, independently of effects.
export function forestAmbience(track){
 track.loop=true;track.preload='none';track.volume=0;
 let level=0,wanted=false,pending=false,blocked=false;
 function start(){
  if(!wanted||blocked||pending||!track.paused)return;
  pending=true;
  const result=track.play();
  if(result&&typeof result.then==='function')result.then(()=>{pending=false;if(!wanted)track.pause();},()=>{pending=false;blocked=true;});
  else pending=false;
 }
 return {
  update(active,volume,dt){
   wanted=!!active&&volume>0;
   const target=wanted?Math.min(1,Math.max(0,volume))*.42:0;
   level+=Math.max(-dt*.7,Math.min(dt*.7,target-level));
   level=Math.min(1,Math.max(0,level));track.volume=level;
   if(wanted)start();else if(level<=.001){track.volume=0;track.pause();}
  },
  unlock(){blocked=false;start();}
 };
}
