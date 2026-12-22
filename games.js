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
  const ZERO={x:0,y:0,btn:false,press:false};
  const showCtl=on=>{const c=document.querySelector('.ctrl');if(c)c.style.visibility=on?'':'hidden'};
  const startRun=(reinit)=>{$('gintro').style.display='none';Gm.hold=false;showCtl(true);if(reinit||!running){cur.init()}if(cur.three&&cur.resize)cur.resize();if(!running){running=true;last=performance.now();requestAnimationFrame(loop)}else last=performance.now()};
  Gm.introLast=()=>introI>=pages.length-1;
  let pages=[''],introI=0;
  const showPage=()=>{$('gtext').textContent=pages[introI];const last2=introI>=pages.length-1;$('gstart').textContent=last2?"Let's go!":'Tap to continue';$('gdots').innerHTML=pages.length>1?pages.map((_,i)=>'<i class="'+(i===introI?'on':'')+'"></i>').join(''):'';const pr=Gm.prog.get(),rb=$('gresume');rb.style.display=(pr&&last2)?'block':'none';if(pr)rb.textContent=pr.ph==='gift'?'Open my gift':'Continue where I left off'};
  Gm.setIntro=txt=>{pages=(txt||'').split(/(?<=[.!?])\s+/).filter(Boolean);if(!pages.length)pages=[''];introI=0;showPage()};
  $('gstart').onclick=e=>{if(e&&e.stopPropagation)e.stopPropagation();if(introI<pages.length-1){introI++;showPage();beep(660,.06,'triangle',.06);return}Gm.resume=null;Gm.prog.clear();startRun(Gm.dirty);};
  $('gintro').onclick=e=>{if(e.target.id==='gresume')return;$('gstart').onclick(e)};
  $('gresume').onclick=e=>{e.stopPropagation();const pr=Gm.prog.get();Gm.resume=pr;startRun(true);if(pr&&pr.ph==='gift')Gm.win()};
  $('gskip').onclick=()=>{if(confirm('Skip the game and go straight to your gift?')){if(!running&&cur&&cur.prize){$('gintro').style.display='none';cur.init();if(cur.three&&cur.resize)cur.resize();running=true;last=performance.now();requestAnimationFrame(loop)}Gm.hold=false;$('gintro').style.display='none';showCtl(true);Gm.win()}};
  Gm.showCtl=showCtl;Gm.ZERO=ZERO;
  $('celBtn').onclick=()=>Gm.finish();
};
function kb(){if(!$('s-game').classList.contains('on'))return;if(keys.arrowleft||keys.arrowright||keys.arrowup||keys.arrowdown||keys.a||keys.d||keys.w||keys.s){IN.x=((keys.arrowright||keys.d)?1:0)-((keys.arrowleft||keys.a)?1:0);IN.y=((keys.arrowdown||keys.s)?1:0)-((keys.arrowup||keys.w)?1:0)}else if(!$('joy').matches(':active')){IN.x=IN.y=0}}
function loop(t){if(!running)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  try{if(Gm.cel){Gm.cel.step(dt);Gm.cel.render()}else if(Gm.hold){cur.update(.0001,Gm.ZERO);if(cur.three&&cur.render)cur.render()}else{cur.update(dt,IN);if(Gm.achTick)Gm.achTick(dt);if(cur.three&&cur.render)cur.render()}}catch(e){console.error(e)}
  IN.press=false;
  const r=cv.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);cx.save();cx.translate(ox,oy);cx.scale(S,S);cx.beginPath();cx.rect(0,0,LW,LH);cx.clip();
  try{if(!Gm.cel&&!Gm.hold)cur.draw(cx)}catch(e){console.error(e)}cx.restore();requestAnimationFrame(loop)}
const GAMES={};Gm.G=GAMES;
Gm.start=function(who){
  const g=GAMES[who];if(!g)return;Gm.celReset();Gm.resume=null;
  if(g.dom){show('s-quiz');if(window.Net)Net.onGame(null);g.start();return}
  cur=g();$('g3').style.display=cur.three?'block':'none';$('gintro').style.display='flex';$('gtitle').textContent=cur.title;Gm.setIntro(cur.text);$('act').textContent=cur.btn;
  $('act').style.display=cur.btn?'flex':'none';IN.x=IN.y=0;IN.btn=false;running=false;Gm.hold=false;show('s-game');resize();
  if(cur.three){Gm.hold=true;Gm.showCtl(false);try{cur.init();if(cur.resize)cur.resize()}catch(e){console.error(e)}running=true;last=performance.now();requestAnimationFrame(loop)}
  cx.clearRect(0,0,cv.width,cv.height);if(window.Net)Net.onGame(cur.btn);
};
Gm.prog={get(){try{const v=L.get('prog_'+me);return v&&v.ph?v:null}catch(e){return null}},set(o){try{L.set('prog_'+me,o)}catch(e){}},clear(){try{L.set('prog_'+me,null)}catch(e){}}};
Gm.celReset=function(){if(Gm.achReset)Gm.achReset();if(Gm.cel&&Gm.cel.dispose)Gm.cel.dispose();Gm.cel=null;$('celTxt').style.display=$('celBtn').style.display='none';const c=document.querySelector('.ctrl');if(c)c.style.display='';if(Gm.q3&&Gm.q3.hide)Gm.q3.hide()};
Gm.win=function(){
  if(Gm.cel)return;Gm.hold=false;
  if(me==='Gianeen'&&Gm.q3&&Gm.q3.ceremony){try{if(Gm.q3.ceremony()){Gm.prog.set({ph:'gift'});return}}catch(e){console.error(e)}}
  else if(running&&cur&&cur.prize&&Gm.mkCel){try{IN.x=IN.y=0;IN.btn=false;const c=document.querySelector('.ctrl');if(c)c.style.display='none';Gm.cel=Gm.mkCel(cur.prize());Gm.prog.set({ph:'gift'});return}catch(e){console.error(e);Gm.cel=null}}
  running=false;reveal()};
Gm.finish=function(){Gm.prog.clear();window.Net&&Net.done&&Net.done();L.set('opened_'+me,true);$('tada').textContent='TA-DA!';running=false;Gm.celReset();renderCard();show('s-card');confetti()};
Gm.stop=()=>{running=false};

// ---------- PATRICK: conduct the band ----------
GAMES.Patrick=function(){
  const BI=.6,N=40,LEAD=2.6,HIT=70,SPD=140,dirs=[['↓',0,1],['←',-1,0],['→',1,0],['↑',0,-1]];
  let t,notes,P,G,M,armed,fb,fbt,bounce,done,doneT,tick,streak=0;const ev=(self,k)=>{(self.ev=self.ev||[]).push(k)};
  return{
  title:'Conduct the Band',btn:null,text:'Wave your joystick in the direction of each arrow right when it reaches the ring — down, left, right, up, just like a real conductor. Keep the tempo and win first place!',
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
        if(n&&n.d===d){const e=Math.abs(n.time-t);n.hit=e<.16?2:1;if(n.hit===2){P++;streak++;fb='PERFECT!';ev(this,'perfect');this.streak=streak}else{G++;streak=0;fb='Good!';ev(this,'good')}fbt=.5;bounce=1;beep([392,440,494,523][d]*(1+(notes.indexOf(n)%8)/16),.2,'triangle',.1)}
        else if(n){fb='Wrong way!';fbt=.5;streak=0;ev(this,'wrong')}
      }
      notes.forEach(n=>{if(!n.hit&&t>n.time+.34&&!n.miss){n.miss=1;M++;streak=0;this.misses=M;ev(this,'miss');fb='Off beat…';fbt=.4}});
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
    txt(c,'Hits '+(P+G)+'    Perfect '+P,LW/2,30,18);
    if(fbt>0&&!done)txt(c,fb,LW/2,255,24,fb==='PERFECT!'?'#ffd45c':'#fff');
    if(done){c.fillStyle='#000b';c.fillRect(0,0,LW,LH);txt(c,'FIRST PLACE!',LW/2,330,30,'#ffd45c');txt(c,'Score: '+(this.score)+'/100',LW/2,372,22)}
  }};
  function IN_x(){return Gm.IN.x}function IN_y(){return Gm.IN.y}
};

// If the browser can't do 3D, these placeholders let people continue.
(function(){const stub=()=>({title:'3D not available',text:'This game needs 3D graphics, which this browser does not support. Tap Skip game (top left) to continue to your gifts.',btn:null,init(){},update(){},draw(c){}});GAMES.Tim=GAMES.Dad=GAMES.Mom=stub})();

})();

// ---------- GIANEEN: Family-medicine clinic quiz (5 patients) ----------
Gm.G.Gianeen={dom:true,start(){
  const C=[
  {n:'Victoria, 29',f:'Says her coffee is not responsible.',c:'It burns when she pees. It has been two days.',dx:['A urinary tract infection (UTI)','A broken arm','A sunburn'],dxW:'Burning with urination is a classic UTI.',tx:['Antibiotics','A cast','Sunscreen'],txW:'A short course of antibiotics clears a simple UTI.'},
  {n:'Jordane, 34',f:'Has opinions about everything.',c:'Sore throat and a fever. The strep test is positive.',dx:['Strep throat','A sprained ankle','Hiccups'],dxW:'Sore throat, fever and a positive strep test means strep throat.',tx:['Antibiotics','A cast','More coffee'],txW:'Penicillin or amoxicillin treats strep.'},
  {n:'Andreina, 41',f:'Brought her own snacks to the waiting room.',c:'Always tired and cold, and gaining weight. Her thyroid test is low.',dx:['Underactive thyroid','A broken wrist','Food poisoning'],dxW:'Tired, cold and weight gain with a low thyroid test is hypothyroidism.',tx:['A daily thyroid pill','An ice pack','Cough syrup'],txW:'Levothyroxine replaces the missing thyroid hormone.'},
  {n:'Alexis, 26',f:'Danced all night. Regrets nothing.',c:'Coughs and wheezes when she runs or breathes cold air.',dx:['Asthma','A sunburn','A broken nose'],dxW:'Wheezing with exercise and cold air is asthma.',tx:['An inhaler','A cast','Eye drops'],txW:'A rescue inhaler opens the airways.'},
  {n:'Sara, 52',f:'Still has glitter in her hair.',c:'Headaches and a blood pressure of 160 over 100.',dx:['High blood pressure','Low blood sugar','A sprained wrist'],dxW:'Repeated readings over 140 over 90 mean high blood pressure.',tx:['Exercise, less salt and BP medicine','A cast','Extra salt'],txW:'Lifestyle changes plus medicine bring it down.'},
  {n:'Phoebe, 58',f:'Did the electric slide twice.',c:'Very thirsty and peeing a lot. Her blood sugar is high.',dx:['Type 2 diabetes','Hiccups','A broken rib'],dxW:'Thirst, frequent urination and high blood sugar mean diabetes.',tx:['Healthy diet, exercise and metformin','Eat more candy','Stitches'],txW:'Metformin with diet and exercise is the usual start.'},
  {n:'Francine, 31',f:'Her shoes are in a different zip code.',c:'Throbbing headache. She sees zig-zag lights and hates bright light.',dx:['A migraine','A stubbed toe','An ear infection'],dxW:'Throbbing pain with zig-zag lights is a migraine with aura.',tx:['A dark quiet room and migraine medicine','Antibiotics for her toe','Run a marathon'],txW:'Rest in the dark plus a migraine medicine helps.'},
  {n:'Tara, 45',f:'Ate three servings of the appetizer.',c:'A burning chest after big meals and a sour taste in her mouth.',dx:['Acid reflux','A broken collarbone','A sunburn'],dxW:'Burning after meals with a sour taste is acid reflux.',tx:['Smaller meals and an antacid','A cast','An ice bath'],txW:'Smaller meals and acid reducers help reflux.'},
  {n:'Rachel, 37',f:'Cried at the movie. And the commercial. And the dog video.',c:'Sad for a month, no energy, and cannot sleep.',dx:['Depression','A sunburn','Allergies'],dxW:'A month of low mood, low energy and poor sleep is depression.',tx:['Talk therapy and medicine','A cast','Just ignore it'],txW:'Therapy and medicine work well, and she should not wait.'}];
  const XTRA=['Also, I cannot stop thinking about tacos.','Also, I think I am allergic to Mondays.','Also, I may have sampled too many free samples.','Also, my phone is at 1 percent and I am taking it personally.','Also, my feet hurt from my shoes.','Also, I lost the second shoe.','Also, my playlist is not helping.','Also, I ate all of the snacks.','Also, I need a hug and a nap.'];
  const RX=['Take two dances and call me next week.','One long nap, no sharing.','Rest, fluids, and zero group texts.','Charge phone, stay off social media.','Flats for the weekend.','Wear matching shoes. Doctor is judging.','Dance it off. Repeat nightly.','Replace snacks. Share the new ones.','Prescribed: brunch with friends.'];
  const el=$('quizBody');let i=0,mistakes=0;
  function render(step){
    const p=C[i];if(step==='dx'){if(i>0)Gm.prog.set({ph:'play',i,m:mistakes});if(Gm.q3)Gm.q3.show(i,p.c+'  '+XTRA[i])}
    el.innerHTML=`<div class="qprog">Patient ${i+1} of ${C.length}</div><div class="qcard"><h3>${p.n}</h3><small style="opacity:.7;font-style:italic">${p.f||''}</small><p>${p.c}</p></div>
      <h3 style="margin:14px 0 8px">${step==='dx'?'What\'s the diagnosis?':'What\'s the treatment plan?'}</h3><div id="opts"></div><div id="qfb" class="note"></div>`;
    let wr=0;const b0=[(step==='dx'?p.dx:p.tx)[0]],pool=C.filter((_,k)=>k!==i).map(c=>(step==='dx'?c.dx:c.tx)[0]).filter(x=>!b0.includes(x)).sort(()=>Math.random()-.5),base=b0.concat(pool.slice(0,4)),ord=base.map((o,k)=>[o,k]).sort(()=>Math.random()-.5),opts=ord.map(x=>x[0]),ans=ord.findIndex(x=>x[1]===0);
    opts.forEach((o,k)=>{const b=document.createElement('button');b.className='btn ghost qopt';b.textContent=o;
      b.onclick=()=>{if(k===ans){b.classList.add('ok');beep(660,.2,'triangle');Gm.q3&&Gm.q3.good();$('qfb').innerHTML=(step==='dx'?p.dxW:p.txW)+(step==='tx'?'<br><i>Rx: '+RX[i]+'</i>':'');
          [...document.querySelectorAll('.qopt')].forEach(x=>x.disabled=true);
          setTimeout(()=>{if(step==='dx')render('tx');else if(++i<C.length)render('dx');else done()},step==='dx'?1900:2300)}
        else{mistakes++;b.classList.add('bad');b.disabled=true;beep(150,.2,'sawtooth');Gm.q3&&Gm.q3.bad();wr++;if(wr>=2){[...document.querySelectorAll('.qopt')].forEach(x=>x.disabled=true);$('qfb').textContent='Two misses. Take a breath, Doctor, and re-read the case.';setTimeout(()=>render(step),1800)}else $('qfb').textContent='Not quite. Think again, Doctor. ('+(2-wr)+' try left)'}};
      $('opts').appendChild(b)});
    if(window.Net&&Net.quiz)Net.quiz(opts,step==='dx'?'Diagnosis':'Treatment',p.n);Gm.quizAns=k=>{const q=document.querySelectorAll('.qopt')[k];if(q&&!q.disabled)q.click()};
  }
  function done(){el.innerHTML='<div style="margin-top:40px"></div><h2>Great work, Dr. Gianeen!</h2><p>All 9 patients treated.</p>';confetti();Gm.q3&&Gm.q3.good();setTimeout(()=>{Gm.win()},2200)}
  {const pr=Gm.prog.get();if(pr&&pr.ph==='gift'){setTimeout(()=>Gm.win(),400);return}
   if(pr&&pr.ph==='play'&&pr.i>0&&confirm('Welcome back! Continue with patient '+(pr.i+1)+' of '+C.length+'?\n\nOK = continue, Cancel = start over')){i=pr.i;mistakes=pr.m||0}else Gm.prog.clear()}
  render('dx');
}};

// ---------- Reveal: tap the prize, discover TWO gifts ----------
const REVEALS={
 Tim:{c:'#e0a46a',t:'You made it into Petra!',s:'The Treasury is open. Something is hidden inside.'},
 Gianeen:{c:'#5bbfb0',t:'Shift complete, Dr. Gianeen!',s:'Your bag feels heavier than usual.'},
 Patrick:{c:'#f2c230',t:'First place!',s:'Tap the trophy and look inside the cup.'},
 Dad:{c:'#4caf50',t:'What a round!',s:'Something is sitting in the last hole.'},
 Mom:{c:'#4fc3f7',t:'What a view!',s:'Look closer. Something is shimmering in the water.'}};
function reveal(){
  const r=REVEALS[me]||REVEALS.Tim;show('s-reveal');
  $('rvT').textContent=r.t;$('rvS').textContent=r.s;$('rvO').innerHTML='<div class="gb"><i class="bv"></i><i class="bh"></i><i class="bow"></i></div>';$('rvO').firstChild.style.setProperty('--c',r.c);$('rvO').className='rvobj';$('rvGifts').style.display='none';$('rvBtn').style.display='none';$('rvHint').style.display='';
  $('rvO').onclick=()=>{$('rvO').classList.add('pop');$('rvHint').style.display='none';confetti();beep(523,.2,'triangle');setTimeout(()=>beep(784,.4,'triangle'),200);
    setTimeout(()=>{$('rvT').textContent='There are TWO gifts inside!';$('rvS').textContent='A free flight and a family photo album';$('rvGifts').style.display='flex';$('rvBtn').style.display='block'},700)};
  $('rvBtn').onclick=()=>Gm.finish();
}

// ---------- Background music: soft music-box loop (public-domain carol), starts on first tap, mute button remembered ----------
const Mus=(()=>{
  const F={D3:146.83,G2:98,C3:130.81,D4:293.66,E4:329.63,'F#4':369.99,G4:392,A4:440,B4:493.88,C5:523.25};
  const B=.62,ML=[['D4',1],['G4',1],['G4',.5],['A4',.5],['G4',.5],['F#4',.5],['E4',1],['E4',1],['E4',1],['A4',1],['A4',.5],['B4',.5],['A4',.5],['G4',.5],['F#4',1],['D4',1],['D4',1],['B4',1],['B4',.5],['C5',.5],['B4',.5],['A4',.5],['G4',1],['E4',1],['D4',.5],['D4',.5],['E4',1],['A4',1],['F#4',1],['G4',3]];
  const BASS=['G2','C3','D3','D3','G2','G2','D3','G2'],LEN=ML.reduce((s,n)=>s+n[1],0)*B;
  let on=false,muted=false,mg=null,timer=null,next=0,btn=null;
  try{muted=localStorage.getItem('mute')==='1'}catch(e){}
  function bell(f,t,d,v){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();o.type='sine';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2.76;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);const g2=AC.createGain();g2.gain.value=.18;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(mg);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
  function sched(){if(!on||!AC)return;while(next<AC.currentTime+2){let t=next;ML.forEach(n=>{bell(F[n[0]],t,n[1]*B*2.2,.5);t+=n[1]*B});BASS.forEach((b,k)=>bell(F[b],next+k*3*B,3*B*1.6,.55));next+=LEN+B}}
  function sync(){if(!btn)return;btn.textContent=muted?'🔇':'🔊';btn.setAttribute('aria-label',muted?'Turn music on':'Turn music off')}
  function go(){if(on||muted||document.body.classList.contains('tv'))return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();if(!mg){mg=AC.createGain();mg.gain.value=.05;mg.connect(AC.destination)}on=true;next=AC.currentTime+.2;sched();timer=setInterval(sched,500)}catch(e){}}
  function stop(){on=false;clearInterval(timer);if(mg){mg.gain.cancelScheduledValues(0);mg.disconnect();mg=null}}
  function toggle(){muted=!muted;try{localStorage.setItem('mute',muted?'1':'0')}catch(e){}if(muted)stop();else go();sync()}
  function init(){btn=document.createElement('button');btn.style.cssText='position:fixed;top:max(10px,env(safe-area-inset-top));right:10px;z-index:99;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.35);color:#fff;font-size:18px;cursor:pointer';btn.onclick=e=>{e.stopPropagation();toggle()};document.body.appendChild(btn);sync();document.addEventListener('pointerdown',go,{once:true});document.addEventListener('visibilitychange',()=>{if(!AC||muted)return;if(document.hidden){AC.suspend()}else AC.resume()})}
  if(document.body)init();else addEventListener('DOMContentLoaded',init);
  return{go,stop,toggle};
})();
