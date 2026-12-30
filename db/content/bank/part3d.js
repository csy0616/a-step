/** Part 3 대화 추가분 4. 직접 만든 대화이며 브라우저 음성으로 들려준다. */
module.exports = require('./parse')(`
@ 사무실 대화|의자 교체 신청|여자가 의자가 망가졌다고 하자 남자가 신청서 작성을 안내한다.
W: Excuse me, Paul. The back of my chair broke this morning.
M: Sorry to hear that. Fill out an equipment request on the company portal.
W: How long does it usually take?
M: About a week. In the meantime, you can borrow one from the empty desk by the window.
? 주제·목적|What is the woman's problem?|A piece of furniture is broken.|Her computer is slow.|A window will not close.|She lost a form.|의자 등받이가 부러졌습니다.
? 세부 사항|What does the man tell her to do?|Submit a request online|Call a repair shop|Buy a new chair|Move to another floor|사내 포털에서 신청하라고 했습니다.
? 세부 사항|What can the woman do while waiting?|Use a chair from an empty desk|Work from home|Stand at the counter|Use the meeting room|빈 책상의 의자를 빌립니다.
@ 매장 대화|교환 요청|남자가 선물받은 스웨터를 다른 치수로 바꾸려 한다.
M: Hi, I'd like to exchange this sweater. It was a gift, and it's too small.
W: Certainly. Do you have a receipt?
M: Only a gift receipt.
W: That's fine. We're out of large in blue, but we have it in gray. Or I can have the blue one sent from our other branch.
? 주제·목적|What does the man want to do?|Exchange an item|Buy a gift card|Return a payment|Order a suit|스웨터를 교환하려 합니다.
? 세부 사항|What does the man have?|A gift receipt|A credit card slip|A warranty|A coupon|선물용 영수증만 있습니다.
? 세부 사항|What does the woman offer?|To have an item sent from another store|To give a cash refund|To alter the sweater|To call the person who gave it|다른 지점에서 보내 줄 수 있다고 했습니다.
@ 전화 대화|인터넷 장애 신고|여자가 사무실 인터넷이 끊겼다고 신고한다.
W: Hello, the internet at our office has been down since nine.
M: I'm sorry. A cable in your area was damaged by construction. Our crew is already there.
W: We have an online meeting with a client at two.
M: It should be fixed by one. I'll send you a text message as soon as it's back.
? 주제·목적|Why is the woman calling?|A service is not working.|A bill is wrong.|She wants a faster plan.|She is moving offices.|인터넷이 끊겼습니다.
? 세부 사항|What caused the problem?|A damaged cable|An unpaid bill|A software update|A power failure|공사로 케이블이 손상됐습니다.
? 다음 행동|What will the man do?|Send a text message|Visit the office|Cancel a meeting|Mail a new router|복구되면 문자를 보냅니다.
@ 사무실 대화|송별회 준비|두 사람이 동료 송별회 장소와 선물을 정한다.
M: We need to plan Nora's farewell party. Any ideas?
W: How about the Italian place across the street? She loves their pasta.
M: Great. I'll book it for Thursday. What about a gift?
W: I'll collect money from the team, and we can get her a nice travel bag. She's always going somewhere.
? 주제·목적|What are the speakers planning?|A farewell gathering|A birthday trip|A client dinner|A store opening|송별회를 준비합니다.
? 세부 사항|Why does the woman suggest the restaurant?|Nora likes the food there.|It is inexpensive.|It has a private room.|It opens late.|Nora가 그곳 파스타를 좋아합니다.
? 다음 행동|What will the woman do?|Collect money for a gift|Reserve a table|Write a speech|Send invitations|팀에서 돈을 걷겠다고 했습니다.
@ 공장 대화|기계 소음|남자가 기계에서 이상한 소리가 난다고 알리자 여자가 점검을 부른다.
M: Ms. Vega, the packaging machine on line two is making a grinding noise.
W: Stop it right away. We don't want the motor to burn out.
M: But we have to ship eight hundred boxes today.
W: Move the work to line one. I'll have maintenance look at line two this morning.
? 주제·목적|What does the man report?|A machine is making a strange sound.|Boxes are damaged.|A worker is absent.|A truck is late.|2번 라인 기계에서 긁는 소리가 납니다.
? 의도|Why does the man say, "we have to ship eight hundred boxes today"?|To express concern about stopping work|To ask for more trucks|To report good sales|To request overtime pay|멈추면 물량을 못 맞출까 걱정합니다.
? 세부 사항|What does the woman tell the man to do?|Use another production line|Repair the motor himself|Delay the shipment|Count the boxes|1번 라인으로 옮기라고 했습니다.
@ 접수 대화|방문객 등록|남자가 면접을 보러 와서 방문증을 받는다.
M: Good morning. I'm here for an interview with Ms. Ferrer at ten.
W: Welcome. Please sign the visitor log and show me a photo ID.
M: Here you are. I'm a little early.
W: That's fine. Have a seat, and I'll let her know you've arrived. There's coffee on the side table.
? 주제·목적|Why is the man visiting?|To attend a job interview|To deliver a package|To repair equipment|To give a lecture|면접을 보러 왔습니다.
? 세부 사항|What is the man asked to show?|A photo identification|A résumé|An invitation letter|A business card|사진 신분증을 보여 달라고 했습니다.
? 다음 행동|What will the woman probably do next?|Notify Ms. Ferrer|Conduct the interview|Print a badge for herself|Order coffee|도착을 알리겠다고 했습니다.
@ 전화 대화|주문 수량 변경|여자가 안내 책자 인쇄 수량을 늘리려 한다.
W: Hi, this is Ana from Lakeview Hotel. Can we increase our brochure order from five hundred to eight hundred?
M: We haven't started printing yet, so that's no problem. The price per copy will actually go down.
W: Great. Will it still arrive on Friday?
M: It might be Monday. I'll check with our press operator and call you back.
? 주제·목적|Why is the woman calling?|To change an order quantity|To cancel a room|To complain about quality|To request a new design|책자 수량을 늘리려 합니다.
? 세부 사항|What does the man say about the price?|The unit price will be lower.|It will double.|It cannot be changed.|A fee will be added.|부당 가격이 내려갑니다.
? 다음 행동|What will the man do?|Check a delivery date|Start a refund|Visit the hotel|Redesign a brochure|확인하고 다시 전화합니다.
@ 사무실 대화|회계 마감 지원|여자가 마감 업무가 많다고 하자 남자가 돕겠다고 한다.
W: I don't think I'll finish the quarterly accounts by tomorrow.
M: I wrapped up my report early. Which part can I take?
W: Could you check the travel receipts? There's a whole stack of them.
M: Sure. Just show me where the spreadsheet is saved.
? 주제·목적|What is the woman worried about?|Meeting a deadline|Booking a trip|Losing a receipt|Training an intern|내일까지 못 끝낼까 걱정합니다.
? 의도|Why does the man say, "I wrapped up my report early"?|To indicate that he has time to help|To boast about a promotion|To ask to leave early|To suggest a new deadline|시간이 있어 돕겠다는 뜻입니다.
? 다음 행동|What will the man probably do?|Review some receipts|Write a report|Call the travel agency|Buy a new program|출장 영수증을 확인합니다.
@ 부동산 대화|아파트 방문|남자가 집을 보러 가며 조건을 묻는다.
M: The apartment looks nice. Is parking included?
W: One space comes with the unit. A second one costs fifty dollars a month.
M: One is enough. How about pets? I have a cat.
W: Cats are welcome, but there's a small deposit. I can send you the lease to look over tonight.
? 화자·장소|Who most likely is the woman?|A rental agent|A veterinarian|A parking attendant|A bank teller|임대 조건을 설명합니다.
? 세부 사항|What does the man ask about?|Parking and pets|Utilities and furniture|Schools and buses|Repairs and painting|주차와 반려동물을 물었습니다.
? 다음 행동|What will the woman send?|A lease agreement|A deposit refund|A floor plan of another unit|A parking ticket|계약서를 보내 주겠다고 했습니다.
@ 행사 대화|음향 장비 확인|발표 전에 마이크가 작동하지 않아 해결한다.
W: The conference starts in twenty minutes, and the microphone isn't working.
M: Did you check the batteries?
W: I just put in new ones.
M: Then the receiver may be unplugged. Let me look behind the stage. If that's not it, we have a spare set in the storage room.
? 주제·목적|What problem are the speakers discussing?|A microphone does not work.|A speaker is late.|The stage is too small.|Batteries are sold out.|마이크가 안 됩니다.
? 세부 사항|What has the woman already done?|Replaced the batteries|Called a technician|Moved the stage|Tested a spare set|새 건전지를 넣었습니다.
? 다음 행동|What will the man do first?|Check behind the stage|Buy a new receiver|Delay the conference|Print a program|무대 뒤를 보겠다고 했습니다.
@ 사무실 대화|교육 일정 겹침|남자가 교육과 고객 방문이 겹쳐 일정을 바꾸려 한다.
M: I'm signed up for the safety course on Wednesday, but a client just asked to visit that day.
W: The same course is offered again on the twentieth.
M: Is there still room?
W: There were three seats left this morning. I'd register now if I were you.
? 주제·목적|What is the man's problem?|He has two events on the same day.|He failed a course.|A client canceled.|He cannot find a room.|교육과 고객 방문이 겹칩니다.
? 세부 사항|What does the woman mention?|A later session|An online option|A different client|A new policy|20일에 같은 과정이 있습니다.
? 의도|What does the woman imply?|The seats may fill up soon.|The course is not useful.|The man should cancel the client.|Registration has closed.|지금 신청하라는 것은 곧 찰 수 있다는 뜻입니다.
@ 식당 대화|단체석 예약|여자가 금요일 저녁 단체석을 예약한다.
W: I'd like to reserve a table for twelve on Friday evening.
M: Our private room is free at seven thirty. There's a minimum spend of three hundred dollars.
W: That shouldn't be a problem. Can we bring our own cake?
M: Of course. We'll keep it in the kitchen refrigerator until you're ready.
? 화자·장소|Where does the man most likely work?|At a restaurant|At a bakery|At a hotel front desk|At an event rental shop|식당 예약 대화입니다.
? 세부 사항|What condition does the man mention?|A minimum amount must be spent.|A deposit is required in cash.|Cakes are not allowed.|The room closes at eight.|최소 300달러를 써야 합니다.
? 세부 사항|What does the woman ask about?|Bringing a cake|Changing the date|Ordering wine|Parking for guests|케이크를 가져와도 되는지 물었습니다.
@ 창고 대화|잘못 배송된 물품|남자가 다른 회사 물건이 왔다고 알린다.
M: These six crates were just delivered, but the label says they're for Orion Tools.
W: Their warehouse is next door. The driver must have mixed up the addresses.
M: Should I take them over?
W: No, call the delivery company. It's their responsibility, and we shouldn't move goods that aren't ours.
? 주제·목적|What is the problem?|A delivery went to the wrong place.|Some crates are damaged.|A driver is missing.|An order is too small.|다른 회사 물건이 배달됐습니다.
? 세부 사항|What does the woman say about Orion Tools?|It is located next door.|It has closed.|It is a supplier.|It owns the delivery firm.|옆 창고입니다.
? 다음 행동|What will the man probably do?|Contact the delivery company|Carry the crates next door|Open the crates|Sign for the delivery|배송업체에 전화하라고 했습니다.
@ 사무실 대화|홍보 영상 촬영|촬영 일정과 장소를 상의한다.
W: The video crew wants to film in our office next Tuesday.
M: That's the day the floors are being cleaned.
W: Right, I forgot. Would Thursday work?
M: It should. I'll ask everyone to tidy their desks the evening before.
? 주제·목적|What are the speakers discussing?|Scheduling a filming session|Hiring a cleaning firm|Buying a camera|Moving desks|촬영 일정을 정합니다.
? 세부 사항|Why is Tuesday a problem?|The floors will be cleaned.|The crew is busy.|The manager is away.|The power will be off.|바닥 청소일입니다.
? 다음 행동|What will the man ask employees to do?|Clean up their desks|Arrive early Thursday|Appear in the video|Work from home|책상을 정리해 달라고 합니다.
@ 은행 대화|카드 분실|남자가 카드를 잃어버렸다고 신고한다.
M: I think I left my bank card in a taxi last night.
W: Let's block it right away. Have you noticed any unfamiliar charges?
M: No, I checked this morning.
W: Good. A replacement will arrive in five business days. You can use our mobile app to pay until then.
? 주제·목적|What happened to the man?|He lost a card.|He forgot a password.|He was overcharged.|His phone was stolen.|택시에 카드를 두고 내렸습니다.
? 세부 사항|What did the man do this morning?|Checked for unusual charges|Called the taxi company|Opened a new account|Visited another branch|모르는 결제가 없는지 확인했습니다.
? 세부 사항|What can the man use in the meantime?|A mobile application|A paper check|A temporary card from the taxi firm|A coupon|모바일 앱으로 결제합니다.
@ 사무실 대화|신제품 이름 회의|이름 후보에 대한 의견을 나눈다.
W: Did you see the list of names for the new drink?
M: I like "Sunrise," but I heard another company already uses it.
W: That would be a legal problem. What about "Morning Spark"?
M: Much better. Let's have the legal department check it before we tell the designers.
? 주제·목적|What are the speakers discussing?|A product name|A drink recipe|A legal contract|An office design|신제품 이름입니다.
? 세부 사항|What concern does the man raise?|A name is already in use.|The drink is too sweet.|Designers are busy.|The list is incomplete.|다른 회사가 쓰고 있다고 들었습니다.
? 다음 행동|What do the speakers plan to do?|Have the legal team check a name|Ask designers to choose|Survey customers first|Change the drink|법무팀 확인을 받기로 했습니다.
@ 전화 대화|수업 환불|여자가 요리 수업을 취소하고 환불을 묻는다.
W: I signed up for the Saturday cooking class, but I have to work that day.
M: Since it's more than a week away, you can get a full refund.
W: Actually, is there a Sunday class?
M: There's one on the sixteenth about baking bread. I can move your payment to that instead.
? 주제·목적|Why is the woman calling?|She cannot attend a class.|She wants to teach.|She lost a recipe.|She was charged twice.|근무 때문에 못 갑니다.
? 세부 사항|What does the man say about a refund?|She can receive the full amount.|There is no refund.|Half will be returned.|It takes a month.|일주일 넘게 남아 전액 환불됩니다.
? 다음 행동|What does the man offer to do?|Apply the payment to another class|Send a recipe book|Call the instructor|Open a Saturday slot|일요일 수업으로 옮겨 주겠다고 했습니다.
@ 사무실 대화|컴퓨터 속도 저하|남자가 컴퓨터가 느리다고 하자 여자가 조치를 안내한다.
M: My computer has been extremely slow all week.
W: Your storage is almost full. Do you still need all these video files?
M: I might. They're from last year's campaign.
W: Then move them to the shared drive. That'll free up space without deleting anything.
? 주제·목적|What is the man's complaint?|His computer runs slowly.|His files were deleted.|He cannot log in.|His screen is broken.|컴퓨터가 느립니다.
? 세부 사항|What does the woman notice?|The storage is nearly full.|A program is outdated.|A cable is loose.|The battery is old.|저장 공간이 꽉 찼습니다.
? 다음 행동|What does the woman suggest?|Moving files elsewhere|Buying a new computer|Deleting the campaign files|Calling the vendor|공유 드라이브로 옮기라고 했습니다.
@ 거리 대화|길 안내|여자가 시청으로 가는 길을 묻는다.
W: Excuse me, is this the way to City Hall?
M: It is, but the main road is closed for a parade. Go through the park instead.
W: Is it far? My appointment is in fifteen minutes.
M: You'll be there in ten if you walk quickly. Look for the clock tower.
? 주제·목적|What does the woman want?|Directions to a building|A parade schedule|A bus ticket|The correct time|시청 가는 길을 묻습니다.
? 세부 사항|Why does the man suggest another route?|A road is closed.|The bus has stopped.|The park is shorter every day.|City Hall has moved.|퍼레이드로 도로가 막혔습니다.
? 세부 사항|What should the woman look for?|A clock tower|A fountain|A blue sign|A parade float|시계탑을 찾으라고 했습니다.
@ 회의 대화|출장 인원 조정|전시회에 보낼 인원을 정한다.
M: Should we send three people to the Berlin expo again?
W: The budget was cut, so we can only cover two.
M: Then it should be Lena and me. She speaks German.
W: Agreed. Please send me your flight options by Friday so I can get approval.
? 주제·목적|What are the speakers deciding?|Who will attend an event|Where to hold a meeting|How to learn German|When to cut a budget|박람회 참석자를 정합니다.
? 세부 사항|Why can fewer people go this year?|The budget was reduced.|The venue is smaller.|Lena is busy.|Flights are full.|예산이 깎였습니다.
? 다음 행동|What is the man asked to send?|Flight options|A German report|An expo map|A budget sheet|항공편 후보를 보내 달라고 했습니다.
`);
