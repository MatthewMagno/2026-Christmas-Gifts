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
  const startRun=()=>{$('gintro').style.display='none';cur.init();if(cur.three&&cur.resize)cur.resize();running=true;last=performance.now();requestAnimationFrame(loop)};
  $('gstart').onclick=()=>{Gm.resume=null;Gm.prog.clear();startRun()};
  $('gresume').onclick=()=>{const pr=Gm.prog.get();Gm.resume=pr;startRun();if(pr&&pr.ph==='gift')Gm.win()};
  $('gskip').onclick=()=>{if(confirm('Skip the game and go straight to your gift?')){if(!running&&cur&&cur.prize&&$('gintro').style.display!=='none'){$('gintro').style.display='none';cur.init();if(cur.three&&cur.resize)cur.resize();running=true;last=performance.now();requestAnimationFrame(loop)}Gm.win()}};
  $('celBtn').onclick=()=>Gm.finish();
};
function kb(){if(!$('s-game').classList.contains('on'))return;if(keys.arrowleft||keys.arrowright||keys.arrowup||keys.arrowdown||keys.a||keys.d||keys.w||keys.s){IN.x=((keys.arrowright||keys.d)?1:0)-((keys.arrowleft||keys.a)?1:0);IN.y=((keys.arrowdown||keys.s)?1:0)-((keys.arrowup||keys.w)?1:0)}else if(!$('joy').matches(':active')){IN.x=IN.y=0}}
function loop(t){if(!running)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  try{if(Gm.cel){Gm.cel.step(dt);Gm.cel.render()}else{cur.update(dt,IN);if(Gm.achTick)Gm.achTick(dt);if(cur.three&&cur.render)cur.render()}}catch(e){console.error(e)}
  IN.press=false;
  const r=cv.getBoundingClientRect();cx.clearRect(0,0,r.width,r.height);cx.save();cx.translate(ox,oy);cx.scale(S,S);cx.beginPath();cx.rect(0,0,LW,LH);cx.clip();
  try{if(!Gm.cel)cur.draw(cx)}catch(e){console.error(e)}cx.restore();requestAnimationFrame(loop)}
const GAMES={};Gm.G=GAMES;
Gm.start=function(who){
  const g=GAMES[who];if(!g)return;Gm.celReset();Gm.resume=null;
  if(g.dom){show('s-quiz');if(window.Net)Net.onGame(null);g.start();return}
  cur=g();$('g3').style.display=cur.three?'block':'none';$('gintro').style.display='flex';$('gtitle').textContent=cur.title;$('gtext').textContent=cur.text;$('act').textContent=cur.btn;
  $('act').style.display=cur.btn?'flex':'none';IN.x=IN.y=0;IN.btn=false;running=false;show('s-game');resize();
  {const pr=Gm.prog.get(),rb=$('gresume');rb.style.display=pr?'block':'none';if(pr)rb.textContent=pr.ph==='gift'?'Open my gift':'Continue where I left off'}
  cx.clearRect(0,0,cv.width,cv.height);if(window.Net)Net.onGame(cur.btn);
};
Gm.prog={get(){try{const v=L.get('prog_'+me);return v&&v.ph?v:null}catch(e){return null}},set(o){try{L.set('prog_'+me,o)}catch(e){}},clear(){try{L.set('prog_'+me,null)}catch(e){}}};
Gm.celReset=function(){if(Gm.achReset)Gm.achReset();if(Gm.cel&&Gm.cel.dispose)Gm.cel.dispose();Gm.cel=null;$('celTxt').style.display=$('celBtn').style.display='none';const c=document.querySelector('.ctrl');if(c)c.style.display='';if(Gm.q3&&Gm.q3.hide)Gm.q3.hide()};
Gm.win=function(){
  if(Gm.cel)return;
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

// ---------- JANINE: Family-medicine clinic quiz (5 patients) ----------
Gm.G.Gianeen={dom:true,start(){
  const C=[
  {n:'Victoria, 29 · Maid of Honor',c:'Two days of burning with urination and urinary frequency. No fever, no flank pain, no vaginal discharge. Urinalysis: positive leukocyte esterase and nitrites.',
   dx:['Uncomplicated cystitis (UTI)','Pyelonephritis','Kidney stone','Vaginal yeast infection'],dxA:0,dxW:'Dysuria + frequency with a positive UA and no systemic signs = uncomplicated cystitis.',
   tx:['Nitrofurantoin for 5 days','Admit for IV ceftriaxone','Fluconazole','Oxybutynin only'],txA:0,txW:'Nitrofurantoin x5 days is a first-line option for uncomplicated cystitis (if kidney function is OK).'},
  {n:'Jordane, 34 · Matron of Honor',c:'Sore throat for 2 days, fever 101.8°F, no cough. Exam: tonsillar exudates and tender anterior cervical lymph nodes. Rapid strep test positive.',
   dx:['Strep pharyngitis','Common cold','Allergic rhinitis','Epiglottitis'],dxA:0,dxW:'Fever, exudates, tender anterior nodes, no cough (Centor 4) + positive rapid test = Group A strep.',
   tx:['Penicillin V or amoxicillin','Oseltamivir','Loratadine + fluticasone nasal spray','Prednisone alone'],txA:0,txW:'Penicillin or amoxicillin for 10 days prevents rheumatic fever and shortens symptoms.'},
  {n:'Andreina, 41',c:'Months of fatigue, weight gain, constipation, dry skin and feeling cold all the time. Exam: slow reflexes. TSH 12 mIU/L (high), free T4 low.',
   dx:['Hypothyroidism','Hyperthyroidism','Iron-deficiency anemia','Type 2 diabetes'],dxA:0,dxW:'Classic symptoms with a high TSH and low free T4 = primary hypothyroidism.',
   tx:['Levothyroxine','Methimazole','Metformin','Oral iron only'],txA:0,txW:'Daily levothyroxine replaces the missing thyroid hormone; recheck TSH in 6–8 weeks.'},
  {n:'Alexis, 26',c:'Nighttime cough and wheezing, chest tightness when she runs or breathes cold air. History of eczema and hay fever. Exam: expiratory wheeze; peak flow varies day to day.',
   dx:['Asthma','COPD','Pneumonia','Panic disorder'],dxA:0,dxW:'Episodic wheeze, triggers, atopy and variable airflow = asthma.',
   tx:['Inhaled corticosteroid controller + albuterol as needed','Antibiotics for 7 days','Daily oral prednisone long-term','Cough suppressant only'],txA:0,txW:'Inhaled steroid controller plus a rescue inhaler (albuterol) is the backbone of asthma care.'},
  {n:'Sara, 52',c:'Morning headaches. BP 162/102 today and 158/100 at a visit last week. No chest pain, vision change, or confusion. BMI 31, no diabetes. Labs normal.',
   dx:['Stage 2 hypertension','Hypertensive emergency','Hypothyroidism','Migraine only'],dxA:0,dxW:'Repeated readings ≥ 140/90 = hypertension; no end-organ damage so it is not an emergency.',
   tx:['DASH diet, exercise + start medication (ACE-i/ARB, thiazide or CCB)','Admit and start IV nitroprusside','Recheck in 5 years','Caffeine and a beta-blocker alone'],txA:0,txW:'Stage 2 HTN usually needs lifestyle change plus medication, often two first-line drugs.'},
  {n:'Phoebe, 58',c:'BMI 33. Months of fatigue, constant thirst and frequent urination, blurry vision. Fasting glucose 168 mg/dL, HbA1c 8.4%. No ketones.',
   dx:['Type 2 diabetes','Hyperthyroidism','Diabetes insipidus','Urinary tract infection'],dxA:0,dxW:'Classic symptoms + HbA1c ≥ 6.5% and elevated fasting glucose = type 2 diabetes.',
   tx:['Lifestyle changes + metformin','Levothyroxine','Desmopressin','Nitrofurantoin'],txA:0,txW:'Metformin plus diet/exercise is first-line for most newly diagnosed T2DM (check kidney function).'},
  {n:'Francine, 31',c:'Throbbing one-sided headache for 6 hours with nausea, light and sound sensitivity, preceded by zig-zag flashing lights in her vision. Normal neuro exam. Similar episodes before.',
   dx:['Migraine with aura','Tension-type headache','Cluster headache','Subarachnoid hemorrhage'],dxA:0,dxW:'Unilateral throbbing headache with nausea, photophobia and a visual aura = migraine with aura.',
   tx:['Triptan (e.g. sumatriptan) ± an NSAID, in a dark quiet room','Opioids daily','Antibiotics','Start estrogen birth control'],txA:0,txW:'Triptans (with an NSAID) abort a migraine. Estrogen-containing contraception is avoided with aura.'},
  {n:'Tara, 45',c:'Burning behind the breastbone after meals and when lying down, sour taste in her mouth, for 3 months. No trouble swallowing, weight loss, or black stools.',
   dx:['GERD (acid reflux)','Heart attack','Peptic ulcer with bleeding','Gallstones'],dxA:0,dxW:'Post-meal heartburn, regurgitation, worse lying down, no alarm features = GERD.',
   tx:['Lifestyle changes + 4–8 week trial of a proton pump inhibitor','Urgent surgery','Daily NSAIDs','Antibiotics for 14 days'],txA:0,txW:'Lifestyle changes plus an empiric PPI trial is standard when there are no alarm symptoms.'},
  {n:'Rachel, 37',c:'Four weeks of low mood, loss of interest, poor sleep, low energy and trouble concentrating. PHQ-9 score 16. No thoughts of self-harm. TSH normal.',
   dx:['Major depressive disorder (moderate)','Bipolar disorder','Hypothyroidism','Normal sadness'],dxA:0,dxW:'≥ 2 weeks of depressed mood/anhedonia with functional impairment and PHQ-9 of 15–19 = moderate major depression.',
   tx:['SSRI (e.g. sertraline) + psychotherapy, follow up in 2–4 weeks','Benzodiazepine alone','Lithium','No follow-up needed'],txA:0,txW:'An SSRI plus therapy is first line; follow up early to check response, side effects and safety.'}];
  const XTRA=['Also, I cannot stop thinking about the bouquet toss.','Also, I think I am allergic to Mondays.','Also, I may have sampled too much wedding cake.','Also, my phone is at 1 percent and I am taking it personally.','Also, my feet hurt from the heels.','Also, I lost the second shoe.','Also, the DJ playlist is not helping.','Also, I ate all of the bachelorette snacks.','Also, I need a hug and a nap.'];
  const RX=['Take two dances and call me after the reception.','One slice of cake, no sharing.','Rest, fluids, and zero group texts.','Charge phone, stay off social media.','Flats for the after party.','Wear matching shoes. Doctor is judging.','Dance it off. Repeat nightly.','Replace snacks. Share the new ones.','Prescribed: brunch with the girls.'];
  const el=$('quizBody');let i=0,mistakes=0;
  function render(step){
    const p=C[i];if(step==='dx'){if(i>0)Gm.prog.set({ph:'play',i,m:mistakes});if(Gm.q3)Gm.q3.show(i,p.c+'  '+XTRA[i])}
    el.innerHTML=`<div class="qprog">Patient ${i+1} of ${C.length}</div><div class="qcard"><h3>${p.n}</h3><p>${p.c}</p></div>
      <h3 style="margin:14px 0 8px">${step==='dx'?'What\'s the diagnosis?':'What\'s the treatment plan?'}</h3><div id="opts"></div><div id="qfb" class="note"></div>`;
    const opts=step==='dx'?p.dx:p.tx,ans=step==='dx'?p.dxA:p.txA;
    opts.forEach((o,k)=>{const b=document.createElement('button');b.className='btn ghost qopt';b.textContent=o;
      b.onclick=()=>{if(k===ans){b.classList.add('ok');beep(660,.2,'triangle');Gm.q3&&Gm.q3.good();$('qfb').innerHTML=(step==='dx'?p.dxW:p.txW)+(step==='tx'?'<br><i>Rx: '+RX[i]+'</i>':'');
          [...document.querySelectorAll('.qopt')].forEach(x=>x.disabled=true);
          setTimeout(()=>{if(step==='dx')render('tx');else if(++i<C.length)render('dx');else done()},step==='dx'?1900:2300)}
        else{mistakes++;b.classList.add('bad');b.disabled=true;beep(150,.2,'sawtooth');Gm.q3&&Gm.q3.bad();$('qfb').textContent='Not quite. Think again, Doctor.'}};
      $('opts').appendChild(b)});
    if(window.Net&&Net.quiz)Net.quiz(opts,step==='dx'?'Diagnosis':'Treatment',p.n);Gm.quizAns=k=>{const q=document.querySelectorAll('.qopt')[k];if(q&&!q.disabled)q.click()};
  }
  function done(){el.innerHTML='<div style="margin-top:40px"></div><h2>Great work, Dr. Gianeen!</h2><p>All 9 bridesmaids treated.</p>';confetti();Gm.q3&&Gm.q3.good();setTimeout(()=>{Gm.win()},2200)}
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
