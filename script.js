'use strict';
const $ = id => document.getElementById(id);
const icon = (name,cls='ico') => '<svg class="'+cls+'" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait = matchMedia('(max-aspect-ratio: 11/10)');
const clamp = (n,a,b) => Math.max(a,Math.min(n,b));
const rand = (a,b) => a+(b-a)*Math.random();
const memory = {};
function read(key,fallback=''){
  try {return localStorage.getItem('winter-'+key) ?? memory[key] ?? fallback}
  catch {return memory[key] ?? fallback}
}
function save(key,value){
  memory[key]=String(value);
  try {localStorage.setItem('winter-'+key,value);return true} catch {return false}
}
let toastTimer;
function notify(text){
  $('toast').textContent=text;
  $('toast').hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').hidden=true,3200);
}
function surface(canvas,w,h){
  const res=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.round(w*res);
  canvas.height=Math.round(h*res);
  const c=canvas.getContext('2d');
  c.setTransform(res,0,0,res,0,0);
  return c;
}

// Таймер всегда сверяется с системными часами, даже после сна компьютера.
const units=[
  ['days','день','дня','дней'],['hours','час','часа','часов'],
  ['minutes','минута','минуты','минут'],['seconds','секунда','секунды','секунд']
];
function ending(n){
  if(n%100>=11 && n%100<=14) return 3;
  return n%10===1?1:n%10>=2 && n%10<=4?2:3;
}
let lastYear=new Date().getFullYear();
function clock(now=new Date()){
  const year=now.getFullYear();
  if(year>lastYear && !document.body.classList.contains('night-off')) showMidnight(true);
  lastYear=year;
  const seconds=Math.max(0,Math.ceil((new Date(year+1,0,1)-now)/1000));
  $('year').textContent=year+1;
  const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
  units.forEach((unit,i)=>{
    const el=$(unit[0]), n=values[i], text=String(n).padStart(2,'0');
    if(el.textContent!==text || !el.dataset.ready){
      el.textContent=text;
      el.nextElementSibling.textContent=unit[ending(n)];
      el.classList.toggle('triple',n>99);
      el.dataset.ready=1;
    }
  });
}
clock();
setInterval(()=>clock(),250);

// Синтезатор музыкальной шкатулки. Звук появляется только после нажатия.
let audio,master,musicOn=false,beat=0,nextBeat=0;
function note(key,duration=.9,gain=.06,when=audio?.currentTime){
  if(!audio||!musicOn||document.hidden)return;
  const f=440*2**((key-69)/12);
  for(const [ratio,amp,length] of [[1,1,duration],[2.008,.18,duration*.55],[3,.055,.22]]){
    const osc=audio.createOscillator(), envelope=audio.createGain();
    osc.frequency.value=f*ratio;
    envelope.gain.setValueAtTime(.00001,when);
    envelope.gain.exponentialRampToValueAtTime(gain*amp,when+.025);
    envelope.gain.exponentialRampToValueAtTime(.00001,when+length);
    osc.connect(envelope).connect(master);
    osc.start(when);osc.stop(when+length+.05);
  }
}
function chime(notes=[76,79,83]){
  if(musicOn)notes.forEach((n,i)=>note(n,1.35,.052,audio.currentTime+i*.11));
}
const chords=[[48,55,64],[43,55,62],[45,52,60],[41,53,60],[50,57,65],[43,55,62],[40,52,60],[41,53,60]];
const melody=[76,0,79,0,84,83,81,79,74,0,71,0,72,76,81,0,84,0,79,77,76,0,72,0,74,0,77,81,86,0,83,81,79,0,74,0,76,79,84,0,83,79,81,77,76,72,0,0];
setInterval(()=>{
  if(!musicOn || document.hidden || document.body.classList.contains('night-off'))return;
  if(nextBeat<audio.currentTime)nextBeat=audio.currentTime+.03;
  while(nextBeat<audio.currentTime+.17){
    const k=beat%6;
    if(k%2===0)note(chords[Math.floor(beat/6)][k/2],2.65,k===0?.077:.047,nextBeat);
    if(melody[beat])note(melody[beat],1.9,.038,nextBeat);
    beat=(beat+1)%melody.length;nextBeat+=.355;
  }
},70);
$('music').onclick=async()=>{
  try{
    if(!audio){
      audio=new (window.AudioContext||window.webkitAudioContext)();
      master=audio.createGain();master.connect(audio.destination);
    }
    await audio.resume();
    musicOn=!musicOn;
    master.gain.setTargetAtTime(musicOn?.85:0,audio.currentTime,.025);
    $('music').setAttribute('aria-pressed',String(musicOn));
    $('music').title=musicOn?'Выключить музыку':'Включить музыку';
    $('music').setAttribute('aria-label',$('music').title);
    notify(musicOn?'Музыкальная шкатулка включена':'Музыка выключена');
  }catch{notify('Браузер заблокировал звук')}
};
if(!document.fullscreenEnabled)$('expand').hidden=true;
$('expand').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{notify('Полный экран недоступен')}
};
document.addEventListener('fullscreenchange',()=>{
  const full=!!document.fullscreenElement;
  $('expand').innerHTML=icon(full?'small':'full');
  $('expand').title=full?'Свернуть':'На весь экран';
  $('expand').setAttribute('aria-label',$('expand').title);
});

// Настройки фона
const menus=[$('snow'),$('garland')];
function hideMenus(except){
  menus.forEach(b=>{
    if(b!==except){b.setAttribute('aria-expanded','false');$(b.getAttribute('aria-controls')).hidden=true}
  });
}
menus.forEach(b=>b.onclick=()=>{
  const menu=$(b.getAttribute('aria-controls'));
  hideMenus(b);menu.hidden=!menu.hidden;b.setAttribute('aria-expanded',!menu.hidden);
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.anchor'))hideMenus()});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!$('midnight').hidden)stopShow();
    const active=menus.find(b=>b.getAttribute('aria-expanded')==='true');
    if(active){hideMenus();active.focus()}
  }
});
let density=Number(read('density',55)),frozen=reduced,mode=Number(read('mode',1));
function snowSettings(value,persist=true){
  density=clamp(Number(value),0,100);
  if(persist)save('density',density);
  $('density').value=density;
  $('percent').textContent=density+'%';
  document.querySelectorAll('[data-value]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.value)===density));
  $('freeze').innerHTML=icon(frozen?'play':'pause')+(frozen?'Продолжить':'Пауза');
}
$('density').oninput=e=>{frozen=false;snowSettings(e.target.value)};
$('freeze').onclick=()=>{frozen=!frozen;snowSettings(density||55)};
document.querySelectorAll('[data-value]').forEach(b=>b.onclick=()=>{frozen=false;snowSettings(b.dataset.value)});
snowSettings(density,false);
function changeLights(n){
  mode=n;
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mode)===n));
  $('garland').title=n?'Изменить режим гирлянды':'Включить гирлянду';
}
changeLights(mode);
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
  changeLights(Number(b.dataset.mode));save('mode',mode);chime([79,84]);hideMenus();
});
const skyStars=[[5,31,16],[11,22,10],[44,19,21],[49,37,12],[39,8,7],[20,12,10],[8,58,8],[54,23,19],[61,12,8],[35,66,8],[94,21,12],[4,72,22],[54,45,11],[48,58,16],[17,49,6]];
function starMap(){
  const coords=portrait.matches?[[7,21,12],[89,13,16],[87,29,9],[10,34,8],[16,57,18],[45,61,13],[89,50,20],[31,53,8]]:skyStars;
  document.querySelector('.stars').innerHTML=coords.map(([x,y,d],i)=>'<i style="left:'+x+'%;top:'+y+'%;width:'+d+'px;height:'+d+'px;animation-delay:-'+i*.47+'s"></i>').join('');
}

// Каждый ряд лампочек проходит по своей ветке, координаты заданы на иллюстрации.
const strands=[
 [1040,182,1096,233,1160,192,9],
 [993,258,1088,306,1207,242,14],
 [950,350,1126,400,1270,312,21],
 [889,446,1090,522,1328,396,28],
 [853,540,1126,619,1375,502,31],
 [940,619,1045,654,1155,580,13]
];
const phoneStrands=[
 [319,774,362,807,408,772,7],[287,833,377,860,438,804,11],
 [258,897,362,940,470,868,15],[234,973,374,1039,505,939,20]
];
let W,H,wx,fx,lx,lw,lh,bulbs=[],flakes=[],particles=[];
function resizeScene(){
  W=$('scene').clientWidth;H=$('scene').clientHeight;
  wx=surface($('weather'),W,H);fx=surface($('sparks'),W,H);
  lw=$('art').clientWidth;lh=$('art').clientHeight;
  lx=surface($('lights'),lw,lh);
  const small=portrait.matches, u=lw/(small?540:1450),v=lh/(small?1170:816);
  bulbs=[];
  (small?phoneStrands:strands).forEach(([x,y,cx,cy,ex,ey,n],r)=>{
    for(let i=0;i<=n;i++){
      const t=i/n,s=1-t;
      bulbs.push({x:(s*s*x+2*s*t*cx+t*t*ex)*u,y:(s*s*y+2*s*t*cy+t*t*ey+Math.sin(i*1.6)*3)*v,r,idx:i,size:(2.2+Math.cos(i*25.23+r)*.65)*Math.sqrt(u*v)});
    }
  });
  flakes=Array.from({length:Math.round(clamp(W*H/2600,170,620))},()=>{
    const depth=Math.random()**1.8;
    return {x:Math.random()*W,y:Math.random()*H,d:depth,r:.48+depth*1.75,phase:rand(0,7),speed:rand(.8,1.3)};
  });
  starMap();
}
const glowCache={};
function glow(color){
  if(glowCache[color])return glowCache[color];
  const art=document.createElement('canvas');art.width=art.height=96;
  const c=art.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);
  for(const [pos,alpha] of [[0,'ff'],[.11,'ec'],[.21,'a8'],[.45,'48'],[1,'00']])g.addColorStop(pos,color+alpha);
  c.fillStyle=g;c.fillRect(0,0,96,96);glowCache[color]=art;return art;
}
const colors=[[],['#ffb224','#ffc23a','#ffce54'],['#ff3355','#ffbd32','#3fffb6','#4bdfff','#d377ff'],['#53e1ff','#5bffdc','#bb85ff'],['#ffdc83','#fff0ba','#fffedf']];
function lightsFrame(time){
  lx.clearRect(0,0,lw,lh);
  if(!mode)return;
  const palette=colors[mode], t=reduced?1:time;
  lx.globalCompositeOperation='lighter';
  bulbs.forEach(({x,y,r,idx,size},i)=>{
    const col=palette[(i+Math.floor(t*(mode===2?2.2:mode===3?.9:0)))%palette.length];
    const phase=mode===4?Math.sin(t*5-i*.36):Math.sin(t*(mode===1?1.9:3.2)+i*1.73+r);
    const strength=mode===4?.12+Math.max(0,phase)**4:.74+.26*phase;
    const radius=size*(mode===1?8:9.5);
    lx.globalAlpha=strength;
    lx.drawImage(glow(col),x-radius,y-radius,2*radius,2*radius);
    lx.fillStyle='#ffefd5';lx.beginPath();lx.arc(x,y,size,0,Math.PI*2);lx.fill();
  });
  lx.globalAlpha=1;
}
function snowFrame(t,dt){
  wx.clearRect(0,0,W,H);
  wx.fillStyle='#fff';
  for(let i=0;i<flakes.length*density/100;i++){
    const f=flakes[i];
    if(!frozen){
      f.y+=dt*(18+66*f.d)*f.speed*(.6+density*.008);
      f.x+=dt*(Math.sin(t*.78+f.phase)*15+Math.max(0,density-52)*1.5+5)*f.speed;
      if(f.y>H+5){f.y=-4;f.x=rand(0,W)}
      if(f.x>W+6)f.x=-5;
      if(f.x< -6)f.x=W+5;
    }
    wx.globalAlpha=.22+f.d*.62;
    wx.beginPath();wx.arc(f.x,f.y,f.r,0,Math.PI*2);wx.fill();
  }
}
function burst(x,y,n=66){
  const color=['#ffd677','#83e7ff','#f998bc','#8bffe3','#c7acff'][Math.floor(Math.random()*5)];
  const count=reduced?12:n, speed=clamp(W*.17,92,245);
  for(let i=0;i<count;i++){
    const angle=Math.PI*2*i/count,v=rand(.34,1)*speed*(reduced?.34:1);
    particles.push({x,y,vx:Math.cos(angle)*v,vy:Math.sin(angle)*v,life:rand(.78,1.6),age:0,color:i%4?color:'#fff5ca'});
  }
  if(particles.length>900)particles.splice(0,particles.length-900);
}
function fireworks(){
  for(let i=0;i<(reduced?2:7);i++)setTimeout(()=>{
    burst(W*rand(.12,.87),H*rand(.12,.59),88);if(i%2===0)note(72+i,1.4,.032);
  },i*290);
}
$('fire').onclick=fireworks;
$('scene').addEventListener('click',e=>{
  if(e.target===$('scene')||e.target===$('midnight')){
    const box=$('scene').getBoundingClientRect();burst(e.clientX-box.left,e.clientY-box.top);note(77,1.2);
  }
});
function fireFrame(dt){
  fx.clearRect(0,0,W,H);
  fx.globalCompositeOperation='lighter';
  particles=particles.filter(p=>{
    p.age+=dt;if(p.age>p.life)return false;
    const x=p.x,y=p.y;
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    p.vx*=Math.exp(-1.45*dt);p.vy=p.vy*Math.exp(-1.45*dt)+92*dt;
    fx.globalAlpha=Math.min(1,(1-p.age/p.life)*1.55);
    fx.strokeStyle=p.color;fx.lineCap='round';fx.lineWidth=1.8;
    fx.beginPath();fx.moveTo(x-p.vx*.028,y-p.vy*.028);fx.lineTo(p.x,p.y);fx.stroke();
    fx.drawImage(glow(p.color),p.x-5,p.y-5,10,10);
    return true;
  });
}
resizeScene();
new ResizeObserver(resizeScene).observe($('scene'));
portrait.addEventListener('change',resizeScene);
let previous=0,lastLights=0;
function drawScene(ms){
  requestAnimationFrame(drawScene);
  if(document.body.classList.contains('night-off')||!$('studio').hidden||!$('flight').hidden||ms-previous<15)return;
  const dt=Math.min(.05,(ms-previous)/1000);previous=ms;
  snowFrame(ms/1000,dt);
  if(ms-lastLights>45){lightsFrame(ms/1000);lastLights=ms}
  fireFrame(dt);
}
requestAnimationFrame(drawScene);

// В полночь запускается тот же салют, что и при нажатии на звезду.
let showTimer;
function stopShow(){
  clearInterval(showTimer);$('midnight').hidden=true;$('scene').classList.remove('showing');
  $('tree-star').focus({preventScroll:true});
}
function showMidnight(real=false){
  if(!$('studio').hidden)$('leave-tree').click();
  if(!$('flight').hidden)$('exit-game').click();
  if($('popup').open)$('popup').close();
  hideMenus();clearInterval(showTimer);
  $('midnight').hidden=false;$('midnight').classList.remove('end');
  $('scene').classList.add('showing');$('stop-show').focus({preventScroll:true});
  let n=real?0:5;
  function step(){
    if(n>0){
      $('show-caption').textContent='Репетиция полуночи';
      $('show-number').textContent=n;note(72,.72);
    }else if(n===0){
      $('midnight').classList.add('end');
      $('show-caption').textContent=new Date().getFullYear()+(real?0:1);
      $('show-number').textContent='С Новым годом!';
      chime([60,64,67,72,76,79,84]);fireworks();
    }else if(n===-3)fireworks();
    else if(n===-7)stopShow();
    n--;
  }
  step();showTimer=setInterval(step,1000);
}
$('tree-star').onclick=()=>showMidnight();

// Окна и личное желание
let onLeave=()=>{};
function panel(page,content,cleanup=()=>{}){
  onLeave();onLeave=cleanup;hideMenus();
  $('popup').dataset.page=page;$('panel').innerHTML=content;
  if(!$('popup').open)$('popup').showModal();
  $('popup').scrollTop=0;
  $('popup').querySelector('.close').focus({preventScroll:true});
}
$('popup').querySelector('.close').onclick=()=>$('popup').close();
$('popup').addEventListener('close',()=>{onLeave();onLeave=()=>{}});
$('popup').onclick=e=>{
  if(e.target===$('popup'))$('popup').close();
};
const title=text=>'<h2 id="dialog-title">'+text+'</h2>';
function wishState(){
  $('wish-star').hidden=!read('wish');
  $('wish').querySelector('span').textContent=read('wish')?'Моё желание':'Загадать желание';
}
function wishPanel(){
  const saved=read('wish');
  panel('wish',icon('wish','ico symbol')+title(saved?'Моё желание':'Загадай желание')+
    '<p>Запиши, о чём мечтаешь. В небе загорится твоя звезда.</p>'+
    '<form id="form"><textarea required id="letter" maxlength="160" placeholder="В новом году я хочу…" aria-label="Твоё желание"></textarea>'+
    '<p class="fine">Желание останется только в этом браузере.</p>'+
    '<button class="gold" type="submit">'+(saved?'Сохранить желание':'Отправить в небо')+'</button></form>'+
    (saved?'<button class="link" id="remove">Убрать звезду</button>':''));
  $('letter').value=saved;
  $('form').onsubmit=e=>{
    e.preventDefault();const value=$('letter').value.trim();
    if(!value){$('letter').value='';$('letter').reportValidity();return}
    const ok=save('wish',value);wishState();$('popup').close();
    const pos=$('wish-star').getBoundingClientRect();
    burst(pos.x+24,pos.y+24,48);chime();
    notify(ok?'Твоя звезда зажглась! Нажми на неё, чтобы прочитать желание.':'Звезда останется до закрытия страницы');
  };
  if(saved)$('remove').onclick=()=>{save('wish','');wishState();$('popup').close();notify('Желание удалено')};
}
wishState();$('wish').onclick=wishPanel;$('wish-star').onclick=wishPanel;
