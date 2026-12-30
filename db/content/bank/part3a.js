/** Part 3 대화. 직접 만든 대화이며 브라우저 음성으로 들려준다. */
module.exports = require('./parse')(`
@ 사무실 대화|고장 난 프린터|여자가 3층 프린터가 고장 났다고 말하고, 남자는 수리 기사가 2시에 온다며 2층 프린터를 쓰라고 안내한다.
W: Hi, Kevin. The printer on the third floor keeps jamming, and I need fifty copies of the sales report.
M: I heard. A technician is coming at two o'clock to fix it.
W: That's too late. My meeting starts at one.
M: Then use the one in the marketing office on the second floor. I'll send you the access code.
? 주제·목적|What is the problem?|A machine is not working properly.|A report contains errors.|A meeting room is occupied.|A technician is unavailable.|첫 말에서 프린터가 계속 걸린다고 했습니다.
? 의도|Why does the woman say, "That's too late"?|She needs the copies before the repair is done.|She will miss her train home.|The office closes before two.|She already called another technician.|1시 회의 전에 복사본이 필요하다는 뜻입니다.
? 다음 행동|What will the man probably do next?|Send an access code|Repair the printer|Cancel the meeting|Make fifty copies|마지막에 접속 번호를 보내 주겠다고 했습니다.
@ 전화 대화|호텔 예약 변경|남자가 호텔 예약 날짜를 바꾸려고 전화하고, 여자는 금요일에는 디럭스룸만 남았다며 할인해 주겠다고 한다.
M: Hello, I have a reservation under the name Brooks for Thursday, but my flight has been moved. Could I arrive on Friday instead?
W: Let me check. On Friday we only have deluxe rooms left, which are usually thirty dollars more per night.
M: Hmm, my company only covers the standard rate.
W: Since you're a returning guest, I can offer you the deluxe room at the standard price.
? 주제·목적|Why is the man calling?|To change an arrival date|To cancel a flight|To report a lost item|To request a receipt|목요일 예약을 금요일 도착으로 바꾸려 합니다.
? 세부 사항|What concern does the man mention?|His company will not pay a higher rate.|The hotel is far from the airport.|His room is too small.|He cannot check in late.|회사는 일반 요금만 지원한다고 했습니다.
? 세부 사항|What does the woman offer to do?|Provide an upgrade at no extra cost|Arrange an airport shuttle|Refund the first night|Recommend another hotel|디럭스룸을 일반 가격에 주겠다고 했습니다.
@ 회의 대화|신제품 출시 일정|두 사람이 포장 디자인이 늦어져 출시를 2주 미루는 문제를 이야기하고, 여자가 판매팀에 알리겠다고 한다.
M: Have you heard from the design firm about the packaging?
W: Yes, and it's not good news. The final version won't be ready until the twentieth.
M: That means we'll have to push the launch back by two weeks.
W: I'm afraid so. I'll let the sales team know this afternoon so they can update their clients.
? 주제·목적|What are the speakers discussing?|A delayed product launch|A new office location|A job applicant|A travel budget|포장이 늦어 출시를 미룬다는 내용입니다.
? 세부 사항|What is causing the problem?|A design is not finished.|A supplier raised prices.|A client canceled an order.|A machine broke down.|포장 최종안이 20일에야 나옵니다.
? 다음 행동|What does the woman say she will do?|Inform the sales team|Visit the design firm|Contact the clients herself|Revise the budget|오후에 판매팀에 알리겠다고 했습니다.
@ 매장 대화|노트북 환불|남자가 지난주에 산 노트북의 배터리가 빨리 닳는다고 하자, 여자는 교환을 제안한다.
M: I bought this laptop here last week, but the battery runs out after only an hour.
W: I'm sorry to hear that. Do you have the receipt with you?
M: Here it is. I'd rather not wait for a repair because I leave for a business trip tomorrow.
W: No problem. I can give you a brand-new one from our stock. It'll just take a few minutes to transfer your files.
? 세부 사항|What is the man's complaint?|A battery does not last long.|A screen is cracked.|A charger is missing.|A keyboard is stuck.|한 시간이면 배터리가 닳는다고 했습니다.
? 세부 사항|Why does the man not want a repair?|He is leaving on a trip soon.|He lost the warranty card.|He has had it repaired before.|He cannot pay the fee.|내일 출장을 간다고 했습니다.
? 다음 행동|What will the woman most likely do?|Exchange the product|Order a new battery|Issue a store credit|Send it to the factory|새 제품을 주겠다고 했습니다.
@ 사무실 대화|신입 사원 교육|여자가 신입 교육을 맡아 달라고 부탁하고, 남자는 수요일 오후라면 가능하다고 답한다.
W: Raj, would you be able to train the two new hires on our accounting software next week?
M: I'd be glad to, but I'm at the Daegu branch Monday and Tuesday.
W: How about Wednesday afternoon?
M: That works. I'll reserve the training room and prepare some practice files.
? 세부 사항|What does the woman ask the man to do?|Train new employees|Visit a branch office|Install some software|Interview applicants|새 직원 두 명의 교육을 부탁했습니다.
? 세부 사항|Why is the man unavailable early next week?|He will be at another branch.|He will be on vacation.|He has a medical appointment.|He is attending a trade show.|월화에 대구 지점에 있습니다.
? 다음 행동|What does the man say he will do?|Book a room|Send a schedule to the manager|Call the Daegu branch|Order new computers|교육실을 예약하겠다고 했습니다.
@ 식당 대화|단체 점심 주문|남자가 금요일 점심 30인분을 주문하면서 채식 메뉴를 묻고, 여자가 이메일로 메뉴를 보내겠다고 한다.
M: Hi, I'd like to order lunch for thirty people this Friday. It's for a client workshop.
W: Certainly. Would you like our sandwich boxes or the hot buffet?
M: Sandwich boxes, please. But a few guests don't eat meat. Do you have vegetarian options?
W: We have three. I'll e-mail you the menu right away so you can choose.
? 세부 사항|What is the lunch order for?|A client workshop|A retirement party|A staff picnic|A board election|고객 워크숍용이라고 했습니다.
? 세부 사항|What does the man ask about?|Meat-free dishes|Delivery charges|Group discounts|Parking spaces|고기를 안 먹는 손님이 있어 채식 메뉴를 묻습니다.
? 다음 행동|What will the woman send?|A menu|An invoice|A map|A contract|메뉴를 이메일로 보내겠다고 했습니다.
@ 창고 대화|재고 불일치|여자가 재고 수량이 시스템과 다르다고 말하자, 남자는 어제 도착한 물량이 아직 입력되지 않았다고 설명한다.
W: Omar, the system shows two hundred office chairs, but I counted two hundred and forty on the shelves.
M: That's probably the shipment that arrived yesterday. It hasn't been entered yet.
W: I see. A customer is asking for two hundred and twenty. Can I confirm the order?
M: Go ahead. I'll update the records before noon.
? 주제·목적|What has the woman noticed?|A difference in stock numbers|A damaged shipment|An incorrect price|A missing invoice|시스템 수량과 실제 수량이 다릅니다.
? 세부 사항|According to the man, what caused it?|A delivery has not been recorded.|Some chairs were returned.|The system was hacked.|A worker counted incorrectly.|어제 온 물량이 아직 입력되지 않았습니다.
? 세부 사항|What does the woman want to do?|Accept a customer's order|Move the shelves|Return the chairs|Hire more staff|220개 주문을 확정해도 되는지 묻습니다.
@ 병원 전화|예약 시간 변경|남자가 치과 예약 시간에 회의가 생겼다며 바꿔 달라고 하고, 여자는 같은 날 5시 30분을 제안한다.
M: Good morning. This is Peter Wade. I have a three o'clock cleaning today, but a meeting has just come up.
W: No problem. Dr. Oh has an opening at five thirty, or we could move you to next Tuesday.
M: Five thirty is perfect. Will I need to fill out any forms? It's been a while.
W: Yes, we have a new insurance form, so please come ten minutes early.
? 주제·목적|Where does the woman most likely work?|At a dental clinic|At an insurance company|At a cleaning service|At a bank|치과 스케일링 예약 전화입니다.
? 세부 사항|Why does the man need to change the time?|He has to attend a meeting.|He is feeling unwell.|His car broke down.|He will be out of town.|갑자기 회의가 생겼습니다.
? 세부 사항|Why should the man arrive early?|To complete a form|To pay in advance|To meet a new dentist|To find parking|새 보험 양식을 써야 합니다.
@ 사무실 대화|주차 허가증|여자가 새 주차 허가증을 어디서 받는지 묻고, 남자는 온라인으로 신청해야 하며 차량 번호가 필요하다고 알려 준다.
W: Do you know where I can get one of the new parking permits? Security stopped me this morning.
M: You have to apply online now. The link is on the company intranet.
W: Is it complicated?
M: Not at all. Just have your license plate number ready. The permit is usually ready the next day.
? 세부 사항|What happened to the woman this morning?|She was stopped by security.|She got a parking ticket in town.|She lost her ID badge.|Her car would not start.|아침에 경비가 세웠다고 했습니다.
? 세부 사항|How can a permit be obtained?|By applying on a Web page|By visiting the security desk|By calling the city|By mailing a form|사내망 링크에서 온라인 신청합니다.
? 세부 사항|What information will the woman need?|Her vehicle's number|Her employee salary|Her home address|Her driver's age|license plate number는 차량 번호입니다.
@ 방송국 대화|인터뷰 섭외|남자가 지역 기업가 인터뷰를 방송에 넣자고 제안하고, 여자는 다음 주 목요일 녹화가 가능한지 묻는다.
M: I spoke with Lena Park, the woman who started that recycling business. She's willing to be on our program.
W: Excellent. Her story would fit our series on local entrepreneurs.
M: She's only free on Thursdays, though.
W: Then let's record her next Thursday. Can you book Studio B and send her some sample questions?
? 주제·목적|What are the speakers preparing?|A broadcast program|A recycling campaign|A job fair|A store opening|방송 출연과 녹화를 이야기합니다.
? 세부 사항|Who is Lena Park?|A business founder|A studio manager|A news reporter|A city official|재활용 사업을 시작한 사람입니다.
? 다음 행동|What is the man asked to do?|Reserve a studio|Edit a video|Write a news article|Visit a recycling center|B 스튜디오 예약과 질문 전달을 부탁했습니다.
@ 사무실 대화|출장 경비 처리|여자가 택시 영수증을 잃어버렸다고 하자, 남자는 20달러 이하면 사유서를 쓰면 된다고 알려 준다.
W: I'm filling out my expense report, but I can't find the receipt for the taxi from the airport.
M: How much was it?
W: About eighteen dollars.
M: Then you're fine. Anything under twenty just needs a short written explanation. Attach it to the report and submit it by Friday.
? 세부 사항|What is the woman unable to find?|A receipt|A boarding pass|A report form|A wallet|택시 영수증을 못 찾습니다.
? 의도|Why does the man ask, "How much was it?"|To determine which rule applies|To lend her some money|To compare taxi companies|To check her budget for lunch|금액에 따라 처리 방법이 달라서 묻습니다.
? 세부 사항|What must the woman do by Friday?|Hand in a report|Call the taxi company|Book a flight|Pay back twenty dollars|금요일까지 보고서를 제출하라고 했습니다.
@ 부동산 대화|사무실 임대|남자가 사무실을 둘러보며 주차를 묻고, 여자는 지하에 열 대까지 가능하다고 하며 계약서를 보내겠다고 한다.
M: The space looks great, and there's plenty of natural light. How many parking spaces come with it?
W: Ten spaces in the underground garage are included in the rent.
M: That's more than enough. We have only seven people who drive.
W: Wonderful. If you're interested, I can send a draft lease today. Another company is viewing it on Monday.
? 주제·목적|What are the speakers discussing?|Renting an office|Buying a car|Designing a garage|Hiring drivers|사무실을 둘러보며 임대를 이야기합니다.
? 세부 사항|What does the woman say is included?|Parking spaces|Office furniture|Cleaning service|Internet access|지하 주차 10대가 임대료에 포함됩니다.
? 추론|Why does the woman mention another company?|To encourage a quick decision|To recommend a neighbor|To explain a price increase|To cancel the visit|다른 회사도 본다며 결정을 재촉합니다.
@ 사무실 대화|컴퓨터 업데이트|여자가 아침부터 컴퓨터가 느리다고 하자, 남자는 밤새 업데이트가 끝나지 않았을 수 있다며 재시작을 권한다.
W: IT help desk? My computer has been extremely slow since this morning.
M: We installed an update overnight. Sometimes it doesn't finish until you restart.
W: I haven't turned it off since yesterday. Let me try that.
M: If it's still slow afterwards, call me back at extension 4-1-0 and I'll come up.
? 세부 사항|Who is the man?|A computer support worker|A sales clerk|A building guard|A delivery driver|IT 지원 창구입니다.
? 추론|What does the man suggest is the cause?|An update is incomplete.|The computer is very old.|The network is down.|A virus was found.|밤에 설치한 업데이트가 재시작해야 끝날 수 있습니다.
? 다음 행동|What will the woman probably do next?|Restart her computer|Buy a new device|Go to the IT office|Delete some files|Let me try that은 재시작을 해 보겠다는 말입니다.
@ 행사 대화|박람회 부스|두 사람이 박람회 부스 위치를 이야기하고, 남자는 입구 근처 자리는 추가 요금이 있다고 말한다.
W: Have you registered us for the Busan trade show yet?
M: Almost. I'm choosing a booth. The ones near the entrance cost an extra four hundred dollars.
W: I think it's worth it. Last year we were in the back and hardly anyone stopped by.
M: All right. I'll need your approval in writing, so I'll send you the form now.
? 세부 사항|What is the man choosing?|A booth location|A hotel room|A speaker|A flight|부스를 고르는 중입니다.
? 의도|Why does the woman mention last year?|To justify paying more|To cancel the registration|To praise a colleague|To suggest another city|뒤쪽 자리는 손님이 없었으니 돈을 더 낼 가치가 있다는 말입니다.
? 다음 행동|What will the man send?|A form for approval|A product sample|A floor plan of the office|A plane ticket|승인용 양식을 보내겠다고 했습니다.
@ 매장 대화|케이크 주문|남자가 주문한 케이크를 찾으러 왔지만 이름 철자가 틀려 있고, 여자는 20분 안에 고쳐 주겠다고 한다.
M: I'm here to pick up a cake for Ms. Joanne Lim. It's for her farewell party.
W: Here it is. Please check that everything is correct.
M: Oh, the name is missing an "n." It should be Joanne with two.
W: I'm so sorry. Our decorator can fix it in twenty minutes. Would you like a free coffee while you wait?
? 세부 사항|What is the cake for?|A farewell party|A wedding|A grand opening|A birthday|송별회용입니다.
? 세부 사항|What problem does the man point out?|A name is spelled incorrectly.|The flavor is wrong.|The cake is too small.|The price has changed.|이름에 n이 하나 빠졌습니다.
? 세부 사항|What does the woman offer?|A complimentary drink|A full refund|Free delivery|A second cake|기다리는 동안 커피를 무료로 주겠다고 했습니다.
@ 사무실 대화|재택근무 신청|여자가 금요일 재택근무를 문의하자, 남자는 팀장의 승인이 필요하며 양식은 인사팀 페이지에 있다고 안내한다.
W: I'd like to start working from home on Fridays. Do you know the procedure?
M: You need your team leader's approval first. Then submit the request form to personnel.
W: Where can I find the form?
M: On the personnel department's page. Just so you know, they review requests at the end of each month.
? 주제·목적|What does the woman want to do?|Work remotely one day a week|Change departments|Take a long vacation|Lead a new team|금요일 재택근무를 원합니다.
? 세부 사항|What must she do first?|Get a supervisor's permission|Buy a laptop|Attend a seminar|Write a monthly report|팀장 승인이 먼저입니다.
? 세부 사항|What does the man say about requests?|They are reviewed monthly.|They are rarely approved.|They must be on paper.|They go to the director.|매달 말에 검토합니다.
@ 공장 대화|안전 점검|남자가 다음 주 안전 점검 전에 비상구를 막은 상자를 치워야 한다고 말하고, 여자는 오후에 직원 두 명을 보내겠다고 한다.
M: The safety inspector is coming next Wednesday, and there are still boxes blocking the back exit.
W: Those are from the last delivery. We've run out of shelf space.
M: Could you move them to the storage unit across the road for now?
W: Sure. I'll send two people over this afternoon.
? 주제·목적|What is the man concerned about?|A blocked exit before an inspection|A late delivery|A broken shelf|A shortage of workers|점검 전에 뒷문이 상자로 막혀 있습니다.
? 세부 사항|Why are the boxes there?|There is no room on the shelves.|They are waiting to be shipped today.|The floor is being painted.|The inspector requested them.|선반 공간이 부족합니다.
? 다음 행동|What will the woman do this afternoon?|Have staff move some boxes|Meet the inspector|Order new shelves|Lock the back door|직원 두 명을 보내겠다고 했습니다.
@ 여행사 대화|단체 항공권|여자가 12명 단체 항공권을 문의하고, 남자는 수요일 출발이 더 저렴하다고 알려 준다.
W: I need flights to Bangkok for twelve people attending a conference on the sixth of June.
M: If you leave on Wednesday the fourth instead of Thursday, you'll save about ninety dollars per person.
W: That's quite a lot. But we'd have to pay for an extra night at the hotel.
M: True, but the conference hotel is offering the first night at half price. Shall I send you both options?
? 세부 사항|How many people are traveling?|Twelve|Six|Four|Ninety|12명이라고 했습니다.
? 세부 사항|What is an advantage of leaving on Wednesday?|Lower airfare|A shorter flight|Better seats|A free meal|1인당 90달러를 아낍니다.
? 다음 행동|What does the man offer to do?|Send two travel plans|Cancel the conference|Call the airline manager|Book a tour|두 가지 안을 모두 보내 주겠다고 했습니다.
@ 사무실 대화|발표 자료 수정|남자가 발표 자료의 매출 그래프가 작년 것이라고 지적하고, 여자는 최신 수치를 재무팀에 요청하겠다고 한다.
M: I looked over your slides. They're very clear, but I think the sales graph on page five is from last year.
W: Oh, you're right. I copied it from the old file.
M: The board will notice that right away.
W: I'll ask finance for the latest numbers and replace it before lunch.
? 세부 사항|What is wrong with the slides?|One graph shows old data.|The text is too small.|A page is missing.|The title is misspelled.|5쪽 그래프가 작년 것입니다.
? 의도|What does the man imply when he says, "The board will notice that right away"?|The mistake should be corrected.|The board will be late.|The presentation is too long.|The graph is very attractive.|이사회가 바로 알아챌 테니 고쳐야 한다는 뜻입니다.
? 다음 행동|Who will the woman contact?|The finance department|The board chairman|A graphic designer|The IT team|재무팀에 최신 수치를 요청합니다.
@ 도서관 대화|회의실 대여|남자가 도서관 회의실을 빌리려 하는데, 여자는 회원증이 필요하며 그 자리에서 만들 수 있다고 한다.
M: I'd like to reserve a meeting room for my study group on Saturday.
W: The large room is free from two to five. Do you have a library card?
M: No, I just moved to the area last month.
W: I can make one for you now. All I need is a photo ID and something showing your address.
? 세부 사항|What does the man want to use?|A meeting room|A computer lab|A parking lot|A printer|스터디 모임용 회의실입니다.
? 추론|What can be inferred about the man?|He is a new resident.|He works at the library.|He is a teacher.|He has used the room before.|지난달에 이사 왔습니다.
? 세부 사항|What does the woman need to see?|Identification and proof of address|A student record|A payment receipt|A letter from an employer|사진 신분증과 주소 증빙입니다.
`);
