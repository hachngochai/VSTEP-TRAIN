// Original practice material. Word targets and suggested time budgets are separate.
const writings = [
{part:1,title:"Mời bạn đến Hà Nội",prompt:"You have received an email from your English friend, Alex.\n\n“I can spend one weekend in Hanoi next month. What is the easiest way to get around? Where should I stay, and what could we do together on Saturday?”\n\nWrite an email to Alex. Answer all three questions and explain your suggestions. Do not include your real name or address.",
outline:["Chào thân mật và bày tỏ niềm vui khi bạn sắp tới.","Gợi ý cách di chuyển và nơi ở, mỗi ý kèm một lý do.","Lên lịch thứ Bảy, mời bạn phản hồi rồi ký bằng tên giả."],
frames:["It was great to hear from you.","If I were you, I would …","Let me know what you think."],
checks:["Tôi đã trả lời đủ về đi lại, chỗ ở và lịch thứ Bảy.","Tôi dùng giọng thân mật, có lời chào và lời kết.","Tôi có lý do cụ thể cho các gợi ý."],
model:`Hi Alex,

It was great to hear from you! I’m really pleased that we can finally spend a weekend together in Hanoi.

The easiest way to get around the city centre is on foot. Most of the places you want to see are close together, and you can stop for a snack whenever you like. I suggest booking a small hotel near the lake because there are plenty of cafés in that area.

On Saturday morning, we could visit the Temple of Literature. After lunch, I’d love to take you to a cooking class where we can learn to make spring rolls. We can eat what we cook for dinner!

Let me know what time you arrive so I can meet you.

Best wishes,
Minh`},
{part:2,title:"Sinh viên đi làm thêm",prompt:"Some people think university students should have a part-time job. Others believe students should spend all their time studying.\n\nWrite an essay discussing both views and give your own opinion. Include reasons and relevant examples.",
outline:["Mở bài giới thiệu hai quan điểm và nêu lựa chọn của bạn.","Đoạn 1 giải thích lợi ích tài chính hoặc kỹ năng, kèm một ví dụ.","Đoạn 2 giải thích ảnh hưởng tới sức khỏe và việc học.","Kết bài nêu điều kiện giúp cân bằng công việc với học tập."],
frames:["Some people believe that …, while others argue that …","For instance, a student who …","In my view, the best solution is to …"],
checks:["Tôi đã bàn cả hai quan điểm rồi nêu ý kiến riêng.","Mỗi đoạn thân bài có lý do và ví dụ liên quan.","Kết bài nhất quán với lập trường ở mở bài."],
model:`Many university students work in shops or cafés after class. Some people believe this is useful preparation for adult life, while others think students need all their time for their courses. In my opinion, a small amount of work can be helpful if students choose their hours carefully.

On the one hand, a job gives young people a chance to learn skills outside the classroom. For example, a student who works in a busy restaurant must speak politely to customers and solve problems quickly. These skills can be useful in almost any career. Earning some money also allows students to pay for books and transport without asking their parents for help every week.

On the other hand, working too many hours can make studying difficult. A friend of mine used to finish work at eleven at night. He was often too tired to follow his morning lectures, and his marks fell during his first term. Students on courses with many practical classes may find it especially hard to keep a regular work schedule. They also need time to rest and meet friends.

I believe students should look for flexible jobs and start with one or two short shifts a week. During exam periods, they should be able to reduce their hours. Universities could help by offering jobs in libraries or sports centres on campus.

In conclusion, part-time work can provide useful experience and extra income. However, students should make sure their jobs leave enough time for their education and health.`},
{part:1,title:"Đổi lịch khóa học",prompt:"You are taking an English course at a language centre. Your work schedule has changed and you can no longer attend the Tuesday evening class.\n\nWrite an email to the course manager, Ms Brown. Explain the problem, suggest two alternative times and ask how to catch up on the lesson you missed.",
outline:["Chào người phụ trách và nêu khóa đang theo học.","Giải thích lý do đổi lớp và đưa ra hai khung giờ cụ thể.","Hỏi cách học bù, cảm ơn và kết thư lịch sự."],
frames:["I am writing to ask whether …","Would it be possible to …?","I would be grateful if you could …"],
checks:["Tôi đã nêu lý do, hai khung giờ và câu hỏi về học bù.","Tôi dùng cách xưng hô và lời kết lịch sự.","Các mốc thời gian rõ ràng, không mâu thuẫn."],
model:`Dear Ms Brown,

I am a student in the Tuesday evening English class. I am writing to ask whether I could move to another group for the rest of this term.

My manager has asked me to work late every Tuesday because a colleague is away. As a result, I missed yesterday’s lesson and will be unable to attend the next few classes. I am free on Thursday evenings after six and on Saturday mornings. Would it be possible to join a class at either of these times?

I would also be grateful if you could send me the materials from yesterday’s lesson. Please let me know which exercises I should complete before I join the new group.

Thank you for your help. I look forward to your reply.

Yours sincerely,
Sam Green`},
{part:2,title:"Giảm rác thải nhựa",prompt:"Many people buy food and drinks in single-use plastic containers every day.\n\nWrite an essay explaining the problems this causes and suggesting practical ways to reduce plastic waste. Support your ideas with examples.",
outline:["Nêu thói quen mua đồ mang đi và vấn đề phát sinh.","Giải thích hai hậu quả của rác nhựa với ví dụ gần gũi.","Đề xuất giải pháp cho cửa hàng, trường học hoặc người mua.","Kết bài gắn từng giải pháp với vấn đề chính."],
frames:["One major problem is that …","As a result, …","One way to deal with this issue is to …"],
checks:["Tôi chỉ ra vấn đề và giải pháp, có người chịu trách nhiệm cụ thể.","Ví dụ của tôi cho thấy giải pháp hoạt động thế nào.","Tôi đã rà lại số ít, số nhiều và dấu câu."],
model:`Buying lunch or coffee to take away is part of daily life for many people. The food may be gone in ten minutes, but the plastic box or cup often stays in the environment for years. This habit creates problems for both cities and wildlife.

One major problem is the amount of rubbish that local services have to collect. Near a busy office building, for instance, public bins can be full by early afternoon. When it rains, light plastic cups and bags may enter drains and block the flow of water. Some of this waste eventually reaches rivers, where birds and fish may eat small pieces of plastic by mistake.

There are several simple ways to improve the situation. First, cafés could offer a small discount to customers who bring their own cups. A clear sign near the door would remind regular visitors to carry one. Second, schools and offices could provide places where people can wash lunch boxes and fill water bottles. This would make it easier to use the same container every day.

Shops can also help customers who forget their own boxes. For example, a restaurant could lend them a reusable container for a small deposit. Customers would get their money back when they returned the box on their next visit.

In conclusion, plastic waste can make streets dirty and harm animals. If businesses and customers make reusable containers a convenient choice, they can reduce the amount of plastic thrown away after each meal in their community.`},
{part:1,title:"Chuyến thăm câu lạc bộ",prompt:"Your friend Jamie has written to you.\n\n“I would love to join your photography club for a day. When and where will you meet next time? What should I bring? I’m a complete beginner. What can I do to prepare?”\n\nReply to Jamie. Answer all the questions. Do not use your real name or address.",
outline:["Chào Jamie và xác nhận lời mời.","Cho biết giờ, địa điểm và đồ cần mang.","Gợi ý một việc chuẩn bị dễ làm rồi kết thư."],
frames:["I’d love you to join us.","Make sure you bring …","There’s no need to worry about …"],
checks:["Có cả thời gian và địa điểm chính xác.","Có đồ cần mang và cách chuẩn bị cho người mới.","Bố cục và giọng điệu phù hợp với bạn bè."],
model:`Hi Jamie,

I’m glad you’re interested in photography. I’d love you to join our group next weekend.

We’re meeting at the main gate of the city park at eight on Sunday morning. Try to arrive a few minutes early because we’ll walk to the lake together. The light is usually beautiful there in the morning.

You don’t need an expensive camera. Just bring your phone and make sure it is fully charged. A bottle of water and a hat would be useful too.

To prepare, try taking three pictures of the same object from different positions. We can look at them together and discuss which one works best. Our club leader is very friendly, so feel free to ask questions.

See you on Sunday!

Best,
Chris`},
{part:2,title:"Học trực tuyến",prompt:"An increasing number of people are taking online courses instead of attending classes in person.\n\nWrite an essay about the advantages and disadvantages of online learning. Do you think its advantages outweigh its disadvantages? Give clear reasons and examples.",
outline:["Giới thiệu xu hướng và trả lời câu hỏi so sánh.","Giải thích ưu điểm bằng một tình huống cụ thể.","Giải thích nhược điểm và mức độ ảnh hưởng của nó.","Kết luận ưu hay nhược điểm lớn hơn, trong hoàn cảnh nào."],
frames:["One clear advantage of … is …","However, this approach has some drawbacks.","On balance, I believe that …"],
checks:["Tôi phân tích cả ưu và nhược điểm.","Tôi trả lời rõ bên nào quan trọng hơn.","Ví dụ phù hợp và các ý được liên kết mạch lạc."],
model:`Online courses allow people to study almost any subject from home. Although learning through a screen can make communication more difficult, I believe the benefits are greater for adults who need to fit education around a busy schedule.

One clear advantage is that students can save time and money. Someone who lives far from a college may spend two hours on a bus each day. By joining a class online, that person can use the same time to practise new skills. Many courses also provide recorded lessons. When students find a topic difficult, they can watch the explanation again and take notes at their own speed.

However, online learning has some disadvantages. It is easy to lose attention when there are messages on a phone or other people in the room. In addition, students sometimes feel lonely because they have few chances to talk to classmates after a lesson. This can be a serious problem for anyone who needs regular encouragement to continue studying.

In my experience, these problems can be reduced with a little planning. Last year, I took an online language course and met two classmates for a short video call every Friday. We checked each other’s work and made plans for the following week. Having a regular meeting helped us finish the course.

Overall, online learning requires effort and good habits. For people with limited time or money, however, the opportunity to study at home is more valuable than the convenience of meeting a teacher in person every day.`}
];
