/** Part 7 단일 지문 추가분. 직접 만든 지문이다. */
module.exports = require('./parse')(`
@ 공지|Staff Cafeteria Hours|구내식당 운영 시간 변경
Starting October 1, the staff cafeteria will open at 7:30 A.M. instead of 8:00 A.M. to accommodate employees on the early shift. Lunch service will remain from 11:30 A.M. to 2:00 P.M. However, the cafeteria will no longer serve dinner, as fewer than twenty people a day have been using the evening service. Vending machines on the second floor will be restocked twice daily.
? 주제·목적|What is the purpose of the notice?|To announce changes to a dining service|To introduce a new chef|To raise food prices|To advertise vending machines|운영 시간 변경 안내다.
? 세부 사항|Why will dinner service end?|Too few employees use it.|The kitchen needs repairs.|The cook is retiring.|Food costs have risen.|하루 20명 미만이 이용한다.
? 추론|What is suggested about early-shift employees?|They will be able to eat breakfast earlier.|They work only in the evening.|They asked for more vending machines.|They do not use the cafeteria.|조기 근무자를 위해 30분 일찍 연다.
@ 광고|Desk Space for Rent|공유 사무실 광고
Need a quiet place to work? The Hive offers flexible desk space in the center of town. Choose a day pass, a ten-visit card, or a monthly membership. All options include high-speed Internet, printing of up to fifty pages a day, and free coffee. Monthly members also receive a locker and may reserve a meeting room for five hours a month at no charge. Stop by any weekday for a free tour.
? 세부 사항|What is offered to all customers?|Internet access|A personal locker|Meeting room hours|A free lunch|모든 상품에 인터넷, 인쇄, 커피가 포함된다.
? 세부 사항|What is an advantage of monthly membership?|Free use of a meeting room|Unlimited printing|Weekend tours|A private office|월 회원은 회의실 5시간이 무료다.
? 동의어|The word "flexible" in paragraph 1 is closest in meaning to|adaptable|bendable|weak|temporary|여기서는 "선택이 자유로운"이라는 뜻이다.
@ 문자 메시지|Delivery at the Loading Dock|배송 기사와의 문자 대화
Tom Becker (9:12): Hi Nina, the supplier's truck is at the front entrance. The driver says he has six pallets.
Nina Park (9:13): They should go to the loading dock. Can you send him around?
Tom Becker (9:14): The dock gate is locked, and I don't have a key.
Nina Park (9:14): Ask Luis in security. He opens it at 9:30 anyway.
Tom Becker (9:16): Got him. He's on his way.
Nina Park (9:17): Great. I'll be there in ten minutes to check the count.
? 세부 사항|What is the problem at 9:14?|A gate cannot be opened.|A delivery is incomplete.|A truck has broken down.|A key has been lost.|하역장 문이 잠겨 있다.
? 의도|At 9:16, what does Mr. Becker mean when he writes, "Got him"?|He has reached the security officer.|He has caught the driver.|He understands the instructions.|He has received the key from Nina.|Luis와 연락이 닿았다는 뜻이다.
? 추론|What will Ms. Park most likely do?|Verify the number of items delivered|Unlock the front entrance|Call the supplier|Move the truck|수량을 확인하러 간다고 했다.
@ 이메일|Conference Room Equipment|회의실 장비 교체 문의
From: Helen Osei
To: Facilities Team
Subject: Room 5B screen
Yesterday, during a video meeting with our partners in Lisbon, the screen in Room 5B went black twice. We finished the call on a laptop, which made it hard for everyone to see. We have another meeting with the same group next Thursday at 4 P.M. Could someone check the screen before then? If it cannot be fixed in time, please let me know so that I can book another room.
? 주제·목적|Why did Ms. Osei write?|To report faulty equipment|To schedule a trip to Lisbon|To order a laptop|To cancel a meeting|화면이 두 번 꺼진 문제를 알린다.
? 세부 사항|What happened during the meeting?|The participants used a laptop instead.|The partners left early.|The room was double-booked.|The sound stopped working.|노트북으로 통화를 마쳤다.
? 추론|What will Ms. Osei do if the problem is not solved?|Reserve a different room|Postpone the meeting|Buy a new screen|Travel to Lisbon|다른 방을 예약하겠다고 했다.
@ 기사|Old Mill to Become Market|옛 방앗간이 시장으로 탈바꿈
BRIDGEPORT (May 4): The Carver Mill, empty since 2009, will reopen next year as an indoor market. The developer, Lund Properties, plans space for thirty food and craft stalls. —[1]—. Priority will be given to businesses based in the county. —[2]—. Some residents have voiced concern about traffic on Mill Road. —[3]—. To address this, the company will build a parking area behind the building and has asked the city to add a bus stop. —[4]—.
? 세부 사항|What is indicated about the Carver Mill?|It has been unused for years.|It burned down in 2009.|It is owned by the city.|It is a food factory.|2009년부터 비어 있다.
? 세부 사항|Who will be favored as vendors?|Local businesses|National chains|Restaurants only|Former mill workers|카운티 업체를 우선한다.
? 문장 넣기|In which of the positions marked [1], [2], [3], and [4] does the sentence "Applications for stalls will open in September." best belong?|[1]|[2]|[3]|[4]|입점 공간 소개 뒤, 우선순위 설명 앞이 자연스럽다.
@ 안내문|Museum Membership|박물관 회원 혜택
Become a Friend of the City Museum. For an annual fee of $40, members enjoy unlimited free admission, a ten percent discount at the gift shop, and invitations to exhibition previews. Family memberships, at $70, cover two adults and up to three children. Members who join before March will also receive a tote bag designed by a local artist. Please note that fees are not refundable.
? 세부 사항|How much is a family membership?|$70|$40|$10|$110|가족 회원은 70달러다.
? 세부 사항|What will early members receive?|A bag|A free catalog|A guided tour|A second year free|3월 전 가입자에게 토트백을 준다.
? 추론|What is true about the membership fee?|It cannot be returned.|It is paid monthly.|It covers gift shop purchases.|It is free for children.|환불되지 않는다.
@ 회람|Visitor Parking Procedure|방문객 주차 절차 변경
TO: All department managers
Beginning Monday, visitors will no longer receive paper parking slips at reception. Instead, the host employee must register the visitor's license plate on the intranet at least one day in advance. Unregistered vehicles will be charged the public rate of $4 per hour. For same-day visits, reception can still enter the number, but only with a manager's approval. Please share this with your teams.
? 주제·목적|What is the memo about?|A new way to register visitors' cars|An increase in employee parking fees|The closing of reception|A change in visiting hours|방문객 차량 등록 방식 변경이다.
? 세부 사항|Who must register a license plate?|The employee being visited|The visitor|The security guard|The parking company|host employee가 등록한다.
? 추론|What is required for a visit arranged on the same day?|Permission from a manager|A payment of $4|A paper slip|An intranet password for visitors|당일 방문은 관리자 승인이 필요하다.
@ 채용 공고|Part-Time Tour Guide|시간제 관광 가이드 모집
Harbor Walks seeks a part-time guide for weekend walking tours of the old port district, April through October. Each tour lasts two hours and is conducted in English. Applicants should enjoy speaking to groups; knowledge of local history is helpful but not required, as two weeks of paid training will be provided. Ability in a second language is a plus. To apply, send a short video introducing yourself to jobs@harborwalks.example.
? 세부 사항|When will the guide work?|On weekends|Every weekday|Only in winter|At night|주말 도보 투어다.
? 세부 사항|What is NOT required of applicants?|Familiarity with local history|Comfort speaking to groups|English ability|A short video|역사 지식은 있으면 좋지만 필수는 아니다.
? 추론|What is suggested about the training?|Participants will be paid for it.|It takes place in October.|It is given in two languages.|It lasts two hours.|유급 교육 2주다.
@ 이메일|Your Recent Stay|호텔 투숙객 후속 메일
Dear Ms. Varga,
Thank you for staying at the Linden Hotel last week. I was sorry to read on your comment card that the noise from the elevator kept you awake. We have since had the motor serviced. As an apology, I have added a credit of $50 to your guest account, which you may apply to a future room or to meals in our restaurant. It is valid for one year. I hope you will give us another chance.
Sincerely, Marc Dubois, Guest Relations
? 주제·목적|Why did Mr. Dubois write?|To respond to a complaint|To confirm a new booking|To request a payment|To announce a restaurant|의견 카드의 불만에 답한다.
? 세부 사항|What problem did Ms. Varga experience?|A noisy elevator|A cold room|A late breakfast|A billing error|엘리베이터 소음으로 잠을 못 잤다.
? 세부 사항|What can the credit be used for?|Meals or lodging|Parking only|Gift shop items|Airport transfers|객실이나 식당에 쓸 수 있다.
@ 안내문|Recycling Electronics|전자 폐기물 수거 행사
The Eastfield Environmental Group will collect old electronics at the community center on Saturday, June 8, from 10 A.M. to 3 P.M. Computers, phones, cables, and small appliances are accepted free of charge. Because of special handling costs, there is a $5 fee for each monitor or television. Please erase personal data before bringing in any device. Working items will be repaired and donated to local schools.
? 세부 사항|For which item must people pay?|A television|A mobile phone|A cable|A computer|모니터와 TV만 5달러다.
? 세부 사항|What are people asked to do beforehand?|Delete their information|Repair their devices|Register online|Pack items in boxes|개인 정보를 지우고 오라고 했다.
? 추론|What will happen to devices that still function?|They will be given to schools.|They will be sold for profit.|They will be returned to owners.|They will be taken apart.|고쳐서 학교에 기부한다.
@ 채팅|Website Update|웹사이트 오류 수정 대화
Ana Cruz [2:02 P.M.] The new price list is live, but the order button on the mobile version isn't working.
Ben Shaw [2:04 P.M.] I see it too. It works on a computer, though.
Ana Cruz [2:05 P.M.] About half our orders come from phones.
Ben Shaw [2:06 P.M.] Should I switch back to yesterday's version while I fix it?
Ana Cruz [2:07 P.M.] But then the old prices would show.
Ben Shaw [2:08 P.M.] True. Give me an hour. I'll put a notice with our phone number on the mobile page in the meantime.
? 세부 사항|What is the problem?|A button does not work on phones.|The prices are wrong.|The Web site is down.|Orders are being duplicated.|모바일에서 주문 버튼이 안 된다.
? 의도|Why does Ms. Cruz write, "About half our orders come from phones"?|To stress that the issue is urgent|To suggest closing the site|To praise the mobile page|To report a sales record|주문의 절반이라 급하다는 뜻이다.
? 추론|What will Mr. Shaw do first?|Post a temporary notice|Restore yesterday's site|Change the price list|Call each customer|수리하는 동안 안내문을 올린다.
@ 편지|Policy Renewal Reminder|전문지 구독 갱신 안내
Dear Subscriber,
Your subscription to Logistics Monthly ends with the July issue. Renew by June 15 and you will pay last year's price of $48, even though our rate for new readers has risen to $56. A two-year renewal costs $90. Online access to our archive of past issues, previously sold separately, is now included with every subscription. Simply return the enclosed card or visit our Web site.
? 주제·목적|What is the purpose of the letter?|To encourage a reader to renew|To announce a new magazine|To bill for past issues|To apologize for a late delivery|갱신을 권한다.
? 세부 사항|How can the reader pay $48?|By renewing before a certain date|By ordering two years|By subscribing as a new reader|By reading only online|6월 15일까지 갱신하면 된다.
? 추론|What is suggested about the online archive?|It used to cost extra.|It contains only July issues.|It is closing soon.|It is free to the public.|이전에는 별도 판매였다.
@ 일정표|Orientation Day|신입 사원 오리엔테이션 일정
New Employee Orientation, Monday, March 4
9:00   Welcome and company overview (CEO Dana Whitfield), Auditorium
10:00  Benefits and payroll (Personnel Department), Room 201
11:15  Building tour, meet in the lobby
12:30  Lunch with your team leader, Cafeteria
2:00   Computer setup and security training (IT), Room 305
Please bring a photo ID and your bank details. Laptops will be handed out in the afternoon session.
? 세부 사항|Where will pay be discussed?|In Room 201|In the Auditorium|In Room 305|In the lobby|급여 설명은 201호다.
? 추론|When will employees most likely receive computers?|At 2:00|At 9:00|At 11:15|At 12:30|오후 IT 교육 때 나눠 준다.
? 세부 사항|What should attendees bring?|Bank information|A laptop|Lunch|A résumé|신분증과 계좌 정보다.
@ 리뷰|Product Review: AirDesk Lamp|책상 스탠드 사용 후기
★★★★☆ I bought the AirDesk lamp for my home office a month ago. The light is bright and easy on the eyes, and I love that the base charges my phone while I work. Assembly took only five minutes. My one complaint is that the touch switch is so sensitive that my cat turns it on at night. I contacted the company, and they explained how to lock the switch by holding it for three seconds. Problem solved.
? 세부 사항|What does the reviewer like about the lamp?|It can charge a phone.|It folds flat.|It was very cheap.|It changes color.|받침대가 휴대전화를 충전한다.
? 세부 사항|What problem did the reviewer mention?|The switch reacts too easily.|The light is too weak.|The parts were hard to assemble.|The charger stopped working.|고양이가 켤 만큼 민감하다.
? 추론|What is indicated about the company?|It provided a helpful answer.|It refunded the purchase.|It sent a new lamp.|It did not reply.|잠그는 방법을 알려 줘 해결됐다.
@ 공지|Annual Fire Drill|소방 대피 훈련 안내
The annual fire drill will take place sometime during the week of November 11. The exact time will not be announced in advance. When the alarm sounds, stop what you are doing, leave your belongings, and walk to the nearest exit. Do not use the elevators. Gather in the north parking lot, where your floor warden will take attendance. Employees with mobility difficulties should notify the safety office this week so that assistance can be arranged.
? 추론|Why is the exact time not given?|To test how people react without warning|Because it has not been decided by law|Because the alarm is broken|To avoid disturbing customers|예고 없는 훈련을 하려는 것이다.
? 세부 사항|What should employees do when the alarm rings?|Leave their things behind|Call the safety office|Take the elevator|Wait at their desks|소지품을 두고 나간다.
? 세부 사항|Who should contact the safety office in advance?|People who need help moving|Floor wardens|New employees|Visitors|거동이 불편한 직원이다.
@ 이메일|Catering Quote|행사 출장 요리 견적
Dear Mr. Alonso,
Here is the estimate you requested for your company's twentieth anniversary on September 14. For 120 guests, our seated dinner is $38 per person and our buffet is $29. Both include table linens and service staff. Beverages are charged separately. We require a deposit of 25 percent to hold the date, and the final number of guests must be confirmed one week before the event. Because September is busy, I recommend replying by the end of this month.
? 세부 사항|What is the event?|A company anniversary|A wedding|A product launch|A retirement|창립 20주년이다.
? 세부 사항|What costs extra?|Drinks|Tablecloths|Service workers|The date change|음료는 별도다.
? 추론|Why does the writer suggest replying soon?|The date may be taken by others.|Prices will double.|The menu will change tomorrow.|The venue is closing.|9월은 바쁜 달이다.
`);
