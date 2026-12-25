'use strict';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const app=$('#app'),dlg=$('#dialog'),topbar=$('#top');
const paths={
grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
book:'M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
file:'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3 M9 3h6v4H9z M8 12h8 M8 16h5',
save:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1Z',
cal:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M7.5 3v4 M16.5 3v4 M3 10.5h18 M8 15h.1 M12 15h.1 M16 15h.1',
clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0Z M12 6.5V12l3.5 2',
play:'M6 4.7Q6 3 7.5 3.8l12.1 7.3q1.4.9 0 1.8L7.5 20.2Q6 21 6 19.3Z',
info:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0Z M12 11v5 M12 7.5v.1',
check:'m4 12 5.5 5.5L20 6.8',x:'M6 6l12 12 M6 18 18 6',
headphones:'M3 14v-2a9 9 0 0 1 18 0v2 M3 13h3a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M21 13h-3a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2Z',
pen:'M4 15 16 3a2.3 2.3 0 0 1 3.3 0L21 4.7a2.3 2.3 0 0 1 0 3.3L9 20l-6 1z M14 5l5 5 M4 15l5 5',
mic:'M8.5 5.5a3.5 3.5 0 1 1 7 0v6a3.5 3.5 0 1 1-7 0Z M5 11a7 7 0 0 0 14 0 M12 18v4 M8 22h8',
bars:'M5 20v-7 M12 20V4 M19 20V9',down:'m6 9 6 6 6-6',
target:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0Z M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z M12 11.5v1',
bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4',
pause:'M8 5v14 M16 5v14',stop:'M5 5h14v14H5z', volume:'M3 9h4l5-5v16l-5-5H3Z M16 8q4 4 0 8 M19 5q7 7 0 14',
list:'M9 6h12 M9 12h12 M9 18h12 M3 6h1 M3 12h1 M3 18h1',
history:'M3 12a9 9 0 1 1 2 5.5 M3 5v7h6 M12 7v5l3 2',
copy:'M9 9h12v12H9z M5 15H3V3h12v2',
refresh:'M20 11a8 8 0 1 0-1 5 M20 5v6h-6',
chart:'M3 3v17h18 M7 14l4-5 4 3 6-7',
flag:'M5 22V4q3-3 7-1t8 0v11q-4 2-8 0t-7 1'
};
function ic(n,w=20,fill=false){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" aria-hidden="true" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(n==='pause'?3:1.85)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
const flame='<svg width="22" height="24" viewBox="0 0 24 26" aria-hidden="true"><path fill="#FF7C2D" d="M12 1c2 6-6 9-6 13Q4 12 4 9C-1 16 3 25 12 25c8 0 13-9 7-16q0 4-3 5c2-6 0-10-4-13Z"/><path fill="#FFCF48" d="M12 13c-1 4-5 4-4 8 1 5 9 4 8-1 0-2-2-5-4-7Z"/></svg>';
function e(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function btn(text,action,cls='btn',label=''){return '<button type="button" class="'+cls+'" data-do="'+action+'"'+(label?' aria-label="'+e(label)+'" title="'+e(label)+'"':'')+'>'+text+'</button>'}
function go(text,to,cls='btn'){return '<a href="#'+to+'" class="'+cls+'">'+text+'</a>'}
const key='vstep_sprint_271226_v1';
let storeOK=true,st={name:'',active:{},results:{},saved:[],checks:{},days:{},seconds:0,notes:{}};
try {Object.assign(st,JSON.parse(localStorage.getItem(key)||'{}'));localStorage.setItem(key,JSON.stringify(st))}catch{storeOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(st))}catch{if(storeOK)toast('Bộ nhớ đầy. Hãy sao chép bài viết trước khi đóng trang.');storeOK=false}}
function dateKey(t=Date.now()){return new Date(t+7*3600000).toISOString().slice(0,10)}
const dayGap=()=>Math.round((Date.parse('2026-12-27')-Date.parse(dateKey()))/86400000);
const today=()=>Math.min(4,Math.max(0,4-dayGap()));
let day=today(),tip=0,live=null,view='',param='',toastTimer=0;
function streak(){let d=Date.now(),n=0;if(!st.days[dateKey(d)])d-=86400000;while(st.days[dateKey(d)]){n++;d-=86400000}return n}
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('up');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('up'),2900)}
function modal(title,body,footer=''){
 dlg.innerHTML='<div class="between"><h2>'+title+'</h2>'+btn(ic('x'),'close','square','Đóng')+'</div><div class="dbody">'+body+'</div>'+(footer?'<div class="actions">'+footer+'</div>':'');
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function formatModal(){
 modal('Cấu trúc đề VSTEP.3–5',skills.map((s,i)=>'<div class="format"><b class="c'+i+'">'+ic(s.ico)+' '+s.name+' · '+s.info+' · '+(i===0?'khoảng ':'')+s.dur+' phút</b><p>'+formats[i]+'</p></div>').join('')+'<p class="muted small">Mục tiêu B1 (bậc 3). Bài luyện và đề thử do VSTEP Sprint biên soạn, không phải đề thi chính thức. Điểm câu đúng chỉ dùng để tự ôn.</p><a class="link" target="_blank" rel="noreferrer" href="https://clc.hust.edu.vn/vstep/cau-truc-de-thi-vstep-va-so-sanh-voi-bai-thi-toeic-ielts-aptis/">Tham khảo cấu trúc đề tại HUST</a>',btn('Đã hiểu','close'))
}
function profile(){
 modal('Hồ sơ học tập','<label class="field">Tên hiển thị<input maxlength="28" id="nickname" placeholder="Nhập tên của bạn" value="'+e(st.name)+'"></label><p class="mt">'+ic('cal',18)+' Ngày thi <b>27/12/2026</b> · Mục tiêu <b>B1</b></p><p>'+Object.keys(st.days).length+' ngày đã học · '+streak()+' ngày liên tiếp</p><p class="muted">Bài làm, ghi âm, sổ tay và tiến độ chỉ lưu trong trình duyệt này. Hãy dùng cùng thiết bị và tránh xóa dữ liệu trang.</p>',btn('Lưu thay đổi','name'))
}
const navItems=[['home','grid','Tổng quan'],['practice','book','Luyện tập'],['mock','file','Thi thử'],['notes','save','Sổ tay']];
function header(){
 const active=['lesson','result'].includes(view)?(catalog[param]?.mock?'mock':'practice'):view;
 const initial=Array.from(st.name.trim())[0]?.toUpperCase()||'B1';
 topbar.innerHTML=go('<img src="img/logo.svg" alt=""><span>VSTEP<span>Sprint</span></span>','home','brand')+'<nav aria-label="Menu chính">'+navItems.map(([route,icon,t])=>go(ic(icon,19)+t,route,'navItem'+(active===route?' current':''))).join('')+'</nav><div class="topright">'+btn(flame+'<strong>'+streak()+' ngày</strong>','profile','streak','Chuỗi ngày học')+'<i></i>'+btn('<span class="avatar">'+e(initial)+'</span><b>'+e(st.name||'Hồ sơ')+'</b>'+ic('down',16),'profile','profile','Hồ sơ học tập')+'</div>';
 $('.current')?.setAttribute('aria-current','page')
}
function complete(id){return !!st.results[id]&&!st.active[id]}
function countDone(ids){return ids.filter(complete).length}
function nextId(d=day){return schedule[d].ids.find(id=>!complete(id))||schedule.slice(d+1).flatMap(a=>a.ids).find(id=>!complete(id))||Object.keys(catalog).find(id=>!complete(id))}
function skillImage(i){return '<img class="skillImage" src="img/skill-'+i+'.webp" alt="">'}
function skillCards(){return '<div class="skillgrid">'+skills.map((sk,i)=>{
 const ids=practice(i).map(z=>z.id),n=countDone(ids);
 return go('<div><h3>'+sk.name+'</h3><div class="sub">'+['Nghe hiểu','Đọc hiểu','Viết','Nói'][i]+'</div></div>'+skillImage(i)+'<div class="meter"><div style="width:'+n/ids.length*100+'%"></div></div><span class="finished">'+n+'/'+ids.length+' bài</span>','practice/'+i,'skill skill'+i)
}).join('')+'</div>'}
function resultText(id){let r=st.results[id],u=catalog[id];return u.items.length?r.score+'/'+u.items.length+' đúng':'Đã hoàn thành'}
function entry(id,meta=false){
 let u=catalog[id],s=skills[u.skill],done=complete(id),open=!!st.active[id];
 let action=done?'Xem lại':open?'Tiếp tục':'Bắt đầu';
 let desc=(u.mock?[s.info,u.minutes+' phút']:[meta?u.tag:s.name,...(u.items.length?[u.items.length+' câu']:[]),u.minutes+' phút']).join(' · ');
 return '<div class="entry"><span class="tile c'+u.skill+'">'+ic(s.ico,21)+'</span><div class="grow"><strong>'+e(u.title)+'</strong><div class="small muted">'+desc+(done?' · <span class="success">'+resultText(id)+'</span>':'')+'</div></div>'+btn((done?ic('check',16):'')+action,'open '+id,'btn mini '+(done?'pale':'light'))+'</div>'
}
function planHTML(){
 const d=schedule[day],n=countDone(d.ids);
 return '<div class="between"><h2>Lộ trình ôn tập</h2><span class="muted small flex">'+ic('clock',16)+d.ids.reduce((a,id)=>a+catalog[id].minutes,0)+' phút</span></div><div class="dates">'+schedule.map((a,i)=>btn('<span>'+(i===today()&&dayGap()>=0&&dayGap()<=4?'Hôm nay':['Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Ngày thi'][i])+'</span><b>'+(i+23)+'/12</b>'+(i===4?ic('flag',15,true):''),'day '+i,'dateBtn'+(day===i?' selected':'')+(i===4?' exam':''))).join('')+'</div><div class="between planhead"><b>'+d.label+'</b><span class="small muted">'+n+'/'+d.ids.length+' bài</span></div>'+d.ids.map(id=>entry(id)).join('')
}
function detailsStats(){
 const ids=Object.keys(catalog),n=countDone(ids),pct=Math.round(n/ids.length*100);
 const scores=Object.entries(st.results).filter(([id,r])=>catalog[id]?.items.length&&r);
 const right=scores.reduce((a,[id,r])=>a+r.score,0),total=scores.reduce((a,[id])=>a+catalog[id].items.length,0);
 return '<section class="panel overall"><div class="between"><h2>Tiến độ của bạn</h2>'+ic('chart',23)+'</div><div class="statblock"><div class="donut" style="--degree:'+pct*3.6+'deg"><strong>'+pct+'%</strong></div><div class="legend"><div>'+ic('check',17)+'Bài đã xong <b>'+n+'/'+ids.length+'</b></div><div>'+ic('clock',17)+'Đã học <b>'+Math.floor(st.seconds/60)+' phút</b></div><div>'+ic('target',17)+'Trả lời đúng <b>'+(total?Math.round(right*100/total)+'%':'—')+'</b></div></div></div>'+go(ic('history',18)+' Lịch sử làm bài','notes/history','link history')+'</section><section class="tip" id="tip">'+tipHTML()+'</section>'
}
function tipHTML(){return '<div class="between"><b class="flex">'+ic('bulb',21)+' Mẹo ôn thi</b>'+btn(ic('refresh',17),'tip','square','Đổi mẹo')+'</div><strong>'+tips[tip][0]+'</strong><p>'+tips[tip][1]+'</p>'}
function home(){
 const gap=dayGap(),todayIds=schedule[today()].ids,first=nextId(today()),a=first&&catalog[first];
 const tag=gap>0?'Còn '+gap+' ngày':gap===0?'Hôm nay thi':'Luyện tập B1';
 const greeting=gap<0?'Tiếp tục luyện 4 kỹ năng theo nhịp của bạn.':countDone(todayIds)===todayIds.length?'Bạn đã hoàn thành lịch ôn hôm nay!':[
 'Cùng khởi động với 18 phút luyện Nghe, Đọc và Nói nhé!',
 'Hôm nay mình cùng luyện các dạng bài của cả 4 kỹ năng.',
 'Thi thử đủ 4 kỹ năng hôm nay. Bạn có thể nghỉ giữa các phần.',
 'Ôn lại các câu sai trong Sổ tay và luyện thêm những phần còn yếu.',
 'Khởi động nhẹ nhàng trước giờ thi. Chúc bạn bình tĩnh và tự tin!'
 ][today()];
 return '<section class="hero"><div class="heroCopy"><div class="herodate">'+ic('cal',17)+'<b>'+tag+'</b><span></span>27/12/2026</div><h1>Chinh phục VSTEP B1</h1><p>'+(st.name?e(st.name)+' ơi, '+greeting.charAt(0).toLowerCase()+greeting.slice(1):greeting)+'</p>'+btn(ic('play',17,true)+(first?(st.active[first]?'Tiếp tục học':a.mock?'Bắt đầu thi thử':countDone(todayIds)===todayIds.length?'Học bài tiếp theo':countDone(todayIds)?'Tiếp tục ôn tập':'Bắt đầu ôn tập'):'Xem kết quả'),first?'open '+first:'goto notes/history','btn white')+'</div></section><div class="between sectionTitle"><h2>Luyện theo kỹ năng</h2>'+btn(ic('info',17)+' Cấu trúc đề thi','format','link')+'</div>'+skillCards()+'<div class="homegrid"><section id="plan" class="panel">'+planHTML()+'</section><aside>'+detailsStats()+'</aside></div>'
}
function tabs(arr,active,base){return '<div class="tabs">'+arr.map(([id,n])=>go(n,base+'/'+id,'tab'+(active==id?' selected':''))).join('')+'</div>'}
function pageHead(t,d=''){return '<div class="pageHead"><h1>'+t+'</h1>'+(d?'<p class="muted">'+d+'</p>':'')+'</div>'}
function practiceView(){
 const i=Number(param)||0,s=skills[i],items=practice(i);tip=i;
 return pageHead('Luyện tập')+tabs(skills.map((s,j)=>[j,ic(s.ico,19)+s.name]),i,'practice')+'<div class="homegrid subgrid"><section class="panel"><div class="skillHead c'+i+'">'+skillImage(i)+'<div><h2>'+s.name+' · '+s.vi+'</h2><p>'+s.about+'</p></div></div>'+items.map(u=>entry(u.id,true)).join('')+'</section><aside><section class="panel"><h2 class="flex">'+ic('target')+' Khi đi thi</h2><p class="mt"><b>'+s.info+' · '+s.dur+' phút</b></p><p class="muted">'+formats[i]+'</p>'+go('Xem đề thi thử','mock','link history')+'</section><section class="tip" id="tip">'+tipHTML()+'</section></aside></div>'
}
function mockView(){const codes=['m0','m1','m2','m3'],next=codes.find(id=>!complete(id));
 return pageHead('Thi thử VSTEP B1','Đề tổng hợp · 4 kỹ năng · Khoảng 172 phút')+'<div class="homegrid subgrid"><section class="panel"><div class="between"><h2>Đề thi thử 01</h2><b class="small muted">'+countDone(codes)+'/4 kỹ năng</b></div><p class="muted mt">Mỗi kỹ năng có đồng hồ riêng. Bạn có thể nghỉ giữa các kỹ năng hoặc chọn phần muốn làm trước.</p>'+codes.map(id=>entry(id,true)).join('')+'<div class="actions">'+(next?btn(ic('play',16,true)+(st.active[next]?'Tiếp tục thi':'Bắt đầu '+skills[catalog[next].skill].name),'open '+next):go('Xem kết quả','notes/history'))+'</div></section><aside class="panel prose"><h2>Trước khi bắt đầu</h2><p>Đồng hồ chạy liên tục trong từng kỹ năng, kể cả khi bạn rời trang. Hết giờ, hệ thống lưu bài và chốt đáp án.</p><p>Mỗi đoạn nghe phát một lần. Kiểm tra âm lượng bằng câu hỏi mẫu dưới đây.</p><audio controls preload="none" aria-label="Thử âm thanh" src="audio/s0-0.mp3"></audio><p>Nghe và Đọc có đáp án. Viết và Nói có bài mẫu để tự đánh giá. Đề tự soạn dùng cho ôn tập.</p>'+btn(ic('info',18)+' Cấu trúc đề thi','format','link')+'</aside></div>'
}
function savedButton(id,n){
 const on=st.saved.includes(id+'-'+n);
 return btn(ic('save',19,on),'star '+id+' '+n,'square star'+(on?' marked':''),on?'Bỏ lưu câu hỏi':'Lưu câu hỏi')
}
function notesView(){
 const tab=param||'errors',ids=Object.keys(st.results).sort((a,b)=>st.results[b].date-st.results[a].date);
 let missing=[];
 for(const id of ids){
 const u=catalog[id],r=st.results[id];for(const {n,q} of u.items)if(r.answers[n]!==q[2])missing.push(id+'-'+n);
 }
 const list=tab==='errors'?missing:st.saved;
 let body='';
 if(tab==='history'){
 body=ids.map(id=>{
 const r=st.results[id],u=catalog[id];
 return '<div class="entry"><span class="tile c'+u.skill+'">'+ic(skills[u.skill].ico)+'</span><div class="grow"><strong>'+e(u.title)+'</strong><div class="muted small">'+new Date(r.date).toLocaleDateString('vi-VN')+' · '+resultText(id)+'</div></div>'+go('Xem lại','result/'+id,'btn mini light')+'</div>'
 }).join('')
 }else if(tab==='phrases'){
 body='<div class="phrases">'+phraseBank.map(([t,s,v,x])=>'<article><span class="small muted">'+t+'</span><h3>'+s+'</h3><p>'+v+'</p><p class="example" lang="en">'+x+'</p></article>').join('')+'</div>'
 }else{
 body=list.map(code=>{
 const [id,n]=code.split('-'),u=catalog[id],it=u.items[n],r=st.results[id],can=r&&!st.active[id];
 return '<div class="entry savedEntry"><div class="grow"><span class="small muted">'+e(u.title)+' · Câu '+(1+Number(n))+'</span><strong lang="en">'+e(it.q[0])+'</strong>'+(can?'<details><summary>Đáp án và giải thích</summary><p>'+(r.answers[n]==null?'Bạn bỏ trống câu này.':'Bạn chọn <b>'+letters[r.answers[n]]+'. '+e(it.q[1][r.answers[n]])+'</b>')+'</p><p class="success">Đáp án đúng <b>'+letters[it.q[2]]+'. '+e(it.q[1][it.q[2]])+'</b></p><p>'+e(it.q[3])+'</p></details>':'')+btn(can?'Xem trong bài':'Tiếp tục bài','locate '+id+' '+n,'link')+'</div>'+savedButton(id,n)+'</div>'
 }).join('')
 }
 const empty={history:['Chưa có bài đã nộp','Kết quả mới nhất của từng bài sẽ xuất hiện ở đây.'],saved:['Chưa lưu câu hỏi nào','Bấm biểu tượng đánh dấu ở mỗi câu Nghe hoặc Đọc để ôn lại.'],errors:['Chưa có câu sai','Sau khi nộp bài Nghe hoặc Đọc, bạn có thể xem lại các câu sai và bỏ trống tại đây.']}[tab];
 return pageHead('Sổ tay của bạn')+tabs([['errors','Câu sai ('+missing.length+')'],['saved','Đã lưu ('+st.saved.length+')'],['phrases','Mẫu câu B1'],['history','Lịch sử']],tab,'notes')+'<section class="panel notepanel">'+(body||'<div class="empty">'+ic(tab==='saved'?'save':'book',32)+'<h2>'+empty[0]+'</h2><p class="muted">'+empty[1]+'</p>'+go('Vào luyện tập','practice')+'</div>')+'</section>'
}
function navigate(h){if(location.hash==='#'+h)render();else location.hash=h}
function render(){
 detach();
 if(dlg.open)dlg.close();
 [view,param]=location.hash.slice(1).split('/');
 if(!['practice','mock','notes','result','lesson'].includes(view))view='home';
 if(view==='practice'&&!['0','1','2','3'].includes(param))param='0';
 if(view==='notes'&&!['errors','saved','phrases','history'].includes(param))param='errors';
 expire();
 if(['lesson','result'].includes(view)){
 if(!Object.hasOwn(catalog,param)){view='home'}
 else if(view==='lesson'&&!st.active[param]&&st.results[param]){view='result'}
 else if(view==='result'&&!st.results[param]){view='home'}
 else if(view==='lesson'&&!st.active[param]&&catalog[param].mock){view='mock'}
 }
 header();
 if(view==='lesson')mount(catalog[param]);
 else if(view==='result')review(catalog[param]);
 else app.innerHTML=({home,practice:practiceView,mock:mockView,notes:notesView}[view])();
 if(!storeOK)app.insertAdjacentHTML('afterbegin','<p class="notice">Trình duyệt đang chặn lưu dữ liệu. Bài làm chỉ được giữ trong phiên này.</p>');
 document.title=(['lesson','result'].includes(view)?catalog[param].title:navItems.find(n=>n[0]===view)?.[2])+' · VSTEP Sprint B1';
 app.focus({preventScroll:true});window.scrollTo(0,0)
}
function clickCore(el){
 const [action,a,b]=el.dataset.do.split(' ');
 switch(action){
 case 'goto':navigate(a);break;
 case 'format':formatModal();break;
 case 'profile':profile();break;
 case 'name':st.name=$('#nickname').value.trim();save();dlg.close();if(live)header();else render();break;
 case 'close':dlg.close();break;
 case 'day':day=+a;$('#plan').innerHTML=planHTML();break;
 case 'tip':tip=(tip+1)%tips.length;$('#tip').innerHTML=tipHTML();break;
 case 'open':openUnit(a);break;
 case 'locate':{
 const target=catalog[a].items[b];
 if(st.active[a])st.active[a].i=target.group;
 focusQuestion=+b;openUnit(a);break
 }
 case 'star':{
 const code=a+'-'+b,on=st.saved.includes(code);st.saved=on?st.saved.filter(s=>s!==code):[code,...st.saved];save();
 if(view==='notes')render();else el.outerHTML=savedButton(a,+b);toast(on?'Đã bỏ lưu':'Đã lưu vào Sổ tay');break
 }
 default:workAction(action,a,b,el)
 }
}
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-do]');if(el)clickCore(el)});
dlg.addEventListener('click',ev=>{if(ev.target===dlg&&ev.clientX&&ev.clientY){const r=dlg.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dlg.close()}});
window.addEventListener('hashchange',render);
