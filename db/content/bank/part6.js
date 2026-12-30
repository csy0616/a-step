/** Part 6 장문 빈칸 추가분. 직접 만든 지문이다. */
module.exports = require('./parse')(`
@ 이메일|Gym renewal|헬스장 회원권 갱신 안내 메일
Dear Mr. Palmer,
Your membership at Westgate Fitness will {{1}} on March 31. To thank you for your loyalty, we are offering a ten percent discount if you renew before that date. {{2}}
This year we have added a number of {{3}}, including evening yoga classes and a new sauna. {{4}}, our opening hours have been extended to midnight.
We hope to see you soon.
? 어휘|expire|arrive|retire|collapse|회원권이 만료되다는 expire다.
? 문장 넣기|You can do this online or at the front desk.|The pool was built many years ago.|We are sorry to see you leave.|Please return the uniform by Friday.|갱신 할인 안내 뒤에는 갱신 방법이 이어진다.
? 문법|improvements|improve|improved|improving|a number of 뒤에는 복수명사다.
? 연결어|In addition|However|Otherwise|For example|좋아진 점을 덧붙인다.
@ 공지|Water shut-off|건물 단수 안내
To all tenants: The water supply to the building will be shut off on Tuesday from 9 A.M. to 2 P.M. so that workers can replace an {{1}} pipe in the basement. {{2}} We advise you to store some water in advance. Restrooms on the ground floor of the neighboring building will be {{3}} to tenants during this time. We apologize for the inconvenience and {{4}} your patience.
? 어휘|aging|eager|annual|aimless|낡은 배관을 교체한다는 뜻이다.
? 문장 넣기|Elevators and lights will not be affected.|The rent is due on the first of each month.|Our basement is available for lease.|The workers were hired last year.|단수의 영향 범위를 알려 주는 문장이 맞다.
? 문법|available|availability|availably|avail|be동사 뒤의 형용사 보어다.
? 어휘|appreciate|approve|apply|appear|appreciate your patience는 굳은 표현이다.
@ 이메일|Order confirmation|사무용품 주문 확인과 일부 품절
Dear Ms. Liu,
Thank you for your order of office supplies. Most items {{1}} from our warehouse this morning and should reach you by Thursday. Unfortunately, the blue binders are currently out of stock. {{2}} If you would prefer not to wait, we can send black ones {{3}}.
Please let us know your {{4}} by replying to this message.
? 문법|were shipped|are shipping|will ship|ship|this morning에 이미 보낸 것이고 물건은 보내지는 대상이다.
? 문장 넣기|We expect a new delivery of them next week.|Binders are useful for filing documents.|Your payment was declined by the bank.|Our store will be closed on Sunday.|품절 뒤에는 입고 예정이 이어진다.
? 어휘|instead|otherwise of|meanwhile to|besides of|파란색 대신이라는 뜻의 instead다.
? 문법|preference|prefer|preferable|preferably|소유격 your 뒤의 명사다.
@ 회람|New expense system|새 경비 처리 시스템 도입
Beginning next month, all expense claims must be submitted through the new online system. The paper forms {{1}} will no longer be accepted. To use the system, simply photograph your receipts and upload them. {{2}} Payments will be made {{3}} five business days of approval. Training sessions are scheduled for this Friday, and attendance is strongly {{4}}.
? 문법|that we have been using|we have been used|use|who used|선행사 The paper forms를 꾸미는 관계절이고 we가 사용자다.
? 문장 넣기|The amounts will be read automatically.|Paper prices have risen this year.|The old system was very popular.|Please keep your desk clean.|영수증을 올린 뒤의 처리를 설명한다.
? 문법|within|until|by the time|during of|기간 안을 뜻하는 within이다.
? 어휘|recommended|complimented|reminded|resembled|attendance is recommended는 참석 권장이다.
@ 광고|Moving company|이사 업체 광고
Planning a move? Let Swift Relocation take care of the heavy lifting. We have been serving families and businesses in the region {{1}} more than fifteen years. Our trained staff pack your belongings {{2}} so that nothing gets damaged. {{3}} Book before June 1 and receive a free estimate. Call us today and discover why so many customers {{4}} us to their friends.
? 문법|for|since|during|until|기간의 길이 앞에는 for다.
? 문법|carefully|careful|care|cared|동사 pack을 꾸미는 부사다.
? 문장 넣기|We also offer storage for items you do not need right away.|Moving can be very stressful for pets.|Our office will be moving next year.|The estimate was higher than expected.|서비스를 덧붙여 소개하는 문장이 맞다.
? 어휘|recommend|record|recruit|remind|친구에게 추천하다는 recommend A to B다.
@ 이메일|Conference speaker|학회 연사 초청
Dear Dr. Mensah,
The organizing committee would be honored if you would speak at this year's Urban Planning Conference. Your research on public transport has been widely {{1}}. {{2}} We would cover your travel and accommodation. {{3}} you are interested, please reply by April 15 so that we can {{4}} the program.
? 어휘|praised|pressed|priced|prevented|연구가 널리 호평받았다는 뜻이다.
? 문장 넣기|We would like you to give a forty-minute keynote address.|The conference was canceled last year.|Public transport is often crowded.|Please pay the registration fee at once.|초청 내용을 구체적으로 말하는 문장이다.
? 문법|If|Whether|Unless of|Despite|조건을 말하는 접속사 If다.
? 어휘|finalize|finance of|find out to|fill in for|프로그램을 확정하다는 finalize다.
@ 공지|Library renovation|도서관 공사 중 이용 안내
The Central Library will undergo renovation from July to September. During this period, the second floor will be closed to the {{1}}. Books normally kept there have been moved to the ground floor. {{2}} We have also {{3}} the loan period from two weeks to four. {{4}} the noise, we recommend bringing earplugs if you plan to study.
? 어휘|public|publicity|publication|publicly|closed to the public은 일반인 출입 금지다.
? 문장 넣기|Staff will gladly help you find what you need.|The library opened in 1975.|Renovation costs will be paid by the city.|Food is sold in the lobby.|옮긴 책을 찾는 안내가 이어진다.
? 문법|extended|extending|extension|extensive|have p.p.의 과거분사다.
? 연결어|Because of|Although|Because|In order to|뒤에 명사 the noise가 오고 이유를 말한다.
@ 편지|Insurance update|보험 약관 변경 안내
Dear Policyholder,
We are writing to inform you of changes to your home insurance policy, {{1}} will take effect on January 1. Water damage caused by burst pipes is now covered at no {{2}} cost. However, the deductible for theft claims will rise slightly. {{3}} Please read the enclosed document {{4}}.
? 문법|which|that|what|where|콤마 뒤의 계속적 용법은 which다.
? 어휘|additional|addition|additionally|add|명사 cost를 꾸미는 형용사다.
? 문장 넣기|A table comparing the old and new terms is attached.|Burst pipes are common in summer.|Thieves were arrested last week.|Your house is very attractive.|변경 내용을 비교할 자료를 안내한다.
? 문법|carefully|careful|carefulness|caring|동사 read를 꾸미는 부사다.
@ 이메일|Job offer|채용 합격 통보
Dear Mr. Rahman,
I am delighted to offer you the position of logistics coordinator. We were {{1}} by your experience and your calm manner during the interview. Your starting date would be May 2. {{2}} Enclosed you will find a contract {{3}} the salary and benefits. Please sign and return it {{4}} April 20.
? 문법|impressed|impressive|impressing|impression|사람이 감명을 받았으므로 p.p.다.
? 문장 넣기|If this is not convenient, we can discuss another date.|The interview lasted an hour.|We have filled the position with another person.|Logistics is a growing field.|시작일 뒤에는 조정 가능 여부가 이어진다.
? 문법|outlining|outlined|outlines|outline to|계약서가 급여를 "설명하는" 것이라 현재분사다.
? 문법|by|until|in|since|마감까지 한 번 끝내는 일은 by다.
@ 기사|Bakery expansion|지역 빵집의 2호점 개점
Sweet Crust Bakery, a family business {{1}} for its rye bread, will open a second location on Harbor Street next month. Owner Ana Silva said demand had grown so much that customers often found the shelves empty by noon. {{2}} The new shop will be {{3}} larger than the original and will include a café area. Ms. Silva expects to hire about ten {{4}}.
? 어휘|known|knowing|know|knowledge|be known for ~로 알려진.
? 문장 넣기|Opening a second shop seemed the natural solution.|Rye bread is difficult to make.|She plans to retire next month.|The original shop will be sold.|선반이 비는 문제의 해결책이 이어진다.
? 문법|considerably|considerable|consider|consideration|비교급 larger를 꾸미는 부사다.
? 어휘|employees|employment|employers of|employ|ten 뒤에는 사람 복수명사다.
@ 회람|Recycling program|분리수거 방식 변경
Starting Monday, the individual trash bins under our desks will be removed. {{1}}, you will find shared recycling stations near each elevator. Each station has {{2}} labeled containers for paper, plastic, and general waste. {{3}} The aim is to cut the amount of waste we send to landfills by half. Your {{4}} is essential to the success of this effort.
? 연결어|Instead|Likewise|For instance|Nevertheless|개인 휴지통 대신이라는 흐름이다.
? 문법|clearly|clear|clarity|clearing|분사 labeled를 꾸미는 부사다.
? 문장 넣기|Please rinse bottles and cans before putting them in.|The elevators will be replaced soon.|New desks have been ordered.|Landfills are located outside the city.|분류함 사용법을 알려 주는 문장이다.
? 문법|cooperation|cooperate|cooperative|cooperatively|소유격 뒤의 명사 주어다.
@ 이메일|Software trial|무료 체험 만료 안내
Hello,
Your free trial of TaskFlow ends in three days. We hope it has helped your team stay {{1}}. To keep your projects and files, choose a plan before the trial is over. {{2}} Teams that subscribe this week will {{3}} two months at half price. If you have any questions, our support staff are {{4}} around the clock.
? 문법|organized|organize|organizing|organization|stay 뒤의 보어로 정돈된 상태다.
? 문장 넣기|Otherwise, your data will be deleted after thirty days.|The trial was very expensive.|We no longer sell this product.|Your team has grown recently.|계획을 고르지 않으면 생기는 일을 경고한다.
? 어휘|receive|refuse|revise|retain of|할인을 받게 된다는 뜻이다.
? 어휘|available|possible|capable|likely|직원이 응대 가능하다는 available이다.
@ 공지|Parking changes|직원 주차 구역 변경
Construction of the new research wing will begin on September 4. As a result, parking lot B will be closed {{1}} further notice. Employees who normally park there should use lot D, which is a five-minute walk from the main entrance. {{2}} A shuttle will run {{3}} between 7:30 and 9:30 each morning. We thank you for your {{4}}.
? 문법|until|by|to|at|until further notice는 "추후 공지까지"다.
? 문장 넣기|We understand that this is farther than many of you would like.|The research wing will have three floors.|Lot B was painted last year.|Cars are becoming more expensive.|멀어진 불편을 인정하고 셔틀 안내로 이어진다.
? 문법|continuously|continuous|continuity|continue|run을 꾸미는 부사다.
? 어휘|understanding|understandable|understood|understandably|소유격 뒤의 명사다.
@ 편지|Charity thanks|기부 감사 편지
Dear Mrs. Novak,
Thank you for your {{1}} donation to the City Food Bank. Gifts like yours allow us to provide meals to more than 800 families each week. {{2}} This winter we face an especially {{3}} demand. If you know others who might like to help, please share our Web address with {{4}}.
? 문법|generous|generously|generosity|generosities|명사 donation을 꾸미는 형용사다.
? 문장 넣기|Without supporters, this work would simply not be possible.|The food bank is closed permanently.|Meals are often delicious.|Please do not send any more money.|후원의 중요성을 잇는 문장이다.
? 어휘|high|tall|expensive|long|demand는 high로 수식한다.
? 문법|them|they|their|themselves of|전치사 with의 목적어다.
@ 이메일|Catering change|행사 인원 변경
Dear Sandra,
I am writing about the catering for our awards dinner on the 20th. The number of guests has risen from sixty to eighty. Would it be possible to adjust our order {{1}}? {{2}} Also, two of the new guests are allergic to nuts, so please make sure their meals are prepared {{3}}. Kindly send me an updated invoice {{4}} you have confirmed the change.
? 문법|accordingly|according|accordance|accord|"그에 맞게" 조정해 달라는 부사다.
? 문장 넣기|I understand that the price per person will stay the same.|The dinner was a great success.|Nuts are rich in protein.|We have decided to cancel the event.|인원 변경에 따른 비용 확인이다.
? 문법|separately|separate|separation|separating|be prepared를 꾸미는 부사다.
? 연결어|once|during|despite|unless|"확정하는 대로"의 once다.
@ 기사|Bike sharing|시의 공공 자전거 확대
The city announced on Tuesday that it will double the number of public bicycles by spring. The program, which {{1}} two years ago, has proved far more popular than officials expected. {{2}} Forty new docking stations will be installed, {{3}} in residential areas. Riders will continue to pay a small fee, although the first thirty minutes will remain {{4}}.
? 문법|began|begins|will begin|has begun|two years ago는 과거 시제다.
? 문장 넣기|Last month alone, residents made over 90,000 trips.|Bicycles are not allowed downtown.|The program will be ended in spring.|Officials usually travel by car.|인기의 근거가 되는 수치를 든다.
? 어휘|mostly|almost of|most of|mostness|"주로 주거 지역에"의 mostly다.
? 어휘|free|freely of|freedom|freeing|remain 뒤의 형용사 보어다.
`);
