// Índices del sprite original: preparación, contacto y recuperación de cada arma.
export const elfCombat={
 'elf-ladina':{idle:5,wind:12,hit:13,recover:[14,15,16]},
 'elf-lancera':{idle:6,wind:17,hit:18,recover:[19,20,21,22]},
 'elf-maga':{idle:6,wind:19,hit:20,recover:[21,22]},
};
export function elfFrame(e,clock){
 const a=elfCombat[e.type];if(!a)return 0;
 if(e.state==='windup')return a.wind;
 if(e.state==='strike')return a.hit;
 if(e.state==='recovery'){
  const elapsed=Math.max(0,(e.stateDuration||e.recovery)-e.timer);
  if(elapsed<a.recover.length*.09)return a.recover[Math.min(a.recover.length-1,Math.floor(elapsed/.09))];
 }
 if(Math.abs(e.vx)>.12&&(e.state==='chase'||e.state==='idle'))return a.idle+Math.floor(Math.abs(e.walkTravel)*6/.9)%6;
 return Math.floor(clock*6+e.id)%a.idle;
}
