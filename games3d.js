// ===== True-3D versions (Three.js) of Tim, Dad, Mom, Patrick + Gianeen's clinic. Falls back to the flat games if WebGL is unavailable. =====
function heart(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y+s*.3);c.bezierCurveTo(x,y-s*.2,x-s,y-s*.2,x-s,y+s*.35);c.bezierCurveTo(x-s,y+s*.8,x,y+s*1.0,x,y+s*1.25);c.bezierCurveTo(x,y+s*1.0,x+s,y+s*.8,x+s,y+s*.35);c.bezierCurveTo(x+s,y-s*.2,x,y-s*.2,x,y+s*.3);c.fill()}
(function(){
if(typeof THREE==='undefined'||typeof Gfx==='undefined')return;
try{const t=document.createElement('canvas');if(!(t.getContext('webgl2')||t.getContext('webgl')))return}catch(e){return}
const T=THREE,F=Gfx,G=Gm.G,LOW=F.LOW;let R=null;
function setupR(r){r.setPixelRatio(Math.min(window.devicePixelRatio||1,LOW?1:2));r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;if(!LOW){r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap}return r}
function renderer(){if(!R)R=setupR(new T.WebGLRenderer({canvas:$('g3'),antialias:true,preserveDrawingBuffer:true}));return R}
function fit(cam){const c=$('g3'),w=c.clientWidth||360,h=c.clientHeight||540;renderer().setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
const mat=F.mat,B=F.B,Cy=F.Cy,Sp=F.Sp,Cap=F.Cap,cone=(p,r,h,c,x,y,z,seg)=>F.Cone(p,r,h,c,x,y,z,seg),person=F.person,shade=F.shade;
function scene(sky,fogC,fn,ff,sunC,sunI){const s=new T.Scene();s.background=F.skyTex(sky);s.fog=new T.Fog(fogC,fn,ff);
  s.add(new T.HemisphereLight(0xeaf3ff,0xa08c68,1.25));const d=new T.DirectionalLight(sunC||0xfff0d8,sunI||2.1);d.position.set(30,60,25);
  if(!LOW){d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=-26;c.right=26;c.top=26;c.bottom=-26;c.near=1;c.far=160;d.shadow.bias=-.0006;d.shadow.normalBias=.04}
  s.add(d);s.add(d.target);s.userData.sun=d;return s}
function follow(sc,p,off){const d=sc.userData.sun;d.target.position.copy(p);d.position.copy(p).add(off||new T.Vector3(30,55,25))}
function spark(sc,pos,col,n,sp){const a=[];for(let i=0;i<n;i++){const m=new T.Mesh(new T.IcosahedronGeometry(.16,0),new T.MeshBasicMaterial({color:col}));m.position.copy(pos);m.userData={v:new T.Vector3((Math.random()-.5)*sp,Math.random()*sp,(Math.random()-.5)*sp),l:.7};sc.add(m);a.push(m)}return a}
function stepParts(sc,arr,dt,grav){for(let i=arr.length-1;i>=0;i--){const m=arr[i],u=m.userData;u.l-=dt;m.position.addScaledVector(u.v,dt);u.v.y-=(grav||12)*dt;m.scale.setScalar(Math.max(.01,u.l/.7));if(u.l<=0){sc.remove(m);arr.splice(i,1)}}}
const sand=()=>F.tex((c,w,h)=>{c.fillStyle='#d9a96b';c.fillRect(0,0,w,h);for(let i=0;i<1400;i++){c.fillStyle=`rgba(${160+Math.random()*60|0},${110+Math.random()*60|0},${60+Math.random()*30|0},.16)`;c.fillRect(Math.random()*w,Math.random()*h,Math.random()*6+1,Math.random()*2+1)}},256,256);
const sandstone=()=>F.tex((c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);['#c9825b','#e0a07c','#b96f4d','#e9b08a','#c47b57'].forEach((k,i,a)=>g.addColorStop(i/(a.length-1),k));c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle=`rgba(${120+Math.random()*80|0},${60+Math.random()*50|0},${40+Math.random()*30|0},${.1+Math.random()*.15})`;c.fillRect(0,Math.random()*h,w,Math.random()*10+1)}for(let i=0;i<500;i++){c.fillStyle='rgba(90,40,25,.08)';c.fillRect(Math.random()*w,Math.random()*h,2,Math.random()*18)}},256,256);
const grassTex=(a,b)=>F.tex((c,w,h)=>{c.fillStyle=a;c.fillRect(0,0,w,h);for(let i=0;i<2500;i++){c.fillStyle=b;c.globalAlpha=.25;c.fillRect(Math.random()*w,Math.random()*h,1.5,Math.random()*5+2)}c.globalAlpha=1},256,256);
const tree=(p,x,z,s,c1,c2)=>{const t=new T.Group();Cap(t,.2*s,2.2*s,0x6b4a2b,0,1.5*s,0);[[0,3.3,0,1.6],[.6,2.8,.3,1.2],[-.6,2.9,-.2,1.3],[0,4.2,0,1.1]].forEach(([a,b,c,r],i)=>{const f=Sp(t,r*s,i%2?c2:c1,a*s,b*s,c*s,{seg:14,seg2:10});f.scale.y=.85});t.position.set(x,0,z);shade(t);p.add(t);return t};



// ======================== Comedy toolkit: speech bubbles, achievements, silly sounds, cameo ========================
function bubble3(text,w,col){w=w||5;const c=document.createElement('canvas'),x=c.getContext('2d');c.width=512;x.font='bold 36px -apple-system,Segoe UI,sans-serif';
  const words=text.split(' '),lines=[];let cur='';words.forEach(wd=>{const tt=cur?cur+' '+wd:wd;if(x.measureText(tt).width>448&&cur){lines.push(cur);cur=wd}else cur=tt});lines.push(cur);
  const lh=44,hh=lines.length*lh+44;c.height=hh+26;x.font='bold 36px -apple-system,Segoe UI,sans-serif';x.fillStyle=col||'#fff';x.strokeStyle='#222';x.lineWidth=5;
  x.beginPath();x.roundRect?x.roundRect(8,8,496,hh,34):x.rect(8,8,496,hh);x.fill();x.stroke();
  x.beginPath();x.moveTo(236,hh+6);x.lineTo(256,hh+24);x.lineTo(276,hh+6);x.closePath();x.fill();x.beginPath();x.moveTo(234,hh+6);x.lineTo(256,hh+25);x.lineTo(278,hh+6);x.stroke();x.fillRect(240,hh+2,32,8);
  x.fillStyle='#1b2540';x.textAlign='center';lines.forEach((l,i)=>x.fillText(l,256,40+i*lh+10));
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,fog:false,depthWrite:false,depthTest:false}));s.scale.set(w,w*c.height/512,1);s.center.set(.5,0);s.renderOrder=30;return s}
function placeBubble(parent,text,w,y){const b=bubble3(text,w);b.position.y=y;parent.add(b);return b}
function dropBubble(parent,b){if(b){parent.remove(b);b.material.map.dispose();b.material.dispose()}}
const toastQ=[];let toastBusy=false;
function toast(txt){toastQ.push(txt);if(!toastBusy)nextToast()}
function nextToast(){const e=$('toast');if(!e||!toastQ.length){toastBusy=false;return}toastBusy=true;e.querySelector('b').textContent=toastQ.shift();e.classList.add('on');Gm.sfx('ach');setTimeout(()=>{e.classList.remove('on');setTimeout(nextToast,500)},3200)}
const ACH={};/* achievement banners removed on request */
let achT=0,achI=0;
Gm.achReset=function(){achT=0;achI=0;toastQ.length=0;const e=$('toast');if(e)e.classList.remove('on')};
Gm.achTick=function(dt){const L=ACH[me];if(!L||Gm.cel)return;achT+=dt;while(achI<L.length&&achT>=L[achI][0]){toast(L[achI][1]);achI++}};
Gm.sfx=function(k){const b=(f,d,ty,v,at)=>setTimeout(()=>beep(f,d,ty||'sine',v||.1),at||0);
  if(k==='boing')for(let i=0;i<7;i++)b(220+i*80+(i%2)*30,.06,'sine',.14,i*28);
  else if(k==='honk'){b(250,.2,'sawtooth',.1);b(200,.25,'sawtooth',.08,90)}
  else if(k==='quack'){b(520,.07,'square',.07);b(430,.09,'square',.07,90)}
  else if(k==='sad')[392,370,349,330,262].forEach((f,i)=>b(f,i===4?.7:.28,'sawtooth',.09,i*260));
  else if(k==='pop'){b(900,.05,'triangle',.12);b(1300,.06,'triangle',.1,50)}
  else if(k==='clap')for(let i=0;i<4;i++)b(160+(i%2)*40,.04,'square',.06,i*90);
  else if(k==='gasp'){b(500,.2,'sine',.05);b(620,.15,'sine',.05,120)}
  else if(k==='spit'){b(180,.08,'sawtooth',.1);b(120,.14,'sawtooth',.1,70)}
  else if(k==='ach'){b(784,.1,'triangle',.1);b(988,.1,'triangle',.1,100);b(1319,.2,'triangle',.1,200)}
  else if(k==='cheer')[523,659,784,1047].forEach((f,i)=>b(f,.14,'triangle',.1,i*90));
  else if(k==='meh'){b(240,.2,'sawtooth',.07);b(200,.3,'sawtooth',.07,160)}
  else if(k==='radio')[330,349,392,523,500,440].forEach((f,i)=>b(f,i===3?.35:.16,'square',.05,i*190))};
function duckModel(){const g=new T.Group();Sp(g,.4,0xffd21f,0,.3,0).scale.set(1,.8,1.3);Sp(g,.25,0xffd21f,0,.75,.35);const bk=cone(g,.09,.25,0xff7a00,0,.72,.62,8);bk.rotation.x=Math.PI/2;Sp(g,.04,0x111,.1,.82,.52,{seg:6,seg2:6});Sp(g,.04,0x111,-.1,.82,.52,{seg:6,seg2:6});return shade(g)}
function mattPerson(parent,x,y,z,ry,s){const m=person(0x2e86de,0x2a1a10,0x2a3548,{s:s||.9});m.position.set(x,y,z);m.rotation.y=ry||0;const tg=F.tag('Matthew','',3.0);m.add(tg);shade(m);parent.add(m);return m}
function waveM(m,t){if(!m)return;m.userData.arms[1].rotation.z=-2.5+Math.sin(t*7)*.5;m.userData.head.rotation.y=Math.sin(t*1.5)*.3;m.position.y=m.userData.y0||0;if(m.userData.y0===undefined)m.userData.y0=m.position.y}

// ======================== Prize ceremony (Mario Party style "you got a star" moment, inside the game's own scene) ========================
Gm.R3=renderer;
function giftBox(col,rib,S,style){const g=new T.Group(),m=mat(col,{emissive:col,emissiveIntensity:.32,roughness:.4}),rm=mat(rib,{emissive:rib,emissiveIntensity:.25,roughness:.4}),base=new T.Group(),lid=new T.Group();
  const gold=mat(0xe9b520,{metalness:.85,roughness:.28,emissive:0x6a4a00,emissiveIntensity:.3});
  if(style==='chest'){const wd=mat(0x7a4a22,{roughness:.7,emissive:0x2a1608,emissiveIntensity:.3});B(base,1.8,.85,1.15,0x7a4a22,0,.43,0,{m:wd,r:.06});for(const s of[-.6,.6])B(base,.14,.88,1.19,0xe9b520,s,.43,0,{m:gold,r:.02});B(base,1.84,.1,1.2,0xe9b520,0,.05,0,{m:gold,r:.02});
    const dome=new T.Mesh(new T.CylinderGeometry(.6,.6,1.8,28,1,false,0,Math.PI),wd);dome.rotation.z=Math.PI/2;dome.position.y=.86;lid.add(dome);for(const s of[-.6,.6]){const bd=new T.Mesh(new T.CylinderGeometry(.62,.62,.14,28,1,false,0,Math.PI),gold);bd.rotation.z=Math.PI/2;bd.position.set(s,.86,0);lid.add(bd)}
    B(lid,.3,.36,.12,0xe9b520,0,.86,.62,{m:gold,r:.03});Sp(lid,.06,0x222222,0,.84,.69,{seg:8,seg2:6});for(const s of[-1,1])Sp(lid,.13,0xff4d6d,s*.45,1.5,0,{seg:10,seg2:8});Sp(lid,.16,0x4aa3ff,0,1.55,0,{seg:10,seg2:8});Sp(lid,.13,0x4cd96b,0,1.35,.2,{seg:10,seg2:8})}
  else if(style==='bag'){const lea=mat(0x1b1b22,{roughness:.45,emissive:0x101018,emissiveIntensity:.4});B(base,1.8,.95,.95,0x1b1b22,0,.48,0,{m:lea,r:.2});B(base,.55,.15,.05,0xe53935,0,.5,.49,{m:mat(0xe53935,{emissive:0xe53935,emissiveIntensity:.5}),r:.01});B(base,.15,.55,.05,0xe53935,0,.5,.49,{m:mat(0xe53935,{emissive:0xe53935,emissiveIntensity:.5}),r:.01});
    B(lid,1.8,.32,.95,0x2a2a33,0,1.1,0,{m:lea,r:.15});B(lid,.22,.22,.06,0xe9b520,0,.98,.49,{m:gold,r:.02});const hd=new T.Mesh(new T.TorusGeometry(.36,.07,10,24,Math.PI),lea);hd.position.y=1.26;lid.add(hd);Sp(lid,.1,0xdddddd,.7,1.3,.46,{seg:10,seg2:8});Cy(lid,.03,.03,.9,0xaaaaaa,.7,1.0,.5,{seg:6})}
  else if(style==='golf'){B(base,1.5,1,1.5,col,0,.5,0,{m,r:.1});B(base,.32,1.02,1.52,rib,0,.5,0,{m:rm,r:.02});B(base,1.52,1.02,.32,rib,0,.5,0,{m:rm,r:.02});B(lid,1.66,.38,1.66,col,0,1.19,0,{m,r:.08});B(lid,.34,.4,1.68,rib,0,1.19,0,{m:rm,r:.02});B(lid,1.68,.4,.34,rib,0,1.19,0,{m:rm,r:.02});
    Sp(lid,.28,0xffffff,0,1.58,0,{seg:20,seg2:14});for(let i=0;i<10;i++){const a1=i*.9,r1=.27;Sp(lid,.025,0xcccccc,Math.cos(a1)*r1*.8,1.58+Math.sin(i*1.7)*.18,Math.sin(a1)*r1*.8,{seg:5,seg2:4})}Cy(lid,.025,.025,1.1,0xffffff,.55,1.9,0,{seg:6});B(lid,.5,.3,.03,0xe53935,.8,2.3,0,{r:.01})}
  else if(style==='pack'){const rd=mat(col,{roughness:.6,emissive:col,emissiveIntensity:.25});B(base,1.35,1.3,.85,col,0,.65,0,{m:rd,r:.28});B(base,1.0,.55,.32,0x962d22,0,.45,.52,{r:.12});for(const s of[-.42,.42])B(base,.12,1.2,.1,0xf2c230,s,.7,.45,{r:.02});
    B(lid,1.35,.55,.9,0xa93226,0,1.4,0,{r:.22});B(lid,.28,.2,.06,0xe9b520,0,1.28,.47,{m:gold,r:.02});const hd=new T.Mesh(new T.TorusGeometry(.26,.06,8,18,Math.PI),mat(0xf2c230));hd.position.y=1.65;lid.add(hd);Sp(lid,.1,0x4aa3ff,.45,1.0,.5,{seg:10,seg2:8})}
  else{B(base,1.5,1,1.5,col,0,.5,0,{m,r:.1});B(base,.32,1.02,1.52,rib,0,.5,0,{m:rm,r:.02});B(base,1.52,1.02,.32,rib,0,.5,0,{m:rm,r:.02});
    B(lid,1.66,.38,1.66,col,0,1.19,0,{m,r:.08});B(lid,.34,.4,1.68,rib,0,1.19,0,{m:rm,r:.02});B(lid,1.68,.4,.34,rib,0,1.19,0,{m:rm,r:.02});
    for(const s of[-1,1]){const lp=new T.Mesh(new T.TorusGeometry(.3,.09,10,20),rm);lp.position.set(s*.33,1.55,0);lp.rotation.z=s*.5;lid.add(lp)}Sp(lid,.13,rib,0,1.42,0,{m:rm})}
  g.add(base,lid);g.userData={base,lid};g.scale.setScalar(S);return shade(g,true,false)}
function label(text,col){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='rgba(15,20,40,.82)';x.beginPath();x.roundRect?x.roundRect(8,8,496,112,40):x.rect(8,8,496,112);x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();x.fillStyle='#fff';x.font='bold 50px -apple-system,Segoe UI,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,68);
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,fog:false,depthWrite:false}));s.scale.set(4,1,1);s.renderOrder=20;return s}
Gm.mkCel=function(P){
  const sc=P.sc,cam=P.cam,S=P.size||1,A=P.anchor.clone(),root=new T.Group(),parts=[];root.position.copy(A);sc.add(root);
  const gold=mat(0xf2c230,{metalness:.85,roughness:.28,emissive:0x6a4a00,emissiveIntensity:.35});let y0=0;
  if(P.trophy){const tg=new T.Group();Cy(tg,1.1*S,1.3*S,.35*S,0xf2c230,0,.18*S,0,{m:gold,seg:28});Cy(tg,.22*S,.4*S,1.1*S,0xf2c230,0,.9*S,0,{m:gold,seg:16});const cp=new T.Mesh(new T.CylinderGeometry(1.15*S,.5*S,1.15*S,32,1,true),new T.MeshStandardMaterial({color:0xf2c230,metalness:.85,roughness:.25,side:T.DoubleSide,emissive:0x6a4a00,emissiveIntensity:.3}));cp.position.y=1.9*S;tg.add(cp);
    for(const s of[-1,1]){const hd=new T.Mesh(new T.TorusGeometry(.5*S,.09*S,8,20),gold);hd.position.set(s*1.2*S,1.95*S,0);tg.add(hd)}root.add(shade(tg));y0=1.4*S}
  const y1=y0+(P.trophy?2.6:3.0)*S,boxes=[giftBox(...(P.boxCol||[0xffc93c,0xd6334a]),S,P.box),giftBox(0x4aa3ff,0xffffff,S*.8),giftBox(0xff4d6d,0xffe08a,S*.8)];
  boxes.forEach(b=>{b.position.y=y0;b.scale.setScalar(.01);root.add(b)});
  const glow=F.sprite(F.glowTex('rgba(255,236,150,.95)'),9*S,0,y1,0,0);root.add(glow);const lt=new T.PointLight(0xffe9a0,0,18*S);lt.position.y=y1;root.add(lt);
  const ring=new T.Mesh(new T.RingGeometry(.9,1,48),new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.08;root.add(ring);
  const TW=Math.min(3.0*S,P.cp.distanceTo(new T.Vector3(A.x,A.y+y1,A.z))*.21);const c0=cam.position.clone(),d0=new T.Vector3();cam.getWorldDirection(d0);const l0=c0.clone().addScaledVector(d0,20),look=new T.Vector3(),dir=P.look.clone().sub(P.cp);const right=new T.Vector3(-dir.z,0,dir.x).normalize();
  let t=0,jt=[];const ex=P.extra?P.extra(root,S,{right,cam,A,burst:(pos,col,n,sp2)=>parts.push(...spark(sc,pos,col,n,sp2))}):null;
  const ease=k=>1-Math.pow(1-k,3),elastic=k=>k<=0?0:k>=1?1:Math.pow(2,-9*k)*Math.sin((k*10-.75)*2.094)+1;
  const say=(a,b)=>{const e=$('celTxt');if(!a){e.style.display='none';return}e.style.display='block';const bb=e.querySelector('b');if(bb.textContent!==a){bb.textContent=a;bb.style.animation='none';void bb.offsetWidth;bb.style.animation=''}e.querySelector('span').textContent=b||''};
  const note=(arr,gap,type,vol)=>arr.forEach((f,i)=>jt.push(setTimeout(()=>beep(f,.28,type||'triangle',vol||.13),i*gap)));
  // ---- interactive opening: swipe up on the phone, wiggle the joystick on the TV ----
  const INFO=[['FREE FLIGHT','Anywhere you want|Round trip, domestic','#ffd45c','#ff8a2a'],['FAMILY PHOTO ALBUM','Every photo in one place','#8fd0ff','#4a6fe0']];
  const ticket=i=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,512,256);g.addColorStop(0,INFO[i][2]);g.addColorStop(1,INFO[i][3]);x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(6,6,500,244,34):x.rect(6,6,500,244);x.fill();x.strokeStyle='#fff';x.lineWidth=8;x.stroke();
    x.fillStyle='#3a1d00';x.textAlign='center';x.textBaseline='middle';x.font='bold '+(i?44:58)+'px -apple-system,Segoe UI,sans-serif';const ls=INFO[i][1].split('|'),two=ls.length>1;x.fillText(INFO[i][0],256,two?76:104);x.font='bold '+(two?30:28)+'px -apple-system,Segoe UI,sans-serif';x.fillStyle='rgba(58,29,0,.8)';ls.forEach((l,k)=>x.fillText(l,256,two?144+k*40:168));
    const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,fog:false,depthWrite:false}));s.renderOrder=22;s.scale.set(.01,.01,1);return s};
  const mt=document.createElement('div');mt.style.cssText='position:fixed;left:50%;bottom:12%;transform:translateX(-50%);width:62%;max-width:300px;height:16px;border-radius:9px;background:rgba(255,255,255,.22);border:2px solid #fff;z-index:61;display:none;overflow:hidden';const fill=document.createElement('div');fill.style.cssText='height:100%;width:0;background:linear-gradient(90deg,#ffd45c,#ff8a2a);border-radius:9px';mt.appendChild(fill);document.body.appendChild(mt);
  let gain=0,ly=null;const pd=e=>{ly=e.clientY;gain+=.05},pm=e=>{if(ly===null)return;const dy=ly-e.clientY;gain+=dy>0?dy/200:-dy/520;ly=e.clientY},pu=()=>{ly=null};
  document.addEventListener('pointerdown',pd);document.addEventListener('pointermove',pm);document.addEventListener('pointerup',pu);document.addEventListener('pointercancel',pu);
  const ta=document.body.style.touchAction;document.body.style.touchAction='none';
  let gi=0,ph='rise',pt=0,pull=0,lastTick=0,tk=null,done=[],ready=false;const nm={chest:'treasure chest',bag:'bag',pack:'backpack'}[P.box]||'gift box',tvh=!!(window.Net&&Net.tv),hintFor=g=>(g?'Open your gift!':'Open the '+nm+'!')+(tvh?' Wiggle the joystick up and down':''),side=k=>(k===1?-1:1)*1.9*S,hv=k=>({x:right.x*side(k),z:right.z*side(k)});
  say('A gift for you!',P.sub||'');
  return{t:0,
  step(dt){t+=dt;this.t=t;if(ex)ex(t,dt);const kk=ease(Math.min(1,t/1.6));cam.position.lerpVectors(c0,P.cp,kk);look.lerpVectors(l0,P.look,kk);cam.lookAt(look);
    stepParts(sc,parts,dt,-1.5);pt+=dt;const b=boxes[gi];if(gi>=1)for(let k=gi+1;k<3;k++){const o=boxes[k],h=hv(k);o.position.set(h.x,y1+.3*S+Math.sin(t*2+k)*.12*S,h.z);o.rotation.y=Math.sin(t*1.3+k)*.4;o.scale.setScalar(S*.8)}
    if(ph==='rise'){const s=elastic(Math.min(1,pt/.9));b.scale.setScalar(Math.max(.01,s*S));b.position.y=y0+(y1-y0)*ease(Math.min(1,pt/1.2));b.rotation.y=(1-ease(Math.min(1,pt/1.4)))*6.28;glow.position.y=b.position.y+.7*S;glow.material.opacity=Math.min(.5,pt*.5);lt.intensity=Math.min(25,pt*20);
      if(pt>1.5){ph='pull';pt=0;pull=0;gain=0;lastTick=0;say('Pull it open!',hintFor(0));mt.style.display='block';fill.style.width='0'}}
    else if(ph==='pull'){pull=Math.max(0,pull-dt*.05);pull=Math.min(1,pull+gain+Math.abs(Gm.IN.y)*dt*.5);gain=0;
      b.rotation.z=Math.sin(t*50)*pull*.09;b.rotation.y=Math.sin(t*3)*.12;b.position.y=y1+Math.sin(t*3)*.1*S;b.userData.lid.position.y=pull*.55;b.scale.setScalar(S*(1+pull*.12));fill.style.width=(pull*100)+'%';glow.position.y=b.position.y+.7*S;glow.material.opacity=.35+pull*.45;
      if(Math.floor(pull*10)>lastTick){lastTick=Math.floor(pull*10);beep(380+pull*700,.06,'square',.05)}
      if(pull>=.999){ph='open';pt=0;mt.style.display='none';say('','');const ps=A.clone().setY(A.y+b.position.y+.8*S);parts.push(...spark(sc,ps,0xffe066,26,16*S),...spark(sc,ps.clone(),0xffffff,18,12*S));note([1047,1319,1568,2093],90);jt.push(setTimeout(()=>{note([659,784,988,1319],0,'sine',.12);if(window.confetti)confetti()},300));ring.scale.setScalar(1);ring.material.opacity=.7;if(gi){tk=ticket(gi-1);root.add(tk)}}}
    else if(ph==='open'){const e=ease(Math.min(1,pt/.9));b.userData.lid.position.y+=dt*7*Math.max(0,1-pt);b.userData.lid.rotation.z+=dt*5;b.rotation.z*=.9;b.scale.setScalar(S*1.12);if(tk){tk.position.set(0,b.position.y+.4*S+e*2.3*S,0);tk.scale.set(Math.max(.01,TW*e),Math.max(.01,TW/2*e),1)}ring.material.opacity=Math.max(0,.7-pt*.6);ring.scale.setScalar(1+pt*7*S);glow.material.opacity=.5+Math.sin(t*6)*.1;
      if(gi===0){if(pt>1.1){ph='burst';pt=0;for(const k of[1,2])boxes[k].position.set(0,y1+.5*S,0)}}else if(pt>2.3){ph='slide';pt=0}}
    else if(ph==='burst'){for(const k of[1,2]){const g=boxes[k],h=hv(k),d=Math.max(0,Math.min(1,(pt-(k-1)*.15)/1.1)),ee=ease(d);g.scale.setScalar(Math.max(.01,elastic(d)*S*.8));g.position.set(h.x*ee,y1+.5*S+Math.sin(Math.PI*ee)*1.4*S-.2*S*ee,h.z*ee);g.rotation.y=(1-ee)*6.28}
      b.scale.setScalar(Math.max(.001,S*1.12*(1-ease(Math.min(1,Math.max(0,pt-.5)/.7)))));glow.material.opacity=.5;if(pt>1.4){gi=1;ph='center';pt=0}}
    else if(ph==='center'){const e=ease(Math.min(1,pt/.7)),h=hv(gi);b.position.set(h.x*(1-e),y1+.3*S*(1-e),h.z*(1-e));b.scale.setScalar(S*(.8+.2*e));b.rotation.y=Math.sin(t*3)*.12*e;glow.position.y=b.position.y+.7*S;glow.material.opacity=.3+e*.05;
      if(pt>.8){ph='pull';pt=0;pull=0;gain=0;lastTick=0;say(gi===1?'Now this one!':'One more!',hintFor(1));mt.style.display='block';fill.style.width='0'}}
    else if(ph==='slide'){const e=ease(Math.min(1,pt/.8)),sx=(gi===2?1:-1)*TW*.58;b.scale.setScalar(Math.max(.001,S*1.12*(1-e)));tk.position.set(right.x*sx*e,y1+2.7*S-e*.6*S,right.z*sx*e);tk.scale.set(TW*(1-.12*e),TW/2*(1-.12*e),1);
      if(pt>.85){done.push(tk);tk=null;gi++;pt=0;if(gi<3){ph='center'}else{ph='done';ready=true;const bt=$('celBtn');bt.style.display='block';if(window.Net&&Net.onGame)Net.onGame('OPEN');say('','')}}}
    else{done.forEach((d,i)=>{d.position.y=y1+2.1*S+Math.sin(t*2+i*2)*.12*S})}},
  dbg(){return [gi,ph,+pull.toFixed(2),+pt.toFixed(2),+t.toFixed(1)]},
  render(){if(P.render)P.render();else Gm.R3().render(sc,cam)},
  dispose(){jt.forEach(clearTimeout);document.removeEventListener('pointerdown',pd);document.removeEventListener('pointermove',pm);document.removeEventListener('pointerup',pu);document.removeEventListener('pointercancel',pu);document.body.style.touchAction=ta;mt.remove();sc.remove(root);parts.forEach(m=>sc.remove(m));$('celTxt').style.display='none';$('celBtn').style.display='none'}}};

// ======================== TIM — Road to Petra ========================
G.Tim=function(){
  const LEN=900,SPD=17,ROAD=7,BHP=70;
  let sc,cam,car,zc,px,hp,en,bl,boss,parts,phase,cd,spawn,shake,flash,msg,mt,t,eb=[],dust=[],wheels=[],globs=[],saveT=2,splat=0,radioT=6,tauntI=0,matt1,wt=0;
  const TAUNTS=['Tim, you have 3 unread emails','We heard you pay full price for flights','Nice buggy. Is it a rental?','Give us your snacks!','Your mom said hi','Is that a Magno? Get him!'];
  const SIGNS=['PETRA 900 MILES. ARE WE THERE YET?','CAMEL CROSSING (THEY KNOW)','LAST FALAFEL FOR 40 MILES','SPEED LIMIT: YES','BEWARE OF BANDITS AND SELFIE STICKS','WELCOME TO JORDAN. PLEASE HONK.','PETRA 300 MILES. KIDDING. 12.'];
  const REDC=new T.Color(0xff1a10);
  function tint(g,k){if(!g.userData.tm){g.userData.tm=[];g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color){o.material=o.material.clone();const m=o.material;g.userData.tm.push([m,m.color.clone(),m.emissive?m.emissive.clone():null])}})}
    g.userData.tm.forEach(([m,c,e])=>{m.color.copy(c).lerp(REDC,k);if(e)m.emissive.copy(e).lerp(REDC,k*.7)})}
  function signPost(text,x,z){const g=new T.Group(),c=document.createElement('canvas');c.width=512;c.height=224;const k=c.getContext('2d');k.fillStyle='#e8d8b0';k.fillRect(0,0,512,224);k.strokeStyle='#5a3b1f';k.lineWidth=14;k.strokeRect(7,7,498,210);k.fillStyle='#3a1d00';k.font='bold 46px -apple-system,Segoe UI,sans-serif';k.textAlign='center';const ws=text.split(' '),ls=[];let cu='';ws.forEach(w=>{const tt=cu?cu+' '+w:w;if(k.measureText(tt).width>430&&cu){ls.push(cu);cu=w}else cu=tt});ls.push(cu);ls.forEach((l,i)=>k.fillText(l,256,(224-ls.length*54)/2+44+i*54));
    const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;Cy(g,.1,.1,3.4,0x5a3b1f,0,1.7,0,{seg:6});const bd=new T.Mesh(new T.PlaneGeometry(4.2,1.84),new T.MeshBasicMaterial({map:tx}));bd.position.set(0,3.5,.05);g.add(bd);B(g,4.4,2,.12,0x5a3b1f,0,3.5,-.04,{r:.03});g.position.set(x,0,z);g.rotation.y=-Math.sign(x)*.35;return shade(g)}
  function truck(){const g=new T.Group(),M=mat;B(g,2.5,.9,4.4,0x24262e,0,.9,0,{metalness:.5,roughness:.4});B(g,2.2,.9,1.9,0x4a2f22,0,1.75,-.4,{r:.22});B(g,2.1,.5,.1,0x1a2a35,0,1.85,-1.36,{r:.05});B(g,2.7,.25,.3,0x111,0,.45,-2.35,{r:.08});
    [[-1.3,-1.5],[1.3,-1.5],[-1.3,1.5],[1.3,1.5]].forEach(([x,z])=>{const w=Cy(g,.55,.55,.45,0x151515,x,.55,z);w.rotation.z=Math.PI/2;const h=Cy(g,.3,.3,.47,0x888,x,.55,z);h.rotation.z=Math.PI/2});
    for(const s of[-1,1]){const l=new T.Mesh(new T.SphereGeometry(.16,10,8),F.glow(0xff2020));l.position.set(s*.8,1.05,-2.22);g.add(l)}
    const bd=person(0x222222,0x111111,0x222222,{s:.9,sleeve:0x222222});bd.position.set(0,1.35,1.2);bd.userData.arms.forEach(a=>a.rotation.z=a.position.x>0?-2.6:2.6);
    const bn=B(bd.userData.head,.6,.12,.58,0x111,0,.1,0,{r:.05});for(const s of[-1,1])Sp(bd.userData.head,.045,0xff3030,s*.1,.04,.27,{seg:8,seg2:6});g.add(bd);return shade(g)}
  function camel(x,z){const g=new T.Group(),c=0xd6aa6e,dk=0xb4864c,lt=0xeed6a8;
    Cap(g,.58,1.5,c,0,1.75,0).rotation.x=Math.PI/2;Sp(g,.5,c,0,1.95,-.95);
    Sp(g,.42,c,0,2.5,.4).scale.set(.9,1,1.05);Sp(g,.4,c,0,2.47,-.4).scale.set(.9,1,1.05);
    B(g,1.25,.1,.7,0xc42a3d,0,2.2,0,{r:.04});B(g,1.3,.05,.12,0xf5c35a,0,2.16,-.38);B(g,1.3,.05,.12,0xf5c35a,0,2.16,.38);
    Cap(g,.2,1.1,c,0,2.75,-1.4).rotation.x=-.75;
    Sp(g,.28,c,0,3.4,-1.95).scale.set(.9,.85,1.25);Sp(g,.2,lt,0,3.28,-2.3).scale.set(.95,.8,1.1);Sp(g,.035,0x2a1a10,-.07,3.3,-2.5);Sp(g,.035,0x2a1a10,.07,3.3,-2.5);
    for(const sd of[-1,1]){Sp(g,.055,0x1a1208,sd*.2,3.47,-2.0);Sp(g,.09,dk,sd*.17,3.68,-1.8).scale.set(.55,1.2,.4)}
    const hat=cone(g,.2,.5,0xc42a3d,0,3.85,-1.82,14);hat.rotation.x=.35;Sp(g,.07,0xffffff,0,4.12,-1.72);
    Cap(g,.05,.8,dk,0,1.95,.98).rotation.x=.45;Sp(g,.1,dk,0,1.45,1.24);
    [[-.33,-.8],[.33,-.8],[-.33,.8],[.33,.8]].forEach(([a,b])=>{Cap(g,.13,.85,c,a,1.1,b);Cap(g,.085,.7,dk,a,.5,b);Sp(g,.13,lt,a,.1,b).scale.set(1,.5,1.25)});
    g.position.set(x,0,z);g.rotation.y=Math.random()*6;return shade(g)}
  function treasury(z){const tr=new T.Group(),st=sandstone();const sm=new T.MeshStandardMaterial({map:st,roughness:.9});
    const face=new T.Mesh(new T.BoxGeometry(46,56,10),sm);face.position.set(0,28,-2);tr.add(face);
    B(tr,34,6,12,0xe0a07c,0,36,2,{m:sm,r:.4});B(tr,30,4,12,0xe9b08a,0,40.5,2,{m:sm,r:.3});const ped=new T.Mesh(new T.ConeGeometry(17,10,3),sm);ped.rotation.y=Math.PI/2;ped.rotation.z=0;ped.scale.set(1,1,.35);ped.position.set(0,47,4);tr.add(ped);
    for(let i=-2;i<=2;i++){const c=Cy(tr,1.15,1.25,20,0xefb590,i*6.2,14,6,{seg:24});c.material=sm;B(tr,3.4,1.1,3.4,0xf1bd9a,i*6.2,24.4,6,{m:sm,r:.2});B(tr,3,1,3,0xf1bd9a,i*6.2,3.6,6,{m:sm,r:.2})}
    B(tr,12,17,3,0x241510,0,8.5,5.6,{r:.3});const th=Cy(tr,5.4,5.4,9,0xe9b08a,0,43,5,{seg:32});th.material=sm;const dome=new T.Mesh(new T.SphereGeometry(5.4,24,12,0,Math.PI*2,0,Math.PI/2),sm);dome.position.set(0,47.5,5);tr.add(dome);Cy(tr,.4,.7,3,0xe9b08a,0,53.5,5);Sp(tr,.9,0xe9b08a,0,55.4,5);
    for(let i=0;i<6;i++){const u=Cy(tr,.9,.7,2,0xf1bd9a,-14+i*5.6,31.5,3.2,{seg:12});u.material=sm}
    tr.position.set(0,0,z);tr.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=true}});return tr}
  return{three:true,
  title:'Desert Run to Petra',btn:'FIRE',text:'You\'re driving your desert buggy across Wadi Rum in Jordan, headed for the ancient city of Petra! Steer with the joystick. Hold FIRE to shoot the bandits. Beat the boss at the Treasury!',
  init(){
    sc=scene([[0,'#5aa0e0'],[.55,'#f7c58a'],[.8,'#f9d9a8'],[1,'#fbe3bd']],0xf6d8aa,70,300,0xfff0d0,2.3);cam=new T.PerspectiveCamera(64,1,.1,600);this.cam=cam;
    const hf=(x,z)=>{const d=Math.abs(x),k=F.smooth(ROAD+3,ROAD+30,d);return k*(F.fbm(x*.025,z*.025)*20+F.fbm(x*.09,z*.09)*3)-.02};
    const gr=F.terrain(520,1650,LOW?110:200,LOW?260:420,hf,(x,z,y,c)=>{const n=F.vn(x*.2,z*.2),k=F.smooth(0,16,y);const rp=Math.sin(z*.9+Math.sin(x*.4)*2)*.5+.5;c.setRGB(.80-.08*n-.05*rp*(1-k)+k*.02,.47-.07*n-.04*rp*(1-k)-.06*k,.28-.07*n-.03*rp*(1-k)-.07*k)});gr.position.set(0,0,-540);sc.add(gr);
    sc.add(F.sprite(F.glowTex('rgba(255,235,170,.9)'),150,70,55,-520,.7));sc.add(F.sprite(F.glowTex('rgba(255,250,220,1)'),60,70,55,-520,1));
    SIGNS.forEach((s,i)=>sc.add(signPost(s,(i%2?1:-1)*(ROAD+1.8),-70-i*115)));matt1=mattPerson(sc,-(ROAD+2.2),0,-45,.5,1.15);
    for(let i=0;i<7;i++)F.cloud(sc,-200+i*70,95+Math.random()*30,-380-Math.random()*200,9+Math.random()*7);
    const mm=new T.MeshStandardMaterial({map:sandstone(),roughness:.95});
    for(let i=0;i<34;i++){const s=F.spire(40+Math.random()*60,18+Math.random()*18,i*3.3,0xa9553a,2,.5);s.position.set((Math.random()<.5?-1:1)*(45+Math.random()*170),0,-100-Math.random()*800);sc.add(s)}
    for(let i=0;i<330;i++){const side=Math.random()<.5?-1:1,x=side*(ROAD+3+Math.random()*60),z=40-Math.random()*(LEN+200),k=Math.random();const hy=hf(x,z);
      if(k<.62){const r=F.rock(.6+Math.random()*2.2,[0xa9704c,0xb98558,0x8f6a4d][i%3],i);r.position.set(x,hy+.3,z);sc.add(r)}
      else{const a=new T.Group();Cap(a,.16,2.2,0x5a3b1f,0,1.4,0);const c=Sp(a,2,0x6f8a3c,0,3.2,0);c.scale.set(1,.3,1);[[-1.2,.1],[1,-.5]].forEach(([dx,dz])=>{const q=Sp(a,1.2,0x7a9544,dx,2.9,dz);q.scale.y=.3});a.position.set(x,hy,z);shade(a,true,false);sc.add(a)}}
    for(let i=0;i<7;i++)sc.add(camel((i<4?-1:1)*(ROAD+6+Math.random()*5),-60-i*110-Math.random()*40));
    const flagTex=F.tex((c,w,h)=>{c.fillStyle='#111';c.fillRect(0,0,w,h/3);c.fillStyle='#fff';c.fillRect(0,h/3,w,h/3);c.fillStyle='#0a7a32';c.fillRect(0,h*2/3,w,h/3);c.fillStyle='#c8102e';c.beginPath();c.moveTo(0,0);c.lineTo(w*.5,h/2);c.lineTo(0,h);c.fill();c.fillStyle='#fff';c.beginPath();for(let i=0;i<14;i++){const r=i%2?h*.05:h*.13,an=-Math.PI/2+i*Math.PI/7;c[i?'lineTo':'moveTo'](w*.17+Math.cos(an)*r,h/2+Math.sin(an)*r)}c.fill()},192,128);
    const jflag=()=>{const g=new T.Group();g.add(new T.Mesh(new T.PlaneGeometry(1.5,1),new T.MeshBasicMaterial({map:flagTex,side:T.DoubleSide})));g.children[0].position.set(.75,0,0);return g};
    const tent=(x,z,r)=>{const g=new T.Group(),cl=mat(0x2a1d16,{roughness:1});B(g,5,2.2,4,0x2a1d16,0,1.1,0,{m:cl,r:.05});const rf=new T.Mesh(new T.CylinderGeometry(.01,2.6,1.2,4,1),cl);rf.rotation.y=Math.PI/4;rf.scale.set(1.4,1,1.1);rf.position.y=2.7;g.add(rf);B(g,2.2,1.6,.1,0x120c08,0,.9,2.02,{r:.02});for(const s of[-1,1])Cy(g,.07,.07,3.4,0x5a3b1f,s*2.5,1.7,-2.1,{seg:6});g.position.set(x,0,z);g.rotation.y=r;return shade(g)};
    sc.add(tent(-(ROAD+9),-140,.3),tent(ROAD+11,-330,-.4),tent(-(ROAD+13),-560,.2),tent(ROAD+9,-760,-.2));
    for(const [fx,fz] of [[-ROAD-1.5,-LEN+40],[ROAD+1.5,-LEN+40],[-ROAD-1.5,-LEN+10],[ROAD+1.5,-LEN+10]]){Cy(sc,.07,.07,7,0xdddddd,fx,3.5,fz,{seg:6});const f=jflag();f.position.set(fx,6.3,fz);f.scale.setScalar(1.6);sc.add(f);F.flags=(F.flags||[]);F.flags.push(f)}
    for(const s of[-1,1]){const w=F.wall(190,52,sandstone());w.rotation.y=-s*Math.PI/2;w.position.set(s*(ROAD+3),24,-LEN-5);sc.add(w);const w2=F.wall(190,60,sandstone());w2.rotation.y=-s*Math.PI/2;w2.position.set(s*(ROAD+6),26,-LEN-85);sc.add(w2)}
    sc.add(treasury(-LEN-75));
car=new T.Group();const body=mat(0xcfa05a,{metalness:.35,roughness:.45}),red=mat(0xb7322a,{roughness:.4}),dark=mat(0x1b1b1e,{roughness:.6}),bar=mat(0x2b2b30,{metalness:.7,roughness:.35});
    B(car,2.1,.55,4.1,0,0,.95,0,{m:body,r:.2});B(car,2.14,.14,3.2,0,0,.82,.1,{m:red,r:.05});B(car,1.9,.5,1.1,0,0,1.15,-1.55,{m:body,r:.2});B(car,1.5,.12,.9,0,0,1.45,-1.55,{m:body,r:.05});
    for(const s of[-1,1]){B(car,.12,.28,.8,0,s*.62,1.35,.5,{m:dark,r:.05});B(car,.42,.12,.5,0,s*.62,1.25,.7,{m:dark,r:.04});Cy(car,.05,.05,1.5,0,s*.95,1.9,.2,{m:bar,seg:8});Cy(car,.05,.05,1.5,0,s*.95,1.9,1.5,{m:bar,seg:8})}
    for(const z of[.2,1.5]){const r=Cy(car,.05,.05,1.9,0,0,2.65,z,{m:bar,seg:8});r.rotation.z=Math.PI/2}
    for(const s of[-1,1]){const r=Cy(car,.05,.05,1.3,0,s*.95,2.65,.85,{m:bar,seg:8});r.rotation.x=Math.PI/2}
    const sp=Cy(car,.52,.52,.38,0,0,1.4,2.2,{m:dark,seg:22});sp.rotation.x=Math.PI/2;const sh=Cy(car,.27,.27,.4,0,0,1.4,2.2,{m:mat(0xb8bcc4,{metalness:.8}),seg:14});sh.rotation.x=Math.PI/2;
    B(car,2.2,.16,.2,0,0,.7,-2.12,{m:bar,r:.04});for(const s of[-1,1]){const h=new T.Mesh(new T.SphereGeometry(.2,10,8),F.glow(0xfff2c0));h.position.set(s*.7,1.2,-2.0);car.add(h);const l=new T.Mesh(new T.BoxGeometry(.5,.14,.06),F.glow(0xff3030));l.position.set(s*.7,1.05,2.1);car.add(l)}
    const dr=person(0x2e86de,0x2a1a10,0x3a3a4a,{s:.78,sleeve:0x2e86de});dr.position.set(-.5,.55,.45);dr.rotation.y=Math.PI;dr.userData.arms.forEach(a=>a.rotation.x=-1.1);dr.userData.head.add(new T.Mesh(new T.CylinderGeometry(.26,.28,.07,20),mat(0xf2e8d0)));dr.userData.head.children[dr.userData.head.children.length-1].position.y=.27;car.add(dr);
    const an=Cy(car,.015,.015,2.4,0,.9,2.5,1.7,{seg:6});car.userData.fl=jflag();car.userData.fl.position.set(.9,3.55,1.7);car.add(car.userData.fl);
    wheels=[];[[-1.25,-1.4],[1.25,-1.4],[-1.25,1.4],[1.25,1.4]].forEach(([x,z])=>{const w=new T.Group();const tire=Cy(w,.72,.72,.6,0x151515,0,0,0,{seg:22});const hub=Cy(w,.36,.36,.62,0xb8bcc4,0,0,0,{metalness:.8,roughness:.3});for(let k=0;k<10;k++){const kn=B(w,.62,.1,.12,0x151515,0,0,0,{r:.02});kn.position.set(0,Math.cos(k*.628)*.74,Math.sin(k*.628)*.74);kn.rotation.x=-k*.628}tire.rotation.z=hub.rotation.z=Math.PI/2;w.position.set(x,.72,z);car.add(w);wheels.push(w)});
    shade(car);sc.add(car);dust=[];
    globs=[];splat=0;radioT=6;tauntI=0;zc=0;px=0;hp=4;en=[];eb=[];bl=[];boss=null;parts=[];phase='drive';cd=0;spawn=2;shake=0;flash=0;msg='Wadi Rum, Jordan';mt=3;t=0;saveT=2;{const R=Gm.resume;if(R&&R.z!=null){zc=R.z;hp=Math.min(4,R.hp||4);msg='Welcome back!';mt=2.5}}fit(cam)},
  prize(){const cx=px*(ROAD-1.4);if(boss){boss.g.visible=false;boss.sh.forEach(s=>sc.remove(s))}bl.forEach(b=>sc.remove(b));eb.forEach(b=>sc.remove(b));eb=[];return{sc,cam,anchor:new T.Vector3(cx,.2,zc-15),cp:new T.Vector3(cx+5,3.4,zc-2),look:new T.Vector3(cx,3.6,zc-15),size:1.25,box:'chest',boxCol:[0x7a4a22,0xe9b520],sub:'The Treasury of Petra is yours',extra:(root,S,ctx)=>{const cm=camel(0,0);cm.scale.setScalar(.95*S);const tc=ctx.cam.position.clone().sub(ctx.A),faceCam=Math.atan2(-tc.x,-tc.z),rx=ctx.right.x,rz=ctx.right.z,faceWalk=Math.atan2(rx,rz);root.add(cm);let honked=false,gone=false;const at=x=>cm.position.set(rx*x*S,0,rz*x*S);at(9);cm.rotation.y=faceWalk;return(tt)=>{if(gone)return;let x,walking=true;
      if(tt<3.1){x=9;walking=false}else if(tt<4.3)x=9-6.2*clamp((tt-3.1)/1.2,0,1);else if(tt<6.4){x=2.8;walking=false}else x=2.8-(tt-6.4)*3.4;
      at(x);cm.rotation.y=walking?faceWalk:faceCam;cm.position.y=walking?Math.abs(Math.sin(tt*7))*.22:0;cm.rotation.z=walking?Math.sin(tt*7)*.05:0;
      if(tt>=4.3&&!honked){honked=true;Gm.sfx('honk')}
      if(x<-14){gone=true;root.remove(cm)}}}}},
  resize(){if(cam)fit(cam)},
  update(dt,IN){
    if(phase==='won'&&wt<.5)dt*=.3;
    t+=dt;mt-=dt;shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt);cd-=dt;
    px=clamp(px+IN.x*1.6*dt,-1,1);const cx=px*(ROAD-1.4);let rp=clamp(-zc/LEN,0,1);
    if(phase==='drive'){zc-=SPD*dt;spawn-=dt;rp=clamp(-zc/LEN,0,1);if(spawn<=0&&en.length<5+Math.round(rp*4)){const cm=Math.random()<.14,e=cm?{g:camel(0,0),x:(Math.random()*2-1)*(ROAD-2),z:zc-130,boom:0,kind:'camel',vx:(Math.random()-.5)*1.4}:{g:truck(),x:(Math.random()*2-1)*(ROAD-1.5),z:zc-130,boom:0,hp:2,fire:1.2+Math.random()*1.6};if(cm)e.g.rotation.y=Math.PI;else e.bub=placeBubble(e.g,TAUNTS[tauntI++%TAUNTS.length],6.4,3.3);e.g.position.set(e.x,0,e.z);sc.add(e.g);en.push(e);spawn=.5-rp*.12+Math.random()*(.5-rp*.12)}
      if(zc<=-LEN){phase='boss';zc=-LEN;en.forEach(e=>sc.remove(e.g));en=[];const g=new T.Group(),fur=mat(0x2f8a3e,{roughness:.9}),fdk=mat(0x1b5a28,{roughness:.9}),belly=mat(0xa6d96a,{roughness:.8}),bone=mat(0xf3ead0,{roughness:.5}),eyeM=F.glow(0xff2a10),mouthM=mat(0x1a0508,{roughness:1});
        const tor=Sp(g,3.1,0x2f8a3e,0,5.2,0,{m:fur});tor.scale.set(1.15,1.25,.95);const bel=Sp(g,2.3,0xa6d96a,0,4.7,1.15,{m:belly});bel.scale.set(1,1.15,.5);
        for(const s of[-1,1]){Cap(g,.95,2.6,0x1b5a28,s*1.5,1.7,0).material=fdk;Sp(g,1.15,0x1b5a28,s*1.5,.5,.7,{m:fdk}).scale.set(1.1,.55,1.7);for(let k=-1;k<=1;k++)cone(g,.22,.8,0xf3ead0,s*1.5+k*.45,.5,2.0,8).rotation.x=Math.PI/2}
        const mkArm=s=>{const ar=new T.Group();ar.position.set(s*3.5,7.3,0);Sp(ar,1.25,0x2f8a3e,0,0,0,{m:fur});Cap(ar,.8,3.2,0x2f8a3e,0,-1.9,0).material=fur;Sp(ar,1.15,0x1b5a28,0,-3.9,0,{m:fdk});for(let k=-1;k<=1;k++){const c=cone(ar,.2,1.1,0xf3ead0,k*.42,-4.7,.45,8);c.rotation.x=Math.PI}g.add(ar);return ar};
        const armL=mkArm(-1),armR=mkArm(1);
        const hd=new T.Group();hd.position.set(0,9.9,.4);g.add(hd);const sk=Sp(hd,2.3,0x2f8a3e,0,0,0,{m:fur});sk.scale.set(1.15,1,1);
        const sn=Sp(hd,1.15,0xa6d96a,0,-.55,1.85,{m:belly});sn.scale.set(1.2,.8,.75);Sp(hd,.28,0x111111,-.45,-.15,2.65,{seg:8,seg2:6});Sp(hd,.28,0x111111,.45,-.15,2.65,{seg:8,seg2:6});
        for(const s of[-1,1]){const eyeW=Sp(hd,.62,0x221108,s*.95,.55,1.85,{m:mouthM});eyeW.scale.set(1.1,.8,.6);const ey=new T.Mesh(new T.SphereGeometry(.38,14,10),eyeM);ey.position.set(s*.95,.52,2.15);ey.scale.set(1,.8,.5);hd.add(ey);const br=B(hd,1.5,.38,.35,0x143f1c,s*.95,1.2,2.0,{r:.1});br.rotation.z=s*.5;
          const h1=cone(hd,.62,2.4,0xf3ead0,s*1.55,2.0,-.1,12);h1.rotation.z=-s*.55;h1.material=bone;const h2=cone(hd,.4,1.9,0xf3ead0,s*2.55,3.55,-.1,12);h2.rotation.z=-s*1.0;h2.material=bone;
          const ear=cone(hd,.4,1.4,0x1b5a28,s*2.3,.3,-.2,8);ear.rotation.z=-s*1.4}
        B(hd,2.5,.6,.35,0x1a0508,0,-1.25,2.1,{m:mouthM,r:.2});for(let k=-2;k<=2;k++){cone(hd,.17,.55,0xffffff,k*.5,-1.0,2.3,6).rotation.x=Math.PI;if(k%2===0)cone(hd,.15,.45,0xffffff,k*.5,-1.55,2.3,6)}
        for(let k=0;k<7;k++){const sp=cone(hd,.3,1.1,0x1b5a28,(k-3)*.6,1.9-Math.abs(k-3)*.15,-.8,6);sp.rotation.x=-.9}
        const pl=label('KRAMPUS','#ff6a4a');pl.scale.set(3.6,.9,1);pl.position.set(0,12.6,2.1);g.add(pl);
        const core=new T.Mesh(new T.SphereGeometry(.7,16,12),F.glow(0xff7a20));core.position.set(0,5.4,1.9);g.add(core);boss={g,core,hd,armL,armR,x:0,hp:BHP,f:1.1,sh:[],k:0};
        shade(g);g.position.set(0,0,zc-62);sc.add(g);msg='THE TREASURY! Defeat the boss!';mt=3}}
    if((IN.btn||IN.press)&&cd<=0){const m=new T.Mesh(new T.SphereGeometry(.3,10,8),new T.MeshBasicMaterial({color:0xfff07a}));m.position.set(cx,1.1,zc-2.5);sc.add(m);bl.push(m);cd=.24;beep(600,.06,'square',.04)}
    bl.forEach(m=>m.position.z-=85*dt);
    saveT-=dt;if(saveT<=0&&zc<-60){saveT=2;Gm.prog.set({ph:'play',z:Math.max(-LEN,zc),hp})}
    splat=Math.max(0,splat-dt);for(let i=globs.length-1;i>=0;i--){const g=globs[i];g.z+=24*dt;g.m.position.set(g.x,2.2,g.z);if(g.z>zc-1){if(Math.abs(g.x-cx)<2.4){splat=1.6;shake=.2;beep(140,.2,'sawtooth',.08);msg='Camel spit. Gross.';mt=1.6}sc.remove(g.m);globs.splice(i,1)}}
    radioT-=dt;if(radioT<=0&&phase==='drive'){radioT=12;Gm.sfx('radio');msg='Radio: Indiana Jones (kind of)';mt=2.4}
    waveM(matt1,t);
    for(const e of en){if(e.kind==='camel'){e.z+=5.5*dt;e.x=clamp(e.x+e.vx*dt,-(ROAD-1.5),ROAD-1.5);e.g.position.set(e.x,Math.abs(Math.sin(t*4+e.x))*.1,e.z);
        for(const b of bl){if(!b.dead&&!e.spit&&Math.abs(b.position.z-e.z)<3&&Math.abs(b.position.x-e.x)<2.2){b.dead=1;e.spit=1;Gm.sfx('spit');dropBubble(e.g,e.bub);e.bub=placeBubble(e.g,'PFFT!',3.2,4.7);const gm=new T.Mesh(new T.SphereGeometry(.45,10,8),new T.MeshBasicMaterial({color:0x9bd24a}));sc.add(gm);globs.push({m:gm,x:e.x,z:e.z+1})}}
        if(e.z>zc-2.4&&!e.pass){e.pass=1;if(Math.abs(e.x-cx)<2.2){shake=.25;msg='Watch it!';mt=1.3;Gm.sfx('boing');e.gone=1}else if(!e.spit){msg='The camel gives you a thumbs up.';mt=2.2;e.bub=placeBubble(e.g,'Thumbs up!',3.4,4.7);Gm.sfx('honk')}}
        if(e.z>zc+10)e.gone=1;continue}
      if(e.bub){e.bub.visible=e.z>zc-80&&e.z<zc-8&&!e.boom}
      if(e.boom>0){e.boom-=dt;e.g.scale.multiplyScalar(Math.max(.2,1-dt*2.6));e.g.position.y-=dt*2;if(e.boom<=0)e.gone=1;continue}
      e.z+=(10+rp*5)*dt;e.x+=clamp(cx-e.x,-(2.8+rp*1.2)*dt,(2.8+rp*1.2)*dt);e.g.position.set(e.x,0,e.z);e.fire-=dt;if(e.fire<=0&&e.z<zc-18&&e.z>zc-95){e.fire=1.7-rp*.7+Math.random()*1.4;const tt=Math.max(.3,(zc-e.z)/36),m=new T.Mesh(new T.SphereGeometry(.36,10,8),new T.MeshBasicMaterial({color:0xff4a20}));m.position.set(e.x,1.3,e.z+2);m.userData={vx:clamp((cx-e.x)/tt,-7,7)};sc.add(m);eb.push(m);beep(240,.08,'square',.04)}
      for(const b of bl){if(!b.dead&&Math.abs(b.position.z-e.z)<3&&Math.abs(b.position.x-e.x)<1.8){b.dead=1;e.hp--;tint(e.g,(2-e.hp)/2);parts.push(...spark(sc,b.position.clone().setY(1.5),0xff5a30,6,7));if(e.hp<=0){e.boom=.35;tint(e.g,1);if(e.bub)e.bub.visible=false;parts.push(...spark(sc,e.g.position.clone().setY(1.5),0xffaa22,16,10));beep(200,.2,'sawtooth',.1)}else beep(300,.08,'sawtooth',.08);break}}
      if(!e.boom&&e.z>zc-2.4){if(Math.abs(e.x-cx)<2.8){hurt()}e.gone=1}
      if(e.z>zc+8)e.gone=1}
    en=en.filter(e=>{if(e.gone)sc.remove(e.g);return!e.gone});
    for(let i=eb.length-1;i>=0;i--){const m=eb[i];m.position.z+=36*dt;m.position.x+=m.userData.vx*dt;if(m.position.z>zc-1.6){if(Math.abs(m.position.x-cx)<1.7)hurt();sc.remove(m);eb.splice(i,1)}}
    if(boss){boss.k=1-Math.max(0,boss.hp)/BHP;if(boss.k!==boss.kk){boss.kk=boss.k;tint(boss.g,Math.min(1,boss.k*.92))}boss.armL.rotation.z=.55+Math.sin(t*3)*.25;boss.armR.rotation.z=-.55-Math.sin(t*3+1)*.25;boss.armL.rotation.x=Math.sin(t*2)*.2;boss.armR.rotation.x=-Math.sin(t*2)*.2;boss.hd.rotation.y=Math.sin(t*1.7)*.18;boss.hd.rotation.z=Math.sin(t*1.3)*.05;
      boss.x=Math.sin(t*(1.1+boss.k*.9))*(ROAD-2.5);boss.g.position.x=boss.x;boss.g.position.y=Math.abs(Math.sin(t*3))*.4;boss.core.scale.setScalar(1+Math.sin(t*8)*.2);boss.f-=dt;
      if(boss.f<=0&&phase!=='won'){const m=new T.Mesh(new T.SphereGeometry(.7,12,10),new T.MeshBasicMaterial({color:0xff6a10}));m.position.set(boss.x,3,boss.g.position.z+3);sc.add(m);boss.sh.push(m);boss.f=.7-boss.k*.3;m.userData={vx:clamp((cx-boss.x)/.8,-9,9)*.4};if(boss.k>.4){for(const sd of[-1,1]){const m2=m.clone();m2.userData={vx:m.userData.vx+sd*5};sc.add(m2);boss.sh.push(m2)}}beep(180,.2,'sawtooth',.06)}
      for(const s of boss.sh){s.position.z+=28*dt;s.position.x+=(s.userData.vx||0)*dt;s.position.y=Math.max(1.2,s.position.y-1.2*dt);if(s.position.z>zc-2){if(Math.abs(s.position.x-cx)<1.8)hurt();s.dead=1}}
      boss.sh=boss.sh.filter(s=>{if(s.dead)sc.remove(s);return!s.dead});
      for(const b of bl){if(!b.dead&&b.position.z<boss.g.position.z+3&&Math.abs(b.position.x-boss.x)<3.4){b.dead=1;boss.hp--;parts.push(...spark(sc,b.position.clone(),0xffffff,6,8));beep(320,.1,'sawtooth',.08)}}
      if(boss.hp<=0){
        if(phase!=='won'){phase='won';wt=0;boss.sh.forEach(q=>sc.remove(q));boss.sh=[];msg='BOSS DEFEATED!';mt=9;shake=.8;parts.push(...spark(sc,boss.g.position.clone().setY(5),0xffcc33,90,26));parts.push(...spark(sc,boss.g.position.clone().setY(3),0xff5533,50,18));beep(660,.3,'square',.1);setTimeout(()=>beep(880,.4,'triangle',.1),180);setTimeout(()=>beep(1175,.6,'triangle',.1),380)}
        wt+=dt;if(Math.random()<dt*16)parts.push(...spark(sc,boss.g.position.clone().add(new T.Vector3((Math.random()-.5)*5,1.5+Math.random()*8,(Math.random()-.5)*2)),Math.random()<.5?0xffaa22:0xfff0a0,14,12));
        boss.g.rotation.z=Math.sin(wt*30)*.04*Math.max(0,1.6-wt);boss.g.scale.y=Math.max(.02,1-Math.max(0,wt-1)*.9);boss.core.visible=false;tint(boss.g,1);if(wt>1.9)boss.g.visible=false;
        if(wt>2.6)Gm.win()}}
    bl=bl.filter(b=>{if(b.dead||b.position.z<zc-140){sc.remove(b);return false}return true});
    stepParts(sc,parts,dt);
    if(phase==='drive'&&Math.random()<dt*28){const m=new T.Mesh(new T.SphereGeometry(.5,8,6),new T.MeshBasicMaterial({color:0xe6c493,transparent:true,opacity:.5,depthWrite:false}));m.position.set(cx+(Math.random()-.5)*2,.5,zc+2.4);m.userData={l:.9,v:new T.Vector3((Math.random()-.5)*2,1.2,6+Math.random()*3)};sc.add(m);dust.push(m)}
    for(let i=dust.length-1;i>=0;i--){const m=dust[i],u=m.userData;u.l-=dt;m.position.addScaledVector(u.v,dt);m.scale.multiplyScalar(1+dt*2.2);m.material.opacity=Math.max(0,u.l*.5);if(u.l<=0){sc.remove(m);m.material.dispose();dust.splice(i,1)}}
    if(car.userData.fl)car.userData.fl.rotation.y=Math.sin(t*9)*.35;
    car.position.set(cx,0,zc);car.rotation.z=-IN.x*.07+Math.sin(t*14)*.012;car.position.y=Math.abs(Math.sin(t*9))*.07;car.rotation.y=-IN.x*.12;wheels.forEach(w=>w.rotation.x-=(phase==='drive'?SPD:0)*dt/.72);
    follow(sc,new T.Vector3(cx,0,zc-6));
    this.p=clamp(-zc/LEN,0,1);
    function hurt(){hp--;shake=.4;flash=.3;beep(110,.25,'sawtooth',.12);if(hp<=0){hp=4;msg='Rough one — keep going!';mt=2;if(boss)boss.hp=Math.min(BHP,boss.hp+6)}}
    this.skip=()=>{zc=-LEN};this.hp=hp;this.boss=boss;this.msg=msg;this.mt=mt;this.fl=flash;
  },
  render(){const cx=px*(ROAD-1.4);cam.position.set(cx*.65+(shake?(Math.random()-.5)*1.4*shake:0),4.8+(shake?(Math.random()-.5)*1.2*shake:0),zc+10);cam.lookAt(cx*.45,1.7,zc-16);renderer().render(sc,cam)},
  draw(c){
    if(this.fl>0){c.fillStyle=`rgba(255,0,0,${this.fl})`;c.fillRect(0,0,LW,LH)}
    if(splat>0){c.fillStyle=`rgba(150,205,70,${Math.min(.85,splat*.7)})`;[[70,200,46],[150,260,60],[250,190,40],[220,300,52],[100,330,36],[290,260,44]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y+(1.6-splat)*30,r,0,7);c.fill()})}
    for(let i=0;i<4;i++)heart(c,24+i*24,12,9,i<hp?'#ff4d6d':'#3a3a48');
    c.fillStyle='#0008';rr(c,200,14,130,14,7);c.fill();c.fillStyle='#ffd45c';rr(c,200,14,Math.max(8,130*(this.p||0)),14,7);c.fill();txt(c,'PETRA',266,40,11);
    if(boss){c.fillStyle='#000a';c.fillRect(70,48,220,12);c.fillStyle='#e33';c.fillRect(72,50,216*Math.max(0,boss.hp)/BHP,8);txt(c,'FINAL BOSS: KRAMPUS',180,76,12)}
    if(mt>0&&msg)txt(c,msg,LW/2,110,17)}
  }};

// ======================== DAD — 3 holes of golf ========================
G.Dad=function(){
  const H=[
   {par:3,tee:[180,490],cup:[180,70],water:[[90,230,180,50],[20,120,50,90]],sand:[[250,70,70,70],[85,60,60,50],[130,150,100,26]],trees:[[60,360,24],[300,330,24],[40,260,20],[320,200,22]]},
   {par:4,tee:[50,490],cup:[300,80],water:[[170,340,130,70],[250,200,90,60]],sand:[[30,170,80,70],[210,60,60,50],[300,150,50,50]],trees:[[190,240,26],[150,160,24],[100,330,22],[60,270,20],[330,300,22]]},
   {par:3,tee:[180,500],cup:[180,70],water:[[10,190,125,190],[225,190,125,190]],sand:[[100,40,160,26],[135,300,90,26]],trees:[[180,330,20],[180,220,18],[60,420,22],[300,420,22]]}];
  const K=.34,KF=3.4,out=(x,y,r,b)=>x>b[0]-r&&x<b[0]+b[2]+r&&y>b[1]-r&&y<b[1]+b[3]+r;
  let sc,cam,hi,ball,v,aim,pow,pd,charging,strokes,tot,state,st,msg,mt,lastP,t,ballM,aimDots,holeG,camP,parts,wat=[],flagM,fans=[],golfer,club,clubHead,swing=0;
  let bud=[],budSnap=true,caddy,bag,goose,duck,duckT=0,duckB=null,splashAt=null,ps='aim',clapT=0,gaspT=0,rushU=0,matt4,advB=null,jokeG,jokeB=null,gooseB=null,gooseBT=0,ai=0,pi=0;
  const ADV=['Aim for the ball. You have got this.','Hit it straight. Straight is best.','Do not hit the water.','The hole is the little round one.','Swing like you mean it. Or do not.','I carry the bag. You carry the pressure.'];
  const PUNS=['I am not saying I am bad at golf, but the ball has trust issues.','Fore! Tunately, I am on the green.','I would tell you a golf joke, but it is a bit of a stretch.','That was a par-fect swing!','Why wear two pants? In case I get a hole in one.','Golf is just walking with extra anger.'];
  function goosey(){const g=new T.Group(),w=0xf6f6f2;Sp(g,.55,w,0,.85,0).scale.set(.8,.7,1.2);Cap(g,.1,.7,w,0,1.5,.55).rotation.x=-.3;Sp(g,.2,w,0,2.0,.8);const bk=cone(g,.08,.3,0xff9a1a,0,2.0,1.05,8);bk.rotation.x=Math.PI/2;for(const s of[-1,1])Cap(g,.04,.35,0xff9a1a,s*.2,.25,0);Sp(g,.05,0x111,.1,2.05,.95,{seg:6,seg2:6});Sp(g,.05,0x111,-.1,2.05,.95,{seg:6,seg2:6});return shade(g)}
  function duckie(){const g=new T.Group();Sp(g,.4,0xffd21f,0,.3,0).scale.set(1,.8,1.3);Sp(g,.25,0xffd21f,0,.75,.35);const bk=cone(g,.09,.25,0xff7a00,0,.72,.62,8);bk.rotation.x=Math.PI/2;Sp(g,.04,0x111,.1,.82,.52,{seg:6,seg2:6});Sp(g,.04,0x111,-.1,.82,.52,{seg:6,seg2:6});return shade(g)}
  function dadFan(){const f=person(0xf4f4f4,0x2a1a10,0xe8dcc0,{s:.6,sleeve:0xf4f4f4,shoe:0xffffff});Cy(f.userData.head,.28,.28,.14,0x1b5e3a,0,.26,0,{seg:18});B(f.userData.head,.4,.04,.3,0x1b5e3a,0,.2,.3,{r:.02});const tg=F.tag('Not Dad','',3.0);tg.scale.set(3.4,1.25,1);f.add(tg);return f}
  const BUDS=[{n:'Buddy 1',shirt:0x3f5f9f,sleeve:0x9aa0a4,pants:0x8a8f99,hair:0x1a1a1a,cap:0x7d8a78,lens:0x15151a,wide:1.1,say:['Nice one, Carlo!','Bit left, bit left!','Smooth swing.','Water is not your friend.']},
    {n:'Buddy 2',shirt:0x2a3445,sleeve:0x2a3445,pants:0x20242c,hair:0x6a4a2a,cap:0xa28a5a,lens:0x9fb4c8,mirror:1,coat:0x3a6bb0,say:['That is in the hole. Probably.','I am putting money on you.','Read the green!','Gimme. Kidding. Putt it.']},
    {n:'Buddy 3',shirt:0x6a2535,sleeve:0x6a2535,pants:0x3a3a3a,hair:0x7a5a3a,cap:0xe9dfc8,lens:0x7a4a22,say:['Bravo!','Is it windy or is it you?','Mulligan?','Beautiful. Do it again.']}];
  function buddy(i){const c=BUDS[i],b=person(c.shirt,c.hair,c.pants,{s:1,sleeve:c.sleeve,coat:c.coat,shoe:0xf0f0f0}),hd=b.userData.head;if(c.wide)b.scale.x*=c.wide;
    Sp(hd,.29,c.cap,0,.2,-.005,{seg:20,seg2:12}).scale.set(1,.62,1.06);B(hd,.4,.04,.3,c.cap,0,.19,.28,{r:.02});
    for(const sd of[-1,1])B(hd,.115,.08,.04,c.lens,sd*.1,.05,.278,c.mirror?{r:.02,metalness:.9,roughness:.1}:{r:.02});B(hd,.1,.015,.03,0x111111,0,.06,.28,{r:.005});
    const tg=F.tag(c.n,'',2.85);b.add(tg);b.userData.i=i;b.userData.arms.forEach(a=>a.rotation.x=-.15);return shade(b)}
  function budBub(txt){if(!bud.length)return;const k=Math.random()*bud.length|0,b=bud[k];dropBubble(b,b.userData.bb);const bb=placeBubble(b,txt||BUDS[k].say[Math.random()*4|0],3.8,3.5);b.userData.bb=bb;setTimeout(()=>{if(b.userData.bb===bb){dropBubble(b,bb);b.userData.bb=null}},2300)}
  function fanBub(txt){if(bud.length&&Math.random()<.8){budBub(txt);return}if(!fans.length)return;const f=fans[Math.random()*fans.length|0],b=placeBubble(f,txt,3.6/.6,3.2);setTimeout(()=>dropBubble(f,b),1900)}
  function advice(){if(!caddy)return;dropBubble(caddy,advB);advB=placeBubble(caddy,ADV[ai++%ADV.length],3.9/1.05,3.2);const b=advB;setTimeout(()=>{if(advB===b){dropBubble(caddy,advB);advB=null}},3600)}
  function joke(){dropBubble(jokeG,jokeB);jokeB=placeBubble(jokeG,PUNS[pi++%PUNS.length],4.4,3.6);const b=jokeB;setTimeout(()=>{if(jokeB===b){dropBubble(jokeG,jokeB);jokeB=null}},3600)}
  function crowdMesh(parent,pts,sc2){const n=pts.length;if(!n)return;const body=new T.InstancedMesh(new T.CapsuleGeometry(.5,.8,2,6),new T.MeshStandardMaterial({roughness:.9}),n),head=new T.InstancedMesh(new T.SphereGeometry(.42,8,6),new T.MeshStandardMaterial({roughness:.8}),n),o=new T.Object3D(),col=new T.Color(),cols=[0xe74c3c,0x3498db,0xf1c40f,0x9b59b6,0xffffff,0xff8fa3,0x2ecc71,0xe67e22,0x14233f],sk=[0xf0c29b,0xc68a5e,0x8d5a3a];
    pts.forEach((p,k)=>{const s=sc2*(.9+Math.random()*.25);o.position.set(p[0],p[1]+.9*s,p[2]);o.scale.setScalar(s);o.rotation.y=Math.random()*6;o.updateMatrix();body.setMatrixAt(k,o.matrix);col.set(cols[(Math.random()*cols.length)|0]);body.setColorAt(k,col);o.position.y=p[1]+2.0*s;o.updateMatrix();head.setMatrixAt(k,o.matrix);col.set(sk[k%3]);head.setColorAt(k,col)});parent.add(body,head)}
  function pga(g,a,b,ang,i){const dx=Math.sin(ang),dz=Math.cos(ang),px=Math.cos(ang),pz=-Math.sin(ang),len=a.distanceTo(b);
    const spots=[];for(let u=-8;u<len+34;u+=4.8)[-1,1].forEach(sd=>{if(Math.random()<.9){const lat=sd*(26+Math.random()*4);spots.push([a.x+dx*u+px*lat,0,a.z+dz*u+pz*lat])}});crowdMesh(g,spots,1.25);
    [-1,1].forEach(sd=>{const m=new T.Mesh(new T.BoxGeometry(.5,.6,len+46),new T.MeshStandardMaterial({color:0xffffff}));m.position.set(a.x+dx*(len/2+12)+px*sd*23,.5,a.z+dz*(len/2+12)+pz*sd*23);m.rotation.y=ang;g.add(m)});
    const gs=new T.Group();gs.position.set(b.x+dx*32,0,b.z+dz*32);gs.rotation.y=ang;g.add(gs);const sp2=[];
    for(let r=0;r<5;r++){B(gs,76,1.8*(r+1),5,0x8a93a6,0,.9*(r+1),r*5,{r:.1});for(let x=-34;x<=34;x+=2.1)if(Math.random()<.93)sp2.push([x+Math.random()*.6,1.8*(r+1),r*5-.4])}
    crowdMesh(gs,sp2,1.15);B(gs,80,.8,34,0xc0262d,0,15,9,{r:.2});for(const x of[-38,38])Cy(gs,.5,.5,15,0x555a66,x,7.5,18,{seg:8});
    const cb=document.createElement('canvas');cb.width=512;cb.height=300;const q=cb.getContext('2d');q.fillStyle='#0d3b24';q.fillRect(0,0,512,300);q.fillStyle='#fff';q.font='900 44px -apple-system,Segoe UI,sans-serif';q.textAlign='center';q.fillText('LEADERBOARD',256,56);q.font='bold 36px -apple-system,Segoe UI,sans-serif';q.textAlign='left';
    [['1  MAGNO','-9','#ffd45c'],['2  Buddy 1','-4','#fff'],['3  Buddy 2','-2','#fff'],['4  Buddy 3','E','#fff'],['5  The Goose','+3','#fff']].forEach((r,k)=>{q.fillStyle=r[2];q.fillText(r[0],40,112+k*44);q.textAlign='right';q.fillText(r[1],470,112+k*44);q.textAlign='left'});
    const bt=new T.CanvasTexture(cb);bt.colorSpace=T.SRGBColorSpace;const lb=new T.Mesh(new T.PlaneGeometry(12,7),new T.MeshBasicMaterial({map:bt,side:T.DoubleSide}));lb.position.set(a.x+px*-21-dx*4,6.5,a.z+pz*-21-dz*4);lb.lookAt(a.x,6.5,a.z);g.add(lb);Cy(g,.3,.3,3.5,0x555a66,lb.position.x,1.75,lb.position.z,{seg:8});
    [[100,0xe74c3c],[150,0x3498db],[200,0xffffff]].forEach(([y,c])=>{const d=y/1.65;if(d>len)return;[-1,1].forEach(sd=>Cy(g,.7,.7,2.4,c,b.x-dx*d+px*sd*19,1.2,b.z-dz*d+pz*sd*19,{seg:10}))})}
  const W=(x,y)=>new T.Vector3((x-180)*K,0,(y-270)*K);
  function build(i){
    if(holeG)sc.remove(holeG);holeG=new T.Group();wat=[];fans=[];const h=H[i];
    const rough=new T.Mesh(new T.PlaneGeometry(1400,1400),new T.MeshStandardMaterial({map:F.tex((c,w,hh)=>{for(let k=0;k<8;k++){c.fillStyle=k%2?'#4fb34a':'#58c053';c.fillRect(0,k*hh/8,w,hh/8)}},8,256,1,1),roughness:1}));rough.material.map.repeat.set(1,1);rough.rotation.x=-Math.PI/2;rough.position.y=-.02;rough.receiveShadow=true;holeG.add(rough);
    const a=W(...h.tee),b=W(...h.cup),mid=a.clone().add(b).multiplyScalar(.5),len=a.distanceTo(b)+10,ang=Math.atan2(b.x-a.x,b.z-a.z);
    const ft=F.tex((c,w,hh)=>{for(let k=0;k<16;k++){c.fillStyle=k%2?'#8be36c':'#74d25a';c.fillRect(0,k*hh/16,w,hh/16)}},128,256,1,len/22);
    const fw=new T.Mesh(new T.PlaneGeometry(34,len),new T.MeshStandardMaterial({map:ft,roughness:.9}));fw.rotation.x=-Math.PI/2;fw.rotation.z=-ang;fw.position.set(mid.x,.005,mid.z);fw.receiveShadow=true;holeG.add(fw);
    const gr=new T.Mesh(new T.CircleGeometry(15,48),new T.MeshStandardMaterial({color:0xa6f08a,roughness:.7}));gr.rotation.x=-Math.PI/2;gr.position.set(b.x,.015,b.z);gr.receiveShadow=true;holeG.add(gr);{const fr=new T.Mesh(new T.RingGeometry(15,17.5,48),new T.MeshStandardMaterial({color:0x6fdc5c,roughness:.8}));fr.rotation.x=-Math.PI/2;fr.position.set(b.x,.012,b.z);holeG.add(fr)}pga(holeG,a,b,ang,i);
    B(holeG,9,.1,9,0xb9f09a,a.x,.03,a.z,{r:.04});for(const s of[-1,1]){Cy(holeG,.3,.3,.6,s>0?0xe74c3c:0x3498db,a.x+s*4.2,.3,a.z,{seg:10})}
    h.sand.forEach(s=>{const m=new T.Mesh(new T.CylinderGeometry(.5,.5,.1,24),new T.MeshStandardMaterial({color:0xecd28c,roughness:1}));m.scale.set(s[2]*K/2,1,s[3]*K/2);m.position.set((s[0]+s[2]/2-180)*K,.04,(s[1]+s[3]/2-270)*K);m.receiveShadow=true;holeG.add(m)});
    h.water.forEach(s=>{const m=new T.Mesh(new T.PlaneGeometry(s[2]*K,s[3]*K,8,8),new T.MeshStandardMaterial({color:0x2f94e6,roughness:.08,metalness:.3,transparent:true,opacity:.88}));m.rotation.x=-Math.PI/2;m.position.set((s[0]+s[2]/2-180)*K,.05,(s[1]+s[3]/2-270)*K);holeG.add(m);wat.push(m);B(holeG,s[2]*K+.6,.06,s[3]*K+.6,0x6b5a3a,m.position.x,-.03,m.position.z,{r:.02})});
    h.trees.forEach(([x,y,r])=>{const p=W(x,y);tree(holeG,p.x,p.z,r*K*1.2+.5,0x2a7a35,0x3a9a45)});
    for(let k=0;k<200;k++){const sd=k%4,u=Math.random(),X=LW*K/2+4,Z=LH*K/2+4;let x,z;if(sd===0){x=-X-Math.random()*30;z=-Z+u*2*Z}else if(sd===1){x=X+Math.random()*30;z=-Z+u*2*Z}else if(sd===2){x=-X+u*2*X;z=-Z-Math.random()*30}else{x=-X+u*2*X;z=Z+Math.random()*30}tree(holeG,x,z,1.6+Math.random()*1.6,0x2f9a3c,0x45b84e)}
    for(const [w,d,x,z] of[[LW*K,.6,0,-LH*K/2],[LW*K,.6,0,LH*K/2],[.6,LH*K,-LW*K/2,0],[.6,LH*K,LW*K/2,0]])B(holeG,w,1.6,d,0xf2f2f2,x,.8,z,{r:.05});
    cupM=new T.Mesh(new T.CircleGeometry(1.15,24),new T.MeshBasicMaterial({color:0x0a0a0a}));cupM.rotation.x=-Math.PI/2;cupM.position.set(b.x,.03,b.z);holeG.add(cupM);
    poleM=Cy(holeG,.1,.1,10,0xf2f2f2,b.x,5,b.z,{seg:8});const fl=new T.Mesh(new T.PlaneGeometry(3.6,2.1,6,3),new T.MeshStandardMaterial({color:0xe53935,side:T.DoubleSide}));fl.position.set(b.x+1.8,8.8,b.z);holeG.add(fl);flagM=fl;
    const cl=[0xe74c3c,0x3498db,0xf1c40f,0x9b59b6,0x2ecc71,0xe67e22];for(let k=0;k<8;k++){const an=-2.6+k*.5;const f=k===3?dadFan():person(cl[k%6],[0x222,0x6a4a2a,0xddd][k%3],0x33415a,{s:.6,long:k%3===0});f.position.set(b.x+Math.cos(an)*19,0,b.z-8-Math.abs(Math.sin(an))*8);f.rotation.y=Math.PI*.9+an*.3;fans.push(f);holeG.add(shade(f))}
    matt4=mattPerson(holeG,b.x-11,0,b.z-10,.4,1.3);
    sc.add(holeG);
  }
  let cupM,st2=0,blimp,poleM;
  function load(i){if(i>0)Gm.prog.set({ph:'play',hi:i,tot});hi=i;const h=H[i];ball={x:h.tee[0],y:h.tee[1]};lastP={...ball};v={x:0,y:0};aim=Math.atan2(h.cup[1]-h.tee[1],h.cup[0]-h.tee[0]);pow=0;pd=1;charging=false;strokes=0;state='aim';st=0;build(i);camP=null;budSnap=true}
  return{three:true,
  title:'The Magno Open',btn:'SWING',text:'Welcome to the Magno Open. Tilt the joystick left or right to aim. Hold SWING to charge, then let go to hit. Sink all three holes to win the title.',
  init(){sc=scene([[0,'#2f8cff'],[.55,'#7cc4ff'],[1,'#e4f5ff']],0xd4ecff,160,520,0xfff6e0,2.4);cam=new T.PerspectiveCamera(56,1,.5,1400);this.cam=cam;
    sc.add(F.sprite(F.glowTex('rgba(255,245,200,.9)'),300,-120,160,-380,.9));
    for(let i=0;i<14;i++)F.cloud(sc,-300+i*50,110+Math.random()*30,-330-Math.random()*60,12+Math.random()*9);
    for(let i=0;i<12;i++){const s=F.spire(70+Math.random()*40,40+Math.random()*20,i*4.1,0x5fae6a,.62,.35);s.position.set(-330+i*60,0,-330-Math.random()*40);sc.add(s)}
    blimp=(()=>{const g=new T.Group(),c=document.createElement('canvas');c.width=512;c.height=160;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,512,160);x.fillStyle='#c0262d';x.fillRect(0,0,512,22);x.fillRect(0,138,512,22);x.fillStyle='#14233f';x.font='900 64px -apple-system,Segoe UI,sans-serif';x.textAlign='center';x.fillText('MAGNO OPEN',256,100);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const bd=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshStandardMaterial({map:tx,roughness:.6}));bd.scale.set(14,4.6,4.6);g.add(bd);const fn=new T.Mesh(new T.BoxGeometry(.2,5,6),new T.MeshStandardMaterial({color:0xc0262d}));fn.position.set(-13,0,0);g.add(fn);g.position.set(-80,60,-120);sc.add(g);return g})();
    ballM=new T.Mesh(new T.SphereGeometry(.55,28,20),mat(0xffffff,{roughness:.3}));ballM.castShadow=true;sc.add(ballM);aimDots=[];for(let i=0;i<14;i++){const d=new T.Mesh(new T.SphereGeometry(.14,10,8),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9}));sc.add(d);aimDots.push(d)}
    golfer=person(0xf4f4f4,0x2a1a10,0xe8dcc0,{s:1.05,sleeve:0xf4f4f4,shoe:0xffffff});golfer.userData.head.scale.setScalar(1.45);const cap=Cy(golfer.userData.head,.28,.28,.14,0x1b5e3a,0,.26,0,{seg:20});B(golfer.userData.head,.4,.04,.3,0x1b5e3a,0,.2,.3,{r:.02});golfer.userData.arms.forEach(a=>a.rotation.x=-.9);shade(golfer);sc.add(golfer);
    caddy=person(0xc9a46a,0x6a4a2a,0x3a3a3a,{s:1.05,sleeve:0xc9a46a});Cy(caddy.userData.head,.28,.28,.12,0x555555,0,.26,0,{seg:18});B(caddy.userData.head,.4,.04,.3,0x555555,0,.2,.3,{r:.02});caddy.userData.arms.forEach(a=>a.rotation.x=-.2);shade(caddy);sc.add(caddy);
    bag=new T.Group();Cy(bag,.28,.3,1.5,0x5a3b1f,0,.75,0,{seg:14});for(let k=0;k<5;k++){const cl=Cy(bag,.025,.025,1.2,0x9aa0aa,(k-2)*.1,1.9,(k%2)*.05,{seg:6,metalness:.8});cl.rotation.z=(k-2)*.07;B(bag,.1,.14,.2,0x555a66,(k-2)*.13,2.5,0,{r:.02})}shade(bag);sc.add(bag);
    bud=[0,1,2].map(i=>{const b=buddy(i);sc.add(b);return b});goose=goosey();goose.visible=false;sc.add(goose);duck=duckie();duck.visible=false;sc.add(duck);jokeG=new T.Group();sc.add(jokeG);
    club=Cy(sc,.025,.025,1,0x9aa0aa,0,0,0,{seg:6,metalness:.8});clubHead=B(sc,.06,.12,.3,0x555a66,0,0,0,{r:.02,metalness:.7});parts=[];tot=0;t=0;msg='';mt=0;ps='aim';duckT=0;clapT=gaspT=rushU=0;{const R=Gm.resume;if(R&&R.hi!=null){tot=R.tot||0;load(R.hi);msg='Welcome back!';mt=2.2}else load(0)}fit(cam);setTimeout(advice,1200)},
  prize(){const h=H[hi],b=W(...h.cup),d=this.dir||new T.Vector3(0,0,-1);golfer.visible=club.visible=clubHead.visible=caddy.visible=bag.visible=false;bud.forEach(b=>b.visible=false);if(poleM)poleM.visible=false;if(flagM)flagM.visible=false;goose.visible=false;duck.visible=false;aimDots.forEach(a=>a.visible=false);return{sc,cam,anchor:b.clone().setY(.1),cp:b.clone().addScaledVector(d,-15).setY(6.2),look:b.clone().setY(6.6),size:1.75,box:'golf',boxCol:[0x2e8b3a,0xffffff],sub:'Hole in the bag. Great round!'}},
  resize(){if(cam)fit(cam)},
  update(dt,IN){
    t+=dt;mt-=dt;const h=H[hi];
    wat.forEach((m,i)=>{m.position.y=.05+Math.sin(t*2+i)*.02});if(flagM){const p=flagM.geometry.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setZ(k,Math.sin(t*5+x*2)*.26*(x+1.8)/3.6)}p.needsUpdate=true}
    clapT-=dt;gaspT-=dt;{const rushOn=(state==='sunk'&&strokes===1)||state==='fin';rushU=rushOn?Math.min(1,rushU+dt*.6):0;const cw=W(...h.cup);
      fans.forEach((f,i)=>{const hap=state==='sunk'||state==='fin';f.userData.arms.forEach((a,k)=>{if(clapT>0){a.rotation.x=-1.25;a.rotation.z=(k?-.45:.45)+Math.sin(t*22)*.2}else if(gaspT>0){a.rotation.x=-2.2;a.rotation.z=k?-.3:.3}else{a.rotation.x=0;a.rotation.z=hap?(k?-2.7:2.7)+Math.sin(t*10+i)*.3:(k?.1:-.1)}});f.position.y=hap?Math.abs(Math.sin(t*8+i))*.3:0;
        if(rushU>0){const b0=f.userData.base||(f.userData.base=f.position.clone()),tx=cw.x+Math.cos(i*.9+1)*3.2,tz=cw.z+Math.sin(i*.9+1)*3.2+1;f.position.x=b0.x+(tx-b0.x)*rushU;f.position.z=b0.z+(tz-b0.z)*rushU;f.position.y+=Math.abs(Math.sin(t*12+i))*.25*rushU;f.rotation.y=Math.atan2(cw.x-f.position.x,cw.z-f.position.z)}});waveM(matt4,t)}
    if(state==='aim'){aim+=IN.x*1.6*dt;
      if(IN.btn){charging=true;pow+=pd*1.1*dt;if(pow>1){pow=1;pd=-1}if(pow<0){pow=0;pd=1}}
      else if(charging){const sp=120+pow*560;v.x=Math.cos(aim)*sp;v.y=Math.sin(aim)*sp;strokes++;state='roll';charging=false;lastP={...ball};beep(260,.1,'square',.1)}}
    else if(state==='roll'){const steps=4,d=dt/steps;
      for(let s=0;s<steps;s++){const air=Math.hypot(v.x,v.y)>300;ball.x+=v.x*d;ball.y+=v.y*d;let f=1.2;if(!air&&h.sand.some(b=>out(ball.x,ball.y,0,b)))f=4.8;v.x*=Math.exp(-f*d);v.y*=Math.exp(-f*d);
        if(ball.x<10){ball.x=10;v.x=Math.abs(v.x)*.6}if(ball.x>LW-10){ball.x=LW-10;v.x=-Math.abs(v.x)*.6}if(ball.y<10){ball.y=10;v.y=Math.abs(v.y)*.6}if(ball.y>LH-10){ball.y=LH-10;v.y=-Math.abs(v.y)*.6}
        if(!air)for(const [tx,ty,r] of h.trees){const dx=ball.x-tx,dy=ball.y-ty,m=Math.hypot(dx,dy);if(m<r+5){const nx=dx/m,ny=dy/m,dp=v.x*nx+v.y*ny;if(dp<0){v.x-=1.7*dp*nx;v.y-=1.7*dp*ny}ball.x=tx+nx*(r+6);ball.y=ty+ny*(r+6);beep(150,.05,'square',.06)}}
        if(!air&&h.water.some(b=>out(ball.x,ball.y,-4,b))){msg='Splash! +1 stroke';mt=1.6;strokes++;splashAt=W(ball.x,ball.y);parts.push(...spark(sc,W(ball.x,ball.y).setY(.5),0x9fd8ff,18,7));ball={...lastP};v={x:0,y:0};state='aim';beep(100,.3,'sine',.1);break}
        const dc=Math.hypot(ball.x-h.cup[0],ball.y-h.cup[1]),sp=Math.hypot(v.x,v.y);
        if(dc<5&&sp<300){ball.x=h.cup[0];ball.y=h.cup[1];v={x:0,y:0};state='sunk';st=0;tot+=strokes;beep(660,.3,'triangle',.12);setTimeout(()=>beep(880,.4,'triangle',.12),200);parts.push(...spark(sc,W(ball.x,ball.y).setY(1),0xffe066,24,9));break}}
      if(state==='roll'&&Math.hypot(v.x,v.y)<10){v={x:0,y:0};state='aim';pow=0;pd=1}
      if(state==='roll'&&strokes>=9&&Math.hypot(v.x,v.y)<60){ball.x=h.cup[0];ball.y=h.cup[1];state='sunk';st=0;msg='Gimme!';mt=1.5}}
    else if(state==='sunk'){st+=dt;if(st>1.8){if(hi<2)load(hi+1);else{state='fin';st=0;confetti();for(let k=0;k<6;k++)setTimeout(()=>parts.push(...spark(sc,new T.Vector3(W(...H[2].cup).x+(Math.random()-.5)*20,10+Math.random()*6,W(...H[2].cup).z+(Math.random()-.5)*12),[0xff5e9e,0xffd45c,0x5effb0,0x5ec8ff][k%4],30,16)),k*450)}}}
    else if(state==='fin'){st+=dt;if(st>3.4)Gm.win()}
    stepParts(sc,parts,dt,6);
    const bp=W(ball.x,ball.y),spd=Math.hypot(v.x,v.y);ballM.position.set(bp.x,.42+(state==='roll'&&spd>300?Math.min(3.2,(spd-300)/110):0),bp.z);ballM.rotation.x+=spd*dt*.03;if(state==='sunk')ballM.position.y=.42-Math.min(.6,st*1.5);
    this.yds=Math.round(Math.hypot(ball.x-h.cup[0],ball.y-h.cup[1])*K*1.65);this.hi=hi;this.st=strokes;this.par=h.par;this.state=state;this.pow=pow;this.msg=msg;this.mt=mt;this.tot=tot;this.sunkMsg=strokes===1?'HOLE IN ONE!!':strokes<h.par?'Birdie!':strokes===h.par?'Par — nice!':'In the cup!';
    const dir=new T.Vector3(Math.cos(aim),0,Math.sin(aim));
    const rng=(120+pow*560)/1.2*K;aimDots.forEach((d,i)=>{d.visible=state==='aim';const L=(i+1)/aimDots.length*rng;d.position.set(bp.x+dir.x*L,.5,bp.z+dir.z*L);d.scale.setScalar(i===aimDots.length-1?2.4:1+i*.05)});if(blimp){blimp.position.x=-80+Math.sin(t*.05)*60;blimp.position.y=60+Math.sin(t*.3)*2}
    {const right=new T.Vector3(-dir.z,0,dir.x),sw=state==='roll'?Math.max(0,.35-st2)/.35:0;if(state==='roll')st2+=dt;else st2=0;
      golfer.visible=state==='aim'||(state==='roll'&&st2<1.4);
      const gp=bp.clone().addScaledVector(right,1.15).addScaledVector(dir,-.1);if(state==='roll'&&st2>=.35)gp.copy(this.gp||gp);this.gp=gp;
      if(state==='aim'||st2<1.4){golfer.position.set(gp.x,0,gp.z);golfer.rotation.y=Math.atan2(-right.x,-right.z)}
      const hand=new T.Vector3(gp.x-right.x*.55,.95,gp.z-right.z*.55),back=state==='aim'?pow:0,
      head=bp.clone().addScaledVector(dir,-.45-back*1.0).setY(.12+back*1.7);
      if(state==='roll'&&st2<.35){const f=st2/.35;head.copy(bp).addScaledVector(dir,-.45+f*1.4).setY(.1+Math.sin(f*Math.PI)*.4)}
      else if(state==='roll'){head.copy(bp).addScaledVector(dir,1.1).setY(1.3)}
      const dd=head.clone().sub(hand),L=dd.length();club.position.copy(hand).add(head).multiplyScalar(.5);club.scale.set(1,L,1);club.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dd.clone().normalize());clubHead.position.copy(head);clubHead.rotation.y=Math.atan2(dir.x,dir.z);
      club.visible=clubHead.visible=golfer.visible;golfer.userData.arms.forEach((a,i)=>a.rotation.x=-1.0-(state==='aim'?pow*.6:0))}
    {const cw=W(...h.cup);
      if(state!==ps){const old=ps;ps=state;if(state==='roll')joke();else if(state==='aim'){if(old==='roll'){if(splashAt){duck.visible=true;duckT=2.8;duck.position.set(splashAt.x,.12,splashAt.z);dropBubble(duck,duckB);duckB=placeBubble(duck,'Quack.',3.2,1.5);Gm.sfx('quack');gaspT=1.6;Gm.sfx('gasp');fanBub(['Ooooh!','Swimming lessons?','Feed the fish!'][Math.random()*3|0]);splashAt=null}else{clapT=1.8;Gm.sfx('clap');fanBub(['Nice one!','*golf clap*','Bravo.'][Math.random()*3|0])}}advice()}
        else if(state==='sunk'){Gm.sfx('cheer');if(strokes===1)for(let k=0;k<7;k++)setTimeout(()=>parts.push(...spark(sc,new T.Vector3(cw.x+(Math.random()-.5)*14,7+Math.random()*5,cw.z-4+(Math.random()-.5)*8),[0xff5e9e,0xffd45c,0x5effb0,0x5ec8ff][k%4],30,16)),k*260)}}
      if(duckT>0){duckT-=dt;duck.position.x+=2.4*dt;duck.position.y=.12+Math.sin(t*6)*.05;duck.rotation.y=Math.PI/2;ballM.position.set(duck.position.x,duck.position.y+.75,duck.position.z);if(duckT<=0){duck.visible=false;dropBubble(duck,duckB);duckB=null}}
      const gdx=ball.x-h.cup[0],gdy=ball.y-h.cup[1],near=state==='aim'&&Math.hypot(gdx,gdy)<80;
      if(near){if(!goose.visible){goose.visible=true;goose.position.set(cw.x+3,0,cw.z+2)}const gpx=this.gp||bp,dx=gpx.x-goose.position.x,dz=gpx.z-goose.position.z,L=Math.hypot(dx,dz);if(L>2.2){goose.position.x+=dx/L*3.4*dt;goose.position.z+=dz/L*3.4*dt}else{goose.position.x+=Math.cos(t*4)*dt*1.2}goose.rotation.y=Math.atan2(dx,dz);goose.rotation.z=Math.sin(t*10)*.1;gooseBT-=dt;if(gooseBT<=0){gooseBT=2.8;Gm.sfx('honk');dropBubble(goose,gooseB);gooseB=placeBubble(goose,'HONK!',2.4,3.1);const b=gooseB;setTimeout(()=>{if(gooseB===b){dropBubble(goose,gooseB);gooseB=null}},1400)}}else goose.visible=false;
      if(this.gp){const right=new T.Vector3(-dir.z,0,dir.x);caddy.position.set(this.gp.x-right.x*3.1,0,this.gp.z-right.z*3.1);caddy.rotation.y=Math.atan2(right.x,right.z);bag.position.set(caddy.position.x-dir.x*.9,0,caddy.position.z-dir.z*.9);bag.rotation.z=.25;jokeG.position.set(this.gp.x,0,this.gp.z);
        const hapB=state==='sunk'||state==='fin',tgt=this.gp,hole=W(...h.cup);bud.forEach((b,i)=>{const lat=4.6+i*2.3,bk=-1.5+(i%2)*2.4,gx=tgt.x+right.x*lat+dir.x*bk,gz=tgt.z+right.z*lat+dir.z*bk;if(budSnap){b.position.set(gx,0,gz)}const dx=gx-b.position.x,dz=gz-b.position.z,mv=Math.hypot(dx,dz),k=1-Math.exp(-2.2*dt);b.position.x+=dx*k;b.position.z+=dz*k;
          const mvs=Math.min(1,mv/2);b.userData.legs.forEach((l,j)=>l.rotation.x=Math.sin(t*9+j*Math.PI)*.5*mvs);b.position.y=hapB?Math.abs(Math.sin(t*8+i*1.7))*.3:Math.abs(Math.sin(t*9))*.05*mvs;
          const fx=(state==='aim'||state==='roll')?bp.x:hole.x,fz=(state==='aim'||state==='roll')?bp.z:hole.z;b.rotation.y=Math.atan2(fx-b.position.x,fz-b.position.z);
          b.userData.arms.forEach((a,k)=>{if(clapT>0){a.rotation.x=-1.25;a.rotation.z=(k?-.45:.45)+Math.sin(t*22+i)*.2}else if(gaspT>0){a.rotation.x=-2.2;a.rotation.z=k?-.3:.3}else if(hapB){a.rotation.x=0;a.rotation.z=(k?-2.7:2.7)+Math.sin(t*10+i)*.3}else{a.rotation.x=-.15+Math.sin(t*1.5+i+k)*.05;a.rotation.z=k?.1:-.1}})});budSnap=false}}
    follow(sc,bp.clone());this.dir=dir;this.bp=bp;
  },
  render(){const bp=this.bp,dir=this.dir;let want=new T.Vector3(bp.x-dir.x*15,8.4,bp.z-dir.z*15),look=new T.Vector3(bp.x+dir.x*24,0,bp.z+dir.z*24);
    if(state==='fin'){const a=t*.8;want.set(bp.x+Math.cos(a)*16,7,bp.z+Math.sin(a)*16);look.set(bp.x,3,bp.z)}
    if(!camP){camP=want.clone();}camP.lerp(want,state==='roll'?.12:.1);
    cam.position.copy(camP);cam.lookAt(look);renderer().render(sc,cam)},
  draw(c){
    txt(c,`Hole ${(this.hi||0)+1}/3   Par ${this.par||3}   Strokes ${this.st||0}`,LW/2,20,16);if(this.state==='aim')txt(c,'Pin: '+(this.yds||0)+' yds',LW/2,44,15,'#ffe27a');
    if(this.state==='aim'){c.fillStyle='#0008';rr(c,16,LH-34,120,14,7);c.fill();c.fillStyle=pow>.8?'#e33':pow>.5?'#fc3':'#6e6';rr(c,16,LH-34,Math.max(10,120*pow),14,7);c.fill();txt(c,'POWER',76,LH-48,11)}
    if(this.mt>0)txt(c,this.msg,LW/2,60,18);
    if(this.state==='sunk')txt(c,this.sunkMsg,LW/2,LH/2,30,'#ffd45c');
    if(this.state==='fin'){txt(c,'CHAMPION!',LW/2,200,34,'#ffd45c');txt(c,'Total strokes: '+this.tot,LW/2,245,20)}}
  }};

// ======================== PATRICK — conduct the band (football field; lane/HUD stays 2D) ========================
(function(){const base=G.Patrick;
G.Patrick=function(){const g=base();g.three=true;let sc,cam,band=[],lights=[],armL,armR,hL,hR,smooth={x:0,y:0},beams=[],aud=[],signs=[],tuba=null,wrong=null,march=null,ann='',annT=0,deflated=false,lastStreak=0,wrongI=0,wrongT=9,matt3;
  const ou=g.update,oi=g.init,od=g.draw;const say=s=>{ann=s;annT=1.6};
  function instrument(m,k){const gold=mat(0xe9b520,{metalness:.9,roughness:.25}),wood=mat(0x8a4b1e,{roughness:.5});
    if(k===0){const t=Cy(m,.05,.05,.9,0,.25,1.5,.55,{m:gold});t.rotation.x=Math.PI/2;const bell=new T.Mesh(new T.ConeGeometry(.2,.4,20,1,true),gold);bell.rotation.x=-Math.PI/2;bell.position.set(.25,1.5,1.1);m.add(bell);const loop=new T.Mesh(new T.TorusGeometry(.14,.025,8,18),gold);loop.position.set(.1,1.5,.6);m.add(loop)}
    else if(k===1){const d=Cy(m,.45,.45,.4,0xbb2222,0,1.0,.75,{seg:28});d.material=mat(0xcc2b2b,{roughness:.4});Cy(m,.47,.47,.07,0xddd,0,1.22,.75,{m:mat(0xe8e8e8,{metalness:.7})});Cy(m,.47,.47,.07,0xddd,0,.8,.75,{m:mat(0xe8e8e8,{metalness:.7})})}
    else if(k===2){const cv=new T.CatmullRomCurve3([new T.Vector3(0,1.7,.3),new T.Vector3(.1,1.1,.55),new T.Vector3(.2,.7,.7),new T.Vector3(.45,.6,.9),new T.Vector3(.6,.9,.9)]);m.add(new T.Mesh(new T.TubeGeometry(cv,24,.07,10),gold))}
    else if(k===3){B(m,.5,.8,.18,0xb8651a,0,1.15,.55,{m:wood,r:.08});Cy(m,.025,.025,.9,0,.1,1.0,.65,{m:mat(0x222)});B(m,.04,.04,1,0x222,.2,1.5,.9)}
    else B(m,1.1,.2,.5,0x222,0,1.1,.6,{r:.06})}
  function tubaOn(m){const gold=mat(0xe9b520,{metalness:.9,roughness:.25}),tb=new T.Group();const body=new T.Mesh(new T.TorusGeometry(.5,.13,12,28),gold);body.position.set(0,1.15,.6);body.rotation.y=Math.PI/2;tb.add(body);const bell=new T.Group();const cn=new T.Mesh(new T.ConeGeometry(.8,1.1,28,1,true),gold);cn.material.side=T.DoubleSide;cn.position.y=.55;bell.add(cn);bell.position.set(.1,1.9,.62);tb.add(bell);Cy(tb,.04,.04,.7,0,0,1.0,.3,{m:gold,seg:8}).rotation.x=Math.PI/2;tb.userData.bell=bell;tb.userData.body=body;m.add(tb);tuba=tb}
  function hatPop(m){const h=m.userData.hat;if(h&&!h.userData.fly)h.userData.fly={t:0,vx:(Math.random()-.5)*2,vz:(Math.random()-.2)*2,spin:7+Math.random()*6}}
  function crowdSign(text,bg){const c=document.createElement('canvas');c.width=512;c.height=256;const k=c.getContext('2d');k.fillStyle=bg;k.fillRect(0,0,512,256);k.strokeStyle='#fff';k.lineWidth=14;k.strokeRect(7,7,498,242);k.fillStyle='#1b1b1b';k.font='bold 62px -apple-system,Segoe UI,sans-serif';k.textAlign='center';const ws=text.split(' '),ls=[];let cu='';ws.forEach(w=>{const tt=cu?cu+' '+w:w;if(k.measureText(tt).width>440&&cu){ls.push(cu);cu=w}else cu=tt});ls.push(cu);ls.forEach((l,i)=>k.fillText(l,256,(256-ls.length*70)/2+56+i*70));
    const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const g2=new T.Group();const bd=new T.Mesh(new T.PlaneGeometry(7,3.5),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));bd.position.y=2.2;g2.add(bd);Cy(g2,.07,.07,3.2,0xcccccc,0,.9,-.05,{seg:6});return g2}
  g.init=function(){oi.call(g);signs=[];tuba=null;wrong=null;march=null;ann='';annT=0;deflated=false;lastStreak=0;wrongI=0;wrongT=9;g.ev=[];sc=scene([[0,'#050b1e'],[.55,'#16294d'],[1,'#32476f']],0x0f1c3a,60,170,0xdfe8ff,1.5);cam=new T.PerspectiveCamera(58,1,.1,260);g.cam=cam;band=[];lights=[];beams=[];aud=[];
    sc.userData.sun.position.set(0,30,16);sc.userData.sun.target.position.set(0,0,-4);if(sc.userData.sun.shadow){const c=sc.userData.sun.shadow.camera;c.left=-26;c.right=26;c.top=22;c.bottom=-22}
    const turf=F.tex((c,w,h)=>{for(let k=0;k<12;k++){c.fillStyle=k%2?'#2f8f3a':'#37a043';c.fillRect(0,k*h/12,w,h/12)}for(let i=0;i<2500;i++){c.fillStyle='rgba(0,0,0,.05)';c.fillRect(Math.random()*w,Math.random()*h,1,3)}},256,256,1,1);
    const fl=new T.Mesh(new T.BoxGeometry(60,.5,70),new T.MeshStandardMaterial({map:turf,roughness:.95}));fl.position.set(0,-.25,-8);fl.receiveShadow=true;sc.add(fl);
    const wl=mat(0xffffff,{roughness:.8});for(let k=-4;k<=2;k++){const ln=B(sc,60,.02,.22,0xffffff,0,.01,k*5-5,{m:wl,r:.005});for(let h=-1;h<=1;h+=2)for(let q=1;q<=3;q++)B(sc,.1,.02,.5,0xffffff,h*(q*3.2),.01,k*5-5+.3,{m:wl,r:.005})}
    B(sc,.25,.02,70,0xffffff,-28,.01,-8,{m:wl,r:.005});B(sc,.25,.02,70,0xffffff,28,.01,-8,{m:wl,r:.005});
    const endz=new T.Mesh(new T.PlaneGeometry(60,8),new T.MeshStandardMaterial({color:0x8a1230,roughness:.95}));endz.rotation.x=-Math.PI/2;endz.position.set(0,.012,-24);sc.add(endz);
    const ez=F.tex((c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.fillStyle='#ffd45c';c.font='bold 150px -apple-system,Segoe UI,sans-serif';c.textAlign='center';c.fillText('MAGNO',w/2,h*.78)},512,160);ez.colorSpace=T.SRGBColorSpace;
    const ezm=new T.Mesh(new T.PlaneGeometry(26,8),new T.MeshBasicMaterial({map:ez,transparent:true,depthWrite:false}));ezm.rotation.x=-Math.PI/2;ezm.position.set(0,.02,-24);sc.add(ezm);
    Cy(sc,.14,.14,4,0xf2c230,0,2,-27.5,{seg:8});B(sc,6.4,.16,.16,0xf2c230,0,4.1,-27.5,{r:.03});for(const s of[-1,1])B(sc,.16,5,.16,0xf2c230,s*3.2,6.6,-27.5,{r:.03});
    // stands with crowd
    const crowdC=[0x8a1230,0xffd45c,0xffffff,0x3a6fd8,0xe74c3c,0x2e2e3a];
    for(let r=0;r<6;r++){B(sc,70,1.1,3.2,0x7a7f8c,0,.55+r*1.1,-31-r*3.1,{r:.04});}
    const hm=new T.SphereGeometry(.34,8,6),bm=new T.CapsuleGeometry(.3,.3,2,6);
    for(let r=0;r<6;r++)for(let i=0;i<38;i++){const g=new T.Group(),c=crowdC[(i*7+r*3)%6];const bd=new T.Mesh(bm,new T.MeshStandardMaterial({color:c,roughness:.9}));bd.position.y=.55;g.add(bd);const hd=new T.Mesh(hm,new T.MeshStandardMaterial({color:[0xf0c29b,0xc68a5e,0x8d5a3a][(i+r)%3],roughness:.8}));hd.position.y=1.15;g.add(hd);g.position.set(-33+i*1.8+(r%2)*.7,1.1+r*1.1,-30.5-r*3.1);g.userData.ph=Math.random()*6;g.userData.y0=g.position.y;sc.add(g);aud.push(g)}
    // floodlight towers
    const lamp=F.glow(0xfff6d8);for(const s of[-1,1]){Cy(sc,.5,.7,34,0x555a66,s*34,17,-22,{seg:10});const pn=new T.Mesh(new T.BoxGeometry(7,4,.5),lamp);pn.position.set(s*34,35,-21);pn.lookAt(0,10,0);sc.add(pn);const gl=F.sprite(F.glowTex('rgba(255,244,210,.9)'),34,s*34,35,-20,.9);sc.add(gl)}
    for(const s of[-1,1])B(sc,.7,2,22,0x8a1230,s*30.5,1,-6,{r:.05});
    [['Patrick for Best Conductor',-14,2,'#ffd45c'],['We came for the halftime show',-2,3,'#9fe8ff'],['Is that the conductor?',10,1,'#ffb3c7'],['Go Patrick!',20,3,'#b7f5a0'],['Where is the cake?',-24,1,'#ffd45c'],['Conduct harder',25,2,'#d9b3ff'],['Honk if you love Gianeen',5,4,'#ffc48a']].forEach(([tx,x,r,bg])=>{const s=crowdSign(tx,bg);s.position.set(x,1.1+r*1.1+.6,-30.5-r*3.1+1);sc.add(s);signs.push(s)});
    matt3=mattPerson(sc,13,0,-3,-.3,1.2);
    const cols=[0xe8b923,0xc0392b,0x2e86de,0x27ae60,0x8e44ad],hairs=[0x222,0x4a3020,0x111,0x7a5a3a,0xb08a4a];
    const GM=[['Guillermo','Plays by feel'],['Luke','Section boss'],['Calvin','Late. Always.'],['Andrew','Own cowbell'],['Michael','No sheet music'],['Matthew','Snack scout'],['Timothy','Tuba. Loud.'],['Jevh','Air guitarist'],['Allen','Needs a break']];
    GM.forEach((nm,n)=>{const r=Math.floor(n/3),i=n%3,k=n%5;const m=person(0x8a1230,hairs[n%5],0xf4f4f4,{s:1.25,sleeve:0x8a1230,shoe:0xf4f4f4});B(m,.12,.5,.06,0xffd45c,0,1.45,.22,{r:.02});const hh=m.userData.head,hat=new T.Group();hh.add(hat);Cy(hat,.24,.27,.34,0x8a1230,0,.4,0,{seg:18});Cy(hat,.05,.05,.3,0xffffff,0,.7,0,{seg:6});Cy(hat,.27,.27,.04,0x111,0,.24,0,{seg:18});m.userData.hat=hat;m.position.set(-4.4+i*4.4+(r%2)*.9,.15,-5.5-r*3.2);m.rotation.y=Math.PI;m.userData.y0=m.position.y;m.userData.x0=m.position.x;if(n===7)tubaOn(m);else instrument(m,k);m.userData.arms.forEach(a=>a.rotation.x=-.9);const tg=F.tag(nm[0],nm[1],3.15);tg.scale.set(2.5/1.25,.93/1.25,1);m.add(tg);shade(m);sc.add(m);band.push(m)});
    for(let i=0;i<4;i++){const L=new T.SpotLight(0xfff1d0,60,70,.55,.5,1);L.position.set(-18+i*12,22,6);L.target.position.set(-9+i*6,0,-6);sc.add(L,L.target);lights.push(L)}
    const c=new T.Group(),tux=person(0x111114,0x2a1a10,0x111114,{s:1.1,shoe:0x000});tux.rotation.y=Math.PI;c.add(tux);c.position.set(0,0,7.4);sc.add(shade(c));g.cd=tux;
    const dk=mat(0x111114),sk=mat(0xf0c29b);armL=Cap(sc,.1,1,0x111114,0,0,0,{m:dk});armR=Cap(sc,.1,1,0x111114,0,0,0,{m:dk});hL=Sp(sc,.15,0xf0c29b,0,0,0,{m:sk});hR=Sp(sc,.15,0xf0c29b,0,0,0,{m:sk});
    g.baton=Cy(sc,.025,.03,1.3,0xffffff,0,0,0,{seg:8});fit(cam)};
  g.resize=function(){if(cam)fit(cam)};
  g.prize=function(){[armL,armR,hL,hR,g.baton].forEach(o=>o&&(o.visible=false));if(g.cd&&g.cd.parent)g.cd.parent.visible=false;return{sc,cam,anchor:new T.Vector3(0,0,1.5),cp:new T.Vector3(0,3.2,12.5),look:new T.Vector3(0,3.4,1.5),size:.95,trophy:true,boxCol:[0xf2c230,0x8a1230],sub:'First place. The cup is overflowing!'}};
  function limb(m,a,b){const d=b.clone().sub(a),L=d.length();m.position.copy(a.clone().add(b).multiplyScalar(.5));m.scale.set(1,L/1.3,1);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
  g.draw=function(c){od.call(g,c);if(annT>0){c.fillStyle='rgba(0,0,0,.6)';rr(c,40,52,LW-80,26,13);c.fill();txt(c,'ANNOUNCER: '+ann,LW/2,66,12,'#ffd45c')}};
  g.update=function(dt,IN){ou.call(g,dt,IN);if(!cam)return;
    annT-=dt;{const evs=g.ev;if(evs&&evs.length){g.ev=[];evs.forEach(k=>{if(k==='perfect')say(['Perfect!','He is doing it!','Unbelievable form!','The crowd goes wild!'][Math.random()*4|0]);else if(k==='miss'){say(['Oh no.','That is going to hurt.','Flat as a pancake.'][Math.random()*3|0]);hatPop(band[Math.random()*band.length|0]);Gm.sfx('pop')}else if(k==='wrong')say('Wrong way, maestro.')})}
      if(g.streak&&g.streak>=6&&g.streak%6===0&&lastStreak!==g.streak&&!march){lastStreak=g.streak;march={t:0};band.forEach(hatPop);say('Marching band magic!');Gm.sfx('cheer')}
      if(g.misses>=5&&!deflated){deflated=true;say('The tuba has given up.');Gm.sfx('sad');if(tuba){const b=placeBubble(band[7],'Pffffft',3.4/1.25,3.6);setTimeout(()=>dropBubble(band[7],b),3000)}}}
    {const tt=g.tt||0;wrongT-=dt;if(wrongT<=0&&!wrong&&!march&&tt>6){wrongT=12;const m=band[(wrongI++*4+2)%band.length];wrong={m,t:0,b:placeBubble(m,'Wait, which way?',3.6/1.25,3.6)}}
      if(wrong){wrong.t+=dt;const u=Math.sin(Math.min(1,wrong.t/4)*Math.PI);wrong.m.position.x=wrong.m.userData.x0+u*3;wrong.m.rotation.y=Math.PI+u*Math.PI*.9;if(wrong.t>=4){wrong.m.position.x=wrong.m.userData.x0;wrong.m.rotation.y=Math.PI;dropBubble(wrong.m,wrong.b);wrong=null}}
      if(march){march.t+=dt;const u=Math.min(1,march.t/1.8);band.forEach((m,i)=>{m.rotation.y=Math.PI+u*Math.PI*2;m.position.x=m.userData.x0+Math.sin(march.t*10+i)*.35*(1-u)});if(march.t>=1.8){band.forEach(m=>{m.rotation.y=Math.PI;m.position.x=m.userData.x0});march=null}}
      band.forEach(m=>{const h=m.userData.hat,f=h.userData.fly;if(f){f.t+=dt;const u=f.t;h.position.set(f.vx*u,7*u-7*u*u,f.vz*u);h.rotation.set(0,f.spin*u,f.spin*.3*u);if(u>=1){h.userData.fly=null;h.position.set(0,0,0);h.rotation.set(0,0,0)}}});
      if(deflated&&tuba){tuba.scale.y=Math.max(.45,tuba.scale.y-dt*.35);tuba.userData.bell.rotation.z=Math.min(1.2,tuba.userData.bell.rotation.z+dt*.7)}
      signs.forEach((s,i)=>s.rotation.z=Math.sin(tt*2.5+i)*.07);waveM(matt3,tt)}smooth.x+=(IN.x-smooth.x)*Math.min(1,dt*14);smooth.y+=(IN.y-smooth.y)*Math.min(1,dt*14);
    const bz=g.bz||0,t=g.tt||0;
    band.forEach((m,i)=>{m.position.y=m.userData.y0+Math.max(0,Math.sin(t*10+i))*bz*.5;m.rotation.z=Math.sin(t*5+i)*.04*(1+bz*2);m.userData.arms.forEach((a,k)=>a.rotation.x=-.9+Math.sin(t*8+i+k)*.15*bz)});
    aud.forEach((a,i)=>{a.position.y=a.userData.y0+Math.max(0,Math.sin(t*3+a.userData.ph))*.05+(bz>.3?Math.abs(Math.sin(t*9+i+a.userData.ph))*.22:0)});
    lights.forEach((L,i)=>L.intensity=55+bz*35);
    const sL=new T.Vector3(-.45,2.2,7.2),sR=new T.Vector3(.45,2.2,7.2),hl=new T.Vector3(-.9+smooth.x*1.3,2.6-smooth.y*1.0,5.7),hr2=new T.Vector3(.9+smooth.x*1.3,2.6-smooth.y*1.0,5.7);
    hL.position.copy(hl);hR.position.copy(hr2);limb(armL,sL,hl);limb(armR,sR,hr2);g.baton.position.copy(hr2).add(new T.Vector3(0,.35,-.55));g.baton.rotation.x=Math.PI/2.4;g.cd.userData.arms.forEach(a=>a.visible=false)};
  g.render=function(){if(!cam)return;cam.position.set(0,5.4,11.4);cam.lookAt(0,4.2,-6);renderer().render(sc,cam)};
  return g}})();

// ======================== MOM — Patagonia (3D bus ride + hike) ========================
G.Mom=function(){
  let sc,cam,ph,t,x,z,y,vy,secs,lastCk,msg,mt,inv,bus,hero,obs,spawn,bump,bx,cz,photoDone,intObj,doorM=null,wheelsB=[];
  let savedCk=-1,pass=[],bickT=0,bickI=0,bickB=null,bickP=null,gua=null,guaB=null,guaT=0,guaOut=false,watch=[],condor=null,condT=9,feather=null,featB=null,featT=0,matt5=null,mattBus=null,hikers=[],hbub=null;
  const LINES=['That is MY window seat!','I called it at the station!','You called nothing!','Ask the driver.'];
  function fx(dt){
    if(ph==='walk'){waveM(mattBus,t);if(!guaOut&&gua&&Math.hypot(x-gua.position.x,z-gua.position.z)<5){guaOut=true;guaT=0;msg='A guanaco is in your way. Shoo!';mt=2.5;Gm.sfx('meh');guaB=placeBubble(gua,'Meh.',2.8/.9,3.0)}
      if(guaOut&&gua&&gua.visible){guaT+=dt;gua.rotation.y=Math.PI*.1;const g2=guaT>.6;gua.position.x+=dt*(g2?5:.4);gua.position.z-=dt*(g2?3:0);gua.position.y=Math.abs(Math.sin(guaT*9))*.5;if(guaT>2.4){gua.visible=false;dropBubble(gua,guaB);guaB=null}}
      if(doorM){doorM.material.opacity=.5+Math.sin(t*5)*.3;doorM.scale.setScalar(1+Math.sin(t*5)*.12)}}
    else if(ph==='hike'){waveM(matt5,t);if(lastCk!==savedCk&&ph==='hike'){savedCk=lastCk;Gm.prog.set({ph:'play',stage:'hike',ck:lastCk})}
      watch.forEach(w=>{const near=Math.abs(x-w.g.position.x)<9;w.b.visible=near;w.g.rotation.y=-Math.PI/2+Math.sin(t*1.3+w.g.position.x)*.12});
      if(condor){condT-=dt;if(!condor.userData.on&&condT<=0){condor.userData.on=true;condor.userData.drop=false;condor.position.set(x+20,y+8,-1.2);condor.visible=true}
        if(condor.userData.on){condor.position.x-=8*dt;condor.position.y+=Math.sin(t*2)*.01;condor.userData.wl.rotation.z=Math.sin(t*7)*.7;condor.userData.wr.rotation.z=-Math.sin(t*7)*.7;
          if(!condor.userData.drop&&condor.position.x<x+3.5){condor.userData.drop=true;feather=B(sc,.05,.55,.2,0xffffff,condor.position.x,condor.position.y-.6,0,{r:.02});featT=0}
          if(condor.position.x<x-24){condor.userData.on=false;condor.visible=false;condT=16}}}
      if(feather){feather.position.y-=2.4*dt;feather.position.x+=(x-feather.position.x)*Math.min(1,dt*3);feather.rotation.z=Math.sin(t*6)*.8;feather.rotation.x+=dt*2;if(feather.position.y<y+2.5&&Math.abs(feather.position.x-x)<.8){sc.remove(feather);feather=null;featT=2.4;Gm.sfx('pop');featB=placeBubble(hero,'A feather. Good luck?',3.8,2.7)}else if(feather.position.y<y-4){sc.remove(feather);feather=null}}
      if(featT>0){featT-=dt;if(featT<=0){dropBubble(hero,featB);featB=null}}}
    else if(ph==='photo'){
      if(!hikers.length){[[1.3,-1.0,0xe67e22],[-1.2,-1.3,0x27ae60],[.2,-1.9,0x8e44ad]].forEach(([dx,dz,c],i)=>{const h=person(c,[0x222,0x6a4a2a,0xddd][i],0x2d3a55,{s:1});h.position.set(x+dx,y,dz);h.scale.setScalar(.01);h.userData.arms.forEach((a,k)=>{a.rotation.z=k?-2.6:2.6;a.rotation.x=0});sc.add(shade(h));hikers.push(h)})}
      hikers.forEach((h,i)=>{const u=clamp((t-.5-i*.3)/.5,0,1);h.scale.setScalar(Math.max(.01,u));h.userData.arms.forEach((a,k)=>a.rotation.z=(k?-2.6:2.6)+Math.sin(t*9+i)*.25);h.rotation.y=Math.sin(t*3+i)*.2});
      if(t>1.5&&!hbub){hbub=placeBubble(hikers[2],'Photobomb!',3.2,2.6);Gm.sfx('pop')}}
  }
  const SECN=14,GR=30,SP=2.8,grassM=()=>new T.MeshStandardMaterial({map:grassTex('#5f9a3e','#7ab552'),roughness:1}),strata=()=>F.tex((c,w,h)=>{for(let i=0;i<14;i++){c.fillStyle=`hsl(${28+Math.random()*8},${25+Math.random()*10}%,${32+Math.random()*14}%)`;c.fillRect(0,i*h/14,w,h/14)}for(let i=0;i<600;i++){c.fillStyle='rgba(0,0,0,.07)';c.fillRect(Math.random()*w,Math.random()*h,3,2)}},128,128,1,1);
  const mkSecs=()=>{const s=[];let xx=0,top=0;for(let i=0;i<SECN;i++){const L=13,last=i===SECN-1;s.push({x0:xx,x1:xx+L,top,tramp:!last,rocks:last?[]:[0,1,2].map(k=>xx+3.6+k*3+(Math.random()-.5)*.8)});xx+=L+1.6;top+=2.4}return s};
  function guanaco(){const g=new T.Group(),c=0xc08a50;const b=Cap(g,.5,1.1,c,0,1.5,0);b.rotation.x=Math.PI/2;Cap(g,.14,1.0,c,0,2.2,.9).rotation.x=.25;Sp(g,.22,0xe9d6b8,0,2.85,1.15).scale.set(.9,.9,1.4);for(const s of[-1,1])cone(g,.07,.3,0x8a5d30,s*.12,3.1,1.0,8);
    Cap(g,.08,.2,0xe9d6b8,0,2.8,1.4);[[-.3,-.7],[.3,-.7],[-.3,.7],[.3,.7]].forEach(([a,bb])=>Cap(g,.07,.85,0x8a5d30,a,.55,bb));B(g,.2,.12,.5,0xe9d6b8,0,1.6,-1.2,{r:.05});return shade(g)}
  function sky(){return [[0,'#4f9be0'],[.6,'#a9d4f5'],[1,'#e8f3ff']]}
  return{three:true,
  title:'Patagonia Adventure',btn:'JUMP',text:'Welcome to Patagonia. Walk to the bus and get in. Drive to Torres del Paine, then hike up to the lookout. Joystick moves you, JUMP jumps. Trampolines help on the steep parts.',
  init(){sc=scene(sky(),0xcfe4f5,45,260,0xfff2dc,2.1);cam=new T.PerspectiveCamera(60,1,.1,700);this.cam=cam;ph='walk';t=0;msg='';mt=0;inv=0;bump=0;photoDone=false;$('polaroid').style.display='none';
    // ---- bus interior
    savedCk=-1;pass=[];bickT=1;bickI=0;bickB=null;bickP=null;guaOut=false;guaT=0;guaB=null;watch=[];condor=null;condT=9;feather=null;featB=null;hikers=[];hbub=null;
    hero=person(0xe91e63,0x3a2414,0x2d3a55,{long:true,s:1});sc.add(shade(hero));this.buildWorld();x=12;z=1.5;msg='Go in and drive the bus';mt=4;
    gua=guanaco();gua.scale.setScalar(.9);gua.position.set(3.4,0,-2.6);gua.rotation.y=Math.PI/2;sc.add(gua);
    mattBus=mattPerson(sc,6.5,0,-10,Math.PI/2,1.1);
    {const R=Gm.resume;if(R&&R.stage==='drive'){x=11;this.startDrive();ph='drive';msg='Welcome back!';mt=2}else if(R&&R.stage==='hike'){this.startHike();lastCk=Math.min(R.ck||0,SECN-1);x=secs[lastCk].x0+1;y=secs[lastCk].top;msg='Welcome back!';mt=2}}
    this.fit()},
  fit(){fit(cam)},resize(){if(cam)fit(cam)},
  prize(){if(!secs||!secs[SECN-1]){this.startHike();x=secs[SECN-1].x1-1.4;y=secs[SECN-1].top;hero.position.set(x,y,0);hero.rotation.y=0}const e=secs[SECN-1];$('polaroid').style.display='none';return{sc,cam,anchor:new T.Vector3(e.x1+6,e.top-.1,2.6),cp:new T.Vector3(e.x1+1,e.top+3.4,10),look:new T.Vector3(e.x1+6,e.top+3.2,2.6),size:1.05,box:'pack',boxCol:[0xc0392b,0xf2c230],sub:'Something was shimmering in the lake',extra:(root,S,ctx)=>{const e=secs[SECN-1],d=duckModel();d.scale.setScalar(1.2*S);d.position.y=.05;root.add(d);hero.visible=true;hbub&&dropBubble(hikers[2],hbub);hikers.forEach(h=>h.visible=false);const p0=hero.position.clone(),p1=new T.Vector3(e.x1+4.6,e.top-.3,1.6);let splashed=false;hero.userData.arms.forEach((a,k)=>{a.rotation.z=k?-2.6:2.6});
      return(tt)=>{const u=clamp((tt-.3)/1.1,0,1);hero.position.lerpVectors(p0,p1,u);hero.position.y+=Math.sin(u*Math.PI)*3.4;hero.rotation.y=Math.PI/2*(1-u)+u*0;hero.userData.legs.forEach((l,i)=>l.rotation.x=u<1?-.6:0);if(u>=1){hero.position.y=p1.y+Math.sin(tt*3)*.07;if(!splashed){splashed=true;ctx.burst(p1.clone().setY(p1.y+.4),0x9fd8ff,36,10);ctx.burst(p1.clone().setY(p1.y+.4),0xffffff,20,7);Gm.sfx('pop')}}
        d.position.y=.05+Math.sin(tt*2.2)*.06;d.rotation.y=tt*.8}}}},
  buildWorld(){sc.background=F.skyTex(sky());sc.fog=new T.Fog(0xcfe4f5,40,300);
    const hf=(xx,zz)=>{const d=Math.abs(xx),k=F.smooth(6,40,d);return k*(F.fbm(xx*.02,zz*.02)*12+F.fbm(xx*.08,zz*.08)*2)-.02};
    const gp=F.terrain(560,1500,LOW?110:190,LOW?260:360,hf,(xx,zz,yy,c)=>{const n=F.vn(xx*.15,zz*.15),m=F.smooth(0,10,yy);c.setRGB(.55+.12*n-.08*m,.55+.1*n-.02*m,.3+.06*n)});gp.position.set(0,0,-700);sc.add(gp);
    const rt=F.tex((c,w,h)=>{c.fillStyle='#4a4a50';c.fillRect(0,0,w,h);for(let i=0;i<2500;i++){const v=55+Math.random()*35|0;c.fillStyle=`rgb(${v},${v},${v+4})`;c.fillRect(Math.random()*w,Math.random()*h,2,2)}c.fillStyle='#eee';c.fillRect(w*.04,0,w*.02,h);c.fillRect(w*.94,0,w*.02,h);c.fillStyle='#f2c230';for(let k=0;k<2;k++)c.fillRect(w*.49,k*h/2,w*.02,h/4)},128,128,1,1400/12);
    const rd=new T.Mesh(new T.PlaneGeometry(9.5,1500),new T.MeshStandardMaterial({map:rt,roughness:.85}));rd.rotation.x=-Math.PI/2;rd.position.set(0,.04,-640);rd.receiveShadow=true;sc.add(rd);
    for(let i=0;i<300;i++){const s=Math.random()<.5?-1:1,xx=s*(8+Math.random()*90),zz=30-Math.random()*760,hy=hf(xx,zz),k=Math.random();
      if(k<.4){const bsh=Sp(sc,.8+Math.random()*.9,[0x7d8a4a,0x8c9a52,0x6b7a3e][i%3],xx,hy+.4,zz,{seg:10,seg2:8});bsh.scale.y=.6}
      else if(k<.62){const r=F.rock(.8+Math.random()*1.6,0x8a8176,i);r.position.set(xx,hy+.4,zz);sc.add(r)}
      else if(k<.82)tree(sc,xx,zz,.7+Math.random()*.7,0x4f7a3a,0x628f45).position.y=hy;
      else{const g=guanaco();g.position.set(xx,hy,zz);g.rotation.y=Math.random()*6;sc.add(g)}}
    const lake=new T.Mesh(new T.PlaneGeometry(260,200),new T.MeshStandardMaterial({color:0x45b5da,roughness:.08,metalness:.35}));lake.rotation.x=-Math.PI/2;lake.position.set(-105,.03,-430);sc.add(lake);
    const tt=[[-12,60,9],[0,78,10],[13,56,8.5]];tt.forEach(([dx,h,r],i)=>{const s=F.spire(h,r,i*7.1,0x6f6a66,.78,.5);s.position.set(14+dx,0,-880);sc.add(s)});
    for(let i=0;i<10;i++){const s=F.spire(55+Math.random()*60,30+Math.random()*25,i*2.2,0x7a808a,.55,.3);s.position.set(-260+i*60,0,-930-Math.random()*60);sc.add(s)}
    for(let i=0;i<6;i++)F.cloud(sc,-200+i*80,110+Math.random()*30,-500-Math.random()*300,10+Math.random()*8);
    const sign=new T.Group();Cy(sign,.1,.1,3.2,0x6b4a2b,0,1.6,0);B(sign,3.4,1.3,.2,0x2e7d32,0,3.4,0,{r:.06});sign.position.set(7,0,-700);sc.add(shade(sign));
    bus=new T.Group();const bm=mat(0x1976d2,{metalness:.4,roughness:.35});B(bus,3.1,2.9,9.4,0,0,1.95,0,{m:bm,r:.35});B(bus,3.16,.5,9.46,0xffffff,0,2.9,0,{r:.2});B(bus,3.14,.8,9.44,0xffffff,0,1.0,0,{r:.2});
    for(let i=0;i<5;i++)for(const s of[-1,1])B(bus,.1,.85,1.3,0x16202c,s*1.58,2.55,-3.2+i*1.6,{r:.04,metalness:.6,roughness:.1});B(bus,2.7,1.4,.12,0x16202c,0,2.5,-4.72,{r:.08,metalness:.6,roughness:.1});
    for(const s of[-1,1]){const l=new T.Mesh(new T.SphereGeometry(.2,12,8),F.glow(0xfff2c0));l.position.set(s*1.1,1.1,-4.72);bus.add(l);const r=new T.Mesh(new T.BoxGeometry(.5,.2,.08),F.glow(0xff3030));r.position.set(s*1.1,1.2,4.72);bus.add(r)}
    wheelsB=[];[[-1.55,-3],[1.55,-3],[-1.55,3],[1.55,3]].forEach(([a,b])=>{const w=new T.Group();const tr=Cy(w,.65,.65,.55,0x111,0,0,0,{seg:24});const hb=Cy(w,.35,.35,.58,0xb8bcc4,0,0,0,{metalness:.8,roughness:.3});tr.rotation.z=hb.rotation.z=Math.PI/2;w.position.set(a,.65,b);bus.add(w);wheelsB.push(w)});
    B(bus,.12,2.0,1.4,0xe8f0f8,1.6,1.5,-2.4,{r:.04});shade(bus);sc.add(bus);bx=0;cz=0;obs=[];spawn=1;t=0;
    doorM=new T.Mesh(new T.RingGeometry(.7,1.0,32),new T.MeshBasicMaterial({color:0xffd45c,transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false}));doorM.rotation.x=-Math.PI/2;doorM.position.set(2.7,.08,-2.4);sc.add(doorM)},
  startDrive(){Gm.prog.set({ph:'play',stage:'drive'});hero.visible=false;if(gua)gua.visible=false;if(doorM)doorM.visible=false;t=0},
  startHike(){while(sc.children.length>3)sc.remove(sc.children[sc.children.length-1]);
    sc.background=F.skyTex(sky());sc.fog=new T.Fog(0xcfe4f5,50,330);secs=mkSecs();const stM=new T.MeshStandardMaterial({map:strata(),roughness:1});
    secs.forEach((s,i)=>{const cx=(s.x0+s.x1)/2,len=s.x1-s.x0;const bd=new T.Mesh(new T.BoxGeometry(len,s.top+30,7),stM);bd.position.set(cx,(s.top-30)/2,0);bd.receiveShadow=true;sc.add(bd);
      const gt=new T.Mesh(new T.BoxGeometry(len+.1,.3,7.1),grassM());gt.material.map.repeat.set(len/2,3.5);gt.position.set(cx,s.top-.13,0);gt.receiveShadow=true;sc.add(gt);
      if(s.tramp){const tx=s.x1-.85;const pad=Cy(sc,1.15,1.15,.18,0x2196f3,tx,s.top+.25,0,{seg:28,metalness:.2,roughness:.4});pad.castShadow=true;Cy(sc,1.25,1.25,.14,0x143f8a,tx,s.top+.12,0,{seg:28});for(let k=0;k<10;k++){const a=k/10*6.28;Cy(sc,.04,.04,.4,0xaaaaaa,tx+Math.cos(a)*1.0,s.top+.1,Math.sin(a)*1.0,{seg:6,metalness:.8})}}
      s.rocks.forEach((r,k)=>{const m=F.rock(.58,0x7a7a7a,i*3+k);m.position.set(r,s.top+.35,0);sc.add(m)});
      for(let k=0;k<4;k++)tree(sc,cx+(Math.random()-.5)*11,-2.2-Math.random()*1.4,.5+Math.random()*.3,0x3d7a3a,0x4f8f45).position.y=s.top;
      for(let k=0;k<16;k++){const f=Sp(sc,.09,[0xffd45c,0xff6b9e,0xffffff][k%3],s.x0+Math.random()*len,s.top+.18,-1.2+Math.random()*2.4,{seg:8,seg2:6})}});
    const e=secs[SECN-1];const lakeEnd=new T.Mesh(new T.PlaneGeometry(46,24),new T.MeshStandardMaterial({color:0x4fc3f7,roughness:.06,metalness:.4}));lakeEnd.rotation.x=-Math.PI/2;lakeEnd.position.set(e.x1+12,e.top-.1,0);sc.add(lakeEnd);
    Cy(sc,.05,.05,2.6,0xffffff,e.x1-.4,e.top+1.3,-1.4,{seg:8});const fl=B(sc,1.3,.8,.04,0xe53935,e.x1+.25,e.top+2.2,-1.4,{r:.01});
    [[-14,52,8],[0,70,9],[14,48,7.5]].forEach(([dx,h,r],i)=>{const s=F.spire(h,r,i*5.3,0x6f6a66,.74,.5);s.position.set(e.x1+6+dx,e.top-4,-48);sc.add(s)});
    for(let i=0;i<12;i++){const s=F.spire(40+Math.random()*50,26+Math.random()*16,i*2.9,0x7a808a,.6,.3);s.position.set(-60+i*38,-10,-110-Math.random()*50);sc.add(s)}
    for(let i=0;i<7;i++)F.cloud(sc,-60+i*50,e.top+34+Math.random()*10,-90,8+Math.random()*5);
    sc.add(F.sprite(F.glowTex('rgba(255,240,190,.9)'),150,e.x1-40,e.top+60,-150,.7));
    watch=[];[3,7,10].forEach(i=>{const s=secs[i],g=guanaco();g.scale.setScalar(.9);g.position.set(s.x0+7.8,s.top,-1.5);g.rotation.y=-Math.PI/2;sc.add(g);const b=placeBubble(g,'Hmph.',2.6/.9,3.5);b.visible=false;watch.push({g,b})});
    matt5=mattPerson(sc,secs[5].x0+10,secs[5].top,-.9,-Math.PI/2,1.0);
    {const cd=new T.Group(),dk=mat(0x1d1d22,{roughness:.8});Cap(cd,.35,1.0,0x1d1d22,0,0,0,{m:dk}).rotation.z=Math.PI/2;Sp(cd,.22,0xf2f2f2,-.95,.1,0);cone(cd,.07,.25,0xe0b040,-1.15,.05,0,6).rotation.z=Math.PI/2;
      for(const s of[-1,1]){const w=new T.Group();B(w,2.6,.07,.9,0x1d1d22,s*1.3,0,0,{m:dk,r:.03});w.position.set(0,.1,0);cd.add(w);cd.userData[s<0?'wl':'wr']=w}cd.visible=false;shade(cd);sc.add(cd);condor=cd}
    sc.add(hero);hero.visible=true;hero.rotation.y=Math.PI/2;hero.scale.setScalar(1);const hat=Sp(hero.userData.head,.3,0xd24a43,0,.12,0,{seg:16,seg2:8});hat.scale.set(1,.45,1);B(hero.userData.head,.7,.04,.7,0xd24a43,0,.12,0,{r:.01});B(hero,.5,.65,.28,0x2e7d32,0,1.35,-.3,{r:.12});
    x=secs[0].x0+1;y=secs[0].top;vy=0;lastCk=0;ph='hike';t=0;msg='Hike to Mirador Las Torres!';mt=2.5;inv=0},
  update(dt,IN){
    t+=dt;mt-=dt;inv=Math.max(0,inv-dt);bump=Math.max(0,bump-dt);
    if(ph==='walk'){const px=x,pz=z;x=clamp(x+IN.y*3.6*dt,2.1,13);z=clamp(z-IN.x*3.6*dt,-12,9);if(Math.abs(z)<5.2&&x<2.1){x=2.1}hero.position.set(x,0,z);const mv=Math.hypot(IN.x,IN.y)>.15;if(mv)hero.rotation.y=Math.atan2(x-px,z-pz);hero.userData.legs.forEach((l,i)=>l.rotation.x=mv?Math.sin(t*10+i*3.14)*.6:0);hero.userData.arms.forEach((a,i)=>a.rotation.x=mv?-Math.sin(t*10+i*3.14)*.5:0);follow(sc,new T.Vector3(x,0,z));
      if(Math.hypot(x-2.7,z+2.4)<1.5){this.startDrive();ph='drive';msg='Buckle up!';mt=1.6;beep(440,.2,'triangle');Gm.sfx('honk')}}
    else if(ph==='drive'){bx=clamp(bx+IN.x*8*dt,-3.6,3.6);cz-=24*dt;spawn-=dt;
      if(spawn<=0){let g;if(Math.random()<.5)g=guanaco();else{g=new T.Group();const r=F.rock(1.2,0x7a756c,spawn*9);r.position.y=.8;g.add(r)}g.position.set((Math.random()*2-1)*3.6,0,cz-130);g.userData.hit=0;sc.add(g);obs.push(g);spawn=.8+Math.random()*.7}
      for(const o of obs){if(!o.userData.hit&&o.position.z>cz-4&&o.position.z<cz+4&&Math.abs(o.position.x-bx)<2.4){o.userData.hit=1;bump=.5;cz+=9;beep(110,.2,'sawtooth',.12)}}
      obs=obs.filter(o=>{if(o.position.z>cz+15){sc.remove(o);return false}return true});
      bus.position.set(bx,0,cz);bus.rotation.z=Math.sin(bump*40)*.04;bus.rotation.y=-IN.x*.08;wheelsB.forEach(w=>w.rotation.x-=24*dt/.65);follow(sc,new T.Vector3(bx,0,cz-8));
      if(-cz>=700){this.startHike()}}
    else if(ph==='hike'){const px0=x;x+=IN.x*SP*1.1*(vy!==0||y>(secs[lastCk].top+.01)?1.7:1)*dt;let onG=false;const py=y;
      vy-=GR*dt;y+=vy*dt;
      for(let i=0;i<secs.length;i++){const s=secs[i];
        if(x>s.x0-.2&&x<s.x1+.2){if(py>=s.top-.05&&y<=s.top&&vy<=0){y=s.top;const tr=s.tramp&&x>s.x1-1.7;if(tr){vy=16.5;Gm.sfx('boing');lastCk=i}else{vy=0;onG=true;lastCk=Math.max(lastCk,i)}}
          else if(y<s.top-.2&&y>s.top-4){if(px0<=s.x0-.2)x=s.x0-.21;else if(px0>=s.x1+.2)x=s.x1+.21}}}
      if(IN.press&&onG){vy=12;beep(500,.1,'square',.06)}
      for(const s of secs)for(const r of s.rocks){if(inv<=0&&Math.abs(x-r)<.55&&y<s.top+.9&&y>=s.top-.3){inv=1;x-=1.4;vy=6;msg='Oof! A rock.';mt=1;beep(120,.2,'sawtooth',.1)}}
      if(y<secs[lastCk].top-7){const s=secs[lastCk];x=s.x0+1;y=s.top;vy=0;msg='Back on the trail!';mt=1.2}
      hero.position.set(x,y,0);const mv=onG&&Math.abs(IN.x)>.1;hero.userData.legs.forEach((l,i)=>l.rotation.x=mv?Math.sin(t*12+i*3.14)*.8:(!onG?(i?-.5:.5):0));hero.userData.arms.forEach((a,i)=>a.rotation.x=mv?-Math.sin(t*12+i*3.14)*.7:(!onG?-.8:0));hero.visible=!(inv>0&&Math.floor(t*20)%2);
      this.prog=clamp(x/(secs[SECN-1].x1-1.4),0,1);follow(sc,new T.Vector3(x,y,0));
      if(x>secs[SECN-1].x1-1.4){ph='photo';t=0;hero.rotation.y=0;hero.position.set(x,y,0);hero.visible=true;hero.userData.arms.forEach((a,i)=>{a.rotation.x=0;a.rotation.z=i?-2.5:2.5});hero.userData.legs.forEach(l=>l.rotation.x=0)}}
    else if(ph==='photo'){
      if(t>=3&&!photoDone){photoDone=true;$('flash').style.display='block';$('flash').style.transition='none';$('flash').style.opacity=1;this.render();const url=$('g3').toDataURL('image/jpeg',.88);$('polImg').src=url;beep(1200,.08,'square',.1);
        setTimeout(()=>{$('flash').style.transition='opacity .4s';$('flash').style.opacity=0;$('polaroid').style.display='flex'},120);setTimeout(()=>{$('flash').style.display='none'},700)}
      if(t>6.6){$('polaroid').style.display='none';Gm.win()}}
    fx(dt);this.S={ph,x,y,secs};
  },
  render(){
    if(ph==='walk'){cam.position.set(20,8.2,z*.3-.5);cam.lookAt(1.5,1.4,z*.35-.8)}
    else if(ph==='drive'){cam.position.set(bx*.7,7.5,cz+19);cam.lookAt(bx*.5,2.5,cz-30)}
    else if(ph==='hike'){const tx=x+1.2,ty=y+3.4;cam.position.x+=(tx-cam.position.x)*.15;cam.position.y+=(ty-cam.position.y)*.12;cam.position.z=14;cam.lookAt(cam.position.x+.4,cam.position.y-1.7,0)}
    else if(ph==='photo'){cam.position.set(x+.2,y+1.7,5.4);cam.lookAt(x,y+1.9,0)}
    renderer().render(sc,cam)},
  draw(c){
    if(ph==='walk')txt(c,'Go in and drive the bus',LW/2,70,18);
    if(ph==='drive'){c.fillStyle='#0008';rr(c,20,14,320,16,8);c.fill();c.fillStyle='#ffd45c';rr(c,20,14,Math.max(10,320*clamp(-cz/700,0,1)),16,8);c.fill();txt(c,'Torres del Paine →',LW/2,48,14)}
    if(ph==='hike'){txt(c,'Trampolines help you climb. JUMP clears rocks.',LW/2,20,13);c.fillStyle='#0008';rr(c,20,40,320,10,5);c.fill();c.fillStyle='#ffd45c';rr(c,20,40,Math.max(8,320*(this.prog||0)),10,5);c.fill()}
    if(ph==='photo'&&t<3)txt(c,String(3-Math.floor(t)),LW/2,LH/2,110,'#fff');
    if(mt>0&&msg)txt(c,msg,LW/2,100,18)}
  }};

// ======================== GIANEEN — 3D clinic room behind the quiz ========================
(function(){
let sweat,matt2,cel=null,bub='',bn=0,bt=0,r3=null,sc,cam,doc,pats=[],cur=-1,t=0,raf=0,react=0,mood=0,on=false,walk=0;
const looks=[{n:'Victoria',r:'Patient',shirt:0xe86f9a,hair:0x2a1a10,pants:0x33415a,long:1},{n:'Jordane',r:'Patient',shirt:0x5b8fd6,hair:0x7a4a2a,pants:0x2a3548,bun:1},{n:'Andreina',r:'Patient',shirt:0x8e6fd0,hair:0x1a1a1a,pants:0x3a3a4a,long:1},{n:'Alexis',r:'Patient',shirt:0x3fb59a,hair:0x4a2a1a,pants:0x33415a},{n:'Sara',r:'Patient',shirt:0xe0a030,hair:0x8a5a2a,pants:0x4a4a5a,long:1},{n:'Phoebe',r:'Patient',shirt:0xd05a4a,hair:0x2a1a10,pants:0x2a3548,bun:1},{n:'Francine',r:'Patient',shirt:0x4a90c2,hair:0x1a1a1a,pants:0x3a3a4a,long:1},{n:'Tara',r:'Patient',shirt:0xb06fb0,hair:0x6a3a1a,pants:0x33415a},{n:'Rachel',r:'Patient',shirt:0x6fbf6a,hair:0xc9a050,pants:0x4a4a5a,long:1}];
function build(){
  r3=setupR(new T.WebGLRenderer({canvas:$('q3'),antialias:true}));
  sc=scene([[0,'#e6f1f8'],[1,'#e6f1f8']],0xdcecf5,20,60,0xfff7ea,1.8);sc.userData.sun.position.set(6,14,10);sc.userData.sun.target.position.set(0,0,0);cam=new T.PerspectiveCamera(46,1,.1,80);
  const tile=F.tex((c,w,h)=>{c.fillStyle='#eef2f5';c.fillRect(0,0,w,h);c.strokeStyle='#cfd8de';c.lineWidth=2;c.strokeRect(0,0,w,h)},64,64,16,12);
  const fl=new T.Mesh(new T.BoxGeometry(16,.2,12),new T.MeshStandardMaterial({map:tile,roughness:.35}));fl.position.y=-.1;fl.receiveShadow=true;sc.add(fl);
  B(sc,16,6.4,.3,0xd9ecf6,0,3.1,-4,{r:.04});B(sc,.3,6.4,12,0xc7e0ee,-8,3.1,0,{r:.04});B(sc,.3,6.4,12,0xc7e0ee,8,3.1,0,{r:.04});B(sc,16,.3,.4,0x9bb8c8,0,.15,-3.9,{r:.04});
  B(sc,3.2,2.3,.12,0x8fd0ff,-3.4,3.7,-3.82,{r:.04,emissive:0x4a90b8,emissiveIntensity:.3,roughness:.05});for(const dx of[-1,0,1])B(sc,.08,2.3,.16,0xffffff,-3.4+dx*1.6,3.7,-3.78,{r:.02});B(sc,3.4,.1,.16,0xffffff,-3.4,3.7,-3.78,{r:.02});B(sc,3.4,.18,.3,0xffffff,-3.4,2.5,-3.75,{r:.05});
  const poster=new T.Group();B(poster,2.4,3.2,.1,0xffffff,0,0,0,{r:.03});B(poster,.5,1.5,.06,0xe74c3c,-.5,.4,.08,{r:.03});Cap(poster,.28,.8,0xf5b7a0,.35,.5,.08);Sp(poster,.22,0xf5b7a0,.35,1.15,.08);B(poster,.9,.25,.06,0x5dade2,.1,-1,.08,{r:.03});poster.position.set(3.4,3.5,-3.82);sc.add(poster);
  // exam bed
  B(sc,3.4,.5,1.7,0x2a6aa0,2.4,.55,-1.2,{r:.15});B(sc,3.4,.28,1.7,0xf4f6fb,2.4,.95,-1.2,{r:.12});B(sc,.7,.34,1.5,0xf4f6fb,3.8,1.22,-1.2,{r:.12});for(const s of[-1,1])Cy(sc,.07,.07,.5,0xaaaaaa,2.4+s*1.4,.25,-1.2,{seg:8,metalness:.8});
  // cabinet + sink
  B(sc,2.4,1.5,.9,0xb08a5a,-5.5,.75,-3.3,{r:.08});B(sc,2.5,.1,1,0xeeeeee,-5.5,1.55,-3.3,{r:.03});B(sc,1,.3,.7,0xe7e7e7,-5.5,1.75,-3.3,{r:.06});Cy(sc,.04,.04,.4,0xaaaaaa,-5.5,1.9,-3.5,{seg:8,metalness:.8});
  Cy(sc,.35,.45,.8,0xb85c3a,-6.6,.4,-2.4,{seg:20});for(let i=0;i<6;i++)Sp(sc,.5,0x2e8b3a,-6.6+Math.sin(i*1.5)*.3,1.2+i*.12,-2.4+Math.cos(i*1.5)*.3,{seg:12,seg2:8}).scale.set(1,.7,1);
  // iv / scale / red cross
  const rc=new T.Group();B(rc,.18,.6,.06,0xe53935,0,0,0,{r:.02});B(rc,.6,.18,.06,0xe53935,0,0,0,{r:.02});rc.position.set(0,5.2,-3.78);sc.add(rc);
  const sc2=new T.Group();B(sc2,1.2,.15,1,0xb0b8c0,0,.08,0,{r:.05,metalness:.6});Cy(sc2,.06,.06,1.8,0xb0b8c0,.4,.95,0,{seg:8,metalness:.6});B(sc2,.6,.4,.2,0xeeeeee,.4,1.9,0,{r:.06});sc2.position.set(-2.2,0,-2.7);sc.add(shade(sc2));
  doc=person(0xdfe9f3,0x2a1a10,0x3a4a66,{long:true,coat:0xffffff,sleeve:0xffffff,s:1.12});doc.position.set(-1.8,0,1);doc.rotation.y=.5;
  const st=new T.Mesh(new T.TorusGeometry(.26,.035,8,20),mat(0x222));st.position.set(0,1.62,.12);st.rotation.x=1.25;doc.add(st);Cy(doc,.04,.04,.55,0x222,.12,1.35,.26,{seg:8});Sp(doc,.1,0xb8bcc4,.12,1.05,.3,{seg:12,seg2:8,metalness:.8});
  B(doc,.34,.42,.04,0xffffff,.22,1.5,.2,{r:.01});doc.userData.arms[0].rotation.x=-.9;sc.add(shade(doc));
  sweat=Sp(doc,.07,0x7fd0ff,.3,2.2,.2,{seg:10,seg2:8});sweat.scale.y=1.5;sweat.visible=false;
  matt2=mattPerson(sc,-6.4,0,-1.8,.5,1.0);
  for(let i=0;i<looks.length;i++){const l=looks[i],g=person(l.shirt,l.hair,l.pants,{long:l.long,bun:l.bun});const tg=F.tag(l.n,l.r,3.15);g.add(tg);g.visible=false;g.rotation.y=-.5;sc.add(shade(g));pats.push(g)}
}
function loop(){if(!on)return;raf=requestAnimationFrame(loop);const dt=.016;t+=dt;react=Math.max(0,react-dt);
  const c=$('q3'),w=c.clientWidth||360,h=c.clientHeight||300;if(c.width!==Math.round(w*r3.getPixelRatio())){r3.setSize(w,h,false);cam.aspect=w/h;cam.fov=(!cel&&cam.aspect<1.4)?60:46;cam.updateProjectionMatrix()}
  if(cel){cel.step(dt);r3.render(sc,cam);return}
  doc.position.y=Math.sin(t*2)*.015;doc.rotation.y=.5+Math.sin(t*.7)*.08;doc.userData.head.rotation.y=Math.sin(t*.9)*.2;
  if(react>0&&mood<0){sweat.visible=true;sweat.position.y=2.2-(1-react)*.35;doc.userData.head.rotation.z=.22;doc.userData.head.rotation.y=Math.sin(react*40)*.3;doc.userData.arms[1].rotation.z=-.5}
  else{sweat.visible=false;doc.userData.head.rotation.z=0;if(react>0&&mood>0){doc.rotation.y=.5+(1-react/.9)*Math.PI*2;doc.userData.arms[1].rotation.z=-2.6+Math.sin(react*20)*.3}else doc.userData.arms[1].rotation.z=.1}
  if(!cel){waveM(matt2,t);}
  const pt=pats[cur];if(pt){walk=Math.min(1,walk+dt*.7);const ex=4.5-(4.5-.3)*(1-Math.pow(1-walk,3));pt.position.set(ex,0,.4);const moving=walk<1;
    pt.userData.legs.forEach((l,i)=>l.rotation.x=moving?Math.sin(t*9+i*3.14)*.55:0);pt.userData.arms.forEach((a,i)=>a.rotation.x=moving?-Math.sin(t*9+i*3.14)*.4:0);pt.rotation.y=moving?-Math.PI/2:-.5;
    if(react>0){if(mood>0){pt.position.y=Math.abs(Math.sin(react*12))*.35;pt.userData.arms.forEach((a,i)=>a.rotation.z=(i?-1:1)*2.5)}else{pt.rotation.y=-.5+Math.sin(react*30)*.3}}
    else{pt.userData.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.1);if(!moving)pt.rotation.y=-.5+Math.sin(t)*.05}}
  cam.position.set(Math.sin(t*.25)*.6,3.0,7.6);cam.lookAt(cam.aspect<1.4?.4:.9,2.5,0);r3.render(sc,cam);
  const bb=$('bubble');if(bb){bb.style.display=bub&&pt?'block':'none';if(bub){bt+=dt*85;const n=Math.min(bub.length,Math.floor(bt));if(n!==bn){bn=n;$('btxt').textContent=bub.slice(0,n)}
    if(pt&&walk>0){const v=new T.Vector3(pt.position.x,3.6,pt.position.z).project(cam),px=(v.x*.5+.5)*w,r=c.getBoundingClientRect(),bw=bb.offsetWidth,bl=r.left+r.width/2-bw/2;$('btail').style.setProperty('--tx',Math.max(24,Math.min(bw-24,px+r.left-bl))+'px');
      const bh=bb.offsetHeight,ty=(-v.y*.5+.5)*h;bb.style.top=Math.max(6,Math.min(ty-bh-24,r.height*.4))+'px'}}}}
Gm.q3={show(i,txt){if(!window.THREE)return;bub=txt||'';bn=0;bt=0;if(!r3)try{build()}catch(e){console.error(e);return}$('q3').style.display='block';$('s-quiz').classList.add('q3on');cur=i;walk=0;pats.forEach((p,k)=>p.visible=k===i);if(!on){on=true;loop()}},
  ceremony(){if(!window.THREE)return false;if(!r3)build();const c=$('q3');c.style.display='block';c.style.height='100vh';$('s-quiz').style.visibility='hidden';bub='';{const b=$('bubble');if(b)b.style.display='none'}pats.forEach(p=>p.visible=false);if(matt2)matt2.visible=false;
    cel=Gm.mkCel({sc,cam,anchor:new T.Vector3(.9,0,1.3),cp:new T.Vector3(.9,3.1,7.4),look:new T.Vector3(.9,2.7,.6),size:.72,box:'bag',boxCol:[0x1b1b22,0xe53935],sub:'Doctor of the year',extra:(root,S)=>{const lb=label('DOCTOR OF THE YEAR','#ffd45c');lb.scale.set(4.2*S,1.05*S,1);lb.position.set(0,.2*S,1.2*S);lb.visible=false;root.add(lb);return(tt)=>{lb.visible=tt>.9}}});Gm.cel=cel;if(!on){on=true;loop()}return true},
  good(){mood=1;react=.9},bad(){mood=-1;react=.5},hide(){if(cel){cel.dispose();cel=null;Gm.cel=null}{const c=$('q3');if(c)c.style.height='44vh'}$('s-quiz').style.visibility='';on=false;{const b=$('bubble');if(b)b.style.display='none'}cancelAnimationFrame(raf);const c=$('q3');if(c)c.style.display='none';$('s-quiz').classList.remove('q3on')}};
})();
})();
