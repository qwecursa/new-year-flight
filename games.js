'use strict';
// Небольшие векторные иллюстрации для игр
const wrap=(body,view='0 0 100 100')=>'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" stroke="none">'+body+'</svg>';
const foxArt=wrap(`
  <path fill="#f88523" d="M47 54Q19 31 4 24Q1 75 44 72Z"/>
  <path fill="#fff2cf" d="M4 24Q3 45 12 55L16 43 23 48 20 34Z"/>
  <ellipse cx="46" cy="61" rx="24" ry="15" fill="#ec6c17"/>
  <path fill="#592d31" d="M35 64Q20 65 21 73q2 6 19-1m11-6 15 7q11 6 13-1T55 58"/>
  <path d="M54 46Q25 37 19 46l5-9-9-5Q36 28 54 46" fill="#e4373d"/>
  <path fill="#ff9636" d="M46 45Q39 28 44 9q13 4 21 15l6 1Q80 13 91 12q-1 14-4 26l9 9Q85 63 65 61L39 49Z"/>
  <path fill="#823533" d="M48 18l4 14 8-6ZM78 28l9-10-4 16Z"/>
  <path fill="#fff5d8" d="M41 47Q55 39 73 49L90 39 98 46Q77 76 41 47"/>
  <circle cx="66" cy="38" r="3.6" fill="#301727"/><circle cx="67" cy="37" r="1.2" fill="white"/>
  <circle cx="85" cy="36" r="2.6" fill="#301727"/><circle cx="93" cy="44" r="4" fill="#301727"/>
  <path d="M43 53q6 8 26 9" stroke="#dc2a36" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M16 67Q54 79 90 62L78 80H27Z" fill="#d52d40"/>
  <path fill="none" stroke="#ffcf67" stroke-linejoin="round" stroke-linecap="round" stroke-width="4" d="M18 68Q60 76 91 60M35 80v8m36-8v8M17 89h54q22 0 22-13-2-6-7-2"/>
`);
const boxArt=wrap(`<rect x="14" y="37" width="72" height="51" rx="6" fill="#c92744"/>
  <path d="M46 33Q12 30 24 15T50 34Q70-1 79 17T55 32Z" fill="none" stroke="#ffca4c" stroke-width="7"/>
  <rect x="8" y="31" width="84" height="18" rx="4" fill="#fc5360"/><path fill="#ffc346" d="M44 31h13v57H44z"/>`);
const treeArt=wrap(`<path fill="#793c27" d="M45 77h10v20H45z"/><path fill="#11604e" d="M50 10 23 47h10L13 66h15L5 85q42 11 90 0L72 66h15L67 47h10Z"/>
  <path d="M21 57q29 18 58 0M14 79q39 17 74-1M32 37q17 8 36 0" fill="none" stroke="#e6fcff" stroke-width="5"/>
  <path fill="#ffd76a" d="m50 0 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z"/>
  <g fill="#fa4448"><circle cx="39" cy="48" r="4"/><circle cx="68" cy="73" r="4"/><circle cx="31" cy="74" r="4"/></g>
  <g fill="#ffca55"><circle cx="57" cy="54" r="4"/><circle cx="47" cy="78" r="4"/></g>`);
const hatArt=wrap('<path d="M24 64 32 17Q48 6 69 17L76 64Z" fill="#183057"/><path d="M26 48h48v16H26Z" fill="#d83342"/><rect x="10" y="61" width="80" height="13" rx="6" fill="#243e66"/>');
const scarfArt=wrap('<path fill="#df2838" d="M32 47 20 86l18 3 12-36 11 31 17-6-18-33z"/><rect x="8" y="25" width="84" height="27" rx="13" fill="#fc5359"/><path d="M20 73l20 5m17-8 20-7" stroke="#ffdf91" stroke-width="5"/>');
const carrotArt=wrap('<path fill="#379e67" d="M29 36 4 27l5-11 20 14L21 5l13 1-1 23L45 8l9 6-16 21Z"/><path fill="#ff812d" d="M19 48Q24 24 51 24L89 91Z"/><path d="M29 53l10-7m7 19 7-5" stroke="#df5b21" stroke-width="5"/>');
const ballArt=wrap('<circle cx="50" cy="51" r="36" fill="#bddeff"/><circle cx="45" cy="46" r="31" fill="#fffdfa"/>');
const manParts=[
  '<ellipse cx="50" cy="123" rx="42" ry="31" fill="#b9ddf9"/><ellipse cx="46" cy="119" rx="36" ry="28" fill="#e4f5ff"/>',
  '<path d="M25 81 4 64m72 19 20-19" fill="none" stroke="#be7a4c" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="87" r="31" fill="#d2ebff"/><circle cx="47" cy="83" r="27" fill="#f3faff"/>',
  '<circle cx="50" cy="49" r="25" fill="#ecfcff"/>',
  '<g fill="#25324f"><circle cx="40" cy="48" r="2.5"/><circle cx="60" cy="48" r="2.5"/><circle cx="50" cy="92" r="3.5"/><circle cx="50" cy="104" r="3.5"/></g><path fill="#fa7b26" d="m47 51 25 6-25 2Z"/><path d="M41 60q8 9 17 1" stroke="#142344" stroke-width="2" fill="none"/>',
  '<path d="M64 74 75 102" stroke="#c92339" stroke-width="12"/><path d="M25 69Q48 79 76 69" stroke="#fe4c57" stroke-width="12" stroke-linecap="round" fill="none"/>',
  '<path d="M29 30 35 6h30l6 24Z" fill="#18263e"/><path d="M30 22h40v9H30Z" fill="#d92c45"/><rect x="20" y="29" width="60" height="8" rx="4" fill="#1e345c"/>'
];
function snowman(n){
  return wrap(manParts.map((x,i)=>'<g opacity="'+(i<n?1:.17)+'">'+x+'</g>').join(''),'0 0 100 160');
}
const backLink='<button class="link" id="return">К другим играм</button>';
function games(){
  const tile=(id,pic,name,sub)=>'<button class="tile" id="'+id+'"><span class="tile-art">'+pic+'</span><span><b>'+name+'</b><small>'+sub+'</small></span></button>';
  panel('games',title('Зимние игры')+
    tile('night',foxArt,'Ночной полёт','Пролети через 10 рамок и забери подарок')+
    tile('pairs',boxArt,'Найди пары','Открой шесть пар за минимум ходов')+
    tile('build',snowman(6),'Собери снеговика','Поймай шесть деталей за 20 секунд')+
    (read('won')?'<button class="link" id="prize">Мой подарок</button>':''));
  $('night').onclick=startFlight;$('pairs').onclick=pairs;$('build').onclick=build;
  if($('prize'))$('prize').onclick=reward;
}
$('games').onclick=games;
$('gift-hotspot').onclick=()=>read('won')?reward():startFlight();
$('gift-hotspot').classList.toggle('unlocked',!!read('won'));

// Поиск пар
function pairs(){
  const symbols=[boxArt,treeArt,foxArt,hatArt,scarfArt,carrotArt];
  const names=['Подарок','Ёлка','Лисёнок','Шляпа','Шарф','Морковка'];
  const deck=[0,1,2,3,4,5,0,1,2,3,4,5];
  for(let i=11;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  let first=null,busy=false,moves=0,found=0,wait;
  panel('pairs',title('Найди пары')+'<div class="game-stat"><span id="matches">Пары 0 / 6</span><span id="moves">Ходы 0</span></div><div class="cards" id="cards"></div><p class="result" id="result" role="status"></p><button id="restart" class="glass small">Перемешать</button>'+backLink,()=>clearTimeout(wait));
  $('return').onclick=games;$('restart').onclick=pairs;
  deck.forEach((value,i)=>{
    const card=document.createElement('button');
    function conceal(){
      card.className='';card.innerHTML=icon('snow');card.setAttribute('aria-label','Карточка '+(i+1));
    }
    conceal();
    card.onclick=()=>{
      if(busy||card.classList.contains('face'))return;
      card.className='face';card.innerHTML=symbols[value];card.setAttribute('aria-label',names[value]);note(76,.45,.032);
      if(!first){first={value,card,conceal};return}
      $('moves').textContent='Ходы '+(++moves);
      if(first.value===value){
        for(const c of [first.card,card]){c.classList.add('found');c.disabled=true}
        first=null;chime([76,83]);$('matches').textContent='Пары '+(++found)+' / 6';
        if(found===6){
          const best=Math.min(moves,Number(read('pairs',999)));
          save('pairs',best);$('result').textContent='Все пары найдены! Лучший результат — '+best+'.';
          $('restart').textContent='Сыграть ещё';chime();
        }
      }else{
        busy=true;
        wait=setTimeout(()=>{first.conceal();first=null;conceal();busy=false},760);
      }
    };
    $('cards').append(card);
  });
}

// Сбор снеговика на время
function build(){
  let count=0,target=-1,started=0,timer,deadline=0;
  panel('build',title('Собери снеговика')+'<p>Нажимай на появляющиеся детали. У тебя 20 секунд.</p><div class="game-stat"><span id="parts">0 / 6</span><span id="seconds-left">20,0 с</span></div><div class="build"><div id="snowman">'+snowman(0)+'</div><div class="pieces" id="pieces"></div></div><p class="result" id="result" role="status"></p><button class="gold" id="start-build">Начать</button>'+backLink,()=>clearInterval(timer));
  $('return').onclick=games;
  const pics=[ballArt,ballArt,ballArt,carrotArt,scarfArt,hatArt];
  const names=['Большой ком','Средний ком','Маленький ком','Морковка','Шарф','Шляпа'];
  const fmt=t=>Math.max(0,t/1000).toFixed(1).replace('.',',')+' с';
  const cells=Array.from({length:9},(_,i)=>{
    const cell=document.createElement('button');cell.disabled=true;
    cell.setAttribute('aria-label','Пусто');
    cell.onclick=()=>{
      if(i!==target||!started)return;
      if(performance.now()-started>=20000){finish(false);return}
      count++;note(68+count*2);
      $('snowman').innerHTML=snowman(count);
      $('parts').textContent=count+' / 6';
      if(count===6)finish(true);else move();
    };
    $('pieces').append(cell);
    return cell;
  });
  function clear(){
    if(target>=0){
      const b=cells[target];b.disabled=true;b.className='';b.innerHTML='';b.setAttribute('aria-label','Пусто');
    }
  }
  function move(){
    clear();
    target=(target+1+Math.floor(Math.random()*8))%9;
    const b=cells[target];b.disabled=false;b.className='hit';b.innerHTML=pics[count];b.setAttribute('aria-label',names[count]);
    deadline=performance.now()+1280;
  }
  function finish(ok){
    clearInterval(timer);clear();target=-1;
    const elapsed=performance.now()-started;started=0;
    $('start-build').hidden=false;$('start-build').textContent='Сыграть ещё';
    if(ok){
      const best=Math.min(Number(read('snowman',20000)),elapsed);
      save('snowman',best);chime();$('result').textContent='Готово за '+fmt(elapsed)+'! Рекорд — '+fmt(best);
    }else{
      $('seconds-left').textContent='0,0 с';$('result').textContent='Время вышло. Попробуй ещё раз!';
    }
  }
  $('start-build').onclick=()=>{
    count=0;started=performance.now();$('parts').textContent='0 / 6';$('result').textContent='';
    $('snowman').innerHTML=snowman(0);$('start-build').hidden=true;move();
    timer=setInterval(()=>{
      const now=performance.now(),left=20000-(now-started);
      $('seconds-left').textContent=fmt(left);
      if(left<=0)finish(false);else if(now>deadline)move();
    },50);
  };
}

// Ночной полёт. Высота игрового мира постоянна, ширина зависит от экрана.
function sprite(body){
  const img=new Image();
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(body);
  return img;
}
const rider=sprite(foxArt), pine=sprite(treeArt), present=sprite(boxArt);
const field=$('sky');
const centers=[300,260,294,344,265,215,282,353,316,260];
let worldWidth,playerX,speed,scale,pen,frameId,stamp;
let state='closed',playerY,vy,travel,points,levelTime,landingTime,lastY,trail=[];
function fitFlight(){
  if(state==='closed')return;
  const w=field.clientWidth,h=field.clientHeight;
  pen=surface(field,w,h);pen.scale(h/600,h/600);
  worldWidth=600*w/h;
  playerX=worldWidth*.22;
  speed=clamp(worldWidth*.43,111,290);
  scale=clamp(worldWidth/650,.59,1.04);
}
window.addEventListener('resize',fitFlight);
function gateX(i){return playerX+(1.65+i*1.35-travel)*speed}
function gap(i){return 218-i*4}
function displayScore(){
  $('score').textContent=points+' / 10';
}
function cover(top,heading,info,btn){
  $('flight-kicker').textContent=top;$('flight-title').textContent=heading;
  $('flight-text').textContent=info;$('fly').textContent=btn;
  $('flight-cover').hidden=false;$('pause-game').hidden=true;$('fly').focus({preventScroll:true});
}
function startFlight(){
  if($('popup').open)$('popup').close();
  $('scene').inert=true;$('flight').hidden=false;$('flight-hint').hidden=true;
  state='ready';fitFlight();levelTime=0;points=0;travel=0;playerY=300;vy=0;trail=[];displayScore();
  cover('Зимние игры','Ночной полёт','Проведи лисёнка через 10 золотых рамок к подарку. Нажимай на экран или пробел, чтобы взлетать.','Начать полёт');
  stamp=performance.now();cancelAnimationFrame(frameId);frameId=requestAnimationFrame(flightFrame);
}
function exitFlight(){
  cancelAnimationFrame(frameId);state='closed';$('flight').hidden=true;$('scene').inert=false;
  $('games').focus({preventScroll:true});
}
$('exit-game').onclick=exitFlight;
$('back-games').onclick=()=>{exitFlight();games()};
function flap(){vy=-258;note(72+points%5,.33,.017)}
function resumeFlight(){
  if(state==='victory'){exitFlight();reward();return}
  if(state==='ready'||state==='miss'){
    playerY=centers[points]+14;travel=points?1.65+points*1.35-1:0;vy=0;trail=[];
  }
  state='playing';stamp=performance.now();
  $('flight-cover').hidden=true;$('pause-game').hidden=false;field.focus({preventScroll:true});
  if(vy>=0)flap();
}
$('fly').onclick=resumeFlight;
function pauseFlight(){
  if(state!=='playing')return;
  state='paused';cover('Пройдено рамок: '+points+' из 10','Пауза','Лисёнок подождёт тебя здесь.','Продолжить');
}
$('pause-game').onclick=pauseFlight;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseFlight()});
window.addEventListener('blur',pauseFlight);
field.onpointerdown=e=>{
  e.preventDefault();
  if(state==='playing')flap();
  else if(state==='landed')claim();
};
document.addEventListener('keydown',e=>{
  if(state==='closed'||e.repeat)return;
  if(e.code==='Escape'){
    if(state==='playing')pauseFlight();else exitFlight();
  }
  if(e.code==='KeyP'){if(state==='paused')resumeFlight();else pauseFlight()}
  if(e.code==='Space'||e.code==='ArrowUp'){
    if(e.target.closest('button')&&e.target!==$('fly'))return;
    e.preventDefault();
    if(state==='playing')flap();
    else if(state==='landed')claim();
    else if(state!=='landing')resumeFlight();
  }
});
function miss(){
  state='miss';note(49,.8,.06);
  cover('Пройдено рамок: '+points+' из 10','Ещё попытка?',points?'Начни с той рамки, на которой остановился.':'Делай короткие нажатия. Лисёнок взлетает при каждом нажатии и плавно снижается.',points?'Продолжить полёт':'Попробовать ещё');
}
function advance(dt){
  travel+=dt;vy+=905*dt;playerY+=vy*dt;
  const x=gateX(points)-playerX,dy=Math.abs(playerY-centers[points]);
  if(playerY<20*scale||playerY>600-20*scale||(Math.abs(x)<28*scale&&dy>gap(points)/2-12*scale)){
    miss();return;
  }
  if(x < -28*scale){
    points++;displayScore();chime([76,79+points%4]);
    if(points===10){
      state='landing';landingTime=0;lastY=playerY;$('pause-game').hidden=true;
    }
  }
}
function claim(){
  if(state!=='landed')return;
  state='victory';save('won','1');$('gift-hotspot').classList.add('unlocked');
  $('flight-hint').hidden=true;chime([72,76,79,84,88]);
  cover('Все 10 рамок пройдены','С Новым годом!','Лисёнок добрался до ёлки. В коробке тебя ждёт праздничная открытка.','Вытянуть подарок');
}
function circle(x,y,r,fill){
  pen.beginPath();pen.arc(x,y,r,0,Math.PI*2);pen.fillStyle=fill;pen.fill();
}
function shine(x,y,r,color='#ffb337'){
  pen.save();pen.globalCompositeOperation='lighter';
  pen.drawImage(glow(color),x-r,y-r,2*r,2*r);pen.restore();
}
function gate(i,x){
  const y=centers[i], half=gap(i)/2, w=29*scale;
  pen.save();
  pen.lineWidth=2;pen.strokeStyle='#ffdc8d9c';
  pen.beginPath();pen.moveTo(x,0);pen.lineTo(x,y-half);pen.moveTo(x,y+half);pen.lineTo(x,600);pen.stroke();
  for(let offset=0;offset<600;offset+=20){
    if(Math.abs(offset-y)<half)continue;
    circle(x,offset,2.4*scale,'#ffd174');shine(x,offset,8*scale);
  }
  const fade=pen.createLinearGradient(x-w,y,x+w,y);
  fade.addColorStop(0,'#ffb83126');fade.addColorStop(.55,'#fffaae0b');fade.addColorStop(1,'#ffba531f');
  pen.fillStyle=fade;pen.beginPath();pen.ellipse(x,y,w,half,0,0,Math.PI*2);pen.fill();
  pen.lineWidth=3.3*scale;pen.strokeStyle='#ffe2a1';pen.shadowBlur=12;pen.shadowColor='#ffad25';pen.stroke();pen.shadowBlur=0;
  for(let j=0;j<20;j++){
    const a=2*Math.PI*j/20;
    const px=x+w*Math.cos(a),py=y+half*Math.sin(a);
    const r=(2.25+Math.cos(j+levelTime*4)*.7)*scale;
    circle(px,py,r,'#fffad4');shine(px,py,r*3.5);
  }
  circle(x,y-half,16*scale,'#172a55');pen.lineWidth=1.6;pen.stroke();
  pen.fillStyle='#ffecb3';pen.font='bold '+15*scale+'px Winter, sans-serif';pen.textAlign='center';pen.textBaseline='middle';
  pen.fillText(i+1,x,y-half);
  pen.restore();
}
function drawFlight(dt){
  pen.clearRect(0,0,worldWidth,600);
  // Снег движется навстречу лисёнку.
  for(let i=0;i<80;i++){
    const x=(i*173.6-travel*(25+i%5*9))%worldWidth;
    const y=(i*69+levelTime*(6+i%4*3))%600;
    circle(x<0?x+worldWidth:x,y,.45+(i%5)*.24,'#ffffff8a');
  }
  const finish=points===10;
  if(!finish){
    for(let i=Math.max(0,points-2);i<10;i++){
      const x=gateX(i);
      if(x>worldWidth+45)break;
      if(x> -40)gate(i,x);
    }
  }
  let x=playerX,y=playerY;
  if(state==='ready')y+=Math.sin(levelTime*2)*8;
  if(finish){
    const t=Math.min(1,landingTime/2.1),k=1-(1-t)**3;
    const tx=worldWidth*(1.3-.62*k),ty=339;
    shine(tx,ty,240*scale);
    pen.drawImage(pine,tx-167*scale,ty-184*scale,334*scale,334*scale);
    pen.drawImage(present,tx-88*scale,ty+56*scale+Math.sin(levelTime*4)*4,108*scale,108*scale);
    x=playerX+(worldWidth*.43-playerX)*k;
    y=lastY+(ty+97*scale-lastY)*k-50*Math.sin(Math.PI*t);
    if(t===1&&state==='landing'){
      state='landed';$('flight-hint').hidden=false;$('flight-hint').textContent='Нажми на подарок или пробел';
    }
  }
  if(state==='playing'||state==='landing'){
    trail.push({x:x-22*scale,y:y+rand(2,17)*scale,life:1});
    trail=trail.filter(p=>{
      p.x-=dt*speed*.68;p.life-=dt*1.6;
      if(p.life<0)return false;
      pen.globalAlpha=p.life;circle(p.x,p.y,2.3*p.life*scale,'#ffdd88');pen.globalAlpha=1;
      return true;
    });
  }
  const size=72*scale;
  pen.save();pen.translate(x,y);
  if(!finish)pen.rotate(clamp(vy*.0008,-.25,.36));
  shine(-size*.09,size*.1,size*.95);
  if(rider.complete)pen.drawImage(rider,-size/2,-size/2,size,size);
  pen.restore();
}
function flightFrame(ms){
  if(state==='closed')return;
  const dt=clamp((ms-stamp)/1000,0,.05);stamp=ms;
  if(state!=='paused'&&state!=='miss'&&state!=='victory'){
    levelTime+=dt;
    if(state==='playing')advance(dt);
    if(state==='landing')landingTime+=dt;
    drawFlight(dt);
  }
  frameId=requestAnimationFrame(flightFrame);
}

// Награда — открытка. Её можно открыть повторно под ёлкой.
const wishes=[
 ['Пусть в новом году будет больше','вечеров, которые захочется повторить.'],
 ['Пусть всегда найдётся тот, кто скажет','«Поехали!» в ответ на твою идею.'],
 ['Желаю однажды открыть календарь','и увидеть там путешествие мечты.'],
 ['Пусть в этом году у тебя всё получится.','Даже то, о чём пока страшно мечтать.'],
 ['Пусть рядом будут люди, с которыми','и в январе тепло.']
];
let lastChoice=-1;
function reward(){
  const choice=(lastChoice+1+Math.floor(Math.random()*(wishes.length-(lastChoice<0?0:1))))%wishes.length,lines=wishes[choice];
  lastChoice=choice;
  let url;
  panel('prize',title('Твоя открытка')+'<canvas id="postcard" width="1600" height="900" aria-label="С Новым годом! '+lines.join(' ')+'"></canvas><a id="download" class="gold" download="Зимняя-сказка.png">Скачать открытку</a><button class="link" id="another">Другое пожелание</button>',()=>{if(url)URL.revokeObjectURL(url)});
  const card=$('postcard'),c=card.getContext('2d');
  function paint(){
    c.fillStyle='#081b50';c.fillRect(0,0,1600,900);
    if(bg.naturalWidth)c.drawImage(bg,0,0,1600,900);
    c.textAlign='center';c.fillStyle='#ffe29e';c.font='46px Clock,serif';c.fillText($('year').textContent,440,182);
    c.fillStyle='#fff9ef';c.font='86px Story,serif';c.fillText('С Новым годом!',440,321,730);
    c.font='32px Winter,sans-serif';lines.forEach((s,i)=>c.fillText(s,440,435+i*52,710));
    c.fillStyle='#ffdd8f';c.font='italic 38px Story,serif';c.fillText('Зимняя сказка',440,600);
    try{
      card.toBlob(blob=>{
        if(!blob||$('postcard')!==card)return;
        url=URL.createObjectURL(blob);
        $('download').href=url;
      },'image/png');
    }
    catch{$('download').href='assets/winter.webp';$('download').download='Зимняя-сказка.webp';$('download').textContent='Скачать иллюстрацию'}
  }
  const bg=new Image();
  bg.onload=()=>{if($('postcard')===card)paint()};
  bg.onerror=()=>{if($('postcard')===card)paint()};
  bg.src='assets/winter.webp';
  $('another').onclick=reward;fireworks();
}
