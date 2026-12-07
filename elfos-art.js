export function createElfArt(T,scene,area){
 const group=new T.Group();scene.add(group);const loader=new T.TextureLoader();let aspect=3,ready=false;
 const mat=new T.MeshBasicMaterial({color:0x34455a,transparent:true,depthWrite:false,side:T.DoubleSide});
 const sky=new T.Mesh(new T.PlaneGeometry(1,1),mat);sky.renderOrder=-43;sky.position.z=-7.9;group.add(sky);
 loader.load('./art/fondos/jardines-elficos.webp',tx=>{tx.colorSpace=T.SRGBColorSpace;tx.magFilter=tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;aspect=tx.image.width/tx.image.height;mat.map=tx;mat.color.setHex(0xffffff);mat.needsUpdate=true;ready=true;});
 return {update(t,cx,cy,vw,vh){group.visible=cx>area.start-vw&&cx<area.end+vw;if(!group.visible)return;sky.position.set(cx,cy,-7.9);sky.scale.set(vw*1.08,vh*1.1,1);mat.opacity=Math.max(0,Math.min(1,(cx-area.start+2)/9));if(ready){const u=Math.min(1,vw*1.08/(vh*1.1*aspect)),p=Math.max(0,Math.min(1,(cx-area.start)/(area.end-area.start)));mat.map.repeat.set(u,1);mat.map.offset.set((1-u)*p,0);mat.map.updateMatrix();}}};
}
