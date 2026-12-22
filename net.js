// ===== "Play on TV": the TV runs the game, the phone is the controller (WebRTC via PeerJS) =====
var Net=window.Net={tv:/[?&]tv\b/.test(location.search),peer:null,conn:null,code:'',label:null};
(function(){
const PFX='magnoxmas-',AL='ABCDEFGHJKMNPQRSTUVWXYZ';
const send=m=>{try{if(Net.conn&&Net.conn.open)Net.conn.send(m)}catch(e){}};
if(Net.tv)document.body.classList.add('tv');
// ---------- TV side ----------
Net.tvStart=function(){
  show('s-tv');$('tvState').textContent='Starting…';
  if(typeof Peer==='undefined'){$('tvCode').textContent='----';$('tvState').textContent='Couldn\'t load the connection library. Check the internet.';return}
  function open(){
    Net.code=Array.from({length:4},()=>AL[Math.random()*AL.length|0]).join('');
    const p=new Peer(PFX+Net.code,window.PEER_OPTS||{});Net.peer=p;
    p.on('open',()=>{$('tvCode').textContent=Net.code;$('tvState').textContent='Waiting for a phone…'});
    p.on('error',e=>{if(e.type==='unavailable-id'){try{p.destroy()}catch(x){}open()}else $('tvState').textContent='Connection problem ('+e.type+'). Reload the page to try again.'});
    p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
    p.on('connection',c=>{
      if(Net.conn&&Net.conn.open){try{Net.conn.close()}catch(e){}}
      Net.conn=c;
      c.on('open',()=>{$('tvState').textContent='Phone connected! Pick your name on your phone.'});
      c.on('data',onTV);
      c.on('close',()=>{Gm.stop();Gm.IN.x=Gm.IN.y=0;Gm.IN.btn=false;show('s-tv');$('tvState').textContent='Phone disconnected. Waiting for a phone…'});
    });
  }
  open();
};
function onTV(d){
  if(!d||!d.t)return;
  if(d.t==='who'){me=d.name;L.set('me',me);Gm.stop();$('gintro').style.display='flex';Gm.start(me)}
  else if(d.t==='in'){const I=Gm.IN;I.x=d.x;I.y=d.y;if(d.b&&!I.btn){I.press=true;uiPress()}I.btn=!!d.b}
  else if(d.t==='ans'){Gm.quizAns&&Gm.quizAns(d.k)}
}
function uiPress(){
  if($('s-game').classList.contains('on')&&$('gintro').style.display!=='none'){if(Gm.introLast&&Gm.introLast()&&$('gresume').style.display!=='none')$('gresume').click();else $('gstart').click();return}
  if($('celBtn').style.display==='block'){$('celBtn').click();return}
  if($('s-reveal').classList.contains('on')){if($('rvBtn').style.display!=='none')$('rvBtn').click();else $('rvO').click()}
}
// called by the games
Net.onGame=function(label){Net.label=label;send({t:'game',btn:label,quiz:false})};
Net.quiz=function(opts,step,name){send({t:'game',quiz:true,opts:opts,step:step,name:name})};
Net.done=function(){send({t:'done'})};
// ---------- Phone side ----------
let joyState={x:0,y:0,b:false},timer=0,last='';
Net.phoneConnect=function(code,cb){
  code=(code||'').toUpperCase().trim();if(code.length!==4)return cb('Enter the 4-letter code on the TV.');
  if(typeof Peer==='undefined')return cb('Couldn\'t load the connection library.');
  try{if(Net.peer)Net.peer.destroy()}catch(e){}
  const p=new Peer(undefined,window.PEER_OPTS||{});Net.peer=p;let done=false;
  const fail=m=>{if(!done){done=true;cb(m)}};
  setTimeout(()=>fail('Couldn\'t reach the TV. Same Wi-Fi? Is the code right?'),12000);
  p.on('error',e=>fail(e.type==='peer-unavailable'?'No TV with that code. Check the letters.':'Connection problem ('+e.type+').'));
  p.on('open',()=>{const c=p.connect(PFX+code,{reliable:true});Net.conn=c;
    c.on('open',()=>{done=true;cb(null);send({t:'who',name:me});startSending()});
    c.on('data',onPhone);
    c.on('close',()=>{clearInterval(timer);if($('s-pad').classList.contains('on')){$('padMsg').textContent='Disconnected from the TV.';$('padCtl').style.display='none';$('padReconnect').style.display='block'}})})
};
Net.reselect=()=>send({t:'who',name:me});
function startSending(){clearInterval(timer);timer=setInterval(()=>{const s=joyState.x.toFixed(2)+joyState.y.toFixed(2)+joyState.b;if(s!==last){last=s;send({t:'in',x:+joyState.x.toFixed(2),y:+joyState.y.toFixed(2),b:joyState.b})}},33)}
function onPhone(d){
  if(!d)return;
  if(d.t==='game'){show('s-pad');$('padMsg').textContent='Playing on the TV. Look up!';
    if(d.quiz){$('padCtl').style.display='none';const q=$('padQuiz');q.style.display='block';q.innerHTML='<h3>'+d.name+' — '+d.step+'</h3>';
      d.opts.forEach((o,k)=>{const b=document.createElement('button');b.className='btn ghost qopt';b.textContent=o;b.onclick=()=>{send({t:'ans',k:k})};q.appendChild(b)})}
    else{$('padQuiz').style.display='none';$('padCtl').style.display='flex';$('padAct').style.display=d.btn?'flex':'none';$('padAct').textContent=d.btn||'TAP';}}
  else if(d.t==='done'){clearInterval(timer);L.set('opened_'+me,true);$('tada').textContent='TA-DA!';renderCard();show('s-card');confetti()}
}
Net.padInit=function(){
  const joy=$('padJoy'),knob=$('padKnob');let id=null;
  const mv=e=>{const r=joy.getBoundingClientRect(),R=r.width/2;let dx=(e.clientX-r.left-R)/R,dy=(e.clientY-r.top-R)/R;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}joyState.x=dx;joyState.y=dy;knob.style.transform=`translate(${dx*R*.55}px,${dy*R*.55}px)`};
  joy.addEventListener('pointerdown',e=>{id=e.pointerId;joy.setPointerCapture(id);mv(e)});
  joy.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
  const up=e=>{if(e.pointerId===id){id=null;joyState.x=joyState.y=0;knob.style.transform=''}};joy.addEventListener('pointerup',up);joy.addEventListener('pointercancel',up);
  const a=$('padAct');a.addEventListener('pointerdown',e=>{a.setPointerCapture(e.pointerId);joyState.b=true;a.classList.add('dn');navigator.vibrate&&navigator.vibrate(15)});
  const au=()=>{joyState.b=false;a.classList.remove('dn')};a.addEventListener('pointerup',au);a.addEventListener('pointercancel',au);
  $('modePhone').onclick=()=>Gm.start(me);
  $('modeTV').onclick=()=>{if(Net.conn&&Net.conn.open){send({t:'who',name:me});startSending()}else show('s-code')};
  $('codeGo').onclick=()=>{$('codeErr').textContent='Connecting…';Net.phoneConnect($('codeIn').value,err=>{if(err)$('codeErr').textContent=err;else{$('codeErr').textContent='';show('s-pad');$('padMsg').textContent='Connected! Starting on the TV…';$('padCtl').style.display='flex';$('padQuiz').style.display='none'}})};
  $('codeBack').onclick=()=>show('s-mode');
  $('padReconnect').onclick=()=>show('s-code');
  if($('tvLink'))$('tvLink').onclick=()=>{location.search='?tv'};
};
})();
