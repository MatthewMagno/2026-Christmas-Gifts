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


// ======================== Prize ceremony (Mario Party style "you got a star" moment, inside the game's own scene) ========================
Gm.R3=renderer;
function giftBox(col,rib,S){const g=new T.Group(),m=mat(col,{emissive:col,emissiveIntensity:.32,roughness:.4}),rm=mat(rib,{emissive:rib,emissiveIntensity:.25,roughness:.4}),base=new T.Group(),lid=new T.Group();
  B(base,1.5,1,1.5,col,0,.5,0,{m,r:.1});B(base,.32,1.02,1.52,rib,0,.5,0,{m:rm,r:.02});B(base,1.52,1.02,.32,rib,0,.5,0,{m:rm,r:.02});
  B(lid,1.66,.38,1.66,col,0,1.19,0,{m,r:.08});B(lid,.34,.4,1.68,rib,0,1.19,0,{m:rm,r:.02});B(lid,1.68,.4,.34,rib,0,1.19,0,{m:rm,r:.02});
  for(const s of[-1,1]){const lp=new T.Mesh(new T.TorusGeometry(.3,.09,10,20),rm);lp.position.set(s*.33,1.55,0);lp.rotation.z=s*.5;lid.add(lp)}Sp(lid,.13,rib,0,1.42,0,{m:rm});
  g.add(base,lid);g.userData={base,lid};g.scale.setScalar(S);return shade(g,true,false)}
function label(text,col){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='rgba(15,20,40,.82)';x.beginPath();x.roundRect?x.roundRect(8,8,496,112,40):x.rect(8,8,496,112);x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();x.fillStyle='#fff';x.font='bold 50px -apple-system,Segoe UI,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,68);
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,fog:false,depthWrite:false}));s.scale.set(4,1,1);s.renderOrder=20;return s}
Gm.mkCel=function(P){
  const sc=P.sc,cam=P.cam,S=P.size||1,A=P.anchor.clone(),root=new T.Group(),parts=[];root.position.copy(A);sc.add(root);
  const gold=mat(0xf2c230,{metalness:.85,roughness:.28,emissive:0x6a4a00,emissiveIntensity:.35});let y0=0;
  if(P.trophy){const tg=new T.Group();Cy(tg,1.1*S,1.3*S,.35*S,0xf2c230,0,.18*S,0,{m:gold,seg:28});Cy(tg,.22*S,.4*S,1.1*S,0xf2c230,0,.9*S,0,{m:gold,seg:16});const cp=new T.Mesh(new T.CylinderGeometry(1.15*S,.5*S,1.15*S,32,1,true),new T.MeshStandardMaterial({color:0xf2c230,metalness:.85,roughness:.25,side:T.DoubleSide,emissive:0x6a4a00,emissiveIntensity:.3}));cp.position.y=1.9*S;tg.add(cp);
    for(const s of[-1,1]){const hd=new T.Mesh(new T.TorusGeometry(.5*S,.09*S,8,20),gold);hd.position.set(s*1.2*S,1.95*S,0);hd.rotation.y=Math.PI/2*0;tg.add(hd)}root.add(shade(tg));y0=1.4*S}
  const y1=y0+(P.trophy?2.6:3.0)*S,box=giftBox(0xffc93c,0xd6334a,S);box.position.y=y0;box.scale.setScalar(.01);root.add(box);
  const glow=F.sprite(F.glowTex('rgba(255,236,150,.95)'),9*S,0,y1,0,0);root.add(glow);const lt=new T.PointLight(0xffe9a0,0,18*S);lt.position.y=y1;root.add(lt);
  const ring=new T.Mesh(new T.RingGeometry(.9,1,48),new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.08;root.add(ring);
  const c0=cam.position.clone(),d0=new T.Vector3();cam.getWorldDirection(d0);const l0=c0.clone().addScaledVector(d0,20),look=new T.Vector3(),dir=P.look.clone().sub(P.cp);const right=new T.Vector3(-dir.z,0,dir.x).normalize();
  let t=0,opened=false,ready=false,sp=0,minis=[],labels=[],jt=[];
  const ease=k=>1-Math.pow(1-k,3),elastic=k=>k<=0?0:k>=1?1:Math.pow(2,-9*k)*Math.sin((k*10-.75)*2.094)+1;
  const say=(a,b)=>{const e=$('celTxt');e.style.display='block';const bb=e.querySelector('b');if(bb.textContent!==a){bb.textContent=a;bb.style.animation='none';void bb.offsetWidth;bb.style.animation=''}e.querySelector('span').textContent=b||''};
  const note=(arr,gap,type,vol)=>arr.forEach((f,i)=>jt.push(setTimeout(()=>beep(f,.28,type||'triangle',vol||.13),i*gap)));
  note([784,988,1175,1568],110);jt.push(setTimeout(()=>{note([523,659,784],0,'sine',.12);if(window.confetti)confetti()},520));
  say('YOU GOT A GIFT!',P.sub||'');
  return{t:0,
  step(dt){t+=dt;this.t=t;const k=ease(Math.min(1,t/1.6));cam.position.lerpVectors(c0,P.cp,k);look.lerpVectors(l0,P.look,k);cam.lookAt(look);
    sp-=dt;if(sp<=0&&t<4.6){sp=.07;parts.push(...spark(sc,new T.Vector3(A.x+(Math.random()-.5)*2*S,A.y+y1*(.6+Math.random()*.6),A.z+(Math.random()-.5)*2*S),[0xffe066,0xffffff,0xff9ecb,0x9fe8ff][Math.random()*4|0],2,3*S))}
    stepParts(sc,parts,dt,-1.5);
    glow.material.opacity=Math.min(.55,t*.5)*(opened?.5+.5*Math.sin(t*6)*.2:1);lt.intensity=Math.min(25,t*20);
    if(!opened){const s=elastic(Math.min(1,t/.9));box.scale.setScalar(Math.max(.01,s*S));box.position.y=y0+(y1-y0)*ease(Math.min(1,t/1.9))+(t>1.9?Math.sin(t*3)*.14*S:0);box.rotation.y=t*2.4;glow.position.y=box.position.y+.7*S;
      if(t>2.7){opened=true;say('TWO GIFTS!','A free flight and a family photo album');note([1047,1319,1568,2093],90);jt.push(setTimeout(()=>{note([659,784,988,1319],0,'sine',.12);if(window.confetti)confetti()},400));
        const by=box.position.y,ps=A.clone().setY(A.y+by);parts.push(...spark(sc,ps.clone().setY(ps.y+.8*S),0xffe066,26,16*S),...spark(sc,ps.clone().setY(ps.y+.8*S),0xffffff,18,12*S));
        [[0xffc93c,0xd6334a,-1,'FREE FLIGHT','#ffd45c'],[0x4aa3ff,0xffffff,1,'FAMILY PHOTO ALBUM','#7fc2ff']].forEach(([c,r,sd,tx,cc])=>{const m=giftBox(c,r,S*.62);m.position.set(0,by,0);m.userData.sd=sd;m.userData.by=by;root.add(m);minis.push(m);const lb=label(tx,cc);lb.scale.set(2.3*S,.575*S,1);lb.position.set(0,by+2.2*S,0);lb.visible=false;root.add(lb);labels.push(lb)})}}
    else{const e=ease(Math.min(1,(t-2.7)/.9));box.scale.setScalar(Math.max(.001,S*(1-e)));box.userData.lid.position.y+=dt*6;box.userData.lid.rotation.z+=dt*4;
      ring.material.opacity=Math.max(0,.7-(t-2.7)*.6);ring.scale.setScalar(1+(t-2.7)*7*S);
      minis.forEach((m,i)=>{const sd=m.userData.sd,sx=sd*1.75*S,u=e;m.position.x=right.x*sx*u;m.position.z=right.z*sx*u;m.position.y=m.userData.by+Math.sin(t*2.6+i*2)*.18*S+(1.1*S)*u;m.rotation.y=t*1.8*sd;const lb=labels[i];lb.visible=u>.6;lb.position.set(m.position.x,m.position.y-1.15*S,m.position.z)});
      glow.position.y=y1+.6*S;
      if(!ready&&t>3.9){ready=true;const b=$('celBtn');b.style.display='block';if(window.Net&&Net.onGame)Net.onGame('OPEN')}}},
  render(){if(P.render)P.render();else Gm.R3().render(sc,cam)},
  dispose(){jt.forEach(clearTimeout);sc.remove(root);parts.forEach(m=>sc.remove(m));$('celTxt').style.display='none';$('celBtn').style.display='none'}}};

// ======================== TIM — Road to Petra ========================
G.Tim=function(){
  const LEN=900,SPD=17,ROAD=7;
  let sc,cam,car,zc,px,hp,en,bl,boss,parts,phase,cd,spawn,shake,flash,msg,mt,t,dust=[],wheels=[];
  function truck(){const g=new T.Group(),M=mat;B(g,2.5,.9,4.4,0x24262e,0,.9,0,{metalness:.5,roughness:.4});B(g,2.2,.9,1.9,0x4a2f22,0,1.75,-.4,{r:.22});B(g,2.1,.5,.1,0x1a2a35,0,1.85,-1.36,{r:.05});B(g,2.7,.25,.3,0x111,0,.45,-2.35,{r:.08});
    [[-1.3,-1.5],[1.3,-1.5],[-1.3,1.5],[1.3,1.5]].forEach(([x,z])=>{const w=Cy(g,.55,.55,.45,0x151515,x,.55,z);w.rotation.z=Math.PI/2;const h=Cy(g,.3,.3,.47,0x888,x,.55,z);h.rotation.z=Math.PI/2});
    for(const s of[-1,1]){const l=new T.Mesh(new T.SphereGeometry(.16,10,8),F.glow(0xff2020));l.position.set(s*.8,1.05,-2.22);g.add(l)}
    const bd=person(0x222222,0x111111,0x222222,{s:.9,sleeve:0x222222});bd.position.set(0,1.35,1.2);bd.userData.arms.forEach(a=>a.rotation.z=a.position.x>0?-2.6:2.6);
    const bn=B(bd.userData.head,.6,.12,.58,0x111,0,.1,0,{r:.05});for(const s of[-1,1])Sp(bd.userData.head,.045,0xff3030,s*.1,.04,.27,{seg:8,seg2:6});g.add(bd);return shade(g)}
  function camel(x,z){const g=new T.Group(),c=0xc9a06a;Cap(g,.5,1.4,c,0,1.7,0).rotation.x=Math.PI/2;Sp(g,.45,c,0,2.35,-.2).scale.set(.8,1.1,1);Cap(g,.14,1,c,0,2.8,-1.05).rotation.x=-.4;Sp(g,.2,c,0,3.45,-1.4).scale.set(1,.85,1.4);
    [[-.3,-.8],[.3,-.8],[-.3,.8],[.3,.8]].forEach(([a,b])=>Cap(g,.07,1.1,0x9b7545,a,.75,b));g.position.set(x,0,z);g.rotation.y=Math.random()*6;return shade(g)}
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
    const dr=person(0x2e86de,0x2a1a10,0x3a3a4a,{s:.78,sleeve:0x2e86de});dr.position.set(-.5,.55,.45);dr.userData.arms.forEach(a=>a.rotation.x=-1.1);dr.userData.head.add(new T.Mesh(new T.CylinderGeometry(.26,.28,.07,20),mat(0xf2e8d0)));dr.userData.head.children[dr.userData.head.children.length-1].position.y=.27;car.add(dr);
    const an=Cy(car,.015,.015,2.4,0,.9,2.5,1.7,{seg:6});car.userData.fl=jflag();car.userData.fl.position.set(.9,3.55,1.7);car.add(car.userData.fl);
    wheels=[];[[-1.25,-1.4],[1.25,-1.4],[-1.25,1.4],[1.25,1.4]].forEach(([x,z])=>{const w=new T.Group();const tire=Cy(w,.72,.72,.6,0x151515,0,0,0,{seg:22});const hub=Cy(w,.36,.36,.62,0xb8bcc4,0,0,0,{metalness:.8,roughness:.3});for(let k=0;k<10;k++){const kn=B(w,.62,.1,.12,0x151515,0,0,0,{r:.02});kn.position.set(0,Math.cos(k*.628)*.74,Math.sin(k*.628)*.74);kn.rotation.x=-k*.628}tire.rotation.z=hub.rotation.z=Math.PI/2;w.position.set(x,.72,z);car.add(w);wheels.push(w)});
    shade(car);sc.add(car);dust=[];
    zc=0;px=0;hp=5;en=[];bl=[];boss=null;parts=[];phase='drive';cd=0;spawn=2;shake=0;flash=0;msg='Wadi Rum, Jordan';mt=3;t=0;fit(cam)},
  prize(){const cx=px*(ROAD-1.4);if(boss){boss.g.visible=false;boss.sh.forEach(s=>sc.remove(s))}bl.forEach(b=>sc.remove(b));return{sc,cam,anchor:new T.Vector3(cx,.2,zc-15),cp:new T.Vector3(cx+5,3.4,zc-2),look:new T.Vector3(cx,3.6,zc-15),size:1.25,sub:'The Treasury of Petra is yours'}},
  resize(){if(cam)fit(cam)},
  update(dt,IN){
    t+=dt;mt-=dt;shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt);cd-=dt;
    px=clamp(px+IN.x*1.6*dt,-1,1);const cx=px*(ROAD-1.4);
    if(phase==='drive'){zc-=SPD*dt;spawn-=dt;if(spawn<=0&&en.length<3){const e={g:truck(),x:(Math.random()*2-1)*(ROAD-1.5),z:zc-130,boom:0};e.g.position.set(e.x,0,e.z);sc.add(e.g);en.push(e);spawn=1.4+Math.random()}
      if(zc<=-LEN){phase='boss';zc=-LEN;en.forEach(e=>sc.remove(e.g));en=[];const g=new T.Group(),dk=0x1c1c26,ar=mat(0x2c2c38,{metalness:.7,roughness:.35});
        Cap(g,1.7,3,dk,0,5,0).material=ar;for(const s of[-1,1]){Sp(g,1.1,0x3a3a48,s*2.3,7.2,0,{m:ar});Cap(g,.55,3.2,dk,s*3.1,4.6,0).material=ar;Cap(g,.6,3.6,dk,s*1.1,1.6,0).material=ar;Sp(g,.75,0x181820,s*3.1,2.3,0)}
        Sp(g,1.35,0x2a2a36,0,8.6,0,{m:ar});for(const s of[-1,1]){cone(g,.45,2.4,0xcfc7b0,s*1.2,10.3,0,10).rotation.z=-s*.35;const e=new T.Mesh(new T.SphereGeometry(.25,10,8),F.glow(0xff3a2a));e.position.set(s*.5,8.8,1.2);g.add(e)}
        const core=new T.Mesh(new T.SphereGeometry(.7,16,12),F.glow(0xff7a20));core.position.set(0,5.4,1.5);g.add(core);boss={g,core,x:0,hp:30,f:1.5,sh:[]};shade(g);g.position.set(0,0,zc-62);sc.add(g);msg='THE TREASURY! Defeat the boss!';mt=3}}
    if((IN.btn||IN.press)&&cd<=0){const m=new T.Mesh(new T.SphereGeometry(.3,10,8),new T.MeshBasicMaterial({color:0xfff07a}));m.position.set(cx,1.1,zc-2.5);sc.add(m);bl.push(m);cd=.2;beep(600,.06,'square',.04)}
    bl.forEach(m=>m.position.z-=85*dt);
    for(const e of en){if(e.boom>0){e.boom-=dt;e.g.scale.multiplyScalar(1+dt*3);if(e.boom<=0)e.gone=1;continue}
      e.z+=9*dt;e.x+=clamp(cx-e.x,-2.2*dt,2.2*dt);e.g.position.set(e.x,0,e.z);
      for(const b of bl){if(!b.dead&&Math.abs(b.position.z-e.z)<3&&Math.abs(b.position.x-e.x)<2.2){b.dead=1;e.boom=.35;parts.push(...spark(sc,e.g.position.clone().setY(1.5),0xffaa22,16,10));beep(200,.2,'sawtooth',.1);break}}
      if(!e.boom&&e.z>zc-2.4){if(Math.abs(e.x-cx)<2.5){hurt()}e.gone=1}
      if(e.z>zc+8)e.gone=1}
    en=en.filter(e=>{if(e.gone)sc.remove(e.g);return!e.gone});
    if(boss){boss.x=Math.sin(t*1.1)*(ROAD-2.5);boss.g.position.x=boss.x;boss.g.position.y=Math.abs(Math.sin(t*3))*.4;boss.core.scale.setScalar(1+Math.sin(t*8)*.2);boss.f-=dt;
      if(boss.f<=0){const m=new T.Mesh(new T.SphereGeometry(.7,12,10),new T.MeshBasicMaterial({color:0xff6a10}));m.position.set(boss.x,3,boss.g.position.z+3);sc.add(m);boss.sh.push(m);boss.f=1.2;beep(180,.2,'sawtooth',.06)}
      for(const s of boss.sh){s.position.z+=26*dt;s.position.y=Math.max(1.2,s.position.y-1.2*dt);if(s.position.z>zc-2){if(Math.abs(s.position.x-cx)<2.2)hurt();s.dead=1}}
      boss.sh=boss.sh.filter(s=>{if(s.dead)sc.remove(s);return!s.dead});
      for(const b of bl){if(!b.dead&&b.position.z<boss.g.position.z+3&&Math.abs(b.position.x-boss.x)<3.8){b.dead=1;boss.hp--;parts.push(...spark(sc,b.position.clone(),0xffffff,6,8));beep(320,.1,'sawtooth',.08)}}
      if(boss.hp<=0){parts.push(...spark(sc,boss.g.position.clone().setY(5),0xffcc33,40,22));Gm.win()}}
    bl=bl.filter(b=>{if(b.dead||b.position.z<zc-140){sc.remove(b);return false}return true});
    stepParts(sc,parts,dt);
    if(phase==='drive'&&Math.random()<dt*28){const m=new T.Mesh(new T.SphereGeometry(.5,8,6),new T.MeshBasicMaterial({color:0xe6c493,transparent:true,opacity:.5,depthWrite:false}));m.position.set(cx+(Math.random()-.5)*2,.5,zc+2.4);m.userData={l:.9,v:new T.Vector3((Math.random()-.5)*2,1.2,6+Math.random()*3)};sc.add(m);dust.push(m)}
    for(let i=dust.length-1;i>=0;i--){const m=dust[i],u=m.userData;u.l-=dt;m.position.addScaledVector(u.v,dt);m.scale.multiplyScalar(1+dt*2.2);m.material.opacity=Math.max(0,u.l*.5);if(u.l<=0){sc.remove(m);m.material.dispose();dust.splice(i,1)}}
    if(car.userData.fl)car.userData.fl.rotation.y=Math.sin(t*9)*.35;
    car.position.set(cx,0,zc);car.rotation.z=-IN.x*.07+Math.sin(t*14)*.012;car.position.y=Math.abs(Math.sin(t*9))*.07;car.rotation.y=-IN.x*.12;wheels.forEach(w=>w.rotation.x-=(phase==='drive'?SPD:0)*dt/.72);
    follow(sc,new T.Vector3(cx,0,zc-6));
    this.p=clamp(-zc/LEN,0,1);
    function hurt(){hp--;shake=.4;flash=.3;beep(110,.25,'sawtooth',.12);if(hp<=0){hp=5;msg='Rough one — keep going!';mt=2;if(boss)boss.hp=Math.min(30,boss.hp+6)}}
    this.skip=()=>{zc=-LEN};this.hp=hp;this.boss=boss;this.msg=msg;this.mt=mt;this.fl=flash;
  },
  render(){const cx=px*(ROAD-1.4);cam.position.set(cx*.65+(shake?(Math.random()-.5)*1.4*shake:0),4.8+(shake?(Math.random()-.5)*1.2*shake:0),zc+10);cam.lookAt(cx*.45,1.7,zc-16);renderer().render(sc,cam)},
  draw(c){
    if(this.fl>0){c.fillStyle=`rgba(255,0,0,${this.fl})`;c.fillRect(0,0,LW,LH)}
    for(let i=0;i<5;i++)heart(c,24+i*24,12,9,i<hp?'#ff4d6d':'#3a3a48');
    c.fillStyle='#0008';rr(c,200,14,130,14,7);c.fill();c.fillStyle='#ffd45c';rr(c,200,14,Math.max(8,130*(this.p||0)),14,7);c.fill();txt(c,'PETRA',266,40,11);
    if(boss){c.fillStyle='#000a';c.fillRect(70,48,220,12);c.fillStyle='#e33';c.fillRect(72,50,216*boss.hp/30,8);txt(c,'BOSS',180,74,14)}
    if(mt>0&&msg)txt(c,msg,LW/2,110,17)}
  }};

// ======================== DAD — 3 holes of golf ========================
G.Dad=function(){
  const H=[
   {par:3,tee:[180,480],cup:[180,90],water:[[100,250,160,44]],sand:[[260,120,70,70]],trees:[[70,330,22],[290,300,22]]},
   {par:4,tee:[60,480],cup:[290,95],water:[[190,360,110,60]],sand:[[40,180,80,60]],trees:[[190,260,24],[150,170,22],[110,330,20]]},
   {par:3,tee:[180,490],cup:[180,80],water:[[20,190,120,190],[220,190,120,190]],sand:[[120,50,120,24]],trees:[[180,330,18]]}];
  const K=.1,out=(x,y,r,b)=>x>b[0]-r&&x<b[0]+b[2]+r&&y>b[1]-r&&y<b[1]+b[3]+r;
  let sc,cam,hi,ball,v,aim,pow,pd,charging,strokes,tot,state,st,msg,mt,lastP,t,ballM,aimDots,holeG,camP,parts,wat=[],flagM,fans=[],golfer,club,clubHead,swing=0;
  const W=(x,y)=>new T.Vector3((x-180)*K,0,(y-270)*K);
  function build(i){
    if(holeG)sc.remove(holeG);holeG=new T.Group();wat=[];fans=[];const h=H[i];
    const rough=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshStandardMaterial({map:grassTex('#2f6f33','#3e8b3f'),roughness:1}));rough.material.map.repeat.set(60,60);rough.rotation.x=-Math.PI/2;rough.position.y=-.02;rough.receiveShadow=true;holeG.add(rough);
    const a=W(...h.tee),b=W(...h.cup),mid=a.clone().add(b).multiplyScalar(.5),len=a.distanceTo(b)+10,ang=Math.atan2(b.x-a.x,b.z-a.z);
    const ft=F.tex((c,w,hh)=>{for(let k=0;k<16;k++){c.fillStyle=k%2?'#5fbd5f':'#4eaa50';c.fillRect(0,k*hh/16,w,hh/16)}for(let q=0;q<800;q++){c.fillStyle='rgba(255,255,255,.05)';c.fillRect(Math.random()*w,Math.random()*hh,1,3)}},128,256,1,len/12);
    const fw=new T.Mesh(new T.PlaneGeometry(14,len),new T.MeshStandardMaterial({map:ft,roughness:.9}));fw.rotation.x=-Math.PI/2;fw.rotation.z=-ang;fw.position.set(mid.x,.005,mid.z);fw.receiveShadow=true;holeG.add(fw);
    const gr=new T.Mesh(new T.CircleGeometry(5.8,40),new T.MeshStandardMaterial({color:0x7bd17d,roughness:.7}));gr.rotation.x=-Math.PI/2;gr.position.set(b.x,.015,b.z);gr.receiveShadow=true;holeG.add(gr);
    B(holeG,3.4,.1,3.4,0x9ad46a,a.x,.03,a.z,{r:.04});for(const s of[-1,1]){Sp(holeG,.18,0xffffff,a.x+s*1.2,.2,a.z,{seg:10,seg2:8})}
    h.sand.forEach(s=>{const m=new T.Mesh(new T.CylinderGeometry(.5,.5,.1,24),new T.MeshStandardMaterial({color:0xecd28c,roughness:1}));m.scale.set(s[2]*K/2,1,s[3]*K/2);m.position.set((s[0]+s[2]/2-180)*K,.04,(s[1]+s[3]/2-270)*K);m.receiveShadow=true;holeG.add(m)});
    h.water.forEach(s=>{const m=new T.Mesh(new T.PlaneGeometry(s[2]*K,s[3]*K,8,8),new T.MeshStandardMaterial({color:0x2f94e6,roughness:.08,metalness:.3,transparent:true,opacity:.88}));m.rotation.x=-Math.PI/2;m.position.set((s[0]+s[2]/2-180)*K,.05,(s[1]+s[3]/2-270)*K);holeG.add(m);wat.push(m);B(holeG,s[2]*K+.6,.06,s[3]*K+.6,0x6b5a3a,m.position.x,-.03,m.position.z,{r:.02})});
    h.trees.forEach(([x,y,r])=>{const p=W(x,y);tree(holeG,p.x,p.z,r*K*1.2+.5,0x2a7a35,0x3a9a45)});
    for(let k=0;k<110;k++){const sd=k%4,u=Math.random();let x,z;if(sd===0){x=-20-Math.random()*14;z=-30+u*60}else if(sd===1){x=20+Math.random()*14;z=-30+u*60}else if(sd===2){x=-20+u*40;z=-31-Math.random()*14}else{x=-20+u*40;z=31+Math.random()*14}tree(holeG,x,z,.9+Math.random()*.9,0x23652e,0x2f8240)}
    for(const [w,d,x,z] of[[36,.25,0,-27],[36,.25,0,27],[.25,54,-18,0],[.25,54,18,0]])B(holeG,w,.7,d,0xc9a46a,x,.35,z,{r:.05});
    cupM=new T.Mesh(new T.CircleGeometry(.58,20),new T.MeshBasicMaterial({color:0x0a0a0a}));cupM.rotation.x=-Math.PI/2;cupM.position.set(b.x,.03,b.z);holeG.add(cupM);
    Cy(holeG,.045,.045,4.6,0xf2f2f2,b.x,2.3,b.z,{seg:8});const fl=new T.Mesh(new T.PlaneGeometry(1.7,1,6,3),new T.MeshStandardMaterial({color:0xe53935,side:T.DoubleSide}));fl.position.set(b.x+.85,4.0,b.z);holeG.add(fl);flagM=fl;
    const cl=[0xe74c3c,0x3498db,0xf1c40f,0x9b59b6,0x2ecc71,0xe67e22];for(let k=0;k<8;k++){const an=-2.6+k*.5;const f=person(cl[k%6],[0x222,0x6a4a2a,0xddd][k%3],0x33415a,{s:.6,long:k%3===0});f.position.set(b.x+Math.cos(an)*8.5,0,b.z-3.5-Math.abs(Math.sin(an))*3.5);f.rotation.y=Math.PI*.9+an*.3;fans.push(f);holeG.add(shade(f))}
    sc.add(holeG);
  }
  let cupM,st2=0;
  function load(i){hi=i;const h=H[i];ball={x:h.tee[0],y:h.tee[1]};lastP={...ball};v={x:0,y:0};aim=Math.atan2(h.cup[1]-h.tee[1],h.cup[0]-h.tee[0]);pow=0;pd=1;charging=false;strokes=0;state='aim';st=0;build(i);camP=null}
  return{three:true,
  title:'Three Holes',btn:'SWING',text:'Tilt the joystick left/right to aim. HOLD SWING to charge your swing and let go to hit. Hit it hard to fly over water, sand and trees! Sink the ball in all 3 holes.',
  init(){sc=scene([[0,'#4a90e2'],[.6,'#a8d4f5'],[1,'#e8f4ff']],0xcfe6f5,45,190,0xfff6e0,2.2);cam=new T.PerspectiveCamera(58,1,.1,400);this.cam=cam;
    sc.add(F.sprite(F.glowTex('rgba(255,245,200,.9)'),120,-60,70,-140,.9));
    for(let i=0;i<9;i++)F.cloud(sc,-120+i*32,55+Math.random()*14,-130,6+Math.random()*4);
    for(let i=0;i<9;i++){const s=F.spire(40+Math.random()*20,22+Math.random()*10,i*4.1,0x607a66,.62,.35);s.position.set(-130+i*34,0,-120-Math.random()*20);sc.add(s)}
    ballM=new T.Mesh(new T.SphereGeometry(.42,28,20),mat(0xffffff,{roughness:.3}));ballM.castShadow=true;sc.add(ballM);aimDots=[];for(let i=0;i<14;i++){const d=new T.Mesh(new T.SphereGeometry(.14,10,8),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9}));sc.add(d);aimDots.push(d)}
    golfer=person(0xf4f4f4,0x2a1a10,0xe8dcc0,{s:1.05,sleeve:0xf4f4f4,shoe:0xffffff});const cap=Cy(golfer.userData.head,.28,.28,.14,0x1b5e3a,0,.26,0,{seg:20});B(golfer.userData.head,.4,.04,.3,0x1b5e3a,0,.2,.3,{r:.02});golfer.userData.arms.forEach(a=>a.rotation.x=-.9);shade(golfer);sc.add(golfer);
    club=Cy(sc,.025,.025,1,0x9aa0aa,0,0,0,{seg:6,metalness:.8});clubHead=B(sc,.06,.12,.3,0x555a66,0,0,0,{r:.02,metalness:.7});parts=[];tot=0;t=0;msg='';mt=0;load(0);fit(cam)},
  prize(){const h=H[hi],b=W(...h.cup),d=this.dir||new T.Vector3(0,0,-1);golfer.visible=club.visible=clubHead.visible=false;aimDots.forEach(a=>a.visible=false);return{sc,cam,anchor:b.clone().setY(.1),cp:b.clone().addScaledVector(d,-9).setY(3.6),look:b.clone().setY(3.4),size:1.15,sub:'Hole in the bag. Great round!'}},
  resize(){if(cam)fit(cam)},
  update(dt,IN){
    t+=dt;mt-=dt;const h=H[hi];
    wat.forEach((m,i)=>{m.position.y=.05+Math.sin(t*2+i)*.02});if(flagM){const p=flagM.geometry.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setZ(k,Math.sin(t*5+x*3)*.12*(x+.85)/1.7)}p.needsUpdate=true}
    fans.forEach((f,i)=>{const hap=state==='sunk'||state==='fin';f.userData.arms.forEach((a,k)=>a.rotation.z=hap?(k?-2.7:2.7)+Math.sin(t*10+i)*.3:(k?.1:-.1));f.position.y=hap?Math.abs(Math.sin(t*8+i))*.3:0});
    if(state==='aim'){aim+=IN.x*1.6*dt;
      if(IN.btn){charging=true;pow+=pd*1.1*dt;if(pow>1){pow=1;pd=-1}if(pow<0){pow=0;pd=1}}
      else if(charging){const sp=120+pow*560;v.x=Math.cos(aim)*sp;v.y=Math.sin(aim)*sp;strokes++;state='roll';charging=false;lastP={...ball};beep(260,.1,'square',.1)}}
    else if(state==='roll'){const steps=4,d=dt/steps;
      for(let s=0;s<steps;s++){const air=Math.hypot(v.x,v.y)>300;ball.x+=v.x*d;ball.y+=v.y*d;let f=1.2;if(!air&&h.sand.some(b=>out(ball.x,ball.y,0,b)))f=4.8;v.x*=Math.exp(-f*d);v.y*=Math.exp(-f*d);
        if(ball.x<10){ball.x=10;v.x=Math.abs(v.x)*.6}if(ball.x>LW-10){ball.x=LW-10;v.x=-Math.abs(v.x)*.6}if(ball.y<10){ball.y=10;v.y=Math.abs(v.y)*.6}if(ball.y>LH-10){ball.y=LH-10;v.y=-Math.abs(v.y)*.6}
        if(!air)for(const [tx,ty,r] of h.trees){const dx=ball.x-tx,dy=ball.y-ty,m=Math.hypot(dx,dy);if(m<r+5){const nx=dx/m,ny=dy/m,dp=v.x*nx+v.y*ny;if(dp<0){v.x-=1.7*dp*nx;v.y-=1.7*dp*ny}ball.x=tx+nx*(r+6);ball.y=ty+ny*(r+6);beep(150,.05,'square',.06)}}
        if(!air&&h.water.some(b=>out(ball.x,ball.y,-4,b))){msg='Splash! +1 stroke';mt=1.6;strokes++;parts.push(...spark(sc,W(ball.x,ball.y).setY(.5),0x9fd8ff,18,7));ball={...lastP};v={x:0,y:0};state='aim';beep(100,.3,'sine',.1);break}
        const dc=Math.hypot(ball.x-h.cup[0],ball.y-h.cup[1]),sp=Math.hypot(v.x,v.y);
        if(dc<14&&sp<330){ball.x=h.cup[0];ball.y=h.cup[1];v={x:0,y:0};state='sunk';st=0;tot+=strokes;beep(660,.3,'triangle',.12);setTimeout(()=>beep(880,.4,'triangle',.12),200);parts.push(...spark(sc,W(ball.x,ball.y).setY(1),0xffe066,24,9));break}}
      if(state==='roll'&&Math.hypot(v.x,v.y)<10){v={x:0,y:0};state='aim';pow=0;pd=1}
      if(state==='roll'&&strokes>=9&&Math.hypot(v.x,v.y)<60){ball.x=h.cup[0];ball.y=h.cup[1];state='sunk';st=0;msg='Gimme!';mt=1.5}}
    else if(state==='sunk'){st+=dt;if(st>1.8){if(hi<2)load(hi+1);else{state='fin';st=0;confetti();for(let k=0;k<6;k++)setTimeout(()=>parts.push(...spark(sc,new T.Vector3((Math.random()-.5)*10,6+Math.random()*4,-8+Math.random()*4),[0xff5e9e,0xffd45c,0x5effb0,0x5ec8ff][k%4],30,16)),k*450)}}}
    else if(state==='fin'){st+=dt;if(st>3.4)Gm.win()}
    stepParts(sc,parts,dt,6);
    const bp=W(ball.x,ball.y),spd=Math.hypot(v.x,v.y);ballM.position.set(bp.x,.42+(state==='roll'&&spd>300?Math.min(3.2,(spd-300)/110):0),bp.z);ballM.rotation.x+=spd*dt*.03;if(state==='sunk')ballM.position.y=.42-Math.min(.6,st*1.5);
    this.hi=hi;this.st=strokes;this.par=h.par;this.state=state;this.pow=pow;this.msg=msg;this.mt=mt;this.tot=tot;this.sunkMsg=strokes===1?'HOLE IN ONE!!':strokes<h.par?'Birdie!':strokes===h.par?'Par — nice!':'In the cup!';
    const dir=new T.Vector3(Math.cos(aim),0,Math.sin(aim));
    aimDots.forEach((d,i)=>{d.visible=state==='aim';const L=(1.4+i*(.6+pow*.9));d.position.set(bp.x+dir.x*L,.5,bp.z+dir.z*L)});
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
    follow(sc,bp.clone());this.dir=dir;this.bp=bp;
  },
  render(){const bp=this.bp,dir=this.dir;let want=new T.Vector3(bp.x-dir.x*10,5.6,bp.z-dir.z*10),look=new T.Vector3(bp.x+dir.x*10,0,bp.z+dir.z*10);
    if(state==='fin'){const a=t*.8;want.set(Math.cos(a)*9,4,Math.sin(a)*9-3);look.set(0,2,-3)}
    if(!camP){camP=want.clone();}camP.lerp(want,state==='roll'?.12:.1);
    cam.position.copy(camP);cam.lookAt(look);renderer().render(sc,cam)},
  draw(c){
    txt(c,`Hole ${(this.hi||0)+1}/3   Par ${this.par||3}   Strokes ${this.st||0}`,LW/2,20,16);
    if(this.state==='aim'){c.fillStyle='#0008';rr(c,16,LH-34,120,14,7);c.fill();c.fillStyle=pow>.8?'#e33':pow>.5?'#fc3':'#6e6';rr(c,16,LH-34,Math.max(10,120*pow),14,7);c.fill();txt(c,'POWER',76,LH-48,11)}
    if(this.mt>0)txt(c,this.msg,LW/2,60,18);
    if(this.state==='sunk')txt(c,this.sunkMsg,LW/2,LH/2,30,'#ffd45c');
    if(this.state==='fin'){txt(c,'CHAMPION!',LW/2,200,34,'#ffd45c');txt(c,'Total strokes: '+this.tot,LW/2,245,20)}}
  }};

// ======================== PATRICK — conduct the band (football field; lane/HUD stays 2D) ========================
(function(){const base=G.Patrick;
G.Patrick=function(){const g=base();g.three=true;let sc,cam,band=[],lights=[],armL,armR,hL,hR,smooth={x:0,y:0},beams=[],aud=[];
  const ou=g.update,oi=g.init;
  function instrument(m,k){const gold=mat(0xe9b520,{metalness:.9,roughness:.25}),wood=mat(0x8a4b1e,{roughness:.5});
    if(k===0){const t=Cy(m,.05,.05,.9,0,.25,1.5,.55,{m:gold});t.rotation.x=Math.PI/2;const bell=new T.Mesh(new T.ConeGeometry(.2,.4,20,1,true),gold);bell.rotation.x=-Math.PI/2;bell.position.set(.25,1.5,1.1);m.add(bell);const loop=new T.Mesh(new T.TorusGeometry(.14,.025,8,18),gold);loop.position.set(.1,1.5,.6);m.add(loop)}
    else if(k===1){const d=Cy(m,.45,.45,.4,0xbb2222,0,1.0,.75,{seg:28});d.material=mat(0xcc2b2b,{roughness:.4});Cy(m,.47,.47,.07,0xddd,0,1.22,.75,{m:mat(0xe8e8e8,{metalness:.7})});Cy(m,.47,.47,.07,0xddd,0,.8,.75,{m:mat(0xe8e8e8,{metalness:.7})})}
    else if(k===2){const cv=new T.CatmullRomCurve3([new T.Vector3(0,1.7,.3),new T.Vector3(.1,1.1,.55),new T.Vector3(.2,.7,.7),new T.Vector3(.45,.6,.9),new T.Vector3(.6,.9,.9)]);m.add(new T.Mesh(new T.TubeGeometry(cv,24,.07,10),gold))}
    else if(k===3){B(m,.5,.8,.18,0xb8651a,0,1.15,.55,{m:wood,r:.08});Cy(m,.025,.025,.9,0,.1,1.0,.65,{m:mat(0x222)});B(m,.04,.04,1,0x222,.2,1.5,.9)}
    else B(m,1.1,.2,.5,0x222,0,1.1,.6,{r:.06})}
  g.init=function(){oi.call(g);sc=scene([[0,'#050b1e'],[.55,'#16294d'],[1,'#32476f']],0x0f1c3a,60,170,0xdfe8ff,1.5);cam=new T.PerspectiveCamera(58,1,.1,260);g.cam=cam;band=[];lights=[];beams=[];aud=[];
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
    const cols=[0xe8b923,0xc0392b,0x2e86de,0x27ae60,0x8e44ad],hairs=[0x222,0x4a3020,0x111,0x7a5a3a,0xb08a4a];
    const GM=[['Guillermo','Best Man'],['Luke','Best Man'],['Calvin',''],['Andrew',''],['Michael',''],['Matthew',''],['Timothy',''],['Jevh',''],['Allen','']];
    GM.forEach((nm,n)=>{const r=Math.floor(n/3),i=n%3,k=n%5;const m=person(0x8a1230,hairs[n%5],0xf4f4f4,{s:1.25,sleeve:0x8a1230,shoe:0xf4f4f4});B(m,.12,.5,.06,0xffd45c,0,1.45,.22,{r:.02});const hh=m.userData.head;Cy(hh,.24,.27,.34,0x8a1230,0,.4,0,{seg:18});Cy(hh,.05,.05,.3,0xffffff,0,.7,0,{seg:6});Cy(hh,.27,.27,.04,0x111,0,.24,0,{seg:18});m.position.set(-4.4+i*4.4+(r%2)*.9,.15,-5.5-r*3.2);m.rotation.y=Math.PI;m.userData.y0=m.position.y;instrument(m,k);m.userData.arms.forEach(a=>a.rotation.x=-.9);const tg=F.tag(nm[0],nm[1],3.15);tg.scale.set(2.5/1.25,.93/1.25,1);m.add(tg);shade(m);sc.add(m);band.push(m)});
    for(let i=0;i<4;i++){const L=new T.SpotLight(0xfff1d0,60,70,.55,.5,1);L.position.set(-18+i*12,22,6);L.target.position.set(-9+i*6,0,-6);sc.add(L,L.target);lights.push(L)}
    const c=new T.Group(),tux=person(0x111114,0x2a1a10,0x111114,{s:1.1,shoe:0x000});tux.rotation.y=Math.PI;c.add(tux);c.position.set(0,0,7.4);sc.add(shade(c));g.cd=tux;
    const dk=mat(0x111114),sk=mat(0xf0c29b);armL=Cap(sc,.1,1,0x111114,0,0,0,{m:dk});armR=Cap(sc,.1,1,0x111114,0,0,0,{m:dk});hL=Sp(sc,.15,0xf0c29b,0,0,0,{m:sk});hR=Sp(sc,.15,0xf0c29b,0,0,0,{m:sk});
    g.baton=Cy(sc,.025,.03,1.3,0xffffff,0,0,0,{seg:8});fit(cam)};
  g.resize=function(){if(cam)fit(cam)};
  g.prize=function(){[armL,armR,hL,hR,g.baton].forEach(o=>o&&(o.visible=false));if(g.cd&&g.cd.parent)g.cd.parent.visible=false;return{sc,cam,anchor:new T.Vector3(0,0,1.5),cp:new T.Vector3(0,3.2,12.5),look:new T.Vector3(0,3.4,1.5),size:.95,trophy:true,sub:'First place. The cup is overflowing!'}};
  function limb(m,a,b){const d=b.clone().sub(a),L=d.length();m.position.copy(a.clone().add(b).multiplyScalar(.5));m.scale.set(1,L/1.3,1);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
  g.update=function(dt,IN){ou.call(g,dt,IN);if(!cam)return;smooth.x+=(IN.x-smooth.x)*Math.min(1,dt*14);smooth.y+=(IN.y-smooth.y)*Math.min(1,dt*14);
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
  let sc,cam,ph,t,x,z,y,vy,secs,lastCk,msg,mt,inv,bus,hero,obs,spawn,bump,bx,cz,photoDone,intObj,wheelsB=[];
  const SECN=14,GR=30,SP=2.8,grassM=()=>new T.MeshStandardMaterial({map:grassTex('#5f9a3e','#7ab552'),roughness:1}),strata=()=>F.tex((c,w,h)=>{for(let i=0;i<14;i++){c.fillStyle=`hsl(${28+Math.random()*8},${25+Math.random()*10}%,${32+Math.random()*14}%)`;c.fillRect(0,i*h/14,w,h/14)}for(let i=0;i<600;i++){c.fillStyle='rgba(0,0,0,.07)';c.fillRect(Math.random()*w,Math.random()*h,3,2)}},128,128,1,1);
  const mkSecs=()=>{const s=[];let xx=0,top=0;for(let i=0;i<SECN;i++){const L=13,last=i===SECN-1;s.push({x0:xx,x1:xx+L,top,tramp:!last,rocks:last?[]:[0,1,2].map(k=>xx+3.6+k*3+(Math.random()-.5)*.8)});xx+=L+1.6;top+=2.4}return s};
  function guanaco(){const g=new T.Group(),c=0xc08a50;const b=Cap(g,.5,1.1,c,0,1.5,0);b.rotation.x=Math.PI/2;Cap(g,.14,1.0,c,0,2.2,.9).rotation.x=.25;Sp(g,.22,0xe9d6b8,0,2.85,1.15).scale.set(.9,.9,1.4);for(const s of[-1,1])cone(g,.07,.3,0x8a5d30,s*.12,3.1,1.0,8);
    Cap(g,.08,.2,0xe9d6b8,0,2.8,1.4);[[-.3,-.7],[.3,-.7],[-.3,.7],[.3,.7]].forEach(([a,bb])=>Cap(g,.07,.85,0x8a5d30,a,.55,bb));B(g,.2,.12,.5,0xe9d6b8,0,1.6,-1.2,{r:.05});return shade(g)}
  function sky(){return [[0,'#4f9be0'],[.6,'#a9d4f5'],[1,'#e8f3ff']]}
  return{three:true,
  title:'Patagonia Adventure',btn:'JUMP',text:'Walk to the driver\'s seat, drive the bus to Torres del Paine, then hike up to Mirador Las Torres! Joystick to move, JUMP to jump. Trampolines help you with the steep parts!',
  init(){sc=scene(sky(),0xcfe4f5,45,260,0xfff2dc,2.1);cam=new T.PerspectiveCamera(60,1,.1,700);this.cam=cam;ph='walk';t=0;msg='';mt=0;inv=0;bump=0;photoDone=false;$('polaroid').style.display='none';
    // ---- bus interior
    intObj=new T.Group();sc.background=F.skyTex([[0,'#1a2338'],[1,'#2b3a55']]);sc.fog=new T.Fog(0x1a2338,30,60);
    const fl=new T.Mesh(new T.BoxGeometry(26,.3,4.4),mat(0x5a4a3a));fl.position.y=-.15;fl.receiveShadow=true;intObj.add(fl);B(intObj,26,.3,4.4,0xdfe3e8,0,3.5,0);
    for(const s of[-1,1]){B(intObj,26,3.4,.3,0x3d5a80,0,1.7,s*2.2,{r:.05});for(let i=0;i<7;i++){const gl=B(intObj,2.2,1.4,.1,0x9fd4ff,-9.5+i*3.3,2.1,s*2.03,{r:.05,transparent:true,opacity:.65,roughness:.1,metalness:.3});}}
    for(let i=0;i<6;i++)for(const s of[-1,1]){B(intObj,1.1,.25,1.3,0x1f3a8a,-8+i*3.3,.8,s*1.5,{r:.1});B(intObj,.25,1.2,1.3,0x1f3a8a,-8.45+i*3.3,1.45,s*1.5,{r:.1});if((i+s)%3===0){const p=person([0xd35400,0x16a085,0x8e44ad][i%3],[0x222,0xddd,0x6a4a2a][i%3],0x334,{s:.8});p.position.set(-8+i*3.3,.35,s*1.5);p.rotation.y=Math.PI/2;p.userData.legs.forEach(l=>l.rotation.x=-1.4);intObj.add(shade(p))}}
    B(intObj,.5,1.5,.4,0x222,12.4,1.3,0);Cy(intObj,.5,.5,.1,0x111,11.8,1.95,0,{seg:20}).rotation.z=Math.PI/2;B(intObj,1.1,.25,1.3,0x555,12.2,.8,0);
    B(intObj,.3,3.0,4.2,0x9fd0f0,13,1.7,0,{transparent:true,opacity:.5,roughness:.05});B(intObj,.9,.7,.9,0xb5651d,-3,.35,.4);B(intObj,.7,.8,.5,0xcc3333,4,.4,-.6);
    for(let i=0;i<5;i++)Sp(intObj,.1,0xffffcc,-9+i*5,3.3,0).material=F.glow(0xffffcc);
    sc.add(intObj);hero=person(0xe91e63,0x3a2414,0x2d3a55,{long:true,s:1});sc.add(shade(hero));x=-10;z=0;
    const lp=new T.PointLight(0xffe6b0,30,30);lp.position.set(0,3,0);intObj.add(lp);
    this.fit()},
  fit(){fit(cam)},resize(){if(cam)fit(cam)},
  prize(){if(!secs||!secs[SECN-1]){this.startHike();x=secs[SECN-1].x1-1.4;y=secs[SECN-1].top;hero.position.set(x,y,0);hero.rotation.y=0}const e=secs[SECN-1];$('polaroid').style.display='none';return{sc,cam,anchor:new T.Vector3(e.x1+6,e.top-.1,2.6),cp:new T.Vector3(e.x1+1,e.top+3.4,10),look:new T.Vector3(e.x1+6,e.top+3.2,2.6),size:1.05,sub:'Something was shimmering in the lake'}},
  startDrive(){sc.remove(intObj);hero.visible=false;sc.background=F.skyTex(sky());sc.fog=new T.Fog(0xcfe4f5,40,300);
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
    shade(bus);sc.add(bus);bx=0;cz=0;obs=[];spawn=1;t=0},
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
    sc.add(hero);hero.visible=true;hero.rotation.y=Math.PI/2;hero.scale.setScalar(1);const hat=Sp(hero.userData.head,.3,0xd24a43,0,.12,0,{seg:16,seg2:8});hat.scale.set(1,.45,1);B(hero.userData.head,.7,.04,.7,0xd24a43,0,.12,0,{r:.01});B(hero,.5,.65,.28,0x2e7d32,0,1.35,-.3,{r:.12});
    x=secs[0].x0+1;y=secs[0].top;vy=0;lastCk=0;ph='hike';t=0;msg='Hike to Mirador Las Torres!';mt=2.5;inv=0},
  update(dt,IN){
    t+=dt;mt-=dt;inv=Math.max(0,inv-dt);bump=Math.max(0,bump-dt);
    if(ph==='walk'){x=clamp(x+IN.x*3.2*dt,-11,11.2);z=clamp(z+IN.y*2*dt,-.7,.7);hero.position.set(x,0,z);const mv=Math.abs(IN.x)>.1;hero.userData.legs.forEach((l,i)=>l.rotation.x=mv?Math.sin(t*9+i*3.14)*.6:0);hero.userData.arms.forEach((a,i)=>a.rotation.x=mv?-Math.sin(t*9+i*3.14)*.5:0);hero.rotation.y=IN.x<-.2?-Math.PI/2:Math.PI/2;
      if(x>=11){this.startDrive();ph='drive';msg='Buckle up!';mt=1.6;beep(440,.2,'triangle')}}
    else if(ph==='drive'){bx=clamp(bx+IN.x*8*dt,-3.6,3.6);cz-=24*dt;spawn-=dt;
      if(spawn<=0){let g;if(Math.random()<.5)g=guanaco();else{g=new T.Group();const r=F.rock(1.2,0x7a756c,spawn*9);r.position.y=.8;g.add(r)}g.position.set((Math.random()*2-1)*3.6,0,cz-130);g.userData.hit=0;sc.add(g);obs.push(g);spawn=.8+Math.random()*.7}
      for(const o of obs){if(!o.userData.hit&&o.position.z>cz-4&&o.position.z<cz+4&&Math.abs(o.position.x-bx)<2.4){o.userData.hit=1;bump=.5;cz+=9;beep(110,.2,'sawtooth',.12)}}
      obs=obs.filter(o=>{if(o.position.z>cz+15){sc.remove(o);return false}return true});
      bus.position.set(bx,0,cz);bus.rotation.z=Math.sin(bump*40)*.04;bus.rotation.y=-IN.x*.08;wheelsB.forEach(w=>w.rotation.x-=24*dt/.65);follow(sc,new T.Vector3(bx,0,cz-8));
      if(-cz>=700){this.startHike()}}
    else if(ph==='hike'){const px0=x;x+=IN.x*SP*1.1*(vy!==0||y>(secs[lastCk].top+.01)?1.7:1)*dt;let onG=false;const py=y;
      vy-=GR*dt;y+=vy*dt;
      for(let i=0;i<secs.length;i++){const s=secs[i];
        if(x>s.x0-.2&&x<s.x1+.2){if(py>=s.top-.05&&y<=s.top&&vy<=0){y=s.top;const tr=s.tramp&&x>s.x1-1.7;if(tr){vy=16.5;beep(300,.25,'sine',.12);setTimeout(()=>beep(600,.2,'sine',.1),120);lastCk=i}else{vy=0;onG=true;lastCk=Math.max(lastCk,i)}}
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
    this.S={ph,x,y,secs};
  },
  render(){
    if(ph==='walk'){cam.position.set(x-4.6,2.7,z*.5);cam.lookAt(x+4,1.4,z*.5)}
    else if(ph==='drive'){cam.position.set(bx*.7,7.5,cz+19);cam.lookAt(bx*.5,2.5,cz-30)}
    else if(ph==='hike'){const tx=x+1.2,ty=y+3.4;cam.position.x+=(tx-cam.position.x)*.15;cam.position.y+=(ty-cam.position.y)*.12;cam.position.z=14;cam.lookAt(cam.position.x+.4,cam.position.y-1.7,0)}
    else if(ph==='photo'){cam.position.set(x+.2,y+1.7,5.4);cam.lookAt(x,y+1.9,0)}
    renderer().render(sc,cam)},
  draw(c){
    if(ph==='walk')txt(c,'Walk to the driver\'s seat →',LW/2,70,18);
    if(ph==='drive'){c.fillStyle='#0008';rr(c,20,14,320,16,8);c.fill();c.fillStyle='#ffd45c';rr(c,20,14,Math.max(10,320*clamp(-cz/700,0,1)),16,8);c.fill();txt(c,'Torres del Paine →',LW/2,48,14)}
    if(ph==='hike'){txt(c,'Trampolines help you climb. JUMP clears rocks.',LW/2,20,13);c.fillStyle='#0008';rr(c,20,40,320,10,5);c.fill();c.fillStyle='#ffd45c';rr(c,20,40,Math.max(8,320*(this.prog||0)),10,5);c.fill()}
    if(ph==='photo'&&t<3)txt(c,String(3-Math.floor(t)),LW/2,LH/2,110,'#fff');
    if(mt>0&&msg)txt(c,msg,LW/2,100,18)}
  }};

// ======================== JANINE — 3D clinic room behind the quiz ========================
(function(){
let cel=null,bub='',bn=0,bt=0,r3=null,sc,cam,doc,pats=[],cur=-1,t=0,raf=0,react=0,mood=0,on=false,walk=0;
const looks=[{n:'Victoria',r:'Maid of Honor',shirt:0xe86f9a,hair:0x2a1a10,pants:0x33415a,long:1},{n:'Jordane',r:'Matron of Honor',shirt:0x5b8fd6,hair:0x7a4a2a,pants:0x2a3548,bun:1},{n:'Andreina',r:'',shirt:0x8e6fd0,hair:0x1a1a1a,pants:0x3a3a4a,long:1},{n:'Alexis',r:'',shirt:0x3fb59a,hair:0x4a2a1a,pants:0x33415a},{n:'Sara',r:'',shirt:0xe0a030,hair:0x8a5a2a,pants:0x4a4a5a,long:1},{n:'Phoebe',r:'',shirt:0xd05a4a,hair:0x2a1a10,pants:0x2a3548,bun:1},{n:'Francine',r:'',shirt:0x4a90c2,hair:0x1a1a1a,pants:0x3a3a4a,long:1},{n:'Tara',r:'',shirt:0xb06fb0,hair:0x6a3a1a,pants:0x33415a},{n:'Rachel',r:'',shirt:0x6fbf6a,hair:0xc9a050,pants:0x4a4a5a,long:1}];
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
  for(let i=0;i<looks.length;i++){const l=looks[i],g=person(l.shirt,l.hair,l.pants,{long:l.long,bun:l.bun});const tg=F.tag(l.n,l.r,3.15);g.add(tg);g.visible=false;g.rotation.y=-.5;sc.add(shade(g));pats.push(g)}
}
function loop(){if(!on)return;raf=requestAnimationFrame(loop);const dt=.016;t+=dt;react=Math.max(0,react-dt);
  const c=$('q3'),w=c.clientWidth||360,h=c.clientHeight||300;if(c.width!==Math.round(w*r3.getPixelRatio())){r3.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  if(cel){cel.step(dt);r3.render(sc,cam);return}
  doc.position.y=Math.sin(t*2)*.015;doc.rotation.y=.5+Math.sin(t*.7)*.08;doc.userData.head.rotation.y=Math.sin(t*.9)*.2;
  const pt=pats[cur];if(pt){walk=Math.min(1,walk+dt*.7);const ex=4.5-(4.5-.3)*(1-Math.pow(1-walk,3));pt.position.set(ex,0,.4);const moving=walk<1;
    pt.userData.legs.forEach((l,i)=>l.rotation.x=moving?Math.sin(t*9+i*3.14)*.55:0);pt.userData.arms.forEach((a,i)=>a.rotation.x=moving?-Math.sin(t*9+i*3.14)*.4:0);pt.rotation.y=moving?-Math.PI/2:-.5;
    if(react>0){if(mood>0){pt.position.y=Math.abs(Math.sin(react*12))*.35;pt.userData.arms.forEach((a,i)=>a.rotation.z=(i?-1:1)*2.5)}else{pt.rotation.y=-.5+Math.sin(react*30)*.3}}
    else{pt.userData.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.1);if(!moving)pt.rotation.y=-.5+Math.sin(t)*.05}}
  cam.position.set(Math.sin(t*.25)*.6,3.0,7.6);cam.lookAt(.9,2.5,0);r3.render(sc,cam);
  const bb=$('bubble');if(bb){bb.style.display=bub&&pt?'block':'none';if(bub){bt+=dt*60;const n=Math.min(bub.length,Math.floor(bt));if(n!==bn){bn=n;$('btxt').textContent=bub.slice(0,n)}
    if(pt&&walk>0){const v=new T.Vector3(pt.position.x,3.6,pt.position.z).project(cam),px=(v.x*.5+.5)*w,r=c.getBoundingClientRect(),bw=bb.offsetWidth,bl=r.left+r.width/2-bw/2;$('btail').style.setProperty('--tx',Math.max(24,Math.min(bw-24,px+r.left-bl))+'px');
      const bh=bb.offsetHeight,ty=(-v.y*.5+.5)*h;bb.style.top=Math.max(6,Math.min(ty-bh-24,r.height*.4))+'px'}}}}
Gm.q3={show(i,txt){if(!window.THREE)return;bub=txt||'';bn=0;bt=0;if(!r3)try{build()}catch(e){console.error(e);return}$('q3').style.display='block';$('s-quiz').classList.add('q3on');cur=i;walk=0;pats.forEach((p,k)=>p.visible=k===i);if(!on){on=true;loop()}},
  ceremony(){if(!window.THREE)return false;if(!r3)build();const c=$('q3');c.style.display='block';c.style.height='100vh';$('s-quiz').style.visibility='hidden';bub='';{const b=$('bubble');if(b)b.style.display='none'}pats.forEach(p=>p.visible=false);
    cel=Gm.mkCel({sc,cam,anchor:new T.Vector3(.9,0,1.3),cp:new T.Vector3(.9,3.1,7.4),look:new T.Vector3(.9,2.7,.6),size:.72,sub:'Doctor of the year'});Gm.cel=cel;if(!on){on=true;loop()}return true},
  good(){mood=1;react=.9},bad(){mood=-1;react=.5},hide(){if(cel){cel.dispose();cel=null;Gm.cel=null}{const c=$('q3');if(c)c.style.height='44vh'}$('s-quiz').style.visibility='';on=false;{const b=$('bubble');if(b)b.style.display='none'}cancelAnimationFrame(raf);const c=$('q3');if(c)c.style.display='none';$('s-quiz').classList.remove('q3on')}};
})();
})();
