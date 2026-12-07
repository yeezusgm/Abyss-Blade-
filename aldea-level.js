// Una comunidad que todavía conserva restos de su vida anterior al Abismo.
export function makeVillage(start){
 const y=1.23, at=(x,dy=0)=>({x:start+x,y:y+dy});
 const floor=(a,b)=>({x:start+a,y:y-3,w:b-a,h:3,kind:'ruin'});
 const ledge=(a,w,h)=>({x:start+a,y:y+h-.24,w,h:.24,oneWay:true,kind:'ruin'});
 const gate=(id,x)=>({x:start+x,y:-16,w:.65,h:36,kind:'ruin',gateId:id});
 const villager=(id,x,a,b,hp=5,style=0)=>({id:'aldea-'+id,type:'villager',style,...at(x),left:start+a,right:start+b,hp,awareness:4.2,windup:.68,recovery:.95});
 const runeNames={hogar:'Hogar',campana:'Campana',espiga:'Espiga',memoria:'Memoria'};
 const switchAt=(id,x,h,icon)=>({id,name:runeNames[id],icon,...at(x,h)});
 return {
  start,end:start+148,
  platforms:[floor(0,148),gate('aldea-entrada',0),gate('aldea-puerta',43),gate('aldea-santuario',82),{x:start+147.3,y:-16,w:.7,h:40,kind:'ruin'},
   ledge(8,3.8,1.55),ledge(12.5,3.6,3.1),ledge(17,3.8,4.65),ledge(22,3.7,3.15),ledge(26,3.5,1.6),
   ledge(34,3.2,1.55),ledge(38,3.4,3.1),
   ledge(48,3.5,1.55),ledge(52.5,3.7,3.1),ledge(57,3.4,4.65),ledge(61.5,3.5,3.1),ledge(66,3.5,1.55),
   ledge(72,3.2,1.55),ledge(76,3.5,3.1),ledge(86,3.8,1.55),ledge(91,3.6,3.1),ledge(96,3.5,4.65),
   ledge(104,3.8,1.55),ledge(108.5,3.6,3.1),ledge(113,3.6,4.65),ledge(118,3.5,3.1),ledge(122.5,3.5,1.55),ledge(130,3.8,1.55),ledge(134.5,3.6,3.1),ledge(139,3.5,4.65)],
  hazards:[{id:'aldea-espinas-1',x:start+20,y:y-.12,w:2.1,h:.42,kind:'forest-spikes'},{id:'aldea-espinas-2',x:start+58,y:y-.12,w:2.15,h:.42,kind:'forest-spikes'},{id:'aldea-espinas-3',x:start+115,y:y-.12,w:2.2,h:.42,kind:'forest-spikes'},{id:'aldea-espinas-4',x:start+136,y:y-.12,w:2,h:.42,kind:'forest-spikes'}],
  enemies:[villager('horquero',11,9,15,5,1),villager('guardia',24,23,29,6,0),villager('vigia',35,32,38,5,2),villager('cazador',49,46,52,6,0),villager('campanero',63,61,67,5,1),villager('custodio',74,71,78,7,2),villager('ultimo',93,89,98,7,0),villager('molinero',105,102,109,6,2),villager('labrador',113,110,114,6,1),villager('ermitaño',123,120,127,7,0),villager('rondador',132,129,135,7,2),villager('vigilante',142,139,146,7,1)],
  stations:[{id:'aldea-entrada',name:'Umbral de la Aldea',...at(3.2)},{id:'aldea-plaza',name:'Plaza de la Campana',...at(46)}],
  puzzles:[
   {id:'aldea-puerta',name:'La puerta de los hogares',gateId:'aldea-puerta',clue:{...at(6.2),lines:['INSCRIPCIÓN — Donde nace la lumbre, allí se abre el camino.','ROWENA — Primero el hogar. Después, la campana.']},switches:[switchAt('hogar',18.8,4.65,'♨'),switchAt('campana',35.1,1.55,'♢')],order:['hogar','campana']},
   {id:'aldea-santuario',name:'El juramento de la aldea',gateId:'aldea-santuario',clue:{...at(46.9),lines:['INSCRIPCIÓN — Quien cuida la cosecha recuerda a los que partieron.','ROWENA — La espiga primero. La memoria después.']},switches:[switchAt('espiga',58.2,4.65,'✣'),switchAt('memoria',77.2,3.1,'◇')],order:['espiga','memoria']}
  ],
  tasks:[{id:'diario',name:'Diario del pueblo',title:'Las voces que quedan',...at(13.7,3.1),reward:16,description:'Busca el diario abandonado en los tejados de la entrada.'},{id:'retrato',name:'Retrato familiar',title:'Un hogar en la niebla',...at(92.5,3.1),reward:24,description:'Encuentra el retrato oculto en las alturas, más allá de la plaza.'}],
  echoes:[{id:'aldea-memoria',...at(51.5),lines:['EL ECO — No todos se entregaron al Abismo. Algunos todavía recuerdan sus nombres.','ROWENA — Entonces aún queda algo por salvar.']}],
  pickups:[{id:'aldea-manzana-1',type:'apple',...at(28,.45)},{id:'aldea-manzana-2',type:'apple',...at(67,.45)},{id:'aldea-cristal',type:'crystal',...at(97.4,5.1)}],
  tutorials:[{x:start,text:'Aldea de las Cenizas · Los habitantes aún conservan parte de su humanidad. Cuidado con sus herramientas.'},{x:start+6,text:'Lee la inscripción y busca las señales por los tejados para abrir la puerta.'},{x:start+46,text:'La plaza conserva otro juramento. Explora sus alturas y encuentra las señales.'}],
  exit:at(143.5)
 };
}
