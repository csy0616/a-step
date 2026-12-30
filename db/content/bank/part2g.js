/** Part 2 추가분 7. 직접 만든 문항이다. 한 줄: 질문|정답|오답|오답|질문 해석|정답 해석|해설 */
const toRows = require('./rows2');

module.exports = toRows(`
Who's picking up the guests from the station?|Daniel said he would.|At platform two.|Around noon.|누가 손님을 역에서 모셔 오나요?|Daniel이 하겠다고 했어요.|누가: 사람으로 답한다.
Who signed off on this design?|The head of marketing.|It's a blue one.|Yes, please sign here.|이 디자인은 누가 승인했나요?|마케팅 책임자요.|누가: 직책으로 답한다.
Who has the key to the supply closet?|Check with reception.|It's a large closet.|On the third floor.|비품실 열쇠는 누가 갖고 있나요?|안내 데스크에 확인해 보세요.|모를 때의 우회 답이다.
Who's going to train the new cashier?|I haven't been told yet.|The train was late.|Cash or card?|새 계산원은 누가 교육하나요?|아직 못 들었어요.|train 소리 함정에 주의한다.
Who left this folder on my desk?|Probably the intern.|It's on the left.|A wooden desk.|이 서류철은 누가 제 책상에 두었나요?|아마 인턴일 거예요.|누가: 추측 답이다.
Who should I ask about vacation days?|Someone in human resources.|Two weeks in August.|I went to Spain.|휴가 일수는 누구에게 물어보죠?|인사팀 사람이요.|누구에게: 부서로 답한다.
Who's catering the retirement party?|The same company as last year.|He retired in May.|Yes, it was delicious.|퇴임 파티 음식은 누가 맡나요?|작년과 같은 업체요.|업체도 답이 된다.
Who wants to join us for lunch?|I'd love to.|At the corner café.|I had a salad.|점심 같이 갈 사람?|저요.|권유에 가까운 질문이다.
Where can I get a parking permit?|At the security desk.|By next Monday.|It costs five dollars.|주차증은 어디서 받나요?|보안 데스크에서요.|어디서: 장소다.
Where did you put the sales report?|I e-mailed it to you.|Sales went up.|Yes, I did.|매출 보고서 어디에 뒀어요?|이메일로 보냈어요.|장소 대신 방법으로 답한다.
Where should these chairs go?|Back to the meeting room.|There are twelve of them.|I'm going home.|이 의자들은 어디로 가야 하죠?|회의실로 돌려놓아요.|어디로: 목적지다.
Where are you holding the workshop?|We haven't booked a room yet.|For about two hours.|He's holding a box.|워크숍은 어디서 여나요?|아직 방을 예약 안 했어요.|hold의 다른 뜻에 주의한다.
Where do I send the signed contract?|The address is on the last page.|Yes, I signed it.|Sometime tomorrow.|서명한 계약서는 어디로 보내죠?|마지막 장에 주소가 있어요.|어디로: 안내 답이다.
Where did this coffee come from?|A shop near my house.|Two cups a day.|No, I came by bus.|이 커피 어디 거예요?|집 근처 가게요.|출처를 묻는다.
Where can we find the warranty information?|Inside the back cover.|For one year.|It was found yesterday.|보증 정보는 어디 있나요?|뒤표지 안쪽에요.|위치 답이다.
When is the inspector coming?|First thing Thursday.|To check the wiring.|She came from Daejeon.|검사관은 언제 오나요?|목요일 아침 일찍이요.|언제: 시점이다.
When did the shipment leave the warehouse?|Around three yesterday.|In a large truck.|It's on the second shelf.|화물은 언제 창고를 떠났나요?|어제 3시쯤이요.|과거 시점이다.
When will the new menu be introduced?|As soon as the chef approves it.|Pasta and soup.|At table six.|새 메뉴는 언제 나오나요?|주방장이 승인하면 바로요.|조건으로 시점을 답한다.
When do I need to renew my badge?|Not until next spring.|At the front desk.|A new photo.|출입증은 언제 갱신해야 하죠?|내년 봄에나요.|not until 표현이다.
When can I expect the refund?|It usually takes five days.|A full refund.|I didn't expect that.|환불은 언제 받을 수 있나요?|보통 5일 걸려요.|기간으로 답한다.
When was this building renovated?|I think it was two years ago.|By a local firm.|No, it's not for rent.|이 건물은 언제 개조됐나요?|2년 전인 것 같아요.|과거 시점이다.
When are we going to order more toner?|I already did this morning.|For the color printer.|Three boxes, please.|토너는 언제 더 주문하죠?|오늘 아침에 했어요.|이미 했다는 답이다.
What time does the orientation start?|Nine sharp.|In the east wing.|About our benefits.|오리엔테이션은 몇 시에 시작하나요?|9시 정각이요.|시각 답이다.
What did the client think of our proposal?|They asked for a few changes.|We proposed it Monday.|I think so too.|고객은 제안서를 어떻게 봤나요?|몇 가지 수정을 요청했어요.|의견을 반응으로 답한다.
What's the fee for express delivery?|An extra eight dollars.|By tomorrow morning.|A delivery van.|특급 배송비는 얼마죠?|8달러 추가요.|금액 답이다.
What kind of laptop do you need?|Something light for travel.|I need it by Friday.|On my lap.|어떤 노트북이 필요하세요?|출장용 가벼운 거요.|종류를 설명한다.
What should I bring to the interview?|Just a copy of your résumé.|It went very well.|At two o'clock.|면접에 뭘 가져가야 하죠?|이력서 사본만요.|물건으로 답한다.
What happened to the lobby television?|It's being repaired.|The news at six.|In the lobby, yes.|로비 텔레비전은 어떻게 된 거죠?|수리 중이에요.|상황 설명이다.
What's the best way to reach the airport?|Take the express train.|Around forty dollars.|My flight is at ten.|공항 가는 가장 좋은 방법은요?|급행 열차를 타세요.|방법 답이다.
Which printer is out of paper?|The one by the window.|A thousand sheets.|I'll print it out.|어느 프린터에 종이가 없죠?|창가에 있는 거요.|which: the one으로 답한다.
Which bus goes to the convention center?|Number forty-two.|Every ten minutes.|A three-day convention.|컨벤션 센터는 몇 번 버스죠?|42번이요.|번호 답이다.
Which day works for the site visit?|Any day but Friday.|At the construction site.|It's working fine.|현장 방문은 어느 요일이 괜찮나요?|금요일만 빼고 다요.|but은 제외의 뜻이다.
Which floor is the legal team on?|They moved to the fifth.|A legal document.|By the elevator music.|법무팀은 몇 층이죠?|5층으로 옮겼어요.|층수 답이다.
How was your flight to Jakarta?|A bit long, but smooth.|By plane.|Gate seventeen.|자카르타 비행은 어땠어요?|좀 길었지만 편했어요.|소감 답이다.
How do I change the language on this device?|Look under settings.|It's in English.|Yes, I changed it.|이 기기 언어는 어떻게 바꾸죠?|설정에서 찾아보세요.|방법 답이다.
How many people are coming to the dinner?|About thirty, so far.|At seven thirty.|A table by the window.|저녁 식사에 몇 명 오나요?|지금까지 30명 정도요.|인원 답이다.
How long will the elevator be out of service?|Until tomorrow afternoon.|About two meters.|Use the stairs, please ask.|승강기는 얼마나 멈추나요?|내일 오후까지요.|기간 답이다.
How often do you back up the files?|Every night, automatically.|On an external drive.|About a week ago.|파일은 얼마나 자주 백업하나요?|매일 밤 자동으로요.|빈도 답이다.
How much did the repairs cost?|Less than we expected.|It took three days.|The repair shop.|수리비는 얼마 들었나요?|예상보다 적게요.|금액을 비교로 답한다.
How did you hear about the job opening?|A former coworker told me.|I hear you clearly.|It opens at nine.|채용 소식은 어떻게 알았나요?|예전 동료가 알려줬어요.|경로 답이다.
How should we greet the delegation?|Meet them in the lobby with coffee.|Ten delegates.|They're from Brazil.|대표단은 어떻게 맞이하죠?|로비에서 커피로 맞아요.|방법 답이다.
Why is the front entrance closed?|They're replacing the glass.|Use the side door at nine.|It's close to here.|정문은 왜 닫혔죠?|유리를 교체 중이에요.|이유 답이다.
Why was the meeting moved to Friday?|The director is away until then.|In room B.|About an hour long.|회의는 왜 금요일로 옮겼나요?|이사님이 그때까지 안 계세요.|이유를 상황으로 답한다.
Why hasn't the invoice been paid?|We're still waiting for approval.|Twelve hundred dollars.|I paid by card at lunch.|송장은 왜 아직 안 냈죠?|아직 승인을 기다려요.|이유 답이다.
Why are you wearing a name tag?|I just came from a conference.|My name is Alex.|It's on the table.|왜 이름표를 달고 있어요?|학회에서 막 왔어요.|이유 답이다.
Did you get my message about the schedule?|Yes, I'll reply this afternoon.|A massage sounds nice.|The schedule is blue.|일정 관련 메시지 받았어요?|네, 오후에 답할게요.|yes 뒤의 후속 답이다.
Has the package arrived yet?|Not yet, I'm tracking it.|It's a heavy box.|She arrived by taxi.|소포 왔나요?|아직이요, 추적 중이에요.|yet에 대한 답이다.
Are you attending the seminar tomorrow?|Only the morning session.|It's about marketing tools.|Yes, I attended school there.|내일 세미나에 가요?|오전 것만요.|부분 긍정이다.
Do you have a moment to look at this?|Sure, what is it?|At the moment store.|I looked for it.|이것 좀 봐 줄 시간 있어요?|그럼요, 뭔데요?|부탁 수락이다.
Is the café open on Sundays?|I believe it is, until two.|The coffee is strong.|I opened the window.|카페는 일요일에 여나요?|2시까지 여는 것 같아요.|추측 긍정이다.
Have you finished the budget estimate?|I just need one more figure.|It's a tight budget.|Yes, it's estimated.|예산 견적 끝냈어요?|수치 하나만 더 필요해요.|거의 끝났다는 답이다.
Did the technician fix the router?|He's coming back with a part.|A wireless router.|The route is closed.|기사님이 공유기를 고쳤나요?|부품 가지고 다시 온대요.|아직 안 됐다는 우회 답이다.
Are these prices up to date?|They were updated last week.|The price is high.|I have a date at six.|이 가격은 최신인가요?|지난주에 갱신됐어요.|최신 여부 답이다.
Do we need to reserve the projector?|No, it's always in the room.|The project is due.|A reservation for four.|프로젝터는 예약해야 하나요?|아니요, 늘 방에 있어요.|불필요하다는 답이다.
Is Ms. Lee back from vacation?|I saw her this morning.|She went to Italy by train.|The back door.|Lee 씨 휴가에서 돌아왔나요?|오늘 아침에 봤어요.|간접 긍정이다.
Will the store deliver to my address?|If you're within the city.|It's on Maple Road.|I'll address the issue.|저희 주소로 배달되나요?|시내라면요.|조건부 답이다.
Could you help me carry these boxes?|Of course, where to?|They're made of cardboard.|I carried it yesterday.|상자 옮기는 것 좀 도와줄래요?|물론이죠, 어디로요?|수락 후 되묻는다.
Would you like me to print extra copies?|Yes, five more would be great.|I like coffee.|The copier is new.|여분을 더 인쇄해 드릴까요?|네, 다섯 부 더 좋아요.|제안 수락이다.
Can I borrow your stapler?|Sure, it's in the top drawer.|I borrowed money.|Staple food.|스테이플러 빌릴 수 있을까요?|네, 맨 위 서랍에 있어요.|허락 답이다.
Could you send me the meeting minutes?|I'll forward them right away.|It takes a few minutes.|We met for an hour.|회의록 보내 줄래요?|바로 전달할게요.|minutes의 뜻에 주의한다.
Shall I call a taxi for you?|No thanks, I'll walk.|He called me earlier.|The tax is included.|택시 불러 드릴까요?|괜찮아요, 걸어갈게요.|제안 거절이다.
Why not ask the supplier for a discount?|We already did.|A discount store.|Because he's not here.|공급업체에 할인을 요청해 보죠?|이미 했어요.|제안에 대한 답이다.
Let's review the figures after lunch.|That works for me.|I had a sandwich.|A great view.|점심 후에 수치를 검토합시다.|좋아요.|제안 수락이다.
You've used this software before, haven't you?|A little, at my last job.|It's soft fabric.|Before nine o'clock.|이 프로그램 써 봤죠?|전 직장에서 조금요.|부가의문문 답이다.
The concert was sold out, wasn't it?|Actually, a few seats were left.|I sold my car.|It was a rock band.|공연은 매진이었죠?|사실 몇 자리 남았어요.|actually로 정정한다.
You're not leaving already, are you?|Just stepping out for a call.|I left it on the desk.|Yes, the leaves fell.|벌써 가는 건 아니죠?|통화하러 잠깐 나가요.|상황 설명이다.
We ordered enough chairs, didn't we?|We may need ten more.|In alphabetical order.|The chair of the board.|의자는 충분히 주문했죠?|열 개가 더 필요할지도요.|부족할 수 있다는 답이다.
Isn't the deadline next Monday?|No, it was moved up to Friday.|The line is long.|I was dead tired.|마감은 다음 월요일 아닌가요?|아니요, 금요일로 당겨졌어요.|move up은 앞당기다라는 뜻이다.
Aren't you supposed to be at the training?|It was canceled.|I suppose it rains.|The train is here.|교육에 가 있어야 하지 않아요?|취소됐어요.|상황 답이다.
Don't you have a copy of the floor plan?|I can get you one.|A copy machine.|We plan to go.|평면도 사본 없어요?|하나 구해 드릴게요.|도움 제안이다.
Would you rather meet in person or online?|Online is easier for me.|Yes, I'd rather.|Nice to meet you.|직접 만날까요, 온라인으로 할까요?|저는 온라인이 편해요.|선택의문문 답이다.
Do you want the report today or tomorrow?|Whenever you're ready.|Yes, today is Tuesday.|A news reporter.|보고서를 오늘 드릴까요, 내일 드릴까요?|준비되는 대로요.|아무 때나라는 답이다.
Is the interview by phone or by video?|I'll check the invitation.|Yes, by all means.|A two-hour video.|면접은 전화인가요, 화상인가요?|초대 메일을 확인해 볼게요.|모른다는 우회 답이다.
Are you paying with cash or card?|Do you take mobile payments?|A birthday card.|I paid attention.|현금이세요, 카드세요?|모바일 결제도 되나요?|되묻는 답이다.
Coffee or tea?|I'm fine with water, thanks.|Yes, I do.|The tea party was fun.|커피요, 차요?|물이면 돼요, 고마워요.|제3의 선택도 답이 된다.
The copier is jammed again.|I'll call the repair service.|Strawberry jam, please.|Ten copies.|복사기가 또 걸렸어요.|수리 업체에 전화할게요.|평서문에는 대응으로 답한다.
I can't open this attachment.|I'll send it in another format.|The store opens at ten.|He's very attached.|첨부 파일이 안 열려요.|다른 형식으로 보낼게요.|해결책 제시다.
The weather is supposed to be bad on Saturday.|Then we should move the picnic indoors.|I suppose so, it's Friday.|Whether or not.|토요일 날씨가 나쁘대요.|그럼 야유회를 실내로 옮겨야겠어요.|후속 행동 답이다.
We should hire more staff for the holidays.|I'll draft a job posting.|The holiday was fun.|A higher shelf.|연휴용 직원을 더 뽑아야 해요.|채용 공고를 작성할게요.|동의 후 행동이다.
The air conditioner isn't working.|Maintenance has been notified.|I work in the air industry.|It's a condition of sale.|에어컨이 안 돼요.|관리팀에 알렸어요.|조치 답이다.
Someone's waiting for you at reception.|I'll be right there.|The wait was long.|A warm reception party.|안내 데스크에 누가 기다려요.|바로 갈게요.|대응 답이다.
I forgot my umbrella at the restaurant.|You can borrow mine.|I forgot his name too.|A rainy restaurant.|식당에 우산을 두고 왔어요.|제 걸 빌려 가세요.|도움 제안이다.
Our sales rose last month.|That's great news.|The rose is red.|Sales tax applies.|지난달 매출이 올랐어요.|좋은 소식이네요.|반응 답이다.
The seminar fee includes lunch.|Oh, that's a good deal.|I had lunch at noon.|A fee waiver form.|세미나 참가비에 점심 포함이래요.|좋은 조건이네요.|반응 답이다.
I've never been to the Busan office.|You'll like the view there.|Never mind the office.|It's been two years since noon.|부산 지사에는 가 본 적이 없어요.|거기 전망이 마음에 들 거예요.|대화를 잇는 답이다.
Please remind me to call the bank.|I'll set an alarm for two.|The river bank.|You reminded her.|은행에 전화하라고 알려 줘요.|2시에 알람 맞출게요.|수락 답이다.
The guest speaker is running late.|Let's start with the awards.|He's a fast runner.|A loud speaker.|초청 연사가 늦는대요.|시상부터 시작합시다.|대안 제시다.
Who's replacing the light bulbs in the hall?|The maintenance crew will.|It's a light blue.|Since last night.|복도 전구는 누가 갈죠?|관리팀이 할 거예요.|누가: 팀으로 답한다.
Who's the woman talking to Mr. Han?|I believe she's our new auditor.|They're talking about lunch.|In his office.|Han 씨와 얘기하는 여자분은 누구죠?|새 감사 담당자인 것 같아요.|신원을 답한다.
Where can I leave my coat?|There's a rack by the door.|It's a warm coat.|I left at six.|외투는 어디에 두면 되나요?|문 옆에 옷걸이가 있어요.|장소 답이다.
When will the elevator inspection finish?|The technician said by four.|On every floor.|It's a new elevator.|승강기 점검은 언제 끝나죠?|4시까지라고 했어요.|기한 답이다.
What's on the agenda for this afternoon?|Mainly the hiring plan.|On the second page of the book.|At one thirty.|오늘 오후 안건은 뭐죠?|주로 채용 계획이에요.|내용을 답한다.
What did you do with the sample boxes?|I put them in storage.|A free sample.|They're very good at boxing.|견본 상자는 어떻게 했어요?|창고에 넣었어요.|행동 답이다.
How can I get a copy of my pay statement?|Download it from the staff portal.|Every other Friday.|A coffee copy shop.|급여 명세서는 어떻게 받죠?|직원 포털에서 내려받으세요.|방법 답이다.
How soon can you fix the leak?|I can be there within the hour.|It's under the sink.|A fixed price.|누수는 언제 고칠 수 있나요?|한 시간 안에 갈 수 있어요.|how soon은 시점이다.
Why is the parking lot so full today?|There's a job fair next door.|I parked at the back.|A full tank.|오늘 주차장이 왜 이렇게 꽉 찼죠?|옆에서 채용 박람회를 해요.|이유 답이다.
Which hotel are we staying at in Osaka?|The one near the central station.|For three nights.|It's a long stay.|오사카에선 어느 호텔에 묵죠?|중앙역 근처 호텔이요.|which에 the one으로 답한다.
Has anyone watered the plants this week?|I did it on Monday.|A water bottle.|They're planting trees.|이번 주에 화분에 물 준 사람 있어요?|월요일에 제가 줬어요.|행동 답이다.
Are we allowed to work from home on Fridays?|Only with a manager's approval.|It's a lovely home.|Yes, it works.|금요일 재택근무 가능한가요?|관리자 승인이 있으면요.|조건부 답이다.
Did you renew the software license?|It renews automatically.|A driver's license.|The new software is fast.|소프트웨어 사용권 갱신했어요?|자동 갱신돼요.|할 필요 없다는 답이다.
Could you take notes during the call?|Sure, I'll use the shared file.|A musical note.|He called twice.|통화 중에 메모해 줄래요?|네, 공유 파일에 할게요.|수락 답이다.
You sent the invitations, didn't you?|I'm doing that right now.|It was very inviting.|To fifty dollars.|초대장 보냈죠?|지금 보내는 중이에요.|진행 중이라는 답이다.
Do you want to sit inside or outside?|It's nice out, so outside.|Yes, I do.|The inside pocket.|안에 앉을까요, 밖에 앉을까요?|날씨가 좋으니 밖이요.|선택 답이다.
The projector won't turn on.|Check that it's plugged in.|Turn left at the corner.|A film projection.|프로젝터가 안 켜져요.|전원이 꽂혔는지 확인해 보세요.|해결책 답이다.
We're almost out of business cards.|I'll place an order today.|The business is doing well.|A card game.|명함이 거의 떨어졌어요.|오늘 주문할게요.|조치 답이다.
I heard Ms. Ono got promoted.|Yes, she's heading the Daegu office.|It was a promotion sale.|I can hear you.|Ono 씨가 승진했다면서요.|네, 대구 지사를 맡는대요.|대화를 잇는 답이다.
This line for tickets isn't moving.|Let's buy them on our phones.|A moving company.|Line two is delayed by a movie.|매표 줄이 안 줄어요.|휴대전화로 삽시다.|대안 제시다.
`);
