extraReads.push(
{title:"Saving the Last Loaf",topic:"Chia sẻ thực phẩm",text:`Every evening, the staff at May's Bakery had to decide what to do with the bread they had not sold. They could turn a few loaves into sandwiches the next morning, but most went into the bin. Last winter, a student called Kim suggested a new idea. She had seen a community fridge in another town where anyone could leave or take food.

The bakery did not have enough space for a fridge. Instead, Kim asked a nearby library to put a wooden shelf by its entrance. The library agreed to test the idea for a month. Each bag of bread carried the date and a list of ingredients. At first, people walked past the shelf without touching anything. One regular visitor explained that she thought the bread was only for library members.

Kim quickly made a sign that said, “Free bread for everyone. Take what you'll eat.” Within a week, there was rarely any bread left at closing time. Now two other shops have asked to join the project. May is delighted, but she still wants to bake fewer loaves on quiet days.`,
qs:[
["What did the bakery usually do with most unsold bread?",["Sell it at a lower price","Make sandwiches","Throw it away","Give it to students"],2,"“Most went into the bin” cho biết phần lớn bánh bị vứt đi."],
["Why did Kim suggest a shelf at the library?",["The shop had little room.","The library sold food.","A fridge was too expensive.","Students could build shelves."],0,"“Did not have enough space” giải thích vì sao tiệm bánh cần một địa điểm khác."],
["What does “its” in paragraph 2 refer to?",["The bakery","The library","The fridge","The town"],1,"Trong “a nearby library to put a wooden shelf by its entrance”, lối vào thuộc thư viện."],
["What did Kim's sign make clear?",["Who baked the bread","When the library closed","What the bags contained","Who could take the bread"],3,"Dòng “Free bread for everyone” cho thấy ai cũng có thể nhận bánh."],
["What can we infer about May?",["She wants to stop sharing bread.","She also wants to prevent waste at the source.","She wants to open another shop.","She is worried about library members."],1,"May vẫn muốn nướng ít hơn vào ngày vắng khách. Cô muốn hạn chế bánh dư ngay từ đầu."]]},
{title:"A Walk Before Breakfast",topic:"Thói quen hằng ngày",text:`Last month, Ben tried a small experiment. Every morning, he left his phone at home and took a short walk before breakfast. He had always thought his street was noisy, especially when he was waiting for the bus. At seven in the morning, however, he could hear birds in the trees.

For the first few days, Ben kept reaching into his empty pocket. Later, he began to notice things he usually missed, such as a small garden behind the post office. One morning, he stopped to help a neighbour carry a box. They now say hello whenever they meet.

Ben had hoped that walking would help him get more exercise. To his surprise, the biggest change was in his work. When he sat down at his desk, he knew which task to start first. He plans to continue his morning walks, even if he has only ten minutes to spare.`,
qs:[
["What did Ben leave behind?",["His keys","His phone","His bag","His watch"],1,"“Left his phone at home” nghĩa là để điện thoại ở nhà."],
["What surprised Ben about his street in the morning?",["It was full of buses.","Many shops were open.","The trees were gone.","It was quiet enough to hear birds."],3,"Ben nghĩ phố ồn nhưng lúc 7 giờ lại nghe thấy tiếng chim."],
["Why does Ben greet a neighbour now?",["They met when he helped carry a box.","They work together.","They take the same bus.","They look after a garden."],0,"Ben dừng lại giúp bê thùng và sau đó hai người chào nhau mỗi khi gặp."],
["What was the main unexpected benefit?",["Saving money","Arriving at work earlier","Knowing how to start his work","Having longer breaks"],2,"“He knew which task to start first” là thay đổi lớn nhất."],
["What will Ben probably do on a busy morning?",["Skip work","Take a short walk","Wait for a neighbour","Leave home after lunch"],1,"“Even if he has only ten minutes” cho thấy Ben vẫn sẽ đi bộ khi ít thời gian."]]}
);
const skills=[
 {name:'Listening',vi:'Nghe',ico:'headphones',info:'35 câu',dur:40,about:'Nghe thông báo, hội thoại và bài nói. Xem câu hỏi trước khi nghe, chú ý thông tin được đính chính.'},
 {name:'Reading',vi:'Đọc',ico:'book',info:'40 câu',dur:60,about:'Đọc lướt để nắm ý chính, sau đó tìm từ khóa và đối chiếu chi tiết trong từng đoạn.'},
 {name:'Writing',vi:'Viết',ico:'pen',info:'2 bài',dur:60,about:'Tập viết email khoảng 120 từ và bài luận khoảng 250 từ. Đọc bài mẫu sau khi tự viết.'},
 {name:'Speaking',vi:'Nói',ico:'mic',info:'3 phần',dur:12,about:'Nghe câu hỏi, tự trả lời và nghe lại bản ghi. Cố gắng đưa ra lý do và một ví dụ cho mỗi ý.'}
];
const sTips=[
 ['Trả lời trực tiếp, nêu lý do rồi bổ sung một ví dụ ngắn.','Tôi trả lời đủ hai chủ đề.','Tôi nói trọn câu, có lý do hoặc ví dụ.','Tôi giữ nhịp nói tự nhiên và phát âm rõ.'],
 ['Dành khoảng 1 phút để chọn phương án. Nêu hai lý do, so sánh với cả hai phương án còn lại rồi chốt lựa chọn.','Tôi chọn rõ một trong ba phương án.','Tôi đưa ra lý do và so sánh hai phương án còn lại.','Tôi có câu kết và ít ngập ngừng.'],
 ['Ghi ba từ khóa trong 1 phút. Trình bày các ý, đưa ví dụ rồi trả lời câu hỏi mở rộng.','Tôi giới thiệu chủ đề và triển khai các ý chính.','Tôi có ví dụ cụ thể, từ nối và kết luận.','Tôi trả lời các câu hỏi mở rộng, phát âm rõ.']
];
const catalog={};
const L=[...listening,...testListening].map((g,i)=>g.clips.map((cl,j)=>({...cl,part:g.part,title:g.title,src:'audio/l'+i+'-'+j+'.mp3'})));
const speechUnits=speeches.map((a,i)=>({...a,index:i,checks:sTips[a.part-1].slice(1)}));
function unit(id,skill,title,minutes,sections,tag){
 let k=0;
 const groups=sections.map((g,j)=>({...g,first:k,idx:j,items:(g.qs||[]).map(q=>({q,n:k++,group:j}))}));
 catalog[id]={id,skill,title,minutes,groups,items:groups.flatMap(g=>g.items),tag,mock:id.startsWith('m')}
}
listening.forEach((g,i)=>unit('l'+i,0,g.title,[8,6,7,6,7][i],L[i],'Part '+g.part));
extraReads.forEach((g,i)=>unit('r'+i,1,g.title,i===3?5:7,[g],g.topic));
writings.slice(0,4).forEach((w,i)=>unit('w'+i,2,w.title,w.part===1?20:40,[w],w.part===1?'Task 1 · Email':'Task 2 · Bài luận'));
const snames=['Tương tác xã hội','Thảo luận giải pháp','Phát triển chủ đề'];
speechUnits.slice(0,7).forEach((s,i)=>unit('s'+i,3,s.title,s.part+2,[s],'Part '+s.part+' · '+snames[s.part-1]));
[L.slice(5).flat(),readings,writings.slice(4),speechUnits.slice(7)].forEach((gs,i)=>unit('m'+i,i,'Thi thử '+skills[i].name,skills[i].dur,gs,skills[i].info));
const practice=i=>Object.values(catalog).filter(x=>!x.mock&&x.skill===i);
const schedule=[
 {label:'Khởi động',detail:'Làm quen với thông báo ngắn, một bài đọc và hai chủ đề nói.',ids:['l0','r0','s0']},
 {label:'Luyện từng dạng',detail:'Tập nghe ý chính, viết đủ hai dạng bài và luyện nói có ví dụ.',ids:['l1','r1','w0','s1','l2','w1','s2']},
 {label:'Thi thử',detail:'Làm thử bốn kỹ năng có bấm giờ. Bạn có thể nghỉ giữa các kỹ năng.',ids:['m0','m1','m2','m3']},
 {label:'Củng cố',detail:'Luyện lại các dạng còn yếu và xem câu sai trong Sổ tay.',ids:['l3','r2','s3','w2','l4','s4','w3','s5']},
 {label:'Ngày thi',detail:'Đọc một đoạn ngắn, khởi động giọng nói và dành thời gian nghỉ ngơi.',ids:['r3','s6']}
];
const formats=[
 'Phần 1 gồm 8 thông báo hoặc trao đổi ngắn. Phần 2 gồm 3 hội thoại với 12 câu hỏi. Phần 3 gồm 3 bài nói với 15 câu hỏi.',
 '4 văn bản với tổng cộng khoảng 1.900–2.050 từ. Mỗi bài có 10 câu hỏi về thông tin, ý chính, từ vựng và suy luận.',
 'Task 1 là thư hoặc email khoảng 120 từ, chiếm 1/3 điểm. Task 2 là bài luận khoảng 250 từ, chiếm 2/3 điểm. Bạn có thể chia thời gian thành 20 và 40 phút.',
 'Phần 1 trả lời về hai chủ đề. Phần 2 chọn một trong ba giải pháp và giải thích vì sao loại hai phương án còn lại. Phần 3 phát triển chủ đề rồi trả lời câu hỏi mở rộng.'
];
const tips=[
 ['Nghe con số cuối cùng','Khi nghe “usually … but today …”, hãy kiểm tra xem thời gian hoặc địa điểm nào vừa được thay đổi.'],
 ['Tìm từ đồng nghĩa','Đề hỏi “cheap”, bài đọc có thể dùng “costs very little”. Đọc cả câu trước và sau từ khóa để kiểm tra nghĩa.'],
 ['Trả lời đủ ý trong email','Gạch ra từng câu hỏi trong thư gốc. Sau khi viết, tìm một câu trả lời tương ứng cho mỗi câu hỏi.'],
 ['Kéo dài câu trả lời','Hãy thử nói theo thứ tự ý chính, lý do, ví dụ. Chẳng hạn, “I like cycling because it helps me relax. I often ride around the lake on Sundays.”'],
 ['Phân bổ giờ viết','Dành khoảng 20 phút cho email và 40 phút cho bài luận, bao gồm vài phút cuối mỗi bài để kiểm tra lỗi.']
];
const phraseBank=[
 ['Nêu ý kiến','In my view, the best option is …','Theo mình, phương án tốt nhất là …','In my view, the best option is to study in the library.'],
 ['Đưa lý do','The main reason is that …','Lý do chính là …','The main reason is that I can concentrate better there.'],
 ['Đưa ví dụ','For instance, …','Chẳng hạn như …','For instance, I can review my notes on the bus.'],
 ['So sánh','Compared with …, …','So với …, …','Compared with taking a taxi, going by bus is much cheaper.'],
 ['Nêu mặt trái','One drawback is that …','Một hạn chế là …','One drawback is that there is little time for exercise.'],
 ['Nhượng bộ','Although …, …','Mặc dù …, …','Although the course is difficult, I enjoy the practical lessons.'],
 ['Đề nghị lịch sự','Would it be possible to …?','Liệu có thể … được không?','Would it be possible to change my class?'],
 ['Gợi ý','If I were you, I would …','Nếu mình là bạn, mình sẽ …','If I were you, I would book the tickets early.'],
 ['Nêu kết quả','As a result, …','Kết quả là …','As a result, more students arrived on time.'],
 ['Kể trải nghiệm','I used to …, but now …','Trước đây tôi thường …, nhưng giờ …','I used to drive to work, but now I cycle.'],
 ['Kết thư','I look forward to hearing from you.','Tôi mong nhận được hồi âm.','Thank you for your time. I look forward to hearing from you.'],
 ['Kết luận','To sum up, I believe that …','Tóm lại, tôi cho rằng …','To sum up, I believe that exercise is important for all students.']
];
