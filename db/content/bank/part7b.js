/** Part 7 이중, 삼중 지문 추가분. 직접 만든 지문이다. */
module.exports = require('./parse')(`
@ 광고|Summit Language Center|어학원 광고와 수강 문의
Summit Language Center: evening business English for working adults. Courses begin the first week of each month and meet twice a week for eight weeks. Level 1 (Mon/Wed), Level 2 (Tue/Thu), Level 3 (Wed/Fri). Tuition is $240 per course. Companies enrolling five or more employees receive a 15% discount. A free placement test is required for all new students.
@@ 이메일
To: info@summitlanguage.example
From: Yuna Seo
Subject: Courses for our staff
Our firm would like to enroll six employees starting in May. Most write English reasonably well but struggle in meetings, so I expect they belong in Level 2. Unfortunately, two of them cannot attend on Tuesdays. Is there another way for them to join? Also, please tell me how to arrange the placement test.
? 세부 사항|How often do classes meet?|Twice a week|Once a week|Every weekday|Twice a month|주 2회 8주다.
? 연계|How much will each of Ms. Seo's employees most likely pay?|$204|$240|$255|$1,440|6명이라 15% 할인, 240달러의 85%는 204달러다.
? 추론|What is Ms. Seo's concern about her staff?|They have difficulty speaking in meetings.|They cannot write at all.|They work in the evenings.|They dislike tests.|회의에서 어려움을 겪는다.
? 연계|Why is there a problem for two employees?|The Level 2 class meets on a day they are busy.|Level 2 is already full.|The class starts in June.|They failed the test.|Level 2는 화목인데 두 사람은 화요일이 안 된다.
? 세부 사항|What must new students do?|Take a test|Pay a deposit|Buy a textbook|Attend an interview|무료 배치 시험이 필수다.
@ 송장|Invoice 4471|인쇄 송장과 오류 항의
PrintWorks, Invoice #4471, April 3
Customer: Orchid Spa
Brochures (color, folded)   1,000   $320
Business cards                500    $45
Posters (large)                 20   $160
Rush service                            $50
Total                                     $575
Payment due within 30 days.
@@ 이메일
From: Mira Holt, Orchid Spa
To: PrintWorks Billing
Date: April 5
I received invoice 4471 along with our order, and the quality is excellent. However, I was told on the phone that the rush fee would be waived because this is our tenth order with you. Also, we asked for twenty posters but only fifteen arrived. Could you send the remaining ones by the 12th, when our event begins, and issue a corrected invoice?
? 세부 사항|What did Orchid Spa NOT order?|Envelopes|Brochures|Business cards|Posters|송장에 봉투는 없다.
? 연계|What amount should the corrected invoice most likely show?|$525|$575|$415|$535|급행료 50달러를 빼면 525달러다.
? 세부 사항|Why should the fee be removed?|The spa is a frequent customer.|The order was late.|The quality was poor.|The posters were small.|열 번째 주문이라 면제해 주기로 했다.
? 연계|How many posters are missing?|Five|Fifteen|Twenty|Twelve|20장 주문에 15장 도착이다.
? 추론|What is suggested about the 12th?|Orchid Spa is holding an event.|Payment is due.|The spa will close.|A new invoice expires.|행사가 시작되는 날이다.
@ 공지|Volunteer Day|자원봉사의 날 안내와 신청
Gleason Partners Volunteer Day is Friday, June 20. Employees may choose one activity and will be paid as usual. Option A: planting trees at Lakeside Park (outdoors, 9-3). Option B: sorting food at the county food bank (indoors, 9-1). Option C: painting classrooms at Hill Primary School (indoors, 10-4). Option D: reading with residents of Maple Senior Home (indoors, 1-4). Sign up with Carla Mendes by June 6.
@@ 이메일
From: Owen Pratt
To: Carla Mendes
Date: June 4
Carla, I'd like to take part, but I have a few limits. My doctor has told me to avoid heavy lifting and strong smells such as paint for a while. I also have a client call from 9 to 11 that morning that I can't move. Could you put me down for whatever fits? Thanks.
? 주제·목적|What is the purpose of the notice?|To invite staff to community service|To announce a paid holiday|To raise money for a school|To hire gardeners|자원봉사 안내다.
? 세부 사항|What is indicated about employees who participate?|They receive their normal pay.|They must work on Saturday.|They pay a fee.|They choose two activities.|평소처럼 급여를 받는다.
? 세부 사항|Which activity is outdoors?|Planting trees|Sorting food|Painting rooms|Reading|A만 야외다.
? 연계|Which option will Ms. Mendes most likely choose for Mr. Pratt?|Option D|Option A|Option B|Option C|11시까지 통화, 무거운 짐과 페인트를 피하면 오후 독서다.
? 세부 사항|When is the sign-up deadline?|June 6|June 4|June 20|June 11|6월 6일까지다.
@ 웹페이지|Kestrel Car Rental|렌터카 요금표와 고객 메시지
Kestrel Rental Rates (per day)
Compact $35 | Sedan $48 | SUV $66 | Van $80
Weekly rentals: pay for 6 days, get the 7th free.
Additional driver: $8 per day. Child seat: $5 per day.
Cancellations are free up to 48 hours before pick-up.
@@ 이메일
From: Raul Mena
To: Kestrel Reservations
I reserved a sedan for seven days starting August 3. My parents have decided to join us, so there will be six people in total. Can I change to a vehicle that seats at least seven? My wife will also be driving. We won't need a child seat after all, so please remove it.
@@ 이메일
From: Kestrel Reservations
To: Raul Mena
We have changed your booking to a van, which seats eight, and removed the child seat. Your wife has been added as a second driver. Please have her bring her license when you collect the vehicle.
? 세부 사항|What is free of charge under certain conditions?|Canceling a booking|Adding a driver|A child seat|An upgrade|48시간 전까지 취소가 무료다.
? 세부 사항|Why does Mr. Mena want a different car?|More people will travel.|The sedan is unavailable.|He wants to save money.|He will drive longer distances.|부모님이 합류한다.
? 연계|How much is the daily rate for Mr. Mena's new vehicle?|$80|$48|$66|$35|밴은 하루 80달러다.
? 연계|How many days of vehicle rental will Mr. Mena pay for?|Six|Seven|Five|Eight|주간 대여는 6일 요금이다.
? 세부 사항|What is Mr. Mena's wife asked to bring?|Her driver's license|A credit card|A child seat|The booking number|면허증을 가져오라고 했다.
@ 기사|Local Firm Wins Award|지역 기업 수상 기사와 사내 공지
GREENVALE: Solstice Solar has been named Small Business of the Year by the Chamber of Commerce. Founded nine years ago by engineer Priya Nair with just two employees, the company now employs forty-five. Judges praised its free training program for young electricians. The award will be presented at a dinner at the Grand Hotel on November 8.
@@ 회람
To: All Solstice staff
From: Priya Nair
I'm proud to tell you that we've won the Chamber's award, and you earned it. The dinner is on a Friday evening, and we have been given one table of ten seats. I'll attend with Devon Hart, who built our training program. The remaining seats will be drawn by lottery. To enter, reply to this memo by October 20.
? 세부 사항|When was Solstice Solar founded?|Nine years ago|Two years ago|Last November|Forty-five years ago|9년 전 설립이다.
? 세부 사항|What did the judges praise?|A program for training young workers|The company's low prices|A new solar panel|The office building|젊은 전기 기사 교육 프로그램이다.
? 연계|Why will Mr. Hart most likely attend?|He created the program the judges admired.|He won the lottery.|He is a Chamber member.|He founded the company.|심사위원이 칭찬한 교육 과정을 만든 사람이다.
? 연계|How many seats will be filled by lottery?|Eight|Ten|Nine|Two|10석 중 두 명을 빼면 8석이다.
? 추론|What is indicated about November 8?|It is a Friday.|It is the founding date.|It is the lottery deadline.|It is a company holiday.|금요일 저녁 만찬이다.
@ 매뉴얼|Return Policy|반품 규정과 문의 대화
Bramble Home Goods Return Policy: Items may be returned within 30 days with a receipt for a full refund. Sale items may be exchanged but not refunded. Online purchases can be returned by mail (customer pays postage) or in any store (no charge). Damaged goods are replaced free of charge, including shipping, if reported within 7 days of delivery.
@@ 채팅
Customer (Jae): I ordered a set of plates online. They arrived yesterday, and two are broken.
Agent (Lia): I'm very sorry. Would you like replacements?
Customer (Jae): Yes. I also bought a lamp in your sale last week that I don't like. Can I get my money back?
Agent (Lia): Let me check the date and get back to you.
? 세부 사항|What is required for a full refund?|A receipt and a return within 30 days|A sale tag|A mailed form|A manager's approval|30일 이내 영수증이 조건이다.
? 연계|What will Jae most likely pay to replace the plates?|Nothing|Return postage|Half the price|A restocking fee|배송 다음 날 신고한 파손품은 무료다.
? 연계|What will Lia most likely tell Jae about the lamp?|It can only be exchanged.|It can be refunded in full.|It must be mailed back.|It cannot be returned at all.|할인 상품은 교환만 된다.
? 세부 사항|How can online purchases be returned at no cost?|By taking them to a store|By mailing them|By calling an agent|By waiting seven days|매장 반품은 무료다.
? 추론|When were the plates delivered?|The day before the chat|A week earlier|A month earlier|On the day of the chat|yesterday 도착이다.
`);
