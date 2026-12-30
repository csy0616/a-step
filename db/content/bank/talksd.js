/** Part 4 담화 추가분 4. 직접 만든 담화이며 브라우저 음성으로 들려준다. 제목 앞 F, M은 말하는 사람 목소리다. */
module.exports = require('./parse')(`
@ 사내 방송|M 소방 점검 안내|경보 시험 예정 시간 안내
Good morning. Just a reminder that we will be testing the fire alarm at eleven o'clock today. The alarm will sound for about two minutes. You do not need to leave the building. However, if you hear it at any other time, treat it as a real emergency and leave by the nearest exit.
? 주제·목적|What is the announcement about?|An alarm test|A fire drill outdoors|A new exit|An equipment sale|경보 시험 안내입니다.
? 세부 사항|What are listeners told about the test?|They can stay inside.|They must gather outside.|It will last an hour.|It was canceled.|건물을 나갈 필요가 없습니다.
? 세부 사항|What should listeners do if the alarm sounds at another time?|Leave the building|Call the front desk|Wait for two minutes|Turn it off|실제 상황으로 보고 대피합니다.
@ 전화 메시지|F 서점 주문 도착|주문한 책 도착과 보관 기간
Hi, this is Amy at Page Turner Books. The book you ordered on gardening has arrived. We'll hold it at the counter for seven days. If you can't make it this week, just call and we can keep it a little longer. By the way, the author will be signing copies here on the twenty-second, if you're interested.
? 주제·목적|Why is the speaker calling?|A book has arrived.|A payment is overdue.|A store is closing.|A class was canceled.|주문한 책이 도착했습니다.
? 세부 사항|How long will the item be held?|For seven days|For two weeks|Until the twenty-second|For one day|7일 보관합니다.
? 세부 사항|What will happen on the twenty-second?|An author will sign books.|A sale will begin.|A garden tour will start.|New hours will apply.|저자 사인회가 있습니다.
@ 회의 발언|M 고객 설문 개선|설문을 짧게 줄이자는 제안
Let's talk about the customer survey. Only eight percent of people finish it, and I think the reason is obvious: it has thirty-two questions. I've drafted a version with just five. We'll send both versions to different customers this month and compare the response rates. Carla, could you set that up with the e-mail system?
? 주제·목적|What problem is discussed?|Few people complete a survey.|Customers are complaining about e-mail.|Sales have fallen.|A system has crashed.|설문 완료율이 낮습니다.
? 세부 사항|What has the speaker prepared?|A shorter version|A new e-mail program|A list of customers|A sales report|문항 다섯 개짜리 안을 만들었습니다.
? 다음 행동|What is Carla asked to do?|Set up a comparison test|Write more questions|Call customers|Cancel the survey|두 버전을 보내 비교하도록 설정합니다.
@ 투어 안내|F 국립공원 산책|산책 전 주의 사항
Welcome to Pine Ridge Park. Our walk today is about three kilometers and takes ninety minutes. Please stay on the marked path, since some rare plants grow right beside it. If you haven't brought water, fill your bottle at the fountain now, because there isn't another one along the way. We'll stop for photos at the waterfall.
? 화자·장소|Who most likely is the speaker?|A park guide|A plant seller|A photographer|A water supplier|공원 산책 안내자입니다.
? 세부 사항|Why should listeners stay on the path?|Rare plants grow nearby.|The ground is flooded.|Animals are dangerous.|Construction is underway.|길 옆에 희귀 식물이 있습니다.
? 의도|Why does the speaker mention a fountain?|To urge listeners to get water now|To show the park is old|To suggest a photo spot|To warn of a leak|가는 길에 더는 없으니 지금 채우라는 뜻입니다.
@ 라디오 광고|M 정원 용품점|봄맞이 할인과 무료 배달 광고
Spring is here at Green Thumb Garden Center. All fruit trees are twenty percent off through Sunday, and our experts will help you choose the right one for your soil. Just bring a small sample in a bag. Spend over one hundred dollars and we'll deliver to your door for free. Come see us on Route Nine.
? 주제·목적|What is being advertised?|A garden center|A fruit market|A soil laboratory|A delivery firm|정원 용품점 광고입니다.
? 세부 사항|What should customers bring for advice?|A soil sample|A tree photo|A receipt|A garden plan|흙 표본을 가져오라고 했습니다.
? 세부 사항|How can customers get free delivery?|By spending over a set amount|By buying two trees|By coming on Sunday|By joining a club|100달러 넘게 사면 무료 배달입니다.
@ 안내 방송|F 열차 지연 안내|신호 문제로 지연, 버스 대체
Attention, passengers. Trains on the Blue Line are delayed because of a signal problem between Oak and Elm stations. Repairs may take an hour. If you are traveling to the airport, we advise you to take the free shuttle bus from the east exit. Your train ticket is all you need to board.
? 주제·목적|What caused the delay?|A signal fault|Bad weather|A staff shortage|A broken train door|신호 문제입니다.
? 세부 사항|What are airport travelers advised to do?|Take a shuttle bus|Wait an hour|Buy a new ticket|Use the west exit|동쪽 출구의 무료 셔틀을 타라고 합니다.
? 세부 사항|What is needed to board?|A train ticket|A passport|A separate coupon|Cash|기차표만 있으면 됩니다.
@ 사내 교육|M 새 결재 시스템|지출 결재 방식 변경 교육
Starting next month, all expense claims must be filed through the new system. No more paper forms. Take a photo of each receipt with your phone and upload it within thirty days of the purchase. Your manager will get a notice to approve it. I'll show you a sample claim now, so please open your laptops.
? 주제·목적|What is the talk about?|A new way to claim expenses|A phone upgrade|A change in managers|A printing policy|지출 청구 방식이 바뀝니다.
? 세부 사항|What must be done within thirty days?|Uploading receipts|Approving claims|Returning laptops|Printing forms|구매 후 30일 안에 올려야 합니다.
? 다음 행동|What will listeners do next?|Look at a sample on their computers|Fill in paper forms|Visit the finance office|Take a test|노트북을 열어 예시를 봅니다.
@ 전화 메시지|F 인테리어 일정|페인트 작업 시작일 변경
Hello, Mr. Lang, it's Rosa from Colorworks. We were going to start painting your office on Monday, but the paint you chose won't arrive until Wednesday. We could begin Thursday, or we could start Monday with a similar shade that's in stock. I've e-mailed you a picture of both colors so you can compare them.
? 주제·목적|Why is the speaker calling?|A material is delayed.|A bill is unpaid.|A worker is sick.|An office is locked.|고른 페인트가 늦어집니다.
? 세부 사항|What alternative is offered?|Using a similar color|Working at night|Giving a discount|Painting half the office|재고가 있는 비슷한 색을 쓰는 방법입니다.
? 세부 사항|What has the speaker sent?|Pictures of two colors|A new contract|A paint sample by post|A work schedule|두 색 사진을 보냈습니다.
@ 행사 안내|M 기업 연수 일정|워크숍 오후 일정 변경
May I have your attention? Because our afternoon speaker's flight was delayed, we're changing the schedule. The team-building activity will now take place right after lunch in the garden, and the talk on leadership will move to four o'clock in the main hall. Please pick up a new program at the registration desk.
? 주제·목적|What is being announced?|A schedule change|A new speaker|A lunch menu|A flight booking|일정이 바뀝니다.
? 세부 사항|Why is the change being made?|A speaker is arriving late.|It is raining.|The hall is being cleaned.|Lunch is delayed.|강연자의 비행기가 늦습니다.
? 다음 행동|What should listeners collect?|A new program|A name badge|A lunch voucher|A garden map|접수대에서 새 일정표를 받습니다.
@ 라디오 방송|F 새 자전거 대여|시내 공유 자전거 시작 소식
Good news for commuters. Starting this weekend, the city will offer shared bicycles at thirty stations downtown. The first half hour of each ride is free for the first month. To use one, simply download the app and scan the code on the handlebar. Officials hope the program will reduce traffic around the business district.
? 주제·목적|What is the report about?|A bike-sharing program|A new bus route|A road repair|A parking fee|공유 자전거 시작 소식입니다.
? 세부 사항|What is free during the first month?|The first thirty minutes of a ride|A helmet|A monthly pass|Parking downtown|처음 30분이 무료입니다.
? 세부 사항|What do officials hope to do?|Reduce traffic|Raise money|Attract tourists|Build more roads|업무 지구 교통량을 줄이려 합니다.
`);
