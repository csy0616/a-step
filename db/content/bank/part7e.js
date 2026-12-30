/** Part 7 지문 추가분 5. 직접 만든 지문이다. */
module.exports = require('./parse')(`
@ 이메일|Uniform Sizes|유니폼 치수 조사
To all café staff: New uniforms will be ordered on Friday. Please write your shirt and apron size on the sheet in the break room. Anyone who misses the deadline will receive a medium shirt. Each person gets two shirts free; extras cost $12.
? 주제·목적|What is the e-mail about?|Ordering new uniforms|Changing work shifts|Cleaning the break room|Selling aprons|새 유니폼 주문이다.
? 세부 사항|What happens to those who do not reply in time?|They get a medium shirt.|They get nothing.|They pay $12.|They keep the old one.|중간 치수를 받는다.
? 세부 사항|How many shirts are free per person?|Two|One|Three|Twelve|두 벌이 무료다.
@ 광고|Photo Studio Offer|증명사진 할인 광고
Need a professional photo for your résumé or company profile? Lumen Studio offers thirty-minute sessions for $45, including three edited images. Students with a valid ID pay $30. Images are e-mailed within two business days. Walk-ins are welcome, but appointments are served first.
? 세부 사항|What is included in a session?|Three edited pictures|A printed album|A résumé review|A framed photo|보정 사진 세 장이다.
? 세부 사항|How can students pay less?|By showing identification|By booking online|By coming in a group|By paying cash|유효한 학생증이 필요하다.
? 추론|What is suggested about customers without appointments?|They may have to wait.|They will be refused.|They pay more.|They get fewer photos.|예약 손님이 먼저다.
@ 문자 메시지|Lunch Order|점심 주문 확인 대화
Kofi Mensah (11:20): The deli says they're out of turkey sandwiches. We ordered eight.
Jenna Cole (11:21): Can they do chicken instead?
Kofi Mensah (11:22): Yes, same price. But two people asked for no meat.
Jenna Cole (11:22): Those were already vegetable wraps, so we're fine.
Kofi Mensah (11:23): Good point. I'll confirm, then.
? 세부 사항|What is the problem?|An item is unavailable.|The price has risen.|The delivery is late.|The order was lost.|칠면조 샌드위치가 떨어졌다.
? 의도|At 11:22, what does Ms. Cole mean when she writes, "we're fine"?|The change will not affect the meat-free orders.|She is not hungry.|The deli is good.|No more people are coming.|채식 주문은 영향이 없다.
? 다음 행동|What will Mr. Mensah do?|Approve the substitution|Cancel the order|Visit another deli|Collect money|확정하겠다고 했다.
@ 기사|Solar Roof Project|학교 태양광 설치 기사
Oakridge High School will install solar panels on its roof this summer. The project, funded by a regional grant and a parents' fundraiser, is expected to supply a third of the school's electricity. Science teachers plan to use data from the panels in class. Work will take place while students are on vacation.
? 주제·목적|What is the article about?|A school's energy project|A new science teacher|A summer camp|A roof repair|태양광 설치 계획이다.
? 세부 사항|How is the project being paid for?|By a grant and donations|By student fees|By the electric company|By a bank loan|지원금과 학부모 모금이다.
? 사실 확인|What is NOT mentioned as a feature of the plan?|Selling power to neighbors|Use of data in lessons|Work during vacation|Supplying part of the power|전기 판매는 나오지 않는다.
@ 이메일|Membership Upgrade|요금제 상향 안내
Dear Mr. Vance,
Your team now has twelve users, which is more than the ten allowed on the Basic plan. To keep everyone connected, please upgrade to the Team plan by June 30. It costs $8 per user each month and adds shared calendars and priority support. Without an upgrade, the two newest accounts will be paused.
? 주제·목적|Why was the e-mail sent?|The user limit has been exceeded.|A payment failed.|A password expired.|A feature was removed.|허용 인원을 넘었다.
? 세부 사항|What does the Team plan add?|Shared calendars|Free hardware|Unlimited storage|Training visits|공유 달력과 우선 지원이다.
? 추론|What will happen if nothing is done by June 30?|Two accounts will stop working for a while.|All accounts will be deleted.|The price will double.|The team will be refunded.|새 계정 두 개가 정지된다.
@ 공지|Stairwell Art|계단 미술 공모
To encourage people to take the stairs, the building committee is inviting employees to submit artwork for the stairwell walls. Designs should be no larger than one meter wide. Staff will vote in May, and the three winners will receive a $50 gift card.
? 주제·목적|What is the committee trying to do?|Get more people to use the stairs|Sell paintings|Repair walls|Hire an artist|계단 이용을 늘리려 한다.
? 세부 사항|What limit is given for designs?|Their width|Their cost|Their color|Their number|너비 제한이 있다.
? 세부 사항|How will winners be chosen?|By an employee vote|By a judge|By drawing lots|By the manager|직원 투표다.
@ 안내문|Warranty Card|가전 보증 안내
Your Brisa kettle is guaranteed for two years against manufacturing faults. Register online within sixty days to receive a third year free. The warranty does not cover damage from dropping the product or from mineral buildup. Keep your receipt as proof of purchase.
? 세부 사항|How can a customer get a longer warranty?|By registering the product|By paying a fee|By returning the card by mail|By buying two kettles|60일 안에 등록한다.
? 사실 확인|Which problem would be covered?|A fault made at the factory|A crack from a fall|Buildup of minerals|A lost lid|제조 결함만 보장한다.
? 세부 사항|What should customers keep?|The receipt|The box|The manual|The cord|영수증이다.
@ 이메일|Office Supplies Policy|비품 신청 방식 변경
Hello all,
From next month, please send supply requests through the new form rather than e-mailing me directly. I will place one order every Monday, so requests received later will wait until the following week. Urgent items can still be picked up from the cabinet by the copier.
? 주제·목적|What is changing?|How supplies are requested|Where the copier is|Who orders lunch|When staff are paid|신청 방식이 바뀐다.
? 추론|What is true about a request sent on Tuesday?|It will be ordered the next Monday.|It will be ordered that day.|It will be refused.|It costs extra.|다음 주 월요일까지 기다린다.
? 세부 사항|Where can urgent items be found?|In a cabinet near the copier|At reception|In the writer's desk|At a store|복사기 옆 수납장이다.
@ 광고|Night Classes in Welding|용접 야간반 광고
Metro Technical Institute opens a twelve-week welding course on September 5. Classes meet Mondays and Wednesdays from 6 to 9 P.M. Protective gear is provided. Graduates receive a certificate recognized by local manufacturers, several of which recruit directly from the course.
? 세부 사항|When do classes meet?|Two evenings a week|Every weekday|Saturdays only|Mornings|월, 수 저녁이다.
? 세부 사항|What does the institute supply?|Safety equipment|Transportation|Meals|Textbooks only|보호 장비다.
? 추론|What is suggested about graduates?|Some are hired by local companies.|They must study another year.|They become instructors.|They receive a salary during class.|업체가 직접 채용한다.
@ 회람|Elevator Use for Deliveries|화물 승강기 이용
Starting Monday, large deliveries must use the service elevator at the back of the building. The passenger elevators have been scratched several times by carts. Please tell your suppliers in advance. The service elevator operates from 8 A.M. to 5 P.M.; arrange deliveries within those hours.
? 주제·목적|What is the memo about?|A rule for bringing in large items|A new supplier|Elevator replacement|Office cleaning|대형 배송은 화물 승강기를 쓴다.
? 세부 사항|Why was the rule introduced?|Passenger elevators were damaged.|The service elevator is faster.|Suppliers complained.|A cart was lost.|카트에 긁혔다.
? 추론|What should an employee do about a delivery due at 6 P.M.?|Ask to have it rescheduled|Use the passenger elevator|Leave it outside|Meet it at the front|운행 시간 안으로 잡아야 한다.
@ 이메일|Lost Badge|분실 출입증
Security team,
I believe I dropped my ID badge in the parking garage yesterday evening, around 7. It has my photo and the number 4471. I searched this morning without success. Could you deactivate it and let me know how to get a new one? I have a training session on the fourth floor at 10.
? 세부 사항|What does the writer think happened?|The badge fell in the garage.|The badge was stolen from a desk.|The badge broke.|The badge was left at home.|주차장에서 떨어뜨린 것 같다.
? 세부 사항|What does the writer ask security to do?|Disable the badge|Search the writer's car|Move the training|Take a photo|사용 정지를 요청했다.
? 추론|Why does the writer mention the training session?|A replacement may be needed soon to get in.|The trainer has the badge.|The session was canceled.|The writer will teach security.|10시 교육에 가려면 필요하다.
@ 공지|Community Garden Plots|주민 텃밭 신청
Plots in the Linden Street garden are available for the coming season. Residents may rent one for $25 a year. Water is free, and shared tools are kept in the shed. Plot holders must attend one cleanup day in spring and one in fall. Applications close February 28.
? 세부 사항|What is free for plot holders?|Water|Seeds|The plot|Soil delivery|물이 무료다.
? 세부 사항|What are plot holders required to do?|Join two cleanup days|Buy their own shed|Sell vegetables|Pay monthly|봄, 가을 청소에 참여한다.
? 추론|Who is most likely eligible to apply?|People living in the area|Restaurant chains|Tourists|Only children|주민 대상이다.
@ 웹 페이지|Courier Pickup|택배 방문 접수
SwiftLine now collects parcels from your office. Schedule a pickup before 2 P.M. for same-day collection. Parcels up to 20 kilograms are accepted. Pickups are free when you send three or more parcels; otherwise a $4 charge applies.
? 세부 사항|When must a pickup be requested for same-day service?|Before 2 P.M.|After 2 P.M.|The day before|Before 4 P.M.|2시 이전이다.
? 세부 사항|How much does a single-parcel pickup cost?|$4|Nothing|$20|$3|세 개 미만은 4달러다.
? 추론|What would probably be refused?|A 25-kilogram box|Two small envelopes|Three parcels|A 5-kilogram box|20킬로그램까지다.
@ 이메일|Quarterly Results Meeting|실적 발표 회의 준비
Team leads,
The quarterly results meeting is on the 22nd. Please send me no more than three slides each by the 18th. Focus on what changed since last quarter; we don't need background. I will combine everything into one file and share it the day before.
? 세부 사항|What are team leads asked to send?|A few slides|A full report|A budget|A list of attendees|세 장 이내 슬라이드다.
? 세부 사항|What should the content emphasize?|Recent changes|Company history|Staff biographies|Future hiring only|지난 분기 이후 바뀐 점이다.
? 추론|When will the combined file probably be shared?|On the 21st|On the 18th|On the 22nd after lunch|On the 23rd|회의 전날이다.
@ 광고|Used Books Wanted|헌책 매입
Second Page Books buys used textbooks and business titles in good condition. Bring up to thirty books on weekdays for an offer on the spot. We pay cash, or 30 percent more in store credit. We cannot accept books with torn pages or heavy highlighting.
? 주제·목적|Who is the advertisement aimed at?|People with books to sell|Authors seeking a publisher|Students needing tutors|Job seekers|헌책을 파는 사람 대상이다.
? 세부 사항|Why might a seller choose store credit?|It is worth more.|It is paid faster.|It never expires.|It includes delivery.|30% 더 준다.
? 사실 확인|Which book would be refused?|One with torn pages|A business title|A used textbook|A book brought on a weekday|찢어진 책은 안 받는다.
@ 일정표|Orientation Schedule|신입 교육 일정과 변경 메일
NEW STAFF ORIENTATION, May 6, Room 3
9:00 Welcome (D. Okafor, Director)
9:30 Benefits overview (L. Tran, Human Resources)
10:45 Computer setup (IT team)
12:00 Lunch provided
1:00 Safety training (R. Silva)
@@ 이메일
To: New employees
From: L. Tran
Ms. Silva will be away on May 6, so safety training will move to May 8 at 2 P.M. in Room 1. On May 6, we will use the 1:00 slot for a building tour, which I will lead. Please wear comfortable shoes.
? 주제·목적|Why was the e-mail written?|To announce a schedule change|To cancel orientation|To welcome a director|To order lunch|일정 변경을 알린다.
? 연계|What will happen at 1:00 on May 6?|A building tour|Safety training|A benefits talk|Computer setup|안전 교육 자리에 견학을 넣는다.
? 연계|Who will lead two activities on May 6?|L. Tran|D. Okafor|R. Silva|The IT team|Tran은 복리후생 설명과 견학을 맡는다.
? 세부 사항|When is safety training now?|May 8 at 2 P.M.|May 6 at 1 P.M.|May 8 at 9 A.M.|May 7 at 2 P.M.|5월 8일 2시다.
@ 광고|Conference Package|호텔 회의 패키지와 문의 메일
Harborview Hotel Meeting Packages
Bronze: room for 20, coffee, $400
Silver: room for 40, coffee and lunch, $900
Gold: room for 80, coffee, lunch and dinner, $2,000
All packages include a projector. Book two months ahead for a 10% discount.
@@ 이메일
To: Harborview Events
From: Nia Boateng
Our company would like to hold a one-day workshop on August 14 for 35 people. We need lunch but not dinner. It is now May 30. Is the date free?
? 연계|Which package best suits Ms. Boateng?|Silver|Bronze|Gold|None|35명, 점심 필요로 Silver다.
? 연계|What price will she likely pay?|$810|$900|$360|$1,800|두 달 전 예약이라 10% 할인이다.
? 세부 사항|What is included in every package?|A projector|Dinner|A discount|Parking|프로젝터가 포함된다.
? 주제·목적|What does Ms. Boateng want to know?|Whether a date is available|How to cancel|Where to park|Who will speak|날짜가 비었는지 묻는다.
@ 웹 페이지|Bike Rental Rates|자전거 대여 요금과 후기
CITY CYCLE RENTALS
Road bike: $6 per hour, $30 per day
Electric bike: $10 per hour, $50 per day
Child bike: $4 per hour, $18 per day
Helmets are free. Return late and pay one extra hour.
@@ 후기
We rented two electric bikes for a full day on our visit. The hills were easy, and the staff gave us a map. We got back twenty minutes after closing time, though, so there was an extra charge. Still worth it. - J. Arslan
? 세부 사항|What is provided at no cost?|Helmets|Maps only for children|Child bikes|Insurance|헬멧이 무료다.
? 연계|How much was the basic rental for the reviewer's group?|$100|$50|$60|$20|전기 자전거 종일 2대다.
? 연계|Why did the reviewer pay more?|The bikes were returned late.|A helmet was lost.|A map was bought.|A bike was damaged.|마감 20분 뒤 반납했다.
? 추론|What is suggested about the reviewer?|The reviewer was satisfied overall.|The reviewer will not return.|The reviewer lives nearby.|The reviewer rented a child bike.|그래도 값어치 있었다고 했다.
@ 구인 공고|Marketing Assistant|채용 공고와 지원 메일
Brightwave Media seeks a marketing assistant. Requirements: a degree in business or communications, strong writing skills, and basic photo editing. Experience with social media is preferred. Send a résumé and two writing samples to careers by June 10.
@@ 이메일
To: careers
From: Omar Haddad
I am applying for the assistant position. I will graduate in communications this month. For a year I managed the social media accounts of my university's theater club. I attach my résumé and one article; the second will follow tomorrow, June 9.
? 세부 사항|What skill is required for the job?|Writing well|Speaking two languages|Driving|Accounting|글쓰기 능력이 필요하다.
? 연계|Which preferred qualification does Mr. Haddad have?|Social media experience|A business degree|Management of a company|Video production|동아리 계정을 운영했다.
? 연계|What is true about the second sample?|It will arrive before the deadline.|It was not requested.|It will be late.|It is a photograph.|6월 9일이라 마감 전이다.
? 주제·목적|Why did Mr. Haddad write?|To apply for a job|To request a reference|To promote a play|To ask about a degree|지원 메일이다.
@ 공지|Loyalty Points|적립 제도 변경과 문의
From March 1, members of the GreenCart Club earn 2 points per dollar on produce and 1 point on other goods. 200 points equal a $5 coupon. Coupons expire 60 days after they are issued.
@@ 이메일
To: GreenCart Support
From: Vera Lind
On March 4 I spent $50 on fruit and vegetables and $30 on cleaning products, but my account shows only 80 points for that visit. Could you check this?
? 연계|How many points should Ms. Lind have received?|130|80|160|100|농산물 100점과 기타 30점이다.
? 세부 사항|What is 200 points worth?|A $5 coupon|A $2 coupon|A free bag|A $20 coupon|5달러 쿠폰이다.
? 세부 사항|How long is a coupon valid?|60 days|30 days|One year|Until March 1|발급 후 60일이다.
? 주제·목적|What does Ms. Lind ask for?|A review of her points|A refund of her purchase|A new card|A home delivery|적립 확인을 요청한다.
`);
