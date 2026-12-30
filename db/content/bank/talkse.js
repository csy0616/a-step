/** Part 4 담화 추가분 5. 직접 만든 담화이며 브라우저 음성으로 들려준다. 제목 앞 F, M은 말하는 사람 목소리다. */
module.exports = require('./parse')(`
@ 사내 방송|F 승강기 교체 공사|승강기 한 대 사용 중지 안내
Attention, everyone. Starting tomorrow, the east elevator will be out of service for two weeks while it is replaced. Please use the west elevator or the stairs. Deliveries should be taken to the loading dock.
? 주제·목적|What is the announcement about?|An elevator replacement|A new loading dock|A fire exit|A delivery delay|승강기 교체 안내다.
? 세부 사항|How long will the work take?|Two weeks|Two days|One month|Until tonight|2주 걸린다.
? 세부 사항|Where should deliveries go?|To the loading dock|To the east lobby|To the stairs|To reception|하역장으로 보낸다.
@ 전화 메시지|M 안경 수리 완료|맡긴 안경을 찾아가라는 연락
Hello, this is Ravi from Clearview Opticians. Your glasses are repaired. The frame needed a new hinge, and there's no charge because it's still under warranty. We're open until seven tonight.
? 주제·목적|Why is the speaker calling?|A repair is finished.|A bill is overdue.|An eye test is due.|A store is moving.|수리 완료 연락이다.
? 세부 사항|Why is there no fee?|The item is under warranty.|The customer is a member.|The part was free.|The store made an error only.|보증 기간이다.
? 세부 사항|What is said about today?|The shop closes at seven.|The shop is closed.|A sale ends.|A doctor is absent.|7시까지 연다.
@ 회의 발언|F 배송 포장 개선|파손 신고가 늘어 포장을 바꾸자는 제안
Before we finish, I want to raise the damage reports. Broken items doubled last month, mostly glass jars. I suggest we switch to cardboard dividers. I've asked our supplier for a sample box, which should arrive Friday.
? 주제·목적|What problem does the speaker mention?|More items arrive broken.|Orders are late.|Costs rose.|Jars are out of stock.|파손이 늘었다.
? 세부 사항|What does the speaker suggest?|Using dividers in boxes|Changing couriers|Raising prices|Selling plastic jars|칸막이를 쓰자고 한다.
? 다음 행동|What will happen on Friday?|A sample will be delivered.|A meeting will be held.|The supplier will visit.|Orders will stop.|견본 상자가 온다.
@ 라디오 광고|M 요리 수업 모집|주말 요리 교실 광고
Want to cook like a chef? Saffron Kitchen offers Saturday classes in Thai, Italian, and Korean cooking. All ingredients are included, and you take your dishes home. Sign up this week to receive a free apron.
? 주제·목적|What is being advertised?|Cooking classes|A restaurant|Kitchen tools|A grocery delivery|요리 수업 광고다.
? 세부 사항|What is included?|Ingredients|A cookbook|Transportation|A meal voucher|재료비 포함이다.
? 세부 사항|How can listeners get an apron?|By registering this week|By attending twice|By bringing a friend|By buying a dish|이번 주 등록이다.
@ 안내 방송|F 도서 반납 마감|도서관 폐관 안내
The library will close in fifteen minutes. Please bring any items you wish to borrow to the front desk now. The self-checkout machines will stop working in five minutes. Books can be returned in the outside box after hours.
? 화자·장소|Where is the announcement being made?|At a library|At a bookstore|At a school cafeteria|At a museum|도서관이다.
? 세부 사항|What will happen in five minutes?|Self-checkout will close.|The building will lock.|The lights will go out.|A talk will begin.|무인 대출기가 멈춘다.
? 세부 사항|How can books be returned after closing?|In a box outside|By mail only|At the front desk|At a school|외부 반납함이다.
@ 투어 안내|M 초콜릿 공장 견학|견학 시작 안내
Welcome to the Bramble chocolate factory. Before we go in, please put on the hairnets from the basket. No photos inside the production area. At the end, you'll taste three varieties and may shop at our store with a ten percent discount.
? 세부 사항|What are listeners asked to wear?|Hairnets|Helmets|Gloves|Masks only|머리망을 쓴다.
? 세부 사항|What is prohibited?|Taking pictures|Eating lunch|Asking questions|Wearing coats|생산 구역 촬영 금지다.
? 다음 행동|What will happen at the end of the tour?|A tasting|A test|A video|A raffle|시식이 있다.
@ 전화 메시지|F 수도 점검 일정|관리사무소의 방문 일정 확인
Hi, this is Dana from building management. We need to check the water pressure in your unit on Wednesday afternoon. If you won't be home, please leave a key at the office. Call me back to confirm.
? 주제·목적|What is the message about?|A visit to an apartment|A rent increase|A lost key|A new tenant|수압 점검 방문이다.
? 세부 사항|What should the listener do if away?|Leave a key at the office|Turn off the water|Reschedule online|Ask a neighbor to call|열쇠를 맡긴다.
? 다음 행동|What is the listener asked to do?|Return the call|Send a photo|Pay a fee|Visit the office today|확인 전화를 달라고 한다.
@ 회의 발언|M 재택 근무 규정|주 2회 재택 안내
I have an update on remote work. From April, staff may work at home two days a week, but everyone must be in on Tuesdays for team meetings. Please enter your chosen days on the shared calendar by Friday.
? 주제·목적|What is the speaker discussing?|A remote work policy|A new calendar app|A holiday|A team lunch|재택 규정이다.
? 세부 사항|What day must everyone be in the office?|Tuesday|Friday|Monday|Thursday|화요일 회의다.
? 다음 행동|What should listeners do by Friday?|Record their days|Submit a report|Buy equipment|Choose a desk|공유 달력에 적는다.
@ 라디오 방송|F 교통 정보 다리 공사|퇴근길 교통 안내
This is your evening traffic update. The Han River Bridge is down to one lane for repairs, causing delays of about twenty minutes. Drivers heading north should use the Seongsu Bridge. Work is expected to finish on Sunday.
? 주제·목적|What is causing delays?|Bridge repairs|An accident|A parade|Heavy snow|다리 보수 때문이다.
? 세부 사항|What are northbound drivers advised to do?|Use another bridge|Leave earlier only|Take the subway|Wait until night|성수대교를 쓴다.
? 세부 사항|When should the work end?|Sunday|Tonight|Next month|Friday|일요일 완료 예정이다.
@ 시상식 연설|M 올해의 직원 발표|수상자를 소개하는 연설
It's my pleasure to announce our employee of the year. Over twelve months, she trained seven new hires and redesigned our ordering system, cutting errors by half. Please join me in congratulating Lena Park.
? 주제·목적|What is the purpose of the talk?|To present an award|To welcome new hires|To announce a retirement|To explain a system|수상자 발표다.
? 세부 사항|What did Ms. Park do?|Improved an ordering process|Opened a new branch|Hired seven managers|Wrote a manual|주문 시스템을 개선했다.
? 세부 사항|What was the result of her work?|Fewer mistakes|Higher prices|More meetings|Longer hours|오류가 절반으로 줄었다.
@ 전화 자동 응답|F 치과 자동 안내|진료 시간과 응급 번호 안내
Thank you for calling Bright Smile Dental. Our office is closed for the holiday and will reopen on Monday. If you have severe pain or swelling, please call our emergency line at the number that follows. To book an appointment, visit our Web site.
? 주제·목적|Why is the office closed?|It is a holiday.|It is being painted.|The dentist is ill.|It has moved.|휴일이다.
? 세부 사항|Who should call the emergency line?|People with severe pain|People booking a cleaning|New patients only|Suppliers|심한 통증일 때다.
? 세부 사항|How can listeners make appointments?|Online|By leaving a message|By visiting today|By e-mail to a nurse|웹사이트다.
@ 사내 방송|F 건강 검진 안내|회사 건강 검진 일정
Just a reminder that free health checks take place on the second floor next week. Each visit lasts about twenty minutes. Please sign up for a time slot on the intranet. Remember not to eat for eight hours before a blood test.
? 주제·목적|What is being announced?|Free health screenings|A new cafeteria|A gym membership|A safety drill|무료 검진이다.
? 세부 사항|How long does each visit take?|About twenty minutes|Eight hours|One hour|Five minutes|20분이다.
? 세부 사항|What should some employees avoid?|Eating before a blood test|Wearing glasses|Driving|Drinking water|채혈 전 금식이다.
@ 라디오 광고|M 창고 임대 광고|첫 달 무료 창고
Running out of space at home? BoxSafe offers clean, secure storage rooms in three sizes, open twenty-four hours with a personal code. Move in before the end of the month and pay nothing for your first thirty days.
? 주제·목적|What is being advertised?|Storage units|A moving company|Home cleaning|A security system|창고 임대다.
? 세부 사항|What feature is mentioned?|Around-the-clock access|Free trucks|Daily cleaning of items|Home delivery|24시간 출입이다.
? 세부 사항|What offer is made?|A free first month|Half price all year|A free lock|A free box set|첫 달 무료다.
@ 안내 방송|F 열차 객실 안내|조용한 객실 규칙
Welcome aboard the Friday express to Busan. Please note that car three is a quiet car, so no phone calls or music without headphones. The café in car five opens after we leave Daejeon.
? 화자·장소|Where is the announcement being made?|On a train|On a plane|In a library|At a theater|열차 안이다.
? 세부 사항|What is not allowed in car three?|Phone calls|Reading|Laptops|Sleeping|조용한 객실이다.
? 세부 사항|When will the café open?|After Daejeon|Before departure|At Busan|In the morning only|대전 출발 후다.
@ 회의 발언|M 고객센터 채팅 도입|채팅 상담을 시범 운영하자는 발언
Phone wait times are still over ten minutes. I propose adding live chat on our site, staffed by two people from noon to six. We can try it for one month and compare the numbers before deciding.
? 주제·목적|What issue does the speaker raise?|Long waits on the phone|Low sales|A slow Web site|Staff shortages in shipping|전화 대기가 길다.
? 세부 사항|What is proposed?|Offering online chat|Hiring ten people|Ending phone service|Extending hours to midnight|채팅 상담이다.
? 세부 사항|How long would the trial last?|One month|Six months|One week|Six hours|한 달이다.
@ 전화 메시지|F 꽃 배달 확인|행사용 꽃 주문 확인
Hello, this is Mia from Petal House. I'm calling about your order for the reception on Saturday. The white lilies aren't available, but we can use white roses at the same price. Please let me know by tomorrow.
? 주제·목적|Why is the speaker calling?|An item cannot be supplied.|A payment failed.|An address is wrong.|A date changed.|백합이 없다.
? 세부 사항|What alternative is offered?|A different flower|A discount|A later date|A refund only|흰 장미를 제안한다.
? 세부 사항|By when should the listener reply?|Tomorrow|Saturday|Next week|Tonight|내일까지다.
@ 사내 방송|M 주차장 도색|주차장 일부 폐쇄
Attention, staff. This weekend, painters will redo the lines in the parking garage. Levels one and two will be closed from Friday at eight P.M. to Monday at six A.M. Please remove your cars before then.
? 주제·목적|What will happen this weekend?|Parking lines will be painted.|A garage will be sold.|Gates will be replaced.|Cars will be washed.|주차선 도색이다.
? 세부 사항|Which areas will be closed?|Two levels|The entrance only|The whole building|The roof|1, 2층이다.
? 다음 행동|What are listeners asked to do?|Move their vehicles|Pay a fee|Work from home|Use the lobby|차를 빼 달라고 한다.
@ 투어 안내|F 옛 궁궐 야간 관람|야간 관람 안내
Good evening, and welcome to the palace night tour. Lanterns light the main path, but the side gardens are dark, so please stay with the group. We'll end at the pavilion, where traditional music begins at nine.
? 화자·장소|Who is the speaker?|A tour guide|A musician|A gardener|A security trainer|관람 안내자다.
? 세부 사항|Why should listeners stay together?|Some areas are unlit.|It is raining.|Tickets are checked.|The gates close early.|옆 정원이 어둡다.
? 다음 행동|What happens at nine?|A music performance|The tour begins|A lantern sale|Dinner is served|9시에 음악이 시작된다.
@ 라디오 방송|M 시민 마라톤 안내|대회 당일 안내
Sunday's city marathon starts at eight in front of City Hall. Runners can pick up their numbers on Saturday at the sports center. Several downtown streets will be closed until one, so plan your trip accordingly.
? 주제·목적|What event is being discussed?|A running race|A street market|A bike sale|A concert|마라톤이다.
? 세부 사항|Where can numbers be collected?|At the sports center|At City Hall|Online only|At the start line on Sunday|체육 센터다.
? 추론|What should drivers expect on Sunday morning?|Some road closures|Free parking|Cheaper fuel|New traffic lights|일부 도로 통제다.
@ 회의 발언|F 사내 동호회 지원|동호회 예산 안내
Good news from management: each employee club can now apply for up to three hundred dollars a year. The form asks for your plan and a list of members. Submit it to me by the end of March.
? 주제·목적|What is the news about?|Funding for employee clubs|A pay raise|A new office|A training course|동호회 지원금이다.
? 세부 사항|What must be included in a form?|A plan and member list|A receipt|A photo|A manager's letter|계획과 명단이다.
? 세부 사항|What is the deadline?|The end of March|Next year|Friday|The end of May|3월 말이다.
@ 안내 방송|M 마트 분실 아동|보호 중인 아이 안내
Attention shoppers. We have a young boy at the customer service desk, about five years old, wearing a red jacket. He says his mother's name is Sujin. Will Sujin please come to the desk near the main entrance?
? 주제·목적|What is the purpose of the announcement?|To find a child's parent|To announce a sale|To close the store|To report a lost bag|보호자를 찾는다.
? 세부 사항|What is the boy wearing?|A red jacket|A blue cap|Yellow boots|A green shirt|빨간 점퍼다.
? 세부 사항|Where should the parent go?|Near the main entrance|To the parking lot|To the toy section|To the back office|정문 근처 고객센터다.
@ 전화 메시지|F 면접 결과 통보|다음 면접 안내
Hi, Jordan. This is Priya from Northway Design. We enjoyed meeting you and would like you to come back for a second interview. Please prepare a short presentation of a project you've led. Are you free next Tuesday?
? 주제·목적|Why is the speaker calling?|To invite the listener to another interview|To reject an application|To offer a discount|To cancel a meeting|2차 면접 초대다.
? 세부 사항|What should the listener prepare?|A presentation|A writing test|References|A budget|프로젝트 발표다.
? 세부 사항|What does the speaker ask?|If Tuesday works|About salary|Where the listener lives|For a phone number|화요일 가능 여부다.
@ 라디오 광고|M 안과 검진 광고|첫 방문 할인
Screens all day? Your eyes need a break and a checkup. Visionary Eye Center offers thirty-minute exams with no referral needed. New patients pay half price this month, and we're open on Saturdays.
? 주제·목적|What service is advertised?|Eye examinations|Computer repair|Screen protectors|A gym|눈 검진이다.
? 세부 사항|What discount is offered?|Half price for new patients|Free glasses|Ten percent for students|A free second visit|신규 반값이다.
? 세부 사항|What is true about the center?|It opens on Saturdays.|It requires a referral.|It is closed this month.|It only treats children.|토요일에도 연다.
@ 사내 방송|F 사무실 냉장고 청소|금요일 냉장고 비우기
Friendly reminder: the kitchen refrigerator will be emptied this Friday at five. Label anything you want to keep with your name and date. Unmarked containers will be thrown away, including boxes.
? 주제·목적|What is the reminder about?|Cleaning out the refrigerator|A new kitchen|A food delivery|A party|냉장고 정리다.
? 세부 사항|What should employees do with items to keep?|Label them|Take them home on Monday|Put them in a drawer|Give them to a manager|이름과 날짜를 붙인다.
? 추론|What will happen to an unmarked box?|It will be discarded.|It will be donated.|It will be kept.|It will be sold.|버린다.
@ 회의 발언|M 신규 거래처 방문 준비|방문 일정 분담
Our client from Osaka arrives on the fourteenth. Sora will meet them at the airport, and I'll handle the factory tour. We still need someone to book dinner. Ideally somewhere with private rooms.
? 주제·목적|What is the speaker doing?|Assigning tasks for a visit|Reporting sales|Hiring a guide|Planning a holiday|방문 준비 분담이다.
? 세부 사항|What will Sora do?|Meet visitors at the airport|Lead a factory tour|Book dinner|Send a report|공항 마중이다.
? 의도|What does the speaker imply about dinner?|A volunteer is still needed.|It was canceled.|Sora booked it.|The client will pay.|예약할 사람이 필요하다.
@ 안내 방송|F 수영장 정기 점검|수영장 휴장
Members, please note that the swimming pool will be closed Monday through Wednesday for maintenance. The gym and sauna remain open. Morning swimming lessons will move to Thursday and Friday.
? 주제·목적|What will be closed?|The pool|The gym|The sauna|The whole club|수영장만 휴장이다.
? 세부 사항|What will happen to morning lessons?|They move to later in the week.|They are canceled for a month.|They move to the gym.|They become online.|목, 금으로 옮긴다.
? 세부 사항|What remains open?|The sauna|The pool|The café only|The parking lot only|체육관과 사우나다.
@ 전화 메시지|M 항공사 좌석 변경|좌석 배정 변경 알림
This is SkyBridge Airlines calling for Mr. Reyes. Because of an aircraft change on your Sunday flight, your seat has moved from 12A to 15A, still by the window. If you prefer another seat, use our app.
? 주제·목적|What change does the speaker report?|A new seat number|A canceled flight|A new departure city|A baggage fee|좌석이 바뀌었다.
? 세부 사항|Why did it change?|A different plane will be used.|The customer asked.|The flight was full only.|A payment was late.|기종 변경이다.
? 세부 사항|How can the listener choose another seat?|Through an app|By replying by mail|At the hotel|By calling a friend|앱에서 고른다.
@ 라디오 방송|F 날씨 눈 예보|내일 눈 예보
Now for tomorrow's forecast. Snow will begin around dawn and may reach ten centimeters by noon. The city asks residents to use public transportation. Conditions should improve by evening.
? 주제·목적|What is the broadcast about?|A weather forecast|A traffic accident|A city election|A holiday sale|일기 예보다.
? 세부 사항|What are residents asked to do?|Take public transport|Stay at school|Shovel the roads|Buy tires|대중교통 이용이다.
? 세부 사항|When should conditions get better?|In the evening|At dawn|At noon|Next week|저녁이다.
@ 회의 발언|M 종이 사용 줄이기|전자 결재 전환 안내
Our office printed forty thousand pages last quarter. Starting next month, expense approvals will be digital. You'll upload receipts from your phone. I'll run a short training session on Wednesday.
? 주제·목적|What is the speaker's main point?|Approvals will move online.|Printers will be replaced.|Expenses are frozen.|Phones will be issued.|전자 결재다.
? 세부 사항|What will employees upload?|Receipts|Contracts|Photos of staff|Time sheets only|영수증이다.
? 다음 행동|What will take place on Wednesday?|A training session|A printer repair|An audit|A lunch|교육이 있다.
@ 사내 방송|F 헌 컴퓨터 수거|오래된 장비 회수
IT will collect unused computers and monitors next Monday. Please put a yellow tag on each item and leave it beside your desk. Do not delete anything yourself; our technicians will erase the drives.
? 주제·목적|What will IT do?|Gather old equipment|Install new software|Test the network|Sell phones|오래된 장비 회수다.
? 세부 사항|How should items be marked?|With a yellow tag|With a name card|With tape on the floor|With a red pen|노란 꼬리표다.
? 세부 사항|What are employees told NOT to do?|Erase the drives|Leave items by desks|Contact IT|Keep monitors off|직접 지우지 말라고 한다.
@ 전화 메시지|M 견적 지붕 수리|지붕 수리 견적 안내
Hi, it's Carlos from Summit Roofing. I finished your estimate. Replacing the damaged tiles is about eight hundred dollars, but if the wood underneath is wet, it could be more. I'll check that before we start.
? 주제·목적|What is the call about?|A repair estimate|A new house|A late payment|An insurance form|수리 견적이다.
? 세부 사항|Why might the price rise?|Wood under the roof may be damaged.|Tiles are imported.|Weather is bad.|A permit is needed.|목재가 젖었을 수 있다.
? 다음 행동|What will the speaker do before starting?|Inspect the wood|Order a truck|Send an invoice|Paint the walls|목재를 확인한다.
@ 안내 방송|F 전시회 마감 안내|전시장 폐장 삼십 분 전
Visitors, the exhibition hall will close in thirty minutes. The gift shop will stay open an extra fifteen minutes. Coats left in the cloakroom must be collected before six.
? 화자·장소|Where is this most likely heard?|At an exhibition|At a train station|At an airport gate|At a factory|전시장이다.
? 세부 사항|What stays open longer?|The gift shop|The hall|The cloakroom|The café|기념품점이다.
? 세부 사항|What should visitors pick up before six?|Their coats|Their tickets|Their photos|Their maps|외투를 찾는다.
@ 라디오 광고|M 사무실 청소 업체|정기 청소 광고
Keep your office fresh with TidyWorks. Our teams come after hours, so your work is never interrupted. We use safe, plant-based cleaners. Call today for a free walk-through and price quote.
? 주제·목적|What kind of business is advertised?|A cleaning service|A plant shop|A moving firm|A security company|청소 업체다.
? 세부 사항|When do workers arrive?|Outside business hours|At lunchtime|Early on Sundays only|During meetings|업무 시간 이후다.
? 세부 사항|What is offered at no charge?|A visit and estimate|The first month|Cleaning supplies|Window washing|무료 방문 견적이다.
@ 회의 발언|F 매장 진열 변경|진열 위치를 바꾸자는 제안
Sales data shows that shoppers who pass the bakery buy more. I'd like to move our new snacks next to it this week. Ken, could you make signs for the shelf by Thursday?
? 주제·목적|What does the speaker want to change?|Where products are displayed|Store hours|The bakery menu|Staff uniforms|진열 위치다.
? 세부 사항|Why that location?|Shoppers there buy more.|It is cheaper.|It is colder.|It is near the exit only.|빵집 옆이 잘 팔린다.
? 다음 행동|What is Ken asked to do?|Prepare signs|Order bread|Count sales|Move the bakery|표지판을 만든다.
@ 전화 메시지|M 강사 섭외 회신|워크숍 강연 수락
Hello, this is Professor Lim returning your call. I'd be glad to speak at your workshop on the twentieth. Could you send me the room details and how long my talk should be? I'll need a microphone.
? 주제·목적|Why is the speaker calling?|To accept a speaking request|To cancel a class|To book a room|To sell equipment|강연을 수락한다.
? 세부 사항|What information does the speaker request?|The room details and talk length|The pay rate only|A list of attendees' e-mails|A parking permit|장소와 시간이다.
? 세부 사항|What equipment is needed?|A microphone|A projector|A whiteboard|A laptop|마이크다.
@ 사내 방송|F 자전거 통근 지원|자전거 구매 보조금
We're launching a bike-to-work benefit. Employees can receive up to two hundred dollars toward a bicycle. You must ride at least twice a week for three months. Forms are available from HR.
? 주제·목적|What is being introduced?|A benefit for cyclists|A parking fee|A bus pass|A sports day|자전거 통근 지원이다.
? 세부 사항|What is required of participants?|Cycling twice weekly|Buying a helmet|Joining a race|Working weekends|주 2회 이상이다.
? 세부 사항|Where can forms be obtained?|From human resources|From a bike shop|Online from the city|From security|인사팀이다.
@ 투어 안내|M 미술관 도슨트|전시 설명 시작
Good afternoon. In this gallery, all the works were created by local artists after 1990. Please don't touch the sculptures. We'll spend about ten minutes here before moving upstairs.
? 세부 사항|What do the works have in common?|They are by local artists.|They are all paintings.|They are very old.|They are for sale only.|지역 작가 작품이다.
? 세부 사항|What are listeners told not to do?|Touch the sculptures|Take notes|Sit down|Use headphones|조각품 손대지 말라고 한다.
? 다음 행동|Where will the group go next?|To another floor|To the café|To the exit|To a studio|위층으로 간다.
@ 안내 방송|F 놀이공원 운행 중단|기구 일시 중단 안내
Attention, guests. Due to strong winds, the Sky Wheel and the roller coaster are temporarily closed. All other rides are operating. We'll update you at the information booth every thirty minutes.
? 주제·목적|Why are some rides closed?|Because of wind|Because of a power failure|For annual repairs|Due to crowds|강풍 때문이다.
? 세부 사항|How often will updates be given?|Every half hour|Every hour|Once a day|Every ten minutes|30분마다다.
? 세부 사항|What is said about other rides?|They are running.|They are closed too.|They cost extra.|They close early.|정상 운행이다.
@ 전화 메시지|F 인쇄 확정 요청|시안 승인 요청
Hi Tom, it's Grace at Inkwell Printing. I sent you a proof of your brochure this morning. We need your approval by two to finish by Friday. Please check the phone number on the back.
? 주제·목적|What is the speaker asking for?|Approval of a proof|Payment|A new design|A delivery address|시안 승인이다.
? 세부 사항|What should the listener check?|A phone number|The cover color|The paper size|A date|뒷면 전화번호다.
? 세부 사항|When is approval needed?|By two o'clock|By Friday evening|Next week|By noon tomorrow|2시까지다.
@ 회의 발언|M 상반기 목표 점검|매출 목표 중간 점검
We're at sixty percent of our annual target after six months, which is ahead of schedule. Online orders led the growth. Our focus now is keeping delivery times under three days as volume increases.
? 주제·목적|What is the speaker reviewing?|Progress toward a goal|A hiring plan|A new warehouse design|Customer complaints only|목표 진척이다.
? 세부 사항|What drove the growth?|Internet orders|Store traffic|Price cuts|New branches|온라인 주문이다.
? 세부 사항|What is the next priority?|Fast delivery|Lower wages|More advertising|New products|배송 시간 유지다.
@ 라디오 방송|F 지역 축제 소식|음식 축제 안내
The Harbor Food Festival returns this weekend with over fifty vendors. Admission is free, but tasting tickets cost a dollar each. Organizers recommend taking the shuttle from Central Station because parking is limited.
? 주제·목적|What is the report about?|A food festival|A new station|A parking law|A fishing contest|음식 축제다.
? 세부 사항|What costs money?|Tasting tickets|Entry|The shuttle only|Maps|시식권이 유료다.
? 추론|Why should visitors use the shuttle?|There is little parking.|Roads are closed for repair.|It is faster than walking only.|It is required.|주차가 부족하다.
@ 사내 방송|M 승진 인사 발표|새 팀장 소개
I'm happy to announce that Nina Cho will lead the design team starting next week. Nina joined us as an intern five years ago. Please stop by the lounge at four for cake to congratulate her.
? 주제·목적|What is announced?|A promotion|A retirement|A new hire from outside|A team closing|승진 발표다.
? 세부 사항|How did Ms. Cho start at the company?|As an intern|As a manager|As a client|As a contractor|인턴으로 들어왔다.
? 다음 행동|What are listeners invited to do at four?|Join a celebration|Attend a training|Submit designs|Leave early|케이크 축하 자리다.
@ 전화 자동 응답|F 택배 조회 안내|배송 조회 자동 응답
You've reached Metro Parcel. To track a package, press one and enter your twelve-digit number. To report damage, press two. Due to high demand before the holidays, deliveries may take one extra day.
? 주제·목적|What kind of business is this?|A delivery company|A phone store|A travel agency|A bank|택배 회사다.
? 세부 사항|What should a caller press to report damage?|Two|One|Twelve|Zero|2번이다.
? 세부 사항|What are callers warned about?|Possible delays|Higher prices|A closed office|Lost accounts|하루 지연 가능이다.
@ 회의 발언|M 안전화 착용|현장 안전 규정 강조
Two near-accidents happened on the floor last week. From today, safety shoes are required anywhere past the yellow line, including for visitors. Spare pairs are in the cabinet by the door.
? 주제·목적|What is the speaker emphasizing?|A footwear requirement|A new floor plan|A visitor limit|A work schedule|안전화 착용이다.
? 세부 사항|Why is the rule being stressed?|Accidents nearly happened.|An inspector resigned.|Shoes were donated.|The floor was painted.|아차 사고가 있었다.
? 세부 사항|Where are extra pairs kept?|In a cabinet near the door|At reception|In a truck|On the yellow line|문 옆 수납장이다.
@ 라디오 광고|F 온라인 회계 강좌|저녁 온라인 강좌 광고
Learn bookkeeping from your sofa. CountRight's eight-week online course meets two evenings a week, and every lesson is recorded. Finish all assignments and receive a certificate. The first lesson is free.
? 주제·목적|What is being advertised?|An online course|An accounting firm|A furniture store|A certificate printer|온라인 강좌다.
? 세부 사항|What is said about lessons?|They are recorded.|They are on weekends.|They last eight hours.|They are in a classroom.|녹화된다.
? 세부 사항|What can listeners try for free?|The first class|The certificate|A textbook|A software license|첫 수업이다.
@ 안내 방송|M 공항 탑승 지연|기체 점검 지연
Passengers on flight 214 to Manila, boarding is delayed by about forty minutes while crew complete a routine check. Please remain near gate nine. Meal vouchers are available at the desk.
? 주제·목적|Why is boarding delayed?|A routine inspection|Bad weather|A missing passenger|A crowded runway|정기 점검 때문이다.
? 세부 사항|Where should passengers stay?|Near gate nine|In the lounge only|At check-in|At baggage claim|9번 게이트 근처다.
? 세부 사항|What is available at the desk?|Meal vouchers|New boarding passes|Pillows|Hotel rooms|식사권이다.
@ 전화 메시지|F 동창회 장소 변경|모임 장소 변경 알림
Hi, it's Hana. The restaurant for Saturday's reunion had a kitchen fire, so it's closed. I booked the Lotus Garden on Fifth Street instead, same time. Could you tell Min and Jae?
? 주제·목적|What is the message about?|A change of venue|A canceled reunion|A new recipe|A job opening|장소 변경이다.
? 세부 사항|Why was the change needed?|A fire in the kitchen|A price increase|A double booking|Road work|주방 화재다.
? 다음 행동|What is the listener asked to do?|Inform two friends|Call the restaurant|Pay a deposit|Change the time|Min과 Jae에게 알린다.
@ 회의 발언|M 교대 근무 앱|근무표 앱 도입 안내
We're replacing paper schedules with a phone app next month. You can request time off and swap shifts in it. Managers still need to approve swaps. Please download it before Monday's meeting.
? 주제·목적|What is being introduced?|A scheduling app|A new time clock|A payroll firm|A phone plan|근무표 앱이다.
? 세부 사항|What still requires approval?|Shift exchanges|Downloads|Meetings|Breaks|교대 변경은 승인이 필요하다.
? 다음 행동|What should listeners do before Monday?|Install the app|Submit leave|Print schedules|Meet a manager|앱 설치다.
@ 사내 방송|F 회의실 예약 방식|예약 시스템 변경
From now on, please book meeting rooms through the calendar, not the sign-up sheet. If you won't use a room, cancel at least an hour ahead so others can take it. The sheet will be removed Friday.
? 주제·목적|What is changing?|How rooms are reserved|The number of rooms|Meeting length|Office hours|예약 방식 변경이다.
? 세부 사항|What should people do if plans change?|Cancel an hour in advance|Leave a note on the door|Call security|Book again tomorrow|한 시간 전 취소다.
? 세부 사항|What will happen on Friday?|The paper sheet will be taken down.|Rooms will close.|A meeting will be held.|The calendar will stop.|신청 용지를 없앤다.
@ 투어 안내|M 신입 오리엔테이션 투어|건물 안내
Welcome to your first day. We'll start on this floor, where the IT help desk is. Bring your badge everywhere, since doors lock automatically. After the tour, we'll have lunch in the fifth-floor cafeteria.
? 화자·장소|Who are the listeners?|New employees|Customers|Inspectors|Students on holiday|신입 직원이다.
? 세부 사항|Why must listeners carry badges?|Doors lock on their own.|Lunch requires a fee.|Guards take photos.|The IT desk asks.|문이 자동으로 잠긴다.
? 다음 행동|What happens after the tour?|Lunch|A test|A meeting with clients|Badge printing|점심이다.
@ 라디오 광고|F 화분 배달 구독|월간 화분 구독 광고
Bring nature indoors with Leafbox. Each month we deliver a healthy plant with care instructions. Pause or cancel anytime online. Order your first box today and receive a ceramic pot as a gift.
? 주제·목적|What does the company provide?|A plant subscription|Gardening classes|Pottery lessons|Lawn care|화분 구독이다.
? 세부 사항|What is true about the service?|Members can pause it.|It requires a one-year contract.|It ships weekly.|Plants are fake.|언제든 중단 가능하다.
? 세부 사항|What gift comes with the first order?|A pot|A plant stand|Soil|A book|도자기 화분이다.
@ 전화 메시지|M 학원 수업 시간 변경|학부모에게 시간 변경 안내
Hello, this is Mr. Ahn from Bright Path Academy. Starting next week, your daughter's math class will meet at five instead of four. If that's a problem, we have a Saturday section with space.
? 주제·목적|What is the call about?|A change in class time|A tuition bill|A test score|A lost bag|수업 시간 변경이다.
? 세부 사항|What is the new time?|Five o'clock|Four o'clock|Saturday at four|Six o'clock|5시다.
? 세부 사항|What alternative is offered?|A weekend class|A refund|A private tutor|An online video|토요일 반이다.
@ 회의 발언|F 고객 후기 활용|후기 게시 제안
We received dozens of positive reviews this spring. I think we should feature a few on our home page, with permission. Marcus, can you e-mail those customers and ask if we may quote them?
? 주제·목적|What does the speaker propose?|Showing reviews on a Web site|Sending gifts|Hiring a writer|Ending surveys|후기 게시 제안이다.
? 세부 사항|What is needed first?|The customers' consent|A new logo|A budget|A photo shoot|허락이 필요하다.
? 다음 행동|What will Marcus probably do?|Send e-mails|Design a page|Call a lawyer|Write reviews|메일로 허락을 구한다.
@ 안내 방송|M 주유소 셀프 결제|셀프 주유 안내
Customers, pumps four through six are now self-service only. Insert your card before choosing the fuel grade. For help, press the green button, and an attendant will come out.
? 주제·목적|What is the announcement about?|Self-service pumps|A fuel price drop|A car wash|A road closure|셀프 주유 안내다.
? 세부 사항|What should customers do first?|Insert a card|Pick a grade|Press the button|Go inside|카드를 먼저 넣는다.
? 세부 사항|How can customers get help?|Press a green button|Honk the horn|Call a number|Wait at pump one|초록 버튼이다.
@ 전화 메시지|F 전시 작품 반송|대여 작품 반환 일정
Hello, this is Eun from City Gallery. The exhibition has ended, and we're ready to return your two paintings. Our driver can come Thursday or Friday. Please tell us which day is best.
? 주제·목적|Why is the speaker calling?|To arrange returning artwork|To buy paintings|To invite the listener to an opening|To report damage|작품 반환이다.
? 세부 사항|How many pieces are involved?|Two|Three|One|Five|그림 두 점이다.
? 다음 행동|What is the listener asked to do?|Choose a delivery day|Visit the gallery|Sign a contract|Send a photo|날짜를 고른다.
@ 사내 방송|M 공용 복사기 교체|새 복합기 설치
A new copier will be installed on the third floor Tuesday morning. Until noon, please use the machine on the second floor. Your login code stays the same, and instructions will be posted beside it.
? 주제·목적|What is happening Tuesday?|A copier replacement|A floor move|A password reset|A paper delivery|복합기 교체다.
? 세부 사항|What should employees do during the work?|Use another machine|Print at home|Wait at the third floor|Ask IT to print|2층 기기를 쓴다.
? 세부 사항|What will not change?|Login codes|The floor|The model|The paper supplier|로그인 코드다.
@ 라디오 방송|F 독서의 달 행사|서점과 도서관 공동 행사
October is Reading Month. Downtown bookstores and the public library will host author talks every Saturday. Events are free, but seats are limited, so reserve online. The first guest is a mystery novelist.
? 주제·목적|What is being announced?|A series of author events|A new library building|A book sale only|A writing contest|저자 강연이다.
? 세부 사항|What should listeners do to attend?|Reserve a seat online|Buy a book|Pay at the door|Join a club|온라인 예약이다.
? 세부 사항|Who speaks first?|A writer of mysteries|A librarian|A store owner|A poet|추리 소설가다.
@ 회의 발언|M 냉난방 절약|퇴근 시 전원 끄기
Our energy bill was twenty percent higher this winter. The main reason seems to be heaters left on overnight. Please switch them off when you leave. Security will check the floors at eight.
? 주제·목적|What problem is discussed?|A higher power bill|Cold offices|A broken heater|Security staffing|전기료 상승이다.
? 세부 사항|What is the likely cause?|Heaters running all night|Old windows|New computers|A rate change|밤새 켜 둔 난방기다.
? 세부 사항|What will security do?|Check the floors|Turn off lights at noon|Pay the bill|Replace heaters|8시에 순찰한다.
@ 전화 메시지|F 호텔 분실물 확인|객실에 두고 간 물건
Good morning, this is the Seaview Hotel. Our cleaning staff found a silver watch in room 508 after you checked out. We can mail it to you for eight dollars, or you may pick it up within thirty days.
? 주제·목적|What was found?|A watch|A wallet|A passport|A phone|시계다.
? 세부 사항|How much is shipping?|Eight dollars|Thirty dollars|Free|Five dollars|8달러다.
? 세부 사항|What else is the listener able to do?|Collect it in person within a month|Get a refund|Stay a free night|Send a friend tomorrow only|30일 내 수령이다.
@ 안내 방송|M 회의장 점심 배분|점심 안내
Lunch is now being served in Hall B. Please show the colored ticket in your badge holder. Vegetarian meals are at the table by the window. The afternoon session starts at one thirty.
? 주제·목적|What is the announcement about?|Lunch arrangements|A lost badge|A session cancellation|Parking|점심 안내다.
? 세부 사항|Where are vegetarian meals?|Near the window|In Hall A|At the entrance|On each table|창가 테이블이다.
? 세부 사항|When does the next session begin?|At 1:30|At 1:00|At 2:30|At noon|1시 30분이다.
@ 라디오 광고|F 중고차 점검 서비스|구매 전 차량 점검 광고
Buying a used car? Don't guess. CheckFirst sends a certified mechanic to inspect any vehicle before you pay. You'll get a written report with photos within a day. Book online in minutes.
? 주제·목적|What service is offered?|Vehicle inspections|Car sales|Car loans|Driving lessons|차량 점검이다.
? 세부 사항|What do customers receive?|A report with pictures|A warranty|A free car wash|A discount coupon|사진 있는 보고서다.
? 세부 사항|How soon is the report ready?|Within a day|Within a week|In minutes|After purchase|하루 안이다.
@ 회의 발언|M 고객 대기 번호표|대기 시스템 도입
Customers complain that the line at our counter feels unfair. So we'll introduce numbered tickets on Monday. A screen will show which number is next. Please greet each customer by their number.
? 주제·목적|What is being introduced?|A ticketing system for waiting|A new counter|A phone line|A loyalty card|대기 번호표다.
? 세부 사항|Why is it needed?|Customers find the line unfair.|The counter is too small.|Sales fell.|Staff requested breaks.|줄이 불공평하다는 불만이다.
? 세부 사항|What will the screen display?|The next number|Prices|Staff names|Opening hours|다음 번호다.
@ 사내 방송|F 안내 데스크 방문객 규정|방문객 등록 필수
All visitors must now sign in at the front desk and wear a badge. If you're expecting a guest, send their name to reception a day ahead. Escort them while they're in the building.
? 주제·목적|What is the rule about?|Visitor registration|Employee parking|Dress code|Lunch breaks|방문객 등록이다.
? 세부 사항|What should hosts do in advance?|Send the guest's name|Print a badge|Book a taxi|Pay a fee|하루 전 이름을 보낸다.
? 세부 사항|What must hosts do during a visit?|Accompany the guest|Leave the building|Lock their office|Take photos|동행한다.
@ 투어 안내|M 와이너리 견학 안내|포도밭 견학 시작
Welcome to Stonehill Vineyard. We'll walk through the vines and then visit the cellar, which is cool, so you may want a jacket. Anyone under nineteen will be offered juice at the tasting.
? 세부 사항|What might listeners need in the cellar?|A jacket|Boots|A hat|A flashlight|지하 저장고가 서늘하다.
? 세부 사항|What will young visitors receive?|Juice|A discount|A map|A gift card|주스를 준다.
? 화자·장소|Where does this talk take place?|At a vineyard|At a factory|At a museum|At a farm market|포도밭이다.
@ 안내 방송|F 구내 서점 할인|직원 도서 할인 안내
Staff shoppers, the company bookstore is offering fifteen percent off all language books this week. Show your badge at the register. The offer ends Friday at five.
? 주제·목적|What is being announced?|A discount on certain books|A new library|A language class|A store closing|어학 도서 할인이다.
? 세부 사항|What must shoppers show?|Their badge|A coupon|A receipt|A library card|사원증이다.
? 세부 사항|When does the offer end?|On Friday|Today at noon|Next month|On Sunday|금요일 5시다.
@ 전화 메시지|M 세탁소 정장 수선|수선 완료와 추가 비용
Hi, this is Leo at Quick Stitch Tailors. Your suit trousers are ready. We also noticed a loose button on the jacket and fixed it at no charge. Please pick them up before we close at six.
? 주제·목적|Why is the speaker calling?|Clothing is ready for pickup.|A payment failed.|A shop is moving.|An order was lost.|수선이 끝났다.
? 세부 사항|What extra work was done?|A button was fixed.|A zipper was replaced.|The jacket was shortened.|A stain was removed.|단추를 고쳤다.
? 추론|What is suggested about the button repair?|It was free.|It cost extra.|It is not finished.|It was requested.|무료로 했다.
@ 회의 발언|F 회의 시간 단축|주간 회의를 삼십 분으로
Our Monday meeting often runs past an hour. Starting next week, let's keep it to thirty minutes. Send updates in writing beforehand, and we'll only discuss items that need a decision.
? 주제·목적|What does the speaker want to change?|The length of a meeting|The meeting day|The meeting room|The attendees|회의 길이다.
? 세부 사항|What should be sent in advance?|Written updates|Sales figures only|Calendar invitations|Lunch orders|서면 보고다.
? 세부 사항|What will be discussed in the meeting?|Matters requiring decisions|Every report in full|Vacation plans|Training videos|결정이 필요한 것만이다.
@ 라디오 방송|M 버스 노선 개편|노선 변경 안내
Beginning July first, bus route twelve will be extended to the new hospital. To make room in the schedule, buses will run every fifteen minutes instead of every ten. Maps are posted at all stops.
? 주제·목적|What is the report about?|A bus route change|A new hospital opening time|A fare increase|A road repair|노선 개편이다.
? 세부 사항|How often will buses come?|Every fifteen minutes|Every ten minutes|Every twelve minutes|Hourly|15분 간격이다.
? 세부 사항|Where can maps be found?|At bus stops|At the hospital only|In newspapers|At City Hall|모든 정류장이다.
`);
