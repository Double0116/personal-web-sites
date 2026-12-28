const useNotice='<h2>教师资料使用须知</h2><p>© doublelee.cn · 星球探测车课程。原创内容由作者保留权利，第三方素材与软件遵循各自许可。</p><p>受邀教师可用于本人备课和课堂展示，可向学生发放指定任务单。请勿分享账号、公开转载或转售教师资料。其他用途请先联系课程管理员。</p><p>为保护资料，页面及 PDF 会显示账号识别码和日期。系统记录教师账号、确认时间、打开的资源和下载请求，仅管理员可查。如需查询或删除记录，请联系管理员。</p>'
let approvedFor=''
async function logCourse(file,action){
 const r=['class2.html','class3.html','tools.html'].includes(file)?await db.rpc('rover_issue',{doc:file,intent:action}):await db.rpc('rover_event',{p_file:file,p_action:action})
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
 g.fillText('© doublelee.cn   ·   '+user.id.slice(0,8)+'   ·   '+new Date(Date.now()+28800000).toISOString().slice(0,10),0,0)
 return c.toDataURL()
}
function overlay(mark){
 return '<div aria-hidden="true" style="position:fixed;inset:0;z-index:2147483646;pointer-events:none;opacity:.16;background:url('+mark+') center/400px 190px repeat;print-color-adjust:exact"></div>'
}
async function showHistory(){
 const box=el('events')
 if(!admin||!box)return
 const r=await db.rpc('rover_history')
 if(!box.isConnected)return
 const titles={'prep.html':'教师指引','class.html':'互动课堂','plan.pdf':'第一课教案',outline:'课程大纲','terms-v1':'使用须知 v1',program:'课程程序',...Object.fromEntries(Object.values(assemblyFiles).map(f=>f.slice(0,2)))}
 box.innerHTML=r.error?'暂时无法查询':r.data.map(e=>'<div class="post">'+esc(e.person)+' · '+esc(e.ref)+'　'+esc(({open:'打开',download:'请求下载',terms:'同意'})[e.action])+'　'+esc(titles[e.resource]||e.resource)+'<br><small>'+date(e.at_time)+'</small></div>').join('')||'暂无记录'
}

const progressKeys=['rover.projects.1','rover.teacher.v2','rover.teacher.usb.v1']
function protectedHtml(html,file,mark){
 const saved={}
 for(const name of file==='prep.html'?progressKeys:file==='tools.html'?['rover.score.1']:[]){
  try{saved[name]=localStorage.getItem(name)}catch{}
 }
 const policy=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' blob:; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; worker-src blob:; base-uri 'none'; form-action 'none'">`
 const bridge=`<script>(()=>{const data=${JSON.stringify(saved).replaceAll('<','\\u003c')};
 window.courseProgress={getItem:k=>data[k]??null,setItem:(k,v)=>{data[k]=v;parent.postMessage({course:'progress',k,v},'*')}};
 const click=HTMLAnchorElement.prototype.click;
 HTMLAnchorElement.prototype.click=function(){if(this.download)parent.postMessage({course:'program'},'*');return click.call(this)};
 })()</script>`
 return '<!doctype html><meta charset="utf-8">'+policy+bridge+html.replace(/^<!doctype html>/i,'').replaceAll('localStorage.', 'window.courseProgress.')+overlay(mark)
}
window.addEventListener('message',e=>{
 if(e.origin!=='null'||e.source!==document.querySelector('iframe').contentWindow||el('view').hidden||!user)return
 const {course,k,v}=e.data||{}
 if(course==='progress'&&(el('caption').textContent==='教师指引'?progressKeys.includes(k):el('caption').textContent==='课堂工具'&&k==='rover.score.1')&&typeof v==='string'&&v.length<500000){
  try{JSON.parse(v);localStorage.setItem(k,v)}catch{}
 }
 if(course==='program'&&el('caption').textContent==='教师指引')logCourse('program','download').catch(()=>{})
})
function safeOutline(source){
 const t=document.createElement('template');t.innerHTML=source
 const box=document.createElement('section');box.className='box outline'
 for(const n of t.content.children){
  const child=document.createElement(['H2','H3','P','LI'].includes(n.tagName)?n.tagName:'p')
  child.textContent=n.textContent;box.append(child)
 }
 return box
}
let checking=false,lastOK=Date.now()
async function checkSession(){
 if(!user||checking||admin||document.hidden)return
 const uid=user.id
 checking=true
 try{
 const {data,error}=await db.rpc('rover_access')
 if(user?.id!==uid)return
 if(!error&&data===true){lastOK=Date.now();return}
 if(!error||Date.now()-lastOK>90000){
 approvedFor='';clearView();main.innerHTML=''
 await logout()
 }
 }finally{checking=false}
}
setInterval(checkSession,30000)
document.addEventListener('visibilitychange',checkSession)
async function refreshGuard(){
 const panel=el('guard')
 if(!admin||!panel)return
 const {data,error}=await db.rpc('rover_guard')
 if(!panel.isConnected)return
 if(error){panel.textContent='暂时无法获取授权信息';return}
 const latest=data.backup
 const alerts=data.alerts||[]
 panel.innerHTML='<h3>下载提醒 · 最近 7 天</h3><p>同一账号 10 分钟内请求下载 5 次及以上时显示。</p>'+ (alerts.map(r=>'<p style="color:#ffca83">'+esc(r.ref)+'　'+esc(r.n)+' 次 · '+date(r.at_time)+'</p>').join('')||'<small>暂无异常下载提醒</small>')+
 '<h3>自动备份</h3><p>'+(latest?.summary?.ok?'已校验 · '+date(latest.finished)+'<br>最近资料备份 · '+esc(latest.summary.materials):latest?.finished?'备份失败，请检查后台':latest&&Date.now()-Date.parse(latest.started)<180000?'备份中':'尚无完成记录，请检查后台')+'</p>'
 for(const row of document.querySelectorAll('[data-uid]')){
  const until=data.teachers?.[row.dataset.uid]
  row.querySelector('small').textContent='编号 '+row.dataset.uid.slice(0,8)+' · '+(!until?'长期有效':(Date.parse(until)<=Date.now()?'已过期 · ':'到期 · ')+date(until))
 }
}
setInterval(()=>{if(admin&&!document.hidden&&el('guard')){refreshGuard();showHistory()}},60000)
function teacherOptions(r){
 if(!r.uid)return ''
 return '<div data-uid="'+esc(r.uid)+'"><small></small><div class="line"><input aria-label="授权到期时间" type="datetime-local" style="max-width:240px"><button data-op="expiry">设置到期</button><button data-op="forever">长期有效</button><button data-op="kick">强制退出</button></div></div>'
}
async function updateTeacher(b,op){
 const row=b.closest('[data-uid]'),value=row.querySelector('input').value
 if(op==='expiry'&&!value){alert('请先选择到期日期和时间。');return}
 const expiry=op==='expiry'?new Date(value).toISOString():null
 if(!confirm('确认对 '+row.parentNode.querySelector('b').textContent+' 执行「'+b.textContent+'」'+(expiry?' '+date(expiry):'')+'？'))return
 b.disabled=true
 try{
 const {error}=await db.rpc('rover_guard',{op:op==='forever'?'expiry':op,teacher_id:row.dataset.uid,expiry})
 if(error)alert('未能更新，请刷新后重试。')
 else{await refreshGuard();if(op==='kick')alert('旧会话已失效。重新登录后可继续使用。')}
 }finally{b.disabled=false}
}
