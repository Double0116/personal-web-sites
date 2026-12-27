;(()=>{
const host=document.getElementById('orbit'),root=host.attachShadow({mode:'open'})
root.innerHTML="<style>\n*{box-sizing:border-box}.shell{margin:0;background:radial-gradient(ellipse at 45% 38%,#163258,#060e20 54%,#030710);color:#f4faff;font:16px/1.5 \"PingFang SC\",sans-serif;min-height:100dvh;display:flex;flex-direction:column}button,a{font:inherit;color:inherit;cursor:pointer;text-decoration:none}button{background:none;border:none}#sky{position:fixed;inset:0;z-index:-1}header,nav{width:min(1050px,90%);margin:auto;display:flex;gap:16px;align-items:center}header{margin:4vh auto 0;justify-content:space-between;font-size:14px;letter-spacing:2px;color:#bed1e5}header button,dialog button{border:1px solid #93bfde52;border-radius:26px;padding:8px 15px}#space{position:relative;flex:1;min-height:360px;display:grid;place-items:center}#stage{position:absolute;width:min(96vw,112vh);aspect-ratio:1.7;max-height:100%;display:grid;place-items:center}#stage canvas,#ring{position:absolute;width:100%;height:100%}#stage canvas{z-index:1;pointer-events:none}#ring{filter:drop-shadow(0 12px 30px #54dfff26)}img{object-fit:cover}nav{align-items:stretch;margin:0 auto 6vh}nav button{flex:1;text-align:left;background:linear-gradient(130deg,#1b3147c9,#0a1126bb);border:1px solid #93bfde49;backdrop-filter:blur(12px);border-radius:18px;padding:22px 26px;transition:.25s}nav button:hover,header button:hover,dialog a:hover{background:#1c3651;border-color:#8aeedc;transform:translateY(-3px)}b{font-size:25px;letter-spacing:2px}small{font-size:14px;color:#b6c9dc;display:block;margin-top:8px}em{font:normal 14px sans-serif;color:#83eedc;margin-right:15px}dialog{color:white;width:min(480px,93vw);border:1px solid #54758c;background:#0b1729;border-radius:22px;padding:26px}dialog::backdrop{background:#030818b8;backdrop-filter:blur(7px)}dialog button{float:right}dialog a,dialog span{display:block;padding:13px 8px;border-bottom:1px solid #293952}dialog img{width:100%;max-height:62vh;object-fit:contain}dialog h2{margin:6px 0 16px}dialog p{color:#9dc4d8} @media(max-width:760px){nav{flex-direction:column;gap:9px;margin-bottom:4vh}nav button{padding:12px 18px}b{font-size:19px}small{margin-top:2px}#space{min-height:260px}header{letter-spacing:0}header button{padding:6px 10px}#stage{width:100%}}@media(max-height:650px) and (min-width:761px){#stage{width:95vh}#space{min-height:300px}}\nnav button{position:relative;isolation:isolate;overflow:hidden}\nnav button:before{content:\"\";position:absolute;inset:0;pointer-events:none;border-radius:inherit;opacity:var(--light,0);background:radial-gradient(215px circle at var(--x) var(--y),#71f8eb44,transparent);transition:opacity .22s;z-index:-1}\nnav button:nth-child(2):before{filter:hue-rotate(38deg)}nav button:nth-child(3):before{filter:hue-rotate(90deg)}\nnav button:hover{background:#12263bd9}\nnav button:focus-visible{outline:2px solid #92efed}\n@keyframes sharpen{from{opacity:0;filter:blur(7px);transform:translateY(9px)}to{opacity:1;filter:none;transform:none}}\n@media(prefers-reduced-motion:no-preference){\n.shell:not(.still) nav button>*{display:inline-block;animation:sharpen .58s ease-out both;animation-delay:var(--delay,0s)}\n.shell:not(.still) nav button small{display:block;animation-delay:calc(var(--delay,0s) + .09s)}\nnav button:nth-child(2){--delay:.08s}nav button:nth-child(3){--delay:.16s}\n.shell:not(.still) dialog[open] article>*{animation:sharpen .38s ease-out both}\n}\n.still nav button{transition:none;transform:none}\n@media(prefers-reduced-motion:reduce){nav button{transition:none}}\n#stage{cursor:grab;touch-action:none;user-select:none;transform:translateY(-3%)}\n#stage.moving{cursor:grabbing}#stage:focus-visible{outline:1px dotted #97cdee;border-radius:50%}\n#stage #ring{z-index:0;filter:drop-shadow(0 9px 18px #102349a0)}\n#resetView{position:absolute;bottom:2%;font-size:13px;color:#bad3ea;letter-spacing:1px;padding:7px 15px;border-radius:22px;background:#0a13267a}\n#resetView:hover{color:white;background:#22425a}\n@media(max-width:760px){#resetView{bottom:6%}}\n.shell{background:#020610}#sky,nav button,#resetView{opacity:0}#sky{background:radial-gradient(ellipse at 45% 38%,#132846,#060d1d 54%,#030710)}\nheader{gap:8px;flex-wrap:wrap;z-index:3}header div{display:flex;gap:4px;align-items:center}\nheader button[aria-pressed=true],header button[aria-pressed=true]:hover{background:#a2f6e9;color:#062032;border-color:transparent}\nheader button{font-size:14px}.shell nav button>*{animation:none!important}\n#stage canvas{filter:drop-shadow(0 0 14px #649fee33)}\n@media(max-width:760px){header{margin-top:2vh;justify-content:center}header span{display:none}header button{padding:6px 9px;font-size:13px}#stage{width:100%;height:76%;max-height:86vw}#stage canvas{width:145%;height:auto}#stage{overflow:hidden}#resetView{bottom:3%}}\n@media(max-width:760px){.shell.A #stage canvas{width:104%}.shell.B #stage canvas{width:141%}}\n.shell{isolation:isolate;min-height:100vh;min-height:100dvh}.shell header{flex-wrap:nowrap}.shell header span{display:block}#sky{pointer-events:none}#stage img{width:100%;height:auto;position:absolute}nav button{min-width:0}nav button small{font-size:clamp(12px,1.15vw,14px)}@media(max-width:900px){nav button{padding:14px}}@media(max-width:760px){nav button small{font-size:13px}#stage img{width:104%}}</style><div class=\"shell A\">\n<canvas id=sky></canvas><header><span>星球探测车　 /　课程中心</span><button id=pause>暂停动效</button></header>\n<div id=space><div id=stage tabindex=\"0\" role=\"group\" aria-label=\"拖动旋转轨道，上下调整视角。也可用方向键，Home 键复位\">\n\n</div><button id=resetView title=\"恢复默认视角\">拖动旋转　·　↺ 复位</button></div>\n<nav><button><em>课前</em><b>教师备课</b><small>教案 · 搭建手册 · 程序与排错</small></button><button><em>课中</em><b>课堂教学</b><small>互动课堂 · 爆炸图 · 拆装视频</small></button><button><em>课后</em><b>任务与交流</b><small>探索任务 · 教师留言</small></button></nav>\n</div>"
const shell=root.querySelector('.shell')
function inactive(){return document.hidden||!document.body.classList.contains('landing')||document.querySelector('dialog[open]')}

const $=id=>root.getElementById(id)
root.querySelectorAll('nav button').forEach((b,j)=>b.onclick=()=>location.hash=['before','during','after'][j])
const sky=$('sky'),ctx=sky.getContext('2d'),stars=Array.from({length:780},()=>[Math.random(),Math.random()*6.29,Math.random()**5*.18,Math.random()*.8+.15])
const cards=[...root.querySelectorAll('nav button')]
let mx=0,my=0,px=0,py=0,frame=0
function wake(){if(!frame)frame=requestAnimationFrame(draw)}
document.addEventListener('pointermove',e=>{
 if(stopped||inactive()||e.pointerType==='touch')return
 mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5
 for(let el of cards){let b=el.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top
 el.style.setProperty('--x',x+'px');el.style.setProperty('--y',y+'px')
 el.style.setProperty('--light',Math.max(0,1-Math.hypot(Math.max(-x,x-b.width,0),Math.max(-y,y-b.height,0))/140))}
})
function clearLights(){mx=my=0;cards.forEach(c=>c.style.removeProperty('--light'))}
document.documentElement.addEventListener('pointerleave',clearLights)

const dust=Array.from({length:1120},()=>[Math.random(),Math.random(),Math.random()**6,Math.random()*6.28])
const cloud=document.createElement('canvas'),cc=cloud.getContext('2d')
cloud.width=720;cloud.height=440
const data=cc.createImageData(720,440),noise=Float32Array.from({length:65536},()=>Math.random())
function sample(x,y){let i=x|0,j=y|0,u=x-i,v=y-j;u*=u*(3-2*u);v*=v*(3-2*v)
 const at=(x,y)=>noise[(x&255)+256*(y&255)]
 return (at(i,j)*(1-u)+at(i+1,j)*u)*(1-v)+(at(i,j+1)*(1-u)+at(i+1,j+1)*u)*v}
for(let j=0;j<440;j++)for(let i=0;i<720;i++){
 let x=i/720,y=j/440,n=0,k=(i+j*720)*4
 for(let f=1;f<=64;f*=2)n+=(sample(x*7*f,y*6*f)-.5)/Math.pow(f,.62)
 let d=y-.65+.53*x+.24*n+.14*Math.sin(x*7)
 let a=Math.exp(-28*d*d)*Math.max(0,.43+n)**1.7
 data.data.set([50+136*x,155-93*x,245,Math.min(174,165*a)],k)}
cc.putImageData(data,0,0)
const stage=$('stage')
let mode=0
function ease(t,a,b){let x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)}

let rotation=-.39,elevation=.445,drag=null,dirty=true
const home=()=>{rotation=mode?-.16:-.36;elevation=mode?.86:.445;dirty=true;wake()}
$('resetView').onclick=home
function adjust(dx,dy){
 rotation+=dx;elevation=Math.min(mode?.99:.48,Math.max(mode?-.9:.23,elevation+dy));dirty=true;wake()
}
stage.onpointerdown=e=>{
 if(drag||e.button!==0)return
 stage.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY};stage.classList.add('moving')
}
stage.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 adjust((e.clientX-drag.x)*6.28/stage.clientWidth,(e.clientY-drag.y)*.85/stage.clientHeight)
 drag.x=e.clientX;drag.y=e.clientY
}
stage.onlostpointercapture=()=>{drag=null;stage.classList.remove('moving')}
stage.onkeydown=e=>{
 const v={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.04],ArrowDown:[0,.04]}[e.key]
 if(v){e.preventDefault();adjust(...v)}else if(e.key==='Home')home()
}
const RX=42,RZ=29,sc=850/112
const cosmos=document.createElement('canvas')
function paintSpace(w,h){
 let g=cosmos.getContext('2d');cosmos.width=w;cosmos.height=h
 const radius=Math.min(w,h)
 function halo(x,y,r,col){
 let grd=g.createRadialGradient(x,y,0,x,y,r)
 col.forEach(([f,c])=>grd.addColorStop(f,c));g.fillStyle=grd;g.fillRect(x-r,y-r,2*r,2*r)}
 function world(x,y,r,small){
 g.save();g.translate(x,y);g.rotate(small?-.95:.55)
 halo(0,0,r*1.24,[[0,'transparent'],[.73,'#477eda00'],[.8,small?'#c2a3ff77':'#48c4ff99'],[1,'#4f78ff00']])
 g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.clip()
 let gradient=g.createRadialGradient(0,r*.32,r*.1,0,r*.32,r*1.33)
 let palette=small?['#070921','#111730','#433d78','#b9a1ee','#fbdeff']:['#030715','#091126','#143264','#207cc3','#b2feff']
 ;[0,.82,.93,.988,1].forEach((f,i)=>gradient.addColorStop(f,palette[i]))
 g.fillStyle=gradient;g.fillRect(-r,-r,r*2,r*2)
 g.globalCompositeOperation='screen';g.globalAlpha=.24;g.drawImage(cloud,-r,-r,2*r,1.3*r)
 g.restore()}
 world(w*.055,h+radius*.74,radius*1.06,false)
 world(w*(w<690?.83:.865),h*.197,radius*.066,true)
 function flare(x,y,s){
 halo(x,y,s,[[0,'#ffffff'],[.035,'#fff5dc'],[.13,'#ffbe8788'],[.45,'#ff91592e'],[1,'#ff857000']])
 g.save();g.translate(x,y);g.rotate(-.16);g.fillStyle='#ffe8cebb'
 for(let i=0;i<4;i++){g.beginPath();g.moveTo(-1,0);g.lineTo(0,i%2?s*.29:s*.78);g.lineTo(1,0);g.fill();g.rotate(Math.PI/2)}g.restore()}
 flare(w*.132,h*.285,radius*.094)
}
let animateCar=()=>{},stopped=matchMedia('(prefers-reduced-motion:reduce)').matches,elapsed=0,last=0
try{
const T=THREE,scene=new T.Scene(),camera=new T.OrthographicCamera(-20,20,20,-20,.1,300)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),canvas=renderer.domElement
root.querySelector('#stage').prepend(canvas)
scene.add(new T.HemisphereLight(0xffffff,0xbad2ef,1.62))
function sun(x,y,z,v){let l=new T.DirectionalLight(0xfffafa,v);l.position.set(x,y,z);scene.add(l)}
sun(8,18,7,2.05);sun(-8,6,-12,1.75)
const blue=0x1072cb,ice=0xfaf7ed,gray=0x93acc5,steel=0xbccddd,ink=0x132237,black=0x0e1420,ruby=0xde302b,cyan=0x20bad7,gold=0xe8ad47
let parts=[],p,selected=-1,spread=1,yaw=.63,pitch=.35,objs=[]
function part(i,x,y,z){p=new T.Group();p.userData={i,x,y,z};scene.add(p);parts.push(p)}
const cube=new T.BoxGeometry(),cyls={},mats={}
function mesh(g,x,y,z,c){
 let k=c+'-'+p.userData.i
 if(!mats[k])mats[k]=new T.MeshPhongMaterial({color:c,specular:c===steel?0x666666:0x242830,shininess:35})
 let o=new T.Mesh(g,mats[k]);o.position.set(x,y,z);p.add(o);objs.push(o);return o
}
function box(x,y,z,w,h,d,c){let o=mesh(cube,x,y,z,c);o.scale.set(w,h,d);return o}
function cyl(x,y,z,r,h,c,a='y',n=24){
 let o=mesh(cyls[n]??=new T.CylinderGeometry(1,1,1,n),x,y,z,c)
 o.scale.set(r,h,r);if(a==='x')o.rotation.z=Math.PI/2;if(a==='z')o.rotation.x=Math.PI/2;return o
}
function ball(x,y,z,r,c){mesh(new T.SphereGeometry(r,24,16),x,y,z,c)}
const signs=[-1,1]
function beam(x,y,z,n,a='x',f='y',c=blue){
 let wh={x:.88,y:.88,z:.88};wh[a]=n-.85
 box(x,y,z,wh.x,wh.y,wh.z,c)
 for(let i of signs){let q={x,y,z};q[a]+=i*(n-1)/2;cyl(q.x,q.y,q.z,.44,.88,c,f)}
 for(let j=0;j<n;j++){
 let q={x,y,z};q[a]+=j-(n-1)/2
 cyl(q.x,q.y,q.z,.292,.90,c===ice?0x8a98ab:0x073361,f,14)
 cyl(q.x,q.y,q.z,.222,.914,c===ice?0x536372:0x071f36,f,14)
 }}
function frame(y,z){for(let i of signs){beam(0,y,z+2*i,7,'x','y',ice);beam(3*i,y,z,3,'z','y',ice)}}
function curved(x,y,z,w,d,h,c,axis=false){
 let shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(-w/2,h*.7);shape.quadraticCurveTo(0,h*1.32,w/2,h*.32);shape.lineTo(w/2,0);shape.closePath()
 let o=mesh(new T.ExtrudeGeometry(shape,{depth:d,bevelThickness:.09,bevelSize:.08,bevelSegments:3}),x,y,z,c)
 if(axis)o.rotation.y=-Math.PI/2;return o
}
part(0,0,0,0)
box(0,0,0,7.6,.33,12,ink);box(0,.45,0,2.65,.6,9.7,black)
cyl(0,1.17,0,1.06,9,blue,'z',40)
for(let i of signs){cyl(0,1.17,i*4.52,.87,.16,steel,'z');box(0,1,i*4.73,2.42,1.65,.25,black)
for(let k=0;k<5;k++){box(i*2.65,.56,k*1.98-3.9,1.58,.76,1.41,ice);box(i*2.65,.96,k*1.98-3.9,1.2,.08,1,gray)}
for(let k=0;k<2;k++)cyl(i*3,.26,4.92+k*.65,.24,.22,gold)}
box(0,.37,5.65,1.4,.46,.83,steel);box(0,.36,6.08,1,.22,.08,black)
box(0,.79,-5.5,7,1.2,.85,black)
part(1,0,7,-4.1)
box(0,3.65,-5.5,6.68,5.22,.23,ink)
for(let i=-2;i<=2;i++){
 cyl(1.3*i,1.66,-5.5,.51,.26,gold,'z');cyl(1.3*i,1.66,-5.5,.27,.28,black,'z')
 for(let j=-2;j<=2;j++)box(i*.47,4+j*.47,-5.64,.21,.28,.08,0xff5654)}
for(let i of signs){box(2.46*i,4,-5.7,.95,.95,.26,gray);cyl(2.46*i,4,-5.9,.36,.19,black,'z');box(2*i,4,-5.34,1.25,1.25,.2,black)}
cyl(0,4,-5.27,.92,.29,black,'z');box(0,6.1,-5.5,1.35,.52,.8,steel)
part(2,0,-3,0)
frame(-.64,-2.8);frame(-.64,2.8)
for(let i of signs)beam(i*4.22,-.65,.95,15,'z','x')
for(let z of [.8,4.8])beam(0,-1.55,z,9)
for(let i of signs){
 part(3,3.4*i,-7.1,0)
 box(i*2.96,-3.08,2.8,2.44,2,4.62,ruby)
 for(let z of [.8,4.8]){box(3*i,-2.31,z,1.65,.65,1.12,ruby);cyl(3*i,-2.1,z,.23,.85,black)}
 cyl(4.62*i,-3.2,3.35,.26,1.6,ice,'x')
 part(3,8.1*i,-7.1,0)
 cyl(i*6,-3.2,3.35,2.05,2.24,black,'x',48)
 for(let j=0;j<26;j++){let a=j*Math.PI/13;box(i*6,-3.2+2.045*Math.cos(a),3.35+2.045*Math.sin(a),2.22,.115,.29,0x202b38).rotation.x=a}
 for(let j of signs){cyl(i*6+j*1.12,-3.2,3.35,1.5,.12,gray,'x');cyl(i*6+j*1.2,-3.2,3.35,1.26,.13,ice,'x');cyl(i*6+j*1.3,-3.2,3.35,.55,.14,gray,'x')
 for(let k=0;k<8;k++)cyl(i*6+j*1.28,-3.2+.91*Math.cos(k*Math.PI/4),3.35+.91*Math.sin(k*Math.PI/4),.18,.08,ink,'x',12)}
}
part(4,0,-9,-13)
for(let i of signs)beam(i,-1.54,-4,7,'z')
beam(0,-.65,-7,7)
box(0,-2.5,-6.5,3,1.2,1.6,gray);cyl(0,-3.63,-6.5,1.38,1.55,gray);ball(0,-4.05,-6.5,1.24,steel)
part(5,-4,2,8)
box(0,.04,8,6.68,2.95,2.85,blue);box(0,.04,9.47,6.38,2.78,.16,ice)
for(let i of signs){
 beam(3.56*i,.26,7.53,3,'y','x',ice)
 for(let [z,r,h,c] of [[10,1.16,1,steel],[10.52,.98,.065,ink],[10.56,.79,.04,0x394557]])cyl(i*1.62,.05,z,r,h,c,'z',40)
 for(let j=-3;j<=3;j++)box(i*1.62+j*.18,.05,10.59,.035,1.5-Math.abs(j)*.16,.02,gray)
 for(let j=0;j<2;j++)cyl(i*(.56+j*1.11),1.53,8,.32,.07,ink)}
part(6,0,-8,5)
box(0,-4.32,6.84,9.15,.26,2.3,ink)
for(let x of [-4,-.81,.81,4]){box(x,-4.68,7.45,.72,.55,.88,black);cyl(x,-4.98,7.45,.25,.14,cyan);cyl(x,-4.7,7.92,.18,.08,steel,'z')}
box(0,-4.25,5.41,2.25,.47,.82,ice)
for(let i of signs){
 part(7,i*3,4,0)
 for(let y of [-.65,3.35])beam(i*5.13,y,-2.4,7,'z','x',ice)
 for(let z of [-5.4,.6])beam(i*5.13,1.35,z,3,'y','x',ice)
 for(let z of [-5.4,.6])for(let y of [-.65,3.35])cyl(i*5.59,y,z,.225,.2,black,'x')
 beam(i*4.16,5.23,-2.55,5,'y','x',gray)
 for(let y of [3.35,7.23])beam(i*4.16,y,-2.55,3,'z','x',gray)
}
part(8,0,9,-1)
frame(7.23,-2.55)
part(9,0,13,0)
box(0,8.65,-1,3.65,2,3.65,blue);box(0,9.69,-1,3.63,.16,3.63,ice)
cyl(0,9.81,-1,1.47,.14,black);box(0,10,-1,1.97,.81,2.25,cyan)
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)box(i*.34,10.42,-1+j*.4,.2,.06,.25,ink)
for(let x of [-.5,.5])cyl(x,8.3,.85,.29,.1,ink,'z')
for(let i of signs){
 part(10,i*6.3,i<0?3:0,4)
 beam(i*5.13,-.65,7,3,'z','x',ice);beam(i*5.13,1.85,6,4,'y','x',ice)
 for(let z of [6,8])cyl(5.13*i,-.65,z,.23,1.1,black,'x')
 cyl(5.12*i,3.35,6,.23,1.1,black,'x')
 part(11,i*8.6,5,3);beam(i*4.18,3.35,3,9,'z','x')
 part(12,i*7,10,0)
 let wing=curved(i*7.05,6.88,-3.95,4.87,2.82,1.18,blue);if(i<0){wing.rotation.y=Math.PI;wing.position.z=-1.13}
 for(let x of [6.7,7.9])cyl(i*x,7,-2.55,.34,2.88,blue,'z')
 cyl(6.68*i,7.91,-2.6,.37,.13,ink)
 cyl(i*4.49,7.22,-2.55,.21,1.3,black,'x')
}
part(13,0,7.2,6)
let cover=curved(3.09,6.28,.2,2,6.18,1.64,ice,true)
for(let i of signs)cyl(i*1.89,7.25,.94,.295,.46,ink,'z')

const car=new T.Group();const axle=new T.Group();scene.add(axle);axle.add(car);car.add(...parts)
const wheels=[]
for(const q of parts)if(Math.abs(q.userData.x)===8.1){const g=new T.Group();g.position.set(Math.sign(q.userData.x)*6,-3.2,3.35);q.add(g);for(const o of [...q.children])if(o!==g)g.attach(o);wheels.push(g)}
const tau=2*Math.PI, R=23,colat=.87
const moon=new T.Group(),rings=[new T.Group(),new T.Group()]
axle.add(moon,...rings)

function point(b,a,s=0){
 const x=Math.cos(a),z=Math.sin(a)
 if(b){let t=colat+s/R;return new T.Vector3(x*Math.sin(t),Math.cos(t),z*Math.sin(t)).multiplyScalar(R+.075)}
 let u=x/RX,v=z/RZ,l=Math.hypot(u,v)
 return new T.Vector3(RX*x+s*u/l,0,RZ*z+s*v/l)
}
const segments=420
for(let b=0;b<1;b++){
 const geo=new T.BufferGeometry(),vertices=[],uv=[],ids=[],w=b?4.2:12,steps=b?12:1
 for(let i=0;i<=segments;i++){
  for(let j=0;j<=steps;j++){
   let sign=j*2/steps-1
   vertices.push(...point(b,i/segments*tau,w*sign).toArray());uv.push(i/segments,sign)
   let k=i*(steps+1)+j,h=k-steps-1;if(i&&j)ids.push(h-1,k-1,h,k-1,k,h)
  }
 }
 geo.userData.steps=steps
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids)
 let mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{planet:{value:b}},
 vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 u;uniform float planet;
 void main(){float v=abs(u.y);float f=max(fwidth(v),.002);float line=1.-smoothstep(.126-f,.126+f,v);
 vec3 c=mix(vec3(.48,.76,1.),vec3(.84,.97,1.),.5+.5*sin(12.*u.x+u.y*1.5));
 float edge=exp(-abs(v-.66)*80.)+.4*exp(-abs(v-.73)*100.);
 float alpha=(.32+.29*(1.-v)+.055*cos(u.y*51.))*(1.-smoothstep(.55,.96,v));
 if(planet>.5){alpha=.44*(1.-smoothstep(.52,1.,v));edge=0.;line=1.-smoothstep(.18-f,.18+f,v);}
 gl_FragColor=vec4(mix(c+edge*.5,vec3(.012,.026,.05),line),mix(min(1.,alpha+edge),1.,line));}`})
 const path=new T.Mesh(geo,mat);path.renderOrder=-1;rings[b].add(path)
}
const sm=new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.55})
let pad=document.createElement('canvas');pad.width=pad.height=128
let pen=pad.getContext('2d'),g=pen.createRadialGradient(64,64,0,64,64,64)
g.addColorStop(0,'#000');g.addColorStop(.52,'#000b');g.addColorStop(1,'#0000');pen.fillStyle=g;pen.fillRect(0,0,128,128);sm.map=new T.CanvasTexture(pad)
let shadow=new T.Mesh(new T.PlaneGeometry(21,25),sm);shadow.rotation.x=-Math.PI/2;shadow.position.y=-5.14;car.add(shadow)
const paint=[...new Set(objs.map(o=>o.material))]
renderer.setSize(1530,900,false)
animateCar=(a,t)=>{
 let b=mode,scale=b?.48:.87,extent=b?50:56
 camera.left=-extent;camera.right=extent;camera.top=500/850*extent;camera.bottom=-camera.top
 camera.position.set(0,120*elevation,120*Math.sqrt(1-elevation*elevation));camera.lookAt(0,0,0)
 camera.setViewOffset(850,500,0,b?-6:-26,850,500)
 axle.rotation.y=rotation;
 rings.slice(0,1).forEach((group,i)=>{group.visible=i===b;group.children[0].geometry.setDrawRange(0,6*group.children[0].geometry.userData.steps*Math.round(segments*ease(t,1470,2480)))})
 const up=b?point(b,a).normalize():new T.Vector3(0,1,0)
 const forward=point(b,a+.0001).sub(point(b,a-.0001)).normalize()
 car.position.copy(point(b,a)).addScaledVector(up,scale*5.24)
 car.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(up.clone().cross(forward),up,forward))
 car.scale.setScalar(scale)
 const fade=ease(t,2020,2720)
 car.visible=fade>0;sm.opacity=.64*fade
 for(let m of paint){m.transparent=fade<1;m.opacity=fade}
 wheels.forEach(w=>w.rotation.x=(b?a*(R*Math.sin(colat)/scale+w.position.x*Math.cos(colat)):(a*35.8-3.25*Math.sin(2*a))/scale+w.position.x*(a+Math.atan2(13*Math.sin(a)*Math.cos(a),29+13*Math.sin(a)**2)))/2.05)
 renderer.render(scene,camera)}

}catch(err){console.error(err);stage.innerHTML='<img alt="星环上的探测车" src="orbit/static.png">';$('resetView').hidden=true;stage.removeAttribute('tabindex');stage.removeAttribute('aria-label');stage.style.cursor='default' }
let startTime=null,intro=3000,manual=false
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
function draw(now){
 frame=0;if(inactive())return
 if(!stopped&&!drag&&now-last<32){wake();return}
 if(!stopped){
  if(startTime===null)startTime=now-intro
  intro=Math.min(3000,now-startTime)
  if(intro>2560)elapsed+=Math.min(80,now-last)
 }
 last=now
 let t=intro
 sky.style.opacity=ease(t,0,640)
 let gap=ease(t,550,1520)
 cards.forEach((card,i)=>{let v=ease(t,2380+i*107,2786+i*107);card.style.opacity=v;card.style.translate='0 '+(1-v)*14+'px';card.style.filter=v===1?'none':'blur('+(1-v)*5+'px)'})
 $('resetView').style.opacity=ease(t,2380,2880)
let w=innerWidth,h=innerHeight;if(sky.width!==w||sky.height!==h){sky.width=w;sky.height=h;paintSpace(w,h)}
px+=(mx-px)*.065;py+=(my-py)*.065
ctx.clearRect(0,0,w,h);ctx.save();ctx.globalAlpha=gap;if(gap<1)ctx.filter='blur('+((1-gap)*12)+'px)';ctx.drawImage(cloud,-22+px*28,-22+py*28,w+44,h+44)
ctx.restore();ctx.save();ctx.fillStyle='#ceeeff'
for(let [x,y,r,t] of dust){
 let X=x*(w+48)-24+px*(11+r*26),Y=y*(h+48)-24+py*(11+r*26)
 ctx.globalAlpha=(.59+.37*Math.sin(t+elapsed*.0013))*(.55+r*.45)
 ctx.fillRect(X,Y,1+r,1+r)
 if(r>.92){ctx.globalAlpha*=.5;ctx.fillRect(X-3,Y+.5,8,1);ctx.fillRect(X+.5,Y-3,1,8)}
}
ctx.restore();ctx.save();ctx.translate(w*.64,h*.16);ctx.globalAlpha=ease(t,950,1960);ctx.rotate((t+elapsed)*.000026)
for(let [r,t,l,o] of stars){r*=Math.max(w,h);ctx.beginPath();ctx.arc(0,0,r,t,t+l+.0008);ctx.strokeStyle='rgba(171,214,255,'+o*(l>.01?.38:1)+')';ctx.stroke()}ctx.restore()
ctx.globalAlpha=ease(t,945,1980);ctx.drawImage(cosmos,0,0);ctx.globalAlpha=1;animateCar((mode?.33:.27)+elapsed*.000265,t);if(!stopped)wake()}
function label(){shell.classList.toggle("still",stopped);clearLights();$('pause').textContent=stopped?'播放动效':'暂停动效'}
$('pause').onclick=()=>{stopped=!stopped;intro=3000;startTime=null;label();wake()}

addEventListener('resize',wake)
function sync(){if(!inactive())wake()}
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',sync))
document.addEventListener('visibilitychange',sync)
intro=reduce.matches?3000:(location.hash?2550:0)
label();home();host.classList.add('ready')
})()