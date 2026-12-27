;(()=>{
const c=document.querySelector('#sky'),ctx=c.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let w,h,dx=0,dy=0,x=0,y=0,layers=[],last=0
function build(){
 w=innerWidth;h=innerHeight
 const d=Math.min(devicePixelRatio,1.6,2100/w)
 c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 let seed=75,r=()=>((seed=seed*16807%2147483647)/2147483647)
 layers=[0,1,2].map(k=>{
 let a=document.createElement('canvas');a.width=c.width*1.2;a.height=c.height*1.2
 const g=a.getContext('2d');g.scale(d,d);g.translate(.1*w,.1*h)
 if(!k){
 g.fillStyle='#03050b';g.fillRect(-w,-h,w*3,h*3)
 for(let [u,v,col] of [[.16,.5,'#184860'],[.64,.37,'#33345c'],[.97,.13,'#154051']]){
 let f=g.createRadialGradient(w*u,h*v,0,w*u,h*v,.47*Math.max(w,h));f.addColorStop(0,col);f.addColorStop(1,'transparent');g.fillStyle=f;g.fillRect(-w,-h,w*3,h*3)}
 }
 let m=Math.max(w,h*.76)
 for(let i=0;i<[340,130,35][k];i++){
 let t=r()*1.4-.2,b=r()-.5,v=.43-.31*(t-.5)+.087*Math.sin(6*t+1)+b*(i%5?.31:.94)
 let l=(.018+r()**3*.36)*m*[.34,.82,1.36][k],z=l*(.046+r()*.21)
 g.save();g.translate(t*w,h*v);g.rotate(Math.atan((-.31+.52*Math.cos(6*t+1))*h/w)+(r()-.5)*.73)
 let A=[-l*.55,0],B=[l*(r()-.65),-z*.55],C=[l*.45,-z*r()],D=[l*(r()-.32),z*.52],E=[B[0]+l*.08,0]
 let tint=r()<.45?'159,224,245':'190,182,255'
 function face(points,alpha){
 let f=g.createLinearGradient(...points[0],...points[1]);['#040917','#536e9f','rgb('+tint+')','#0e1429','#b5f6ff'].forEach((col,j)=>f.addColorStop([0,.47,.49+r()*.33,.86,1][j],col))
 g.globalAlpha=alpha;g.fillStyle=f;g.beginPath();for(let p of points)g.lineTo(...p);g.closePath();g.fill();g.strokeStyle='rgba('+tint+',.58)';g.lineWidth=.55;g.stroke()
 }
 face([A,B,C,E],.18+r()*.52);face([C,D,E],.2+r()*.47);face([D,A,E],.3)
 g.globalAlpha=r()*.9;g.strokeStyle='#edffff';g.lineWidth=.8;g.beginPath();g.moveTo(...A);g.lineTo(...B);g.stroke();g.restore()
 }
 for(let i=0;i<125;i++){g.fillStyle='#ccf4ff77';let u=r()*w,v=r()*h;g.fillRect(u,v,1,1);if(i%18===0){g.fillRect(u-3,v,7,.7);g.fillRect(u,v-3,.7,7)}}
 return a})
 draw(0)
}
function draw(t){x+=(dx-x)*.07;y+=(dy-y)*.07;layers.forEach((a,k)=>ctx.drawImage(a,-w*.1+(x*15+Math.sin(t*.00023+k)*8)*k,-h*.1+(y*10+Math.cos(t*.00031+k)*6)*k,w*1.2,h*1.2))}
function frame(t){if(!motion.matches&&!document.hidden&&!document.querySelector("#orbit.ready")&&document.body.classList.contains('landing')&&t-last>33){draw(t);last=t}requestAnimationFrame(frame)}
onpointermove=e=>{dx=e.clientX/w-.5;dy=e.clientY/h-.5};addEventListener('resize',build);build();requestAnimationFrame(frame)
})()
