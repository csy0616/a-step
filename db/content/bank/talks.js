/** Part 4 담화 추가분. 직접 만든 담화이며 브라우저 음성으로 들려준다. 제목 앞 F, M은 말하는 사람 목소리다. */
module.exports = require('./parse')(`
@ 사내 방송|F 엘리베이터 점검|토요일 엘리베이터 점검 안내와 화물 이용 주의
Attention, all staff. This Saturday, from eight A.M. until noon, both elevators will be out of service for their annual inspection. If you plan to work that morning, please use the east stairwell. Deliveries of heavy items should be rescheduled for Monday. Contact building management at extension two-two with any questions.
? 주제·목적|What is the announcement about?|A scheduled inspection|A new delivery service|A weekend event|A change in office hours|토요일 엘리베이터 연례 점검입니다.
? 세부 사항|What are listeners asked to do if they come in Saturday?|Take the stairs|Arrive after noon|Sign in at the desk|Use the west entrance|동쪽 계단을 이용하라고 했습니다.
? 세부 사항|What should be moved to Monday?|Large deliveries|The inspection|A staff meeting|Cleaning work|무거운 물건 배송은 월요일로 옮기라고 했습니다.
@ 전화 메시지|M 주문 지연 안내|주문한 의자 일부가 늦어져 분할 배송을 제안
Hello, Ms. Carter. This is Daniel from Northfield Furniture, calling about your order of twenty chairs. Unfortunately, only fourteen are in our warehouse. The other six are due on the fifteenth. We could send what we have now at no extra delivery cost, or wait and ship everything together. Please call me back by Wednesday and let me know which you'd prefer.
? 주제·목적|Why is the speaker calling?|To report a partial stock shortage|To confirm a payment|To advertise new chairs|To apologize for damage|의자 일부만 재고가 있습니다.
? 세부 사항|What does the speaker offer?|Free shipping for two deliveries|A discount on the order|A different model|A full refund|지금 있는 것을 먼저 보내도 추가 배송비가 없습니다.
? 다음 행동|What is the listener asked to do?|Return a call with her choice|Visit the warehouse|Send a new order form|Wait until the fifteenth|수요일까지 선택을 알려 달라고 했습니다.
@ 매장 방송|F 마감 세일|폐점 전 제과 코너 할인
Good evening, shoppers. The store will close in thirty minutes. Before you head to the checkout, stop by our bakery, where all bread and pastries are now half price. Please note that the self-service registers close ten minutes before the store does. Our staff at counters one to four will be happy to help you after that. Thank you for shopping with us.
? 세부 사항|What is being discounted?|Baked goods|Fresh fish|Kitchen tools|Frozen meals|빵과 페이스트리가 반값입니다.
? 세부 사항|What will happen ten minutes before closing?|Some registers will stop working.|The doors will be locked.|The bakery will reopen.|Prices will rise.|셀프 계산대가 10분 먼저 닫힙니다.
? 추론|Where is the announcement being made?|At a grocery store|At a library|At a bus station|At a factory|shoppers, bakery, checkout이 단서입니다.
@ 회의 발췌|M 분기 실적|판매 증가와 배송 불만, 대책
Before we finish, I want to share some figures. Sales in the third quarter rose twelve percent, mostly thanks to our online store. That's excellent. However, complaints about late delivery also doubled. We've grown faster than our shipping partner can handle. Starting next month, we'll add a second delivery company for orders in the capital region. Ji-won will lead that transition.
? 세부 사항|What caused most of the sales growth?|Online purchases|A new branch|Lower prices|Overseas clients|online store 덕분이라고 했습니다.
? 세부 사항|What problem does the speaker mention?|Deliveries are arriving late.|The website is down.|Staff are leaving.|Costs have doubled.|배송 지연 불만이 두 배가 됐습니다.
? 세부 사항|What will happen next month?|Another shipping company will be used.|A new manager will be hired.|The online store will close.|Prices will increase.|두 번째 배송 업체를 추가합니다.
@ 라디오 광고|F 헬스장 홍보|24시간 헬스장의 1월 가입 혜택
Too busy to exercise? Riverside Fitness is now open twenty-four hours a day, seven days a week. Join any time in January and we'll waive the registration fee. You'll also get two free sessions with a personal trainer. We're just a three-minute walk from City Hall station. Visit our Web site to take a virtual tour today.
? 주제·목적|What is being advertised?|A fitness center|A walking tour|A train service|A health food store|24시간 헬스장 광고입니다.
? 세부 사항|What will people who join in January receive?|No sign-up charge|A free month|A gym bag|A transit card|waive the registration fee는 가입비 면제입니다.
? 세부 사항|What can listeners do on the Web site?|View the facility|Book a train|Order equipment|Apply for a job|virtual tour를 할 수 있습니다.
@ 공항 방송|M 탑승구 변경|탑승구 변경과 지연, 식음료 쿠폰
Attention passengers on flight seven-one-two to Manila. Your departure gate has changed from gate eighteen to gate twenty-seven. Because the incoming aircraft landed late, boarding will now begin at four fifteen instead of three forty. Please collect a refreshment voucher from the staff at the new gate. We apologize for the inconvenience.
? 세부 사항|What has changed besides the boarding time?|The gate number|The destination|The airline|The seat assignments|18번에서 27번 탑승구로 바뀌었습니다.
? 세부 사항|Why is boarding delayed?|A plane arrived late.|The weather is bad.|A crew member is absent.|The gate is broken.|들어오는 비행기가 늦게 착륙했습니다.
? 세부 사항|What can passengers get at the new gate?|A voucher for food or drinks|A new ticket|A hotel reservation|A luggage tag|refreshment voucher입니다.
@ 관광 안내|F 공장 견학|견학 순서와 안전 수칙
Welcome to the Haneul Chocolate Factory. My name is Sora, and I'll be your guide for the next hour. We'll start in the roasting room, then watch the wrapping machines, and finish at the tasting counter. For food safety, everyone must wear the cap you were given. Photos are fine in the lobby, but not on the production floor. Now, please follow me.
? 추론|Who are the listeners?|Visitors on a tour|New factory workers|Food inspectors|Delivery drivers|견학 안내입니다.
? 세부 사항|What must listeners wear?|A head covering|Safety glasses|A name tag|Gloves|cap은 위생 모자입니다.
? 세부 사항|Where is photography permitted?|In the entrance area|In the roasting room|Near the machines|Nowhere|lobby에서만 됩니다.
@ 녹음 안내|M 병원 자동 응답|진료 시간과 번호 안내
Thank you for calling Greenwood Family Clinic. Our office is currently closed. Regular hours are Monday through Friday, nine to six, and Saturday mornings until noon. To request a prescription refill, press one. To cancel an appointment, press two. If this is a medical emergency, hang up and call the emergency number immediately.
? 세부 사항|When is the clinic open on Saturday?|Only in the morning|All day|In the evening|It is closed all day.|토요일은 정오까지입니다.
? 세부 사항|Why would a caller press one?|To renew a medicine order|To cancel a visit|To speak with a doctor|To hear the address|prescription refill은 처방약 재발급입니다.
? 세부 사항|What should a caller do in an emergency?|Call a different number|Press two|Wait on the line|Visit the Web site|끊고 응급 번호로 걸라고 했습니다.
@ 직원 교육|F 새 출입 카드|새 출입 카드 사용법
Before lunch, I'd like to explain the new access cards. Hold your card flat against the reader until the light turns green. Don't wave it, or it won't register. The same card also pays for meals in our cafeteria, and the amount is taken from your next paycheck. If you lose it, report it to security right away so they can block it. A replacement costs ten dollars.
? 주제·목적|What is the speaker explaining?|How to use a card|How to order lunch|How to read a paycheck|How to guard the building|새 출입 카드 사용법입니다.
? 세부 사항|What else can the card be used for?|Buying meals|Parking a car|Printing documents|Borrowing books|구내식당 결제에도 씁니다.
? 세부 사항|What should listeners do if they lose it?|Notify security|Pay the cafeteria|Wave at the reader|Contact payroll|보안팀에 바로 알려야 합니다.
@ 일기 예보|M 주말 날씨|금요일 폭우와 주말 맑음, 행사 영향
Now for the weekend forecast. Expect heavy rain through most of Friday, with strong winds along the coast. Drivers should allow extra time on their way home. The good news is that skies will clear overnight, and Saturday will be sunny and mild. That means the lantern festival in Central Park will go ahead as planned. Organizers suggest bringing a mat, as the grass may still be wet.
? 세부 사항|What is expected on Friday?|Heavy rain|Snow|Sunshine|Extreme heat|금요일은 종일 폭우입니다.
? 세부 사항|What event is mentioned?|A lantern festival|A marathon|A food fair|A concert|lantern festival은 등불 축제입니다.
? 의도|Why do organizers suggest bringing a mat?|The ground might still be damp.|There are no chairs for sale.|It will be windy at night.|The park will be crowded.|잔디가 젖어 있을 수 있어서입니다.
@ 전화 메시지|F 면접 시간 확인|면접 시간 변경 요청과 준비물
Hi, Mr. Nolan. This is Priya Shah from the personnel office at Vela Design. I'm calling about your interview on Thursday. Our creative director has to attend a client meeting that morning, so could we move your interview from ten to two in the afternoon? Please also bring two or three samples of your recent work. Just send me a quick e-mail to confirm.
? 세부 사항|Why does the time need to change?|A director has another meeting.|The office will be closed.|The candidate asked for it.|A room is unavailable.|디렉터가 고객 회의에 가야 합니다.
? 세부 사항|What should the listener bring?|Examples of his work|A reference letter|His diploma|A photo ID|최근 작업 샘플 두세 개입니다.
? 다음 행동|How should the listener respond?|By e-mail|By phone|In person|By text message|이메일로 확인해 달라고 했습니다.
@ 행사 소개|M 시상식 연설|올해의 직원상 수상자 소개
It's my pleasure to present this year's Employee of the Year award. The winner joined our help desk only eighteen months ago. In that time, she cut our average response time in half and wrote the troubleshooting guide that all new staff now use. She also never says no when a colleague needs a hand. Please join me in congratulating Min-seo Choi.
? 주제·목적|What is the purpose of the speech?|To honor an employee|To introduce a new hire|To announce a retirement|To launch a guide|올해의 직원상 시상입니다.
? 세부 사항|What did Min-seo Choi improve?|How quickly requests are answered|The company's sales|The office design|The hiring process|평균 응대 시간을 절반으로 줄였습니다.
? 세부 사항|What did she write?|A guide to solving problems|A company history|A sales report|A training schedule|troubleshooting guide는 문제 해결 안내서입니다.
@ 열차 방송|F 선로 작업|선로 공사로 인한 우회와 버스 대체
Ladies and gentlemen, due to track repairs, this train will terminate at Oakridge instead of continuing to the airport. Free shuttle buses are waiting outside the east exit to take you the rest of the way. The bus journey takes about twenty-five minutes. If you have a flight within the next hour, please speak to a staff member on the platform, who can arrange a taxi.
? 세부 사항|Why will the train stop early?|The tracks are being repaired.|A train has broken down.|The airport is closed.|The weather is severe.|선로 보수 때문입니다.
? 세부 사항|Where are the buses?|Outside one of the exits|On the platform|At the airport|Behind the ticket office|동쪽 출구 밖입니다.
? 세부 사항|Who should speak to staff?|Passengers with a flight soon|Passengers without tickets|People with large bags|People going downtown|한 시간 안에 비행기를 타는 승객입니다.
@ 팟캐스트|M 시간 관리|아침 첫 시간에 어려운 일 하기
Welcome back to Work Smarter. Today's tip is simple: do your hardest task before you open your e-mail. Most people start the day answering messages, and by eleven their energy is gone. Try blocking the first hour for one important job. After this short break, I'll be joined by a researcher who tested this method with two hundred office workers.
? 주제·목적|What is the main topic of the talk?|Managing the workday|Writing better e-mail|Getting more sleep|Hiring researchers|업무 시간 관리 팁입니다.
? 세부 사항|What does the speaker recommend?|Doing a difficult task first|Answering messages at once|Taking a long lunch|Working at night|이메일 열기 전에 가장 어려운 일을 하라고 합니다.
? 다음 행동|What will listeners hear after the break?|An interview|A song|A news report|A list of e-mails|연구자가 출연합니다.
@ 회의 발췌|F 사무실 이전 준비|이사 일정과 짐 정리 요청
As you know, we move to the new building on the twelfth. The movers arrive Friday at three, so please have your desks packed by then. Label every box with your name and new seat number, which I e-mailed this morning. Don't pack your laptops; take them home with you. And if you have files older than five years, bring them to me so I can have them shredded.
? 주제·목적|What is the speaker discussing?|Preparations for a move|A computer upgrade|A new filing system|A company party|새 건물로 이사 준비입니다.
? 세부 사항|What should listeners write on boxes?|Their name and seat number|The date of the move|A list of contents|The mover's phone number|이름과 새 자리 번호를 적습니다.
? 세부 사항|What should listeners do with laptops?|Carry them home|Put them in boxes|Return them to IT|Leave them on desks|노트북은 직접 가져가라고 했습니다.
@ 박물관 안내|M 특별 전시|특별전 위치와 관람 규칙
Good afternoon, and welcome to the National Maritime Museum. Our special exhibition on ancient ships is on the second floor and runs until the end of August. Your general ticket does not include it, but you can add it at the information desk for three dollars. Audio guides are available in five languages. Kindly keep bags smaller than a backpack; larger ones go in the free lockers.
? 세부 사항|Where is the special exhibition?|On the second floor|In the basement|Near the entrance|In another building|2층입니다.
? 세부 사항|What must visitors do to see it?|Pay an extra fee|Join a guided tour|Reserve online|Become a member|일반권에 포함되지 않아 3달러를 더 냅니다.
? 세부 사항|What is free of charge?|Using a locker|The audio guide|The special exhibit|A museum map|큰 가방은 무료 사물함에 둡니다.
@ 사내 방송|F 헌혈 행사|헌혈 차량 방문 안내
This is a reminder that the blood donation bus will be in our parking lot on Wednesday from ten to four. Each visit takes about forty minutes. Please sign up for a time on the sheet in the break room so that departments are not left empty. Donors may leave work one hour early that day. Remember to eat a good meal before you give blood.
? 주제·목적|What event is being announced?|A blood drive|A bus tour|A health lecture|A lunch gathering|헌혈 버스 방문입니다.
? 세부 사항|Where can listeners sign up?|In the break room|In the parking lot|On the bus|At the front desk|휴게실의 신청표입니다.
? 세부 사항|What benefit do donors receive?|They can leave early.|They get a free lunch.|They receive a gift card.|They get a day off.|한 시간 일찍 퇴근할 수 있습니다.
@ 제품 시연|M 청소 로봇|새 청소 로봇의 기능 소개
Thanks for stopping by our booth. What you're seeing is the CleanBot Three. Unlike earlier models, it maps your office on its first run, so it never cleans the same spot twice. The battery lasts three hours, and when it runs low, the robot returns to its dock by itself. If you order during the show, we'll include a year of replacement brushes free.
? 추론|Where is the talk most likely taking place?|At a trade show|In a private home|At a repair shop|In a classroom|booth, during the show가 단서입니다.
? 세부 사항|What is new about this model?|It remembers the layout of a room.|It can climb stairs.|It washes windows.|It runs without a battery.|첫 운행에서 지도를 만듭니다.
? 세부 사항|What is offered to customers who order now?|Free spare parts|A lower price|A second robot|Free installation|1년 치 교체 솔을 줍니다.
@ 자원봉사 안내|F 해변 청소|모임 장소와 준비물
Thank you all for volunteering for Sunday's beach cleanup. We'll meet at the lighthouse parking area at eight thirty. Gloves and trash bags will be provided, but please bring your own water bottle and wear closed shoes, since there may be broken glass. We'll wrap up around noon with sandwiches donated by a local café. If it storms, I'll text everyone by seven.
? 세부 사항|What should volunteers bring?|Drinking water|Gloves|Trash bags|Sandwiches|물병은 각자 가져와야 합니다.
? 의도|Why does the speaker mention broken glass?|To explain a footwear requirement|To report an accident|To request more bags|To cancel the event|막힌 신발을 신으라는 이유입니다.
? 세부 사항|How will participants learn of a cancellation?|By text message|By radio|On a Web site|At the parking area|문자를 보내겠다고 했습니다.
@ 회의 발췌|M 포장재 변경|친환경 포장으로 전환하는 이유와 비용
Next on the agenda is packaging. Our customers have told us repeatedly that they dislike the amount of plastic we use. We've found a supplier of paper-based materials. It will cost about eight percent more per unit, but our boxes will be lighter, which lowers shipping fees. I'd like the design team to prepare samples by the end of the month so we can test how well they protect the products.
? 세부 사항|Why is the company changing its packaging?|Customers have complained about plastic.|A law requires it.|Products are being damaged.|The supplier closed.|플라스틱이 많다는 고객 의견입니다.
? 세부 사항|What advantage of the new material is mentioned?|It reduces shipping costs.|It is cheaper per unit.|It is waterproof.|It can be printed faster.|가벼워져 배송비가 줄어듭니다.
? 세부 사항|What is the design team asked to do?|Make samples|Visit customers|Find a supplier|Calculate fees|월말까지 샘플을 준비합니다.
@ 전화 메시지|F 분실물 안내|식당에 두고 간 우산 보관 안내
Hello, this message is for Mr. Evans. This is the Olive Table restaurant. Our server found a black umbrella with a wooden handle under your table last night. We've put it behind the front counter, and you're welcome to pick it up any time after eleven. We hold lost items for two weeks, after which they're donated. Have a nice day.
? 주제·목적|Why was the message left?|To report an item that was left behind|To confirm a reservation|To ask about a payment|To invite him to an event|우산을 두고 갔다고 알립니다.
? 세부 사항|When can the listener collect the item?|After eleven|Only in the evening|Before nine|Next month|11시 이후 언제든지입니다.
? 세부 사항|What happens after two weeks?|The item is given away.|The item is mailed.|A fee is charged.|The restaurant calls again.|기부됩니다.
@ 온라인 강의|M 비밀번호 보안|안전한 비밀번호 습관
In today's security lesson, we'll look at passwords. A long phrase that only you understand is much safer than a short word with symbols. Never use the same password for work and personal accounts. If one site is broken into, the others stay protected. At the end of this video, there's a short quiz. You need eight out of ten to receive your completion certificate.
? 세부 사항|What kind of password does the speaker recommend?|A long phrase|A short word with symbols|A birth date|The same one for all sites|길고 자신만 아는 문구입니다.
? 의도|Why should work and personal passwords differ?|To limit damage from a break-in|To make them easier to type|To follow a tax rule|To save storage space|한 곳이 뚫려도 다른 곳은 안전합니다.
? 다음 행동|What will listeners do at the end of the video?|Take a test|Change computers|Call the help desk|Print a manual|마지막에 퀴즈가 있습니다.
@ 매장 방송|F 주차 안내|잘못 주차한 차량 호출
Your attention, please. Would the owner of a silver sedan, license plate five-two-eight-one, please move your vehicle immediately? It is currently parked in the loading area at the back of the building, and a delivery truck is waiting to unload. Customers can park for free in the lot across the street for up to two hours with a receipt. Thank you.
? 주제·목적|What is the purpose of the announcement?|To ask a driver to move a car|To announce a sale|To report a lost wallet|To call for a delivery worker|은색 승용차 이동 요청입니다.
? 세부 사항|Why is the car a problem?|A truck needs the space.|It is blocking the front door.|Its lights are on.|It has been there overnight.|하역 구역을 막고 있습니다.
? 세부 사항|What do customers need for free parking?|Proof of purchase|A membership card|A permit|A coupon from a newspaper|영수증이 있으면 2시간 무료입니다.
@ 회의 발췌|M 신입 멘토 제도|멘토 프로그램 모집
I have one more item. Starting in April, every new employee will be paired with a mentor for their first three months. Mentors will meet with their partner once a week, even just for coffee. You don't need management experience, only patience and a year with the company. If you're interested, add your name to the list by Friday. We'll hold a short orientation the following week.
? 주제·목적|What is the speaker introducing?|A mentoring program|A coffee service|A promotion system|A management course|신입 멘토 제도입니다.
? 세부 사항|What is required to be a mentor?|At least a year at the company|Management experience|A training certificate|Approval from a client|1년 이상 근무면 됩니다.
? 세부 사항|What will happen the week after Friday?|An orientation will be held.|New staff will arrive.|Mentors will be paid.|The program will end.|짧은 안내 교육이 있습니다.
`);
