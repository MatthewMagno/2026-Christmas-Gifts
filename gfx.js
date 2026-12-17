// ===== Shared 3D toolkit: smooth materials, rounded boxes, detailed people, terrain, textures, shadows =====
const Gfx=(function(){
const T=THREE,LOW=/[?&]lite\b/.test(location.search);
const G={LOW};
G.mat=(c,o)=>{const p={color:c,roughness:.82,metalness:0};if(o)for(const k in o)if(k!=='r'&&k!=='m'&&k!=='seg'&&k!=='seg2')p[k]=o[k];return new T.MeshStandardMaterial(p)};
const rbc={};
function rbox(w,h,d,r){const k=[w,h,d,r].map(v=>v.toFixed(2)).join();if(rbc[k])return rbc[k];
  const s=new T.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-b);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:2});
  g.translate(0,0,-(d-2*r)/2);g.computeVertexNormals();return rbc[k]=g}
G.B=(p,w,h,d,c,x,y,z,o)=>{o=o||{};const m=Math.min(w,h,d),r=o.r!==undefined?o.r:Math.min(.16,m*.22);
  const geo=(m<.28||r<.02)?new T.BoxGeometry(w,h,d):rbox(w,h,d,r);const me=new T.Mesh(geo,o.m||G.mat(c,o));me.position.set(x||0,y||0,z||0);p.add(me);return me};
G.Cy=(p,rt,rb,h,c,x,y,z,o)=>{const m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,(o&&o.seg)||20),(o&&o.m)||G.mat(c,o));m.position.set(x||0,y||0,z||0);p.add(m);return m};
G.Sp=(p,r,c,x,y,z,o)=>{const m=new T.Mesh(new T.SphereGeometry(r,(o&&o.seg)||24,(o&&o.seg2)||16),(o&&o.m)||G.mat(c,o));m.position.set(x||0,y||0,z||0);p.add(m);return m};
G.Cap=(p,r,len,c,x,y,z,o)=>{const m=new T.Mesh(new T.CapsuleGeometry(r,len,6,14),(o&&o.m)||G.mat(c,o));m.position.set(x||0,y||0,z||0);p.add(m);return m};
G.Cone=(p,r,h,c,x,y,z,seg,o)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,seg||18),G.mat(c,o));m.position.set(x||0,y||0,z||0);p.add(m);return m};
G.glow=c=>new T.MeshBasicMaterial({color:c});
G.shade=(o,cast=true,recv=true)=>{o.traverse(m=>{if(m.isMesh&&!(m.material&&m.material.isMeshBasicMaterial)){m.castShadow=cast;m.receiveShadow=recv}});return o};
// noise
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},sm=t=>t*t*(3-2*t);
G.vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=sm(x-xi),yf=sm(y-yi),a=h2(xi,yi),b=h2(xi+1,yi),c=h2(xi,yi+1),d=h2(xi+1,yi+1);return a+(b-a)*xf+(c-a)*yf+(a-b-c+d)*xf*yf};
G.fbm=(x,y)=>G.vn(x,y)*.55+G.vn(x*2.1+5,y*2.1+3)*.28+G.vn(x*4.3+9,y*4.3+1)*.17;
G.smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
// textures
G.tex=(fn,w,h,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rx)t.repeat.set(rx,ry||rx);return t};
G.skyTex=(stops)=>G.tex((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h)},4,256);
G.glowTex=(col)=>G.tex((c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'#fff');g.addColorStop(.18,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h)},128,128);
G.sprite=(tex,s,x,y,z,op)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,fog:false,depthWrite:false,blending:T.AdditiveBlending,opacity:op||1}));sp.scale.set(s,s,1);sp.position.set(x,y,z);return sp};
G.cloud=(p,x,y,z,s)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:0xffffff,fog:false});for(let i=0;i<6;i++){const q=new T.Mesh(new T.SphereGeometry(1,12,10),m);q.position.set((i-2.5)*s*.8,Math.sin(i*2)*s*.2,(i%2)*s*.3);q.scale.set(s,s*.7,s*.8);g.add(q)}g.position.set(x,y,z);p.add(g);return g};
// terrain mesh from height & colour functions
G.terrain=(w,d,sw,sd,hf,cf)=>{const g=new T.PlaneGeometry(w,d,sw,sd);g.rotateX(-Math.PI/2);const pos=g.attributes.position,col=new Float32Array(pos.count*3),c=new T.Color();
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),y=hf(x,z);pos.setY(i,y);cf(x,z,y,c);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
  g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95}));m.receiveShadow=true;return m};
// jagged mountain / spire with snow
G.spire=(h,r,seed,rock,snowLine,top)=>{const g=new T.CylinderGeometry(r*(top||.22),r,h,22,18);const pos=g.attributes.position,col=new Float32Array(pos.count*3),c=new T.Color(),rc=new T.Color(rock),sn=new T.Color(0xf4f7fb);
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),a=Math.atan2(z,x),rad=Math.hypot(x,z),f=(G.fbm(a*1.7+seed,y*.12+seed)-.5)*r*.75*(1-Math.abs(y/h)*.4);const nr=rad+f;pos.setX(i,Math.cos(a)*nr);pos.setZ(i,Math.sin(a)*nr);
    const t=(y+h/2)/h,s=G.smooth(snowLine-.06,snowLine+.06,t+(G.fbm(x*.2,z*.2+seed)-.5)*.25);c.copy(rc).multiplyScalar(.8+G.vn(x*.3+seed,y*.25)*.45);c.lerp(sn,s);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
  g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:false}));m.position.y=h/2;const gp=new T.Group();gp.add(m);return gp};
G.rock=(r,c,seed)=>{const g=new T.IcosahedronGeometry(r,2),pos=g.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),k=1+(G.vn(x*1.7+seed,z*1.7+y)-.5)*.55;pos.setXYZ(i,x*k,y*k*.75,z*k)}g.computeVertexNormals();const m=new T.Mesh(g,G.mat(c,{roughness:.95}));m.castShadow=m.receiveShadow=true;return m};
// rocky wall strip (canyon / cliff)
G.wall=(len,h,tex)=>{const g=new T.PlaneGeometry(len,h,64,16),pos=g.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i);pos.setZ(i,(G.fbm(x*.12,y*.12)-.5)*7+(G.vn(x*.6,y*.4)-.5)*1.4)}g.computeVertexNormals();return new T.Mesh(g,new T.MeshStandardMaterial({map:tex,roughness:.95,side:T.DoubleSide}))};
// detailed person
G.person=(shirt,hair,pants,o)=>{o=o||{};const g=new T.Group(),skin=o.skin||0xf0c29b,M=G.mat;
  const torso=new T.Mesh(new T.CapsuleGeometry(.27,.42,6,16),M(shirt));torso.position.y=1.3;torso.scale.z=.8;g.add(torso);
  if(o.coat){const c=G.Cy(g,.3,.4,.8,o.coat,0,1.0,0);c.scale.z=.8;G.B(g,.1,.7,.05,0xdddddd,.18,1.35,.23,{r:.02})}
  G.Cy(g,.09,.1,.16,skin,0,1.78,0);
  const head=new T.Group();head.position.y=1.98;g.add(head);const hd=new T.Mesh(new T.SphereGeometry(.27,28,20),M(skin,{roughness:.6}));hd.scale.set(.93,1.08,1);head.add(hd);
  for(const s of[-1,1]){G.Sp(head,.055,0xffffff,s*.1,.04,.235,{seg:12,seg2:8}).scale.z=.5;G.Sp(head,.03,o.eye||0x2a1a10,s*.1,.04,.262,{seg:10,seg2:8});G.B(head,.1,.02,.03,hair,s*.1,.13,.245,{r:.008});G.Sp(head,.05,skin,s*.26,0,0,{seg:10,seg2:8}).scale.set(.5,1,.8)}
  G.Sp(head,.04,skin,0,-.04,.27,{seg:10,seg2:8});const sm=new T.Mesh(new T.TorusGeometry(.06,.011,6,14,Math.PI),M(0x9b3b3b));sm.position.set(0,-.1,.255);sm.rotation.z=Math.PI;head.add(sm);
  if(!o.bald){const hc=new T.Mesh(new T.SphereGeometry(.29,28,16,0,Math.PI*2,0,Math.PI*.55),M(hair,{roughness:.55}));hc.scale.set(.95,1.08,1.02);hc.position.set(0,.03,-.015);hc.rotation.x=-.25;head.add(hc);
    if(o.long){const b=G.Cap(head,.19,.4,hair,0,-.22,-.17,{roughness:.55});b.scale.z=.7}
    if(o.pig){for(const s of[-1,1]){G.Sp(head,.1,hair,s*.3,-.05,-.02,{seg:12,seg2:8})}}
    if(o.bun)G.Sp(head,.12,hair,0,.3,-.12,{seg:12,seg2:8})}
  const mk=(sx)=>{const piv=new T.Group();piv.position.set(sx*.36,1.58,0);const a=G.Cap(piv,.075,.42,o.sleeve||shirt,0,-.3,0);G.Sp(piv,.08,skin,0,-.63,0,{seg:12,seg2:8});piv.rotation.z=sx*.1;g.add(piv);return piv};
  const la=mk(-1),ra=mk(1);
  const mkl=(sx)=>{const piv=new T.Group();piv.position.set(sx*.13,.88,0);G.Cap(piv,.1,.5,pants||0x2d3a55,0,-.4,0);G.B(piv,.17,.1,.3,o.shoe||0x222222,0,-.82,.05,{r:.04});g.add(piv);return piv};
  const ll=mkl(-1),rl=mkl(1);g.userData={legs:[ll,rl],arms:[la,ra],head};g.scale.setScalar(o.s||1);return g};
G.tag=(name,sub,y)=>{const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.fillStyle='rgba(15,20,40,.78)';x.beginPath();x.roundRect?x.roundRect(6,6,244,84,22):x.rect(6,6,244,84);x.fill();x.strokeStyle='rgba(255,212,92,.9)';x.lineWidth=3;x.stroke();x.textAlign='center';x.fillStyle='#fff';x.font='bold '+(sub?40:46)+'px -apple-system,Segoe UI,sans-serif';x.fillText(name,128,sub?46:60);if(sub){x.fillStyle='#ffd45c';x.font='bold 24px -apple-system,Segoe UI,sans-serif';x.fillText(sub,128,76)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,fog:false,depthWrite:false}));s.scale.set(2.2,.82,1);s.position.y=y||3.1;s.renderOrder=10;return s};
return G})();
