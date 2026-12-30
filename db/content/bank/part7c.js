/** Part 7 단일 지문 추가분 두 번째 묶음. 직접 만든 지문이다. */
module.exports = require('./parse')(`
@ 이메일|Order Delay Notice|주문 지연 안내
Dear Mr. Haddad,
The ergonomic keyboards you ordered on May 2 have been delayed at the port. We now expect to ship them on May 16. If this date does not suit you, we can substitute a similar model that is in stock at the same price, or cancel your order with a full refund. Please let us know your choice by May 9. If we do not hear from you, we will ship the original items.
? 주제·목적|Why was the e-mail sent?|To report a delay and offer options|To confirm a delivery|To advertise a new keyboard|To request payment|지연과 선택지를 알린다.
? 세부 사항|What will happen if Mr. Haddad does not reply?|The original products will be sent.|The order will be canceled.|A different model will be sent.|A refund will be issued.|답이 없으면 원래 상품을 보낸다.
? 추론|What is suggested about the similar model?|It is available now.|It costs more.|It is made at the port.|It is wireless.|재고가 있다고 했다.
@ 공지|Elevator Etiquette Week|계단 걷기 캠페인
To encourage healthy habits, the wellness committee is holding a Take the Stairs week from April 8 to 12. Sensors in the stairwells will count how often each department uses them. The department with the highest number per person will win a catered breakfast. Participation is optional, and anyone with a health concern should of course continue to use the elevator.
? 주제·목적|What is the notice about?|A health campaign|An elevator repair|A breakfast menu|A new security system|건강 캠페인이다.
? 세부 사항|What will the winning department receive?|A breakfast|A cash bonus|A day off|New sensors|조식을 제공한다.
? 동의어|The word "concern" is closest in meaning to|problem|interest|company|business|health concern은 건강상의 문제다.
@ 광고|Used Office Furniture Sale|중고 사무 가구 처분
Because we are moving to a smaller office, Dalton Associates is selling furniture in good condition: ten desks at $60 each, fifteen chairs at $25 each, two filing cabinets at $40 each, and one conference table at $150. Buyers must collect items themselves between June 20 and 22. Cash and bank transfer are accepted. Those who buy five or more desks may take the filing cabinets for free.
? 세부 사항|Why is the furniture being sold?|The company is relocating to a smaller space.|The furniture is damaged.|The company is closing.|New furniture has arrived.|더 작은 사무실로 옮긴다.
? 세부 사항|How can a buyer get the cabinets at no cost?|By purchasing at least five desks|By paying in cash|By buying the table|By collecting early|책상 5개 이상이면 무료다.
? 추론|What is indicated about delivery?|The seller will not provide it.|It costs $25.|It is free on June 20.|It takes three days.|직접 가져가야 한다.
@ 문자 메시지|Missing Projector|프로젝터 행방 확인
Mia Torres (1:40): Sam, did you take the portable projector? I need it at 3.
Sam Lee (1:42): I used it yesterday and left it in the drawer under the printer.
Mia Torres (1:43): The drawer is empty.
Sam Lee (1:45): Then maybe Joel has it. He mentioned a client demo this morning.
Mia Torres (1:46): He's still out.
Sam Lee (1:47): There's an older one in the storage room. It works, but bring your own cable.
? 세부 사항|What does Ms. Torres need?|A projector|A printer|A new drawer|A client's address|휴대용 프로젝터가 필요하다.
? 의도|At 1:43, why does Ms. Torres write, "The drawer is empty"?|To say the item is not where expected|To ask for supplies|To report a theft to police|To complain about the printer|말한 곳에 없다는 뜻이다.
? 추론|What should Ms. Torres take to use the older device?|A cable|A battery|A screen|A key|케이블을 가져가라고 했다.
@ 기사|Night Market Returns|야시장 재개장
The Friday Night Market will return to Canal Street on May 3 after a two-year break. About seventy vendors will sell food, clothing, and handmade goods from 5 to 11 P.M. Unlike in previous years, the street will be closed to cars from 4 P.M., and visitors are urged to use public transportation. Organizers will also provide reusable cups for a small deposit, which is returned when the cup is brought back.
? 세부 사항|What is different this year?|Vehicles will be kept off the street.|The market moved to another street.|It will be held on Sundays.|There will be no food.|예년과 달리 차량을 통제한다.
? 세부 사항|What happens when a cup is returned?|The deposit is given back.|A new drink is free.|A fee is charged.|The cup is sold.|보증금을 돌려준다.
? 추론|What is suggested about the market?|It was not held for two years.|It is new this year.|It is open all week.|It has only food stalls.|2년 만에 돌아온다.
@ 안내문|Using the 3D Printer|3D 프린터 이용 규칙
The design lab's 3D printer is available to all product staff. Before your first use, you must complete a 30-minute safety session, offered every Wednesday. Reserve the machine on the shared calendar in blocks of no more than four hours. Jobs that will take longer should be scheduled overnight with the lab manager's consent. Please remove your finished items promptly; anything left for more than a week will be recycled.
? 세부 사항|What must new users do first?|Attend a training session|Pay a fee|Get a director's signature|Buy materials|30분 안전 교육이다.
? 세부 사항|What is required for a very long job?|The lab manager's approval|Two reservations|A second printer|A weekend pass|관리자 동의하에 야간 예약한다.
? 추론|What will happen to an item left for ten days?|It will be recycled.|It will be mailed to the owner.|It will be displayed.|It will be kept for a month.|일주일 넘으면 재활용한다.
@ 편지|Reference Letter|추천서
To Whom It May Concern,
I am pleased to recommend Ms. Farah Idris, who worked under my supervision at Coastline Travel for three years. She began as a booking clerk and was promoted to team coordinator within eighteen months. Customers frequently praised her patience, and she redesigned our complaint log so that problems were resolved twice as fast. We were sorry to lose her when her family moved away.
? 주제·목적|What is the purpose of the letter?|To support a job applicant|To complain about a service|To announce a promotion|To confirm a travel booking|추천서다.
? 세부 사항|What did Ms. Idris improve?|The handling of complaints|The company's prices|The office layout|The booking fees|불만 기록 방식을 바꿔 해결이 빨라졌다.
? 추론|Why did Ms. Idris leave the company?|Her family relocated.|She was not promoted.|The company closed.|She returned to school.|가족이 이사했다.
@ 이메일|Parking Garage Fees|주차장 요금 인상 안내
To: Monthly parking members
From: Central Garage
Beginning August 1, the monthly rate will rise from $90 to $100. This is our first increase in four years and will help pay for new lighting and security cameras. Members who pay for six months in advance by July 20 may lock in the current rate for that period. Your access card will continue to work as usual, and no action is needed if you prefer to pay monthly.
? 세부 사항|How much will members pay monthly from August?|$100|$90|$540|$10|100달러로 오른다.
? 세부 사항|How can a member keep the old rate?|By paying six months ahead|By getting a new card|By paying in cash|By signing up after July 20|7월 20일까지 6개월 선납한다.
? 추론|What is suggested about the garage?|It has not raised its price in several years.|It recently opened.|It will close in August.|It already has new cameras.|4년 만의 첫 인상이다.
@ 일정표|Factory Tour|바이어 공장 방문 일정
Visit of Nordic Retail buyers, Thursday, September 12
8:45  Arrival; coffee in the lobby (host: J. Lim)
9:15  Presentation on quality control (R. Dias)
10:00 Tour of assembly lines (safety shoes provided)
11:30 Sample review and pricing discussion (sales team)
1:00  Lunch at Bistro Verde
2:30  Departure for airport
Note: photography is not permitted on the factory floor.
? 세부 사항|When will the visitors discuss prices?|At 11:30|At 9:15|At 10:00|At 1:00|11시 30분이다.
? 세부 사항|What will be given to the visitors?|Protective footwear|Cameras|Product samples to keep|Airline tickets|안전화를 제공한다.
? 추론|What is suggested about the visitors?|They will fly after the visit.|They work at the factory.|They will stay for dinner.|They are safety inspectors.|2시 30분에 공항으로 떠난다.
@ 후기|Seminar Review|세미나 참석 후기
I attended the Negotiation Basics seminar last Saturday. The instructor, a former purchasing manager, used real examples rather than theory, which I appreciated. We practiced in groups of three, with one person observing and giving feedback. My only criticism is that the room was so cold that several of us kept our coats on. Even so, I have already signed up for the advanced class in March.
? 세부 사항|What did the reviewer like?|The practical examples|The warm room|The large groups|The free materials|이론보다 실제 사례를 썼다.
? 세부 사항|What was the complaint?|The room temperature|The instructor's speed|The price|The schedule|방이 추웠다.
? 추론|What can be inferred about the reviewer?|The reviewer found the seminar worthwhile.|The reviewer will ask for a refund.|The reviewer is a purchasing manager.|The reviewer missed the practice.|심화반에 이미 등록했다.
@ 공지|Lost and Found|분실물 정리 안내
The front desk currently holds a number of unclaimed items, including three umbrellas, a pair of reading glasses, a silver bracelet, and a set of car keys with a red tag. Owners should describe their item to the receptionist to claim it. Valuables not collected by March 29 will be handed to the police. Other items will be given to charity on the same date.
? 세부 사항|How can someone claim an item?|By describing it at reception|By sending an e-mail|By showing a receipt|By calling the police|접수처에서 설명해야 한다.
? 추론|What will most likely happen to an unclaimed bracelet?|It will be given to the police.|It will be donated.|It will be sold.|It will be kept at the desk.|귀중품은 경찰에 넘긴다.
? 동의어|The word "holds" in the first sentence is closest in meaning to|keeps|organizes|supports|contains up|여기서는 "보관하다"다.
@ 채용 공고|Warehouse Supervisor|창고 관리자 모집
Pinnacle Distribution is hiring a warehouse supervisor for its Incheon site. The successful candidate will schedule a team of fifteen, monitor stock accuracy, and enforce safety standards. At least three years in logistics is required, and a forklift license is preferred. The position involves one weekend shift per month. Benefits include meals, a transportation allowance, and annual health checks. Apply by October 5.
? 세부 사항|What is one duty of the position?|Arranging staff schedules|Selling products|Driving delivery trucks|Designing the warehouse|15명의 근무표를 짠다.
? 세부 사항|What is required of applicants?|Three years of related experience|A forklift license|A university degree|Weekend availability every week|물류 경력 3년이 필수다.
? 추론|How often will the supervisor work on weekends?|Once a month|Every week|Never|Twice a week|월 1회다.
@ 이메일|Library Book Recall|대출 도서 반납 요청
Dear Member,
Another reader has requested "Principles of Project Planning," which you borrowed on January 8. Although your original due date was February 5, please return it by January 25 instead. You may use the outside drop box when the library is closed. No late fee applies if the book arrives by the new date. If you still need it afterwards, you can place a new hold online.
? 주제·목적|Why was the e-mail sent?|To ask for an early return|To charge a late fee|To announce new books|To cancel a membership|다른 이용자가 요청해 일찍 반납해 달라고 한다.
? 세부 사항|By when should the book be returned?|January 25|February 5|January 8|February 25|1월 25일까지다.
? 세부 사항|What can the member do if the library is closed?|Use a box outside|Mail the book|Wait until February|Call a staff member|외부 반납함을 쓴다.
@ 광고|Green Commute Program|자전거 통근 지원
Cycle to work and save! Under our new program, employees who buy a bicycle from a partner shop can spread the cost over twelve paychecks with no interest. Helmets and locks are included in the plan. Secure racks and two showers have been added on the basement level. Sign up through the personnel portal; approval usually takes less than a week.
? 세부 사항|How can employees pay for a bicycle?|In installments from their salary|With a company card|In one cash payment|With a bank loan|12번의 급여에서 나눠 낸다.
? 세부 사항|What was recently added to the building?|Showers|A repair shop|A new entrance|A cafeteria|지하에 거치대와 샤워실이 생겼다.
? 추론|What is true about the program?|It charges no interest.|It covers bus passes.|It is only for new staff.|Approval takes a month.|무이자다.
@ 기사|Company Profile|가족 기업의 성장
When Bruno Sato took over his father's print shop, it had two machines and a handful of local clients. —[1]—. Today the firm prints packaging for brands across the country. Sato credits the change to a decision he made in 2015: to stop printing flyers altogether. —[2]—. "We were competing on price and losing," he said. —[3]—. He invested instead in equipment for cardboard boxes, just as online shopping was taking off. —[4]—.
? 세부 사항|What did Mr. Sato stop doing in 2015?|Producing flyers|Selling boxes|Working with national brands|Using machines|전단 인쇄를 그만뒀다.
? 추론|What helped the new business succeed?|The growth of online shopping|A drop in paper prices|His father's clients|A government contract|온라인 쇼핑이 성장하던 때였다.
? 문장 넣기|In which of the positions marked [1], [2], [3], and [4] does the sentence "The timing could hardly have been better." best belong?|[4]|[1]|[2]|[3]|온라인 쇼핑 성장 언급 바로 뒤가 맞다.
@ 회람|Desk Booking Trial|자율 좌석 예약 시범
From next Monday, the fourth floor will try a desk booking system for eight weeks. Staff may reserve any open desk up to five days ahead using the mobile app. Bookings not confirmed by 9:30 A.M. will be released to others. Personal items should be kept in lockers overnight. A short survey at the end of the trial will determine whether other floors adopt the system.
? 세부 사항|What happens to an unconfirmed booking after 9:30?|Others may use the desk.|A fee is charged.|It is extended to the next day.|The app is locked.|다른 사람에게 풀린다.
? 세부 사항|Where should belongings be left at night?|In lockers|On the desk|In the lobby|With reception|사물함에 둔다.
? 추론|What is suggested about other floors?|They may use the system later.|They already use it.|They will be closed.|They will share the fourth floor.|설문 결과에 따라 도입한다.
@ 안내문|Clinic Appointment Rules|진료 예약 규정
To reduce waiting times, patients who arrive more than fifteen minutes late may be asked to reschedule. Cancellations should be made at least one day in advance by phone or through our Web site. A charge of $20 applies to missed appointments without notice, except in emergencies. First-time patients should arrive twenty minutes early to complete their medical history forms.
? 주제·목적|What is the main purpose of the notice?|To explain appointment policies|To introduce a new doctor|To advertise health checks|To announce new hours|예약 규정 안내다.
? 세부 사항|When is a $20 fee charged?|When a patient misses a visit without notice|When a patient arrives early|When an appointment is booked online|When forms are incomplete|연락 없는 불참이다.
? 세부 사항|What should new patients do?|Come early to fill out paperwork|Pay in advance|Bring a referral|Call after arriving|20분 일찍 온다.
@ 이메일|Sponsorship Request|지역 행사 후원 요청
Dear Ms. Delgado,
On July 14, the Northside Youth Orchestra will hold its annual outdoor concert. Last year, over 600 people attended. We are seeking local businesses to help cover the cost of the stage and sound system. Sponsors at the $500 level will have their logo on the program, and those giving $1,000 will also be thanked from the stage. May I call you next week to discuss it?
? 주제·목적|What is the writer asking for?|Financial support for an event|Volunteers for a school|A place to practice|Tickets to a concert|행사 후원 요청이다.
? 세부 사항|What will a $1,000 sponsor receive that a $500 sponsor will not?|A spoken acknowledgment|A logo on the program|Free instruments|A private concert|무대에서 감사 인사를 받는다.
? 추론|What is suggested about the concert?|It has been held before.|It is indoors.|It is sold out.|It charges $500 for entry.|작년에도 600명이 왔다.
`);
