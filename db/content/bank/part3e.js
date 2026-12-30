/** Part 3 대화 추가분 5. 직접 만든 대화이며 브라우저 음성으로 들려준다. */
module.exports = require('./parse')(`
@ 사무실 대화|택배 분실 확인|남자가 도착하지 않은 택배를 찾는다.
M: Has a package from Harlow Supplies arrived? Tracking says it was delivered this morning.
W: I haven't seen it at the front desk. Did you check the mailroom?
M: I did. It wasn't there either.
W: I'll call the courier and ask who signed for it.
? 주제·목적|What is the man looking for?|A delivery|A lost key|A visitor|A signed contract|도착했다는 택배를 찾는다.
? 세부 사항|Where has the man already looked?|In the mailroom|In the parking lot|In the meeting room|In his car|우편실은 이미 확인했다.
? 다음 행동|What will the woman do?|Contact the delivery company|Reorder the supplies|Search the storage room|Sign a form|택배사에 전화한다.
@ 매장 대화|할인 쿠폰 문의|여자가 만료된 쿠폰을 쓸 수 있는지 묻는다.
W: I have this coupon for fifteen percent off, but I think it ended yesterday.
M: It did, but we're honoring them through the weekend because our Web site was down.
W: Oh, great. Does it apply to shoes?
M: Everything except gift cards.
? 주제·목적|What is the woman asking about?|Using a coupon|Returning shoes|Buying a gift card|Joining a club|지난 쿠폰 사용 문의다.
? 세부 사항|Why can the coupon still be used?|The Web site had a problem.|The woman is a member.|A new sale began.|The date was printed wrong.|웹사이트 장애 때문이다.
? 세부 사항|What does the coupon NOT cover?|Gift cards|Shoes|Clothing|Bags|상품권은 제외다.
@ 전화 대화|병원 예약 확인|남자가 검진 전 금식 여부를 확인한다.
M: I have a checkup on Monday. Do I need to skip breakfast?
W: Yes, please don't eat for eight hours before. Water is fine.
M: My appointment is at three in the afternoon, though.
W: In that case, let me move you to nine in the morning so it's easier.
? 주제·목적|Why is the man calling?|To ask about preparing for an exam|To cancel a visit|To pay a bill|To request records|검진 준비를 묻는다.
? 세부 사항|What is the man allowed to have?|Water|A light breakfast|Coffee with milk|Fruit|물은 괜찮다.
? 다음 행동|What does the woman offer to do?|Change the appointment time|Send a meal plan|Call a doctor|Waive a fee|오전 9시로 옮긴다.
@ 사무실 대화|신입 노트북 준비|두 사람이 신입 사원 장비를 준비한다.
W: The new designer starts Monday. Is her laptop ready?
M: It arrived, but I still need to install the design software.
W: We only have nine licenses, and all of them are in use.
M: Kevin left last week, so his license is free now.
? 주제·목적|What are the speakers preparing for?|A new employee's arrival|A software sale|An office move|A design contest|신입 장비 준비다.
? 세부 사항|What problem does the woman mention?|All licenses seem to be taken.|The laptop is broken.|The software is outdated.|The budget is spent.|라이선스가 모두 사용 중이라고 한다.
? 의도|Why does the man mention Kevin?|To show a license is available|To suggest he train the designer|To report a lost laptop|To ask for his number|그의 라이선스를 쓸 수 있다.
@ 사무실 대화|점심 회의 변경|회의 시간을 점심 이후로 옮긴다.
M: The vendor just asked to push our noon meeting to two.
W: I have interviews from two until four.
M: Could Jisoo sit in for you?
W: Sure. I'll send her the price list now so she can prepare.
? 주제·목적|What are the speakers discussing?|A change in a meeting time|A new vendor contract|A job offer|A lunch menu|회의 시간 변경이다.
? 세부 사항|Why can't the woman attend at two?|She will be interviewing.|She is on leave.|She has a flight.|She is at lunch.|면접 일정이 있다.
? 다음 행동|What will the woman send?|A list of prices|An interview schedule|A meeting room number|A résumé|가격표를 보낸다.
@ 매장 대화|가구 조립 서비스|남자가 책장을 사며 조립을 묻는다.
M: Does this bookcase come assembled?
W: No, but we can assemble it for twenty dollars if you buy it today.
M: I'd like that. Can you also deliver it this week?
W: The earliest is Friday afternoon.
? 주제·목적|What is the man buying?|A bookcase|A desk chair|A sofa|A bed|책장을 산다.
? 세부 사항|What does the woman say about assembly?|It costs extra.|It is free for all.|It is not offered.|It takes a week.|20달러를 받는다.
? 세부 사항|When can the item be delivered?|On Friday|Today|Next Monday|Tomorrow morning|금요일 오후가 가장 빠르다.
@ 전화 대화|식당 단체 예약|여자가 회식 자리를 예약한다.
W: I'd like to book a table for eighteen on the sixteenth.
M: Our private room seats twenty. There's a minimum spend of three hundred dollars.
W: That shouldn't be a problem. Can you accommodate two vegetarians?
M: Certainly. I'll e-mail you our set menus to choose from.
? 주제·목적|Why is the woman calling?|To reserve space for a group|To order delivery|To apply for a job|To complain about a meal|단체 예약이다.
? 세부 사항|What condition does the man mention?|A minimum amount must be spent.|A deposit is due today.|The room closes early.|Only set meals are served.|최소 주문 금액이 있다.
? 다음 행동|What will the man send?|Menu options|A receipt|A map|A contract|세트 메뉴를 보낸다.
@ 사무실 대화|보고서 인쇄 오류|인쇄물의 쪽 번호가 잘못됐다.
M: The annual reports came back from the printer, but pages twelve and thirteen are swapped.
W: How many copies?
M: All two hundred. The shareholders' meeting is Thursday.
W: Send them a photo. If it was their error, they should redo it at no charge.
? 주제·목적|What is the problem?|Pages are in the wrong order.|Copies are missing.|The meeting was canceled.|The color is wrong.|쪽이 뒤바뀌었다.
? 세부 사항|When is the reports' deadline?|Before Thursday's meeting|Next month|Today at noon|After the holiday|목요일 주주총회다.
? 의도|What does the woman suggest?|The printer may reprint for free.|The man should fix each copy by hand.|The meeting should be delayed.|A different firm should be hired.|업체 실수면 무상 재인쇄다.
@ 사무실 대화|출장 비자|남자의 출장 서류를 확인한다.
W: Have you applied for your visa for the trade show?
M: Not yet. I thought we didn't need one for short visits.
W: The rules changed this year. Processing takes three weeks.
M: The show is in a month. I'll submit the form today.
? 주제·목적|What does the woman ask about?|A travel document|A booth design|A flight price|A hotel booking|비자 신청을 묻는다.
? 세부 사항|What did the man believe?|No visa was needed for brief trips.|The show was canceled.|Someone else would apply.|He had already applied.|단기 방문은 필요 없다고 생각했다.
? 다음 행동|What will the man do today?|Send in an application|Book a flight|Call the organizer|Renew a passport|신청서를 낸다.
@ 매장 대화|렌터카 차종 변경|여자가 더 큰 차를 요청한다.
W: I reserved a compact car, but we're four people with luggage.
M: I can upgrade you to a minivan for fifteen dollars more a day.
W: We're keeping it for five days.
M: Then I'll waive the first day's fee, since you booked online.
? 주제·목적|What does the woman want?|A larger vehicle|A refund|A driver|Extra insurance|더 큰 차가 필요하다.
? 세부 사항|How long will the car be rented?|Five days|Four days|One day|Fifteen days|5일 빌린다.
? 세부 사항|What does the man offer?|One day without the extra fee|A free child seat|A full tank of fuel|A later return time|첫날 추가 요금 면제다.
@ 사무실 대화|화상 회의 소리|회의 시작 전 음향 문제.
M: The client can't hear us. Is the microphone muted?
W: No, the light is green. Maybe the wrong device is selected.
M: You're right. It's set to the laptop, not the conference speaker.
W: Switch it over while I tell them we'll be ready in a minute.
? 주제·목적|What is the problem?|A client cannot hear the speakers.|A screen is blank.|The room is double-booked.|The laptop is missing.|상대가 듣지 못한다.
? 세부 사항|What caused the problem?|An incorrect device was chosen.|The microphone was muted.|The network was down.|A cable was cut.|장치 선택 오류다.
? 다음 행동|What will the woman do?|Let the client know about a short wait|Restart the computer|Call technical support|Move to another room|곧 준비된다고 알린다.
@ 전화 대화|배관 방문 일정|남자가 누수 수리를 요청한다.
M: There's water dripping under our kitchen sink at the office.
W: I can send someone tomorrow between eight and ten.
M: Nobody arrives until nine.
W: Then I'll ask the technician to come at nine thirty.
? 주제·목적|What is the man reporting?|A leak|A power cut|A broken lock|A heating fault|싱크대 누수다.
? 세부 사항|What concern does the man have?|The office is empty early in the morning.|The cost is too high.|The sink is new.|He will be traveling.|9시 전에는 아무도 없다.
? 세부 사항|When will the technician arrive?|At 9:30|At 8:00|At 10:30|In the afternoon|9시 30분이다.
@ 사무실 대화|수상 축하|동료의 수상을 축하하고 행사를 준비한다.
W: Did you hear? Our team won the city's green business award.
M: That's great. When is the ceremony?
W: On the twelfth. We can bring up to four people.
M: Let's ask who worked most on the recycling program.
? 주제·목적|What news does the woman share?|The team received an award.|A new office opened.|A manager is leaving.|A program was cut.|친환경 기업상이다.
? 세부 사항|How many people may attend?|Up to four|Twelve|Only the manager|The whole staff|최대 네 명이다.
? 의도|What does the man suggest?|Choosing those who contributed most|Skipping the ceremony|Buying gifts for all|Renaming the program|기여한 사람을 보내자는 뜻이다.
@ 매장 대화|영수증 재발급|경비 처리를 위해 영수증이 필요하다.
M: I bought some office supplies here yesterday, but I lost my receipt.
W: Do you remember which card you used?
M: The company credit card, around four in the afternoon.
W: I can find the sale and print you a copy.
? 주제·목적|What does the man need?|A copy of a receipt|A refund|A new card|More supplies|영수증 재발급이다.
? 세부 사항|What information does the man give?|The card used and the time|His employee number|The product code|His home address|카드와 시간이다.
? 다음 행동|What will the woman do?|Print a duplicate|Call the bank|Exchange the goods|Ask a manager|사본을 뽑아 준다.
@ 사무실 대화|창고 정리 일정|재고 조사 전 창고 정리를 계획한다.
W: The inventory count is next Friday, and the storeroom is a mess.
M: We could stay late on Wednesday to organize it.
W: I have class on Wednesdays.
M: Then Thursday morning, before the store opens.
? 주제·목적|What do the speakers need to do?|Tidy a storage area|Count the sales money|Train new staff|Order shelves|창고 정리다.
? 세부 사항|Why can't the woman work on Wednesday evening?|She attends a class.|She is on vacation.|The store is closed.|She has a doctor's visit.|수업이 있다.
? 다음 행동|When will they probably do the work?|Thursday morning|Wednesday night|Friday afternoon|Saturday|개점 전 목요일이다.
@ 전화 대화|호텔 늦은 도착|남자가 늦게 도착한다고 알린다.
M: I have a reservation tonight, but my flight's delayed. I won't arrive until after midnight.
W: No problem. The front desk is open all night.
M: Is there food available then?
W: The restaurant will be closed, but there's a vending area on the second floor.
? 주제·목적|Why is the man calling?|To report a late arrival|To cancel a stay|To change a flight|To book a tour|늦은 도착을 알린다.
? 세부 사항|What does the woman say about the front desk?|It operates all night.|It closes at midnight.|It is on the second floor.|It takes no calls.|24시간 운영이다.
? 추론|Where can the man get a snack?|From machines upstairs|In the restaurant|At the airport only|From the front desk staff|2층 자판기다.
@ 사무실 대화|설문 결과 공유|직원 만족도 결과를 논의한다.
W: The staff survey is in. Most people are happy, except about the break room.
M: What's wrong with it?
W: There's only one microwave, so there's always a line at noon.
M: That's easy to fix. I'll order two more this afternoon.
? 주제·목적|What are the speakers discussing?|Results of an employee survey|A new menu|A hiring plan|A move|설문 결과다.
? 세부 사항|What complaint did staff make?|Waiting for a microwave|Cold coffee|A dirty floor|No chairs|전자레인지가 하나뿐이다.
? 다음 행동|What will the man do?|Purchase more appliances|Change lunch hours|Run another survey|Clean the room|두 대를 더 주문한다.
@ 매장 대화|화분 선물|여자가 개업 선물로 식물을 고른다.
W: I need a gift for a friend who's opening a shop. Maybe a plant?
M: This rubber tree is popular. It doesn't need much light.
W: Her shop has a big front window.
M: Then this lemon tree would do well, and it looks cheerful.
? 주제·목적|What is the woman shopping for?|An opening present|Office furniture|Seeds for a garden|A window display|개업 선물이다.
? 세부 사항|What does the man say about the rubber tree?|It needs little light.|It produces fruit.|It is on sale.|It grows fast.|빛이 적어도 된다.
? 의도|Why does the woman mention the front window?|To show the shop is bright|To ask for a smaller plant|To complain about heat|To give the address|햇빛이 잘 든다는 뜻이다.
@ 사무실 대화|회사 차량 예약|차량 예약이 겹쳤다.
M: I booked the company van for Tuesday, but so did marketing.
W: They need it for the trade fair all day.
M: I only have to pick up chairs, about an hour.
W: Ask if they can lend it to you early in the morning.
? 주제·목적|What is the problem?|Two groups reserved the same vehicle.|The van is broken.|The chairs are lost.|The fair was moved.|예약이 겹쳤다.
? 세부 사항|How long does the man need the van?|About an hour|The whole day|Two days|Half a week|한 시간이면 된다.
? 의도|What does the woman recommend?|Requesting it for an early slot|Renting a truck|Canceling the pickup|Changing the fair date|이른 아침에 빌려 보라는 것이다.
@ 전화 대화|온라인 강의 접속|수강생이 접속 문제를 겪는다.
W: I can't get into the online accounting course. It says my password is wrong.
M: Did you sign up with your work e-mail?
W: No, my personal one.
M: Then use that address, and I'll send a reset link there.
? 주제·목적|What is the woman's problem?|She cannot log in to a course.|She missed a payment.|Her video has no sound.|She lost a textbook.|접속이 안 된다.
? 세부 사항|What does the man ask about?|The e-mail used to register|The woman's job title|Her computer type|Her payment method|가입한 이메일을 묻는다.
? 다음 행동|What will the man do?|Send a reset link|Refund the fee|Call her tomorrow|Mail a book|재설정 링크를 보낸다.
@ 사무실 대화|전시 배너 주문|박람회 배너 크기를 확인한다.
M: The banner company needs our measurements by noon.
W: The booth is three meters wide.
M: So a two-and-a-half meter banner would leave some space.
W: Yes, and make sure the logo is large enough to read from the aisle.
? 주제·목적|What are the speakers ordering?|A display banner|Business cards|A table|Uniforms|배너 주문이다.
? 세부 사항|By when are measurements needed?|Noon|Tomorrow|Next week|Three o'clock|정오까지다.
? 의도|What does the woman stress?|The logo should be easy to see.|The booth should be larger.|The banner must be cheap.|Delivery must be free.|통로에서도 읽혀야 한다.
@ 매장 대화|식재료 배달 변경|식당 주인이 납품량을 줄인다.
W: Can we reduce this week's lettuce order? We're closing on Wednesday for repairs.
M: Sure. How many crates?
W: Four instead of six.
M: Done. I'll adjust your invoice and send it tonight.
? 주제·목적|Why does the woman call for less lettuce?|The business will close for a day.|The quality was poor.|The price went up.|The menu changed.|수리로 하루 쉰다.
? 세부 사항|How many crates does she want?|Four|Six|Two|Ten|네 상자다.
? 다음 행동|What will the man do tonight?|Send a revised bill|Deliver the goods|Call a repairer|Visit the restaurant|송장을 고쳐 보낸다.
@ 사무실 대화|멘토링 요청|신입이 선배에게 조언을 구한다.
M: I have my first client presentation next week, and I'm nervous.
W: Practice with me on Friday. I can give you feedback.
M: That would help a lot. Should I prepare handouts?
W: One page is plenty. Clients rarely read more.
? 주제·목적|Why is the man worried?|He has to present to a client.|He lost a client.|His report is late.|He is changing jobs.|첫 발표다.
? 세부 사항|What does the woman offer?|To watch him rehearse|To give the talk herself|To write the handouts|To cancel the meeting|연습을 봐주겠다고 한다.
? 의도|What does the woman mean about handouts?|A short one is enough.|They are not allowed.|Clients always read them.|They should be colorful.|한 장이면 충분하다.
`);
