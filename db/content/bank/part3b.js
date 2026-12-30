/** Part 3 대화 두 번째 묶음. 직접 만든 대화이다. */
module.exports = require('./parse')(`
@ 사무실 대화|회의 자료 번역|여자가 일본 고객용 자료 번역을 부탁하고, 남자는 금요일까지 가능하다고 한다.
W: Ken, the clients from Osaka have asked for our proposal in Japanese. Could you translate it?
M: How long is it, and when do you need it?
W: About ten pages. We're sending it Monday morning.
M: I can finish it by Friday, but I'd like someone in sales to check the product names.
? 세부 사항|What does the woman ask the man to do?|Translate a document|Meet clients in Osaka|Design a product|Print a proposal|제안서의 일본어 번역을 부탁했습니다.
? 세부 사항|When will the proposal be sent?|On Monday|On Friday|Today|Next month|월요일 아침에 보냅니다.
? 세부 사항|What does the man request?|A review of some names|More money|A longer deadline|A new computer|제품명 확인을 영업팀에 부탁했습니다.
@ 매장 대화|가구 배송|남자가 책상 배송이 언제 되는지 묻고, 여자는 재고가 창고에 있어 금요일 배송이 가능하다고 한다.
M: I ordered a standing desk two weeks ago, and I haven't heard anything about delivery.
W: I apologize. Let me look it up. It arrived at our warehouse yesterday.
M: Great. I work during the day, so evenings are best for me.
W: We can deliver Friday between six and eight. The driver will call thirty minutes before arriving.
? 주제·목적|Why is the man talking to the woman?|To ask about a delivery|To return a desk|To apply for a job|To order a chair|배송 소식이 없어 문의합니다.
? 세부 사항|What does the man say about his schedule?|He is available in the evening.|He is away on Friday.|He works night shifts.|He has a day off tomorrow.|낮에 일해서 저녁이 좋다고 했습니다.
? 세부 사항|What will the driver do?|Phone before arriving|Assemble the desk|Collect a payment|Remove old furniture|도착 30분 전에 전화합니다.
@ 인사 대화|채용 면접 일정|두 사람이 지원자 면접 일정을 잡고, 여자는 한 지원자가 화상 면접을 요청했다고 알린다.
M: We've narrowed the applicants down to three. Can we interview them all next week?
W: Two are free on Tuesday. The third lives in Jeju and asked for a video interview.
M: That's fine with me. Just make sure the camera in room B works.
W: I'll test it this afternoon and send everyone the schedule.
? 주제·목적|What are the speakers arranging?|Job interviews|A training course|A company trip|A video advertisement|지원자 면접 일정입니다.
? 세부 사항|What did one applicant request?|Meeting online|A higher salary|A later start date|Travel expenses|화상 면접을 요청했습니다.
? 다음 행동|What will the woman do this afternoon?|Check some equipment|Call a fourth applicant|Book a flight|Write a job description|카메라를 시험해 보겠다고 했습니다.
@ 공항 대화|지연된 항공편|남자가 연결편을 놓칠까 걱정하자, 여자는 더 늦은 연결편으로 바꾸고 식사 쿠폰을 준다.
M: Excuse me. The board says my flight is delayed two hours. I have a connection in Hong Kong.
W: May I see your boarding pass? You're right, you won't make the three o'clock flight.
M: I have an important meeting in Sydney tomorrow morning.
W: There's another flight at five that lands at seven A.M. I'll move you to it and give you a meal voucher.
? 세부 사항|Why is the man worried?|He may miss a connecting flight.|He lost his passport.|His bag is too heavy.|His meeting was canceled.|연결편을 놓칠 수 있습니다.
? 세부 사항|What does the man say he has tomorrow?|A business meeting|A medical checkup|A family wedding|A job interview|시드니에서 중요한 회의가 있습니다.
? 세부 사항|What will the woman give the man?|A coupon for food|A hotel room|A cash refund|A seat upgrade|meal voucher는 식사 쿠폰입니다.
@ 사무실 대화|탕비실 물품|여자가 커피 원두 주문을 잊었다고 말하자, 남자는 근처 가게에서 사 오겠다고 한다.
W: We're completely out of coffee beans, and the department heads are meeting here at ten.
M: Didn't the monthly order come in?
W: I'm afraid I forgot to place it.
M: Don't worry. There's a shop on the corner that sells them. I'll run over now if you give me the company card.
? 세부 사항|What is the problem?|An item has run out.|A meeting room is locked.|A card was declined.|A shop is closed.|커피 원두가 떨어졌습니다.
? 세부 사항|What does the woman admit?|She did not place an order.|She broke a machine.|She missed a meeting.|She lost a card.|주문을 깜빡했다고 했습니다.
? 다음 행동|What will the man most likely do?|Go to a nearby store|Cancel the meeting|Call the supplier|Repair the coffee maker|모퉁이 가게에 다녀오겠다고 했습니다.
@ 출판사 대화|책 표지 선정|남자가 표지 시안 중 파란색을 고르자, 여자는 저자가 제목 글씨를 키워 달라고 했다고 전한다.
M: I've seen the three cover designs for the cookbook. The blue one stands out.
W: The author agrees, but she wants the title to be larger.
M: That should be easy. Is the designer still working with us?
W: Yes, I'll ask him to send a new version by Thursday, before it goes to the printer.
? 주제·목적|What are the speakers discussing?|A book cover|A restaurant menu|A kitchen design|A magazine article|요리책 표지 시안입니다.
? 세부 사항|What change does the author want?|A bigger title|A different color|A new photograph|A lower price|제목을 더 크게 해 달라고 했습니다.
? 세부 사항|What will happen after Thursday?|The book will be printed.|The author will visit.|A designer will be hired.|The sale will start.|인쇄로 넘어가기 전 목요일까지 받습니다.
@ 호텔 대화|행사장 온도|여자가 연회장이 너무 덥다고 하자, 남자는 시설 직원을 부르고 그동안 선풍기를 가져오겠다고 한다.
W: Excuse me, our dinner starts in thirty minutes, and the ballroom is really warm.
M: I'm sorry about that. The system was switched off this afternoon for maintenance.
W: Will it cool down in time? We're expecting eighty guests.
M: I'll have our engineer turn it on right away. Meanwhile, I'll bring in a few standing fans.
? 세부 사항|What is the woman's complaint?|A room is too hot.|The food is late.|The chairs are missing.|The music is loud.|연회장이 덥다고 했습니다.
? 세부 사항|Why was the system turned off?|For maintenance work|To save money|Because of a storm|At a guest's request|점검 때문에 껐습니다.
? 다음 행동|What will the man do while they wait?|Provide some fans|Serve drinks|Move the dinner outside|Call the guests|선풍기를 가져오겠다고 했습니다.
@ 사무실 대화|소프트웨어 구매|남자가 새 일정 관리 프로그램을 제안하고, 여자는 비용이 걱정이라며 무료 체험을 먼저 해 보자고 한다.
M: I think we should switch to that new scheduling program. It could save us hours every week.
W: It sounds useful, but the license is expensive for fifteen people.
M: They offer a thirty-day free trial.
W: Then let's try it with your team first. If it works well, I'll bring it to the director.
? 주제·목적|What does the man suggest?|Using a new program|Hiring a scheduler|Changing office hours|Reducing the staff|일정 관리 프로그램으로 바꾸자고 합니다.
? 세부 사항|What is the woman concerned about?|The cost|The training time|The security|The company's size|라이선스가 비싸다고 했습니다.
? 세부 사항|What will the speakers probably do first?|Test the product at no charge|Ask the director for money|Buy fifteen licenses|Contact another company|무료 체험을 팀에서 먼저 합니다.
@ 건설 현장 대화|비로 인한 작업 지연|여자가 비 때문에 외벽 도색이 밀린다고 하자, 남자는 실내 작업을 먼저 하자고 제안한다.
W: It's supposed to rain for the next three days. We can't paint the exterior in this weather.
M: The client wants the building finished by the twenty-fifth.
W: I know. Any ideas?
M: Let's have the painters do the interior hallways now and go outside once it's dry.
? 세부 사항|What is causing a delay?|Bad weather|A lack of paint|A broken ladder|A client complaint|비 때문에 외벽을 못 칠합니다.
? 세부 사항|When must the building be finished?|By the twenty-fifth|In three days|By the end of the year|Tomorrow|25일까지입니다.
? 세부 사항|What does the man propose?|Changing the order of tasks|Hiring more painters|Asking for more money|Using a different color|실내를 먼저 하자고 제안합니다.
@ 은행 대화|법인 계좌 개설|남자가 사업 계좌를 만들려 하자, 여자는 사업자 등록증이 필요하다고 안내한다.
M: I've just started a small catering company, and I'd like to open a business account.
W: Congratulations. Did you bring your business registration and an ID?
M: I have my ID, but the registration is at home.
W: We can fill out the application today, and you can upload the certificate through our app within a week.
? 세부 사항|What kind of business does the man have?|Food service|Construction|Clothing sales|Travel|catering은 음식 공급업입니다.
? 세부 사항|What is the man missing?|A registration document|A photo ID|A signature|An initial payment|등록증을 집에 두고 왔습니다.
? 세부 사항|How can the man provide the document later?|Through a mobile application|By regular mail|By fax|At another branch|앱으로 올리면 됩니다.
@ 사무실 대화|사내 설문 결과|여자가 설문에서 직원들이 유연 근무를 가장 원한다고 전하고, 남자는 관리자 회의에 안건으로 올리겠다고 한다.
W: The results of the staff survey are in. Over seventy percent want flexible working hours.
M: I expected that to be high. What came second?
W: Better equipment, especially monitors.
M: Both are reasonable. Send me a summary, and I'll put them on the agenda for Monday's managers' meeting.
? 세부 사항|What do most employees want?|Adjustable work hours|Higher pay|More holidays|A larger office|70퍼센트 이상이 유연 근무를 원합니다.
? 세부 사항|What is mentioned as the second request?|Improved equipment|Free lunches|Parking spaces|Training programs|모니터 같은 장비입니다.
? 다음 행동|What does the man ask the woman to do?|Send a short report|Conduct another survey|Order monitors|Cancel a meeting|요약본을 보내 달라고 했습니다.
@ 자동차 정비 대화|차량 수리|남자가 차 수리 상태를 묻자, 여자는 부품이 내일 오니 대여 차량을 제공하겠다고 한다.
M: Hi, I'm calling to check on the blue van I dropped off yesterday.
W: We found the problem. The battery and one belt need replacing, but the belt won't arrive until tomorrow.
M: I need a vehicle for deliveries today.
W: We have a loan van you can use at no charge. Just bring your license when you pick it up.
? 주제·목적|Why is the man calling?|To ask about a repair|To buy a new van|To schedule a delivery|To renew a license|맡긴 차의 상태를 묻습니다.
? 세부 사항|Why will the work take until tomorrow?|A part has not arrived.|The mechanic is away.|The shop is closing early.|Payment is required first.|벨트가 내일 옵니다.
? 세부 사항|What must the man bring?|His driver's license|A spare battery|His old receipt|Cash|면허증을 가져오라고 했습니다.
@ 학원 대화|야간 강좌 등록|여자가 엑셀 야간 강좌를 문의하자, 남자는 다음 강좌는 마감이지만 대기 명단에 올릴 수 있다고 한다.
W: I'd like to sign up for the evening spreadsheet course that starts next month.
M: I'm afraid that class is already full. There's another one in May.
W: May is too late. I need the skill for a new position.
M: I can put you on the waiting list. People often cancel during the first week of registration.
? 세부 사항|What does the woman want to take?|A software class|A language test|A cooking lesson|A driving course|스프레드시트 강좌입니다.
? 추론|Why does the woman need the course soon?|She is starting a different job role.|She is moving abroad.|Her company pays only this month.|She failed it before.|새 직책에 필요하다고 했습니다.
? 세부 사항|What does the man offer?|To add her to a waiting list|To give a private lesson|To refund a fee|To open a new class|대기 명단에 올려 주겠다고 했습니다.
@ 연구실 대화|장비 사용 예약|남자가 분석 장비를 쓰려 하는데, 여자는 예약이 꽉 찼지만 점심시간은 비어 있다고 알려 준다.
M: I need to run about six samples on the analyzer today. Is it available?
W: The booking sheet is full until five, except for the lunch hour.
M: An hour should be enough if I prepare everything beforehand.
W: Good. Put your name on the sheet now so no one else takes the slot.
? 세부 사항|What does the man need?|Time on a machine|A larger laboratory|Six assistants|A new sample|분석기를 써야 합니다.
? 세부 사항|When is the equipment free?|At lunchtime|After three o'clock|In the early morning|Tomorrow afternoon|점심시간만 비어 있습니다.
? 다음 행동|What does the woman advise the man to do?|Write down his name|Come back tomorrow|Ask a supervisor|Prepare fewer samples|예약표에 이름을 적으라고 했습니다.
@ 마케팅 대화|광고 효과|여자가 온라인 광고 이후 방문자가 늘었지만 구매는 그대로라고 하자, 남자는 결제 화면을 살펴보자고 한다.
W: Since the online ads started, visits to our site have doubled.
M: That's great. Are orders up too?
W: That's the strange part. They've barely changed.
M: Then people may be giving up at the payment page. Let's ask the developers to check how long it takes to load.
? 세부 사항|What has increased?|Website visitors|Product orders|Advertising costs|Customer complaints|방문자가 두 배가 됐습니다.
? 의도|What does the woman mean when she says, "That's the strange part"?|Sales did not rise as expected.|The ads were not published.|The website stopped working.|The developers disagreed.|방문은 늘었는데 주문이 그대로라 이상하다는 뜻입니다.
? 세부 사항|What does the man suggest checking?|The loading time of a page|The price of products|The design of the ads|The delivery company|결제 화면의 로딩 시간입니다.
@ 물류 대화|트럭 배차|남자가 배송 트럭 하나가 고장 났다고 알리자, 여자는 급한 주문부터 다른 트럭에 싣자고 한다.
M: Truck four broke down on the highway. It has twelve deliveries on board.
W: Are any of them urgent?
M: Two are medical supplies for the city hospital.
W: Send truck two to collect those first. I'll phone the other customers and explain that theirs will arrive tomorrow.
? 주제·목적|What problem are the speakers discussing?|A vehicle has broken down.|A customer canceled.|A highway is closed.|A warehouse is full.|4번 트럭이 고장 났습니다.
? 세부 사항|What is urgent?|Hospital supplies|Food for a party|Office furniture|Newspapers|병원 의료용품 두 건입니다.
? 다음 행동|What will the woman do?|Call some customers|Drive truck two|Repair the truck|Visit the hospital|나머지 고객에게 전화하겠다고 했습니다.
@ 사무실 대화|기념품 주문|여자가 창립 기념 머그컵에 로고가 잘못 인쇄됐다고 하자, 남자는 무료 재인쇄를 요청하겠다고 한다.
W: The anniversary mugs just arrived, but the logo is printed in green instead of blue.
M: Let me see the order form. It clearly says blue.
W: The ceremony is a week from today.
M: I'll call the printer and ask them to redo them at their expense. They usually need only three days.
? 세부 사항|What is wrong with the mugs?|The color is incorrect.|Some are broken.|The quantity is short.|The date is wrong.|파랑이어야 할 로고가 초록입니다.
? 세부 사항|When is the ceremony?|In one week|In three days|Tomorrow|In a month|일주일 뒤입니다.
? 의도|Why does the man say, "They usually need only three days"?|To show there is enough time|To complain about a delay|To suggest another printer|To postpone the ceremony|3일이면 되니 행사 전에 충분하다는 뜻입니다.
@ 세 사람 대화|회의실 겹침|두 팀이 같은 회의실을 예약했고, 관리 직원이 한 팀을 4층 회의실로 옮겨 준다.
W: Sorry, I think we have this room from two o'clock.
M: Really? My team booked it too. Grace, can you check the system?
F: It looks like both bookings were accepted. There's an error.
W: We have a video call with Berlin, so we need the big screen.
M: Then we'll take the room on the fourth floor. Grace, would you move our booking?
? 주제·목적|What is the problem?|A room was booked twice.|A screen is broken.|A call was canceled.|A meeting ran long.|같은 회의실이 두 번 예약됐습니다.
? 세부 사항|Why does the woman need this room?|It has a large screen.|It is on the fourth floor.|It has more chairs.|It is closer to her desk.|베를린과 화상 통화에 큰 화면이 필요합니다.
? 다음 행동|What will Grace most likely do?|Change a reservation|Call Berlin|Fix the screen|Join the video call|예약을 옮겨 달라는 부탁을 받았습니다.
@ 건강검진 대화|직원 건강검진|남자가 건강검진 신청 마감이 언제인지 묻고, 여자는 이번 주 금요일이며 오전 시간은 금방 찬다고 알려 준다.
M: When is the last day to sign up for the company health check?
W: This Friday. The morning slots are going fast, though.
M: I'd prefer a morning one since we're not supposed to eat beforehand.
W: There are still two on the eighteenth. If I were you, I'd reserve one now.
? 주제·목적|What are the speakers talking about?|A medical examination|A cooking class|A fitness contest|A company breakfast|직원 건강검진 신청입니다.
? 세부 사항|Why does the man prefer the morning?|He must not eat before the check.|He has meetings later.|The clinic closes at noon.|It is cheaper.|검진 전에 금식해야 합니다.
? 의도|What does the woman recommend?|Booking a time immediately|Skipping this year|Eating a light meal|Asking a doctor|If I were you는 조언입니다.
@ 사무실 대화|전화 시스템 교체|여자가 내일 전화 시스템이 교체된다고 알리고, 남자는 고객 전화를 휴대전화로 돌려 두겠다고 한다.
W: Just a reminder that the phone system is being replaced tomorrow morning. Lines will be down from nine to eleven.
M: I'm expecting a call from a supplier around ten.
W: You can forward your calls to your mobile before you leave today.
M: Good idea. Could you show me how? I've never done it.
? 세부 사항|What will happen tomorrow?|Telephones will be out of service.|A supplier will visit.|The office will be closed.|New computers will arrive.|9시부터 11시까지 전화가 안 됩니다.
? 세부 사항|What is the man expecting?|A phone call|A package|A visitor|An e-mail|10시쯤 공급업체 전화를 기다립니다.
? 다음 행동|What does the man ask the woman to do?|Demonstrate a procedure|Call the supplier|Buy a mobile phone|Delay the work|착신 전환 방법을 보여 달라고 했습니다.
@ 갤러리 대화|전시 작품 운송|남자가 조각 작품 운송 보험을 묻자, 여자는 작가가 직접 가져올 것이라고 한다.
M: Have we arranged insurance for moving the sculptures from the artist's studio?
W: The artist wants to bring them herself in her own truck.
M: They're still not covered once they enter the gallery, unless we add them to our policy.
W: I'll e-mail our agent the list of works and their values today.
? 주제·목적|What are the speakers preparing for?|An art exhibition|A studio sale|A truck rental|A building inspection|갤러리에서 조각 작품을 전시합니다.
? 세부 사항|How will the sculptures be transported?|By the artist|By a moving company|By mail|By gallery staff|작가가 직접 가져옵니다.
? 다음 행동|What will the woman send to the agent?|A list with prices|A photograph of the truck|A contract|A floor plan|작품 목록과 가치를 보냅니다.
`);
