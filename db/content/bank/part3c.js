/** Part 3 대화 세 번째 묶음. 직접 만든 대화이다. */
module.exports = require('./parse')(`
@ 사무실 대화|명함 재주문|여자가 직함이 바뀌어 명함을 다시 주문해야 한다고 하자, 남자는 온라인 양식과 소요 기간을 알려 준다.
W: I was just made team leader, so I need new business cards.
M: Congratulations! You can order them through the purchasing page.
W: I have a conference on Monday. Will they be ready?
M: Orders take three days. If you submit it this morning, you'll have them Friday.
? 세부 사항|Why does the woman need new cards?|Her job title has changed.|She lost the old ones.|Her phone number is new.|The logo was redesigned.|팀장이 됐습니다.
? 세부 사항|What does the woman have on Monday?|A conference|A job interview|A day off|A training class|월요일에 학회가 있습니다.
? 추론|What will the woman most likely do this morning?|Submit an order|Visit a print shop|Call a client|Cancel a trip|오전에 내면 금요일에 받습니다.
@ 매장 대화|온라인 주문 수령|남자가 온라인으로 주문한 신발을 찾으러 왔지만 다른 지점으로 갔고, 여자는 내일까지 옮겨 주겠다고 한다.
M: Hi, I ordered some running shoes online for pick-up. Here's my confirmation number.
W: Thanks. It looks like they were sent to our Harbor Street store by mistake.
M: That's across town. Can they be brought here?
W: Certainly. They'll arrive tomorrow afternoon, and I'll give you a ten-dollar voucher for the trouble.
? 주제·목적|What is the man trying to do?|Collect an order|Return some shoes|Apply for a job|Find a street|주문품을 찾으러 왔습니다.
? 세부 사항|What went wrong?|The item was sent to another store.|The payment failed.|The size is sold out.|The number is invalid.|다른 지점으로 잘못 갔습니다.
? 세부 사항|What does the woman give the man?|A discount voucher|A free pair of socks|A full refund|A new confirmation number|10달러 상품권입니다.
@ 사무실 대화|교육 만족도|남자가 지난 교육이 너무 길었다는 의견이 많다고 하자, 여자는 다음에는 두 번으로 나누자고 한다.
M: I've read the feedback on last week's training. Most people liked the content but said four hours was too long.
W: I was afraid of that. Should we cut some material?
M: I'd rather keep it all. Maybe split it over two days?
W: Good idea. I'll check which afternoons the training room is open.
? 세부 사항|What did participants dislike?|The length of the session|The quality of the content|The size of the room|The trainer's voice|4시간이 너무 길었습니다.
? 세부 사항|What does the man suggest?|Dividing the course into two parts|Removing half the material|Hiring a new trainer|Holding it online|이틀로 나누자고 합니다.
? 다음 행동|What will the woman do?|Check room availability|Send a survey|Rewrite the materials|Call participants|교육실이 비는 오후를 확인합니다.
@ 인쇄소 전화|포스터 교정|여자가 포스터 시안의 날짜가 틀렸다고 알리고, 남자는 정오까지 수정본을 주면 일정에 맞출 수 있다고 한다.
W: Hello, I've just looked at the poster proof you sent. The festival date is wrong. It's the seventeenth, not the seventh.
M: I'm glad you caught that. We were about to start printing.
W: Can you still have them ready by Wednesday?
M: If you approve the corrected version by noon today, yes.
? 주제·목적|Why is the woman calling?|To report an error|To order more posters|To cancel a festival|To ask about prices|날짜 오류를 알립니다.
? 의도|What does the man mean when he says, "We were about to start printing"?|The mistake was found just in time.|The posters are already finished.|The printer is broken.|The order cannot be changed.|인쇄 직전에 발견해 다행이라는 뜻입니다.
? 세부 사항|What must the woman do by noon?|Approve a revised design|Make a payment|Pick up the posters|Send a new logo|수정본을 승인해야 합니다.
@ 호텔 대화|늦은 체크아웃|남자가 비행기가 저녁이라 늦은 퇴실을 요청하고, 여자는 2시까지는 무료이고 짐을 맡아 줄 수 있다고 한다.
M: My flight isn't until eight this evening. Could I check out late?
W: We can let you keep the room until two at no charge.
M: That helps. But what about the time after that?
W: We can hold your bags at the desk, and you're welcome to use the pool and showers.
? 세부 사항|Why does the man want a late check-out?|His flight leaves in the evening.|He has a meeting at the hotel.|He feels unwell.|His taxi is delayed.|8시 비행기입니다.
? 세부 사항|Until when may he keep the room for free?|2 P.M.|Noon|8 P.M.|6 P.M.|2시까지 무료입니다.
? 세부 사항|What does the woman offer for later?|Luggage storage|An airport shuttle|A second room|A meal coupon|짐을 맡아 주겠다고 했습니다.
@ 사무실 대화|화분 관리|여자가 사무실 식물이 시든다고 하자, 남자는 관리 업체가 지난달 계약이 끝났다고 알려 준다.
W: Have you noticed the plants in reception? They're turning brown.
M: The company that looked after them stopped coming. The contract ran out last month.
W: Can't we renew it? Visitors see those first.
M: I'll get a quote. Until then, I can water them on Mondays and Thursdays.
? 세부 사항|What problem does the woman notice?|Some plants look unhealthy.|The reception desk is empty.|Visitors are late.|The floor is dirty.|식물이 갈색으로 변합니다.
? 세부 사항|What is the reason?|A service agreement ended.|The watering system broke.|The plants get no light.|An employee resigned.|계약이 지난달 끝났습니다.
? 다음 행동|What will the man do in the meantime?|Water the plants|Remove the plants|Hire a gardener today|Close the reception|월목에 물을 주겠다고 했습니다.
@ 세 사람 대화|신제품 시식|두 사람이 새 음료 시식 결과를 묻자, 연구 담당자가 단맛을 줄이면 된다고 답한다.
M: Dr. Sato, how did the tasting go for the new juice?
F: Very well overall, but many testers found it too sweet.
W: Will changing the recipe delay production?
F: Not much. A new batch can be ready in a week.
M: Then let's test it again before we design the label.
? 주제·목적|What are the speakers discussing?|Results of a product test|A restaurant review|A factory inspection|A label printing error|새 주스 시식 결과입니다.
? 세부 사항|What did testers say?|The drink was too sweet.|The bottle was too small.|The color was dull.|The price was high.|너무 달다고 했습니다.
? 세부 사항|What does the man want to do before designing the label?|Run another test|Increase production|Lower the price|Hire more testers|다시 시험하자고 합니다.
@ 사무실 대화|연차 조정|남자가 동료의 휴가와 겹쳐 연차를 바꿔 달라고 부탁받고, 여자가 한 주 뒤로 미룰 수 있다고 한다.
M: Hana, you and Minho both asked for the week of the tenth off, and we can't have the whole accounts team away.
W: I haven't booked anything yet. I could take the following week instead.
M: That would be a great help.
W: No problem. I'll submit a new request this afternoon.
? 주제·목적|What is the problem?|Two vacation requests overlap.|A report is overdue.|A trip was canceled.|An employee has quit.|두 사람이 같은 주를 신청했습니다.
? 추론|Why can the woman change her plans easily?|She has made no reservations.|Her trip is free.|She works alone.|She has no vacation days.|아직 예약한 것이 없습니다.
? 다음 행동|What will the woman do this afternoon?|Send a revised request|Meet with Minho|Book a flight|Finish the accounts|새 신청서를 냅니다.
@ 병원 전화|검사 결과 안내|여자가 건강검진 결과를 묻자, 남자는 의사 검토 후 이메일로 보내겠다고 한다.
W: Hi, I had blood tests last Friday. Are the results in?
M: They've arrived, but Dr. Yang hasn't reviewed them yet.
W: I'm traveling from tomorrow. Could you e-mail them to me?
M: Sure. Once the doctor signs off, probably this evening, I'll send them to the address on your file.
? 세부 사항|Why is the woman calling?|To ask about test results|To book a test|To pay a bill|To change doctors|혈액 검사 결과를 묻습니다.
? 세부 사항|Why can the results not be given yet?|A doctor has not checked them.|The laboratory is closed.|The samples were lost.|The system is down.|의사 검토 전입니다.
? 세부 사항|When will the woman probably receive them?|This evening|Next Friday|In a week|After her trip|오늘 저녁쯤입니다.
@ 매장 대화|복합기 임대|남자가 복합기 임대 비용을 묻자, 여자는 2년 계약이면 수리비가 포함된다고 설명한다.
M: We're opening a small office and need a copier. Is it better to buy or lease?
W: If you print less than two thousand pages a month, leasing is usually cheaper.
M: What about repairs?
W: With a two-year lease, repairs and toner are included. I can prepare a quote for you.
? 주제·목적|What is the man interested in?|Getting a copier for an office|Repairing his printer|Renting an office|Selling used equipment|복사기를 알아봅니다.
? 세부 사항|What is included in a two-year lease?|Repairs and toner|Paper|Delivery abroad|A second machine|수리와 토너가 포함됩니다.
? 다음 행동|What will the woman probably do?|Prepare a price estimate|Visit his office today|Print a sample|Order toner|견적을 내겠다고 했습니다.
@ 사무실 대화|주간 보고 형식|여자가 보고서가 너무 길다는 말을 들었다고 하자, 남자는 한 쪽짜리 양식을 보여 준다.
W: The director said my weekly report is too detailed. She doesn't have time to read six pages.
M: She told me the same thing last year. I use a one-page template now.
W: Would you mind sharing it?
M: Not at all. It's in the shared folder under "Reports." Just keep the three headings.
? 세부 사항|What did the director say?|The report is too long.|The report is late.|The figures are wrong.|The format is unclear.|너무 자세해서 읽을 시간이 없다고 했습니다.
? 의도|Why does the man mention last year?|He faced the same issue.|He changed departments then.|The director was hired then.|The template expired.|자신도 같은 말을 들었습니다.
? 세부 사항|Where is the template?|In a shared folder|On the director's desk|In an old e-mail|On a Web site|공유 폴더에 있습니다.
@ 택배 전화|수령 서명|남자가 소포에 서명이 필요하다고 하자, 여자는 부재 중이라 접수처에 맡겨 달라고 한다.
M: Good afternoon, I have a package for Ms. Bae that requires a signature.
W: I'm out at a client's office until four. Can the receptionist sign for it?
M: As long as she's a company employee, that's fine.
W: She is. Her name is Mrs. Kwak, at the front desk on the second floor.
? 주제·목적|Why is the man calling?|To deliver a parcel|To arrange a meeting|To confirm an order|To sell a service|소포 배달입니다.
? 세부 사항|Where is the woman?|At a client's office|At the front desk|On vacation|In the lobby|4시까지 고객사에 있습니다.
? 추론|Who is Mrs. Kwak?|A receptionist|A client|A delivery driver|A manager at another firm|접수처 직원입니다.
@ 사무실 대화|자선 달리기|남자가 회사 자선 달리기 참가를 권하자, 여자는 뛰지는 못하지만 접수를 돕겠다고 한다.
M: Are you joining the company charity run on Sunday?
W: I hurt my knee last month, so running is out.
M: We also need people at the registration table.
W: That I can do. What time should I be there?
? 세부 사항|Why can the woman not run?|She has an injury.|She is traveling.|She has to work.|She missed the deadline.|무릎을 다쳤습니다.
? 의도|Why does the man mention the registration table?|To suggest another way to take part|To report a problem|To collect a fee|To cancel the event|뛰지 않고도 참여할 방법을 제안합니다.
? 다음 행동|What will the man probably tell her next?|A starting time|A race result|A doctor's name|A ticket price|몇 시까지 가야 하는지 물었습니다.
@ 창고 대화|지게차 점검|여자가 지게차에서 이상한 소리가 난다고 하자, 남자는 사용을 중지하고 업체에 연락하겠다고 한다.
W: The forklift in bay two is making a grinding noise.
M: Stop using it until it's been checked. I don't want anyone taking risks.
W: We have a container arriving at three.
M: I'll borrow the one from building B, and I'll call the service company right now.
? 세부 사항|What is the problem?|A machine sounds unusual.|A container is missing.|A door is stuck.|A worker is injured.|지게차에서 갈리는 소리가 납니다.
? 세부 사항|What is expected at three o'clock?|A shipment|An inspector|A new forklift|A meeting|컨테이너가 도착합니다.
? 다음 행동|What will the man do right away?|Contact a maintenance firm|Unload the container|Drive the noisy forklift|Buy a new vehicle|서비스 업체에 전화합니다.
@ 사무실 대화|홈페이지 사진|남자가 팀 사진을 홈페이지에 올려야 한다고 하자, 여자는 목요일에 사진사가 온다고 알려 준다.
M: The Web page for our team still has no photographs.
W: A photographer is coming on Thursday at eleven to take everyone's picture.
M: I'm visiting a supplier that morning.
W: She'll be here until two, so come when you get back.
? 주제·목적|What are the speakers talking about?|Taking staff photos|Visiting a supplier|Designing an office|Buying a camera|팀 사진 촬영입니다.
? 세부 사항|What conflict does the man have?|He will be out that morning.|He has no suit.|He dislikes photos.|He is on leave all week.|그날 오전 공급업체에 갑니다.
? 세부 사항|What does the woman say about the photographer?|She will stay until the afternoon.|She will come again Friday.|She works for a supplier.|She has already left.|2시까지 있습니다.
`);
