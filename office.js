// Orthographic model in world units. Y points up, +Z faces the visitor.
const canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl',{antialias:true,alpha:true});
const faces=[],oak='#c48a59',cream='#fff8e4',ink='#2c3942',sage='#639782',red='#a44337',blue='#427b9b';
function face(points,hex,f=1){
 const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)*f/255);
 faces.push({points,c});
}
function box(x,y,z,w,h,d,c){
 const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,t=y+h;
 face([[a,t,l],[b,t,l],[b,t,r],[a,t,r]],c);
 face([[a,y,r],[b,y,r],[b,t,r],[a,t,r]],c,.86);
 face([[b,y,l],[b,y,r],[b,t,r],[b,t,l]],c,.7);
 face([[a,y,l],[a,y,r],[a,t,r],[a,t,l]],c,.75);
 face([[a,y,l],[b,y,l],[b,t,l],[a,t,l]],c,.83);
}
function round(x,y,z,r,h,c,top=r,n=14){
 let p=[],base=[];
 for(let i=0;i<n;i++){
  const a=2*Math.PI*i/n,u=Math.cos(a),v=Math.sin(a);
  p.push([x+top*u,y+h,z+top*v]);base.push([x+r*u,y,z+r*v]);
 }
 face(p,c);
 for(let i=0;i<n;i++){
  const j=(i+1)%n;
  face([p[i],p[j],base[j],base[i]],c,.83+.12*Math.sin(i*6.28/n-1));
 }
}
function plant(x,z,s=1,y=0){
 round(x,y,z,.25*s,.6*s,cream,.39*s);
 for(let i=0;i<5;i++){
  const a=i*2.5,X=x+.22*s*Math.cos(a),Z=z+.22*s*Math.sin(a);
  round(X,y+.47*s,Z,.08*s,.58*s,['#417659','#7da46b'][i%2],.22*s,7);
  round(X,y+1.04*s,Z,.22*s,(.48+.24*Math.cos(a))*s,i%2?'#53845f':'#84af70',.02,7);
 }
}
function chair(x,z,c=ink,dir=1){
 round(x,.01,z,.38,.08,ink);round(x,.09,z,.08,.48,ink);
 box(x,.54,z,.87,.18,.78,c);box(x,.65,z+dir*.34,.85,.79,.14,c);
}
function desk(x,z,w=2.5){
 for(const i of [-1,1])for(const j of [-1,1])box(x+i*(w/2-.14),0,z+j*.46,.1,1,.1,ink);
 box(x,.98,z,w,.12,1.28,'#e3b07b');
}
function computer(x,z){
 box(x,1.11,z,.58,.045,.38,ink);box(x,1.11,z,.12,.39,.1,ink);
 box(x,1.37,z,1.46,.88,.12,ink);box(x,1.43,z+.069,1.34,.74,.025,'#2b5264');
 for(let i=0;i<5;i++)box(x-.44+i%3*.06,1.5+i*.13,z+.087,.29+i%3*.13,.044,.018,i%2?'#7bd4b2':'#f1ba78');
 for(let i=0;i<7;i++)box(x+.13+i*.065,1.49,z+.087,.046,.22+.14*Math.sin(i*1.4),.017,'#96d8e1');
 box(x,1.105,z+.55,.86,.04,.3,'#f4ebd7');round(x+.68,1.11,z+.48,.09,.04,ink);
}
function person(x,z,c){
 box(x,.09,z,.47,.71,.32,'#354252');box(x,.68,z,.63,.71,.41,c);
 for(const i of [-1,1]){box(x+i*.37,.75,z,.15,.56,.27,c);box(x+i*.37,.64,z,.14,.15,.24,'#efbb96');box(x+i*.145,.02,z+.05,.22,.15,.47,ink)}
 box(x,1.4,z,.52,.48,.49,'#ffd0a3');box(x,1.82,z,.57,.21,.54,'#352d2c');box(x-.17,1.72,z+.22,.22,.12,.13,'#352d2c');
 for(const i of [-1,1])box(x+i*.13,1.59,z+.25,.05,.07,.03,ink)
}
// Flags use a 3:2 field. All emblems are built in flag-local coordinates.
function flag(x,y,z,s){
 box(x,y-s,z,s*3,s*2,.045,'#ffffff');
 const point=(u,v,layer,angle)=>[x+s*(u*Math.cos(angle)-v*Math.sin(angle)),y-s*(v*Math.cos(angle)+u*Math.sin(angle)),z+layer];
 const a=Math.atan2(2,3);
 function arc(cx,r,start,end,c,layer){
  let pts=[];
  for(let i=0;i<=40;i++){
   const t=start+(end-start)*i/40;
   pts.push(point(cx+r*Math.cos(t),r*Math.sin(t),layer,a));
  }face(pts,c)
 }
 arc(0,.5,Math.PI,2*Math.PI,'#cd2e3a',.031);arc(0,.5,0,Math.PI,'#0047a0',.031);
 arc(-.25,.25,0,Math.PI,'#cd2e3a',.039);arc(.25,.25,Math.PI,2*Math.PI,'#0047a0',.039);
 for(const [angle,broken] of [[Math.PI+a,'000'],[-a,'101'],[Math.PI-a,'010'],[a,'111']]){
  for(let i=0;i<3;i++){
   const u=2/3+i*.125;
   for(const [v,j] of broken[i]==='1'?[[-.25,-.021],[.021,.25]]:[[-.25,.25]])
    face([[u,v],[u+.083,v],[u+.083,j],[u,j]].map(p=>point(...p,.033,angle)),'#151619');
  }
 }
}
// Garden and cutaway building
box(0,-.63,0,21,.34,14,'#a9c496');box(0,-.32,0,18.5,.3,11.5,'#776859');
for(let i=0;i<20;i++)for(let j=0;j<6;j++)box(-7.5+j*3,-.04,-5.225+i*.55,2.985,.04,.542,['#e8c497','#deb58b','#e4ba8d','#ebc79f'][(i*7+j*3)%4]);
box(0,0,-5.55,18.25,4,.2,cream);box(-9.04,0,0,.2,4,11.2,cream);
box(0,4,-5.55,18.25,.08,.25,oak);box(-9.04,4,0,.25,.08,11.2,oak);
for(let i=0;i<3;i++){
 const x=-7.3+i*2.1;
 box(x,1,-5.425,2,2.55,.09,'#90c7d8');box(x,1.04,-5.37,.06,2.5,.05,cream);box(x,2.42,-5.37,2,.06,.05,cream);box(x,.94,-5.28,2.1,.12,.35,oak)
}
for(const [x,z] of [[-10.17,-5],[-10.17,1.8],[-8,6.12],[9.65,-4.5],[9.66,3.5],[6,6.2],[2,-6.72]]){
 round(x,-.34,z,.13,1.55,oak);
 round(x,1,z,.5,1,'#628559',.98,9);round(x,2,z,.98,1.35,'#79a269',.28,9);
}
box(-.3,.88,-5.38,3.96,2.8,.16,oak);flag(-.3,2.28,-5.27,1.24);
plant(-2.98,-4.46,1.45);plant(1.99,-4.6,1.18);
for(const z of [-3.5,-1.65,.2]){
 box(-8.75,1.45,z,.12,1.88,1.42,oak);
 box(-8.67,1.53,z,.08,1.72,1.26,cream);
 for(let i=0;i<5;i++)box(-8.61,1.75,z-.4+i*.2,.06,.72+.43*Math.sin(i+z),.15,i%2?sage:blue);
}
for(const x of [-7,-3.8]){
 for(const z of [-3.2,.2]){
  desk(x,z);computer(x,z-.18);chair(x,z+1,sage);
  round(x+.96,1.1,z+.18,.11,.25,red);
 }
}
box(-5.4,.01,3.8,5.9,.024,2.2,'#9bb5aa');
for(let i=0;i<3;i++)box(-7.25+i*1.16,.13,4.23,1.12,.49,1.1,'#56897c');
box(-6.09,.35,4.76,3.55,.82,.24,'#48746c');
round(-4.05,.03,3.71,.31,.52,ink);round(-4.05,.55,3.71,.82,.1,oak);
plant(-8.24,2.83,1.1);plant(-3,4.14);
box(.72,.005,-.98,5.1,.02,5.48,'#eadcbe');
round(.7,.02,-1,.6,1,ink);round(.7,1,-1,1.61,.13,oak,1.61,32);
for(const x of [-.03,1.45]){chair(x,-2.85,red,-1);chair(x,.89,red)}
box(.3,1.14,-1.42,.67,.035,.87,cream);round(1.3,1.13,-1,.16,.35,sage);
person(-1.45,2.1,'#445971');person(2.4,2.95,'#b65844');
// Espresso bar
for(const y of [1.9,2.7]){box(5.95,y,-5,4.3,.09,.58,oak);for(let i=0;i<7;i++)round(4.2+i*.55,y+.1,-5,.16,.32,i%3===0?red:cream)}
box(6,0,-3.6,4.8,1.1,1.28,'#567e72');box(6,1.1,-3.6,5,.15,1.45,oak);
box(5.13,1.25,-3.7,1.52,.95,.85,ink);box(5.13,1.4,-3.23,1.22,.39,.16,'#b8bfbb');
for(let x of [4.8,5.46])round(x,1.25,-3.07,.12,.18,cream);
plant(7.82,-3.61,.76,1.25);
for(let x of [4.58,6,7.42]){round(x,0,-2.1,.32,.12,ink);round(x,.12,-2.1,.08,.55,ink);round(x,.67,-2.1,.38,.16,red)}
// Gym
box(6,.002,2.6,5.52,.04,5.22,'#4b6368');
box(6,0,-.04,5.56,.9,.1,cream);box(6,.9,-.04,5.59,.08,.16,oak);
for(let x of [4.27,5.94]){
 box(x,.08,2.44,1.32,.22,2.92,ink);box(x,.3,2.44,.97,.04,2.85,'#7d8c91');
 for(let i of [-1,1])box(x+i*.55,.3,1.26,.09,1.28,.09,ink);
 box(x,1.54,1.26,1.38,.18,.35,ink);box(x,1.7,1.25,.64,.29,.12,blue)
}
box(7.78,.054,2.9,1.23,.055,3.51,'#c78469');
for(const z of [1.2,1.86]){box(7.8,.26,z,1,.1,.1,cream);for(const i of [-1,1])box(7.8+i*.42,.11,z,.23,.45,.45,ink)}
const vertices=[];
for(const {points,c} of faces)for(let i=1;i<points.length-1;i++)
 for(const p of [points[0],points[i],points[i+1]])vertices.push(...p,...c);
let transform;
if(gl){
 const program=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,'attribute vec3 point,color; uniform mat4 m; varying vec3 tint; void main(){gl_Position=m*vec4(point,1.);tint=color;}'],[gl.FRAGMENT_SHADER,'precision mediump float; varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}']]){
  const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);gl.attachShader(program,shader);
 }
 gl.linkProgram(program);gl.useProgram(program);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
 ['point','color'].forEach((name,i)=>{const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,24,i*12)});
 gl.enable(gl.DEPTH_TEST);transform=gl.getUniformLocation(program,'m');
}
const ctx=gl?null:canvas.getContext('2d');
const zones=[
 [0,0,1,'환경 데이터를 연구하고, 동료들과 이야기를 나누는 미래의 일터를 상상했습니다.'],
 [-5.45,-1.4,2.05,'AI 연구실 · 물속 미생물과 수질 데이터를 나란히 놓고 변화를 찾아보는 곳입니다.'],
 [.52,-1.86,2.14,'회의실 · 태극기 아래 둥근 테이블에서 연구 아이디어와 공모전 기획을 나눕니다.'],
 [5.9,-3.6,2.5,'커피 바 · 바리스타 자격증을 따고 나면 동료들에게 직접 커피를 내려 주고 싶습니다.'],
 [6,2.65,2.4,'운동실 · 오래 앉아 있던 날에는 러닝머신과 아령으로 몸을 움직입니다.']
];
let angle=.49,pitch=.59,zoom=1,cx=0,cz=0;
function draw(){
 const w=canvas.width,h=canvas.height,A=Math.cos(angle),B=Math.sin(angle),C=Math.cos(pitch),D=Math.sin(pitch);
 const size=Math.min(w/(21*Math.abs(A)+14*Math.abs(B)+2),h*.83/((21*Math.abs(B)+14*Math.abs(A))*D+5*C))*zoom;
 const X=size*2/w,Y=size*2/h;
 const m=[A*X,-B*D*Y,-B*C/35,0,0,C*Y,-D/35,0,-B*X,-A*D*Y,-A*C/35,0,
  (-A*cx+B*cz)*X,(D*(B*cx+A*cz)-1.3*C)*Y-.06,0,1];
 if(gl){
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(transform,false,m);gl.drawArrays(gl.TRIANGLES,0,vertices.length/6);
 }else{
  ctx.clearRect(0,0,w,h);
  const project=([x,y,z])=>[(1+x*m[0]+z*m[8]+m[12])*w/2,(1-x*m[1]-y*m[5]-z*m[9]-m[13])*h/2,x*m[2]+y*m[6]+z*m[10]];
  faces.map(({points,c})=>{
   const p=points.map(project);return {p,c,d:p.reduce((s,v)=>s+v[2],0)/p.length}
  }).sort((a,b)=>b.d-a.d).forEach(({p,c})=>{
   ctx.beginPath();p.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();ctx.fillStyle='rgb('+c.map(v=>Math.round(v*255)).join(',')+')';ctx.fill()
  })
 }
}
new ResizeObserver(()=>{
 const k=Math.min(devicePixelRatio,2);canvas.width=canvas.clientWidth*k;canvas.height=canvas.clientHeight*k;draw()
}).observe(canvas);
function select(i){
 [cx,cz,zoom,document.querySelector('#info').textContent]=zones[i];
 angle=i===2?.14:.49;pitch=i===2?.46:.59;
 document.querySelectorAll('[data-zone]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));draw()
}
document.querySelectorAll('[data-zone]').forEach((b,i)=>b.onclick=()=>select(i));
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function scale(factor){zoom=clamp(zoom*factor,.68,4.8);draw()}
document.querySelector('#in').onclick=()=>scale(1.18);
document.querySelector('#out').onclick=()=>scale(1/1.18);
document.querySelector('#home').onclick=()=>select(0);
canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))};
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'};
canvas.onpointermove=e=>{
 if(!canvas.hasPointerCapture(e.pointerId))return;
 angle-=e.movementX*.008;pitch=clamp(pitch+e.movementY*.006,.18,1.43);draw()
};
canvas.onlostpointercapture=()=>canvas.style.cursor='';
canvas.onkeydown=e=>{
 const k=e.key;
 if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','+','-'].includes(k))return;
 e.preventDefault();
 if(k==='Home')return select(0);
 if(k==='+'||k==='-')return scale(k==='+'?1.18:1/1.18);
 angle+=k==='ArrowLeft'?-.12:k==='ArrowRight'?.12:0;
 pitch=clamp(pitch+(k==='ArrowDown'?-.1:k==='ArrowUp'?.1:0),.18,1.43);draw()
};