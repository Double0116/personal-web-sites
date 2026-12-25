const isInvite=/[&#]type=(invite|recovery)(&|$)/.test(location.hash)
const el=id=>document.getElementById(id),main=el('main'),auth=el('auth'),db=supabase.createClient('https://jxccyjjnuhldjmmuducf.supabase.co','sb_publishable_7r6m4MS_LG03ty-PdTW2LA_5LBLsjcO',{auth:{storageKey:'doublelee-rover'}})
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const lessons=['基础编程','小车 v1.0','小车 v2.0'],missions=[
['让夜灯自己开关','光线值低于 60 时显示月亮，达到 60 时清屏。','画三块点阵，分别标上 59、60、61。哪一块会出现月亮？','只有 59。把门槛改成 61 后，60 也会显示月亮。'],
['纸上障碍赛','车头的超声波探头用回声估计距离。','在纸上画出 19 厘米、20 厘米和没有回声三种情况。哪一种允许小车继续行驶？','只有测到 20 厘米时允许继续。距离太近或没有有效读数都要先停下。'],
['把车带回黑线','左右两个探头分别观察地面，车轮的速度可以不同。','左探头看到黑线，右探头在白纸上。画出车头该转向哪边、哪个轮子该慢一点。','向左转，左轮慢一点。若前方同时出现近处障碍，应先停车。']]
let user,admin=false,signup=false,course=1,fromPage='home',url='',turn=0,target='home'
const paths=['M3 5Q8 3 12 6Q16 3 21 5V20Q16 18 12 21Q8 18 3 20Z M12 6V21','M9 15C11 7 16 3 21 3Q21 12 10 16Z M8 12H3L7 8H11 M12 16V21L16 17V13 M6 16L3 20 M8 18L6 21 M16 8h.1','M20 11a8 8 0 1 1-7-7 M14 6l4-4v4h4l-4 4h-4z M14 10l-4 4 M10 9a4 4 0 1 0 5 5']
const home='<div class="home"><div class="en">PLANETARY ROVER</div><h1>星球探测车</h1><p class="tag">开启你的星际探索之旅</p><div class="cards">'+['课前','课中','课后'].map((t,j)=>'<a class="card" style="--t:'+['#8ef2e1','#98caff','#d1b6ff'][j]+'" href="#'+['before','during','after'][j]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[j]+'"/></svg><i>0'+(j+1)+'</i><b>'+t+'</b><span>'+['教师备课','课堂教学','学生任务与教师交流'][j]+'</span><em>↗</em></a>').join('')+'</div></div>'
const back='<a class="back" href="#home">← 课程首页</a>'
function sign(to){target=to||location.hash.slice(1)||'home';mode(false);auth.showModal()}
function mode(b){signup=b;el('who').style.display=b?'block':'none';el('who').hidden=!b;el('nick').required=b;el('pass').minLength=b?8:1;el('pass').autocomplete=b?'new-password':'current-password';el('title').textContent=b?'注册教师账号':'教师登录';el('toggle').textContent=b?'已有账号，登录':'注册教师账号';el('send').textContent=b?'注册':'登录';el('notice').textContent=b?'账号用 4–30 位英文字母、数字或下划线，密码至少 8 位。无需邮箱，请记好账号与密码。':''}
el('toggle').onclick=()=>mode(!signup)
auth.onclose=()=>{el('pass').value='';if(!user&&!['after','home',''].includes(location.hash.slice(1)))location.hash='home'}
el('login').onsubmit=async e=>{
e.preventDefault();const loginName=el('mail').value.trim().toLowerCase()
const teacher=/^[a-z0-9_]{4,30}$/.test(loginName)
if(!teacher&&(signup||!loginName.includes('@'))){el('notice').textContent='请输入 4–30 位英文字母、数字或下划线。';return}
const credentials={email:teacher?loginName+'@teachers.doublelee.cn':loginName,password:el('pass').value}
if(signup&&!el('nick').value.trim())return
el('send').disabled=true;el('notice').textContent='请稍候…'
try{
const {data,error}=signup?await db.auth.signUp({...credentials,options:{data:{teacher_name:el('nick').value.trim()},emailRedirectTo:'https://doublelee.cn/'}}):await db.auth.signInWithPassword(credentials)
if(error){el('notice').textContent=error.status===429?'操作频繁，请稍后重试。':signup?'该账号可能已被使用，请更换账号或直接登录。':'请检查账号与密码。管理员请先接受邀请。';return}
if(!data.session){mode(false);el('notice').textContent='注册没有完成，请换一个账号或稍后再试。';return}
user=data.user;auth.close();location.hash=target;refresh()
}finally{el('send').disabled=false}}
function clearView(){el('view').hidden=true;document.querySelector('iframe').src='about:blank';if(url)URL.revokeObjectURL(url);url=''}
async function logout(){turn++;clearView();main.innerHTML='';await db.auth.signOut({scope:'local'});location.replace('/')}
async function refresh(){
const token=++turn;clearView()
const {data}=await db.auth.getSession()
if(token!==turn)return
user=data.session?.user;admin=false
if(user){const r=await db.rpc('rover_visit');if(token!==turn)return;admin=r.data===true
if(admin&&(isInvite||user.invited_at&&!user.user_metadata.password_ready)&&!el('passwordBox').open)el('passwordBox').showModal()}
el('account').innerHTML=user?(admin?'<a href="#admin">管理后台</a>':'')+'<small>'+esc(user.user_metadata.teacher_name||'教师')+'</small><button onclick="logout()">退出</button>':'<button onclick="sign()">教师登录</button>'
render()}
const button=(t,d)=>'<a class="link" href="#'+d+'">'+t+' ↗</a>'
async function resource(file,save=false){
let id=turn
const {data,error}=await db.storage.from('rover-private').download(file)
if(id!==turn)return
if(error){if(save)alert('下载失败，请重新登录或稍后重试。');else main.innerHTML=back+'<p>资源暂时无法读取，请确认登录状态后重试。</p>';return}
let blob=URL.createObjectURL(data.slice(0,data.size,file.endsWith('.html')?'text/html;charset=utf-8':'application/pdf'))
if(save){let a=document.createElement('a');a.href=blob;a.download='第一课详细教案.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(blob),60000);return}
url=blob;el('view').hidden=false;el('caption').textContent={'class.html':'互动课堂','plan.pdf':'详细教案','prep.html':'教师指引'}[file];document.querySelector('iframe').src=url}
function render(){
turn++;clearView();let page=location.hash.slice(1)||'home';if(page.startsWith('project=')||page.startsWith('lesson='))page='prep'
if(page==='home'){main.innerHTML=home;return}
if(page==='after'){after();return}
if(!user){main.innerHTML=home;sign(page);return}
if(page==='before')main.innerHTML=back+'<h2>课前 · 教师备课</h2><section class="box"><h2>教师操作指引</h2><p>三节课的程序、硬件接线、烧录步骤与常见问题</p>'+button('进入备课指引','prep')+'</section><section class="box"><h2>第一课 · 基础编程</h2><p>详细教案 · 150 分钟</p>'+button('在线阅读','plan')+'<button onclick="resource(\'plan.pdf\',true)">下载 PDF</button></section><p>第二、三课详细教案待补充</p>'
else if(page==='during')main.innerHTML=back+'<h2>课中 · 课堂教学</h2>'+lessons.map((n,j)=>'<section class="box"><h2>第 '+(j+1)+' 课 · '+n+'</h2>'+(j?'<p>PPT 和互动课堂待补充</p>':button('进入互动课堂','class')+'<p>课堂 PPT · PDF 待补充</p>')+'</section>').join('')
else if(['class','plan','prep'].includes(page)){fromPage=page==='class'?'during':'before';main.innerHTML=back+'<p>正在加载课程资料…</p>';resource(page==='plan'?'plan.pdf':page+'.html')}
else if(page==='admin'&&admin)people()
else location.hash='home'}
function after(){
let [title,tip,q,ans]=missions[course-1]
main.innerHTML=back+'<h2>课后 · 探索任务</h2><div class="line">'+lessons.map((x,j)=>'<button class="'+(j+1===course?'solid':'')+'" onclick="course='+(j+1)+';after()">第 '+(j+1)+' 课　'+x+'</button>').join('')+'</div><section class="box"><small>课后复习</small><h2>'+title+'</h2><p>'+tip+'</p><h3>动手试试</h3><p>'+q+'</p><details><summary class="gold">核对答案</summary><p>'+ans+'</p></details></section><section class="box"><h2>教师交流</h2><div id="board">'+(user?'正在读取留言…':'<p>学生免登录即可学习。教师登录后可查看和回复本课留言。</p><button onclick="sign()">教师登录</button>')+'</div></section>'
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
main.innerHTML=back+'<button style="margin-left:20px" onclick="document.getElementById(&quot;passwordBox&quot;).showModal()">设置管理员密码</button><h2>管理后台 · 教师登录记录</h2><p>每个登录会话记录一次，刷新页面不重复计数。</p>'+button('查看与处理留言','after')+(error?'无法读取记录':data.map(r=>'<div class="box"><b>'+esc(r.teacher||'教师')+'</b>　'+esc(r.mail?.replace(/@teachers[.]doublelee[.]cn$/,''))+'<p>首次 '+date(r.first_at)+'　最近 '+date(r.last_at)+'　共 '+r.total+' 次</p></div>').join(''))+'<details><summary>更新教师资料</summary><input type="file" multiple onchange="upload(this)"></details>'}
async function upload(input){for(let f of input.files){if(!['class.html','prep.html','plan.pdf'].includes(f.name))continue;let {error}=await db.storage.from('rover-private').upload(f.name,f,{upsert:true});alert(f.name+(error?' 上传失败':' 已保存'))}}
window.onhashchange=()=>{render();scrollTo(0,0)}
db.auth.onAuthStateChange(e=>{if(e==='SIGNED_OUT'){clearView();location.replace('/')}if(e==='SIGNED_IN'&&!user)setTimeout(refresh,0)})
window.onpageshow=e=>{if(e.persisted)refresh()};refresh()
