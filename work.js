'use strict';
const letters='ABCD';
let focusQuestion=null,clockId=0,lastTick=0,lastSave=0,media=null,recWaiting=false,playUrls=[],recordings={},lastRecorded=0;
const wc=s=>s?.trim().match(/[A-Za-zÀ-ỹ0-9]+(?:[’'-][A-Za-zÀ-ỹ0-9]+)*/g)?.length||0;
function timeFmt(sec){sec=Math.max(0,Math.ceil(sec));return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}
function returnTo(u){return u.mock?'mock':'practice/'+u.skill}
function remaining(x){return x.end?Math.max(0,(x.end-Date.now())/1000):x.left}
function startData(u){
 const x={i:0,left:u.minutes*60,answers:{},drafts:{},heard:{},audioAt:{},recorded:{},start:Date.now()};
 if(u.mock)x.end=Date.now()+x.left*1000;
 st.active[u.id]=x;save();return x
}
function finalise(id,timeUp=false){
 const x=st.active[id],u=catalog[id];if(!x)return;
 let score=u.items.filter(({q,n})=>x.answers[n]===q[2]).length;
 st.results[id]={...x,score,date:Date.now(),timeUp};st.days[dateKey()]=true;
 delete st.active[id];save()
}
function expire(){for(const [id,x] of Object.entries(st.active))if(x.end&&x.end<=Date.now())finalise(id,true)}
function openUnit(id){
 expire();const u=catalog[id];
 if(complete(id))return navigate('result/'+id);
 if(u.mock&&!st.active[id])return confirmStart(id);
 navigate('lesson/'+id)
}
function confirmStart(id,retry=false){
 const u=catalog[id];
 modal(retry?'Làm lại bài này?':u.title,'<p><b>'+u.minutes+' phút · '+(u.items.length?u.items.length+' câu':u.groups.length+' phần')+'</b></p>'+(retry?'<p>Lượt làm mới sẽ thay kết quả gần nhất của bài này. Các câu đã đánh dấu vẫn được giữ trong Sổ tay.</p>':'')+(u.mock?'<p>Đồng hồ chạy liên tục sau khi bắt đầu. Bạn có thể quay lại bài trong thời gian còn lại.</p><p>'+['Mỗi đoạn chỉ nghe một lần. Đọc câu hỏi trước khi nhấn phát.','Làm 4 bài đọc. Bạn có thể chuyển qua lại giữa các bài trước khi nộp.','Viết hai bài trong cùng 60 phút. Hãy dành khoảng 20 phút cho email.','Thực hiện 3 phần trong 12 phút. Bạn có thể tự nói hoặc ghi âm bằng micro.'][u.skill]+'</p>':''),btn('Để sau','close','btn pale')+btn('Bắt đầu','start '+id))
}
function detach(){
 clearInterval(clockId);
 if(live){
 const {u,x}=live;
 if(!u.mock&&x.end){x.left=remaining(x);delete x.end}
 save()
 }
 live=null;stopRecording();stopAllAudio();
 for(const url of playUrls)URL.revokeObjectURL(url);playUrls=[]
}
function pulse(){
 if(!live)return;
 const {u,x}=live,now=Date.now(),left=remaining(x);
 if(!x.end)return;
 if(!document.hidden&&now-lastTick<4000){st.seconds+=Math.max(0,now-lastTick)/1000;st.days[dateKey()]=true}
 lastTick=now;
 if(now-lastSave>4000){save();lastSave=now}
 if($('#clock')){$('#clock').textContent=timeFmt(left);$('#clock').classList.toggle('urgent',left<60)}
 if(media&&$('#recTime'))$('#recTime').textContent=timeFmt(Math.floor((now-lastRecorded)/1000));
 if(left<=0){
 if(u.mock){finish(true)}
 else{x.left=0;delete x.end;save();stopAllAudio();stopRecording();if(dlg.open)dlg.close();modal('Đã hết thời gian gợi ý','<p>Bạn có thể dành thêm 5 phút để luyện tập hoặc nộp bài ngay.</p>',btn('Thêm 5 phút','more')+btn('Nộp bài','submit','btn pale'));$('#pauseBtn').innerHTML=btn(ic('play',16,true),'more','square','Thêm 5 phút')}
 }
}
function mount(u){
 const x=st.active[u.id]||startData(u);
 if(!u.mock&&!x.end&&x.left>0)x.end=Date.now()+x.left*1000;
 live={u,x};lastTick=Date.now();save();
 app.innerHTML='<div class="worktitle">'+go(ic(skills[u.skill].ico,18)+' '+(u.mock?'Thi thử':skills[u.skill].name),returnTo(u),'link')+'<span>/</span><h1>'+e(u.title)+'</h1></div><div class="workbar"><div class="flex wb"><b id="position"></b><span id="answered" class="small muted"></span></div><div class="flex timer">'+ic('clock',19)+'<b id="clock">'+timeFmt(remaining(x))+'</b>'+(u.mock?'':'<span id="pauseBtn">'+btn(ic(x.end?'pause':'play',16,!x.end),x.left?'pause':'more','square',x.end?'Tạm dừng':'Tiếp tục')+'</span>')+'</div>'+btn('Nộp bài','submit','btn mini')+'</div><div id="workbody"></div>';
 showGroup();clockId=setInterval(pulse,300);pulse()
}
function groupName(u,g){
 if(u.skill===0)return 'Part '+g.part+' · Đoạn '+(g.idx+1);
 if(u.skill===1)return u.mock?'Bài đọc '+(g.idx+1):u.tag;
 if(u.skill===2)return 'Task '+g.part+' · '+(g.part===1?'Email':'Bài luận');
 return 'Part '+g.part+' · '+snames[g.part-1]
}
function syncProgress(){
 if(!live)return;const {u,x}=live;
 $('#answered').textContent=u.items.length?Object.keys(x.answers).length+'/'+u.items.length+' câu':u.skill===2?wc(x.drafts[x.i])+' từ':'';
 $$('.jump').forEach((el,i)=>{const g=u.groups[i];el.classList.toggle('filled',g.items.length?g.items.every(it=>x.answers[it.n]!=null):!!x.drafts[i]?.trim()||!!x.recorded[i])})
}
function controls(u,g){
 return u.groups.length<2?'':'<div class="jumps"><span class="small muted">'+['Đoạn nghe','Bài đọc','Bài viết','Phần nói'][u.skill]+'</span>'+u.groups.map((a,i)=>btn(i+1,'group '+i,'jump'+(g===a?' selected':''),'Mở '+groupName(u,a))).join('')+'</div>'
}
function showGroup(){
 stopRecording();stopAllAudio();
 const {u,x}=live,g=u.groups[x.i],last=x.i===u.groups.length-1;
 $('#position').textContent=groupName(u,g);
 let main='',response='';
 if(u.skill===0){
 main=listenPane(u,g,x,false);
 response=questions(u,g,x,false)
 }else if(u.skill===1){
 main=readingPane(g);
 response=questions(u,g,x,false)
 }else{
 main=promptPane(u,g,false);
 response=u.skill===2?editor(g,x):speakPane(u,g,x)
 }
 $('#workbody').innerHTML=controls(u,g)+'<div class="desk '+(u.skill===1?'reader':'')+'"><section class="panel source">'+main+'</section><section class="panel answer">'+response+'<div class="actions steps">'+(x.i?btn('Phần trước','group '+(x.i-1),'btn pale'):'')+(last?btn('Nộp bài','submit'):btn(u.skill===0?'Đoạn tiếp theo':'Phần tiếp theo','group '+(x.i+1)))+'</div></section></div><p class="safe small muted">'+ic('check',16)+(storeOK?'Bài làm tự lưu trên trình duyệt này.':'Bài làm chỉ lưu trong phiên này.')+' '+(!u.mock?'Đồng hồ luyện tập sẽ dừng khi bạn rời bài.':'Đồng hồ thi thử vẫn chạy khi bạn rời bài.')+'</p>';
 if(u.skill===0)setupAudio(u,g,x);
 if(u.skill===3)loadRecording(u.id,x,g);
 if(u.skill===2)wordHint(g,x);
 syncProgress();focusQ()
}
function transcript(g){return '<details class="transcript"><summary>Bản chép lời</summary><div lang="en">'+g.lines.map(([sex,t])=>'<p>'+(new Set(g.lines.map(l=>l[0])).size>1?'<b>'+(sex==='m'?'Man':'Woman')+': </b>':'')+e(t)+'</p>').join('')+'</div></details>'}
function listenPane(u,g,x,rev){
 const restricted=u.mock&&!rev;
 return '<div class="listenTop"><span class="tile c0">'+ic('headphones',23)+'</span><div><span class="small muted">Part '+g.part+'</span><h2>'+['Thông báo và trao đổi ngắn','Hội thoại','Bài nói theo chủ đề'][g.part-1]+'</h2></div></div><p class="muted">'+(restricted?'Đọc câu hỏi trước khi phát. Mỗi đoạn chỉ phát một lần.':rev?'Nghe lại và đối chiếu đáp án với bản chép lời.':'Nghe và chọn đáp án đúng nhất. Bạn có thể phát lại hoặc thay đổi tốc độ.')+'</p>'+(restricted?'<div id="testPlayer" class="testPlayer"><audio id="track" preload="metadata" src="'+g.src+'"></audio>'+btn(ic('play',16,true)+' Phát đoạn nghe','testPlay','btn mini')+'<span class="small muted" id="playInfo"></span></div>':'<audio controls preload="'+(rev?'none':'metadata')+'" aria-label="Đoạn nghe '+(g.idx+1)+'" src="'+g.src+'" '+(!rev?'id="track"':'')+'></audio>'+(rev?'':'<div class="speeds"><span>Tốc độ</span>'+[.75,1,1.25].map(r=>btn(r+'×','speed '+r,'speed'+(r===(x.speed||1)?' active':''))).join('')+'</div>')+transcript(g))+'<p class="muted small">Giọng đọc tổng hợp tiếng Anh</p>'
}
function setupAudio(u,g,x){
 const a=$('#track');if(!a)return;
 a.playbackRate=u.mock?1:x.speed||1;
 if(!u.mock)return;
 const btn=$('[data-do="testPlay"]'),msg=$('#playInfo');
 const played=()=>{btn.disabled=true;btn.textContent='Đã nghe';msg.textContent='Hết đoạn nghe'};
 if(x.heard[x.i]){played();return}
 a.onloadedmetadata=()=>{if(x.audioAt[g.idx])a.currentTime=Math.min(x.audioAt[g.idx],a.duration-.05);msg.textContent=timeFmt(a.duration)};
 a.ontimeupdate=()=>{if(!Number.isFinite(a.duration))return;x.audioAt[g.idx]=a.currentTime;msg.textContent=timeFmt(a.currentTime)+' / '+timeFmt(a.duration)};
 a.onended=()=>{x.heard[g.idx]=true;save();played()};
 a.onpause=()=>{if(!a.ended){btn.disabled=false;btn.textContent='Nghe tiếp';save()}};
 a.onerror=()=>{btn.disabled=false;btn.textContent='Thử lại';msg.textContent='Không tải được âm thanh.'}
}
function readingPane(g){return '<h2 lang="en">'+e(g.title)+'</h2><p class="muted small">'+wc(g.text)+' từ · '+g.items.length+' câu hỏi</p><div class="article" lang="en">'+g.text.split('\n\n').map((p,i)=>'<p><b>'+(i+1)+'</b>'+e(p)+'</p>').join('')+'</div>'}
function questions(u,g,x,rev){
 return g.items.map(({q,n})=>{
 const pick=x.answers[n],valid=pick===q[2];
 return '<article class="question" id="q'+n+'"><div class="between"><b class="small '+(rev?(valid?'success':'error'):'blue')+'">Câu '+(n+1)+(rev?' · '+(valid?'Chính xác':pick==null?'Chưa trả lời':'Chưa đúng'):'')+'</b>'+savedButton(u.id,n)+'</div><h3 lang="en">'+e(q[0])+'</h3><div class="options">'+q[1].map((v,k)=>{
 const c=rev?(q[2]===k?' correct':pick===k?' wrong':''):pick===k?' picked':'';
 const inside='<b>'+letters[k]+'</b><span lang="en">'+e(v)+'</span>'+(rev&&c?ic(q[2]===k?'check':'x',18):'');
 return rev?'<div class="choice'+c+'">'+inside+'</div>':'<button type="button" class="choice'+c+'" data-do="pick '+n+' '+k+'" aria-pressed="'+(pick===k)+'">'+inside+'</button>'
 }).join('')+'</div>'+(rev?'<div class="explain"><b>Đáp án '+letters[q[2]]+'. </b>'+e(q[3])+'</div>':'')+'</article>'
 }).join('')
}
function promptPane(u,g,rev){
 const w=u.skill===2;
 let q=w?'<div class="preserve" lang="en">'+e(g.prompt)+'</div><p class="notice">Mục tiêu '+(g.part===1?'120 từ · 20 phút · 1/3 điểm':'250 từ · 40 phút · 2/3 điểm')+'</p>':g.questions.map((s,j)=>'<div class="ask">'+btn(ic('volume',19),'ask '+g.index+' '+j,'square','Nghe câu '+(j+1))+'<p lang="en">'+(g.part===3&&j===1?'<span class="minor">Câu hỏi mở rộng</span>':'')+e(s)+'</p></div>').join('')+'<p class="notice">'+(g.part+2)+' phút gợi ý. '+sTips[g.part-1][0]+'</p>';
 const support='<details><summary>'+(w?'Dàn ý gợi ý':'Cách mở rộng câu trả lời')+'</summary>'+(w?'<ol>'+g.outline.map(s=>'<li>'+s+'</li>').join('')+'</ol>':'<p>'+sTips[g.part-1][0]+'</p>')+g.frames.map(s=>'<p class="example" lang="en">'+e(s)+'</p>').join('')+'</details>';
 return '<h2>'+(u.mock?e(g.title):w?'Đề bài':'Câu hỏi luyện nói')+'</h2>'+q+(!u.mock||rev?support+'<details><summary>'+(w?'Bài viết mẫu':'Câu trả lời mẫu')+'</summary><div class="preserve" lang="en">'+e(g.model)+'</div></details>':'')
}
function editor(g,x){
 return '<div class="between"><h2>Bài viết của bạn</h2><b class="small" id="words"></b></div><textarea id="draft" lang="en" spellcheck="false" rows="15" placeholder="Write your answer here…" aria-label="Bài viết bằng tiếng Anh">'+e(x.drafts[g.idx])+'</textarea><div class="wordline"><div id="wordline"></div></div><p class="small muted" id="wordHint"></p>'
}
function wordHint(g,x){const n=wc(x.drafts[g.idx]),target=g.part===1?120:250;
 $('#words').textContent=n+'/'+target+' từ';$('#wordline').style.width=Math.min(n/target*100,100)+'%';$('#wordHint').textContent=n<target?'Còn '+(target-n)+' từ để đạt độ dài gợi ý.':'Đã đạt độ dài gợi ý. Hãy rà lại yêu cầu đề và lỗi ngữ pháp.'
}
function speakPane(u,g,x){
 return '<h2>Phần trả lời của bạn</h2><p class="muted">Nhấn biểu tượng loa để nghe câu hỏi. Bạn có thể ghi âm cả phần nói hoặc tự luyện thành tiếng.</p><div class="recordbox" id="recordbox">'+recordControls()+'</div><div class="recplay" id="rec'+g.idx+'"></div><label class="field">Ghi chú khi chuẩn bị<textarea id="draft" rows="4" placeholder="Ghi nhanh từ khóa hoặc ý chính…">'+e(x.drafts[g.idx])+'</textarea></label><p class="muted small">Chỉ xin quyền micro khi bạn nhấn ghi âm. Bản ghi lưu trên thiết bị này.</p>'
}
function recordControls(){return btn(ic('mic',19)+' Bắt đầu ghi âm','record','btn violet')}
app.addEventListener('input',ev=>{
 const el=ev.target;
 if(el.id==='draft'&&live){
 const {u,x}=live;x.drafts[x.i]=el.value;save();if(u.skill===2)wordHint(u.groups[x.i],x);syncProgress()
 }
 if(el.id==='personalNote'){st.notes[param]=el.value;save()}
 if(el.type==='checkbox'&&el.dataset.check){st.checks[el.dataset.check]=el.checked;save()}
});
let cue=null;
function stopAllAudio(){
 if(cue){cue.pause();cue=null}
 $$('audio').forEach(a=>a.pause());$$('.ask .playing').forEach(a=>a.classList.remove('playing'))
}
document.addEventListener('play',ev=>{
 if(ev.target.tagName==='AUDIO'){$$('audio').forEach(a=>{if(a!==ev.target)a.pause()});cue?.pause();$$('.ask .playing').forEach(a=>a.classList.remove('playing'))}
},true);
function dbAudio(key,blob){
 return new Promise((res,rej)=>{
 const req=indexedDB.open('VSTEP-Sprint-Recordings',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('records');
 req.onerror=()=>rej(req.error);
 req.onsuccess=()=>{
 const db=req.result,tx=db.transaction('records',blob?'readwrite':'readonly'),s=tx.objectStore('records'),req2=blob?s.put(blob,key):s.get(key);
 tx.oncomplete=()=>{res(req2.result);db.close()};tx.onabort=()=>{rej(tx.error);db.close()}
 }
 })
}
function recKey(id,x,g){return id+'-'+g.idx+'-'+x.start}
async function loadRecording(id,x,g){
 const k=recKey(id,x,g),place=$('#rec'+g.idx);if(!place||!x.recorded[g.idx])return;
 const blob=recordings[k]||await dbAudio(k).catch(()=>null);
 if(!place.isConnected)return;
 if(!blob){place.innerHTML='<p class="small muted">Không tìm thấy bản ghi trên trình duyệt này.</p>';return}
 const url=URL.createObjectURL(blob);playUrls.push(url);
 const ext=blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm';
 place.innerHTML='<b class="small">Nghe lại bài nói</b><audio controls src="'+url+'" aria-label="Bản ghi của bạn"></audio><a class="link small" href="'+url+'" download="VSTEP-'+id+'-part-'+g.part+'.'+ext+'">Tải bản ghi</a>'
}
function stopRecording(){
 const rec=media;media=null;
 if(rec&&rec.state!=='inactive')rec.stop();
 rec?.stream?.getTracks().forEach(t=>t.stop());
 if($('#recordbox'))$('#recordbox').innerHTML=recordControls()
}
async function record(){
 if(!live||media||recWaiting)return;
 if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined'){
 $('#recordbox').innerHTML='<p>Trình duyệt chưa hỗ trợ ghi âm. Bạn có thể tự nói theo đồng hồ hoặc mở trang bằng Chrome hay Safari.</p>';return
 }
 stopAllAudio();recWaiting=true;const owner=live,{u,x}=live,g=u.groups[x.i],k=recKey(u.id,x,g);
 $('#recordbox').innerHTML='<span>Đang chờ quyền micro…</span>';
 let stream;
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true});
 if(live!==owner||x.i!==g.idx||!x.end||dlg.open){stream.getTracks().forEach(t=>t.stop());if($('#recordbox'))$('#recordbox').innerHTML=recordControls();return}
 const r=new MediaRecorder(stream),chunks=[];media=r;
 r.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data)};
 r.onstop=async()=>{
 stream.getTracks().forEach(t=>t.stop());
 if(media===r){media=null;if($('#recordbox'))$('#recordbox').innerHTML=recordControls()}
 if(!chunks.length){toast('Bản ghi quá ngắn. Hãy thử lại.');return}
 const blob=new Blob(chunks,{type:r.mimeType||chunks[0].type});recordings[k]=blob;x.recorded[g.idx]=true;save();
 if((live===owner&&x.i===g.idx)||(param===u.id&&view==='result'))loadRecording(u.id,x,g);
 if(live===owner)syncProgress();
 try{await dbAudio(k,blob)}catch{toast('Bản ghi chỉ có trong phiên này. Hãy tải về trước khi đóng trang.')}
 };
 r.onerror=()=>{stopRecording();toast('Micro bị gián đoạn. Hãy thử ghi lại.')};
 r.start();lastRecorded=Date.now();
 $('#recordbox').innerHTML=btn(ic('stop',15,true)+' Dừng ghi','stoprec','btn red')+'<b id="recTime">00:00</b>'
 }catch{
 media=null;stream?.getTracks().forEach(t=>t.stop());
 if(live===owner&&$('#recordbox'))$('#recordbox').innerHTML='<p>Chưa truy cập được micro. Hãy cho phép micro trong trình duyệt hoặc tự luyện nói theo đồng hồ.</p>'+recordControls()
 }finally{recWaiting=false}
}
function promptFinish(){
 const {u,x}=live;
 const left=u.items.length-Object.keys(x.answers).length;
 let msg=u.items.length?(left?'Bạn còn <b>'+left+' câu</b> chưa trả lời. Câu bỏ trống sẽ không được tính điểm.':'Bạn đã trả lời đủ '+u.items.length+' câu. Nộp để xem đáp án và giải thích.'):(u.skill===2?u.groups.map((g,i)=>'Task '+g.part+' · '+wc(x.drafts[i])+' từ').join('<br>')+'<br>Kiểm tra lại bài trước khi nộp.':'Bạn đã trả lời thành tiếng các câu hỏi chưa? Sau khi hoàn thành, hãy nghe lại và đối chiếu với bài mẫu.');
 if(media)stopRecording();
 modal('Nộp bài '+skills[u.skill].name+'?','<p>'+msg+'</p>',btn('Làm tiếp','close','btn pale')+btn('Xác nhận nộp','finish'))
}
function finish(up=false){
 if(!live)return;
 const {u}=live;stopRecording();stopAllAudio();finalise(u.id,up);if(dlg.open)dlg.close();navigate('result/'+u.id)
}
function focusQ(){
 if(focusQuestion==null)return;
 const n=focusQuestion;focusQuestion=null;
 requestAnimationFrame(()=>{const q=$('#q'+n);if(q){const d=q.closest('details');if(d)d.open=true;q.scrollIntoView({block:'start'})}})
}
function selfCheck(u,g,r){
 const s=r.drafts[g.idx]||'',t=g.part===1?120:250,n=wc(s);
 let checks=g.checks.concat(u.skill===2?['Tôi đã kiểm tra chính tả, chia thì và cách dùng từ nối.']:[]);
 let hint=u.skill===2?(n?'Bạn viết '+n+' từ, '+(n<t?'còn '+(t-n)+' từ để đạt độ dài gợi ý.':'đã đạt độ dài gợi ý.')+(s.trim().split(/\n+/).length<3?' Thử tách mở bài, thân bài và kết bài thành đoạn riêng.':''):'Chưa có bài viết. Hãy đọc đề, lập dàn ý rồi thử viết lại.'):'Tự nghe lại và đánh dấu những điều bạn đã làm được.';
 return '<div class="self"><h3>'+(u.skill===2?'Bài viết của bạn':'Bài nói của bạn')+'</h3><p class="notice">'+hint+'</p>'+(u.skill===3?'<div id="rec'+g.idx+'" class="recplay"></div>':'')+(s?'<div class="preserve usertext" lang="en">'+e(s)+'</div>':'')+'<h3>Tự đánh giá</h3>'+checks.map((t,i)=>{
 const key=u.id+'-'+r.start+'-'+g.idx+'-'+i;
 return '<label class="check"><input type="checkbox" data-check="'+key+'" '+(st.checks[key]?'checked':'')+'>'+t+'</label>'
 }).join('')+'</div>'
}
function review(u){
 const r=st.results[u.id],N=u.items.length,empty=N-Object.keys(r.answers).length;
 const p=u.mock?(u.skill<3?'m'+(u.skill+1):null):nextId(today());
 const next=p&&p!==u.id&&!complete(p)?p:null;
 const overview=N?'<div class="score"><strong>'+r.score+'/'+N+'</strong> câu đúng</div><span class="muted">'+(N-r.score-empty)+' câu sai · '+empty+' câu bỏ trống</span>':'<div class="score"><strong>Đã nộp bài</strong></div><p class="muted">Đối chiếu bài mẫu để tự đánh giá. Phần này không chấm điểm tự động.</p>';
 app.innerHTML='<div class="worktitle">'+go(ic(skills[u.skill].ico,18)+' '+(u.mock?'Thi thử':skills[u.skill].name),returnTo(u),'link')+'<span>/</span><h1>'+e(u.title)+'</h1></div><section class="panel summary"><div>'+(r.timeUp?'<span class="small error">Hết giờ · Đã tự động nộp</span>':'')+overview+'</div><div class="actions">'+btn(ic('refresh',16)+' Làm lại','retry '+u.id,'btn pale')+(next?btn('Tiếp theo · '+skills[catalog[next].skill].name,'open '+next):go('Về tổng quan','home'))+'</div></section><div class="between sectionTitle"><h2>'+(N?'Đáp án và giải thích':'Đối chiếu bài mẫu')+'</h2>'+(N?go(ic('save',17)+' Câu sai','notes/errors','link'):'')+'</div>'+
 u.groups.map((g,i)=>{
 const score=g.items.filter(({q,n})=>q[2]===r.answers[n]).length;
 const head=groupName(u,g)+(u.skill===1?' · '+e(g.title):'')+(N?' · '+score+'/'+g.items.length:'');
 return '<details class="panel review" '+(!i||u.groups.length===1?'open':'')+'><summary>'+head+'</summary><div class="desk '+(u.skill===1?'reader':'')+'"><div class="source">'+(u.skill===0?listenPane(u,g,r,true):u.skill===1?readingPane(g):promptPane(u,g,true))+'</div><div class="answer">'+(N?questions(u,g,r,true):selfCheck(u,g,r))+'</div></div></details>'
 }).join('')+'<section class="panel personal"><label class="field">Ghi nhớ cho lần sau<textarea id="personalNote" rows="3" placeholder="Ghi lại từ mới, lỗi thường gặp hoặc ý cần luyện thêm…">'+e(st.notes[u.id])+'</textarea></label></section>';
 if(u.skill===3)u.groups.forEach(g=>loadRecording(u.id,r,g));
 focusQ()
}
function workAction(action,a,b,el){
 if(action==='retry')return confirmStart(a,true);
 if(action==='start'){startData(catalog[a]);dlg.close();navigate('lesson/'+a);return}
 if(action==='ask'){
 const stop=el.classList.contains('playing');stopAllAudio();if(stop)return;
 cue=new Audio('audio/s'+a+'-'+b+'.mp3');el.classList.add('playing');
 cue.onended=()=>el.classList.remove('playing');
 cue.play().catch(()=>{el.classList.remove('playing');toast('Chưa phát được câu hỏi. Hãy thử lại.')});return
 }
 if(!live)return;
 const {u,x}=live;
 if(action==='pause'||action==='more'){
 if(u.mock)return;
 if(x.end&&action==='pause'){
 x.left=remaining(x);delete x.end;stopAllAudio();stopRecording();
 $('#pauseBtn').innerHTML=btn(ic('play',16,true),'pause','square','Tiếp tục');
 modal('Đang tạm dừng','<p>Thời gian còn lại <b>'+timeFmt(x.left)+'</b></p>',btn('Tiếp tục','pause'))
 }else{
 if(action==='more')x.left=300;
 lastTick=Date.now();x.end=lastTick+x.left*1000;dlg.close();
 $('#pauseBtn').innerHTML=btn(ic('pause',16),'pause','square','Tạm dừng');pulse()
 }
 save();return
 }
 switch(action){
 case 'submit':promptFinish();break;
 case 'finish':finish();break;
 case 'group':
 if(x.i===+a)return;
 stopRecording();stopAllAudio();x.i=+a;save();showGroup();window.scrollTo(0,0);break;
 case 'record':record();break;
 case 'stoprec':stopRecording();break;
 case 'testPlay':{
 if(x.heard[x.i])return;
 const track=$('#track');
 if(track.error)track.load();
 el.disabled=true;el.textContent='Đang phát';
 track.play().catch(()=>{el.disabled=false;el.textContent='Thử lại';toast('Không thể phát đoạn nghe. Hãy thử lại.')});break
 }
 case 'speed':
 x.speed=+a;$('#track').playbackRate=x.speed;$$('.speed').forEach(t=>t.classList.toggle('active',t===el));save();break;
 case 'pick':x.answers[a]=+b;save();
 el.parentElement.querySelectorAll('.choice').forEach(t=>{t.classList.toggle('picked',t===el);t.setAttribute('aria-pressed',String(t===el))});syncProgress();break
 }
}
window.addEventListener('pagehide',()=>{
 if(live&&!live.u.mock&&live.x.end){live.x.left=remaining(live.x);delete live.x.end}
 save();stopRecording();stopAllAudio()
});
window.addEventListener('pageshow',ev=>{if(ev.persisted)render()});
document.addEventListener('visibilitychange',()=>{if(live){if(document.hidden)save();else pulse()}});
render();
