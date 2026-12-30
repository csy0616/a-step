/** Part 2 추가 문제 5. 직접 만든 문장이다. 한 줄: 질문|정답|오답|오답|질문 뜻|정답 뜻|해설 */
const toRows = require('./rows2');

module.exports = toRows(`
Who's covering the front desk this afternoon?|Minji agreed to do it.|It's covered in dust.|At two thirty.|오늘 오후 안내 데스크는 누가 보나요?|민지 씨가 하기로 했어요.|cover 다른 뜻 함정입니다.
Who authorized this overtime?|The department head signed off.|Over time, I think so.|About six hours.|이 초과 근무는 누가 승인했나요?|부서장이 서명했어요.|overtime과 over time 함정입니다.
Who's the contact person for the job fair?|Her name is on the flyer.|It's a fair price.|At the convention center.|취업 박람회 담당자는 누구인가요?|전단에 이름이 있어요.|fair 다른 뜻 함정입니다.
Who will train the new cashiers?|Probably one of the shift leaders.|The train is crowded.|With cash only.|새 계산원 교육은 누가 하나요?|아마 교대 조장 중 한 명이요.|train 함정입니다.
Who parked in the manager's space?|A delivery driver, I think.|There's plenty of space.|Yes, we went to the park.|관리자 자리에 누가 주차했나요?|배달 기사인 것 같아요.|park, space 함정입니다.
Who should sign the lease?|Whoever is renting the unit.|At least for a year.|There's a sign outside.|임대 계약서에는 누가 서명해야 하나요?|그 공간을 빌리는 사람이요.|sign 다른 뜻 함정입니다.
When did the office move to this building?|Before I was hired.|On the fourth floor.|Because the rent went up.|사무실은 언제 이 건물로 옮겼나요?|제가 입사하기 전에요.|때를 간접적으로 알려 줍니다.
When do we get the new laptops?|Once the budget is approved.|Twelve of them.|From an online store.|새 노트북은 언제 받나요?|예산이 승인되면요.|조건으로 시점을 답합니다.
When is Ms. Han's flight landing?|Around four forty.|At the international terminal.|She landed a big contract.|한 씨 비행기는 언제 도착하나요?|4시 40분쯤이요.|land 다른 뜻 함정입니다.
When should the plants be watered?|Every other morning.|With a small bucket.|Yes, they should.|화분에는 언제 물을 줘야 하나요?|이틀에 한 번 아침에요.|주기로 답합니다.
When will the survey results be ready?|Not for another week.|A customer survey.|I'm ready to go.|설문 결과는 언제 나오나요?|일주일은 더 있어야 해요.|Not for는 그때까지는 안 된다는 뜻입니다.
When was the last fire drill?|Sometime in the spring.|Near the fire exit.|I bought a new drill.|마지막 소방 훈련은 언제였나요?|봄 언젠가요.|drill 다른 뜻 함정입니다.
Where do I sign up for the yoga class?|There's a sheet in the break room.|On Tuesdays and Fridays.|It's good exercise.|요가 수업은 어디서 신청하나요?|휴게실에 신청지가 있어요.|요일 답은 When에 맞습니다.
Where should visitors wait?|In the seating area by the elevator.|For about ten minutes.|Yes, we have visitors.|방문객은 어디서 기다려야 하나요?|승강기 옆 좌석 구역이요.|장소로 답합니다.
Where did you find this old photo?|In a box in the archive.|It was taken in 1998.|My phone takes photos.|이 옛 사진은 어디서 찾았나요?|자료실 상자에서요.|촬영 연도는 When에 맞습니다.
Where's the sales meeting this time?|Same room as usual.|Every first Monday.|Sales are steady.|이번 영업 회의는 어디서 하나요?|평소와 같은 방이요.|the same ~ as usual 표현입니다.
Where can I recycle these batteries?|There's a bin near the exit.|They last a long time.|I ride my bicycle.|이 건전지는 어디서 재활용하나요?|출구 근처에 통이 있어요.|recycle과 bicycle 함정입니다.
Why is the printer making that noise?|A sheet may be stuck inside.|It prints in color.|I didn't hear the news.|프린터에서 왜 저런 소리가 나나요?|안에 종이가 걸린 것 같아요.|원인을 추측합니다.
Why did the store change its hours?|To serve evening shoppers.|From nine to nine.|It took two hours.|매장은 왜 영업시간을 바꿨나요?|저녁 손님을 받으려고요.|To 부정사로 목적을 답합니다.
Why haven't we heard from the supplier?|Their server was down yesterday.|I heard it on the radio.|They supply paper.|공급업체에서 왜 연락이 없나요?|어제 그쪽 서버가 멈췄대요.|hear 반복 함정입니다.
Why are you working this Saturday?|I have to finish an audit.|It's working fine now.|On Saturday morning.|이번 토요일에 왜 일하나요?|감사를 마쳐야 해요.|work 다른 뜻 함정입니다.
How many people signed up for the tour?|Nearly fifty so far.|It's a two-hour tour.|I signed it already.|견학에 몇 명이 신청했나요?|지금까지 거의 50명이요.|sign 반복 함정입니다.
How can we lower our shipping costs?|By using a regional carrier.|The ship left port.|It costs a lot.|배송비를 어떻게 줄일 수 있을까요?|지역 운송업체를 쓰면 돼요.|By -ing로 방법을 답합니다.
How long have you lived in this city?|Since I was a child.|About ten kilometers.|In an apartment downtown.|이 도시에 산 지 얼마나 됐나요?|어릴 때부터요.|Since로 기간을 답합니다.
How often do you travel for work?|Hardly ever these days.|By plane, usually.|It was a long trip.|출장은 얼마나 자주 가나요?|요즘은 거의 안 가요.|빈도 부사로 답합니다.
How's the construction coming along?|It's slightly behind schedule.|I'll come along too.|A construction firm.|공사는 어떻게 되어 가나요?|일정보다 조금 늦어요.|come along은 진행되다라는 뜻입니다.
What's your return policy?|Thirty days with a receipt.|I'll return at noon.|The police station.|반품 정책이 어떻게 되나요?|영수증이 있으면 30일이요.|return과 policy 함정입니다.
What did you order for the office?|A new set of bookshelves.|In alphabetical order.|At the office on Third.|사무실용으로 뭘 주문했나요?|새 책장 세트요.|order 다른 뜻 함정입니다.
What's the best way to reach the stadium?|Take the number five tram.|It's the best one yet.|The game is tonight.|경기장에 가는 가장 좋은 방법은요?|5번 전차를 타세요.|교통수단으로 답합니다.
What time should we leave for the station?|Seven at the latest.|From platform two.|Leave it on the table.|역으로 몇 시에 출발해야 할까요?|늦어도 7시요.|leave 다른 뜻 함정입니다.
What caused the power outage?|A problem at the substation.|It lasted all night.|The power button.|정전의 원인은 무엇인가요?|변전소 문제요.|원인으로 답합니다.
Which caterer did we use last year?|I'd have to look it up.|The food was fresh.|We used it twice.|작년에 어느 업체를 썼죠?|찾아봐야 알겠어요.|모른다는 답이 정답입니다.
Which floor is the clinic on?|The directory says the third.|The floor is wet.|It opens at eight.|병원은 몇 층인가요?|안내판에는 3층이래요.|floor의 바닥 뜻 함정입니다.
Which of the two designs do you prefer?|The second is more eye-catching.|I'd prefer not to drive.|She designed both.|두 디자인 중 어느 것이 좋나요?|두 번째가 더 눈에 띄어요.|비교해서 답합니다.
Did you reply to Mr. Gomez?|I did first thing this morning.|He supplied the data.|A reply card.|Gomez 씨에게 답장했나요?|아침에 제일 먼저 했어요.|reply와 supply 함정입니다.
Is there a pharmacy around here?|There's one next to the bakery.|Yes, I'm around.|The farm is nearby.|근처에 약국이 있나요?|빵집 옆에 하나 있어요.|pharmacy와 farm 함정입니다.
Have we received payment from the client?|It cleared yesterday.|I'll pay for lunch.|The client is here.|고객에게서 입금이 됐나요?|어제 처리됐어요.|clear는 결제가 처리되다라는 뜻입니다.
Are you free to talk now?|Give me five minutes.|It's free of charge.|I talked to them.|지금 얘기할 수 있나요?|5분만 주세요.|free 다른 뜻 함정입니다.
Does this train stop at Central Station?|Yes, it's the third stop.|The shop stopped selling it.|A training center.|이 열차는 중앙역에 서나요?|네, 세 번째 정거장이에요.|train과 stop 함정입니다.
Will you be at the awards dinner?|I wouldn't miss it.|I was awarded one.|Dinner was excellent.|시상식 만찬에 올 건가요?|당연히 가야죠.|I wouldn't miss it은 꼭 가겠다는 뜻입니다.
Has the contract been revised?|The lawyers are still reviewing it.|A one-year contract.|I revised for the test.|계약서는 수정됐나요?|변호사들이 아직 검토 중이에요.|진행 상황으로 답합니다.
Can I get a ride to the office?|Sure, I'll pick you up at eight.|The ride was bumpy.|You can get one online.|사무실까지 태워 줄 수 있나요?|그럼요, 8시에 데리러 갈게요.|ride 요청 수락입니다.
Would you like me to book the venue?|That would be a big help.|I'd like to read the book.|It's on the avenue.|제가 장소를 예약할까요?|그럼 큰 도움이 되겠어요.|book의 예약 뜻입니다.
Why don't I order some sandwiches?|Good, I'm getting hungry.|In alphabetical order.|Because it's sandy.|제가 샌드위치를 주문할까요?|좋아요, 배가 고파지네요.|제안 수락입니다.
The air conditioner is too loud.|Should I turn it down?|I'm not allowed to.|It's in the air.|에어컨 소리가 너무 커요.|줄일까요?|되물어 해결책을 냅니다.
I haven't seen the new schedule yet.|I'll forward it to you.|The scene was lovely.|We're on schedule.|새 일정표를 아직 못 봤어요.|전달해 드릴게요.|seen과 scene 함정입니다.
The parking garage is completely full.|There's another lot on Pine Street.|I feel full too.|The park is beautiful.|주차장이 꽉 찼어요.|Pine가에 다른 주차장이 있어요.|full, park 함정입니다.
We should hire a part-time assistant.|I doubt we can afford one.|That part is higher.|Full time, please.|시간제 보조를 뽑아야 해요.|그럴 여유가 있을지 모르겠어요.|hire와 higher 발음 함정입니다.
I'm having trouble logging in.|Have you checked your caps lock?|The log is in the yard.|It's no trouble at all.|로그인이 안 돼요.|대문자 고정 키를 확인했나요?|log 다른 뜻 함정입니다.
You ordered the name tags, right?|They'll be here tomorrow.|What's your name?|Turn right here.|이름표 주문했죠?|내일 올 거예요.|right 방향 함정입니다.
The presentation starts at two, doesn't it?|Actually, it's been moved to three.|Yes, I presented it.|It starts with A.|발표는 2시에 시작하죠?|실은 3시로 옮겼어요.|변경 사실을 알려 줍니다.
You haven't eaten yet, have you?|No, I've been too busy.|It's eight o'clock.|Yes, the menu is new.|아직 식사 안 했죠?|네, 너무 바빴어요.|eaten과 eight 함정입니다.
Should I wait for you or go ahead?|Go ahead, I'll catch up.|It's right ahead.|The wait was long.|기다릴까요 먼저 갈까요?|먼저 가요, 따라갈게요.|catch up은 뒤따라가다라는 뜻입니다.
Is the sample blue or gray?|It's actually a light green.|Yes, it's a sample.|The sky is blue.|견본은 파란색인가요 회색인가요?|실은 연두색이에요.|제3의 답입니다.
Will you drive or take the train?|I haven't made up my mind.|The driver was kind.|Yes, I will.|운전해요 기차 타요?|아직 못 정했어요.|make up one's mind는 결정하다라는 뜻입니다.
`);
