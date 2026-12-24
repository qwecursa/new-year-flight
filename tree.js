'use strict';
// Подвесная лампа управляет всей сценой.
const lamp=$('lamp'), studio=$('studio'), model=$('model');
function power(on){
  document.body.classList.toggle('night-off',!on);
  document.querySelector('meta[name=theme-color]').content=on?'#061745':'#000000';
  lamp.title=on?'Выключить свет':'Включить свет';
  lamp.setAttribute('aria-label',lamp.title);lamp.setAttribute('aria-pressed',String(on));
  if(!on){
    hideMenus();particles=[];$('toast').hidden=true;
    if(!studio.hidden)closeModel();
    if($('popup').open)$('popup').close();
    if(!$('flight').hidden)exitFlight();
    if(!$('midnight').hidden)stopShow();
    if(audio)audio.suspend().catch(()=>{});
  }else{
    clock();resizeScene();
    if(audio&&musicOn)audio.resume().catch(()=>{});
  }
  $('scene').inert=!on;
}
lamp.onclick=()=>power(document.body.classList.contains('night-off'));

// Настоящие трёхмерные координаты веток, шаров и огней.
// Проекция на Canvas не требует WebGL, загрузки модулей или сервера.
let seed=6789;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const tau=2*Math.PI;
const objects=[],paint=['#ed3840','#ffb437','#35c3bf','#9667d7','#eb608c','#8ed8ff'];
const point=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];
const mix=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t);
const offset=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z];
const item=(kind,pos,data={})=>objects.push({kind,pos,...data});
const ballColors=read('balls').split(',');
let ballCount=0;
function makeTree(){
  // Несколько ярусов хвои, у каждой ветки есть боковые побеги.
  for(let layer=0;layer<14;layer++){
    const y=-204+layer*26, radius=25+layer*10.6;
    const count=Math.floor(11+layer*1.65);
    for(let i=0;i<count;i++){
      const a=i*tau/count+layer*1.97+random()*.085;
      const r=radius*(.86+random()*.19);
      const h=y+random()*11, end=h+28+layer*1.65;
      const base=point(a,0,h-24),tip=point(a,r,end);
      const side=[Math.cos(a),0,-Math.sin(a)];
      const size=12+layer*.84;
      const part=(p,q,width,snow,shade)=>{
        const shift=(v,w,up)=>offset(v,side[0]*w,up,side[2]*w);
        const mid=mix(p,q,.53);
        const shape=[p,shift(mid,-width,-5),shift(q,-width*.4,3),q,shift(q,width*.35,4),shift(mid,width,0)];
        item('bough',mix(p,q,.72),{shape,shade,snow});
      };
      part(base,tip,size*1.6,false,0);
      for(let j=0;j<4;j++){
        const step=.33+.165*j;
        const root=mix(base,tip,step);
        const len=size*(1.55-j*.18);
        for(const sign of [-1,1]){
          const leaf=mix(base,tip,step+.16);
          const dest=offset(leaf,side[0]*len*sign,7+random()*8,side[2]*len*sign);
          part(root,dest,size*.6,random()>.83,1+Math.floor(random()*4));
        }
      }
      const topPoint=offset(tip,0,-random()*8,0);
      part(mix(base,tip,.45),topPoint,size*.87,(i+layer)%4!==2&&layer%3!==1,2+Math.floor(random()*3));
    }
  }
  for(let i=0;i<8;i++){
    const y=-162+i*47,r=33+i*18.3,count=4+i*2;
    for(let j=0;j<count;j++){
      const a=tau*j/count+i*1.9;
      const p=point(a,r+3,y+random()*12);
      const id=ballCount++,color=ballColors[id]?Number(ballColors[id]):(j+i*3)%5<2?0:(j+i)%2+1;
      item('bauble',p,{id,color,radius:7+random()*3.5+i*.48});
    }
  }
  let prev;
  for(let i=0;i<286;i++){
    const t=i/285,a=-.45+t*6.8*tau,y=-194+383*t+Math.sin(a*2)*6;
    const p=point(a,24+t*146,y);
    item('glow',p,{prev,index:i});prev=p;
  }
  // Двусторонняя гранёная звезда.
  const star=[0,-237,0];
  for(let i=0;i<10;i++){
    const vertex=k=>[Math.sin(k*Math.PI/5)*(k%2?16:37),-237-Math.cos(k*Math.PI/5)*(k%2?16:37),0];
    const a=vertex(i),b=vertex(i+1);
    for(const dir of [-1,1]){
      const c=offset(star,0,0,dir*12);
      item('star',mix(mix(a,b,.5),c,.33),{shape:[a,b,c],light:i%2===0});
    }
  }
  for(let i=0;i<7;i++){
    const a=i*tau/7+.26, r=130+(i%2)*18;
    const w=30+(i%3)*7,h=40+(i%3)*13;
    const p=point(a,r,241);
    const pt=(x,y,z)=>offset(p,x*Math.cos(a)+z*Math.sin(a),y,-x*Math.sin(a)+z*Math.cos(a));
    const box=['#b3293b','#086e70','#cc4041','#36518e'][i%4];
    for(let j=0;j<4;j++){
      const at=(u,v)=>[pt(u,v,w),pt(w,v,-u),pt(-u,v,-w),pt(-w,v,u)][j];
      item('box',at(0,-h/2),{shape:[at(-w,0),at(w,0),at(w,-h),at(-w,-h)],stripe:[at(-5,0),at(5,0),at(5,-h),at(-5,-h)],box});
    }
    item('lid',pt(0,-h,0),{shape:[pt(-w,-h,-w),pt(-w,-h,w),pt(w,-h,w),pt(w,-h,-w)],box});
    item('bow',pt(0,-h-3,0),{});
  }
}
let c,width,height,unit,originX,originY,angle=.2,tilt=.12,zoom=1,spin=!reduced,velocity=0;
let sn,cs,sp,cp,animation,oldTime=0,labelTimer,projectedBalls=[];
function project(p){
  const x=p[0]*cs+p[2]*sn,z=p[2]*cs-p[0]*sn;
  const depth=z*cp-p[1]*sp;
  const perspective=unit*zoom*1100/(1100-depth);
  return [originX+x*perspective,originY+(p[1]*cp+z*sp)*perspective,depth,perspective];
}
function sizeTree(){
  if(studio.hidden)return;
  width=model.clientWidth;height=model.clientHeight;
  const narrow=width/height<1.12;
  originX=width*(narrow?.5:.605);originY=height*(narrow?.545:.495);
  unit=Math.min(height*(narrow?.676:.756)/540,width*(narrow?.89:.59)/400);
  c=surface(model,width,height);
}
function face(shape,fill){
  c.beginPath();
  shape.forEach((v,i)=>{
    const p=project(v);
    if(i===0)c.moveTo(p[0],p[1]);else c.lineTo(p[0],p[1]);
  });
  c.closePath();c.fillStyle=fill;c.fill();
}
function dot3(x,y,r,fill){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=fill;c.fill();
}
function aura(x,y,r,color){
  c.drawImage(glow(color),x-r,y-r,r*2,r*2);
}
const needles=['#042633','#08413e','#07504a','#0d6457','#14816a'];
const snowColors=['#87a9d8','#a2c6e7','#c5dcf2','#e1efff','#f4faff'];
function drawObject(o,t){
  const [x,y,z,u]=o.screen;
  switch(o.kind){
    case 'bough':{
      const k=o.shade;
      face(o.shape,needles[k]);
      if(o.snow){
        const p=o.shape;
        face([p[0],p[1],mix(p[2],p[3],.3),p[3],mix(p[5],p[4],.5)],snowColors[k]);
      }
      break;
    }
    case 'bauble':{
      const r=o.radius*u;
      c.strokeStyle='#e2b85c';c.lineWidth=u;c.beginPath();c.moveTo(x,y-r);c.lineTo(x,y-r*1.95);c.stroke();
      c.fillStyle='#ffcd62';c.fillRect(x-r*.25,y-r*1.19,r*.5,r*.31);
      const g=c.createRadialGradient(x-.35*r,y-.43*r,r*.03,x,y,r);
      g.addColorStop(0,'#fffada');g.addColorStop(.2,paint[o.color]);g.addColorStop(.68,paint[o.color]);g.addColorStop(1,'#340d24');
      dot3(x,y,r,g);
      dot3(x-r*.36,y-r*.46,r*.14,'#ffffffdd');
      dot3(x+r*.51,y+r*.25,r*.12,'#ffecb880');
      if(z>0)projectedBalls.push({x,y,r,o});
      break;
    }
    case 'glow':{
      if(o.prev){
        const q=project(o.prev);
        c.strokeStyle='#203337ca';c.lineWidth=1.1*u;c.beginPath();c.moveTo(x,y);c.lineTo(q[0],q[1]);c.stroke();
      }
      if(!mode){dot3(x,y,1.9*u,'#817661');break}
      const i=o.index,palette=colors[mode],col=palette[(i+Math.floor(t*(mode===2?2:mode===3?1:0)))%palette.length];
      const power=mode===4?.15+Math.max(0,Math.sin(t*5-i*.36))**3:.76+Math.sin(t*2.7+i*2.11)*.24;
      c.globalAlpha=power*.82;c.globalCompositeOperation='lighter';aura(x,y,u*12,col);
      dot3(x,y,2.4*u,'#fff0c8');c.globalAlpha=1;c.globalCompositeOperation='source-over';break;
    }
    case 'star':face(o.shape,o.light?'#fff5b4':'#f9a624');break;
    case 'box':case 'lid':{
      face(o.shape,o.box);
      if(o.stripe)face(o.stripe,'#ffc662');
      if(o.kind==='lid'){c.strokeStyle='#ffcf7470';c.lineWidth=1;c.stroke()}
      break;
    }
    case 'bow':{
      c.strokeStyle='#ffd36d';c.lineWidth=3*u;
      for(const s of [-1,1]){
        c.beginPath();c.ellipse(x+s*9*u,y-4*u,10*u,5*u,-s*.45,0,tau);c.stroke();
      }
      break;
    }
  }
}
function drawModel(ms){
  if(studio.hidden)return;
  animation=requestAnimationFrame(drawModel);
  if(ms-oldTime<25)return;
  const dt=Math.min(.06,(ms-oldTime)/1000);oldTime=ms;
  const t=reduced?0:ms*.001;
  if(!touches.size){
    angle+=((spin?.26:0)+velocity)*dt;
    velocity*=Math.exp(-3.2*dt);
  }
  sn=Math.sin(angle);cs=Math.cos(angle);sp=Math.sin(tilt);cp=Math.cos(tilt);
  c.clearRect(0,0,width,height);
  const floor=project([0,249,0]);
  c.save();c.translate(floor[0],floor[1]);c.scale(210*unit*zoom,71*unit*zoom);
  const shadow=c.createRadialGradient(0,0,0,0,0,1);
  shadow.addColorStop(0,'#f3faff');shadow.addColorStop(.78,'#b7d9ffed');shadow.addColorStop(1,'#6188cb00');
  dot3(0,0,1,shadow);c.restore();
  const top=project([0,-237,0]);aura(top[0],top[1],99*top[3],'#ffc04a');
  projectedBalls=[];
  objects.forEach(o=>o.screen=project(o.pos));
  objects.sort((a,b)=>a.screen[2]-b.screen[2]);
  for(const o of objects)drawObject(o,t);
  aura(top[0],top[1],25*top[3],'#ffda57');
  if(!frozen)for(let i=0;i<density*1.8;i++){
    dot3((i*139.8+t*4)%width,(i*277+t*(14+i%17))%height,.7+(i%5)*.24,'#edfaffaf');
  }
}
function autoSpin(value){
  spin=value;$('spin').innerHTML=icon(spin?'pause':'play');$('spin').setAttribute('aria-pressed',spin);
  $('spin').title=spin?'Остановить вращение':'Запустить вращение';
}
function zoomTree(z){
  zoom=clamp(z,.68,1.7);$('zoom').textContent=Math.round(zoom*100)+'%';
  $('less').disabled=zoom<=.68;$('more').disabled=zoom>=1.7;
}
function openModel(){
  if(!studio.hidden)return;
  if(!objects.length)makeTree();
  hideMenus();$('scene').inert=true;studio.hidden=false;
  sizeTree();autoSpin(spin);zoomTree(zoom);
  model.focus({preventScroll:true});animation=requestAnimationFrame(drawModel);
}
function closeModel(){
  cancelAnimationFrame(animation);studio.hidden=true;$('scene').inert=false;
  touches.clear();velocity=0;$('model-open').focus({preventScroll:true});
}
$('model-open').onclick=openModel;$('leave-tree').onclick=closeModel;
$('more').onclick=()=>zoomTree(zoom+.12);$('less').onclick=()=>zoomTree(zoom-.12);
$('zoom').onclick=()=>{zoomTree(1);tilt=.12;angle=.2};
$('spin').onclick=()=>{velocity=0;autoSpin(!spin)};
$('tree-lights').onclick=()=>{
  changeLights((mode+1)%5);save('mode',mode);chime([76,83]);
  modelLabel(mode?document.querySelector('[data-mode="'+mode+'"]').textContent:'Гирлянда выключена');
};
function modelLabel(text){
  $('studio-label').textContent=text;$('studio-label').hidden=false;
  clearTimeout(labelTimer);labelTimer=setTimeout(()=>$('studio-label').hidden=true,1600);
}
const touches=new Map();
let moved=0,distance=0;
function pinch(){
  const [a,b]=[...touches.values()];return Math.hypot(a.x-b.x,a.y-b.y);
}
function grab(e){
  if(e.button!==0)return;
  const direct=e.currentTarget===$('drag-tree');
  if(direct)openModel();
  model.setPointerCapture(e.pointerId);
  touches.set(e.pointerId,{x:e.clientX,y:e.clientY,time:e.timeStamp});
  velocity=0;moved=direct?8:0;
  if(touches.size===2)distance=pinch();
}
$('drag-tree').onpointerdown=grab;
$('drag-tree').onclick=e=>{if(e.detail===0)openModel()};
model.onpointerdown=grab;
model.onpointermove=e=>{
  const p=touches.get(e.pointerId);if(!p)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y,dt=Math.max(9,e.timeStamp-p.time);
  moved+=Math.abs(dx)+Math.abs(dy);
  touches.set(e.pointerId,{x:e.clientX,y:e.clientY,time:e.timeStamp});
  if(touches.size>=2){
    const len=pinch();if(distance>5)zoomTree(zoom*len/distance);distance=len;return;
  }
  if(moved>5)autoSpin(false);
  const turn=dx*4.8/Math.min(width,height);
  angle+=turn;tilt=clamp(tilt-dy*.003,-.28,.45);
  velocity=clamp(turn*1000/dt,-4,4);
};
model.onpointerup=e=>{
  if(!touches.has(e.pointerId))return;
  if(e.timeStamp-touches.get(e.pointerId).time>100)velocity=0;
  if(moved<7&&touches.size===1){
    const ball=projectedBalls.slice().reverse().find(b=>Math.hypot(e.clientX-b.x,e.clientY-b.y)<Math.max(15,b.r*1.45));
    if(ball){
      const o=ball.o;o.color=(o.color+1)%paint.length;ballColors[o.id]=o.color;
      save('balls',ballColors.join(','));note(72+o.color*2);
    }else{velocity=0;autoSpin(!spin)}
  }
  touches.delete(e.pointerId);moved=20;
};
model.onpointercancel=model.onlostpointercapture=e=>touches.delete(e.pointerId);
model.addEventListener('wheel',e=>{e.preventDefault();zoomTree(zoom*Math.exp(-e.deltaY*.0012))},{passive:false});
window.addEventListener('resize',sizeTree);
document.addEventListener('keydown',e=>{
  if(studio.hidden)return;
  if(e.key==='Escape'){closeModel();return}
  if(e.key==='+'||e.key==='=')zoomTree(zoom+.1);
  if(e.key==='-')zoomTree(zoom-.1);
  if(e.key.startsWith('Arrow')){
    e.preventDefault();autoSpin(false);velocity=0;
    if(e.key==='ArrowRight')angle+=.17;
    if(e.key==='ArrowLeft')angle-=.17;
    if(e.key==='ArrowUp')tilt=clamp(tilt+.06,-.28,.45);
    if(e.key==='ArrowDown')tilt=clamp(tilt-.06,-.28,.45);
  }
});
