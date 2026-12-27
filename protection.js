const useNotice='<h2>教师资料使用须知</h2><p>© doublelee.cn · 星球探测车课程。原创内容由作者保留权利，第三方素材与软件遵循各自许可。</p><p>受邀教师可用于本人备课和课堂展示，可向学生发放指定任务单。请勿分享账号、公开转载或转售教师资料。其他用途请先联系课程管理员。</p><p>为保护资料，页面及 PDF 会显示账号识别码和日期。系统记录教师账号、确认时间、打开的资源和下载请求，仅管理员可查。如需查询或删除记录，请联系管理员。</p>'
let approvedFor=''
async function logCourse(file,action){
 const r=await db.rpc('rover_event',{p_file:file,p_action:action})
 if(r.error)throw r.error
 return r.data
}
async function permission(id,accept=false){
 const uid=user.id
 main.innerHTML=back+'<p>正在核对资料使用权限…</p>'
 try{
  const ok=await logCourse('terms-v1',accept?'terms':'check')
  if(id!==turn||uid!==user?.id)return
  if(ok){approvedFor=uid;render();return}
  main.innerHTML=back+'<section class="box">'+useNotice+'<button class="solid" id="agree">同意并继续</button>　<a href="#home">暂不使用</a></section>'
  el('agree').onclick=()=>permission(id,true)
 }catch{if(id===turn)main.innerHTML=back+'<p>权限核对失败，请刷新或联系管理员。</p>'}
}
function stamp(){
 const c=document.createElement('canvas');c.width=800;c.height=380
 const g=c.getContext('2d');g.translate(400,190);g.rotate(-.34)
 g.fillStyle='#597789';g.font='500 31px sans-serif';g.textAlign='center'
 g.fillText('© doublelee.cn   ·   '+user.id.slice(0,8)+'   ·   '+new Date().toISOString().slice(0,10),0,0)
 return c.toDataURL()
}
function overlay(mark){
 return '<div aria-hidden="true" style="position:fixed;inset:0;z-index:2147483646;pointer-events:none;opacity:.16;background:url('+mark+') center/400px 190px repeat;print-color-adjust:exact"></div>'
}
async function markedPDF(data,mark){
 const doc=await PDFLib.PDFDocument.load(await data.arrayBuffer())
 const image=await doc.embedPng(mark)
 for(const p of doc.getPages()){
  const w=p.getWidth(),h=p.getHeight(),size=Math.min(360,w*.8,h*.64)
  for(const y of [.24,.74])p.drawImage(image,{x:(w-size)/2,y:h*y-size*.2375,width:size,height:size*.475,opacity:.20})
 }
 return new Blob([await doc.save()],{type:'application/pdf'})
}
async function showHistory(){
 const box=el('events')
 if(!admin||!box)return
 const r=await db.rpc('rover_history')
 if(!box.isConnected)return
 const titles={'prep.html':'教师指引','class.html':'互动课堂','plan.pdf':'第一课教案',outline:'课程大纲','terms-v1':'使用须知 v1',program:'课程程序',...Object.fromEntries(Object.values(assemblyFiles).map(f=>f.slice(0,2)))}
 box.innerHTML=r.error?'暂时无法查询':r.data.map(e=>'<div class="post">'+esc(e.person)+' · '+esc(e.ref)+'　'+esc(({open:'打开',download:'请求下载',terms:'同意'})[e.action])+'　'+esc(titles[e.resource]||e.resource)+'<br><small>'+date(e.at_time)+'</small></div>').join('')||'暂无记录'
}
