// J.S. Bach, BWV 846, Prelude, mm. 1–11. Franz Kroll, BGA XIV (1866).
// Local instrument, no recorded samples or external audio requests.
(()=>{
 const bars=[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],
 [60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72],
 [57,60,64,67,72],[50,57,62,66,72],[55,59,62,67,71]];
 const pattern=[0,1,2,3,4,2,3,4],buttons=document.querySelectorAll('.music');
 let ctx,output,time,pos=0,loop;
 function note(n,t,i){
  const hz=440*Math.pow(2,(n-69)/12),duration=i<2?2.1:1.32;
  [1,2.002,3.006,4.015,5.03].forEach((factor,j)=>{
   const voice=ctx.createOscillator(),env=ctx.createGain(),g=env.gain;
   voice.frequency.value=hz*factor;
   const peak=[.085,.028,.013,.004,.002][j]*(i===0?1.05:i===4?.96:.83);
   g.setValueAtTime(0,t);g.linearRampToValueAtTime(peak,t+.009);
   g.exponentialRampToValueAtTime(peak*.36,t+.17/(j+1));
   g.exponentialRampToValueAtTime(.00001,t+duration/(1+j*.5));
   voice.connect(env).connect(output);voice.start(t);voice.stop(t+duration/(1+j*.5)+.05);
  });
 }
 function schedule(){
  if(ctx.state!=='running')return;
  if(time<ctx.currentTime-.1)time=ctx.currentTime+.03;
  while(time<ctx.currentTime+.45){
   const bar=Math.floor(pos/16),i=pos%8;
   note(bars[bar][pattern[i]],time,i);
   time+=.224+(bar===10&&pos%16>=8?.012*(i+1):0);
   if(++pos===bars.length*16){time+=2.25;pos=0}
  }
 }
 const key='taeseo.bgm.muted';
 let enabled=true;
 function update(){
  const playing=enabled&&ctx?.state==='running';
  clearInterval(loop);
  if(playing){schedule();loop=setInterval(schedule,110)}
  buttons.forEach(btn=>{
   btn.setAttribute('aria-pressed',String(!!playing));
   btn.querySelector('.status').textContent=playing?'BGM ON':enabled?'BGM ▶':'BGM OFF';
   btn.title=playing?'바흐 전주곡 일시 정지':'바흐 전주곡 재생';
  });
 }
 function start(){
  if(!enabled)return;
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    output=ctx.createGain();output.gain.value=.55;output.connect(ctx.destination);
    time=ctx.currentTime+.045;
    ctx.onstatechange=update;
   }
   if(ctx.state!=='running')ctx.resume().catch(update);
   update();
  }catch{update();buttons.forEach(btn=>btn.querySelector('.status').textContent='재생 오류')}
 }
 function restore(){
  try{enabled=sessionStorage.getItem(key)!=='1'}catch{}
  if(enabled)start();
  else{ctx?.suspend().catch(update);update()}
 }
 buttons.forEach(btn=>btn.onclick=()=>{
  enabled=!(enabled&&ctx?.state==='running');
  try{sessionStorage.setItem(key,enabled?'0':'1')}catch{}
  if(enabled)start();
  else{ctx.suspend().catch(update);update()}
 });
 // Some browsers keep the audio context suspended until a user gesture.
 for(const event of ['pointerdown','touchend','keydown','click']){
  document.addEventListener(event,e=>{
   if(enabled&&ctx?.state!=='running'&&!e.target.closest?.('.music'))start();
  },{capture:true,passive:true});
 }
 window.addEventListener('pageshow',e=>{if(e.persisted)restore()});
 restore();
})();
