/** Part 4 담화 추가분 두 번째 묶음. 제목 앞 F, M은 말하는 사람 목소리다. */
module.exports = require('./parse')(`
@ 사내 방송|M 소화기 점검|소화기 점검 방문 안내
Good morning, everyone. Technicians from SafeGuard will be checking fire extinguishers throughout the building today. They may need to enter offices and meeting rooms, so please don't be surprised. If an extinguisher is blocked by furniture or boxes, kindly move those items before eleven. The team will be finished by three.
? 주제·목적|What will happen today?|Safety equipment will be checked.|Furniture will be replaced.|A fire drill will be held.|Offices will be painted.|소화기 점검입니다.
? 세부 사항|What are listeners asked to do?|Clear items away from equipment|Leave the building|Lock their offices|Sign a form|가로막는 가구나 상자를 치워 달라고 했습니다.
? 세부 사항|When should the work be done?|By three o'clock|By eleven|Tomorrow|At noon|3시까지 끝납니다.
@ 전화 메시지|F 세탁물 안내|맡긴 정장의 얼룩 처리 확인
Hello, Mr. Ahn. This is Grace from Bright Cleaners. Your two suits are ready, but there's a stain on the gray jacket that didn't come out with our usual method. We can try a stronger treatment, but there is a small chance the color may fade. Please call us before we do anything. We're open until eight tonight.
? 주제·목적|Why is the speaker calling?|To ask permission for a treatment|To announce a sale|To report a lost jacket|To change the opening hours|강한 처리를 해도 되는지 묻습니다.
? 세부 사항|What risk is mentioned?|The color might fade.|The fabric might shrink.|The price might rise.|The suit might be late.|색이 바랠 수 있습니다.
? 다음 행동|What is the listener asked to do?|Phone the business|Bring another suit|Pay online|Come before noon|전화해 달라고 했습니다.
@ 라디오 뉴스|M 도서관 연장 운영|시립 도서관 야간 운영 시범
In local news, the Elmwood Public Library will stay open until midnight on weekdays beginning next month. The six-month trial follows a petition signed by more than two thousand residents, many of them students. To cover the cost of extra staff, the city council approved a special budget on Tuesday. Officials say they'll count evening visitors before deciding whether to make the change permanent.
? 세부 사항|What will change next month?|The library's closing time|The library's location|The membership fee|The number of books|평일 자정까지 엽니다.
? 세부 사항|What led to the change?|A request from residents|A government order|A donation|A new building|2천 명 넘는 청원입니다.
? 세부 사항|How will officials make a final decision?|By checking how many people visit|By holding an election|By asking staff|By comparing other cities|저녁 방문객 수를 셉니다.
@ 회의 발췌|F 전시 부스 당번|박람회 부스 근무표
About next week's expo: I've made a schedule so that two people are at our booth at all times. Each shift is three hours. Wear the company polo shirt, and bring plenty of business cards. When visitors show interest, don't just hand them a brochure. Write down their contact details so we can follow up. If you need to swap shifts, arrange it with a colleague and tell me.
? 주제·목적|What is the speaker preparing listeners for?|Staffing a booth at an event|Moving to a new office|Designing a brochure|Hiring new staff|박람회 부스 근무입니다.
? 세부 사항|What should listeners do with interested visitors?|Record their contact information|Give them a shirt|Take them to lunch|Offer a discount|연락처를 받아 둡니다.
? 세부 사항|What should listeners do to change a shift?|Find a colleague and inform the speaker|Call the organizer|Send a written complaint|Work both shifts|동료와 정하고 알려 달라고 했습니다.
@ 매장 방송|M 시식 행사|치즈 시식과 구매 혜택
Shoppers, if you're near aisle six, come and meet Anna from Hillside Dairy. She's offering free samples of three new cheeses, all made just forty kilometers from here. Buy any two today and you'll receive a box of crackers at no charge. The tasting ends at five o'clock, so don't miss it.
? 세부 사항|What is Anna doing?|Offering samples|Restocking shelves|Cooking a meal|Checking receipts|치즈 시식을 합니다.
? 세부 사항|What is said about the cheeses?|They are produced locally.|They are imported.|They are on clearance.|They contain no salt.|40킬로미터 거리에서 만듭니다.
? 세부 사항|How can customers get free crackers?|By buying two cheeses|By attending before noon|By joining a club|By filling out a survey|두 개를 사면 줍니다.
@ 직원 교육|F 고객 응대|불만 고객 응대 순서
When a customer is upset, resist the urge to explain right away. First, let them finish. Second, repeat the problem in your own words so they know you've understood. Only then offer a solution. In our role-play this afternoon, you'll practice these steps in pairs, and your partner will give you feedback.
? 주제·목적|What is the talk mainly about?|Handling complaints|Selling new products|Writing reports|Scheduling shifts|불만 고객 응대법입니다.
? 세부 사항|What should listeners do first?|Allow the customer to finish speaking|Offer a refund|Explain the policy|Call a manager|끝까지 듣는 것이 첫 단계입니다.
? 다음 행동|What will listeners do this afternoon?|Practice with a partner|Watch a movie|Take a written test|Visit a store|짝을 지어 역할극을 합니다.
@ 녹음 안내|M 공연장 자동 응답|공연 예매와 주차 안내
You've reached the Riverside Concert Hall. Tickets for the spring series are now on sale. For the fastest service, book on our Web site, where there's no handling fee. Our box office is open from noon to seven, Tuesday to Sunday. Please note that the north parking lot is closed for repairs, so allow extra time to find parking. To speak to a representative, stay on the line.
? 세부 사항|Why should callers book online?|There is no extra charge.|The seats are better.|Tickets are half price.|The phone line is closed.|수수료가 없습니다.
? 세부 사항|When is the box office closed?|On Monday|On Sunday|At noon|On Saturday|화요일부터 일요일까지 엽니다.
? 의도|Why does the speaker mention the parking lot?|To advise arriving early|To advertise a shuttle|To announce a new fee|To cancel a concert|주차할 곳을 찾는 시간을 더 잡으라는 뜻입니다.
@ 기내 방송|F 착륙 준비|착륙 전 안내와 환승
Ladies and gentlemen, we'll be landing at Changi Airport in about twenty minutes. Local time is six forty in the evening. Please return your seats to the upright position and store any large electronic devices. Passengers connecting to Sydney should note that the flight departs from terminal three; our ground staff will be waiting at the gate to direct you.
? 세부 사항|What are passengers asked to do?|Raise their seat backs|Fill out a form|Open their tables|Change their watches|좌석을 세워 달라고 했습니다.
? 세부 사항|Who should listen for terminal information?|Those continuing to Sydney|Those ending their trip|Crew members|Those with children|시드니 환승객입니다.
? 세부 사항|Where will ground staff be?|At the arrival gate|At baggage claim|At terminal one|On board|게이트에서 안내합니다.
@ 행사 안내|M 창립 기념식|기념식 순서
Good evening, and welcome to Han River Logistics' twentieth anniversary. Dinner will be served shortly. After the meal, our founder will share a few memories, followed by a short video made by the marketing team. We'll close with a prize draw, so keep the ticket you received at the door. The first prize is a weekend at a resort in Sokcho.
? 주제·목적|What is being celebrated?|A company anniversary|A retirement|A product release|A wedding|창립 20주년입니다.
? 세부 사항|What will happen right after the meal?|The founder will speak.|A video will be shown.|Prizes will be drawn.|Music will be played.|식사 뒤 창립자 이야기입니다.
? 세부 사항|What should guests keep?|A ticket|A menu|A name badge|A receipt|추첨에 씁니다.
@ 회의 발췌|F 전기 요금 절감|전기 절약 조치
Our electricity bill went up eighteen percent last year. I don't want to ask you to work in the dark, so here's what we'll do instead. Motion sensors will be installed in hallways and restrooms. Computers will switch off automatically at nine P.M. And I'm asking each team to name one person to check that equipment is off on Friday evenings.
? 주제·목적|What problem is being addressed?|High power costs|Poor lighting|Broken computers|Late working hours|전기 요금이 18퍼센트 올랐습니다.
? 세부 사항|What will be installed?|Sensors|New lamps|Solar panels|Security cameras|복도와 화장실에 동작 감지기를 답니다.
? 세부 사항|What is each team asked to do?|Choose a person to check equipment|Work from home on Fridays|Reduce computer use|Pay part of the bill|금요일에 확인할 사람을 정합니다.
@ 여행 안내|M 버스 투어 점심|점심 시간과 집합
We've arrived in the old village. You have ninety minutes here for lunch and shopping. I recommend the noodle house beside the fountain, but get there early because the line grows quickly. Please be back on the bus by two o'clock sharp. We can't wait, since our ferry to the island leaves at two thirty and there isn't another one today.
? 세부 사항|What does the speaker recommend?|A place to eat|A souvenir shop|A walking route|A hotel|국숫집을 추천합니다.
? 의도|Why does the speaker mention the ferry?|To stress returning on time|To sell tickets|To change the route|To describe the island|다음 배가 없으니 시간을 지키라는 뜻입니다.
? 세부 사항|How long do listeners have in the village?|One and a half hours|Two hours|Thirty minutes|Half a day|90분입니다.
@ 팟캐스트|F 면접 준비|면접에서 질문하기
Today on Career Corner, we're talking about the end of the interview, when you hear, "Do you have any questions for us?" Never say no. Ask what a successful first year would look like, or what the team finds most challenging. It shows you're already thinking about doing the job. My guest, a recruiter of fifteen years, will tell us which questions impressed her most.
? 주제·목적|What is the topic of the episode?|Asking questions in an interview|Writing a résumé|Negotiating a salary|Leaving a job|면접 마지막의 질문입니다.
? 세부 사항|What does the speaker advise against?|Saying you have no questions|Asking about the team|Arriving early|Taking notes|Never say no라고 했습니다.
? 세부 사항|Who is the guest?|A recruiter|A professor|A job applicant|A company founder|15년 경력의 채용 담당자입니다.
@ 공사 안내|M 주차장 태양광|주차장 태양광 설치 공사
I want to let tenants know about work starting on the ninth. Solar panels will be installed above the rear parking area over three weeks. Each week, one third of the spaces will be closed, and signs will show which. Once finished, the panels will supply power to the hallway lights, which should lower your service charges next year.
? 주제·목적|What is being installed?|Solar panels|New signs|Security gates|Hallway carpets|태양광 패널입니다.
? 세부 사항|How will parking be affected?|Some spaces will be closed each week.|The lot will close for three weeks.|Fees will double.|Only tenants can park.|매주 3분의 1이 닫힙니다.
? 세부 사항|What benefit is expected?|Lower service fees|More parking spaces|Brighter hallways|Higher rents|관리비가 줄 것으로 봅니다.
@ 전화 메시지|F 식당 예약 확인|단체 예약 인원과 메뉴 선주문
Hi, this is Yuri from the Lantern Restaurant. I'm calling to confirm your table for fourteen on Saturday at seven. Since your group is larger than ten, we ask that you choose a set menu in advance. I've sent three options to your e-mail. Please reply by Thursday so our chef can order the ingredients.
? 세부 사항|How many people is the reservation for?|Fourteen|Ten|Seven|Three|14명입니다.
? 세부 사항|What must large groups do?|Select a menu beforehand|Pay in full|Arrive early|Use a private room|10명 초과는 세트 메뉴를 미리 고릅니다.
? 의도|Why does the speaker ask for a reply by Thursday?|So that food can be purchased|So the table can be moved|So a discount applies|So invitations can be sent|요리사가 재료를 주문해야 합니다.
@ 사내 방송|M 메일 서버 작업|메일 서버 이전과 접속 중단
This message is from the IT department. Tonight from ten until two, we'll move our e-mail to a new server. You won't be able to send or receive messages during that time. Nothing will be deleted, but tomorrow you'll be asked to create a new password when you first sign in. It must be at least twelve characters long.
? 주제·목적|What will happen tonight?|E-mail will be transferred to a new server.|Computers will be replaced.|The network cables will be repaired.|Old messages will be deleted.|메일 서버를 옮깁니다.
? 세부 사항|What will users be asked to do tomorrow?|Set a new password|Restart the server|Back up files|Attend training|첫 로그인 때 새 비밀번호를 만듭니다.
? 세부 사항|What requirement is mentioned?|A minimum length|A monthly change|A printed copy|A manager's approval|12자 이상입니다.
`);
