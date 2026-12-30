/** Part 7 지문 추가분 6. 직접 만든 지문이다. */
module.exports = require('./parse')(`
@ 공지|Cash Handling|현금 마감 절차
Cashiers must count their drawer with a supervisor at the end of each shift. Record the total on the yellow form and sign it. Differences of more than $5 should be reported to the store manager the same day.
? 주제·목적|Who is the notice for?|Cashiers|Delivery drivers|Customers|Cleaners|계산원 대상이다.
? 세부 사항|Who counts the money with the cashier?|A supervisor|Another cashier|A bank clerk|The customer|감독자와 함께 센다.
? 세부 사항|When must a large difference be reported?|On the same day|Within a week|At month end|Before the shift|당일 보고한다.
@ 이메일|Window Seat Request|자리 변경 요청
Hi Carla,
When Ben moves to the Jeju branch next month, his desk by the window will be free. I have trouble seeing my screen under the ceiling light at my current spot. Could I move there? I'm happy to do the move myself after hours.
? 주제·목적|Why did the writer contact Carla?|To ask to change desks|To request a transfer to Jeju|To order a lamp|To report Ben|창가 자리를 요청한다.
? 세부 사항|What problem does the writer have now?|Glare or lighting makes the screen hard to see.|The desk is broken.|The area is noisy.|The chair is too low.|천장 조명 때문이다.
? 추론|What is suggested about Ben?|He will work at another location.|He is retiring.|He is Carla's manager.|He dislikes his desk.|제주 지점으로 옮긴다.
@ 광고|Catering for Meetings|회의 도시락 광고
Let Basil & Co. handle your next meeting. Our lunch boxes start at $9 and include a sandwich, salad, and cookie. Order by 3 P.M. for delivery the next day. Orders of fifteen boxes or more are delivered free within the downtown area.
? 세부 사항|What comes in a lunch box?|A sandwich, salad, and cookie|Soup and bread|A drink and fruit|Rice and fish|샌드위치, 샐러드, 쿠키다.
? 세부 사항|When must an order be placed for tomorrow?|By 3 P.M.|By noon|By 9 A.M.|By 5 P.M.|3시까지다.
? 추론|Which order would likely include free delivery?|Twenty boxes to a downtown office|Ten boxes to a downtown office|Thirty boxes to a distant suburb|Five boxes picked up|시내 15개 이상이다.
@ 문자 메시지|Client Arrival|고객 마중 대화
Ana Sol (2:05): Mr. Ito's train is running forty minutes late.
Ben Ng (2:06): Our meeting was set for 2:30. Should I move it to 3:15?
Ana Sol (2:07): Make it 3:30 to be safe.
Ben Ng (2:08): Will do. I'll tell the others and keep the room.
? 세부 사항|Why will the meeting time change?|A visitor's train is delayed.|The room is taken.|Mr. Ng is late.|The client canceled.|열차가 40분 늦다.
? 의도|At 2:07, what does Ms. Sol mean when she writes, "to be safe"?|She wants extra time in case of more delay.|She is worried about an accident.|She wants a guard present.|She wants to lock the room.|여유를 두자는 뜻이다.
? 다음 행동|What will Mr. Ng do?|Inform the other attendees|Go to the station|Cancel the room|Call a taxi|다른 사람들에게 알린다.
@ 기사|Glassworks Hires|유리 공장 채용 기사
Vitra Glassworks announced Monday that it will add sixty jobs at its Dunmore plant. The company recently won a contract to supply windows for new apartment buildings in the region. Hiring begins in August, and no experience is needed for most positions, as the firm will train new workers.
? 주제·목적|What is the article about?|New jobs at a factory|A plant closing|Apartment prices|A training school|60개 일자리 소식이다.
? 세부 사항|Why is the company hiring?|It received a large contract.|Workers are retiring.|It opened a store.|It moved to Dunmore.|창문 공급 계약을 땄다.
? 추론|What is suggested about applicants?|Many need no prior experience.|They must own tools.|They must live in the plant.|They start in June.|대부분 경험이 필요 없다.
@ 안내문|Hotel Checkout|호텔 퇴실 안내
Checkout is at 11 A.M. Guests may request a late checkout until 2 P.M. for $20, subject to availability. Leave your key card in the box by the elevator, and your bill will be e-mailed. Luggage can be stored at the desk for free until 8 P.M.
? 세부 사항|What is the fee for a late checkout?|$20|Free|$11|$8|20달러다.
? 세부 사항|Where should key cards be left?|In a box near the elevator|At the restaurant|In the room|With a driver|승강기 옆 상자다.
? 추론|What can a guest with a 7 P.M. train do?|Leave bags at the desk|Keep the room free until 7|Store bags in the elevator|Get a refund|8시까지 무료 보관이다.
@ 이메일|Printer Contract|복합기 임대 갱신 제안
Dear Ms. Rahman,
Your three-year printer lease ends on August 31. If you renew, we will replace your current machine with a newer model at the same monthly price. If you prefer not to renew, please let us know by July 31 so we can arrange collection.
? 주제·목적|What is the e-mail about?|The end of a lease|A repair visit|A late payment|A paper order|임대 만료 안내다.
? 세부 사항|What is offered for renewing?|A newer machine at no extra monthly cost|A month free|Free paper|A second printer|같은 가격에 새 기종이다.
? 세부 사항|By when should a non-renewal be reported?|July 31|August 31|June 30|September 1|7월 31일이다.
@ 공지|Wet Floors|바닥 왁스 작업
The floors on levels two and three will be waxed Friday after 7 P.M. Please remove bags and cables from the floor before leaving. The areas will be dry by Saturday morning.
? 세부 사항|What are staff asked to do?|Clear items off the floor|Stay late to help|Wax their desks|Come in Saturday|바닥 물건을 치운다.
? 세부 사항|When will the work begin?|Friday evening|Friday morning|Saturday|Thursday night|금요일 7시 이후다.
@ 광고|Language Exchange|언어 교환 모임
Practice English or Korean at our free language exchange, every Wednesday from 7 P.M. at Moa Café. Participants spend half the time in each language. No registration is needed, but please buy at least one drink to support the café.
? 세부 사항|What is true about the event?|It costs nothing to join.|It requires registration.|It is held weekly on weekends.|It is only for Korean speakers.|무료 모임이다.
? 세부 사항|What are participants asked to do?|Purchase a beverage|Bring a textbook|Sign up online|Arrive early|음료 하나를 산다.
? 추론|How is the time divided?|Equally between two languages|Mostly in English|By skill level only|Into three parts|절반씩이다.
@ 이메일|Expense Question|출장비 질의와 답변
From: Jun Park
Can I claim the taxi I took from the airport? I did not get a receipt, only the card charge on my phone.
@@ 이메일
From: Accounting
Yes. A screenshot of the card charge is enough for taxis under $40. Submit it with your travel form by Friday.
? 주제·목적|What does Mr. Park ask about?|Whether a cost can be claimed|How to book a taxi|Where to park|Why a card failed|택시비 청구 여부다.
? 연계|What can be inferred about the taxi fare?|It was probably under $40.|It was paid in cash.|It was refused.|It was over $100.|스크린샷으로 되는 조건이다.
? 세부 사항|What is due on Friday?|The travel form|The receipt from the driver|A new card|A flight ticket|출장 양식이다.
@ 일정표|Ferry Timetable|배 시간표와 문자
Harbor Line, weekdays
Depart Mainport: 8:00, 11:00, 15:00, 18:00
Trip time: 50 minutes. Bicycles: $3.
@@ 문자 메시지
I have a lunch meeting on the island at 12:00, and the office is five minutes from the dock. I'll bring my bike. - Sora
? 연계|Which ferry should Sora take?|11:00|8:00 only|15:00|18:00|11:50 도착, 12시 회의에 맞는 마지막 배다.
? 세부 사항|How long is the trip?|50 minutes|5 minutes|3 hours|18 minutes|50분이다.
? 연계|What extra charge will Sora pay?|$3|$5|$50|None|자전거 요금이다.
@ 웹 페이지|Workshop Fees|목공 수업 요금과 질문
Woodcraft Studio
Beginner bowl class: $60, materials included
Chair class: $220, wood costs $40 extra
Members receive 20% off class fees.
@@ 이메일
I'm a member and want to take the chair class in July. What will I owe in total? - R. Ferro
? 연계|How much will Mr. or Ms. Ferro likely pay?|$216|$260|$208|$176|수업료 176에 목재 40이다.
? 세부 사항|What is included in the bowl class price?|Materials|Lunch|A membership|Delivery|재료비 포함이다.
? 주제·목적|What does the e-mail ask?|The total cost of a class|The class location|A refund|A teacher's name|총액을 묻는다.
@ 안내문|Recycling Ink|잉크 카트리지 회수
Empty ink cartridges can now be dropped in the green box beside the mailroom. The supplier collects them monthly and gives our office a $2 credit for each one. The money will go toward the staff party.
? 세부 사항|Where should cartridges go?|In a box by the mailroom|In the trash|To the supplier by mail|On a desk|우편실 옆 초록 상자다.
? 세부 사항|What will the credit be used for?|A staff event|New printers|Charity|Office rent|직원 파티다.
@ 이메일|Dentist Hours|치과 진료 시간 변경
Dear patient,
Starting June, our clinic will open until 8 P.M. on Tuesdays and Thursdays. To make this possible, we will close at noon on Fridays. Existing Friday afternoon appointments will be moved; our staff will call you to choose a new time.
? 주제·목적|What is announced?|New opening hours|A new dentist|A price increase|A move|진료 시간 변경이다.
? 추론|Who will receive a phone call?|People booked for Friday afternoons|All new patients|Tuesday patients|People with unpaid bills|금요일 오후 예약자다.
? 세부 사항|On which days will the clinic stay late?|Tuesdays and Thursdays|Fridays|Mondays|Weekends|화, 목이다.
@ 공지|Lost Wallet|습득물 지갑
A brown leather wallet was found near the vending machines on Monday afternoon. To claim it, visit reception and describe at least two items inside. It will be given to the police if unclaimed by Friday.
? 세부 사항|How can the owner claim the wallet?|By describing its contents|By showing a photo of it|By paying a fee|By calling the police|안의 물건 두 가지를 말한다.
? 세부 사항|What happens after Friday?|It goes to the police.|It is thrown away.|It stays at reception.|It is mailed.|경찰에 넘긴다.
@ 광고|Storage Sale|서류 보관 서비스
Stop filling your office with boxes. PaperSafe collects, stores, and returns your files when you need them. Request any box online and receive it the next business day. The first two months are half price for new clients.
? 주제·목적|What service is offered?|Document storage|Paper supplies|Office cleaning|Computer repair|서류 보관이다.
? 세부 사항|How fast is a requested box delivered?|By the next business day|Within a week|In two months|The same hour|다음 영업일이다.
? 세부 사항|Who gets a discount?|New customers|All customers|Large firms|Online users only|신규 고객이다.
@ 이메일|Shift Swap|근무 교대 요청
Hi Mr. Kang,
I'm scheduled this Saturday, but my sister's wedding is that day. Priya has agreed to take my shift if I cover hers on Sunday the 14th. Is that all right with you?
? 주제·목적|What is the writer asking for?|Approval to exchange shifts|A day of sick leave|A pay raise|Wedding catering|근무 교대 승인이다.
? 세부 사항|Why can't the writer work Saturday?|A family wedding|A medical visit|A class|A trip abroad|여동생(언니) 결혼식이다.
? 추론|What has Priya offered?|To work on Saturday|To work both days|To drive the writer|To attend the wedding|토요일 근무를 대신한다.
@ 기사|Library Tool Loan|공구 대여 도서관
Riverton's public library now lends more than books. Since last month, cardholders can borrow drills, ladders, and sewing machines for a week at a time. The collection was donated by residents. So far the most requested item is a carpet cleaner.
? 주제·목적|What is the article mainly about?|A new lending service|A library closing|A hardware store|A sewing class|물건 대여 서비스다.
? 세부 사항|How were the items obtained?|They were donated.|They were bought with taxes.|They were rented.|They were made by staff.|주민 기증이다.
? 세부 사항|What is most popular?|A carpet cleaner|A drill|A ladder|A sewing machine|카펫 청소기다.
@ 안내문|Server Maintenance|서버 점검 안내
Our company e-mail will be unavailable Saturday from 10 P.M. to 2 A.M. while the server is updated. Messages sent during this time will arrive after service resumes. For urgent matters, use the team chat.
? 세부 사항|What will happen to e-mails sent during the work?|They will be delivered later.|They will be deleted.|They will bounce.|They go to chat.|복구 후 도착한다.
? 추론|What should someone with an urgent question do at 11 P.M. Saturday?|Use the team chat|Send an e-mail twice|Visit the server room|Wait until Monday|급하면 팀 채팅이다.
@ 이메일|Catalog Proof|카탈로그 교정 요청
Theo,
The printer needs our final catalog by Wednesday noon. I've checked pages 1 to 20. Could you look at 21 to 40, especially the prices? Last year two were wrong, and we had to print a correction slip.
? 세부 사항|What is Theo asked to do?|Check the second half|Design a cover|Call the printer|Set new prices|21~40쪽 확인이다.
? 추론|Why are prices mentioned?|A mistake happened before.|Prices went up.|The printer charges more.|Theo sets them.|작년에 두 개가 틀렸다.
? 세부 사항|When is the final version due?|Wednesday at noon|Friday|Monday morning|Page 20|수요일 정오다.
`);
