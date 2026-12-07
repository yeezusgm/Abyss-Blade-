import {mageCel} from './ritual.js';
import {makeObservatory} from './observatory-art.js';
export function paintRitual(T,scene,fight){
 const {b,arena:a}=fight,loader=new T.TextureLoader();
 function load(path){const t=loader.load(path);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.repeat.set(1/8,1/8);return t;}
 const normal=load('./art/guardian/guardian.webp'),flash=load('./art/guardian/golpe.webp');
 const mesh=new T.Mesh(new T.PlaneGeometry(8.6,8.0),new T.MeshBasicMaterial({map:normal,transparent:true,depthWrite:false,alphaTest:.01,side:T.DoubleSide}));
 mesh.position.set(a.x,a.floor+2.42,2);mesh.renderOrder=18;mesh.visible=false;scene.add(mesh);
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=32;
 const c=canvas.getContext('2d'),g=c.createRadialGradient(64,16,2,64,16,62);g.addColorStop(0,'rgba(255,210,138,.8)');g.addColorStop(.5,'rgba(255,115,65,.45)');g.addColorStop(1,'rgba(255,75,40,0)');c.fillStyle=g;c.fillRect(0,0,128,32);
 const tex=new T.CanvasTexture(canvas),warning=new T.Mesh(new T.PlaneGeometry(2.6,.38),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}));warning.renderOrder=20;warning.position.z=2.1;warning.visible=false;scene.add(warning);
 const warning2=new T.Mesh(warning.geometry,warning.material.clone());warning2.renderOrder=20;warning2.visible=false;scene.add(warning2);
 const wc=document.createElement('canvas');wc.width=64;wc.height=192;
 const wctx=wc.getContext('2d');const glow=wctx.createLinearGradient(0,0,64,0);
 glow.addColorStop(0,'rgba(133,51,194,0)');glow.addColorStop(.3,'rgba(171,84,224,.62)');glow.addColorStop(.5,'rgba(255,225,255,.95)');glow.addColorStop(.7,'rgba(171,84,224,.62)');glow.addColorStop(1,'rgba(133,51,194,0)');
 wctx.fillStyle=glow;wctx.beginPath();wctx.moveTo(30,0);wctx.lineTo(50,64);wctx.lineTo(58,160);wctx.lineTo(48,190);wctx.lineTo(12,190);wctx.lineTo(5,160);wctx.lineTo(15,64);wctx.closePath();wctx.fill();
 const waveTex=new T.CanvasTexture(wc),waveMeshes=Array.from({length:8},()=>{const m=new T.Mesh(new T.PlaneGeometry(.75,2.85),new T.MeshBasicMaterial({map:waveTex,transparent:true,depthWrite:false,side:T.DoubleSide}));m.visible=false;m.renderOrder=21;scene.add(m);return m;});
 const setRoom=makeObservatory(T,scene,a);
 return function update(elapsed,playerX,showWorld,quiet){
  const near=showWorld&&playerX>a.left-25&&playerX<a.right+18;setRoom(near,fight.locked,b.clock,quiet);
  mesh.visible=near&&!b.won&&!!normal.image?.width;warning.visible=false;warning2.visible=false;
  waveMeshes.forEach((m,i)=>{const w=b.waves[i];m.visible=near&&!b.won&&!!w;if(m.visible)m.position.set(w.x,a.floor+1.4,2.1);});
  if(!mesh.visible)return;
  const frame=mageCel(b,elapsed);for(const t of [normal,flash])t.offset.set(frame%8/8,1-(1+Math.floor(frame/8))/8);
  mesh.material.map=b.flash>0&&flash.image?.width?flash:normal;
  if(b.phase==='windup'){warning.visible=true;warning.position.set(a.x+(b.attackKind==='slam'?-1:b.hand)*2.9,a.floor+.08,2.1);warning.material.opacity=.45+.5*Math.min(1,b.t);if(b.attackKind==='slam'){warning2.visible=true;warning2.position.set(a.x+2.9,a.floor+.08,2.1);warning2.material.opacity=warning.material.opacity;}}
 };
}
