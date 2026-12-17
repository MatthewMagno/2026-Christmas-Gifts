// ===== True-3D versions (Three.js) of Tim, Dad, Mom, Patrick. Falls back to the 2D games if WebGL is unavailable. =====
(function(){
if(typeof THREE==='undefined')return;
try{const t=document.createElement('canvas');if(!(t.getContext('webgl')||t.getContext('experimental-webgl')))return}catch(e){return}
const T=THREE,G=Gm.G;let R=null;
function renderer(){if(!R){R=new T.WebGLRenderer({canvas:$('g3'),antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(window.devicePixelRatio||1,2))}return R}
function fit(cam){const c=$('g3'),w=c.clientWidth||360,h=c.clientHeight||540;renderer().setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
const mat=c=>new T.MeshLambertMaterial({color:c,flatShading:true});
function B(p,w,h,d,c,x,y,z){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x||0,y||0,z||0);p.add(m);return m}
function Cy(p,rt,rb,h,c,x,y,z,seg){const m=new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg||10),mat(c));m.position.set(x||0,y||0,z||0);p.add(m);return m}
function Sp(p,r,c,x,y,z){const m=new T.Mesh(new T.SphereGeometry(r,12,10),mat(c));m.position.set(x||0,y||0,z||0);p.add(m);return m}
function scene(bg,fn,ff,sun){const s=new T.Scene();s.background=new T.Color(bg);s.fog=new T.Fog(bg,fn,ff);s.add(new T.HemisphereLight(0xffffff,0x887755,.95));const d=new T.DirectionalLight(sun||0xfff1d6,.9);d.position.set(30,60,25);s.add(d);return s}
function cone(p,r,h,c,x,y,z,seg){const m=new T.Mesh(new T.ConeGeometry(r,h,seg||6),mat(c));m.position.set(x,y,z);p.add(m);return m}
function person(shirt,hair,skirt){const g=new T.Group();Cy(g,.32,.38,.9,skirt||shirt,0,.65,0);Cy(g,.34,.3,.7,shirt,0,1.3,0);Sp(g,.3,0xf1c9a5,0,1.9,0);const h=Sp(g,.32,hair,0,1.98,-.07);Sp(g,.04,0x222,-.1,1.93,.27);Sp(g,.04,0x222,.1,1.93,.27);h.scale.set(1,.85,1);B(g,.5,.7,.25,0x3b6e3b,0,1.3,-.35);const l1=B(g,.22,.7,.22,0x334,-.15,.2,0),l2=B(g,.22,.7,.22,0x334,.15,.2,0);g.userData.legs=[l1,l2];return g}
function spark(sc,pos,col,n,sp){const a=[];for(let i=0;i<n;i++){const m=new T.Mesh(new T.BoxGeometry(.25,.25,.25),new T.MeshBasicMaterial({color:col}));m.position.copy(pos);m.userData={v:new T.Vector3((Math.random()-.5)*sp,Math.random()*sp,(Math.random()-.5)*sp),l:.7};sc.add(m);a.push(m)}return a}
function stepParts(sc,arr,dt,grav){for(let i=arr.length-1;i>=0;i--){const m=arr[i],u=m.userData;u.l-=dt;m.position.addScaledVector(u.v,dt);u.v.y-=(grav||12)*dt;m.scale.setScalar(Math.max(.01,u.l/.7));if(u.l<=0){sc.remove(m);arr.splice(i,1)}}}
const hud=m=>{};
function mkTex(fn,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t}

// ======================== TIM — Road to Petra (3D) ========================
G.Tim=function(){
  const LEN=900,SPD=17,ROAD=7;
  let sc,cam,car,zc,px,hp,en,bl,boss,fb,parts,phase,cd,spawn,shake,flash,msg,mt,t,dust;
  function truck(){const g=new T.Group();B(g,2.4,1,4.2,0x2b2b33,0,.9,0);B(g,2.2,.9,1.8,0x553322,0,1.7,.4);B(g,2.3,.15,1.6,0x111,0,2.2,.4);[[-1.2,-1.5],[1.2,-1.5],[-1.2,1.4],[1.2,1.4]].forEach(([x,z])=>Cy(g,.5,.5,.4,0x111,x,.5,z).rotation.z=Math.PI/2);B(g,.5,.25,.1,0xff2020,-.7,1,2.12);B(g,.5,.25,.1,0xff2020,.7,1,2.12);const h=Sp(g,.45,0x222,0,2.5,-.3);Sp(g,.1,0xff3030,-.18,2.55,.1);Sp(g,.1,0xff3030,.18,2.55,.1);cone(g,.15,.5,0x111,-.3,2.95,-.3,4);cone(g,.15,.5,0x111,.3,2.95,-.3,4);return g}
  function ground(){
    const tex=mkTex((c,w,h)=>{c.fillStyle='#dcae72';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=`rgba(${150+Math.random()*60|0},${110+Math.random()*50|0},60,.25)`;c.beginPath();c.arc(Math.random()*w,Math.random()*h,Math.random()*5+1,0,7);c.fill()}},256,256);tex.repeat.set(30,120);
    const m=new T.Mesh(new T.PlaneGeometry(700,1700),new T.MeshLambertMaterial({map:tex}));m.rotation.x=-Math.PI/2;m.position.set(0,0,-600);sc.add(m)}
  return{three:true,
  title:'Road to Petra 🏜️',btn:'🔫',text:'You\'re driving through the Jordanian desert to Petra, Jordan! Steer with the joystick. Hold 🔫 to shoot the bandits. Beat the boss at the Treasury!',
  init(){
    sc=scene(0xf3c58f,60,260);cam=new T.PerspectiveCamera(66,1,.1,500);this.cam=cam;ground();
    // sun + sky dome
    const sun=Sp(sc,18,0xfff2c0,60,55,-520);sun.material=new T.MeshBasicMaterial({color:0xfff2c0,fog:false});
    const rd=B(sc,ROAD*2,.1,LEN+300,0x444449,0,.05,-(LEN+300)/2+60);
    for(const s of[-1,1])B(sc,.5,.12,LEN+300,0xeeeeee,s*ROAD,.07,-(LEN+300)/2+60);
    for(let z=20;z>-LEN-200;z-=9)B(sc,.35,.12,3.5,0xf4e04d,0,.07,z);
    for(let i=0;i<340;i++){const side=Math.random()<.5?-1:1,x=side*(ROAD+4+Math.random()*70),z=40-Math.random()*(LEN+220),k=Math.random();
      if(k<.45){const r=new T.Mesh(new T.DodecahedronGeometry(1+Math.random()*2.5),mat(0xa56a45));r.position.set(x,.6,z);r.scale.y=.7;sc.add(r)}
      else if(k<.75){const d=Sp(sc,6+Math.random()*10,0xe3b678,x*1.3,0,z);d.scale.y=.28}
      else{const tr=new T.Group();Cy(tr,.15,.25,2.4,0x5a3b1f,0,1.2,0);const cr=Sp(tr,1.6,0x6b7f3a,0,2.8,0);cr.scale.y=.45;tr.position.set(x,0,z);sc.add(tr)}}
    for(let i=0;i<14;i++){const m=B(sc,30+Math.random()*30,25+Math.random()*30,25,0xc77e55,(Math.random()-.5)*700,10,-300-Math.random()*500)}
    // Siq canyon + Treasury
    for(const s of[-1,1])for(let z=-LEN+110;z>-LEN-60;z-=7){B(sc,8+Math.random()*4,30+Math.random()*18,9,Math.random()<.5?0xc9825b:0xb86f4d,s*(ROAD+3+Math.random()*2),15,z)}
    const tz=-LEN-75,tr=new T.Group();B(tr,44,52,8,0xdb9a74,0,26,0);B(tr,30,5,10,0xe8a982,0,32,2);cone(tr,16,12,0xe8a982,0,40,2,3).rotation.y=Math.PI/2;
    for(let i=-2;i<=2;i++)Cy(tr,1.1,1.1,18,0xefb590,i*6,14,5.5);B(tr,12,14,2,0x2a1810,0,8,4.6);Cy(tr,5,5,8,0xe8a982,0,35,3);cone(tr,5,6,0xcf8d68,0,42,3,12);tr.position.set(0,0,tz);sc.add(tr);
    car=new T.Group();B(car,2.2,.8,4,0xc0392b,0,.9,0);B(car,1.8,.7,1.8,0x8fd3ff,0,1.6,.3);B(car,2.3,.3,.4,0x222,0,.8,-2);[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]].forEach(([x,z])=>Cy(car,.5,.5,.4,0x111,x,.5,z).rotation.z=Math.PI/2);B(car,.5,.2,.1,0xffeeaa,-.7,.9,-2.02);B(car,.5,.2,.1,0xffeeaa,.7,.9,-2.02);sc.add(car);
    zc=0;px=0;hp=5;en=[];bl=[];boss=null;fb=[];parts=[];phase='drive';cd=0;spawn=2;shake=0;flash=0;msg='';mt=0;t=0;fit(cam)},
  resize(){if(cam)fit(cam)},
  update(dt,IN){
    t+=dt;mt-=dt;shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt);cd-=dt;
    px=clamp(px+IN.x*1.6*dt,-1,1);const cx=px*(ROAD-1.4);
    if(phase==='drive'){zc-=SPD*dt;spawn-=dt;if(spawn<=0&&en.length<3){const e={g:truck(),x:(Math.random()*2-1)*(ROAD-1.5),z:zc-120,boom:0};e.g.position.set(e.x,0,e.z);sc.add(e.g);en.push(e);spawn=1.4+Math.random()}
      if(zc<=-LEN){phase='boss';zc=-LEN;en.forEach(e=>sc.remove(e.g));en=[];const g=new T.Group();B(g,5,6,3,0x20202a,0,4,0);Sp(g,1.6,0x2a2a33,0,8.2,0);cone(g,.5,2,0x111,-1,10,0,4);cone(g,.5,2,0x111,1,10,0,4);Sp(g,.3,0xff3030,-.6,8.4,1.4);Sp(g,.3,0xff3030,.6,8.4,1.4);B(g,1.4,5,1.4,0x20202a,-3.4,4,0);B(g,1.4,5,1.4,0x20202a,3.4,4,0);B(g,1.5,5,1.5,0x20202a,-1.4,1.5,0);B(g,1.5,5,1.5,0x20202a,1.4,1.5,0);g.position.set(0,0,zc-62);sc.add(g);boss={g,x:0,hp:30,f:1.5,sh:[]};msg='THE TREASURY! Defeat the boss!';mt=3}}
    if((IN.btn||IN.press)&&cd<=0){const m=new T.Mesh(new T.SphereGeometry(.28,8,8),new T.MeshBasicMaterial({color:0xffee55}));m.position.set(cx,1.1,zc-2.5);sc.add(m);bl.push(m);cd=.2;beep(600,.06,'square',.04)}
    bl.forEach(m=>m.position.z-=85*dt);
    for(const e of en){if(e.boom>0){e.boom-=dt;e.g.scale.multiplyScalar(1+dt*3);if(e.boom<=0)e.gone=1;continue}
      e.z+=9*dt;e.x+=clamp(cx-e.x,-2.2*dt,2.2*dt);e.g.position.set(e.x,0,e.z);
      for(const b of bl){if(!b.dead&&Math.abs(b.position.z-e.z)<3&&Math.abs(b.position.x-e.x)<2.2){b.dead=1;e.boom=.35;fb.push(...spark(sc,e.g.position.clone().setY(1.5),0xffaa22,14,10));parts.push(...fb.splice(0));beep(200,.2,'sawtooth',.1);break}}
      if(!e.boom&&e.z>zc-2.4){if(Math.abs(e.x-cx)<2.5){hurt()}e.gone=1}
      if(e.z>zc+8)e.gone=1}
    en=en.filter(e=>{if(e.gone)sc.remove(e.g);return!e.gone});
    if(boss){boss.x=Math.sin(t*1.1)*(ROAD-2.5);boss.g.position.x=boss.x;boss.g.position.y=Math.abs(Math.sin(t*3))*.4;boss.f-=dt;
      if(boss.f<=0){const m=new T.Mesh(new T.SphereGeometry(.7,10,10),new T.MeshBasicMaterial({color:0xff6a10}));m.position.set(boss.x,3,boss.g.position.z+3);sc.add(m);boss.sh.push(m);boss.f=1.2;beep(180,.2,'sawtooth',.06)}
      for(const s of boss.sh){s.position.z+=26*dt;s.position.y=Math.max(1.2,s.position.y-1.2*dt);if(s.position.z>zc-2){if(Math.abs(s.position.x-cx)<2.2)hurt();s.dead=1}}
      boss.sh=boss.sh.filter(s=>{if(s.dead)sc.remove(s);return!s.dead});
      for(const b of bl){if(!b.dead&&b.position.z<boss.g.position.z+3&&Math.abs(b.position.x-boss.x)<3.6){b.dead=1;boss.hp--;parts.push(...spark(sc,b.position.clone(),0xffffff,6,8));beep(320,.1,'sawtooth',.08)}}
      if(boss.hp<=0){parts.push(...spark(sc,boss.g.position.clone().setY(5),0xffcc33,40,22));Gm.win()}}
    bl=bl.filter(b=>{if(b.dead||b.position.z<zc-140){sc.remove(b);return false}return true});
    stepParts(sc,parts,dt);
    car.position.set(cx,0,zc);car.rotation.z=-IN.x*.08;car.rotation.y=-IN.x*.12;
    this.p=clamp(-zc/LEN,0,1);
    function hurt(){hp--;shake=.4;flash=.3;beep(110,.25,'sawtooth',.12);if(hp<=0){hp=5;msg='Rough one — keep going!';mt=2;if(boss)boss.hp=Math.min(30,boss.hp+6)}}
    this.skip=()=>{zc=-LEN};this.hp=hp;this.boss=boss;this.msg=msg;this.mt=mt;this.fl=flash;
  },
  render(){const cx=px*(ROAD-1.4);cam.position.set(cx*.65+(shake?(Math.random()-.5)*.5*shake*3:0),4.6+(shake?(Math.random()-.5)*.4*shake*3:0),zc+9.5);cam.lookAt(cx*.45,1.6,zc-16);renderer().render(sc,cam)},
  draw(c){
    if(this.fl>0){c.fillStyle=`rgba(255,0,0,${this.fl})`;c.fillRect(0,0,LW,LH)}
    for(let i=0;i<5;i++)emo(c,i<hp?'❤️':'🖤',24+i*26,24,22);
    c.fillStyle='#0008';rr(c,200,14,130,14,7);c.fill();c.fillStyle='#ffd45c';rr(c,200,14,Math.max(8,130*(this.p||0)),14,7);c.fill();emo(c,'🏛️',334,21,20);
    if(boss){c.fillStyle='#000a';c.fillRect(70,48,220,12);c.fillStyle='#e33';c.fillRect(72,50,216*boss.hp/30,8);txt(c,'BOSS',180,74,14)}
    if(mt>0&&msg)txt(c,msg,LW/2,110,17)}
  }};

// ======================== DAD — 3 holes of golf (3D) ========================
G.Dad=function(){
  const H=[
   {par:3,tee:[180,480],cup:[180,90],water:[[100,250,160,44]],sand:[[260,120,70,70]],trees:[[70,330,22],[290,300,22]]},
   {par:4,tee:[60,480],cup:[290,95],water:[[190,360,110,60]],sand:[[40,180,80,60]],trees:[[190,260,24],[150,170,22],[110,330,20]]},
   {par:3,tee:[180,490],cup:[180,80],water:[[20,190,120,190],[220,190,120,190]],sand:[[120,50,120,24]],trees:[[180,330,18]]}];
  const K=.1,out=(x,y,r,b)=>x>b[0]-r&&x<b[0]+b[2]+r&&y>b[1]-r&&y<b[1]+b[3]+r;
  let sc,cam,hi,ball,v,aim,pow,pd,charging,strokes,tot,state,st,msg,mt,lastP,t,ballM,aimDots,holeG,camP,parts,flag,cupM;
  const W=(x,y)=>new T.Vector3((x-180)*K,0,(y-270)*K);
  function build(i){
    if(holeG)sc.remove(holeG);holeG=new T.Group();const h=H[i];
    const gm=new T.Mesh(new T.PlaneGeometry(400,400),mat(0x2f7d33));gm.rotation.x=-Math.PI/2;gm.position.y=-.02;holeG.add(gm);
    // fairway band tee->cup
    const a=W(...h.tee),b=W(...h.cup),mid=a.clone().add(b).multiplyScalar(.5),len=a.distanceTo(b)+8,ang=Math.atan2(b.x-a.x,b.z-a.z);
    const fw=B(holeG,13,.04,len,0x4caf50,mid.x,0,mid.z);fw.rotation.y=ang;
    const gr=new T.Mesh(new T.CylinderGeometry(5.5,5.5,.06,24),mat(0x66c068));gr.position.set(b.x,.01,b.z);holeG.add(gr);
    B(holeG,3,.08,3,0x8bc34a,a.x,.02,a.z);
    h.sand.forEach(s=>{const c=B(holeG,s[2]*K,.07,s[3]*K,0xecd28c,(s[0]+s[2]/2-180)*K,.03,(s[1]+s[3]/2-270)*K)});
    h.water.forEach(s=>{const c=B(holeG,s[2]*K,.1,s[3]*K,0x2f8fdd,(s[0]+s[2]/2-180)*K,.02,(s[1]+s[3]/2-270)*K);c.material.transparent=true;c.material.opacity=.85});
    h.trees.forEach(([x,y,r])=>{const p=W(x,y),s=r*K;Cy(holeG,.25*s*4,.3*s*4,2,0x6b4a2b,p.x,1,p.z);cone(holeG,s*3,s*5+2,0x1f6b2a,p.x,s*2.5+3,p.z,8);cone(holeG,s*2.4,s*4,0x2a8a38,p.x,s*2.5+5,p.z,8)});
    // boundary trees & fence
    for(let i2=0;i2<80;i2++){const side=i2%4,u=Math.random();let x,z;if(side===0){x=-19-Math.random()*8;z=-27+u*54}else if(side===1){x=19+Math.random()*8;z=-27+u*54}else if(side===2){x=-18+u*36;z=-29-Math.random()*8}else{x=-18+u*36;z=29+Math.random()*8}
      Cy(holeG,.3,.4,2.4,0x6b4a2b,x,1.2,z);cone(holeG,2,5,0x1f6b2a,x,4.6,z,7)}
    for(const [w,d,x,z] of[[36,.3,0,-27],[36,.3,0,27],[.3,54,-18,0],[.3,54,18,0]])B(holeG,w,.6,d,0xb08a5a,x,.3,z);
    // cup + flag
    cupM=new T.Mesh(new T.CircleGeometry(.55,16),new T.MeshBasicMaterial({color:0x111111}));cupM.rotation.x=-Math.PI/2;cupM.position.set(b.x,.075,b.z);holeG.add(cupM);
    Cy(holeG,.05,.05,4.5,0xffffff,b.x,2.25,b.z,6);B(holeG,1.6,.9,.05,0xe53935,b.x+.8,4,b.z);
    sc.add(holeG);
  }
  function load(i){hi=i;const h=H[i];ball={x:h.tee[0],y:h.tee[1]};lastP={...ball};v={x:0,y:0};aim=Math.atan2(h.cup[1]-h.tee[1],h.cup[0]-h.tee[0]);pow=0;pd=1;charging=false;strokes=0;state='aim';st=0;build(i);camP=null}
  return{three:true,
  title:'Three Holes ⛳',btn:'🏌️',text:'Tilt the joystick left/right to aim. HOLD 🏌️ to charge your swing and let go to hit. Hit it hard to fly over water, sand and trees! Sink the ball in all 3 holes.',
  init(){sc=scene(0x9fd6ff,40,160,0xffffff);cam=new T.PerspectiveCamera(60,1,.1,400);this.cam=cam;
    const sun=Sp(sc,6,0xfff6c0,-60,70,-120);sun.material=new T.MeshBasicMaterial({color:0xfff6c0,fog:false});
    for(let i=0;i<8;i++){const c=Sp(sc,6+Math.random()*5,0xffffff,-90+i*28,50+Math.random()*10,-110);c.scale.set(1.8,.6,.8);c.material=new T.MeshBasicMaterial({color:0xffffff,fog:false})}
    for(let i=0;i<7;i++)cone(sc,26,30,0x5f8f6a,-110+i*38,15,-95,6);
    ballM=Sp(sc,.45,0xffffff,0,.45,0);aimDots=[];for(let i=0;i<14;i++){const d=Sp(sc,.13,0xffffff,0,.5,0);d.material=new T.MeshBasicMaterial({color:0xffffff});aimDots.push(d)}
    parts=[];tot=0;t=0;msg='';mt=0;load(0);fit(cam)},
  resize(){if(cam)fit(cam)},
  update(dt,IN){
    t+=dt;mt-=dt;const h=H[hi];
    if(state==='aim'){aim+=IN.x*1.6*dt;
      if(IN.btn){charging=true;pow+=pd*1.1*dt;if(pow>1){pow=1;pd=-1}if(pow<0){pow=0;pd=1}}
      else if(charging){const sp=120+pow*560;v.x=Math.cos(aim)*sp;v.y=Math.sin(aim)*sp;strokes++;state='roll';charging=false;lastP={...ball};beep(260,.1,'square',.1)}}
    else if(state==='roll'){const steps=4,d=dt/steps;
      for(let s=0;s<steps;s++){const air=Math.hypot(v.x,v.y)>300;ball.x+=v.x*d;ball.y+=v.y*d;let f=1.2;if(!air&&h.sand.some(b=>out(ball.x,ball.y,0,b)))f=4.8;v.x*=Math.exp(-f*d);v.y*=Math.exp(-f*d);
        if(ball.x<10){ball.x=10;v.x=Math.abs(v.x)*.6}if(ball.x>LW-10){ball.x=LW-10;v.x=-Math.abs(v.x)*.6}if(ball.y<10){ball.y=10;v.y=Math.abs(v.y)*.6}if(ball.y>LH-10){ball.y=LH-10;v.y=-Math.abs(v.y)*.6}
        if(!air)for(const [tx,ty,r] of h.trees){const dx=ball.x-tx,dy=ball.y-ty,m=Math.hypot(dx,dy);if(m<r+5){const nx=dx/m,ny=dy/m,dp=v.x*nx+v.y*ny;if(dp<0){v.x-=1.7*dp*nx;v.y-=1.7*dp*ny}ball.x=tx+nx*(r+6);ball.y=ty+ny*(r+6);beep(150,.05,'square',.06)}}
        if(!air&&h.water.some(b=>out(ball.x,ball.y,-4,b))){msg='💦 Splash! +1 stroke';mt=1.6;strokes++;parts.push(...spark(sc,W(ball.x,ball.y).setY(.5),0x7fc8ff,16,7));ball={...lastP};v={x:0,y:0};state='aim';beep(100,.3,'sine',.1);break}
        const dc=Math.hypot(ball.x-h.cup[0],ball.y-h.cup[1]),sp=Math.hypot(v.x,v.y);
        if(dc<14&&sp<330){ball.x=h.cup[0];ball.y=h.cup[1];v={x:0,y:0};state='sunk';st=0;tot+=strokes;beep(660,.3,'triangle',.12);setTimeout(()=>beep(880,.4,'triangle',.12),200);parts.push(...spark(sc,W(ball.x,ball.y).setY(1),0xffe066,24,9));break}}
      if(state==='roll'&&Math.hypot(v.x,v.y)<10){v={x:0,y:0};state='aim';pow=0;pd=1;aim=Math.atan2(h.cup[1]-ball.y,h.cup[0]-ball.x)*0+aim}
      if(state==='roll'&&strokes>=9&&Math.hypot(v.x,v.y)<60){ball.x=h.cup[0];ball.y=h.cup[1];state='sunk';st=0;msg='Gimme!';mt=1.5}}
    else if(state==='sunk'){st+=dt;if(st>1.8){if(hi<2)load(hi+1);else{state='fin';st=0;confetti();for(let k=0;k<6;k++)setTimeout(()=>parts.push(...spark(sc,new T.Vector3((Math.random()-.5)*10,6+Math.random()*4,-8+Math.random()*4),[0xff5e9e,0xffd45c,0x5effb0,0x5ec8ff][k%4],30,16)),k*450)}}}
    else if(state==='fin'){st+=dt;if(st>3.4)Gm.win()}
    stepParts(sc,parts,dt,6);
    const bp=W(ball.x,ball.y);const spd=Math.hypot(v.x,v.y);ballM.position.set(bp.x,.45+(state==='roll'&&spd>330?Math.min(3.2,(spd-330)/110):0),bp.z);if(state==='sunk'){ballM.position.y=.45-Math.min(.6,st*1.5);}
    this.hi=hi;this.st=strokes;this.par=h.par;this.state=state;this.pow=pow;this.msg=msg;this.mt=mt;this.tot=tot;this.sunkMsg=strokes===1?'HOLE IN ONE!!':strokes<h.par?'Birdie!':strokes===h.par?'Par — nice!':'In the cup!';
    const dir=new T.Vector3(Math.cos(aim),0,Math.sin(aim));
    aimDots.forEach((d,i)=>{d.visible=state==='aim';const L=(1.2+i*(.55+pow*.9));d.position.set(bp.x+dir.x*L,.5,bp.z+dir.z*L)});
    this.dir=dir;this.bp=bp;
  },
  render(){const bp=this.bp,dir=this.dir;let want=new T.Vector3(bp.x-dir.x*11,6,bp.z-dir.z*11),look=new T.Vector3(bp.x+dir.x*10,0,bp.z+dir.z*10);
    if(state==='fin'){const a=t*.8;want.set(Math.cos(a)*9,4,Math.sin(a)*9-3);look.set(0,2,-3)}
    if(!camP){camP=want.clone();}camP.lerp(want,state==='roll'?.12:.1);
    cam.position.copy(camP);cam.lookAt(look);renderer().render(sc,cam)},
  draw(c){
    txt(c,`Hole ${(this.hi||0)+1}/3   Par ${this.par||3}   Strokes ${this.st||0}`,LW/2,20,16);
    if(this.state==='aim'){c.fillStyle='#0008';rr(c,16,LH-34,120,14,7);c.fill();c.fillStyle=pow>.8?'#e33':pow>.5?'#fc3':'#6e6';rr(c,16,LH-34,Math.max(10,120*pow),14,7);c.fill();txt(c,'POWER',76,LH-48,11)}
    if(this.mt>0)txt(c,this.msg,LW/2,60,18);
    if(this.state==='sunk')txt(c,this.sunkMsg,LW/2,LH/2,30,'#ffd45c');
    if(this.state==='fin'){txt(c,'CHAMPION! 🏌️',LW/2,200,34,'#ffd45c');txt(c,'Total strokes: '+this.tot,LW/2,245,20)}}
  }};

// ======================== PATRICK — conduct the band (3D hall; lane/HUD stays 2D) ========================
(function(){const base=G.Patrick;
G.Patrick=function(){const g=base();g.three=true;let sc,cam,band=[],lights=[],armL,armR,hL,hR,hall,smooth={x:0,y:0};
  const ou=g.update,oi=g.init;
  g.init=function(){oi.call(g);sc=scene(0x120814,18,70,0xffd9a0);cam=new T.PerspectiveCamera(58,1,.1,200);g.cam=cam;band=[];lights=[];
    B(sc,40,.4,22,0x6b4a2b,0,-.2,-4);for(let r=0;r<3;r++)B(sc,30-r*2,.5,5,0x4a331f,0,.1+r*.5,-5.5-r*3.2);
    B(sc,44,18,.6,0x7a1030,0,8,-14);for(let i=-4;i<=4;i++)B(sc,1.2,18,1,0x9b1b40,i*5,8,-13.5);
    B(sc,.8,18,22,0x7a1030,-20,8,-4);B(sc,.8,18,22,0x7a1030,20,8,-4);
    const cols=[0xe8b923,0xc0392b,0x2e86de,0x27ae60,0x8e44ad],tint=[0xffd54f,0xff7043,0x4fc3f7,0x81c784,0xba68c8];
    for(let r=0;r<3;r++)for(let i=0;i<7;i++){const m=person(cols[(i+r)%5],[0x222,0x4a3020,0x111,0x7a5a3a][(i*3+r)%4]);m.position.set(-9+i*3,.35+r*.5,-5.5-r*3.2);m.rotation.y=Math.PI*(Math.random()-.5)*.1+0;m.rotation.y+=Math.PI;m.scale.setScalar(1.15);
      const ins=[0,1,2][ (i+r)%3];if(ins===0)Cy(m,.15,.4,1,0xffd54f,0,1.5,.55).rotation.x=Math.PI/2;else if(ins===1)Cy(m,.5,.5,.5,0xeeeeee,0,1,.6);else B(m,.25,1.3,.2,0x8a5a2a,.4,1.3,.5);
      sc.add(m);band.push(m)}
    for(let i=0;i<5;i++){const L=new T.PointLight(tint[i],1.2,22);L.position.set(-12+i*6,10,2);sc.add(L);lights.push(L);cone(sc,.8,1.6,0x333,-12+i*6,12,2,8)}
    // audience silhouettes
    for(let r=0;r<3;r++)for(let i=0;i<14;i++){const s=Sp(sc,.5,0x0a0a10,-17+i*2.6+Math.random(),-.2+r*.2,13-r*1.1)}
    // conductor
    const c=new T.Group();Cy(c,.4,.5,1.6,0x111,0,1.3,0);Sp(c,.32,0xf1c9a5,0,2.35,0);const hr=Sp(c,.34,0x2a1a10,0,2.42,.04);hr.scale.set(1,.8,1);c.position.set(0,0,7.2);sc.add(c);hall=c;
    armL=Cy(sc,.12,.12,1,0x111,0,0,0,6);armR=Cy(sc,.12,.12,1,0x111,0,0,0,6);hL=Sp(sc,.2,0xf1c9a5,0,0,0);hR=Sp(sc,.2,0xf1c9a5,0,0,0);
    const bt=Cy(sc,.04,.04,1.3,0xffffff,0,0,0,5);g.baton=bt;fit(cam)};
  g.resize=function(){if(cam)fit(cam)};
  function limb(m,a,b){const d=b.clone().sub(a),L=d.length();m.position.copy(a.clone().add(b).multiplyScalar(.5));m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
  g.update=function(dt,IN){ou.call(g,dt,IN);if(!cam)return;smooth.x+=(IN.x-smooth.x)*Math.min(1,dt*14);smooth.y+=(IN.y-smooth.y)*Math.min(1,dt*14);
    const bz=g.bz||0,t=g.tt||0;
    band.forEach((m,i)=>{m.position.y=m.userData.y0===undefined?(m.userData.y0=m.position.y):m.userData.y0;m.position.y+=Math.max(0,Math.sin(t*10+i))*bz*.5;m.rotation.z=Math.sin(t*5+i)*.04*(1+bz*2)});
    lights.forEach((L,i)=>L.intensity=1.1+bz*2.5+Math.sin(t*2+i)*.2);
    const sL=new T.Vector3(-.5,2.1,7.2),sR=new T.Vector3(.5,2.1,7.2),hl=new T.Vector3(-.9+smooth.x*1.3,2.5-smooth.y*1.0,5.6),hr2=new T.Vector3(.9+smooth.x*1.3,2.5-smooth.y*1.0,5.6);
    hL.position.copy(hl);hR.position.copy(hr2);limb(armL,sL,hl);limb(armR,sR,hr2);g.baton.position.copy(hr2).add(new T.Vector3(0,.4,-.5));g.baton.rotation.x=Math.PI/2.6};
  g.render=function(){if(!cam)return;cam.position.set(0,3.6,10.5);cam.lookAt(0,2.6,-4);renderer().render(sc,cam)};
  return g}})();

// ======================== MOM — Patagonia (3D bus ride + hike) ========================
G.Mom=function(){
  let sc,cam,ph,t,x,z,y,vy,secs,lastCk,msg,mt,inv,bus,hero,obs,spawn,bump,bx,cz,photoDone,intObj,SECN=14;
  const GR=30,SP=2.8;
  function mkSecs(){const s=[];let xx=0,top=0;for(let i=0;i<SECN;i++){const L=13,last=i===SECN-1;s.push({x0:xx,x1:xx+L,top,tramp:!last,rocks:last?[]:[0,1,2].map(k=>xx+3.6+k*3+(Math.random()-.5)*.8)});xx+=L+1.6;top+=2.4}return s}
  function spires(p,x0,z0,sc2){const cols=[0x8f979f,0x9aa2aa,0x858d95];[[-10,26,6],[0,34,6.5],[10,24,5.5]].forEach(([dx,h,w],i)=>{const m=cone(p,w,h,cols[i],x0+dx*sc2,h/2,z0,5);m.scale.set(sc2,sc2,sc2);m.position.y=h*sc2/2;const cap=cone(p,w*.3,h*.15,0xf4f4f4,x0+dx*sc2,h*sc2*.93,z0,5);cap.scale.set(sc2,sc2,sc2);B(p,w*1.7*sc2,h*.45*sc2,w*1.4*sc2,0x6f7780,x0+dx*sc2,h*.22*sc2,z0)})}
  function lanes(){return}
  function guanaco(){const g=new T.Group();B(g,.8,.9,1.8,0xc08a50,0,1.4,0);B(g,.35,1,.35,0xc08a50,0,2.2,.8);B(g,.45,.45,.7,0xe9d6b8,0,2.7,1.05);[[-.3,-.6],[.3,-.6],[-.3,.6],[.3,.6]].forEach(([a,b])=>B(g,.2,1,.2,0x8a5d30,a,.5,b));return g}
  return{three:true,
  title:'Patagonia Adventure 🏔️',btn:'⤴️',text:'Walk to the driver\'s seat, drive the bus to Torres del Paine, then hike up to Mirador Las Torres! Joystick to move, ⤴️ to jump. Trampolines help you with the steep parts!',
  init(){sc=scene(0x9fd0f0,40,220,0xffffff);cam=new T.PerspectiveCamera(60,1,.1,600);this.cam=cam;ph='walk';t=0;msg='';mt=0;inv=0;bump=0;photoDone=false;$('polaroid').style.display='none';
    // ---- bus interior
    intObj=new T.Group();B(intObj,26,.3,4.4,0x6b4f3a,0,-.15,0);B(intObj,26,3.4,.3,0x3d5a80,0,1.7,-2.2);B(intObj,26,3.4,.3,0x3d5a80,0,1.7,2.2);B(intObj,26,.3,4.4,0x555,0,3.5,0);
    for(let i=0;i<7;i++){B(intObj,1.8,1.2,.1,0x9fd4ff,-9.5+i*3.3,2,-2.04);B(intObj,1.8,1.2,.1,0x9fd4ff,-9.5+i*3.3,2,2.04)}
    for(let i=0;i<6;i++)for(const s of[-1,1]){B(intObj,1,.2,1.2,0x2c3e8c,-8+i*3.3,.8,s*1.5);B(intObj,.2,1.1,1.2,0x2c3e8c,-8.4+i*3.3,1.35,s*1.5);if((i+s)%3===0){Sp(intObj,.28,0xf1c9a5,-8+i*3.3,1.7,s*1.5);B(intObj,.5,.6,.5,[0xd35400,0x16a085,0x8e44ad][i%3],-8+i*3.3,1.2,s*1.5)}}
    B(intObj,.4,1.4,.3,0x222,12.5,1.3,0);Cy(intObj,.45,.45,.1,0x111,11.8,1.9,0).rotation.z=Math.PI/2;B(intObj,1,.2,1.2,0x555,12.2,.8,0);B(intObj,.3,2.6,4,0x9fd0f0,13,1.8,0);
    B(intObj,.9,.6,.9,0xb5651d,-3,.3,.4);B(intObj,.7,.7,.5,0xcc3333,4,.35,-.6);sc.add(intObj);
    hero=person(0xe91e63,0x3a2414);hero.rotation.y=Math.PI/2;sc.add(hero);x=-10;z=0;
    // ---- outside world (drive + hike)
    const gm=new T.Mesh(new T.PlaneGeometry(2000,2600),mat(0xb9ad7a));gm.rotation.x=-Math.PI/2;gm.position.set(0,-30.05,-900);gm.visible=false;this.gm=gm;
    this.fit();
  },
  fit(){fit(cam)},resize(){if(cam)fit(cam)},
  startDrive(){sc.remove(intObj);hero.visible=false;sc.background=new T.Color(0x8ec9f2);sc.fog=new T.Fog(0x8ec9f2,40,260);
    const gp=new T.Mesh(new T.PlaneGeometry(900,2000),mat(0xb5a66e));gp.rotation.x=-Math.PI/2;gp.position.set(0,0,-700);sc.add(gp);
    B(sc,9,.1,1400,0x555559,0,.05,-600);for(let zz=10;zz>-700;zz-=8)B(sc,.3,.12,3,0xffffff,0,.08,zz);
    for(let i=0;i<260;i++){const s=Math.random()<.5?-1:1,xx=s*(8+Math.random()*80),zz=30-Math.random()*760;const k=Math.random();
      if(k<.5){const b=Cy(sc,.05,.05,.1,0,0,0,0);sc.remove(b);const bush=Sp(sc,.8+Math.random(),0x7d8a4a,xx,.4,zz);bush.scale.y=.6}else if(k<.8){const r=new T.Mesh(new T.DodecahedronGeometry(.8+Math.random()*1.6),mat(0x8a8176));r.position.set(xx,.5,zz);sc.add(r)}else{const g=guanaco();g.position.set(xx,0,zz);g.rotation.y=Math.random()*6;sc.add(g)}}
    const lake=new T.Mesh(new T.PlaneGeometry(220,160),new T.MeshLambertMaterial({color:0x4fb8d8}));lake.rotation.x=-Math.PI/2;lake.position.set(-90,.02,-420);sc.add(lake);
    spires(sc,10,-860,4.2);for(let i=0;i<9;i++)cone(sc,40+Math.random()*30,60+Math.random()*60,0x7a8a9a,-300+i*80,40,-900-Math.random()*60,6);
    const sign=new T.Group();Cy(sign,.1,.1,3,0x6b4a2b,0,1.5,0);B(sign,3,1.2,.2,0x2e7d32,0,3.2,0);sign.position.set(6,0,-700);sc.add(sign);
    bus=new T.Group();B(bus,3,2.6,9,0x1976d2,0,1.9,0);B(bus,3.05,.8,9.05,0xffffff,0,2.7,0);for(let i=0;i<5;i++){B(bus,3.1,.8,1.2,0xbfe3ff,0,2.7,-3.2+i*1.6)}[[-1.5,-3],[1.5,-3],[-1.5,3],[1.5,3]].forEach(([a,b])=>Cy(bus,.6,.6,.5,0x111,a,.6,b).rotation.z=Math.PI/2);B(bus,2.6,1.3,.1,0x9fd4ff,0,2.3,-4.52);sc.add(bus);bx=0;cz=0;obs=[];spawn=1;t=0;this.road=sc},
  startHike(){while(sc.children.length>2)sc.remove(sc.children[sc.children.length-1]);this.bgdone=0;
    sc.background=new T.Color(0x86c5f0);sc.fog=new T.Fog(0x86c5f0,50,300);secs=mkSecs();
    secs.forEach((s,i)=>{B(sc,s.x1-s.x0,s.top+30,6,0x8d6e4a,(s.x0+s.x1)/2,(s.top-30)/2,0);B(sc,s.x1-s.x0,.25,6.2,0x5f9a3e,(s.x0+s.x1)/2,s.top-.12,0);
      if(s.tramp){const tx=s.x1-.85;Cy(sc,1.1,1.1,.4,0x2196f3,tx,s.top+.2,0,16);Cy(sc,.9,.9,.3,0x1565c0,tx,s.top-.05,0,16);for(let k=0;k<8;k++){const a=k/8*6.28;Cy(sc,.05,.05,.5,0x888,tx+Math.cos(a)*.9,s.top+.05,Math.sin(a)*.9,4)}}
      s.rocks.forEach(r=>{const m=new T.Mesh(new T.DodecahedronGeometry(.55),mat(0x777777));m.position.set(r,s.top+.4,0);sc.add(m)});
      for(let k=0;k<3;k++){const f=new T.Group();Cy(f,.1,.15,1,0x5a3b1f,0,.5,0);cone(f,.6,1.3,0x3d7a3a,0,1.4,0,6);f.position.set((s.x0+s.x1)/2+(Math.random()-.5)*10,s.top,-1.6-Math.random()*1.2);sc.add(f)}});
    const e=secs[SECN-1];const lakeEnd=new T.Mesh(new T.PlaneGeometry(40,20),new T.MeshLambertMaterial({color:0x4fc3f7}));lakeEnd.rotation.x=-Math.PI/2;lakeEnd.position.set(e.x1+10,e.top-.05,0);sc.add(lakeEnd);
    B(sc,.1,2.4,.1,0xffffff,e.x1-.4,e.top+1.2,-1.4);B(sc,1.2,.7,.05,0xe53935,e.x1+.2,e.top+2.1,-1.4);
    spires(sc,e.x1+4,-46,3.2);for(let i=0;i<10;i++)cone(sc,26+Math.random()*20,40+Math.random()*50,0x7d8a99,-80+i*40,28+secs[4].top*.6,-80-Math.random()*40,6);
    const gp=B(sc,600,1,24,0x587a3c,150,-.6,-16);
    hero.visible=true;hero.rotation.y=Math.PI/2;hero.scale.setScalar(1);sc.add(hero);x=secs[0].x0+1;y=secs[0].top;vy=0;lastCk=0;ph='hike';t=0;msg='Hike to Mirador Las Torres!';mt=2.5;inv=0},
  update(dt,IN){
    t+=dt;mt-=dt;inv=Math.max(0,inv-dt);bump=Math.max(0,bump-dt);
    if(ph==='walk'){x=clamp(x+IN.x*3.2*dt,-11,11.2);z=clamp(z+IN.y*2*dt,-.7,.7);hero.position.set(x,0,z);hero.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*9+i*3.14)*(Math.abs(IN.x)>.1?.6:0));hero.rotation.y=IN.x<-.2?-Math.PI/2:Math.PI/2;
      if(x>=11){this.startDrive();ph='drive';msg='Buckle up! 🚌';mt=1.6;beep(440,.2,'triangle')}}
    else if(ph==='drive'){bx=clamp(bx+IN.x*8*dt,-3.6,3.6);cz-=24*dt;spawn-=dt;
      if(spawn<=0){const g=Math.random()<.5?guanaco():new T.Group();if(!g.children.length){const r=new T.Mesh(new T.DodecahedronGeometry(1.1),mat(0x7a756c));r.position.y=.8;g.add(r)}g.position.set((Math.random()*2-1)*3.6,0,cz-130);g.userData.hit=0;sc.add(g);obs.push(g);spawn=.8+Math.random()*.7}
      for(const o of obs){if(!o.userData.hit&&o.position.z>cz-4&&o.position.z<cz+4&&Math.abs(o.position.x-bx)<2.4){o.userData.hit=1;bump=.5;cz+=9;beep(110,.2,'sawtooth',.12);parts_boom(o)}}
      obs=obs.filter(o=>{if(o.position.z>cz+15){sc.remove(o);return false}return true});
      bus.position.set(bx,0,cz);bus.rotation.z=Math.sin(bump*40)*.04;bus.rotation.y=-IN.x*.08;
      if(-cz>=700){this.startHike()}}
    else if(ph==='hike'){const px0=x;x+=IN.x*SP*1.1*(vy!==0||y>(secs[lastCk].top+.01)?1.7:1)*dt;let onG=false;const py=y;vy-=GR*dt;y+=vy*dt;
      for(let i=0;i<secs.length;i++){const s=secs[i];
        if(x>s.x0-.2&&x<s.x1+.2){if(py>=s.top-.05&&y<=s.top&&vy<=0){y=s.top;const tr=s.tramp&&x>s.x1-1.7;if(tr){vy=16.5;beep(300,.25,'sine',.12);setTimeout(()=>beep(600,.2,'sine',.1),120);lastCk=i}else{vy=0;onG=true;lastCk=Math.max(lastCk,i)}}
          else if(y<s.top-.2&&y>s.top-4){if(px0<=s.x0-.2)x=s.x0-.21;else if(px0>=s.x1+.2)x=s.x1+.21}}}
      if(IN.press&&onG){vy=12;beep(500,.1,'square',.06)}
      for(const s of secs)for(const r of s.rocks){if(inv<=0&&Math.abs(x-r)<.55&&y<s.top+.9&&y>=s.top-.3){inv=1;x-=1.4;vy=6;msg='Oof! A rock 🪨';mt=1;beep(120,.2,'sawtooth',.1)}}
      if(y<secs[lastCk].top-7){const s=secs[lastCk];x=s.x0+1;y=s.top;vy=0;msg='Back on the trail!';mt=1.2}
      hero.position.set(x,y,0);hero.userData.legs.forEach((l,i)=>l.rotation.x=onG&&Math.abs(IN.x)>.1?Math.sin(t*12+i*3.14)*.7:0);hero.visible=!(inv>0&&Math.floor(t*20)%2);
      this.prog=clamp(x/(secs[SECN-1].x1-1.4),0,1);
      if(x>secs[SECN-1].x1-1.4){ph='photo';t=0;hero.rotation.y=0;hero.position.set(x,y,0);hero.visible=true}}
    else if(ph==='photo'){
      if(t>=3&&!photoDone){photoDone=true;$('flash').style.display='block';$('flash').style.opacity=1;this.render();const url=$('g3').toDataURL('image/jpeg',.85);$('polImg').src=url;beep(1200,.08,'square',.1);
        setTimeout(()=>{$('flash').style.transition='opacity .4s';$('flash').style.opacity=0;$('polaroid').style.display='flex'},120);setTimeout(()=>{$('flash').style.display='none'},700)}
      if(t>6.6){$('polaroid').style.display='none';Gm.win()}}
    this.S={ph,x,y,secs};
    function parts_boom(o){}
  },
  render(){
    if(ph==='walk'){cam.position.set(x-4.6,2.7,z*.5);cam.lookAt(x+4,1.4,z*.5)}
    else if(ph==='drive'){cam.position.set(bx*.7,7.5,cz+19);cam.lookAt(bx*.5,2.5,cz-30)}
    else if(ph==='hike'){const tx=x+1.2,ty=y+3.4;cam.position.x+=(tx-cam.position.x)*.15;cam.position.y+=(ty-cam.position.y)*.12;cam.position.z=14;cam.lookAt(cam.position.x+.4,cam.position.y-1.7,0)}
    else if(ph==='photo'){const e=secs[SECN-1];cam.position.set(x+.2,y+1.6,5.2);cam.lookAt(x,y+1.7,0);hero.rotation.y=0}
    renderer().render(sc,cam)},
  draw(c){
    if(ph==='walk')txt(c,'Walk to the driver\'s seat →',LW/2,70,18);
    if(ph==='drive'){c.fillStyle='#0008';rr(c,20,14,320,16,8);c.fill();c.fillStyle='#ffd45c';rr(c,20,14,Math.max(10,320*clamp(-cz/700,0,1)),16,8);c.fill();txt(c,'Torres del Paine →',LW/2,48,14)}
    if(ph==='hike'){txt(c,'Trampolines help you climb! ⤴️ jumps rocks',LW/2,20,13);c.fillStyle='#0008';rr(c,20,40,320,10,5);c.fill();c.fillStyle='#ffd45c';rr(c,20,40,Math.max(8,320*(this.prog||0)),10,5);c.fill()}
    if(ph==='photo'&&t<3)txt(c,String(3-Math.floor(t)),LW/2,LH/2,110,'#fff');
    if(mt>0&&msg)txt(c,msg,LW/2,100,18)}
  }};

// ======================== JANINE — 3D clinic room behind the quiz ========================
(function(){
let r3=null,sc,cam,pat,doc,pats=[],cur=-1,t=0,raf=0,react=0,mood=0,on=false,walk=0;
const looks=[{s:.62,shirt:0xff8fb1,hair:0xe0b040,sk:0xff9fb5,tw:1},{s:1.1,shirt:0x5b7fa6,hair:0x6a6a6a,sk:0x334},{s:1,shirt:0x2e7d32,hair:0x2a1a10,sk:0x334},{s:.95,shirt:0xb06fb0,hair:0xdddddd,sk:0x664},{s:1.05,shirt:0xb8602a,hair:0x3a3a3a,sk:0x334}];
function build(){
  r3=new T.WebGLRenderer({canvas:$('q3'),antialias:true,alpha:false});r3.setPixelRatio(Math.min(devicePixelRatio||1,2));
  sc=scene(0xdcecf5,12,40,0xffffff);cam=new T.PerspectiveCamera(48,1,.1,80);
  B(sc,14,.2,12,0xeef2f5,0,-.1,0);B(sc,14,6,.3,0xcfe3ee,0,3,-4);B(sc,.3,6,12,0xbcd6e4,-7,3,0);B(sc,.3,6,12,0xbcd6e4,7,3,0);
  B(sc,3,2.2,.15,0x9fd4ff,-3.2,3.6,-3.8);B(sc,3.2,.15,.2,0xffffff,-3.2,2.45,-3.75);B(sc,.1,2.2,.2,0xffffff,-3.2,3.6,-3.75);
  const p=new T.Group();B(p,2.2,3,.1,0xffffff,0,0,0);B(p,.5,1.3,.12,0xe74c3c,-.5,.4,.02);B(p,.5,.9,.12,0xf5b7a0,.3,.6,.02);B(p,.8,.3,.12,0x5dade2,.1,-.8,.02);p.position.set(3.3,3.3,-3.8);sc.add(p);
  B(sc,3.2,.5,1.6,0xffffff,2.2,.85,-1.2);B(sc,3.2,.8,1.6,0x4a90c2,2.2,.35,-1.2);B(sc,3.2,.05,1.4,0xf8f8ff,2.2,1.13,-1.2);
  B(sc,2.2,1.4,.8,0xb08a5a,-5.2,.7,-3.3);B(sc,1.4,.4,.7,0xe7e7e7,-5.2,1.6,-3.3);Cy(sc,.3,.4,.7,0x8b5a2b,-6,.35,-2.5);Sp(sc,.6,0x2e8b3a,-6,1.1,-2.5);
  const med=new T.Group();B(med,.15,.5,.15,0xcc3333,0,0,0);B(med,.5,.15,.15,0xcc3333,0,0,0);med.position.set(-3.2,5,-3.8);sc.add(med);
  doc=person(0xffffff,0x2a1a10,0xffffff);doc.scale.setScalar(1.15);doc.position.set(-1.7,0,1);doc.rotation.y=.5;
  const st=new T.Mesh(new T.TorusGeometry(.28,.04,6,16),mat(0x222));st.position.set(0,1.55,.1);st.rotation.x=1.2;doc.add(st);Sp(doc,.1,0x888,0,1.15,.4);
  const lg=B(doc,.08,.2,.1,0x888,0,1.25,.34);sc.add(doc);
  for(let i=0;i<5;i++){const l=looks[i],g=person(l.shirt,l.hair,l.sk);g.scale.setScalar(l.s);if(l.tw){Sp(g,.18,l.hair,-.35,2,0);Sp(g,.18,l.hair,.35,2,0)}g.visible=false;g.rotation.y=-.5;sc.add(g);pats.push(g)}
}
function loop(){if(!on)return;raf=requestAnimationFrame(loop);const dt=.016;t+=dt;react=Math.max(0,react-dt);
  const c=$('q3'),w=c.clientWidth||360,h=c.clientHeight||300;if(c.width!==w*(r3.getPixelRatio())){r3.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  doc.position.y=Math.sin(t*2)*.02;doc.rotation.y=.5+Math.sin(t*.7)*.08;
  const pt=pats[cur];if(pt){walk=Math.min(1,walk+dt*.7);const ex=4.5-(4.5-.5)*(1-Math.pow(1-walk,3));pt.position.set(ex,Math.abs(Math.sin(t*9))*.04*(walk<1?1:0)+Math.sin(t*1.5)*.01,.3);
    pt.userData.legs.forEach((l,i)=>l.rotation.x=walk<1?Math.sin(t*9+i*3.14)*.5:0);
    if(react>0){if(mood>0)pt.position.y=Math.abs(Math.sin(react*12))*.35;else pt.rotation.y=-.5+Math.sin(react*30)*.3}else pt.rotation.y=-.5+Math.sin(t)*.05}
  cam.position.set(Math.sin(t*.25)*.6,2.7,7.2);cam.lookAt(.8,1.6,0);r3.render(sc,cam)}
Gm.q3={show(i){if(!window.THREE)return;if(!r3)try{build()}catch(e){return}$('q3').style.display='block';$('s-quiz').classList.add('q3on');cur=i;walk=0;pats.forEach((p,k)=>p.visible=k===i);if(!on){on=true;loop()}},
  good(){mood=1;react=.9},bad(){mood=-1;react=.5},hide(){on=false;cancelAnimationFrame(raf);const c=$('q3');if(c)c.style.display='none';$('s-quiz').classList.remove('q3on')}};
})();
})();
