/* Visores 3D de la marca (three.js local). */
THREE.ColorManagement.legacyMode=false;
const QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
function estudio(r){ const s=new THREE.Scene(), P=new THREE.PMREMGenerator(r); s.background=new THREE.Color('#8d93a3'); const luz=(x,y,z,w,h,i)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i),side:THREE.DoubleSide})); m.position.set(x,y,z); m.lookAt(0,0,0); s.add(m) }; luz(0,9,3,14,8,2.2); luz(-9,2,6,5,12,1.7); luz(10,1,4,3,12,1.2); luz(0,-8,2,14,8,.4); const t=P.fromScene(s,.03).texture; P.dispose(); return t; }
class Visor{
  constructor(caja,{fondo='#EEF0F4',cam=[0,0,300],fov=26,giro=.5,pisa=true}={}){
    this.caja=caja; const r=this.r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}); r.outputEncoding=THREE.sRGBEncoding; r.setPixelRatio(Math.min(devicePixelRatio||1,2)); r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFSoftShadowMap; caja.prepend(r.domElement);
    this.e=new THREE.Scene(); this.e.environment=estudio(r); this.c=new THREE.PerspectiveCamera(fov,1,1,6000); this.c.position.set(...cam); this.base=cam; this.k=1;
    this.e.add(new THREE.AmbientLight('#fff',.36)); const l=this.l=new THREE.DirectionalLight('#fff',.5); l.position.set(-90,160,190); l.castShadow=true; l.shadow.mapSize.set(2048,2048); l.shadow.radius=9; l.shadow.bias=-.0006; this.e.add(l,l.target);
    this.g=new THREE.Group(); this.e.add(this.g); this.fondo(fondo); this.giro=giro; this.auto=!QUIETO;
    const o=this.o=new THREE.OrbitControls(this.c,r.domElement); o.enableZoom=false; o.enablePan=false; o.enableDamping=true; o.dampingFactor=.07; o.rotateSpeed=.75; r.domElement.style.touchAction='pan-y'; o.addEventListener('start',()=>{ this.auto=false; this.meta=null });
    new ResizeObserver(()=>this.medir()).observe(caja); this.medir(); this.t0=performance.now(); this.ve=false;
    new IntersectionObserver(x=>{ this.ve=x[0].isIntersecting; if(this.ve&&!this.corre) this.paso() },{rootMargin:'80px'}).observe(caja);
  }
  fondo(c){ this.caja.style.background=c }
  medir(){ const w=this.caja.clientWidth,h=this.caja.clientHeight; if(!w||!h) return; this.r.setSize(w,h,false); this.c.aspect=w/h; this.ajuste=Math.max(1,(this.ancho||1.5)/(w/h)); this.c.updateProjectionMatrix(); if(!this.meta) this.ver(this.vista||[0,0],true); }
  /* vista = [grados horizontales, grados verticales, acercamiento] */
  ver(v,ya){ this.vista=v; const d=Math.hypot(...this.base)*this.ajuste*(v[2]||1)*this.k, a=v[0]*Math.PI/180,b=v[1]*Math.PI/180; const m=new THREE.Vector3(Math.sin(a)*Math.cos(b)*d,Math.sin(b)*d,Math.cos(a)*Math.cos(b)*d); if(ya||QUIETO){ this.c.position.copy(m); this.meta=null } else this.meta=m; }
  zoom(f){ this.k=Math.min(1.6,Math.max(.5,this.k*f)); const p=this.c.position.clone(), d=Math.hypot(...this.base)*this.ajuste*(this.vista?.[2]||1)*this.k; this.meta=p.setLength(d); }
  paso(){ if(!this.ve){ this.corre=false; return } this.corre=true; requestAnimationFrame(()=>this.paso()); const t=(performance.now()-this.t0)/1000; if(this.meta){ const d=this.meta.length(); this.c.position.lerp(this.meta,.09).setLength(this.c.position.length()+(d-this.c.position.length())*.09); if(this.c.position.distanceTo(this.meta)<.4) this.meta=null } this.g.rotation.y=this.auto?Math.sin(t*.55)*this.giro:this.g.rotation.y*.94; this.anima&&this.anima(t); this.o.update(); { const p=this.c.position,h=Math.hypot(p.x,p.z)||1,x=p.x/h,z=p.z/h; this.l.position.set(x*190-z*90,160,z*190+x*90) } this.r.render(this.e,this.c); }
  foto(n){ this.r.render(this.e,this.c); this.r.domElement.toBlob(b=>bajar(b,n)); }
  limpiar(){ this.g.traverse(o=>{ o.geometry&&o.geometry.dispose() }); this.g.clear(); }
}
const tex=async(svg,w,r,lineal)=>{ const t=new THREE.CanvasTexture(await aLienzo(svg,w)); if(!lineal) t.encoding=THREE.sRGBEncoding; t.anisotropy=r.capabilities.getMaxAnisotropy(); return t; };
function grano(tam=512,f=22,hilos){ const c=document.createElement('canvas'); c.width=c.height=tam; const x=c.getContext('2d'),d=x.createImageData(tam,tam); for(let i=0;i<tam*tam;i++){ const px=i%tam,py=i/tam|0, v=hilos?128+((px%4<2)^(py%4<2)?20:-20)+(Math.random()-.5)*16:128+(Math.random()-.5)*f*2; d.data.set([v,v,v,255],i*4) } x.putImageData(d,0,0); if(!hilos){ x.filter='blur(1.2px)'; x.drawImage(c,0,0) } const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t; }
const formas=svg=>{ const d=new THREE.SVGLoader().parse(svg), o=[]; d.paths.forEach(p=>THREE.SVGLoader.createShapes(p).forEach(s=>o.push(s))); return o; };
function piso(v,y,tam=900,op=.2){ const m=new THREE.Mesh(new THREE.PlaneGeometry(tam,tam),new THREE.ShadowMaterial({opacity:op,color:'#0B1230'})); m.rotation.x=-Math.PI/2; m.position.y=y; m.receiveShadow=true; v.e.add(m); return m; }
function stl(grupo){ const tri=[]; grupo.updateMatrixWorld(true); grupo.traverse(o=>{ if(!o.isMesh||o.userData.no) return; const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry,p=g.attributes.position,inv=o.matrixWorld.determinant()<0; for(let i=0;i<p.count;i+=3){ const v=[0,1,2].map(j=>new THREE.Vector3().fromBufferAttribute(p,i+j).applyMatrix4(o.matrixWorld)); tri.push(inv?[v[0],v[2],v[1]]:v) } }); const b=new DataView(new ArrayBuffer(84+tri.length*50)); b.setUint32(80,tri.length,true); let q=84; tri.forEach(v=>{ const n=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).normalize(); [n,...v].forEach(w=>[w.x,w.y,w.z].forEach(c=>{ b.setFloat32(q,c,true); q+=4 })); q+=2 }); return new Blob([b],{type:'model/stl'}); }
