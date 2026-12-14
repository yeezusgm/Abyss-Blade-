// Each witness offers part of the story; conversations may be found in any order.
export const witnesses=Object.freeze([
 {id:'otter',name:'Otter',where:'Campamento de Otter',clue:'Habla con Otter en su campamento, cerca de la Forja de la Raíz.'},
 {id:'iria',name:'Iria',where:'Umbral de la Raíz',clue:'Busca a Iria junto al Umbral de la Raíz y pregúntale por el bosque.'},
 {id:'elian',name:'Elián',where:'Galería de la Bruma',clue:'Encuentra a Elián en la Galería de la Bruma; conserva fragmentos de los mapas antiguos.'},
 {id:'sira',name:'Sira',where:'Umbral del Vivero',clue:'Busca a Sira en el Marjal de la Peste, cerca del vivero.'},
]);
export function restoreWitnesses(data){return new Set(witnesses.filter(w=>Array.isArray(data)&&data.includes(w.id)).map(w=>w.id));}
export function witnessLines(id,{won=false}={}){
 const lines={
  otter:[
   'OTTER — Esa espada... Hace años que no veía su luz fuera del santuario. ¿Fuiste tú quien la tomó?',
   'ROWENA — Al tocarla, el bosque cambió. El Eco dice que debo seguir adelante, pero todavía no entiendo qué hice.',
   'OTTER — Mi madre decía que la espada no creó el Abismo. Era un cerrojo, o quizá una llave. Cada viajero cuenta la historia de una forma.',
   'ROWENA — ¿Y si abrirlo fue culpa mía?',
   'OTTER — No cargues con una historia que aún no conoces. Iria, la jardinera del Umbral, recuerda cómo era este bosque antes de que las campanas callaran.',
   ...(won?['OTTER — Si ya venciste al guardián, escucha también a quienes viven más allá. No todos los que siguen allí son parte de la oscuridad.']:['OTTER — Las estatuas unen refugios antiguos. Despiértalas y podrás regresar a preguntar lo que necesites.'])
  ],
  iria:[
   'IRIA — Antes de que llegaras, las raíces crecían alrededor del santuario sin tocar la piedra. Ahora buscan cualquier grieta.',
   'ROWENA — La espada estaba allí. Desde que la tomé, el canto del bosque desapareció.',
   'IRIA — Entonces aún recuerdas el canto. Hay quienes olvidaron hasta el nombre de las personas que amaban; otros solo tienen miedo de olvidarlo.',
   'ROWENA — ¿La oscuridad se los arrebató?',
   'IRIA — No lo sé. El cambio comenzó antes de que la espada despertara. Mira mis semillas: algunas resisten, aunque sus hojas se hayan oscurecido.',
   'IRIA — Sigue el agua hacia las cisternas. Elián, en la Galería de la Bruma, dibujaba los caminos cuando todavía conducían a hogares.'
  ],
  elian:[
   'ELIÁN — Reconozco el brillo de tu espada. Los mapas antiguos marcan su santuario como un lugar de custodia, no como una tumba.',
   'ROWENA — Otter escuchó que era una llave. Iria dice que todo empezó antes de que yo la encontrara.',
   'ELIÁN — Ambas cosas podrían ser ciertas. Las rutas al Archivo se dividieron entre campanas y huesos; sus sellos no escondían un tesoro, protegían una entrada.',
   'ROWENA — El guardián protege esa entrada. ¿De qué?',
   'ELIÁN — Mis páginas no lo dicen. Solo queda una nota: «que el agua lleve la memoria cuando las voces no puedan».',
   'ELIÁN — Si cruzas el Observatorio, busca a Sira cerca del vivero. Ella atiende a quienes aún viven en el Marjal.'
  ],
  sira:[
   'SIRA — No te acerques demasiado a la salmuera. Las costras parecen piedra, pero el agua sigue moviéndose debajo.',
   'ROWENA — Elian me habló de ti. Quiero comprender qué pasó más allá del Observatorio.',
   'SIRA — Cerramos compuertas para contener la peste. Creímos que bastaría con separar a los enfermos; después dejaron de llegar noticias de la aldea.',
   'ROWENA — He tenido que luchar contra gente que aún parecía recordar.',
   'SIRA — Algunos todavía recuerdan. La rabia y el miedo no son prueba de que ya estén perdidos. Por eso sigo preparando remedios.',
   'ROWENA — Entonces devolver la espada no basta para reparar todo lo que ocurrió.',
   'SIRA — Tal vez no. Pero abrir las aguas y escuchar a quienes quedan puede ser un comienzo. En la aldea, busca lo que sus habitantes conservaron.'
  ]
 };
 return lines[id]??[];
}
export function witnessProgress(seen){const done=witnesses.filter(w=>seen.has(w.id));return {done:done.length,total:witnesses.length,missing:witnesses.filter(w=>!seen.has(w.id))};}
