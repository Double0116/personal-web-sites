const outline="<h2>课程总大纲</h2><p>学情：小学 3–6 年级，零编程基础。20 余人，三人一组，主讲一人、助教一人。三节课各 150 分钟，含 10 分钟休息，共 7.5 小时。使用 Microsoft MakeCode、micro:bit V2 和搭载 Super:bit 2.0 的亚博 Superkit。</p><h2>第 1 课｜基础编程</h2><p>开场展示最终的 Superkit 小车 v2.0。请孩子看它沿黑线走、遇障停车、换灯色，以及在模拟基地舱停稳后读温湿度。样车实测前，用成品示意和离线网页说明这些动作。「如果咱们也要做这台车，需要怎么做呢」</p><p>15  分钟　 看最终成品。 请学生指出两只车轮、车头探头、车底巡线探头和车尾温湿度模块。用「这些都是什么，有什么作用」引出这一课。 </p><p>25  分钟　 认识 MakeCode、模拟器和点阵。 投影打开编辑器，指认积木区、程序区和模拟器。对照手里的 micro:bit，认识 A、B 键和 5×5 点阵。演示「当按下 A，显示图案」，请学生指出按键、程序指令和点阵反馈。 </p><p>25  分钟　 认识事件、顺序、循环和条件。 打开「顺序和循环」网页，跟着流程图看倒数和闪灯，解释程序从哪儿开始、哪几步会重复。用一句「如果前面太近，就停车」引出条件判断。主讲展示对应代码，学生观察、预测和解释。 </p><p>10  分钟　 休息。 </p><p>10  分钟　 光线感知｜自动夜灯。 用「光线和条件」网页拖动亮度，再遮住 micro:bit 比较读数。看代码里的「读取光线」「如果小于设定值，就显示月亮」。它是板载功能，直接使用。 </p><p>7  分钟　 加速度计｜手机横竖屏。 展示「当向左倾斜／向右倾斜」的积木，转动实体板，大家看点阵箭头怎么变。它是板载功能，直接使用。 </p><p>7  分钟　 指南针｜户外找方向。 展示「读取指南针方向」积木。缓慢转动课前校准好的板子，看朝向读数变化。它是板载功能，直接使用。 </p><p>6  分钟　 麦克风｜声控灯。 对照安静和拍手两种情况，看「读取声音大小」「如果声音够大，就亮灯」如何关联到点阵反馈。它是板载功能，直接使用。 </p><p>15  分钟　 超声波｜倒车雷达。 看实物上的两个探头，讲发声和听回音能帮车估算距离。接口卡指明 TRIG 接 P1、ECHO 接 P2。打开「距离和动作」网页，对照近障、远处有回音和没收到回音，找到代码中「读距离」和「满足停车条件」的积木。 </p><p>10  分钟　 双路巡线｜沿地面标线走的搬运车。 看黑胶带和白底如何给左右探头不同读数，展示代码怎样分别读两个探头。指认左接 P13、右接 P14。让孩子猜车偏离标线时，程序可以怎么调整左右轮。 </p><p>10  分钟　 温湿度｜家用温湿度计。 看 DHT11 实物和示例读数，分清温度与相对湿度。指认数据接 P0，展示「读取温度／湿度」代码。说明小车停在模拟基地舱再读取这两个数。 </p><p>10  分钟　 回看最终小车。 请学生各挑一个动作，说明「用哪个传感器，接哪个口，程序拿到数据后做什么」。板载功能说清直接使用。下节课从搭车和让它遇障停车开始。 </p><p>第一课以主讲演示、全班观察和预测为主。课件展示对应的 MakeCode 方块。</p><h2>第 2 课｜正式搭建 · 小车 v1.0</h2><p>「上节课我们认识了 MakeCode、点阵和传感器。这节课拿上积木和电机，正式把小车搭出来。」</p><p>15  分钟　 看 Superkit 爆炸视图，找到积木底架、左右轮、电机和车头探头。主讲把正在讲的零件举起来，让学生对照图认一遍。 </p><p>45  分钟　 三人分工搭车架、组轮轴、装电机，固定主控和车头超声波探头。用手转转车轮，看看有没有蹭到车架。 </p><p>10  分钟　 休息。 </p><p>20  分钟　 照接口卡插 M1、M2 和超声波。后通电架空检查车轮方向。用纸板演示近、远读数。 </p><p>35  分钟　 在 MakeCode 写出「按 A 出发」「一直量距离」「太近或测不到就停车」。低速试跑。 </p><p>25  分钟　 各组演示 v1.0，把卡轮、探头歪了或停得太晚的问题处理好。把程序存成「组名-v1.0」，给小车贴上组名，留到下一课。 </p><p>下课过关　能按 A 低速出发，遇到近障或读不到有效距离会停车。</p><h2>第 3 课｜升级小车 · 小车 v2.0 与自主发挥</h2><p>「上节课小车已经能跑能动。这节课我们继续升级。」</p><p>阶段  分钟　 分钟 　 课堂活动 </p><p>升级 v2.0  分钟　 10 　 取出小车，复查 v1.0 的出发和停车。复制一份程序，命名为 v2.0。 </p><p>升级 v2.0  分钟　 30 　 巡线。 用双路探头看黑线和白底，知道偏离路线后怎样调整左右轮。低速沿线跑，在路上放纸板，确认超声波会让车优先停车。 </p><p>升级 v2.0  分钟　 15 　 RGB 灯光。 让行驶和停车显示不同颜色。让同伴只看灯色，猜车正在做什么。 </p><p>升级 v2.0  分钟　 20 　 温湿度。 模拟小车到达基地舱，停车后按 B，读出温度和相对湿度。器材不足时按组轮用。 </p><p>休息  分钟　 10 　 </p><p>自主发挥  分钟　 45 　 用 10 分钟商量任务、要怎么做。用 25 分钟改一处并测试，用最后 10 分钟整理程序。 </p><p>展示  分钟　 20 　 各组轮流跑给同伴看，汇报自己做了什么。 </p><p>自主任务可以是「钻进暗区开车灯」「到基地舱后换灯色并播报温湿度」「过弯时调慢一点」。可以由教师提供思路，也可以由小组自己出，与小车无关。</p>"
let isInvite=/[&#]type=(invite|recovery)(&|$)/.test(location.hash)
const el=id=>document.getElementById(id),main=el('main'),auth=el('auth'),db=supabase.createClient('https://jxccyjjnuhldjmmuducf.supabase.co','sb_publishable_7r6m4MS_LG03ty-PdTW2LA_5LBLsjcO',{auth:{storageKey:'doublelee-rover'}})
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const lessons=['基础编程','小车 v1.0','小车 v2.0'],missions=[
['让夜灯自己开关','光线值低于 60 时显示月亮，达到 60 时清屏。','画三块点阵，分别标上 59、60、61。哪一块会出现月亮？','只有 59。把门槛改成 61 后，60 也会显示月亮。'],
['纸上障碍赛','车头的超声波探头用回声估计距离。','在纸上画出 19 厘米、20 厘米和没有回声三种情况。哪一种允许小车继续行驶？','只有测到 20 厘米时允许继续。距离太近或没有有效读数都要先停下。'],
['把车带回黑线','左右两个探头分别观察地面，车轮的速度可以不同。','左探头看到黑线，右探头在白纸上。画出车头该转向哪边、哪个轮子该慢一点。','向左转，左轮慢一点。若前方同时出现近处障碍，应先停车。']]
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
function clearView(){el('view').hidden=true;document.querySelector('iframe').src='about:blank';if(url)URL.revokeObjectURL(url);url=''}
async function logout(){turn++;clearView();main.innerHTML='';await db.auth.signOut({scope:'local'});location.replace('/')}
async function refresh(){
const token=++turn;clearView()
const {data}=await db.auth.getSession()
if(token!==turn)return
user=data.session?.user;admin=false
if(user){const r=await db.rpc('rover_visit');if(token!==turn)return;if(r.error){if(r.error.message.includes('Access denied')){alert('账号已停用或尚未获得课程权限，请联系管理员。');return logout()}main.innerHTML=back+'<p>暂时无法检查登录状态，请刷新重试。</p>';return}admin=r.data===true
if(admin&&(isInvite||!user.user_metadata.password_ready)&&!el('passwordBox').open)el('passwordBox').showModal()}
el('account').innerHTML=user?(admin?'<a href="#admin">管理后台</a>':'')+'<small>'+esc(user.user_metadata.teacher_name||'教师')+'</small><button onclick="logout()">退出</button>':'<button onclick="sign()">教师登录</button>'
render()}
const button=(t,d)=>'<a class="link" href="#'+d+'">'+t+' ↗</a>'
async function resource(file,save=false){
let id=turn
let {data,error}=await db.storage.from('rover-private').download(file)
if(id!==turn)return
if(error){if(save)alert('下载失败，请重新登录或稍后重试。');else main.innerHTML=back+'<p>资源暂时无法读取，请确认登录状态后重试。</p>';return}
if(file==='prep.html'){data=new Blob([patchGuide(await data.text())]);if(id!==turn)return}
let blob=URL.createObjectURL(data.slice(0,data.size,file.endsWith('.html')?'text/html;charset=utf-8':'application/pdf'))
if(save){let a=document.createElement('a');a.href=blob;a.download='第一课详细教案.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(blob),60000);return}
url=blob;el('view').hidden=false;el('caption').textContent={'class.html':'互动课堂','plan.pdf':'详细教案','prep.html':'教师指引'}[file];document.querySelector('iframe').src=url}
function render(){
turn++;clearView();let page=location.hash.slice(1)||'home';if(page.startsWith('project=')||page.startsWith('lesson='))page='prep'
document.body.classList.toggle('landing',page==='home'||!user&&page!=='after');if(page==='home'){main.innerHTML=home;return}
if(page==='after'){after();return}
if(!user){main.innerHTML=home;sign(page);return}
if(page==='before')main.innerHTML=back+'<h2>课前</h2><div class="choices"><a href="#prep">备课</a><a href="#plans">教案</a></div>'
else if(page==='plans')main.innerHTML='<a class="back" href="#before">← 课前</a><h2>教案</h2><div class="choices"><a href="#outline">课程大纲</a><a href="#plan">第一课 <small>基础编程</small></a><div>第二课 <small>待补充</small></div><div>第三课 <small>待补充</small></div></div><button style="margin-top:18px" onclick="resource(&quot;plan.pdf&quot;,true)">下载第一课 PDF</button>'
else if(page==='outline')main.innerHTML='<a class="back" href="#plans">← 教案</a><section class="box outline">'+outline+'</section>'
else if(page==='during')main.innerHTML=back+'<h2>课中</h2><div class="teach">'+lessons.map((n,j)=>'<div><b>第 '+(j+1)+' 课　'+n+'</b><small>PPT 待补充</small>'+(j?'<small>互动课堂待补充</small>':'<a href="#class">进入互动课堂</a>')+'</div>').join('')+'</div>'
else if(['class','plan','prep'].includes(page)){fromPage=page==='class'?'during':page==='plan'?'plans':'before';main.innerHTML=back+'<p>正在加载课程资料…</p>';resource(page==='plan'?'plan.pdf':page+'.html')}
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
main.innerHTML=back+'<button style="margin-left:20px" onclick="document.getElementById(&quot;passwordBox&quot;).showModal()">设置管理员密码</button><h2>管理后台</h2><section id="codes" class="box">读取邀请码…</section><h2>教师登录记录</h2><p>每个登录会话记录一次，刷新页面不重复计数。</p>'+button('查看与处理留言','after')+(error?'无法读取记录':data.map(r=>'<div class="box"><b>'+esc(r.teacher||'教师')+'</b>　'+esc(r.mail.replace('@teachers.doublelee.cn',''))+'<p>首次 '+date(r.first_at)+'　最近 '+date(r.last_at)+'　共 '+r.total+' 次</p></div>').join(''))+'<details><summary>更新教师资料</summary><input type="file" multiple onchange="upload(this)"></details>';codes()}
async function upload(input){for(let f of input.files){if(!['class.html','prep.html','plan.pdf'].includes(f.name))continue;let {error}=await db.storage.from('rover-private').upload(f.name,f,{upsert:true});alert(f.name+(error?' 上传失败':' 已保存'))}}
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
 return '<div class="post" data-id="'+esc(r.code)+'">'+a+(r.uid||!expired&&r.active?'<button data-op="'+(r.active?'off':'on')+'">'+(r.uid?r.active?'停用':'启用':'作废')+'</button>':'')+'</div>'
 }).join('')
 box.onclick=async e=>{let op=e.target.dataset.op,t=e.target.parentNode.dataset.id;if(!op)return;if(op==='copy'){try{await navigator.clipboard.writeText(t);e.target.textContent='已复制'}catch{prompt('请复制邀请码',t)}}else codes(op,t)}
}
function patchGuide(s){
 const fixes=`<details class="trouble"><summary>结果和预期不同？</summary>
<h3>两路一直是 0</h3><p>两边都在黑线上时，0 和 0 正常。先把两个内侧探头都移到白纸上，保持水平、靠近纸面，再分别滑过黑线。观察蓝灯是否随黑白切换。</p>
<p>灯不变时，先调整探头高度，避开强光，再断电检查电源和地线。灯会变但读数不变时，断电核对黑线、绿线接的是 P13、P14 的信号针，别插到同排的 GND。重新烧录 09 再试。</p>
<h3>一直是 1，或只有一路变化</h3><p>用不反光的黑胶带逐个遮到内侧探头下方。若某一路无反应，断电检查该路插头是否松动、是否误接外侧输出。</p>
<h3>左右相反，或黑白颠倒</h3><p>只移左侧黑线时应只有 left 变化。若是 right 变化，先核对车头方向，再断电交换两根信号线。若白底稳定为 0、黑线稳定为 1，请记录实际值，调整巡线程序的黑白判断，切勿交换电源线。</p>
<h3>没有曲线</h3><p>确认使用 USB 数据线，重新配对并烧录 09。点「Show data 设备」，确认没有暂停，等几秒看 left 和 right 是否刷新。</p></details>`
 const steps=[
 ['找扩展入口','在「方块」编辑器的工具栏里找到灰色加号「扩展」。如果已经有橙色 DHT11/DHT22，直接跳到第 4 步。'],
 ['粘贴地址','点「扩展」，复制下方完整地址，粘贴到页面顶部的搜索框，按回车。<br><code style="overflow-wrap:anywhere;user-select:all">https://github.com/alankrantas/pxt-DHT11_DHT22</code>'],
 ['选中传感器','找到带蓝、白两个传感器的 DHT11_DHT22 卡片，点图片添加。若无结果，请检查网络和地址，别点 Learn More。'],
 ['确认安装','回到编辑器，找到「LED」下方的橙色 DHT11/DHT22。展开它，核对课程程序里「当按钮 B 被按下时」的查询积木。'],
 ['核对型号和引脚','查询积木要选 DHT11、P0。先查询，再分别读取温度和湿度。只有工具箱、工作区仍为空时，请重新导入 10-温湿度.hex。']
 ]
 const guide='<div class="wireHelp extCheck"><h3>检查程序扩展</h3><p>已导入课程文件？先看第 4、5 步。缺少橙色分类时再从第 1 步补装。点击截图可放大。</p>'+steps.map(([name,desc],i)=>{
 const url='https://doublelee.cn/dht/'+(i+1)+'.jpg'
 return '<h3>'+(i+1)+'　'+name+'</h3><p>'+desc+'</p><a target="_blank" rel="noopener" href="'+url+'"><img style="width:100%;border-radius:8px" src="'+url+'" alt="MakeCode · '+name+'"></a>'
 }).join('')+'</div>'
 return s.replace('白色六针插头接巡线板，VCC 接 3V3，GND 接 GND。面向车头，左内侧输出接 <b>P13</b>，右内侧接 <b>P14</b>。另两根线分别绝缘留空。','按实拍这组线，先核对六针插头的印字。<br><b>红线 VCC → 3V3　白线 GND → GND</b><br><b>黑线 X1 → P13　绿线 X3 → P14</b><br>蓝线 X4、黄线 X2 分别绝缘留空。不同批次线色可能不同，以接口印字为准。')
 .replace('i===0&&[7,8,9].includes(p.id)?','(i===0&&[7,8,9].includes(p.id)||i===3&&p.id===8)?')
 .replace('function answer(p){',()=> 'function answer(p){if(p.id===8)return '+JSON.stringify(fixes)+';')
 .replace('function extensionGuide(id){',()=> 'function extensionGuide(id){if(id===9)return '+JSON.stringify(guide)+';')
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
