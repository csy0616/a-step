/** Part 4 담화 추가분 3. 직접 만든 담화이며 브라우저 음성으로 들려준다. 제목 앞 F, M은 말하는 사람 목소리다. */
module.exports = require('./parse')(`
@ 사내 방송|M 급수 중단 안내|점심 이후 수도 공사로 물이 끊긴다는 안내
Attention, everyone. The city will be working on the water pipes outside our building this afternoon. From one until three o'clock, there will be no running water on any floor. Bottled water has been placed in each break room. If you need a restroom during those hours, please use the ones in the annex across the courtyard.
? 주제·목적|What is the announcement mainly about?|A temporary water shutoff|A new break room|A building inspection|A parking change|오후에 수도가 끊긴다는 안내입니다.
? 세부 사항|What has been provided?|Bottled water|Free lunch|Portable heaters|Spare keys|휴게실마다 생수를 두었다고 했습니다.
? 세부 사항|Where should listeners go to use a restroom?|To a neighboring building|To the second floor|To a nearby cafe|To the lobby|뜰 건너 별관을 이용하라고 했습니다.
@ 전화 메시지|F 안경 수령 안내|주문한 안경이 도착해 조정하러 오라는 안내
Hello, Mr. Santos. This is Julia from Clearview Optical. Your new glasses arrived this morning, two days earlier than we expected. When you come in, please allow about fifteen minutes so that we can adjust the frames. We're open until seven tonight, but the optician leaves at five, so I'd recommend coming before then.
? 주제·목적|Why is the speaker calling?|To say an order is ready|To cancel an appointment|To request a payment|To promote a sale|안경이 도착했다는 연락입니다.
? 세부 사항|Why should the listener allow extra time?|So the frames can be adjusted|So forms can be completed|So an eye test can be done|So a lens can be ordered|테를 조정할 시간이 필요합니다.
? 의도|What does the speaker recommend?|Visiting before five|Bringing an old pair|Calling the optician|Waiting two days|안경사가 5시에 퇴근합니다.
@ 매장 방송|M 가전 시연 안내|믹서기 시연과 당일 구매 사은품
Good afternoon, shoppers. In just ten minutes, our kitchen specialist will demonstrate the new Vortex blender in aisle seven. You'll see how it makes hot soup, smoothies, and nut butter in under five minutes. Anyone who buys the blender today will also receive a recipe book and a set of glass bottles at no charge.
? 주제·목적|What is being announced?|A product demonstration|A store closing|A cooking contest|A recall|믹서기 시연 안내입니다.
? 세부 사항|Where should listeners go?|To aisle seven|To the front entrance|To the food court|To the service desk|7번 통로에서 한다고 했습니다.
? 세부 사항|What will today's buyers receive?|A recipe book and bottles|A discount card|An extended warranty|A cooking class|요리책과 유리병을 줍니다.
@ 회의 발언|F 재택근무 시범 결과|석 달간의 재택근무 시범 결과 보고
Before we end, I'd like to share the results of our three-month remote work trial. Productivity stayed about the same, but sick days dropped by nearly a third. The main complaint was that new employees found it hard to ask questions. So, starting in May, everyone will come in on Tuesdays and Thursdays. I'll send the full report this evening.
? 주제·목적|What is the speaker reporting on?|A work arrangement trial|A hiring campaign|A software upgrade|A sales contest|재택근무 시범 결과입니다.
? 세부 사항|What problem is mentioned?|New staff had trouble asking questions.|Output fell sharply.|Sick days increased.|The network was slow.|신입이 질문하기 어려워했습니다.
? 다음 행동|What will happen this evening?|A report will be sent.|A meeting will be held.|The office will close.|New staff will start.|전체 보고서를 보낸다고 했습니다.
@ 라디오 광고|M 이삿짐 업체|평일 예약 할인과 무료 상자 대여 광고
Moving soon? Let Swift Haul do the heavy lifting. Our trained crews pack, load, and deliver with care, and every job includes insurance at no extra cost. Book a weekday move this month and we'll lend you thirty plastic crates free of charge. Visit our website to get an estimate in under two minutes.
? 주제·목적|What is being advertised?|A moving company|A storage building|A car rental service|A furniture store|이사 업체 광고입니다.
? 세부 사항|What is included with every job?|Insurance|Free packing boxes forever|A cleaning service|A second truck|모든 작업에 보험이 포함됩니다.
? 다음 행동|How can listeners get an estimate?|By visiting a website|By calling an office|By visiting a branch|By sending a letter|웹사이트에서 견적을 받습니다.
@ 투어 안내|F 양조장 견학 주의|견학 전 안전 수칙과 사진 촬영 안내
Welcome to the Hillside Juice Factory. Before we begin, please put on the hair nets and safety glasses in the basket by the door. You may take pictures in the tasting room, but not on the production floor, because our bottling process is patented. The tour lasts forty minutes and ends at the gift shop, where today's visitors get fifteen percent off.
? 화자·장소|Where is the talk taking place?|At a juice factory|At a museum|At a farm market|At a restaurant|주스 공장 견학입니다.
? 세부 사항|Why are photos not allowed on the production floor?|The process is patented.|The lights are sensitive.|Workers have complained.|The floor is wet.|병 담는 공정이 특허라서입니다.
? 세부 사항|What can visitors get at the end?|A discount at the shop|A free tasting set|A signed certificate|A factory map|기념품 가게에서 15퍼센트 할인입니다.
@ 전화 메시지|M 견적 수정 안내|지붕 공사 견적이 자재값 때문에 올랐다는 연락
Hi, Ms. Dunn. It's Carlos from Peak Roofing. I'm calling about the estimate I gave you last month. The supplier has raised the price of roof tiles, so the total has gone up by about four hundred dollars. If you can confirm by Friday, I can still order at the old price. Just give me a ring or reply to my e-mail.
? 주제·목적|What is the call about?|A change in a price estimate|A delay in a delivery|A leaking roof|A missed appointment|견적 금액이 달라졌다는 연락입니다.
? 세부 사항|What caused the change?|Tiles became more expensive.|A worker was unavailable.|The design was changed.|The weather was bad.|공급업체가 기와 값을 올렸습니다.
? 의도|What can the listener do to avoid paying more?|Confirm by Friday|Choose a new supplier|Reduce the roof size|Pay in cash|금요일까지 확정하면 예전 가격입니다.
@ 사내 방송|F 구내식당 새 결제|현금 대신 사원증 결제로 바뀐다는 안내
Good morning. Beginning next Monday, the cafeteria will no longer accept cash. Instead, you can pay by tapping your employee badge, and the amount will be taken from your next paycheck. If you would rather not use this method, credit cards are still welcome. Staff from the finance team will be at a table by the entrance all week to answer questions.
? 주제·목적|What is changing?|The way meals are paid for|The cafeteria hours|The lunch menu|The badge design|구내식당 결제 방식이 바뀝니다.
? 세부 사항|What alternative is offered?|Paying by credit card|Paying by check|Bringing coupons|Paying monthly in cash|카드도 됩니다.
? 세부 사항|Who will answer questions?|Finance team members|Cafeteria cooks|Security staff|An outside vendor|재무팀 직원이 입구에 있습니다.
@ 행사 안내|M 마라톤 도로 통제|마라톤으로 인한 도로 통제와 우회 안내
This is a reminder that the Lakeside Marathon takes place this Sunday. King Street and Harbor Road will be closed to cars from six A.M. until one P.M. Drivers heading downtown should use the bridge on Fifth Avenue instead. Buses will run on changed routes, so check the transit app before you leave home.
? 주제·목적|What is the message mainly about?|Road closures for a race|A new bus line|Bridge repairs|A downtown festival|마라톤에 따른 도로 통제입니다.
? 세부 사항|What are drivers advised to do?|Use a different bridge|Park near the lake|Leave after six|Take King Street|5번가 다리를 이용하라고 했습니다.
? 다음 행동|Why should listeners check an app?|Bus routes will change.|Tickets are sold there.|The race time may move.|Parking must be reserved.|버스 노선이 바뀝니다.
@ 수상 소감|F 고객 서비스상|팀 덕분이라며 감사를 전하는 소감
Thank you so much for this award. When I joined the support desk four years ago, we were answering calls with three people and a very old system. Today we are a team of twelve, and our customers rate us higher than ever. This really belongs to all of you. I especially want to thank Omar, who wrote the training guide we still use.
? 화자·장소|What department does the speaker work in?|Customer support|Accounting|Product design|Shipping|고객 지원 부서입니다.
? 세부 사항|What has happened over four years?|The team has grown.|The office has moved.|Calls have stopped.|The guide was replaced.|3명에서 12명이 됐습니다.
? 세부 사항|What did Omar do?|Wrote a training guide|Designed a system|Nominated the speaker|Hired the team|지금도 쓰는 교육 안내서를 썼습니다.
@ 라디오 방송|M 지역 일자리 박람회|주말 박람회와 이력서 상담 안내
In local news, the Westfield Job Fair returns to the convention center this Saturday. More than sixty employers will be hiring for both full-time and seasonal positions. New this year is a free résumé clinic, where volunteers will review your documents on the spot. Admission is free, but you are asked to register online to avoid long lines.
? 주제·목적|What is the report about?|An employment event|A new convention center|A volunteer program|A school opening|일자리 박람회 소식입니다.
? 세부 사항|What is new this year?|A résumé review service|A paid parking area|Online interviews|An evening session|무료 이력서 상담이 새로 생겼습니다.
? 세부 사항|Why are visitors asked to register?|To avoid waiting in line|To receive a gift|To pay the entry fee|To reserve a booth|줄 서는 것을 피하기 위해서입니다.
@ 전화 메시지|F 항공 마일리지 상담|요청한 마일리지 적립이 처리됐다는 회신
Hello, this is Naomi from Skyline Airlines, returning your call. I've checked your account, and the miles from your Singapore flight have now been added. They didn't appear at first because your middle name was missing from the booking. To prevent this, please update your profile so that it matches your passport exactly.
? 주제·목적|Why is the speaker calling?|To respond to an inquiry|To sell a ticket|To report a canceled flight|To offer a new card|문의에 답하는 전화입니다.
? 세부 사항|What caused the problem?|A name did not match.|A flight was missed.|A payment failed.|A password expired.|예약에 가운데 이름이 빠졌습니다.
? 다음 행동|What is the listener asked to do?|Update a profile|Send a passport by mail|Call back tomorrow|Book another flight|여권과 똑같이 프로필을 고쳐 달라고 했습니다.
@ 회의 발언|M 신제품 가격 결정|가격을 낮추지 말고 묶음 구성을 하자는 제안
I know some of you want to lower the price of the new headphones. But our survey shows that customers think cheaper models sound worse. Rather than cutting the price, I suggest we include a carrying case and a two-year warranty. That adds value without hurting our image. Please think it over, and we'll vote at Friday's meeting.
? 주제·목적|What is being discussed?|How to price a product|Where to sell headphones|How to run a survey|Which supplier to use|신제품 가격을 어떻게 할지 논의합니다.
? 의도|Why does the speaker mention a survey?|To argue against lowering the price|To praise a sales team|To request more research|To show demand is falling|싼 모델은 음질이 나쁘다고 여긴다는 근거입니다.
? 다음 행동|What will happen on Friday?|A vote will be taken.|A product will launch.|Prices will be published.|A survey will begin.|금요일 회의에서 투표합니다.
@ 안내 방송|F 영화관 상영 지연|영사기 문제로 상영이 늦어지고 음료 쿠폰 지급
Ladies and gentlemen, we apologize for the delay. A problem with the projector in theater three means that the seven o'clock showing will start about twenty minutes late. As a thank-you for your patience, please show your ticket at the snack counter to receive a free soft drink. If you cannot stay, our box office will refund your money.
? 주제·목적|What caused the delay?|Equipment trouble|A late actor|A power failure|A full theater|영사기 문제입니다.
? 세부 사항|What are listeners offered?|A free drink|A free ticket|Popcorn at half price|A better seat|표를 보여 주면 음료를 줍니다.
? 세부 사항|What can those who leave do?|Get a refund|Exchange seats|Watch online|Rent the film|매표소에서 환불합니다.
@ 사내 교육|M 피싱 메일 주의|의심 메일을 열지 말고 신고하라는 교육
Last week, several of us received an e-mail that looked like it came from our payroll company. It asked employees to enter their bank details. It was not genuine. If a message asks for personal information or pushes you to act right away, don't click anything. Forward it to the security team, and then delete it. Two minutes of caution can save us a great deal of trouble.
? 주제·목적|What is the talk about?|Recognizing fraudulent e-mails|Changing banks|Using a payroll program|Writing clear messages|가짜 메일 주의 교육입니다.
? 세부 사항|What did the e-mail request?|Bank information|A password reset fee|A meeting reply|A home address change|계좌 정보를 넣으라고 했습니다.
? 다음 행동|What should listeners do with a suspicious message?|Forward it to security and delete it|Reply to the sender|Print it out|Share it with coworkers|보안팀에 전달한 뒤 삭제합니다.
@ 전화 메시지|M 케이터링 인원 확인|행사 음식 인원과 알레르기 확인 요청
Hi, Ms. Ito. This is Ben from Garden Table Catering. We're all set for your company picnic on the twelfth. I just need two things by Wednesday: the final number of guests and a list of any food allergies. Also, since rain is possible, you may want to rent a tent. We work with a rental company that offers our clients a discount.
? 화자·장소|Who is the speaker?|A catering employee|A tent manufacturer|A park manager|An event guest|출장 음식 업체 직원입니다.
? 세부 사항|What information is needed?|Guest count and allergies|Payment and address|Menu and budget|Parking and timing|인원과 알레르기 목록입니다.
? 의도|Why does the speaker mention a rental company?|To suggest a way to prepare for rain|To complain about a partner|To explain a delay|To raise the price|비에 대비해 천막을 빌리라는 제안입니다.
@ 방송 안내|F 공항 수하물 안내|수하물 벨트 변경 안내
Attention, passengers arriving on Flight 482 from Manila. Your luggage will now be delivered to carousel six instead of carousel two. We're sorry for any confusion. Bags may take up to fifteen more minutes to appear. If your suitcase does not arrive, please report it at the baggage service counter before leaving the airport.
? 화자·장소|Who is the announcement for?|Arriving passengers|Departing crew|Airport cleaners|Taxi drivers|마닐라에서 도착한 승객입니다.
? 세부 사항|What has changed?|The baggage carousel|The arrival gate|The flight number|The departure time|수하물 벨트가 6번으로 바뀌었습니다.
? 세부 사항|What should those with missing bags do?|Report it at a counter|Wait at carousel two|Call from home|Fill in a form online|공항을 나가기 전에 신고합니다.
@ 강연 소개|M 창업 강연자 소개|빵집 창업자를 소개
It's my pleasure to introduce tonight's speaker, Ms. Farah Aziz. Ten years ago, she was selling bread from a small cart near the train station. Now her bakery has nine locations and employs over a hundred people. Tonight she'll talk about how to grow without losing quality. There will be time for questions afterward, followed by refreshments in the lobby.
? 주제·목적|What is the purpose of the talk?|To introduce a speaker|To sell bread|To announce a job opening|To close a conference|강연자를 소개합니다.
? 세부 사항|What did Ms. Aziz do ten years ago?|Sold bread from a cart|Managed a train station|Wrote a book|Taught a class|역 근처 수레에서 빵을 팔았습니다.
? 다음 행동|What will follow the questions?|Refreshments|A second talk|A bakery tour|A book signing|로비에서 다과가 있습니다.
@ 업무 지시|F 재고 조사 분담|월말 재고 조사 구역과 방법 안내
OK, team, tonight is our monthly stock count. Jin and Paulo, you'll take the refrigerated section. Everyone else, start with the back shelves and work toward the front. Use the handheld scanners, not paper, so the numbers go straight into the system. If an item has no label, set it aside on the gray cart, and I'll check it myself at the end.
? 주제·목적|What are the listeners about to do?|Count inventory|Clean the store|Unload a truck|Set up a display|월말 재고 조사입니다.
? 세부 사항|Why should scanners be used?|Data goes directly into the system.|Paper has run out.|They are faster to carry.|The manager is testing them.|숫자가 바로 시스템에 들어갑니다.
? 세부 사항|What should be done with unlabeled items?|Put them on a cart|Throw them away|Label them by hand|Return them to shelves|회색 수레에 따로 둡니다.
@ 라디오 광고|M 온라인 외국어 수업|첫 수업 무료와 저녁반 광고
Do you want to speak with confidence at your next business meeting? At Talkwell, live teachers lead small online classes of no more than five students. Lessons run from early morning until midnight, so you can study whenever it suits you. Sign up before the end of the month, and your first two lessons are completely free.
? 주제·목적|What is being advertised?|An online language course|A meeting room service|A translation company|A radio program|온라인 어학 수업입니다.
? 세부 사항|What is said about class size?|There are five students at most.|Classes are one on one only.|Groups have twenty people.|Size is not limited.|다섯 명 이하입니다.
? 세부 사항|What is offered for early sign-up?|Two free lessons|A free textbook|A lower monthly fee|A certificate|첫 두 수업이 무료입니다.
@ 전화 메시지|F 치과 일정 변경|의사 사정으로 예약을 옮기자는 연락
Good morning, Mr. Weber. This is Lucy from Bright Smile Dental. Dr. Moon has to attend a conference on Thursday, so we need to move your appointment. We have openings on Friday at nine or next Monday at four. Please let us know which works better. And if you're in any pain, tell us, and we'll have another dentist see you today.
? 주제·목적|Why is the speaker calling?|To reschedule an appointment|To remind about a bill|To offer a new treatment|To announce a move|예약을 옮겨야 합니다.
? 세부 사항|Why is Dr. Moon unavailable?|She will be at a conference.|She is on vacation.|She is ill.|She has left the clinic.|목요일에 학회에 갑니다.
? 의도|What does the speaker offer if the listener has pain?|To see another dentist today|To send medicine|To waive the fee|To visit at home|다른 의사가 오늘 봐 줍니다.
`);
