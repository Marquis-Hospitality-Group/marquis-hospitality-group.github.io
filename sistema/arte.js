/* Motor de arte: cada pieza se describe en milímetros y de ahí salen el SVG, el PDF de imprenta y la textura 3D. */
const TINTA='#14204A', PAPEL='#F3F0E9';
const FU={}; { const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer; for(const k in FUENTES64) FU[k]=opentype.parse(b64(FUENTES64[k])); }
const n2=v=>Math.round(v*1000)/1000;

/* trazo = lista de [orden, ...números] en mm */
function leer(d){ const out=[]; d.replace(/([MLHVCQZ])([^MLHVCQZ]*)/gi,(_,c,a)=>{ const v=(a.match(/-?\d*\.?\d+(?:e-?\d+)?/gi)||[]).map(Number), t={M:2,L:2,H:1,V:1,C:6,Q:4,Z:0}[c.toUpperCase()]; if(!t) out.push(['Z']); else for(let i=0;i<v.length;i+=t) out.push([c==='M'&&i?'L':c,...v.slice(i,i+t)]); }); let x=0,y=0; return out.map(q=>{ if(q[0]==='H') q=['L',q[1],y]; else if(q[0]==='V') q=['L',x,q[1]]; if(q.length>1){ x=q[q.length-2]; y=q[q.length-1]; } return q; }); }
const mover=(t,dx,dy,s=1)=>t.map(q=>[q[0],...q.slice(1).map((v,i)=>i%2?v*s+dy:v*s+dx)]);
const caja=t=>{ let a=1e9,b=1e9,c=-1e9,d=-1e9; t.forEach(q=>q.slice(1).forEach((v,i)=>{ if(i%2){b=Math.min(b,v);d=Math.max(d,v)}else{a=Math.min(a,v);c=Math.max(c,v)} })); return {x:a,y:b,w:c-a,h:d-b}; };
const aD=t=>t.map(q=>q[0]+q.slice(1).map(n2).join(' ')).join('');
const rect=(x,y,w,h)=>[['M',x,y],['L',x+w,y],['L',x+w,y+h],['L',x,y+h],['Z']];
const MONO=leer(LOGO.mono), PALABRA=leer(LOGO.palabra.d), BP=caja(PALABRA);

/* texto en trazos. tam = altura de letra en mm (1 pt = 0.3528 mm) */
function texto(s,{x=0,y=0,tam=3,f='texto',esp=0,al='i'}={}){ const F=FU[f], k=tam/F.unitsPerEm; let px=0; const out=[]; const g=F.stringToGlyphs(String(s)); g.forEach((c,i)=>{ c.getPath(px,0,tam).commands.forEach(q=>out.push(q.type==='Z'?['Z']:q.type==='C'?['C',q.x1,q.y1,q.x2,q.y2,q.x,q.y]:q.type==='Q'?['Q',q.x1,q.y1,q.x,q.y]:[q.type,q.x,q.y])); px+=c.advanceWidth*k+esp*tam+(g[i+1]?F.getKerningValue(c,g[i+1])*k:0); }); px-=esp*tam; return mover(out,al==='c'?x-px/2:al==='d'?x-px:x,y); }
const anchoTexto=(s,o)=>{ const c=caja(texto(s,o)); return c.w; };
const mono=(cx,cy,h)=>{ const s=h/184.9; return mover(MONO,cx-173.9*s/2,cy-h/2,s); };
const palabra=(cx,cy,w)=>{ const s=w/BP.w; return mover(PALABRA,cx-w/2-BP.x*s,cy-30*s,s); };
function qrTrazo(t,x,y,lado){ const q=qrcode(0,'M'); q.addData(t); q.make(); const n=q.getModuleCount(), m=lado/n, o=[]; for(let r=0;r<n;r++){ let c=0; while(c<n){ if(!q.isDark(r,c)){c++;continue} let e=c; while(e<n&&q.isDark(r,e)) e++; o.push(...rect(x+c*m,y+r*m,(e-c)*m,m)); c=e; } } return o; }

/* una cara = {n, w, h, fondo:'tinta'|'papel', t:[{c:'tinta'|'papel', d:trazo}], relieve:[trazos]} */
function svgCara(c,{sangre=0,corte=false}={}){ const W=c.w+sangre*2,H=c.h+sangre*2, col={tinta:TINTA,papel:PAPEL}; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-sangre} ${-sangre} ${W} ${H}" width="${W}mm" height="${H}mm"><rect x="${-sangre}" y="${-sangre}" width="${W}" height="${H}" fill="${col[c.fondo]}"/>${c.t.map(e=>`<path fill="${col[e.c]}" fill-rule="evenodd" d="${aD(e.d)}"/>`).join('')}${corte?`<rect width="${c.w}" height="${c.h}" fill="none" stroke="#E5006D" stroke-width=".15"/>`:''}</svg>`; }

/* PDF vectorial: tinta directa, caja de corte, sangrado y marcas. La última página lleva la plancha del relieve. */
function pdfImprenta(titulo,caras,{sangre=3,tinta='PANTONE 2766 C',cmyk=[1,.88,.28,.42]}={}){
  const pt=72/25.4, M=sangre+8, f=v=>(Math.round(v*1e4)/1e4).toString(), pags=[];
  const ops=(t,H)=>{ let x=0,y=0,s=''; const X=v=>f((v+M)*pt),Y=v=>f((H-M-v)*pt); t.forEach(q=>{ const [o,...v]=q; if(o==='M'||o==='L'){ s+=`${X(v[0])} ${Y(v[1])} ${o==='M'?'m':'l'}\n`;[x,y]=v } else if(o==='C'){ s+=`${X(v[0])} ${Y(v[1])} ${X(v[2])} ${Y(v[3])} ${X(v[4])} ${Y(v[5])} c\n`;x=v[4];y=v[5] } else if(o==='Q'){ const a=[x+2/3*(v[0]-x),y+2/3*(v[1]-y),v[2]+2/3*(v[0]-v[2]),v[3]+2/3*(v[1]-v[3])]; s+=`${X(a[0])} ${Y(a[1])} ${X(a[2])} ${Y(a[3])} ${X(v[2])} ${Y(v[3])} c\n`;x=v[2];y=v[3] } else s+='h\n'; }); return s; };
  const marcas=(w,h,H)=>{ let s='/Reg CS 1 SCN 0.35 w\n'; const L=(a,b,c,d)=>{ s+=`${f((a+M)*pt)} ${f((H-M-b)*pt)} m ${f((c+M)*pt)} ${f((H-M-d)*pt)} l S\n` }, g=sangre+1.5, e=sangre+6.5; [[0,0,-1,-1],[w,0,1,-1],[0,h,-1,1],[w,h,1,1]].forEach(([x,y,i,j])=>{ L(x+i*g,y,x+i*e,y); L(x,y+j*g,x,y+j*e) }); return s; };
  const nota=(s,H,h)=>'/Reg cs 1 scn\n'+ops(texto(s,{x:4,y:h+sangre+6,tam:2.3}),H)+'f*\n';
  caras.forEach(c=>{ const H=c.h+M*2; let s=''; if(c.fondo==='tinta') s+='/Tinta cs 1 scn\n'+ops(rect(-sangre,-sangre,c.w+sangre*2,c.h+sangre*2),H)+'f\n'; c.t.forEach(e=>{ s+=`/Tinta cs ${e.c==='tinta'?1:0} scn\n`+ops(e.d,H)+'f*\n' }); pags.push([c,s+marcas(c.w,c.h,H)+nota(`${c.n} · ${c.w} x ${c.h} mm + ${sangre} mm de sangrado · ${tinta}`,H,c.h)]); });
  caras.filter(c=>c.relieve).forEach(c=>{ const H=c.h+M*2; pags.push([c,'/Relieve cs 1 scn\n'+c.relieve.map(d=>ops(d,H)+'f*\n').join('')+marcas(c.w,c.h,H)+nota(`${c.n} · plancha de relieve, no se imprime`,H,c.h)]); });
  const ob=[], add=s=>ob.push(s), N=pags.length; const sep=(n,c)=>`[/Separation /${n} /DeviceCMYK << /FunctionType 2 /Domain [0 1] /C0 [0 0 0 0] /C1 [${c.join(' ')}] /N 1 >>]`;
  add('<< /Type /Catalog /Pages 2 0 R >>'); add(`<< /Type /Pages /Kids [${pags.map((_,i)=>`${4+i*2} 0 R`).join(' ')}] /Count ${N} >>`);
  add(`<< /ColorSpace << /Tinta ${sep(tinta.replace(/ /g,'#20'),cmyk)} /Relieve ${sep('RELIEVE',[0,.6,0,0])} /Reg ${sep('All',[1,1,1,1])} >> >>`);
  pags.forEach(([c,s],i)=>{ const W=(c.w+M*2)*pt,H=(c.h+M*2)*pt,r=d=>`[${f((M-d)*pt)} ${f((M-d)*pt)} ${f((M+c.w+d)*pt)} ${f((M+c.h+d)*pt)}]`; add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(W)} ${f(H)}] /TrimBox ${r(0)} /BleedBox ${r(sangre)} /Resources 3 0 R /Contents ${5+i*2} 0 R >>`); add(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`); });
  add(`<< /Title (${titulo.replace(/[^\x20-\x7e]|[()\\]/g,'')}) /Creator (Marquis Hospitality) >>`);
  let p='%PDF-1.4\n'; const pos=[]; ob.forEach((o,i)=>{ pos.push(p.length); p+=`${i+1} 0 obj\n${o}\nendobj\n` }); const x=p.length; p+=`xref\n0 ${ob.length+1}\n0000000000 65535 f \n${pos.map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')}trailer << /Size ${ob.length+1} /Root 1 0 R /Info ${ob.length} 0 R >>\nstartxref\n${x}\n%%EOF`; return new Blob([p],{type:'application/pdf'}); }

/* ---------- piezas ---------- */
const CONTACTO={ nombre:'Mateo', cargo:'Your concierge in Cartagena', tel:'+1 (786) 443-6990', correo:'info@grupomonarc.com', mensaje:'The evening is yours.' };
const waDe=t=>'https://wa.me/'+String(t).replace(/\D/g,'');
const partir=(s,max)=>{ const w=s.trim().split(/\s+/); if(w.length<3||s.length<=max) return [s.trim()]; let best=[s,''],dif=1e9; for(let i=1;i<w.length;i++){ const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),d=Math.abs(a.length-b.length); if(d<dif){dif=d;best=[a,b]} } return best; };
function tarjeta(d){ const w=90,h=50,m=7; const L=partir(d.mensaje.toUpperCase(),13); let tam=7.4; const max=52; const anc=Math.max(...L.map(l=>anchoTexto(l,{tam,f:'titulo',esp:-.035}))); if(anc>max) tam*=max/anc;
  const t=[]; L.forEach((l,i)=>t.push({c:'tinta',d:texto(l,{x:m-.2,y:m+tam*.71+i*tam*.95,tam,f:'titulo',esp:-.035})}));
  t.push({c:'tinta',d:texto(d.nombre,{x:m,y:h-m-12.1,tam:3.5,f:'medio'})},{c:'tinta',d:texto(d.cargo,{x:m,y:h-m-8.1,tam:2.65})},{c:'tinta',d:texto(d.tel,{x:m,y:h-m-3.9,tam:2.65})},{c:'tinta',d:texto(d.correo,{x:m,y:h-m,tam:2.65})});
  const q=17; t.push({c:'tinta',d:qrTrazo(waDe(d.tel),w-m-q,h-m-q,q)},{c:'tinta',d:texto('WhatsApp',{x:w-m-q,y:h-m-q-1.9,tam:2.3})});
  const mn=mono(w/2,h/2,27); return [{n:'Frente',w,h,fondo:'tinta',t:[{c:'papel',d:mn}],relieve:[mn]},{n:'Reverso',w,h,fondo:'papel',t}]; }
function bandera(){ const w=1500,h=1000; return [{n:'Bandera',w,h,fondo:'tinta',t:[{c:'papel',d:mono(w/2,h*.43,480)},{c:'papel',d:palabra(w/2,h*.79,640)}]}]; }
function manilla(v){ const w=350,h=15,a=v==='papel'; return [{n:'Manilla',w,h,fondo:a?'papel':'tinta',t:[...(v==='borde'?[{c:'papel',d:rect(0,0,w,1)},{c:'papel',d:rect(0,h-1,w,1)}]:[]),{c:a?'tinta':'papel',d:mono(153,h/2,9.6)},{c:a?'tinta':'papel',d:palabra(184,h/2,40)}]}]; }
function letrero(nombre){ const w=420,h=297; const L=partir((nombre||'').toUpperCase(),14); let tam=52; const anc=Math.max(...L.map(l=>anchoTexto(l||' ',{tam,f:'titulo',esp:-.03})))||1; if(anc>w-70) tam*=(w-70)/anc; const t=[{c:'tinta',d:mono(w/2,62,62)},{c:'tinta',d:palabra(w/2,h-34,92)}]; L.forEach((l,i)=>l&&t.push({c:'tinta',d:texto(l,{x:w/2,y:168+tam*.36+(i-(L.length-1)/2)*tam*.98,tam,f:'titulo',esp:-.03,al:'c'})})); return [{n:'Letrero',w,h,fondo:'papel',t}]; }

const bajar=(blob,n)=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=n; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); };
const bajarSVG=(s,n)=>bajar(new Blob([s],{type:'image/svg+xml'}),n);
function aLienzo(svg,ancho){ return new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>{ const c=document.createElement('canvas'); c.width=ancho; c.height=Math.round(ancho*i.height/i.width); c.getContext('2d').drawImage(i,0,0,c.width,c.height); ok(c) }; i.onerror=no; i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace(/width="([\d.]+)mm" height="([\d.]+)mm"/,(_,a,b)=>`width="${ancho}" height="${ancho*b/a}"`)); }); }
const bajarPNG=async(svg,n,ancho=3000)=>(await aLienzo(svg,ancho)).toBlob(b=>bajar(b,n));
const logoSVG=(v,color)=>{ const l=LOGO.logos[v]; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.w} ${l.h}" width="${l.w}mm" height="${l.h}mm" fill="${color}">${l.d}</svg>`; };
