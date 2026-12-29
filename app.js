let isInvite=/[&#]type=(invite|recovery)(&|$)/.test(location.hash)
const el=id=>document.getElementById(id),main=el('main'),auth=el('auth'),db=supabase.createClient('https://jxccyjjnuhldjmmuducf.supabase.co','sb_publishable_7r6m4MS_LG03ty-PdTW2LA_5LBLsjcO',{auth:{storageKey:'doublelee-rover'}})
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const lessons=['基础编程','小车 v1.0','小车 v2.0'],missions=[
['让夜灯自己开关','光线值低于 60 时显示月亮，达到 60 时清屏。','画三块点阵，分别标上 59、60、61。哪一块会出现月亮？','只有 59。把门槛改成 61 后，60 也会显示月亮。'],
['纸上障碍赛','车头的超声波探头用回声估计距离。','在纸上画出 20 厘米、21 厘米和没有回声三种情况。哪一种允许小车继续行驶？','13 号程序仅在这三种情况中的 21 厘米允许继续。20 厘米及以内或没有有效回波都要停下。'],
['把车带回黑线','车底只有一个感光点。沿黑线左边缘行驶时，左白右黑。','感光点刚偏进黑线，读数变低。画出车头该转向哪边、哪个轮子该慢一点。','向左转，左轮慢一点。若前方同时出现近处障碍，应先停车。']]
let user,admin=false,signup=false,course=1,fromPage='home',url='',turn=0,target='home'
const home='<div class="home"><nav class="cards">'+['课前','课中','课后'].map((x,j)=>'<a class="card" href="#'+['before','during','after'][j]+'"><b>'+x+'</b><span>'+['教师备课','课堂教学','教师交流'][j]+'</span></a>').join('')+'</nav></div>'
const back='<a class="back" href="#home">← 课程首页</a>'
function sign(to){target=to||location.hash.slice(1)||'home';mode(false);auth.showModal()}
function mode(b){signup=b;el('enroll').style.display=b?'block':'none';el('ticket').required=b;el('mail').placeholder=b?'4–30 位字母、数字或下划线':'教师账号或管理员邮箱';el('who').style.display=b?'block':'none';el('who').hidden=!b;el('nick').required=b;el('pass').minLength=b?8:1;el('pass').autocomplete=b?'new-password':'current-password';el('title').textContent=b?'注册教师账号':'教师登录';el('toggle').textContent=b?'已有账号，登录':'注册教师账号';el('send').textContent=b?'注册':'登录';el('notice').textContent=b?'每个邀请码只能使用一次。密码至少 8 位，请妥善保存。':''}
el('toggle').onclick=()=>mode(!signup)
auth.onclose=()=>{el('pass').value='';if(!user&&!['after','home',''].includes(location.hash.slice(1)))location.hash='home'}
el('login').onsubmit=async e=>{
e.preventDefault();const loginName=el('mail').value.trim().toLowerCase()
const valid=/^[a-z0-9_]{4,30}$/.test(loginName)
if(!valid&&(signup||!loginName.includes('@'))){el('notice').textContent='请输入 4–30 位英文字母、数字或下划线。';return}
const credentials={email:valid?loginName+'@teachers.doublelee.cn':loginName,password:el('pass').value}
if(signup&&!el('nick').value.trim())return
el('send').disabled=true;el('notice').textContent='请稍候…'
try{
if(signup){
let code=el('ticket').value.toLowerCase().trim()
if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(code)){el('notice').textContent='请粘贴完整的邀请码。';return}
const r=await db.functions.invoke('rover-register',{body:{account:loginName,name:el('nick').value.trim(),password:credentials.password,code}})
if(r.error||!r.data?.ok){el('notice').textContent=r.error?.context?.status===409?'请检查邀请码是否有效，或更换已被使用的账号。':'注册未完成，请检查网络或稍后再试。';return}
el('ticket').value='';mode(false)
}
const {data,error}=await db.auth.signInWithPassword(credentials)
if(error||!data.session){el('notice').textContent='请核对账号和密码。管理员请先接受邀请。';return}
user=data.user;auth.close();location.hash=target;refresh()
}catch{el('notice').textContent='网络连接失败，请稍后重试。'}finally{el('send').disabled=false}}
function clearView(){el('videoMark').innerHTML='';el('offline').onclick=null;document.querySelector('iframe').onload=null;let player=el('demo');player.pause();player.removeAttribute('src');player.load();player.hidden=true;el('offline').hidden=true;el('offline').removeAttribute('href');document.querySelector('iframe').hidden=false;el('view').hidden=true;const old=document.querySelector('iframe'),fresh=old.cloneNode(false);fresh.removeAttribute('src');old.replaceWith(fresh);if(url)URL.revokeObjectURL(url);url=''}
async function logout(){turn++;clearView();main.innerHTML='';await db.auth.signOut({scope:'local'});location.replace('/')}
async function refresh(){
const token=++turn;clearView()
const {data}=await db.auth.getSession()
if(token!==turn)return
user=data.session?.user;admin=false
if(user){const r=await db.rpc('rover_visit');if(token!==turn)return;if(r.error){if(r.error.message.includes('Access denied')){alert('登录已失效、授权已到期或账号已停用，请联系管理员。');return logout()}main.innerHTML=back+'<p>暂时无法检查登录状态，请刷新重试。</p>';return}lastOK=Date.now();admin=r.data===true
if(admin&&(isInvite||!user.user_metadata.password_ready)&&!el('passwordBox').open)el('passwordBox').showModal()}
el('account').innerHTML=user?(admin?'<a href="#admin">管理后台</a>':'')+'<small>'+esc(user.user_metadata.teacher_name||'教师')+'</small><button onclick="logout()">退出</button>':'<button onclick="sign()">教师登录</button>'
render()}
const button=(t,d)=>'<a class="link" href="#'+d+'">'+t+' ↗</a>'
const assemblyFiles={
 starter:['starter.pdf','零基础教师指南','before'],ready:['ready.pdf','开课准备六页','before'],check:['check.pdf','实车联调记录','before'],
 plan2:['plan2.pdf','第二课详细教案','plans'],plan3:['plan3.pdf','第三课详细教案','plans'],
 slides1:['slides1.pdf','第一课课件','during'],slides2:['slides2.pdf','第二课课件','during'],slides3:['slides3.pdf','第三课课件','during'],
 class2:['class2.html','第二课互动课堂','during'],class3:['class3.html','第三课互动课堂','during'],tools:['tools.html','课堂工具','during'],
 manual:['assembly.pdf','搭建手册','before'],
 parts:['parts.pdf','装配爆炸图','before'],
 model:['model.html','互动爆炸图','during'],
 demo:['rover.mp4','拆装视频','during']
}
const assemblyCards=where=>'<section class="assembly"><h3>星球探测车 V2.0　·　'+(where==='before'?'搭建资料':'课堂演示')+'</h3><div class="choices">'+(where==='before'?'<a href="#atlas"><b>积木零件图鉴</b><small>按部位清点 · 放大看实拍</small></a>':'')+Object.entries(assemblyFiles).filter(([k,f])=>['manual','parts','model','demo'].includes(k)&&f[2]===where).map(([route,[file,title]])=>'<a href="#'+route+'"><b>'+title+'</b><small>'+({manual:'实拍搭建步骤与接线',parts:'部件编号与安装位置',model:'点击高亮 · 拖动旋转与拆装',demo:'整车展开与合拢'})[route]+'</small></a>').join('')+'</div></section>'
async function resource(file,save=false,atlas=false,filename=null){
let id=turn
try{
if(!user||user.id!==approvedFor)return
const guide=file==='prep.html'||file==='outline'
const pdf=file.endsWith('.pdf')
if(!pdf&&(!await logCourse(file,save?'download':'open')||id!==turn))return
let {data,error}=pdf?await db.functions.invoke('rover-protect',{body:{doc:file,intent:save?'download':'open'}}):await db.storage.from('rover-private').download(guide?'guide-v27.html':file)
if(id!==turn)return
if(error||pdf&&(!(data instanceof Blob)||!data.type.startsWith('application/pdf'))){if(save)alert('下载失败，请重新登录或稍后重试。');else main.innerHTML=back+'<p>资源暂时无法读取，请确认登录状态后重试。</p>';return}
const mark=pdf?null:stamp()
if(guide){
 const html=await data.text(),tag='<template id="course-outline">',pos=html.lastIndexOf(tag)
 if(id!==turn)return
 if(pos<0)throw Error('guide')
 if(file==='outline'){
  main.innerHTML='<a class="back" href="#plans">← 教案</a>'+overlay(mark)
  main.append(safeOutline(html.slice(pos+tag.length,html.lastIndexOf('</template>'))))
  return
 }
 data=new Blob([html.slice(0,pos)])
}
if(atlas){
 const raw=await data.text(),tag='<!--rover-atlas-v1:',pos=raw.lastIndexOf(tag)
 if(id!==turn)return
 if(pos<0){
  main.innerHTML='<a class="back" href="#before">← 返回课前</a><h2>积木零件图鉴</h2><p>新版图鉴尚未同步，可先查看现有装配资料。</p><div class="choices"><a href="#parts">装配爆炸图</a><a href="#model">互动爆炸图</a></div>'
  return
 }
 const encoded=raw.slice(pos+tag.length,raw.indexOf('-->',pos))
 data=new Blob([Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))])
}
const extension=file.split('.').pop()

if(extension==='html')data=new Blob([protectedHtml(await data.text(),file,mark)])
if(id!==turn)return
const title=atlas?'积木零件图鉴':Object.values(assemblyFiles).find(f=>f[0]===file)?.[1]||{'class.html':'互动课堂','plan.pdf':'详细教案','prep.html':'教师指引'}[file]
const mime={html:'text/html;charset=utf-8',pdf:'application/pdf',mp4:'video/mp4'}[extension]
let blob=URL.createObjectURL(data.slice(0,data.size,mime))
if(save){let a=document.createElement('a');a.href=blob;a.download=(filename||title)+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(blob),60000);return}
url=blob
el('view').hidden=false
el('caption').textContent=title
let link=el('offline')
if(atlas){
 link.href='#parts'
 link.textContent='下载图鉴及爆炸图 PDF'
 link.hidden=false
 link.onclick=e=>{e.preventDefault();resource('parts.pdf',true,false,'积木零件图鉴与装配爆炸图')}
}else if(!['class2.html','class3.html','tools.html'].includes(file)&&Object.values(assemblyFiles).some(f=>f[0]===file)){
 link.onclick=async e=>{
  e.preventDefault()
  try{if(pdf)return await resource(file,true);if(await logCourse(file,'download')&&id===turn){const a=document.createElement('a');a.href=blob;a.download=link.download;a.click()}}
  catch{alert('下载请求失败，请稍后重试。')}
 }
 link.href=blob;link.download='星球探测车V2.0-'+title+'.'+extension
 link.textContent='下载 '+extension.toUpperCase();link.hidden=false
}
if(extension==='mp4'){
 document.querySelector('iframe').hidden=true
 el('videoMark').innerHTML=overlay(mark);let video=el('demo');video.hidden=false;video.src=url
 video.play().catch(()=>{})
}else{
 const frame=document.querySelector('iframe')
 if(extension==='html')frame.setAttribute('sandbox','allow-scripts allow-downloads allow-popups allow-popups-to-escape-sandbox allow-modals')
 else frame.removeAttribute('sandbox')
 frame.src=url
}
}catch{if(id===turn){if(save)alert('暂时无法下载，请稍后重试。');else main.innerHTML=back+'<p>资料加载失败，请刷新重试或联系管理员。</p>'}}
}
function render(){
if(location.hash==='#terms'){turn++;clearView();document.body.classList.remove('landing');main.innerHTML=back+'<section class="box">'+useNotice+'</section>';return}
turn++;clearView();let page=location.hash.slice(1)||'home';if(page.startsWith('project=')||page.startsWith('lesson='))page='prep'
document.body.classList.toggle('landing',page==='home'||!user&&page!=='after');if(page==='home'){main.innerHTML=home;return}
if(page==='after'){after();return}
if(!user){main.innerHTML=home;sign(page);return}
if(page!=='admin'&&approvedFor!==user.id){permission(turn);return}
if(page==='before')main.innerHTML=back+'<h2>课前</h2><div class="choices"><a href="#prep">教师备课指引</a><a href="#starter">零基础教师指南</a><a href="#ready">开课准备 <small>清单 · 分工 · 评价 · 证书</small></a><a href="#check">实车联调记录</a><a href="#plans">教案</a></div>'+assemblyCards('before')+'<a href="#terms">© doublelee.cn · 教师资料使用须知</a>'
else if(page==='plans')main.innerHTML='<a class="back" href="#before">← 课前</a><h2>教案</h2><div class="choices"><a href="#outline">课程大纲</a><a href="#plan">第一课 <small>基础编程</small></a><a href="#plan2">第二课 <small>搭建与遇障停车</small></a><a href="#plan3">第三课 <small>单探头巡线与采样</small></a></div><button style="margin-top:18px" onclick="resource(&quot;plan.pdf&quot;,true)">下载第一课 PDF</button>'
else if(page==='outline'){main.innerHTML=back+'<p>正在加载课程大纲…</p>';resource('outline')}
else if(page==='during')main.innerHTML=back+'<h2>课中</h2><a class="back" href="#tools">课堂工具　计时与小组评分</a>'+assemblyCards('during')+'<div class="teach">'+lessons.map((n,j)=>'<div><b>第 '+(j+1)+' 课　'+n+'</b><a href="#slides'+(j+1)+'">课件 PDF</a><a href="#class'+(j?j+1:'')+'">互动课堂</a>'+(j===2?'<small>单探头沿边巡线 · 整车待联调，先用网页推演</small>':'')+'</div>').join('')+'</div>'
else if(page==='atlas'){
 fromPage='before'
 main.innerHTML='<a class="back" href="#before">← 返回课前</a><p>正在读取积木零件图鉴…</p>'
 resource('model.html',false,true)
}
else if(Object.hasOwn(assemblyFiles,page)){
 const [file,title,parent]=assemblyFiles[page];fromPage=parent
 main.innerHTML='<a class="back" href="#'+parent+'">← 返回课程</a><p>正在加载'+title+'…</p>'
 resource(file)
}
else if(['class','plan','prep'].includes(page)){fromPage=page==='class'?'during':page==='plan'?'plans':'before';main.innerHTML=back+'<p>正在加载课程资料…</p>';resource(page==='plan'?'plan.pdf':page+'.html')}
else if(page==='admin'&&admin)people()
else location.hash='home'}
function after(){
let [title,tip,q,ans]=missions[course-1]
main.innerHTML=back+'<h2>课后 · 探索任务</h2><div class="line">'+lessons.map((x,j)=>'<button class="'+(j+1===course?'solid':'')+'" onclick="course='+(j+1)+';after()">第 '+(j+1)+' 课　'+x+'</button>').join('')+'</div><section class="box"><div class="line"><a class="back" href="worksheets/task'+course+'.pdf?v=edge4" download>本课任务单 PDF</a><a class="back" href="worksheets/all.pdf?v=edge4" download>三课合印 PDF</a></div><small>课后复习</small><h2>'+title+'</h2><p>'+tip+'</p><h3>动手试试</h3><p>'+q+'</p><details><summary class="gold">核对答案</summary><p>'+ans+'</p></details></section><section class="box"><h2>教师交流</h2><div id="board">'+(user?'正在读取留言…':'<p>学生免登录即可学习。教师登录后可查看和回复本课留言。</p><button onclick="sign()">教师登录</button>')+'</div></section>'
if(user)board()}
const date=t=>new Date(t).toLocaleString('zh-CN')
const form=n=>'<form onsubmit="post(event,'+n+')"><textarea name="body" required maxlength="1200" placeholder="向教师们分享问题或想法，请勿填写学生个人信息"></textarea><button class="solid">'+(n?'回复':'发表留言')+'</button></form>'
function post(e,n){e.preventDefault();let message=e.target.elements.body.value.trim();if(message){e.target.querySelector('button').disabled=true;board({message,reply_to:n},e.target)}}
async function board(opts={},formEl){
const box=el('board'),{data,error}=await db.rpc('rover_board',{course,...opts})
if(!box.isConnected)return
if(error){if(formEl){formEl.querySelector('button').disabled=false;alert('未发表，请稍后重试。')}else box.textContent='无法读取留言，请稍后重试。';return}
let line=r=>'<small>'+esc(r.teacher)+' · '+date(r.posted)+'</small><p>'+esc(r.content)+'</p>'
box.innerHTML=form(null)+(data.length?'':'<p>本课还没有留言。</p>')+data.filter(r=>!r.topic).map(r=>'<div class="post">'+(r.done?'✓ 已解决　':'')+line(r)+data.filter(a=>a.topic===r.num).reverse().map(a=>'<aside>'+line(a)+'</aside>').join('')+'<details><summary>回复</summary>'+form(r.num)+'</details>'+(admin?'<button onclick="board({resolve_id:'+r.num+'})">'+(r.done?'重新打开':'标记已解决')+'</button>':'')+'</div>').join('')}
async function people(){
let id=turn;let {data,error}=await db.rpc('rover_people');if(id!==turn)return
main.innerHTML=back+'<button style="margin-left:20px" onclick="document.getElementById(&quot;passwordBox&quot;).showModal()">设置管理员密码</button><h2>管理后台</h2><section class="box" id="guard">正在检查授权与备份…</section><section id="codes" class="box">读取邀请码…</section><details class="box"><summary>资料访问与下载请求 · 最近 250 条</summary><div id="events"></div></details><h2>教师登录记录</h2><p>每个登录会话记录一次，刷新页面不重复计数。</p>'+button('查看与处理留言','after')+(error?'无法读取记录':data.map(r=>'<div class="box"><b>'+esc(r.teacher||'教师')+'</b>　'+esc(r.mail.replace('@teachers.doublelee.cn',''))+'<p>首次 '+date(r.first_at)+'　最近 '+date(r.last_at)+'　共 '+r.total+' 次</p></div>').join(''))+'<details><summary>更新教师资料</summary><p>新版图鉴与互动爆炸图共用 model.html，打印版合并在 parts.pdf 中。更新图鉴时请同时选择这两个文件。</p><input type="file" multiple onchange="upload(this)"><p id="uploadState" role="status"></p></details>';codes();showHistory()}
async function upload(input){
 if(!admin)return
 let status=el('uploadState'),messages=[]
 input.disabled=true
 for(let f of Array.from(input.files).sort((a,b)=>Number(a.name==='model.html')-Number(b.name==='model.html'))){
  if(f.name==='model.html'&&messages.some(m=>m.startsWith('parts.pdf 上传失败'))){messages.push('打印版上传失败，暂缓更新图鉴');continue}
  if(!['class.html','guide-v27.html','plan.pdf',...Object.values(assemblyFiles).map(x=>x[0])].includes(f.name)){messages.push(f.name+' 文件名不匹配');continue}
  status.textContent=messages.join(' · ')+' 正在上传 '+f.name
  try{
   let {error}=await db.storage.from('rover-private').upload(f.name,f,{upsert:true,cacheControl:'60'})
   messages.push(f.name+(error?' 上传失败 '+error.message:' 已保存'))
  }catch{messages.push(f.name+' 上传失败')}
 }
 status.textContent=messages.join(' · ');input.disabled=false;input.value=''
}
window.onhashchange=()=>{render();scrollTo(0,0)}
db.auth.onAuthStateChange(e=>{if(e==='SIGNED_OUT'){clearView();location.replace('/')}if(e==='SIGNED_IN'&&!user)setTimeout(refresh,0)})
window.onpageshow=e=>{if(e.persisted)refresh()};refresh()
async function codes(op='list',token=null){
 const box=el('codes');if(!admin||!box)return
 if(['off','on'].includes(op)&&!confirm(op==='on'?'重新启用该教师账号？':'确认停用账号或作废此邀请码？'))return
 box.querySelectorAll('button').forEach(b=>b.disabled=true)
 const {data,error}=await db.rpc('rover_codes',{op,token})
 if(!box.isConnected)return
 if(error){box.innerHTML='无法读取邀请码。<button onclick="codes()">重试</button>';return}
 box.innerHTML='<div class="line"><h2>教师邀请</h2><button class="solid" data-op="new">生成邀请码</button></div><p>每个邀请码可注册一位教师，7 天内有效。请单独发送给对应教师。</p>'+data.map(r=>{
 let expired=Date.parse(r.expires)<=Date.now(),a=r.uid?'<b>'+esc(r.teacher)+' · '+esc(r.account)+'</b>　'+(r.active?'已注册':'已停用'):!r.active?'已作废':expired?'已过期':'<code>'+esc(r.code)+'</code><button data-op="copy">复制</button><small>有效期至 '+date(r.expires)+'</small>'
 return '<div class="post" data-id="'+esc(r.code)+'">'+a+teacherOptions(r)+(r.uid||!expired&&r.active?'<button data-op="'+(r.active?'off':'on')+'">'+(r.uid?r.active?'停用':'启用':'作废')+'</button>':'')+'</div>'
 }).join('')
 refreshGuard()
 box.onclick=async e=>{let op=e.target.dataset.op,t=e.target.parentNode.dataset.id;if(!op)return;if(['expiry','forever','kick'].includes(op))return updateTeacher(e.target,op);if(op==='copy'){try{await navigator.clipboard.writeText(t);e.target.textContent='已复制'}catch{prompt('请复制邀请码',t)}}else codes(op,t)}
}
const pwBox=el('passwordBox'),pwForm=el('passwordForm'),pwStatus=el('passwordMsg')
pwBox.addEventListener('close',()=>{pwForm.reset();pwStatus.textContent=''})
pwBox.addEventListener('cancel',e=>{if(pwForm.querySelector('button').disabled)e.preventDefault()})
pwForm.onsubmit=async e=>{
 e.preventDefault()
 const btn=pwForm.querySelector('button')
 if(btn.disabled)return
 if(!admin||!user){pwStatus.textContent='请重新登录管理员账号。';return}
 btn.disabled=true
 pwStatus.textContent='正在保存…'
 try{
  const {data,error}=await db.auth.updateUser({password:el('newPassword').value,data:{password_ready:true}})
  if(error){
   pwStatus.textContent=({same_password:'请使用与当前密码不同的新密码。',weak_password:'密码强度不足，请组合使用字母、数字和符号。',reauthentication_needed:'请重新登录管理员账号后再修改。'})[error.code]||'没有保存成功，请检查登录状态后重试。'
   return
  }
  if(!data?.user?.user_metadata?.password_ready){pwStatus.textContent='未能确认保存结果，请刷新后重试。';return}
  user=data.user
  isInvite=false
  pwBox.close()
  history.replaceState(null,'',location.pathname+'#home')
  render()
  window.scrollTo(0,0)
 }catch{pwStatus.textContent='网络连接异常，未能确认保存结果，请稍后重试。'}
 finally{btn.disabled=false}
}
