// Cada apariencia declara sus atlas armados y desarmados. Los atlas usan la
// cuadrícula de 160 px de Rowena; los nuevos sprites se adaptan al incorporarlos.
export const defaultSkin='rowena';
export const skins=Object.freeze([
 {id:'rowena',name:'Rowena',subtitle:'Apariencia original',description:'La apariencia con la que Rowena comienza su viaje.',preview:'./art/skins/rowena.webp',armed:'./art/soph/',unarmed:'./art/soph-sin-espada/'},
 {id:'maki',name:'Maki',subtitle:'Apariencia alternativa',description:'Una viajera de cuernos y cabello castaño, lista para explorar el Abismo.',preview:'./art/skins/maki.webp',armed:'./art/skins/maki/armed/',unarmed:'./art/skins/maki/unarmed/'},
 {id:'rubia',name:'Aventurera rubia',subtitle:'Apariencia alternativa',description:'Una nueva apariencia para Rowena, con cabello rubio y ropa azul.',preview:'./art/skins/rubia.webp',armed:'./art/skins/rubia/armed/',unarmed:'./art/skins/rubia/unarmed/'},
 {id:'kennedy',name:'Agente Kennedy',subtitle:'Apariencia alternativa',description:'Una apariencia de agente con ataques cuerpo a cuerpo de hacha.',preview:'./art/skins/kennedy.webp',armed:'./art/skins/kennedy/armed/',unarmed:'./art/skins/kennedy/unarmed/'},
 {id:'agent-red',name:'Agente Red',subtitle:'Apariencia alternativa',description:'Una apariencia de agente con ataques cuerpo a cuerpo de hacha.',preview:'./art/skins/agent-red.webp',armed:'./art/skins/agent-red/armed/',unarmed:'./art/skins/agent-red/unarmed/'},
 {id:'andy',name:'Andy',subtitle:'Apariencia alternativa',description:'Una aventurera de orejas de conejo y espada.',preview:'./art/skins/andy.webp',armed:'./art/skins/andy/armed/',unarmed:'./art/skins/andy/unarmed/'},
 {id:'caballero',name:'El Caballero',subtitle:'Apariencia alternativa',description:'Una pequeña figura enmascarada con su aguijón.',preview:'./art/skins/caballero.webp',armed:'./art/skins/caballero/armed/',unarmed:'./art/skins/caballero/unarmed/'},
 {id:'sudadera-rosa',name:'Sudadera rosa',subtitle:'Apariencia alternativa',description:'Una versión de Rowena con una sudadera rosa.',preview:'./art/skins/sudadera-rosa.webp',armed:'./art/skins/sudadera-rosa/armed/',unarmed:'./art/skins/sudadera-rosa/unarmed/'},
 {id:'turquesa',name:'Trenzas turquesa',subtitle:'Apariencia alternativa',description:'Una viajera de trenzas turquesa y atuendo amarillo.',preview:'./art/skins/turquesa.webp',armed:'./art/skins/turquesa/armed/',unarmed:'./art/skins/turquesa/unarmed/'},
]);
export function resolveSkin(id,unlocked){return unlocked&&skins.some(s=>s.id===id)?id:defaultSkin;}
export function skinById(id){return skins.find(s=>s.id===id)||skins[0];}
export function skinMarkup(unlocked,selected,equipped){
 const s=skinById(selected),cards=skins.map(v=>'<button type="button" class="skin-card" data-skin="'+v.id+'" aria-pressed="'+(v.id===s.id)+'" '+(!unlocked?'disabled':'')+'><span class="skin-image"><img src="'+v.preview+'" alt=""></span><span><strong>'+v.name+'</strong><small>'+(v.id===equipped?'Equipada':v.subtitle)+'</small></span></button>').join('');
 return '<section class="skin-leaf"><div class="skin-intro"><span class="skin-crest" aria-hidden="true">✧</span><div><p class="skin-kicker">VESTIDOR DE LA VIAJERA</p><h3>Apariencias de Rowena</h3><p>'+(unlocked?'Elige cómo quieres viajar. La apariencia se guarda en este perfil.':'Derrota al Guardián del Eclipse para desbloquear las apariencias.')+'</p></div></div><div class="skin-layout"><div class="skin-list" aria-label="Apariencias disponibles">'+cards+'</div><div class="skin-detail"><h3>'+s.name+'</h3><p>'+s.description+'</p><small>'+(unlocked?'Aquí aparecerán las apariencias que consigas.':'El vestidor está cerrado hasta vencer al primer jefe.')+'</small></div></div></section>';
}
