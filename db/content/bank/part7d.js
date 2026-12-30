/** Part 7 지문 추가분 4. 직접 만든 지문이다. */
module.exports = require('./parse')(`
@ 공지|Lobby Painting|로비 도색 안내
The main lobby will be painted this weekend. From Friday at 6 P.M. until Monday morning, please enter the building through the side door on Grant Street. Your ID card will open it. Visitors expected on Saturday should be told to call the security desk on arrival.
? 주제·목적|Why was the notice written?|To explain a temporary change of entrance|To announce new ID cards|To invite visitors to a tour|To hire a painter|도색 기간의 출입구 변경 안내다.
? 세부 사항|How can staff open the side door?|With an ID card|With a key from security|With a code sent by e-mail|By ringing a bell|ID 카드로 열린다.
? 세부 사항|What should Saturday visitors do?|Phone the security desk|Use the main lobby|Come back on Monday|Wait on Grant Street|도착하면 보안 데스크에 전화한다.
@ 이메일|Sample Shipment|견본 발송 문의
To: Orders
From: Dana Whitfield
Last week I requested fabric samples for our new chair line, but only the blue and gray swatches arrived. The green one, which our client is most interested in, was missing. We present to the client on the 14th. Could you send it by express delivery and confirm the tracking number?
? 주제·목적|What is the purpose of the e-mail?|To report a missing item|To cancel an order|To praise a product|To change a meeting date|초록 견본이 빠졌다.
? 추론|Why is the green sample important?|A client wants to see it.|It is the least expensive.|It was ordered first.|It is for Ms. Whitfield's home.|고객이 가장 관심 있어 한다.
? 세부 사항|What does Ms. Whitfield ask for?|A tracking number|A refund|A catalog|A new invoice|빠른 배송과 송장 번호를 요청했다.
@ 광고|Riverside Fitness Trial|헬스장 체험 광고
Riverside Fitness has reopened after a six-week renovation. Come see our new weight room and heated pool. Throughout June, anyone may try the club free for three days. Those who join during the month pay no enrollment fee. Classes fill quickly, so reserve your place online the day before.
? 주제·목적|What is being announced?|A club's reopening offer|A swimming contest|A job opening|A class cancellation|재개장 혜택 안내다.
? 세부 사항|What can people do in June?|Use the club free for three days|Join any class without booking|Rent the pool|Get free weights|3일 무료 체험이다.
? 세부 사항|What is waived for June members?|The enrollment fee|The monthly fee|The locker deposit|The class fee|가입비가 없다.
@ 문자 메시지|Projector Problem|발표 직전 장비 문제 대화
Lee Han (10:02): Are you still in the office? The projector in Room 2 won't turn on.
Mia Ross (10:03): I am. Did you try the other remote?
Lee Han (10:03): Yes. Nothing.
Mia Ross (10:04): The client arrives at 10:30, right? Let's not waste time. I'll bring the portable one from my desk.
Lee Han (10:05): You're a lifesaver.
? 세부 사항|What is Mr. Han's problem?|A device is not working.|A client has canceled.|A room is locked.|A file is missing.|프로젝터가 안 켜진다.
? 의도|At 10:05, what does Mr. Han mean when he writes, "You're a lifesaver"?|He is grateful for the help.|He wants Ms. Ross to call a doctor.|He thinks the remote will work.|He is worried about safety.|도움에 고마워한다.
? 다음 행동|What will Ms. Ross do?|Fetch another projector|Greet the client|Replace the batteries|Move the meeting|휴대용 프로젝터를 가져온다.
@ 기사|Bookshop Expands|동네 서점 확장 기사
EASTFIELD: Page & Leaf, a family bookshop on Mill Lane, will double its floor space this autumn by taking over the vacant unit next door. Owner Ruth Adeyemi says the new area will hold a children's corner and a small café. The shop began hosting author talks two years ago, and demand for seats now far exceeds the room available.
? 주제·목적|What is the article about?|A store's plan to grow|A new library|An author's latest book|A café closing|서점 확장 계획이다.
? 추론|What is suggested about author talks?|They have become popular.|They will end this autumn.|They are held in a café.|They are for children only.|좌석 수요가 공간을 넘는다.
? 동의어|The word "hold" in the article is closest in meaning to|contain|grasp|delay|organize|공간이 ~을 수용한다는 뜻이다.
@ 안내문|Parking Payment App|주차 요금 앱 안내
Drivers at Harbor Garage can now pay by phone. Download the ParkEasy app, enter your license plate, and choose how long you will stay. You will get a message fifteen minutes before your time runs out and can extend it without returning to your car. The coin machines will be removed on August 1.
? 세부 사항|What must users enter in the app?|Their license plate number|Their home address|A parking ticket number|A coin total|번호판을 입력한다.
? 세부 사항|What is an advantage of the app?|Time can be added remotely.|Parking is cheaper.|Spaces can be reserved.|Cars are washed.|차로 돌아가지 않고 연장한다.
? 추론|What will be true after August 1?|Coins will no longer be accepted by machines there.|The garage will close.|The app will be free for a month.|Drivers must pay at a booth.|동전 기계가 없어진다.
@ 이메일|Training Room Booking|교육실 예약 확정
Dear Mr. Okoro,
Your booking of Training Room A for March 9, from 9 A.M. to 4 P.M., is confirmed. The room seats twenty and includes a screen and whiteboard. Coffee can be added for $3 per person; please order it at least three days ahead. Note that the building's elevator is being repaired that week, and the room is on the third floor.
? 세부 사항|What is included with the room?|A screen|Coffee|Lunch|Laptops|스크린과 화이트보드가 포함된다.
? 세부 사항|By what time should coffee be ordered?|Three days before the event|The morning of March 9|At the time of arrival|One week after booking|3일 전까지다.
? 추론|Why is the elevator mentioned?|Attendees may need to use the stairs.|The room will be changed.|The booking fee is lower.|Coffee cannot be delivered.|3층인데 승강기를 수리한다.
@ 구인 공고|Front Desk Clerk|호텔 프런트 채용
The Laurel Inn seeks a front desk clerk for evening shifts, Wednesday through Sunday. Duties include checking in guests, answering phones, and handling payments. Hotel experience is helpful but not required; we provide two weeks of paid training. Send a short letter and résumé to the manager by May 20.
? 세부 사항|What is one duty of the job?|Processing payments|Cleaning rooms|Cooking breakfast|Driving guests|결제 처리가 업무다.
? 추론|What is suggested about applicants without hotel experience?|They may still be hired.|They must take a course first.|They will work mornings.|They are not paid during training.|필수가 아니라고 했다.
? 세부 사항|What should applicants send?|A letter and a résumé|A photograph|Two references|A training certificate|편지와 이력서다.
@ 웹 페이지|Return Instructions|온라인 쇼핑 반품 절차
Returns are accepted within 30 days of delivery. Print the label from your order page and attach it to the original box. Drop the package at any post office. Refunds are issued to your original payment method within seven business days of our receiving the item. Sale items may be exchanged but not refunded.
? 주제·목적|What does the page explain?|How to send products back|How to place an order|How to track a delivery|How to use a coupon|반품 절차다.
? 세부 사항|When is a refund issued?|Within a week of business days after the item arrives back|The day the label is printed|Within 30 days of ordering|Before the package is sent|물품 수령 후 7영업일 이내다.
? 추론|What can a customer do with a sale item?|Trade it for another|Get cash back|Return it without a box|Keep it and get a discount|교환은 되고 환불은 안 된다.
@ 회람|Quarterly Fire Door Check|방화문 점검 협조
Inspectors will test all fire doors on Tuesday. Several doors on the fourth floor have been held open with boxes or chairs, which is against safety rules. Please remove these items today. Departments needing extra storage should speak with Facilities rather than use hallways.
? 주제·목적|What is the main point of the memo?|To ask staff to clear doorways|To announce new offices|To sell storage boxes|To introduce inspectors|점검 전 문을 막은 물건을 치우라는 내용이다.
? 세부 사항|What problem has been noticed?|Doors have been propped open.|Alarms are not working.|Chairs are missing.|Hallways are being painted.|상자나 의자로 문을 열어 두었다.
? 추론|What should a department with too many boxes do?|Contact Facilities|Put them in the hallway|Wait until after Tuesday|Ask the inspectors|Facilities에 문의한다.
@ 이메일|Invoice Correction|청구서 금액 정정
Hello Ms. Duarte,
I noticed that invoice 882 charges us for fifty desk lamps, but we ordered and received only fifteen. I have attached our purchase order and the delivery slip. Please send a corrected invoice so that our accounting team can pay it before the month ends.
? 주제·목적|Why was the e-mail sent?|To point out a billing error|To order more lamps|To report damaged goods|To request a delivery date|수량이 잘못 청구됐다.
? 세부 사항|How many lamps were received?|15|50|82|35|15개를 받았다.
? 세부 사항|What is attached?|Documents showing the order and delivery|A corrected invoice|A photo of the lamps|A payment receipt|발주서와 납품서다.
@ 초대장|Retirement Reception|퇴임식 초대
Please join us on Friday, September 28, at 4 P.M. in the fifth-floor lounge to honor George Lin, who is retiring after twenty-six years in the accounting department. Light refreshments will be served. If you would like to contribute to a group gift, see Alma at reception by the 25th.
? 주제·목적|What is the event for?|To celebrate a retiring employee|To welcome a new accountant|To open a lounge|To announce earnings|퇴임 기념이다.
? 세부 사항|How long has Mr. Lin worked there?|26 years|25 years|28 years|4 years|26년이다.
? 세부 사항|Why would someone see Alma?|To give money for a present|To order food|To reserve the lounge|To change the date|공동 선물에 참여한다.
@ 공지|Library Study Rooms|도서관 스터디룸 규정
Study rooms may be booked for up to two hours a day. Reservations are held for fifteen minutes; after that, the room is offered to others. Groups of two or more receive priority during exam weeks. Food is not allowed, though drinks with lids are fine.
? 세부 사항|What happens if a user is twenty minutes late?|The room may go to someone else.|A fee is charged.|The booking doubles.|The user is banned.|15분만 유지된다.
? 세부 사항|Who has priority during exams?|Groups|Single students|Staff members|Children|두 명 이상 그룹이 우선이다.
? 추론|Which item would be permitted?|A covered cup of tea|A sandwich|An open can of soda|A bowl of fruit|뚜껑 있는 음료만 된다.
@ 광고|Moving Sale|이전 전 가구 할인
Because we are moving to a smaller showroom, all display furniture at Oakline must go. Save up to 60 percent on tables, sofas, and bookcases from July 5 to 12. Items are sold as shown; no returns. Delivery within the city costs $35.
? 주제·목적|Why is the sale being held?|The store is relocating.|The store is closing for good.|A new line arrived damaged.|It is an anniversary.|더 작은 전시장으로 이전한다.
? 세부 사항|What is indicated about the items?|They cannot be returned.|They are all new in boxes.|They include free delivery.|They are sold only online.|반품 불가다.
? 세부 사항|How much is city delivery?|$35|$60|$5|$12|35달러다.
@ 이메일|Volunteer Schedule|행사 봉사 일정 조정
Hi Sam,
Thanks for offering to help at Saturday's food festival. The morning shift is now full, but we still need two people from 1 to 5 P.M. to manage the ticket booth. If that works for you, reply by Wednesday. You will receive a free T-shirt and a meal voucher.
? 세부 사항|What is true about the morning shift?|No more people are needed.|It was canceled.|It starts at 1 P.M.|It is paid.|오전은 마감됐다.
? 세부 사항|What would Sam do in the afternoon?|Staff the ticket booth|Cook food|Set up tents|Drive guests|매표소를 맡는다.
? 추론|What is suggested about volunteers?|They receive a few free items.|They must buy tickets.|They work all day.|They need experience.|티셔츠와 식권을 받는다.
@ 기사|Ferry Service Returns|여객선 재개 기사
After a nine-year break, ferry service between Port Alder and Grayson Island resumes on April 1. The new vessel carries 120 passengers and cuts the trip to twenty-five minutes. Island business owners expect more day visitors. Cars will not be allowed on board, but bicycles travel free.
? 주제·목적|What is the article mainly about?|The restart of a ferry route|The sale of an island|A new bicycle shop|Road construction|여객선 운항 재개다.
? 추론|What do business owners hope for?|More customers|Lower rents|A bridge|Fewer tourists|당일 방문객 증가를 기대한다.
? 사실 확인|What is NOT stated about the service?|The ticket price|The passenger capacity|The trip length|The rule for bicycles|요금은 나오지 않는다.
@ 안내문|Office Plant Care|사무실 식물 관리 안내
The plants in shared areas are maintained by GreenLeaf every Thursday. Please do not water them yourself, as too much water has already damaged several. If a plant looks unhealthy, place a note in the tray by the reception desk.
? 세부 사항|Who looks after the plants?|An outside company|Reception staff|Each employee|The building owner|GreenLeaf가 관리한다.
? 세부 사항|Why should staff not water the plants?|Some have been harmed by overwatering.|Water is being saved.|The plants are artificial.|The floor was damaged.|과습으로 상했다.
? 세부 사항|What should someone do about a sick plant?|Leave a note at reception|Call GreenLeaf directly|Move it to a window|Throw it away|접수대 쟁반에 메모를 남긴다.
@ 이메일|Speaker Cancellation|연사 불참과 대체
Dear organizers,
I am very sorry, but a family matter means I cannot speak at your forum on the 3rd. My colleague Dr. Ana Ruiz knows the research well and has agreed to present in my place. I have copied her on this message so that you can arrange the details.
? 주제·목적|Why did the writer send the e-mail?|To withdraw and suggest a replacement|To ask for a fee|To request a new date|To register for a forum|불참과 대체자를 알린다.
? 세부 사항|Who is Dr. Ruiz?|The writer's coworker|The forum organizer|A family member|A journalist|동료다.
? 추론|What will the organizers most likely do next?|Contact Dr. Ruiz|Cancel the forum|Send the writer a ticket|Find another building|세부 사항을 조율하라고 참조에 넣었다.
@ 영수증|Copy Center Order|인쇄소 주문 내역
QuickPrint Center, Order 5531
300 color flyers: $96.00
10 foam-board signs: $150.00
Rush service: $40.00
Subtotal: $286.00
Member discount (10%): -$28.60
Total paid: $257.40
Pickup: Thursday after 2 P.M.
? 세부 사항|What did the customer pay extra for?|Faster service|Delivery|Design work|Color signs only|급행 요금이 있다.
? 추론|What is true about the customer?|The customer is a member.|The customer paid in cash.|The order was delivered.|The flyers were free.|회원 할인이 적용됐다.
? 세부 사항|When can the order be collected?|Thursday afternoon|Thursday morning|The same day|Friday only|목요일 오후 2시 이후다.
@ 공지|Heating Work|난방 공사 안내
On November 6, the heating system will be off from 7 A.M. to noon while new valves are installed. The building will remain open. Staff may wish to bring a sweater. Small electric heaters are not permitted because they overload the circuits.
? 세부 사항|What will happen on November 6?|Heating will be unavailable for part of the day.|The building will close.|Power will be cut.|Heaters will be handed out.|오전에 난방이 꺼진다.
? 추론|What are employees advised to do?|Dress warmly|Work from home|Use electric heaters|Arrive at noon|스웨터를 권한다.
? 세부 사항|Why are electric heaters banned?|They strain the electrical system.|They are expensive.|They are noisy.|They damage valves.|회로에 과부하가 걸린다.
@ 이메일|Magazine Interview|잡지 인터뷰 요청
Dear Ms. Bello,
I write for Small Business Monthly and am preparing a feature on bakeries that have grown through online orders. Would you be willing to speak with me for thirty minutes next week? A photographer could visit your shop afterward, at a time that does not disturb customers.
? 주제·목적|What is the writer requesting?|An interview|A catering order|A job|An advertisement|인터뷰 요청이다.
? 추론|What is suggested about Ms. Bello's business?|It has benefited from online sales.|It has just closed.|It publishes a magazine.|It hires photographers.|온라인 주문으로 성장한 제과점 특집이다.
? 세부 사항|What might happen after the talk?|Photos may be taken at the shop.|A cake will be judged.|A contract will be signed.|Customers will be surveyed.|사진가가 방문할 수 있다.
`);
