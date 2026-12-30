/** Part 2 추가 문제 4. 직접 만든 문장이다. 한 줄: 질문|정답|오답|오답|질문 뜻|정답 뜻|해설 */
const toRows = require('./rows2');

module.exports = toRows(`
Have you finished the budget proposal?|I'm working on the last page.|It's a tight budget.|No, I didn't propose it.|예산안 다 끝냈나요?|마지막 쪽을 하고 있어요.|진행 상황으로 답합니다.
Did you attend the trade show last week?|No, I had a prior commitment.|The show starts at eight.|I'll trade with you.|지난주 박람회에 갔었나요?|아니요, 선약이 있었어요.|show, trade 반복 함정입니다.
Are you going to renew your lease?|I'm still thinking it over.|The news is on at nine.|It's a new building.|임대 계약을 갱신할 건가요?|아직 고민 중이에요.|renew와 new 함정입니다.
Has the shipment arrived yet?|Yes, it came this morning.|We sell ships.|By cargo plane.|배송품이 도착했나요?|네, 오늘 아침에 왔어요.|shipment와 ship 함정입니다.
Do you have this shirt in a larger size?|Let me check in the back.|It's very large indeed.|I wear it often.|이 셔츠 더 큰 치수 있나요?|뒤에서 확인해 볼게요.|확인하겠다는 답입니다.
Will the office be open on Monday?|No, it's a public holiday, I believe.|I opened it already.|On the second floor.|월요일에 사무실이 여나요?|아니요, 공휴일 주간이에요.|open 반복 함정입니다.
Are these documents ready to be filed?|Not until Mr. Shin signs them.|He fired two people.|The file cabinet is gray.|이 서류들 철해도 되나요?|신 씨가 서명해야 해요.|filed와 fired 발음 함정입니다.
Is the elevator working again?|I just used it.|I work on the fifth floor.|He was elected.|엘리베이터가 다시 작동하나요?|방금 타고 왔어요.|경험으로 작동을 알려 줍니다.
Can you help me move this cabinet?|Sure, just give me a minute.|I moved last year.|It's full of files.|이 캐비닛 옮기는 것 좀 도와줄래요?|그럼요, 잠깐만요.|요청 수락입니다.
Would you like to join us for lunch?|I'd love to, thanks.|I joined in April.|It was delicious.|점심 같이 할래요?|좋아요, 고마워요.|초대 수락 표현입니다.
Could you send me the meeting agenda?|I'll e-mail it right away.|At the meeting point.|Yes, I could see it.|회의 안건을 보내 주시겠어요?|바로 이메일로 보낼게요.|요청 수락입니다.
May I see your identification?|Here's my driver's license.|I saw it yesterday.|She was identified.|신분증 좀 볼 수 있을까요?|여기 운전면허증이요.|물건을 건네는 답입니다.
Would you mind closing the window?|Not at all.|It's close to here.|Yes, the store is closing.|창문 좀 닫아 주시겠어요?|그럼요, 닫을게요.|mind 의문문에는 Not at all이 수락입니다.
Why not hold the meeting online?|That would save everyone time.|Because it was held.|The line is busy.|회의를 온라인으로 하면 어때요?|그러면 모두 시간을 아끼겠네요.|제안에 동의합니다.
Shall I reserve a table for tonight?|Yes, for four people, please.|On the table over there.|It was served cold.|오늘 저녁 자리를 예약할까요?|네, 네 명으로 부탁해요.|reserve와 served 함정입니다.
Do you want me to print extra copies?|No, we have enough.|I want a new printer.|The copy was blurry.|추가 사본을 인쇄할까요?|아니요, 충분해요.|제안 거절입니다.
The coffee machine is broken again.|I'll put in a repair request.|I'd like it with milk.|He broke the record.|커피 기계가 또 고장 났어요.|수리 요청을 넣을게요.|문제 제기에 해결책으로 답합니다.
I can't find my access card.|Did you check your jacket pocket?|It's easy to access.|The card was lovely.|출입 카드를 못 찾겠어요.|재킷 주머니는 확인했나요?|되물어 돕는 답입니다.
Our sales were much higher this quarter.|The new ads must be working.|It's on sale now.|He gave me a quarter.|이번 분기 매출이 훨씬 높았어요.|새 광고가 효과가 있나 봐요.|sales, quarter 함정입니다.
I think we're out of printer paper.|There's more in the cabinet.|The newspaper is here.|I ran out to the store.|인쇄 용지가 떨어진 것 같아요.|캐비닛에 더 있어요.|해결 정보를 줍니다.
This room is really cold.|I can turn up the heat.|I caught a cold.|There's room for two.|이 방 정말 춥네요.|난방을 올릴게요.|cold 다른 뜻 함정입니다.
The client wants to reschedule.|What day works for her?|The schedule is posted.|She wants a refund form.|고객이 일정을 바꾸고 싶어 해요.|언제가 괜찮다고 하나요?|되묻는 답입니다.
I've never used this software before.|I can show you how it works.|It's made of soft material.|He used to live there.|이 프로그램은 처음 써 봐요.|사용법을 보여 드릴게요.|soft 함정입니다.
We need more volunteers for Saturday.|You can count me in.|It's Saturday already.|I counted them twice.|토요일 자원봉사자가 더 필요해요.|저도 넣어 주세요.|count me in은 참여하겠다는 뜻입니다.
The traffic was terrible this morning.|You should try the subway.|The truck is terrific.|I woke up this morning.|오늘 아침 교통이 끔찍했어요.|지하철을 타 보세요.|조언으로 답합니다.
I'm afraid the manager is in a meeting.|Then I'll wait in the lobby.|I'm not afraid of it.|We met last year.|죄송하지만 관리자는 회의 중입니다.|그럼 로비에서 기다릴게요.|다음 행동으로 답합니다.
Your presentation was excellent.|Thanks, I practiced a lot.|I'll be present tomorrow.|It's an excellent price.|발표가 훌륭했어요.|고마워요, 연습을 많이 했어요.|present 함정입니다.
I left my laptop on the train.|Have you called the station?|Turn left after the lab.|The training was long.|기차에 노트북을 두고 내렸어요.|역에 전화해 봤나요?|left, train 함정입니다.
You're coming to the party, aren't you?|Only if I finish early.|It was a great party.|He came yesterday.|파티에 오는 거죠?|일찍 끝나면요.|조건부 답입니다.
This is the latest model, isn't it?|No, a newer one came out in May.|I was late as well.|He models clothes.|이게 최신 모델이죠?|아니요, 5월에 새것이 나왔어요.|latest와 late 함정입니다.
You've met our new intern, haven't you?|Yes, we had lunch yesterday.|The meat was good.|It's on the internet.|새 인턴 만나 봤죠?|네, 어제 점심을 같이 먹었어요.|met과 meat 발음 함정입니다.
The museum is closed on Mondays, right?|That's what the sign says.|I'm right-handed.|He closed the deal.|박물관은 월요일에 닫죠?|안내판에 그렇게 써 있어요.|right 다른 뜻 함정입니다.
We can use this entrance, can't we?|No, it's for staff only.|I entered the contest.|Use a pencil, please.|이 입구를 써도 되죠?|아니요, 직원 전용이에요.|entrance, use 함정입니다.
The invoice has been paid, hasn't it?|Accounting is checking now.|I paid attention.|Her voice is clear.|청구서는 지불됐죠?|회계팀이 확인 중이에요.|invoice와 voice 함정입니다.
Should we take a taxi or walk?|It's close enough to walk.|Yes, we should.|I pay taxes.|택시를 탈까요 걸을까요?|걸어갈 만큼 가까워요.|선택 의문문에는 Yes로 답하지 않습니다.
Would you like coffee or tea?|Just water, thank you.|Yes, I would like.|The team is ready.|커피와 차 중 무엇으로 할래요?|물이면 돼요.|둘 다 아닌 제3의 답입니다.
Is the meeting on Tuesday or Wednesday?|It's been moved to Thursday.|Yes, it is.|In meeting room A.|회의는 화요일인가요 수요일인가요?|목요일로 옮겨졌어요.|제3의 답이 정답입니다.
Do you want the red folder or the green one?|Either one is fine.|I read it already.|The grass is green.|빨간 폴더와 초록 폴더 중 어느 것이요?|아무거나 괜찮아요.|either로 답합니다.
Are you paying by cash or card?|I'll use my credit card.|Yes, I am.|The car is parked outside.|현금인가요 카드인가요?|신용카드로 할게요.|card와 car 함정입니다.
Should I call her now or wait until noon?|Now would be better.|Her name is Noonan.|I waited for an hour.|지금 전화할까요 정오까지 기다릴까요?|지금이 낫겠어요.|하나를 고릅니다.
Who's next in line?|I believe that's me.|The line is very long.|Next week sometime.|다음 차례는 누구인가요?|저인 것 같아요.|line, next 함정입니다.
When is the best time to reach you?|Weekday mornings are good.|I reached the top.|About the time sheet.|언제 연락하면 가장 좋을까요?|평일 오전이 좋아요.|시간대로 답합니다.
Why did Ms. Liu leave early?|She had a dentist appointment.|At around three.|The leaves are falling.|Liu 씨는 왜 일찍 갔나요?|치과 예약이 있었어요.|leave와 leaves 함정입니다.
How can I get a copy of my receipt?|I can print one for you.|He received it.|The coffee is hot.|영수증 사본은 어떻게 받나요?|하나 인쇄해 드릴게요.|copy와 coffee 함정입니다.
What do you think of the new logo?|It looks very modern.|I think so too.|It's on the letterhead.|새 로고 어때요?|아주 현대적으로 보여요.|의견으로 답합니다.
Who's been assigned to the Osaka project?|The list goes out tomorrow.|It's a three-month project.|Sign here, please.|오사카 프로젝트에는 누가 배정됐나요?|명단은 내일 나와요.|아직 모른다는 간접 답입니다.
Where can we hold the retirement party?|The rooftop garden is available.|He retired in March.|I'll hold the door.|퇴임 파티는 어디서 열까요?|옥상 정원을 쓸 수 있어요.|hold 다른 뜻 함정입니다.
Has anyone watered the plants today?|I did it first thing.|The factory is large.|A glass of water.|오늘 화분에 물 준 사람 있나요?|제가 아침에 가장 먼저 줬어요.|plant의 공장 뜻 함정입니다.
Don't we have a staff meeting at ten?|It was pushed back an hour.|I met ten people.|The staff room is small.|10시에 직원 회의 있지 않나요?|한 시간 미뤄졌어요.|부정 의문문에 사실로 답합니다.
Isn't Ms. Bang transferring to London?|Yes, starting next month.|The transfer fee is small.|London is rainy.|방 씨가 런던으로 옮기지 않나요?|네, 다음 달부터요.|transfer 반복 함정입니다.
Aren't the new uniforms supposed to be here?|The supplier had a delay.|I suppose it's uniform.|Here you are.|새 유니폼이 와 있어야 하지 않나요?|공급업체에서 지연이 있었어요.|사정을 설명합니다.
I wonder if the café is still open.|It closed ten minutes ago.|I wonder why.|It's a coffee table.|카페가 아직 열었을까요?|10분 전에 닫았어요.|간접 질문에 답합니다.
Can you tell me who's in charge here?|That would be Mr. Ono.|It's free of charge.|I'll charge my phone.|여기 책임자가 누구인지 알려 주시겠어요?|Ono 씨예요.|charge 다른 뜻 함정입니다.
`);
