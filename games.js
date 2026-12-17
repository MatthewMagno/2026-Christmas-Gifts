// ===== Mini-game engine + 5 games (Tim, Gianeen, Patrick, Dad, Mom) =====
const Gm={};
const LW=360,LH=540;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
let AC=null;
function beep(f,d,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.value=vol||.08;g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
function emo(c,ch,x,y,s,rot){c.save();c.translate(x,y);if(rot)c.rotate(rot);c.font=s+'px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,0,0);c.restore()}
function txt(c,s,x,y,size,col,al){c.font='bold '+size+'px -apple-system,Segoe UI,sans-serif';c.textAlign=al||'center';c.textBaseline='middle';c.fillStyle=col||'#fff';c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=4;c.strokeText(s,x,y);c.fillText(s,x,y)}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

(function(){
const IN={x:0,y:0,btn:false,press:false};
let cv,cx,cur=null,running=false,last=0,S=1,ox=0,oy=0,keys={};
Gm.IN=IN;
function resize(){if(!cv)return;const r=cv.getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;if(cur&&cur.three&&cur.resize)cur.resize();S=Math.min(r.width/LW,r.height/LH);ox=(r.width-LW*S)/2;oy=(r.height-LH*S)/2;cx.setTransform(d,0,0,d,0,0)}
Gm.init=function(){
  cv=$('gcv');cx=cv.getContext('2d');addEventListener('resize',resize);
  const joy=$('joy'),knob=$('knob');let jid=null;
  const jm=e=>{const r=joy.getBoundingClientRect(),R=r.width/2;let dx=(e.clientX-r.left-R)/R,dy=(e.clientY-r.top-R)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}IN.x=dx;IN.y=dy;knob.style.transform=`translate(${dx*R*.55}px,${dy*R*.55}px)`};
  joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);jm(e)});
  joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
  const jr=e=>{if(e.pointerId===jid){jid=null;IN.x=IN.y=0;knob.style.transform=''}};
  joy.addEventListener('pointerup',jr);joy.addEventListener('pointercancel',jr);
  const ab=$('act');
  ab.addEventListener('pointerdown',e=>{ab.setPointerCapture(e.pointerId);IN.btn=true;IN.press=true;ab.classList.add('dn')});
  const au=()=>{IN.btn=false;ab.classList.remove('dn')};ab.addEventListener('pointerup',au);ab.addEventListener('pointercancel',au);
  addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(e.key===' '||e.key==='z'){if(!IN.btn)IN.press=true;IN.btn=true}kb()});
  addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0;if(e.key===' '||e.key==='z')IN.btn=false;kb()});
  $('gstart').onclick=()=>{$('gintro').style.display='none';cur.init();if(cur.three&&cur.resize)cur.resize();running=true;last=performance.now();requestAnimationFrame(loop)};
  $('gskip').onclick=()=>{if(confirm('Skip the game and go straight to your gift?'))Gm.win()};
};
function kb(){if(!$('s-game').classList.contains('on'))return;if(keys.arrowleft||keys.arrowright||keys.arrowup||keys.arrowdown||keys.a||keys.d||keys.w||keys.s){IN.x=((keys.arrowright||keys.d)?1:0)-((keys.arrowleft||keys.a)?1:0);IN.y=((keys.arrowdown||keys.s)?1:0)-((keys.arrowup||keys.w)?1:0)}else if(!$('joy').matches(':active')){IN.x=IN.y=0}}
function loop(t){if(!running)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  try{cur.update(dt,IN);if(cur.three&&cur.render)cur.render()}catch(e){console.error(e)}
  IN.press=false;
  const r=cv.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);cx.save();cx.translate(ox,oy);cx.scale(S,S);cx.beginPath();cx.rect(0,0,LW,LH);cx.clip();
  try{cur.draw(cx)}catch(e){console.error(e)}cx.restore();requestAnimationFrame(loop)}
const GAMES={};Gm.G=GAMES;
Gm.start=function(who){
  const g=GAMES[who];if(!g)return;
  if(g.dom){show('s-quiz');if(window.Net)Net.onGame(null);g.start();return}
  cur=g();$('g3').style.display=cur.three?'block':'none';$('gintro').style.display='flex';$('gtitle').textContent=cur.title;$('gtext').textContent=cur.text;$('act').textContent=cur.btn;
  $('act').style.display=cur.btn?'flex':'none';IN.x=IN.y=0;IN.btn=false;running=false;show('s-game');resize();
  cx.clearRect(0,0,cv.width,cv.height);if(window.Net)Net.onGame(cur.btn);
};
Gm.win=function(){running=false;reveal()};
Gm.stop=()=>{running=false};

// ---------- TIM: Road to Petra (pseudo-3D driving + shooting + boss) ----------
GAMES.Tim=function(){
  let p,px,hp,en,bl,boss,phase,cd,spawn,shake,msg,t,flash;
  const HZ=165,R=150;
  const proj=z=>1/(1+4*z);
  const curve=()=>Math.sin(p*14)*.9;
  const cxAt=tt=>LW/2+curve()*(1-tt)*(1-tt)*150;
  const sx=(x,tt)=>cxAt(tt)+x*R*tt*.8;
  const sy=tt=>HZ+tt*(LH-HZ);
  function hit(){hp--;shake=.35;flash=.25;beep(120,.25,'sawtooth',.12);if(hp<=0){hp=5;en=[];msg='Rough one — keep going!';if(boss)boss.hp=Math.min(20,boss.hp+6)}}
  return{
  title:'Road to Petra 🏜️',btn:'🔫',text:'You\'re driving through the Jordanian desert to Petra! Steer with the joystick. Hold 🔫 to shoot the bandits. Beat the boss at the Treasury!',
  init(){p=0;px=0;hp=5;en=[];bl=[];boss=null;phase='drive';cd=0;spawn=1;shake=0;t=0;msg='';flash=0},
  update(dt,IN){
    t+=dt;px=clamp(px+IN.x*1.7*dt,-1,1);cd-=dt;shake=Math.max(0,shake-dt);flash=Math.max(0,flash-dt);
    if(msg&&t%4<dt)msg='';
    if((IN.btn||IN.press)&&cd<=0){bl.push({x:px,z:.05});cd=.2;beep(600,.06,'square',.04)}
    bl.forEach(b=>b.z+=3.2*dt);bl=bl.filter(b=>b.z<3);
    if(phase==='drive'){
      p+=dt/50;spawn-=dt;
      if(spawn<=0&&en.length<3){en.push({x:rnd(-.9,.9),z:2.4,boom:0});spawn=rnd(1.4,2.2)}
      if(p>=1){p=1;phase='boss';en=[];boss={x:0,z:.32,hp:20,t:0,fire:1.2,sh:[]};msg='THE TREASURY! Defeat the boss!'}
    }
    for(const e of en){
      if(e.boom>0){e.boom-=dt;continue}
      e.z-=(.35+p*.25)*dt;e.x+=clamp(px-e.x,-.25*dt,.25*dt);
      for(const b of bl){if(!b.dead&&Math.abs(b.z-e.z)<.14&&Math.abs(b.x-e.x)<.36){b.dead=1;e.boom=.3;e.dead=1;beep(200,.2,'sawtooth',.1);break}}
      if(!e.dead&&e.z<.05){if(Math.abs(e.x-px)<.32)hit();e.gone=1}
    }
    en=en.filter(e=>!e.gone&&!(e.dead&&e.boom<=0));bl=bl.filter(b=>!b.dead);
    if(boss){
      boss.t+=dt;boss.x=Math.sin(boss.t*1.1)*.8;boss.fire-=dt;
      if(boss.fire<=0){boss.sh.push({x:boss.x,z:boss.z});boss.fire=1.3}
      for(const s of boss.sh){s.z-=.5*dt;if(s.z<.05){if(Math.abs(s.x-px)<.3)hit();s.gone=1}}
      boss.sh=boss.sh.filter(s=>!s.gone);
      for(const b of bl){if(!b.dead&&b.z>=boss.z-.06&&Math.abs(b.x-boss.x)<.42){b.dead=1;boss.hp--;beep(300,.1,'sawtooth',.08)}}
      bl=bl.filter(b=>!b.dead);
      if(boss.hp<=0){Gm.win()}
    }
  },
  draw(c){
    c.save();if(shake>0)c.translate(rnd(-4,4),rnd(-4,4));
    let g=c.createLinearGradient(0,0,0,HZ);g.addColorStop(0,'#f7a35c');g.addColorStop(1,'#fde3b4');c.fillStyle=g;c.fillRect(0,0,LW,HZ+2);
    c.fillStyle='#fff3c4';c.beginPath();c.arc(250,HZ-40,34,0,7);c.fill();
    c.fillStyle='#c97b4a';c.beginPath();c.moveTo(0,HZ);for(let i=0;i<=8;i++)c.lineTo(i*45,HZ-30-((i*53+p*30)%40));c.lineTo(LW,HZ);c.fill();
    if(p>.75){const k=clamp((p-.75)/.25,0,1);c.fillStyle='#d98a6c';c.fillRect(LW/2-60*k,HZ-50*k,120*k,50*k);c.fillStyle='#b5654f';for(let i=0;i<4;i++)c.fillRect(LW/2-44*k+i*24*k,HZ-34*k,8*k,34*k);c.fillStyle='#7d3f31';c.fillRect(LW/2-9*k,HZ-22*k,18*k,22*k)}
    for(let y=HZ;y<LH;y+=2){
      const tt=(y-HZ)/(LH-HZ)+.0005,z=(1/tt-1)/4,s=Math.floor(z*5+p*50)%2;
      const cc=cxAt(tt),rw=R*tt;
      c.fillStyle=s?'#e2b57a':'#d9a96b';c.fillRect(0,y,LW,2);
      c.fillStyle=s?'#b33':'#fff';c.fillRect(cc-rw-8*tt,y,rw*2+16*tt,2);
      c.fillStyle=s?'#4a4a4a':'#525252';c.fillRect(cc-rw,y,rw*2,2);
      if(s)c.fillStyle='#ffd',c.fillRect(cc-2*tt,y,4*tt,2);
    }
    // sprites far->near
    const sp=[];
    en.forEach(e=>sp.push({z:e.z,f:()=>{const tt=proj(e.z),X=sx(e.x,tt),Y=sy(tt);if(e.boom>0)emo(c,'💥',X,Y-20*tt,110*tt+20);else{emo(c,'🛻',X,Y-25*tt,120*tt+10);emo(c,'😈',X,Y-60*tt,45*tt+6)}}}));
    if(boss){sp.push({z:boss.z,f:()=>{const tt=proj(boss.z),X=sx(boss.x,tt),Y=sy(tt);emo(c,'👹',X,Y-40*tt,170*tt);c.fillStyle='#000a';c.fillRect(70,60,220,12);c.fillStyle='#e33';c.fillRect(72,62,216*boss.hp/20,8);txt(c,'BOSS',180,48,14)}});
      boss.sh.forEach(s=>sp.push({z:s.z,f:()=>{const tt=proj(s.z);emo(c,'🔥',sx(s.x,tt),sy(tt)-10*tt,90*tt+8)}}))}
    bl.forEach(b=>sp.push({z:b.z,f:()=>{const tt=proj(b.z);c.fillStyle='#ff0';c.beginPath();c.arc(sx(b.x,tt),sy(tt)-20*tt,10*tt+2,0,7);c.fill()}}));
    sp.sort((a,b)=>b.z-a.z).forEach(s=>s.f());
    // car (back view)
    const tt=proj(.05),X=sx(px,tt),Y=LH-62;
    c.fillStyle='#000a';c.beginPath();c.ellipse(X,Y+36,46,9,0,0,7);c.fill();
    c.fillStyle='#222';c.fillRect(X-44,Y+10,16,28);c.fillRect(X+28,Y+10,16,28);
    c.fillStyle='#c0392b';rr(c,X-40,Y-14,80,50,10);c.fill();
    c.fillStyle='#8fd3ff';rr(c,X-30,Y-30,60,24,8);c.fill();c.fillStyle='#c0392b';rr(c,X-34,Y-12,68,6,2);c.fill();
    c.fillStyle='#ffd45c';c.fillRect(X-36,Y+20,14,8);c.fillRect(X+22,Y+20,14,8);
    c.restore();
    if(flash>0){c.fillStyle=`rgba(255,0,0,${flash})`;c.fillRect(0,0,LW,LH)}
    for(let i=0;i<5;i++)emo(c,i<hp?'❤️':'🖤',24+i*26,24,22);
    c.fillStyle='#0008';rr(c,200,14,130,14,7);c.fill();c.fillStyle='#ffd45c';rr(c,200,14,Math.max(8,130*p),14,7);c.fill();emo(c,'🏛️',334,21,20);
    if(msg)txt(c,msg,LW/2,110,16);
  }}
};

// ---------- PATRICK: conduct the band ----------
GAMES.Patrick=function(){
  const BI=.6,N=40,LEAD=2.6,HIT=70,SPD=140,dirs=[['↓',0,1],['←',-1,0],['→',1,0],['↑',0,-1]];
  let t,notes,P,G,M,armed,fb,fbt,bounce,done,doneT,tick;
  return{
  title:'Conduct the Band 🎼',btn:null,text:'Wave your joystick in the direction of each arrow right when it reaches the ring — down, left, right, up, just like a real conductor. Keep the tempo and win first place!',
  init(){t=0;P=G=M=0;armed=true;fb='';fbt=0;bounce=0;done=false;doneT=0;tick=0;notes=Array.from({length:N},(_,i)=>({time:LEAD+i*BI,d:i%4,hit:0}))},
  update(dt,IN){
    t+=dt;fbt-=dt;bounce=Math.max(0,bounce-dt*3);this.bz=bounce;this.tt=t;
    if(!done){
      while(tick*BI<t&&tick<N+4){if(tick*BI>LEAD-2*BI&&tick*BI<LEAD)beep(900,.04,'square',.05);tick++}
      const m=Math.hypot(IN.x,IN.y);
      if(m<.3)armed=true;
      if(m>.6&&armed){armed=false;
        const d=Math.abs(IN.x)>Math.abs(IN.y)?(IN.x<0?1:2):(IN.y>0?0:3);
        const n=notes.filter(n=>!n.hit&&Math.abs(n.time-t)<.34).sort((a,b)=>Math.abs(a.time-t)-Math.abs(b.time-t))[0];
        if(n&&n.d===d){const e=Math.abs(n.time-t);n.hit=e<.16?2:1;if(n.hit===2){P++;fb='PERFECT!'}else{G++;fb='Good!'}fbt=.5;bounce=1;beep([392,440,494,523][d]*(1+(notes.indexOf(n)%8)/16),.2,'triangle',.1)}
        else if(n){fb='Wrong way!';fbt=.5}
      }
      notes.forEach(n=>{if(!n.hit&&t>n.time+.34&&!n.miss){n.miss=1;M++;fb='Off beat…';fbt=.4}});
      if(t>notes[N-1].time+.9){
        const pct=(P+G*.7)/N;
        if(pct>=.55){done=true;doneT=0;this.score=Math.round(pct*100)}
        else{this.init();fb='Let\'s take it from the top!';fbt=1.5}
      }
    }else{doneT+=dt;if(doneT>2.6)Gm.win()}
  },
  draw(c){
    if(!this.three){let g=c.createLinearGradient(0,0,0,LH);g.addColorStop(0,'#3b0a22');g.addColorStop(1,'#1b0f2e');c.fillStyle=g;c.fillRect(0,0,LW,LH);
    c.fillStyle='#7a1030';c.fillRect(0,0,34,LH);c.fillRect(LW-34,0,34,LH);}
    // lane
    c.fillStyle='#000a';rr(c,10,130,LW-20,90,16);c.fill();
    c.strokeStyle='#ffd45c';c.lineWidth=4;c.beginPath();c.arc(HIT,175,30,0,7);c.stroke();
    notes.forEach((n,i)=>{const x=HIT+(n.time-t)*SPD;if(x<-30||x>LW+30||n.hit)return;
      c.fillStyle=n.miss?'#777':['#e74c3c','#3498db','#2ecc71','#f1c40f'][n.d];c.beginPath();c.arc(x,175,24,0,7);c.fill();txt(c,dirs[n.d][0],x,175,26)});
    const cd=Math.ceil(LEAD-t);if(t<LEAD-.1)txt(c,'Get ready…',LW/2,100,22);
    // band
    if(!this.three){['🎺','🥁','🎷','🎻','🎹'].forEach((b,i)=>emo(c,b,46+i*67,300-bounce*10*((i+1)%2?1:-1)*-1,42+bounce*8));
    ['👩‍🎤','🧑‍🎤','👨‍🎤','🧑‍🎤','👩‍🎤'].forEach((b,i)=>emo(c,b,46+i*67,350-bounce*8,34));
    emo(c,'🤚',LW/2-34+IN_x()*70,430+IN_y()*30,56,-.3);emo(c,'🤚',LW/2+34+IN_x()*70,430+IN_y()*30,56,.3);}
    txt(c,'✓ '+(P+G)+'   ★ '+P,LW/2,30,18);
    if(fbt>0&&!done)txt(c,fb,LW/2,255,24,fb==='PERFECT!'?'#ffd45c':'#fff');
    if(done){c.fillStyle='#000b';c.fillRect(0,0,LW,LH);emo(c,'🏆',LW/2,230,130);txt(c,'FIRST PLACE!',LW/2,330,30,'#ffd45c');txt(c,'Score: '+(this.score)+'/100',LW/2,372,22)}
  }};
  function IN_x(){return Gm.IN.x}function IN_y(){return Gm.IN.y}
};

// ---------- DAD: 3 holes of golf ----------
GAMES.Dad=function(){
  const H=[
   {par:3,tee:[180,480],cup:[180,90],water:[[100,250,160,44]],sand:[[260,120,70,70]],trees:[[70,330,22],[290,300,22]]},
   {par:4,tee:[60,480],cup:[290,95],water:[[190,360,110,60]],sand:[[40,180,80,60]],trees:[[190,260,24],[150,170,22],[110,330,20]]},
   {par:3,tee:[180,490],cup:[180,80],water:[[20,190,120,190],[220,190,120,190]],sand:[[120,50,120,24]],trees:[[180,330,18]]}];
  let hi,ball,v,aim,pow,pd,charging,strokes,tot,state,st,msg,mt,lastP,t,fin;
  const out=(x,y,r,b)=>x>b[0]-r&&x<b[0]+b[2]+r&&y>b[1]-r&&y<b[1]+b[3]+r;
  function load(i){hi=i;const h=H[i];ball={x:h.tee[0],y:h.tee[1]};lastP={...ball};v={x:0,y:0};aim=-Math.PI/2;if(i===1)aim=-Math.atan2(h.tee[1]-h.cup[1],h.cup[0]-h.tee[0]);pow=0;pd=1;charging=false;strokes=0;state='aim';st=0}
  return{
  title:'Three Holes ⛳',btn:'🏌️',text:'Tilt the joystick left/right to aim. HOLD 🏌️ to charge your swing and let go to hit. Sink the ball in 3 holes. Avoid the water!',
  init(){tot=0;t=0;msg='';mt=0;fin=0;load(0)},
  update(dt,IN){
    t+=dt;mt-=dt;const h=H[hi];
    if(state==='aim'){
      aim+=IN.x*1.8*dt;
      if(IN.btn){charging=true;pow+=pd*1.1*dt;if(pow>1){pow=1;pd=-1}if(pow<0){pow=0;pd=1}}
      else if(charging){const sp=120+pow*560;v.x=Math.cos(aim)*sp;v.y=Math.sin(aim)*sp;strokes++;state='roll';charging=false;lastP={...ball};beep(260,.1,'square',.1)}
    }else if(state==='roll'){
      const steps=4,d=dt/steps;
      for(let s=0;s<steps;s++){
        ball.x+=v.x*d;ball.y+=v.y*d;
        let f=1.2;if(h.sand.some(b=>out(ball.x,ball.y,0,b)))f=4.8;v.x*=Math.exp(-f*d);v.y*=Math.exp(-f*d);
        if(ball.x<8){ball.x=8;v.x=Math.abs(v.x)*.6}if(ball.x>LW-8){ball.x=LW-8;v.x=-Math.abs(v.x)*.6}
        if(ball.y<8){ball.y=8;v.y=Math.abs(v.y)*.6}if(ball.y>LH-8){ball.y=LH-8;v.y=-Math.abs(v.y)*.6}
        for(const [tx,ty,r] of h.trees){const dx=ball.x-tx,dy=ball.y-ty,m=Math.hypot(dx,dy);if(m<r+5){const nx=dx/m,ny=dy/m,dp=v.x*nx+v.y*ny;if(dp<0){v.x-=1.7*dp*nx;v.y-=1.7*dp*ny}ball.x=tx+nx*(r+6);ball.y=ty+ny*(r+6);beep(150,.05,'square',.06)}}
        if(h.water.some(b=>out(ball.x,ball.y,-4,b))){msg='💦 Splash! +1 stroke';mt=1.5;strokes++;ball={...lastP};v={x:0,y:0};state='aim';beep(100,.3,'sine',.1);break}
        const dc=Math.hypot(ball.x-h.cup[0],ball.y-h.cup[1]),sp=Math.hypot(v.x,v.y);
        if(dc<14&&sp<330){ball.x=h.cup[0];ball.y=h.cup[1];v={x:0,y:0};state='sunk';st=0;tot+=strokes;beep(660,.3,'triangle',.12);setTimeout(()=>beep(880,.4,'triangle',.12),200);break}
      }
      if(state==='roll'&&Math.hypot(v.x,v.y)<10){v={x:0,y:0};state='aim';pow=0;pd=1}
      if(state==='roll'&&strokes>=9&&Math.hypot(v.x,v.y)<60){ball.x=h.cup[0];ball.y=h.cup[1];state='sunk';st=0;msg='Gimme!';mt=1.5}
    }else if(state==='sunk'){
      st+=dt;if(st>1.8){if(hi<2)load(hi+1);else{state='fin';st=0;confetti()}}
    }else if(state==='fin'){st+=dt;if(st>3.2)Gm.win()}
  },
  draw(c){
    const h=H[hi];c.fillStyle='#2e7d32';c.fillRect(0,0,LW,LH);
    for(let i=0;i<14;i++){c.fillStyle=i%2?'#348a38':'#2e7d32';c.fillRect(0,i*40,LW,40)}
    c.fillStyle='#43a047';rr(c,h.cup[0]-50,h.cup[1]-40,100,80,40);c.fill();
    c.fillStyle='#7cb342';rr(c,h.tee[0]-22,h.tee[1]-14,44,28,6);c.fill();
    h.sand.forEach(b=>{c.fillStyle='#e8d08a';rr(c,b[0],b[1],b[2],b[3],18);c.fill()});
    h.water.forEach(b=>{c.fillStyle='#2f8fdd';rr(c,b[0],b[1],b[2],b[3],14);c.fill();c.strokeStyle='#ffffff55';c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.arc(b[0]+20+i*30+Math.sin(t*2+i)*4,b[1]+b[3]/2,6,0,3.14);c.stroke()}});
    h.trees.forEach(([x,y,r])=>emo(c,'🌲',x,y,r*2.3));
    c.fillStyle='#111';c.beginPath();c.arc(h.cup[0],h.cup[1],10,0,7);c.fill();
    c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(h.cup[0],h.cup[1]);c.lineTo(h.cup[0],h.cup[1]-44);c.stroke();emo(c,'🚩',h.cup[0]+10,h.cup[1]-40,28);
    c.fillStyle='#0004';c.beginPath();c.ellipse(ball.x+2,ball.y+3,6,3,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ball.x,ball.y,6,0,7);c.fill();
    if(state==='aim'){c.strokeStyle='#fff';c.setLineDash([6,6]);c.lineWidth=3;c.beginPath();c.moveTo(ball.x,ball.y);const L=50+pow*160;c.lineTo(ball.x+Math.cos(aim)*L,ball.y+Math.sin(aim)*L);c.stroke();c.setLineDash([]);
      c.fillStyle='#0008';rr(c,16,LH-34,120,14,7);c.fill();c.fillStyle=pow>.8?'#e33':pow>.5?'#fc3':'#6e6';rr(c,16,LH-34,Math.max(10,120*pow),14,7);c.fill()}
    txt(c,`Hole ${hi+1}/3   Par ${h.par}   Strokes ${strokes}`,LW/2,20,16);
    if(mt>0)txt(c,msg,LW/2,60,18);
    if(state==='sunk')txt(c,strokes===1?'HOLE IN ONE!!':strokes<h.par?'Birdie!':strokes===h.par?'Par — nice!':'In the cup!',LW/2,LH/2,30,'#ffd45c');
    if(state==='fin'){c.fillStyle='#000a';c.fillRect(0,0,LW,LH);emo(c,'🏌️',LW/2,200,110);txt(c,'CHAMPION!',LW/2,300,34,'#ffd45c');txt(c,'Total strokes: '+tot,LW/2,345,20)}
  }};
};

// ---------- MOM: Bus -> Torres del Paine ----------
GAMES.Mom=function(){
  let ph,t,x,y,vy,camx,camy,hp,secs,rocks,lastCk,msg,mt,inv,bx,obs,spawn,bump,shot,sec2;
  const FL=420,G=1500,SPEEDH=130;
  const mk=()=>{const s=[];let xx=0,top=420;for(let i=0;i<9;i++){const L=640;const last=i===8;s.push({x0:xx,x1:xx+L,top,tramp:!last,rocks:last?[]:[0,1,2].map(k=>xx+170+k*140+rnd(-20,20))});xx+=L+75;top-=120}return s};
  return{
  title:'Patagonia Adventure 🏔️',btn:'⤴️',text:'Walk to the driver\'s seat, drive the bus to Torres del Paine, then hike up to Mirador Las Torres! Use the joystick to move, and ⤴️ to jump. Trampolines will help with the steep parts!',
  init(){ph='walk';t=0;x=30;bx=0;obs=[];spawn=1;bump=0;secs=mk();x=30;y=0;vy=0;camx=0;camy=0;rocks=[];lastCk=0;msg='';mt=0;inv=0;shot=0;sec2=0},
  update(dt,IN){
    t+=dt;mt-=dt;inv=Math.max(0,inv-dt);bump=Math.max(0,bump-dt);
    if(ph==='walk'){x+=IN.x*110*dt;x=clamp(x,24,330);if(x>=318){ph='drive';t=0;bx=0;msg='Buckle up! 🚌';mt=1.5;beep(440,.2,'triangle')}}
    else if(ph==='drive'){
      bx=clamp(bx+IN.x*170*dt,-80,80);spawn-=dt;
      if(spawn<=0){obs.push({x:rnd(-85,85),y:-40,e:['🦙','🪨','🦙','🐑'][Math.random()*4|0]});spawn=rnd(.7,1.2)}
      obs.forEach(o=>o.y+=250*dt);
      for(const o of obs){if(o.y>LH-130&&o.y<LH-40&&Math.abs(o.x-bx)<44&&!o.hit){o.hit=1;bump=.5;t=Math.max(0,t-1.2);beep(110,.2,'sawtooth',.12)}}
      obs=obs.filter(o=>o.y<LH+40);
      if(t>=30){ph='hike';t=0;x=secs[0].x0+40;y=secs[0].top;vy=0;lastCk=0;msg='Hike to Mirador Las Torres!';mt=2.5}
    }else if(ph==='hike'){
      const px0=x;let sp=SPEEDH*1.15;
      x+=IN.x*sp*dt;
      let onG=false;const prevY=y;
      vy+=G*dt;y+=vy*dt;
      for(let i=0;i<secs.length;i++){const s=secs[i];
        if(x>s.x0-8&&x<s.x1+8){
          if(prevY<=s.top+2&&y>=s.top&&vy>=0){y=s.top;
            const tr=s.tramp&&x>s.x1-80;
            if(tr){vy=-800;beep(300,.25,'sine',.12);setTimeout(()=>beep(600,.2,'sine',.1),120);lastCk=i}
            else{vy=0;onG=true;lastCk=Math.max(lastCk,i)}
          }else if(y>s.top+8&&y-40<s.top+400){ // side wall
            if(px0<=s.x0-8){x=s.x0-9}else if(px0>=s.x1+8){x=s.x1+9}
          }
        }}
      if((IN.press)&&onG){vy=-600;beep(500,.1,'square',.06)}
      // rocks
      for(const s of secs)for(const r of s.rocks){if(inv<=0&&Math.abs(x-r)<22&&y>s.top-26&&y<=s.top+4&&Math.abs(y-s.top)<30){inv=1;x-=60;vy=-300;msg='Oof! A rock 🪨';mt=1;beep(120,.2,'sawtooth',.1)}}
      if(y>LH+300){const s=secs[lastCk];x=s.x0+40;y=s.top;vy=0;msg='Back on the trail!';mt=1.2}
      const end=secs[8];
      if(x>end.x1-60){ph='photo';t=0}
      camx+=((x-110)-camx)*Math.min(1,dt*8);camy+=((y-330)-camy)*Math.min(1,dt*4);
    }else if(ph==='photo'){
      if(t>5.2)Gm.win()
    }
  },
  draw(c){
    if(ph==='walk'){
      c.fillStyle='#2b3a55';c.fillRect(0,0,LW,LH);c.fillStyle='#3d5a80';c.fillRect(0,120,LW,300);
      for(let i=0;i<6;i++){c.fillStyle='#9fd4ff';c.fillRect(20+i*56,140,40,40)}
      c.fillStyle='#6b4f3a';c.fillRect(0,330,LW,90);
      for(let i=0;i<4;i++){emo(c,'💺',40+i*70,290,40);emo(c,['🧑','👵','🧔','👧'][i],40+i*70,278,26)}
      emo(c,'🧳',140,350,34);emo(c,'🎒',230,358,30);emo(c,'🪑',335,330,48);emo(c,'🚌',335,260,0);
      txt(c,'Driver →',318,298,12);emo(c,'🧍‍♀️',x,355,56);
      txt(c,'Walk to the driver\'s seat →',LW/2,70,18);
    }else if(ph==='drive'){
      c.fillStyle='#9fc27a';c.fillRect(0,0,LW,LH);c.fillStyle='#b8a67a';c.fillRect(70,0,220,LH);
      c.fillStyle='#555';c.fillRect(90,0,180,LH);c.fillStyle='#ddd';for(let i=-1;i<12;i++)c.fillRect(177,((i*60+t*250)%720)-60,6,30);
      for(let i=0;i<6;i++){emo(c,'🌾',30,((i*110+t*250)%700)-40,26);emo(c,'🌾',330,((i*130+t*250)%700)-40,26)}
      obs.forEach(o=>emo(c,o.e,180+o.x,o.y,46));
      const bxx=180+bx;c.save();c.translate(bxx,LH-90);if(bump>0)c.rotate(Math.sin(bump*50)*.06);
      c.fillStyle='#0004';rr(c,-26,-52,56,112,12);c.fill();c.fillStyle='#1976d2';rr(c,-28,-56,56,112,12);c.fill();c.fillStyle='#fff';rr(c,-22,-48,44,22,5);c.fill();c.fillStyle='#bfe3ff';for(let i=0;i<4;i++)c.fillRect(-23,-18+i*20,10,14),c.fillRect(13,-18+i*20,10,14);c.restore();
      c.fillStyle='#0008';rr(c,20,14,320,16,8);c.fill();c.fillStyle='#ffd45c';rr(c,20,14,Math.max(10,320*t/30),16,8);c.fill();txt(c,'Torres del Paine →',LW/2,48,14);
    }else{
      let g=c.createLinearGradient(0,0,0,LH);g.addColorStop(0,'#7ec8ff');g.addColorStop(1,'#e8f6ff');c.fillStyle=g;c.fillRect(0,0,LW,LH);
      // Torres spires (parallax)
      const pxo=-camx*.25;c.fillStyle='#7d8a99';for(let i=-1;i<4;i++){const bx0=pxo+i*420+60;c.beginPath();c.moveTo(bx0,330);c.lineTo(bx0+30,90);c.lineTo(bx0+50,330);c.fill();c.beginPath();c.moveTo(bx0+60,330);c.lineTo(bx0+95,50);c.lineTo(bx0+120,330);c.fill();c.beginPath();c.moveTo(bx0+130,330);c.lineTo(bx0+155,110);c.lineTo(bx0+190,330);c.fill()}
      c.save();c.translate(-camx,-camy);
      secs.forEach((s,i)=>{c.fillStyle='#8d6e4a';c.fillRect(s.x0,s.top,s.x1-s.x0,900);c.fillStyle='#5f9a3e';c.fillRect(s.x0,s.top,s.x1-s.x0,10);
        if(s.tramp){const tx=s.x1-80;c.fillStyle='#2196f3';rr(c,tx,s.top-12,80,12,5);c.fill();c.strokeStyle='#999';c.lineWidth=3;for(let k=0;k<5;k++){c.beginPath();c.moveTo(tx+8+k*16,s.top);c.lineTo(tx+14+k*16,s.top+14);c.stroke()}txt(c,'BOUNCE',tx+40,s.top-30,12,'#fff')}
        s.rocks.forEach(r=>emo(c,'🪨',r,s.top-14,36))});
      const e=secs[8];c.fillStyle='#4fc3f7';rr(c,e.x1-110,e.top-8,150,18,9);c.fill();emo(c,'🚩',e.x1-40,e.top-24,40);txt(c,'Mirador!',e.x1-40,e.top-60,14);
      if(!(inv>0&&Math.floor(t*20)%2))emo(c,ph==='photo'?'🙋‍♀️':(vy<0?'🤸‍♀️':'🏃‍♀️'),x,y-26,50);
      c.restore();
      txt(c,'Trampolines help you climb!  ⤴️ to jump rocks',LW/2,20,13);
      c.fillStyle='#0008';rr(c,20,40,320,10,5);c.fill();c.fillStyle='#ffd45c';rr(c,20,40,Math.max(8,320*clamp((x)/(secs[8].x1-60),0,1)),10,5);c.fill();
    }
    if(mt>0&&msg)txt(c,msg,LW/2,100,18);
    if(ph==='photo'){
      const k=t;if(k<3){txt(c,String(3-Math.floor(k)),LW/2,LH/2,110,'#fff')}
      else if(k<3.35){c.fillStyle=`rgba(255,255,255,${1-(k-3)/.35})`;c.fillRect(0,0,LW,LH)}
      else{c.fillStyle='#0009';c.fillRect(0,0,LW,LH);c.save();c.translate(LW/2,LH/2);c.rotate(-.05);c.fillStyle='#fff';c.fillRect(-130,-170,260,330);c.fillStyle='#bfe7ff';c.fillRect(-116,-156,232,236);
        c.fillStyle='#7d8a99';[[-90,-30,-60,-130,-30],[-20,-30,25,-150,50],[60,-30,90,-110,110]].forEach(([a,,b,hh,d])=>{c.beginPath();c.moveTo(a,70);c.lineTo(b,hh);c.lineTo(d,70);c.fill()});
        c.fillStyle='#4fc3f7';c.fillRect(-116,50,232,30);emo(c,'🙋‍♀️',0,20,90);txt(c,'Mirador Las Torres ✨',0,110,17,'#333');txt(c,'Chile • 2026',0,138,13,'#555');c.restore()}
    }
  }};
};
})();

// ---------- JANINE: Family-medicine clinic quiz (5 patients) ----------
Gm.G.Gianeen={dom:true,start(){
  const C=[
  {e:'👩',n:'Victoria, 29 · Maid of Honor',c:'Two days of burning with urination and urinary frequency. No fever, no flank pain, no vaginal discharge. Urinalysis: positive leukocyte esterase and nitrites.',
   dx:['Uncomplicated cystitis (UTI)','Pyelonephritis','Kidney stone','Vaginal yeast infection'],dxA:0,dxW:'Dysuria + frequency with a positive UA and no systemic signs = uncomplicated cystitis.',
   tx:['Nitrofurantoin for 5 days','Admit for IV ceftriaxone','Fluconazole','Oxybutynin only'],txA:0,txW:'Nitrofurantoin x5 days is a first-line option for uncomplicated cystitis (if kidney function is OK).'},
  {e:'👩',n:'Jordane, 34 · Matron of Honor',c:'Sore throat for 2 days, fever 101.8°F, no cough. Exam: tonsillar exudates and tender anterior cervical lymph nodes. Rapid strep test positive.',
   dx:['Strep pharyngitis','Common cold','Allergic rhinitis','Epiglottitis'],dxA:0,dxW:'Fever, exudates, tender anterior nodes, no cough (Centor 4) + positive rapid test = Group A strep.',
   tx:['Penicillin V or amoxicillin','Oseltamivir','Loratadine + fluticasone nasal spray','Prednisone alone'],txA:0,txW:'Penicillin or amoxicillin for 10 days prevents rheumatic fever and shortens symptoms.'},
  {e:'👩',n:'Andreina, 41',c:'Months of fatigue, weight gain, constipation, dry skin and feeling cold all the time. Exam: slow reflexes. TSH 12 mIU/L (high), free T4 low.',
   dx:['Hypothyroidism','Hyperthyroidism','Iron-deficiency anemia','Type 2 diabetes'],dxA:0,dxW:'Classic symptoms with a high TSH and low free T4 = primary hypothyroidism.',
   tx:['Levothyroxine','Methimazole','Metformin','Oral iron only'],txA:0,txW:'Daily levothyroxine replaces the missing thyroid hormone; recheck TSH in 6–8 weeks.'},
  {e:'👩',n:'Alexis, 26',c:'Nighttime cough and wheezing, chest tightness when she runs or breathes cold air. History of eczema and hay fever. Exam: expiratory wheeze; peak flow varies day to day.',
   dx:['Asthma','COPD','Pneumonia','Panic disorder'],dxA:0,dxW:'Episodic wheeze, triggers, atopy and variable airflow = asthma.',
   tx:['Inhaled corticosteroid controller + albuterol as needed','Antibiotics for 7 days','Daily oral prednisone long-term','Cough suppressant only'],txA:0,txW:'Inhaled steroid controller plus a rescue inhaler (albuterol) is the backbone of asthma care.'},
  {e:'👩',n:'Sara, 52',c:'Morning headaches. BP 162/102 today and 158/100 at a visit last week. No chest pain, vision change, or confusion. BMI 31, no diabetes. Labs normal.',
   dx:['Stage 2 hypertension','Hypertensive emergency','Hypothyroidism','Migraine only'],dxA:0,dxW:'Repeated readings ≥ 140/90 = hypertension; no end-organ damage so it is not an emergency.',
   tx:['DASH diet, exercise + start medication (ACE-i/ARB, thiazide or CCB)','Admit and start IV nitroprusside','Recheck in 5 years','Caffeine and a beta-blocker alone'],txA:0,txW:'Stage 2 HTN usually needs lifestyle change plus medication, often two first-line drugs.'},
  {e:'👩',n:'Phoebe, 58',c:'BMI 33. Months of fatigue, constant thirst and frequent urination, blurry vision. Fasting glucose 168 mg/dL, HbA1c 8.4%. No ketones.',
   dx:['Type 2 diabetes','Hyperthyroidism','Diabetes insipidus','Urinary tract infection'],dxA:0,dxW:'Classic symptoms + HbA1c ≥ 6.5% and elevated fasting glucose = type 2 diabetes.',
   tx:['Lifestyle changes + metformin','Levothyroxine','Desmopressin','Nitrofurantoin'],txA:0,txW:'Metformin plus diet/exercise is first-line for most newly diagnosed T2DM (check kidney function).'},
  {e:'👩',n:'Francine, 31',c:'Throbbing one-sided headache for 6 hours with nausea, light and sound sensitivity, preceded by zig-zag flashing lights in her vision. Normal neuro exam. Similar episodes before.',
   dx:['Migraine with aura','Tension-type headache','Cluster headache','Subarachnoid hemorrhage'],dxA:0,dxW:'Unilateral throbbing headache with nausea, photophobia and a visual aura = migraine with aura.',
   tx:['Triptan (e.g. sumatriptan) ± an NSAID, in a dark quiet room','Opioids daily','Antibiotics','Start estrogen birth control'],txA:0,txW:'Triptans (with an NSAID) abort a migraine. Estrogen-containing contraception is avoided with aura.'},
  {e:'👩',n:'Tara, 45',c:'Burning behind the breastbone after meals and when lying down, sour taste in her mouth, for 3 months. No trouble swallowing, weight loss, or black stools.',
   dx:['GERD (acid reflux)','Heart attack','Peptic ulcer with bleeding','Gallstones'],dxA:0,dxW:'Post-meal heartburn, regurgitation, worse lying down, no alarm features = GERD.',
   tx:['Lifestyle changes + 4–8 week trial of a proton pump inhibitor','Urgent surgery','Daily NSAIDs','Antibiotics for 14 days'],txA:0,txW:'Lifestyle changes plus an empiric PPI trial is standard when there are no alarm symptoms.'},
  {e:'👩',n:'Rachel, 37',c:'Four weeks of low mood, loss of interest, poor sleep, low energy and trouble concentrating. PHQ-9 score 16. No thoughts of self-harm. TSH normal.',
   dx:['Major depressive disorder (moderate)','Bipolar disorder','Hypothyroidism','Normal sadness'],dxA:0,dxW:'≥ 2 weeks of depressed mood/anhedonia with functional impairment and PHQ-9 of 15–19 = moderate major depression.',
   tx:['SSRI (e.g. sertraline) + psychotherapy, follow up in 2–4 weeks','Benzodiazepine alone','Lithium','No follow-up needed'],txA:0,txW:'An SSRI plus therapy is first line; follow up early to check response, side effects and safety.'}];
  const el=$('quizBody');let i=0,mistakes=0;
  function render(step){
    const p=C[i];if(step==='dx'&&Gm.q3)Gm.q3.show(i);
    el.innerHTML=`<div class="qprog">Patient ${i+1} of ${C.length}</div><div class="qcard"><h3>${p.e} ${p.n}</h3><p>${p.c}</p></div>
      <h3 style="margin:14px 0 8px">${step==='dx'?'What\'s the diagnosis?':'What\'s the treatment plan?'}</h3><div id="opts"></div><div id="qfb" class="note"></div>`;
    const opts=step==='dx'?p.dx:p.tx,ans=step==='dx'?p.dxA:p.txA;
    opts.forEach((o,k)=>{const b=document.createElement('button');b.className='btn ghost qopt';b.textContent=o;
      b.onclick=()=>{if(k===ans){b.classList.add('ok');beep(660,.2,'triangle');Gm.q3&&Gm.q3.good();$('qfb').textContent='✅ '+(step==='dx'?p.dxW:p.txW);
          [...document.querySelectorAll('.qopt')].forEach(x=>x.disabled=true);
          setTimeout(()=>{if(step==='dx')render('tx');else if(++i<C.length)render('dx');else done()},step==='dx'?1900:2300)}
        else{mistakes++;b.classList.add('bad');b.disabled=true;beep(150,.2,'sawtooth');Gm.q3&&Gm.q3.bad();$('qfb').textContent='Not quite — think again, Doctor 🩺'}};
      $('opts').appendChild(b)});
    if(window.Net&&Net.quiz)Net.quiz(opts,step==='dx'?'Diagnosis':'Treatment',p.n);Gm.quizAns=k=>{const q=document.querySelectorAll('.qopt')[k];if(q&&!q.disabled)q.click()};
  }
  function done(){el.innerHTML='<div style="font-size:70px;margin-top:40px">🩺</div><h2>Great work, Dr. Gianeen!</h2><p>All 9 bridesmaids treated.</p>';confetti();Gm.q3&&Gm.q3.good();setTimeout(()=>{Gm.q3&&Gm.q3.hide();Gm.win()},2200)}
  render('dx');
}};

// ---------- Reveal: tap the prize, discover TWO gifts ----------
const REVEALS={
 Tim:{o:'🏺',t:'You made it into Petra!',s:'The Treasury is open. Something is hidden inside…'},
 Gianeen:{o:'👜',t:'Shift complete, Dr. Gianeen!',s:'Your doctor\'s bag feels heavier than usual…'},
 Patrick:{o:'🏆',t:'First place!',s:'Tap the trophy and look inside the cup…'},
 Dad:{o:'⛳',t:'What a round!',s:'Something is sitting in the 18th hole…'},
 Mom:{o:'🎁',t:'What a view!',s:'Look closer — something is shimmering in the water…'}};
function reveal(){
  const r=REVEALS[me]||REVEALS.Tim;show('s-reveal');
  $('rvT').textContent=r.t;$('rvS').textContent=r.s;$('rvO').textContent=r.o;$('rvO').className='rvobj';$('rvGifts').style.display='none';$('rvBtn').style.display='none';$('rvHint').style.display='';
  $('rvO').onclick=()=>{$('rvO').classList.add('pop');$('rvHint').style.display='none';confetti();beep(523,.2,'triangle');setTimeout(()=>beep(784,.4,'triangle'),200);
    setTimeout(()=>{$('rvT').textContent='There are TWO gifts inside! 🎉';$('rvS').textContent='✈️ A free flight  •  📸 A family photo album';$('rvGifts').style.display='flex';$('rvBtn').style.display='block'},700)};
  $('rvBtn').onclick=()=>{window.Net&&Net.done&&Net.done();L.set('opened_'+me,true);$('tada').textContent='🎉 TA-DA! 🎉';renderCard();show('s-card');confetti()};
}
