const nav=document.querySelector('nav'), menu=document.querySelector('#menu');
function toggleMenu(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
 menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting)nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));
},{rootMargin:'-16% 0px -60%'});
document.querySelectorAll('section').forEach(s=>observer.observe(s));
const days=document.querySelectorAll('.days button'), photos=document.querySelectorAll('figure');
days.forEach((day,i)=>day.onclick=()=>days.forEach((btn,j)=>{
 btn.setAttribute('aria-pressed',i===j); photos[j].hidden=i!==j;
}));
const total=Array.from(document.querySelectorAll('dd')).reduce((sum,v)=>sum+Number(v.textContent),0);
document.querySelector('#total').textContent=total+'만 원';
const saving=document.querySelector('#saving');
saving.oninput=()=>{
 document.querySelector('#amount').value=saving.value+'만 원';
 document.querySelector('#months').textContent='목표까지 '+Math.ceil(total/saving.value)+'개월이 걸립니다.';
};
saving.oninput();

// The distant ridges are drawn in translucent layers, once per resize.
const canvas=document.querySelector('#hills'),ctx=canvas.getContext('2d');
function paint(){
 let seed=1982;
 function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,2);
 canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
 const scale=Math.min(h*.39,w*.39),base=w<740?1:.87;
 for(let k=0;k<6;k++){
  let trace=Array.from({length:15},(_,i)=>.14+rnd()*.41+Math.abs(i/7-1)**3*.66);
  for(let step=.085;step>.002;step*=.58){
   let a=[];for(let i=1;i<trace.length;i++)a.push(trace[i-1],(trace[i]+trace[i-1])/2+(rnd()-.5)*step);
   trace=[...a,trace.at(-1)];
  }
  const y=(i)=>h-scale*(trace[i]*(1-k*.115)+(.11-.06*k))*base;
  ctx.beginPath();ctx.moveTo(0,h);
  trace.forEach((_,i)=>ctx.lineTo(w*i/(trace.length-1),y(i)));ctx.lineTo(w,h);ctx.closePath();
  const grad=ctx.createLinearGradient(0,h-scale*(1.35-k*.18),0,h);
  grad.addColorStop(0,'rgba(62,82,84,'+(.14+k*.065)+')');grad.addColorStop(.96,'rgba(161,172,169,.03)');
  ctx.fillStyle=grad;ctx.fill();
  if(k<3)continue;
  for(let i=0;i<trace.length;i+=2){
   if(rnd()>.55||y(i)>h)continue;
   const x=w*i/(trace.length-1),py=y(i),a=(.5+rnd())*scale*.006*k;
   ctx.fillStyle='rgba(42,66,66,'+(.05+rnd()*.11)+')';
   ctx.beginPath();ctx.moveTo(x,py-a*1.6);ctx.lineTo(x+a*.36,py+1);ctx.lineTo(x-a*.37,py);ctx.fill();
  }
 }
 if(w>740)for(const [x,y,s] of [[.43,.24,1],[.46,.2,.65],[.478,.244,.55]]){
  ctx.save();ctx.translate(w*x,h*y);ctx.scale(s,s);ctx.fillStyle='#625950';ctx.fill(new Path2D('M-17 -6Q-6 -5 0 1Q5 -7 16 -9Q7 -5 0 5Q-7 -3 -17 -6'));ctx.restore();
 }
}
new ResizeObserver(paint).observe(canvas);