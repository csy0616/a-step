/** Part 2 추가 문제 3. 직접 만든 문장이다. 한 줄: 질문|정답|오답|오답|질문 뜻|정답 뜻|해설 */
const toRows = require('./rows2');

module.exports = toRows(`
Who's going to order the catering?|Jisoo said she would.|Chicken or fish.|In the cafeteria.|출장 음식 주문은 누가 하나요?|지수 씨가 하겠다고 했어요.|Who에 사람으로 답합니다.
Who has the key to the storage room?|The security guard does.|Yes, it's in storage.|It's a large room.|창고 열쇠는 누가 가지고 있나요?|경비원이 가지고 있어요.|storage, room 반복 함정이 있습니다.
Who designed the new brochure?|An outside agency did.|About our new products.|I'll take two copies.|새 안내 책자는 누가 디자인했나요?|외부 업체가 했어요.|내용을 말하는 보기는 What에 대한 답입니다.
Who's the new head of marketing?|Haven't you met Mr. Bell?|At the market on Fifth.|Next to the head office.|새 마케팅 책임자는 누구인가요?|Bell 씨를 아직 안 만나 봤어요?|되물으며 답하는 유형입니다.
Who can fix the air conditioner?|I'll call maintenance.|It's very cold today.|Yes, it's fixed price.|에어컨은 누가 고칠 수 있나요?|제가 관리팀에 전화할게요.|할 일을 제안하는 간접 답입니다.
Who took the minutes at the meeting?|I believe it was Sam.|About twenty minutes.|At two o'clock.|회의록은 누가 작성했나요?|Sam이었던 것 같아요.|minutes를 시간으로 착각하게 하는 함정입니다.
Who's reviewing the applications?|A panel of three managers.|I applied online.|The view is great.|지원서는 누가 검토하나요?|관리자 세 명으로 된 위원회요.|applications와 applied 함정이 있습니다.
Who should I contact about my paycheck?|Someone in payroll.|Every other Friday.|I'll pay by card.|급여 문의는 누구에게 하나요?|급여 담당 부서요.|Friday는 When에 대한 답입니다.
Who's giving the keynote speech?|It hasn't been announced yet.|In the main hall.|About an hour long.|기조연설은 누가 하나요?|아직 발표되지 않았어요.|모른다는 답도 정답이 됩니다.
Who left this umbrella here?|It might be Karen's.|It's going to rain.|Turn left at the corner.|이 우산은 누가 두고 갔나요?|Karen 것일 수도 있어요.|left의 다른 뜻과 rain 연상 함정입니다.
Who's responsible for updating the website?|The IT team handles that.|It was last updated in May.|Yes, I saw the site.|홈페이지 갱신은 누가 담당하나요?|IT팀이 맡고 있어요.|update 반복 함정이 있습니다.
Who did you invite to the reception?|All of our major clients.|At the front desk.|It starts at six.|환영회에 누구를 초대했나요?|주요 고객 모두요.|reception의 다른 뜻인 접수처 함정입니다.
When does the next train leave?|In about ten minutes.|From platform four.|I left it at home.|다음 기차는 언제 떠나나요?|10분쯤 뒤에요.|From은 Where에 대한 답입니다.
When did you join the company?|Almost three years ago.|The marketing department.|Because of the salary.|회사에 언제 들어왔나요?|거의 3년 전에요.|did에는 과거 시점으로 답합니다.
When is the deadline for the proposal?|It was moved to next Monday.|About fifty pages.|To the city council.|제안서 마감은 언제인가요?|다음 월요일로 옮겨졌어요.|기한 변경을 알려 주는 답입니다.
When can I pick up my order?|Anytime after three.|A large coffee, please.|At the counter by the door.|주문한 것은 언제 찾을 수 있나요?|3시 이후 아무 때나요.|장소 답은 Where에 맞습니다.
When is the store's grand opening?|We're still waiting for a permit.|It's on Maple Street.|The doors open inward.|매장 개업식은 언제인가요?|아직 허가를 기다리고 있어요.|아직 정해지지 않았다는 간접 답입니다.
When should we send the invitations?|No later than this Friday.|To about eighty people.|By express mail.|초대장은 언제 보내야 하나요?|늦어도 이번 금요일까지요.|수량, 방법 답은 함정입니다.
When are you flying to Tokyo?|The day after the conference.|For two nights.|I'd like a window seat.|도쿄에는 언제 가나요?|학회 다음 날이요.|기간을 말하는 답은 How long에 맞습니다.
When was this invoice sent?|Let me check the records.|To the accounting office.|It's four hundred dollars.|이 청구서는 언제 보냈나요?|기록을 확인해 볼게요.|확인하겠다는 답은 자주 정답입니다.
When does the pharmacy close?|At nine on weekdays.|Just across the street.|The clothes are nearby.|약국은 언제 문을 닫나요?|평일에는 9시에요.|close와 clothes 발음 함정입니다.
When will Mr. Ford be back?|He didn't say.|He's in the back office.|At the front door.|Ford 씨는 언제 돌아오나요?|말하지 않았어요.|back 반복 함정이 있습니다.
Where's the nearest ATM?|There's one in the lobby.|About ten dollars.|Before lunch.|가장 가까운 현금 인출기는 어디인가요?|로비에 하나 있어요.|장소로 답합니다.
Where should I put these boxes?|Stack them by the wall.|They're quite heavy.|Yes, you should.|이 상자들은 어디에 둘까요?|벽 옆에 쌓아 주세요.|의문사 의문문에는 Yes로 답하지 않습니다.
Where did you buy that jacket?|It was a gift.|Last weekend.|It's a size small.|그 재킷은 어디서 샀나요?|선물받은 거예요.|산 것이 아니라는 간접 답입니다.
Where is the workshop being held?|Check the e-mail from Tina.|From nine to noon.|About customer service.|워크숍은 어디서 열리나요?|Tina가 보낸 이메일을 확인하세요.|정보를 찾는 방법을 알려 주는 답입니다.
Where can I find the sales figures?|They're in the shared folder.|They went up slightly.|At the end of the month.|매출 자료는 어디에 있나요?|공유 폴더에 있어요.|figures에 대한 내용 답은 함정입니다.
Where are you going for vacation?|I haven't decided yet.|For about a week.|Yes, it was relaxing.|휴가는 어디로 가나요?|아직 정하지 않았어요.|미정 답이 정답입니다.
Where does this bus go?|All the way to the harbor.|Every fifteen minutes.|The fare is two dollars.|이 버스는 어디로 가나요?|항구까지 갑니다.|배차 간격 답은 How often에 맞습니다.
Where's the manual for the projector?|I left it on the shelf.|It's a ten-page guide.|The project is on time.|프로젝터 설명서는 어디 있나요?|선반 위에 두었어요.|projector와 project 함정입니다.
Where will the new plant be built?|Just outside Daejeon.|Sometime next spring.|To increase production.|새 공장은 어디에 지어지나요?|대전 바로 외곽이요.|때와 이유 답은 함정입니다.
Why was the flight delayed?|Because of heavy fog.|At gate twelve.|For three hours.|비행기는 왜 지연됐나요?|짙은 안개 때문에요.|Why에 이유로 답합니다.
Why did you change your order?|The first one was out of stock.|I'll change my clothes.|Three boxes of paper.|주문을 왜 바꿨나요?|처음 것이 품절이었어요.|change의 다른 뜻 함정입니다.
Why hasn't the report been printed?|The copier is out of toner.|By the finance team.|About the annual budget.|보고서는 왜 아직 인쇄 안 됐나요?|복사기 토너가 떨어졌어요.|이유를 설명합니다.
Why are so many people in the lobby?|There's a tour this morning.|On the first floor.|About forty of them.|로비에 왜 이렇게 사람이 많나요?|오늘 아침에 견학이 있어요.|수와 장소 답은 함정입니다.
Why don't you ask Mr. Cho for help?|He's out of the office today.|Yes, he asked me.|Because of the help desk.|조 씨에게 도움을 청하지 그래요?|오늘 사무실에 없어요.|제안에 대한 거절 사유입니다.
How do I reset my password?|Click the link on the login page.|It's eight characters long.|Since last Tuesday.|비밀번호는 어떻게 재설정하나요?|로그인 화면의 링크를 누르세요.|방법으로 답합니다.
How was the training session?|I found it very useful.|By train, I think.|In room 204.|교육은 어땠나요?|아주 유익했어요.|How was는 감상을 묻습니다.
How much does the membership cost?|Forty dollars a month.|For one full year.|I'm already a member.|회원비는 얼마인가요?|한 달에 40달러요.|기간 답은 How long에 맞습니다.
How long will the meeting last?|No more than an hour.|About two meters.|In the conference room.|회의는 얼마나 걸리나요?|길어도 한 시간이요.|long을 길이로 착각하는 함정입니다.
How often is the equipment serviced?|Twice a year.|By a local company.|It's in good condition.|장비는 얼마나 자주 점검하나요?|1년에 두 번이요.|How often에 빈도로 답합니다.
How did you hear about this position?|A friend recommended it.|Yes, I can hear you.|It's near the entrance.|이 일자리는 어떻게 알게 됐나요?|친구가 추천해 줬어요.|hear 반복 함정입니다.
How far is the hotel from here?|It's a five-minute walk.|For three nights.|The rooms are spacious.|호텔은 여기서 얼마나 먼가요?|걸어서 5분이에요.|거리를 시간으로 답합니다.
How are we getting to the airport?|I've reserved a shuttle.|At half past six.|The airline is new.|공항에는 어떻게 가나요?|셔틀을 예약해 뒀어요.|교통수단으로 답합니다.
How soon can you deliver the desks?|As early as tomorrow.|Six wooden ones.|To the third floor.|책상은 얼마나 빨리 배달되나요?|빠르면 내일이요.|How soon은 시점을 묻습니다.
What time does the bank open?|Nine thirty, I think.|On Center Street.|I'd like to open an account.|은행은 몇 시에 여나요?|9시 30분인 것 같아요.|open 반복 함정입니다.
What did the client say about the design?|She wants brighter colors.|He designs furniture.|At our office.|고객이 디자인에 대해 뭐라고 했나요?|더 밝은 색을 원해요.|의견을 전합니다.
What kind of printer should we get?|One that prints on both sides.|In the supply closet.|About three hundred pages.|어떤 프린터를 사야 할까요?|양면 인쇄가 되는 것이요.|What kind에 특징으로 답합니다.
What's included in the service fee?|Installation and one year of support.|It's fifty dollars.|The service was slow.|서비스 요금에는 무엇이 포함되나요?|설치와 1년 지원이요.|금액 답은 함정입니다.
What happened to the display case?|It was damaged during the move.|In the front window.|I'll display them later.|진열장에 무슨 일이 있었나요?|옮기다가 파손됐어요.|display 반복 함정입니다.
What's the weather like in Sydney?|Warm and sunny.|I'd like that.|Next to the river.|시드니 날씨는 어떤가요?|따뜻하고 맑아요.|like의 다른 뜻 함정입니다.
Which desk is yours?|The one by the window.|Yes, it's my desk.|It's made of oak.|어느 책상이 당신 것인가요?|창가에 있는 것이요.|Which에는 the one으로 답합니다.
Which vendor did you choose?|The one with the lowest bid.|Office supplies.|We chose it last week.|어느 업체를 골랐나요?|가장 낮은 가격을 낸 곳이요.|the one with ~ 형태입니다.
Which file should I open first?|Start with the blue one.|It's already open.|At nine o'clock.|어느 파일을 먼저 열까요?|파란 것부터요.|순서를 알려 줍니다.
Which of these rooms has a projector?|Both of them do.|The project went well.|Down the hallway.|어느 방에 프로젝터가 있나요?|둘 다 있어요.|project 함정입니다.
`);
