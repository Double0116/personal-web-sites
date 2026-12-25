(()=>{
const c=document.getElementById('sky'),g=c.getContext('2d')
let seed=89,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const grid=Float32Array.from({length:65536},rand)
function noise(x,y){let a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);let at=(i,j)=>grid[(i&255)+256*(j&255)]
return (at(a,b)*(1-u)+at(a+1,b)*u)*(1-v)+(at(a,b+1)*(1-u)+at(a+1,b+1)*u)*v}
function clouds(x,y){let a=0,k=.56;for(let n=0;n<7;n++){a+=k*noise(x,y);x=x*2.07+23;y=y*2.03;k*=.51}return a}
function paint(){let w=c.width=Math.min(innerWidth*1.35,2200)|0,h=c.height=Math.min(innerHeight*1.35,1500)|0
let d=document.createElement('canvas'),W=d.width=w>>1,H=d.height=h>>1,t=d.getContext('2d'),im=t.createImageData(W,H)
for(let j=0,p=0;j<H;j++)for(let i=0;i<W;i++){
let x=i/W,y=j/H,n=clouds(6*x,5*y),z=y-.65+.56*x+.34*(n-.5),a=clouds(10*x+n,8*y+n),m=Math.exp(-z*z*22)*Math.pow(a,3)*145*(.4+n),r=Math.hypot((x-.54)*w/h,y-2.76)-1.91,b=Math.exp(-Math.abs(r)*35)*(.5+.6*x)
let col=r<0?[3+b*53,7+b*112,16+b*159]:[3+m*(.38+x*.65)+b*106,6+m*.81+b*181,14+m*1.45+b*216]
for(let v of col)im.data[p++]=v;im.data[p++]=255}
t.putImageData(im,0,0);g.drawImage(d,0,0,w,h)
for(let i=0;i<w*h/270;i++){let x=rand()*w,y=rand()*h,q=rand()**7;if(Math.hypot(x-.54*w,y-2.76*h)<1.91*h)continue;g.fillStyle='rgba(220,237,255,'+(.18+rand()*.78)+')';g.beginPath();g.arc(x,y,.28+q*.95,0,7);g.fill();if(q>.975){let f=g.createRadialGradient(x,y,0,x,y,10);f.addColorStop(0,'#b7deff99');f.addColorStop(1,'#85ccff00');g.fillStyle=f;g.fillRect(x-10,y-10,20,20)}}}
paint();let id;addEventListener('resize',()=>{clearTimeout(id);id=setTimeout(paint,200)})
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)c.animate([{transform:'scale(1)'},{transform:'scale(1.035) translateY(-.6%)'}],{duration:36000,iterations:Infinity,direction:'alternate'})
})()
