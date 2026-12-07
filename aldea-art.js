// Arquitectura propia de la aldea: madera, faroles y señales del Abismo.
export function createVillageArt(T,scene,village){
 const group=new T.Group();group.name='Aldea de las Cenizas';scene.add(group);
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')];};
 const texture=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;return t;};
 const plane=(map,w,h,z,order)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}));m.position.z=z;m.renderOrder=order;group.add(m);return m;};
 const [sky,c]=canvas(512,256);const grad=c.createLinearGradient(0,0,0,256);grad.addColorStop(0,'#332839');grad.addColorStop(.48,'#82605a');grad.addColorStop(1,'#211d2b');c.fillStyle=grad;c.fillRect(0,0,512,256);
 c.fillStyle='#c79667';c.fillRect(326,28,25,25);c.fillStyle='#72555a';for(let x=0;x<512;x+=48){const h=35+(x*13%62);c.fillRect(x,164-h,27,h);c.beginPath();c.moveTo(x-6,164-h);c.lineTo(x+14,140-h);c.lineTo(x+34,164-h);c.fill();}
 c.fillStyle='#30283a';c.beginPath();c.moveTo(0,174);for(let x=0;x<=512;x+=32)c.lineTo(x,152+(x*17%37));c.lineTo(512,256);c.lineTo(0,256);c.fill();
 const backdrop=plane(texture(sky),1,1,-8.0,-44);
 let painted=false,aspect=3;
 new T.TextureLoader().load('./art/fondos/aldea-cenizas.webp',tx=>{
  tx.colorSpace=T.SRGBColorSpace;tx.magFilter=tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;
  aspect=tx.image.width/tx.image.height;backdrop.material.map=tx;backdrop.material.needsUpdate=true;painted=true;
 });
 function house(variant){const [img,g]=canvas(112,96);const rect=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h);};
  rect('#241923',12,35,87,58);rect('#655046',16,38,79,51);rect('#3a292b',16,48,79,4);rect('#3a292b',16,69,79,4);
  for(let x=20;x<95;x+=18)rect('#3a292b',x,38,3,51);
  g.fillStyle=variant?'#49323b':'#5a3935';g.beginPath();g.moveTo(4,37);g.lineTo(55,6);g.lineTo(108,37);g.lineTo(101,43);g.lineTo(55,19);g.lineTo(11,43);g.closePath();g.fill();
  rect('#291f2b',45,56,22,33);rect('#9b745b',48,59,16,30);rect('#33232b',55,59,2,30);rect('#dbbb82',61,74,2,2);
  for(const x of [22,76]){rect('#291f2b',x,51,14,15);rect('#d1965f',x+2,53,10,11);rect('#483139',x+6,53,2,11);rect('#483139',x+2,57,10,2);}
  rect('#332833',77,9,12,19);rect('#9b7364',79,11,8,3);if(variant){rect('#8a5268',15,40,4,20);rect('#5b394b',19,45,4,18);rect('#bc7790',16,42,2,4);}return texture(img);}
 const maps=[house(0),house(1)],houses=[];
 for(const [i,x] of [10,29,55,70,91].entries()){const w=i%2?8:7,h=w*96/112,m=plane(maps[i%2],w,h,-3.5,-35);m.position.set(village.start+x,1.23+h/2,-3.5);houses.push(m);}
 const [lamp,l]=canvas(18,38);l.fillStyle='#37252a';l.fillRect(7,14,4,24);l.fillStyle='#a56b49';l.fillRect(3,10,12,7);l.fillStyle='#ffd38a';l.fillRect(5,5,8,9);l.fillStyle='#fa9e52';l.fillRect(7,2,4,8);const lm=texture(lamp),lights=[];
 for(const x of [5,22,47,68,87,108,126,145]){const m=plane(lm,.55,1.2,-.35,2);m.position.set(village.start+x,1.83,-.35);lights.push(m);}
 return {update(t,cx,cy,vw,vh){const active=cx>village.start-vw&&cx<village.end+vw;group.visible=active;if(!active)return;const fade=Math.max(0,Math.min(1,(cx-village.start+3)/8));backdrop.position.set(cx,cy,-8);backdrop.scale.set(vw*1.08,vh*1.1,1);backdrop.material.opacity=fade;
  if(painted){const map=backdrop.material.map,u=Math.min(1,vw*1.08/(vh*1.1*aspect)),p=Math.max(0,Math.min(1,(cx-village.start)/(village.end-village.start)));map.repeat.set(u,1);map.offset.set((1-u)*p,0);map.updateMatrix();}
  for(const m of houses){m.visible=!painted;m.material.opacity=fade;}for(const [i,m] of lights.entries())m.material.opacity=fade*(.84+.16*Math.sin(t*3+i));}};
}
