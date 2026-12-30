/** Part 2 추가 문제 6. 직접 만든 문장이다. 한 줄: 질문|정답|오답|오답|질문 뜻|정답 뜻|해설 */
const toRows = require('./rows2');

module.exports = toRows(`
Who wrote this press release?|Someone in public relations.|It was released Monday.|Press the green button.|이 보도 자료는 누가 썼나요?|홍보 담당 부서의 누군가요.|press, release 함정입니다.
Who's meeting the inspectors?|The plant manager will.|The meeting room is small.|At nine sharp.|점검관은 누가 맞이하나요?|공장 관리자가요.|meet 반복 함정입니다.
Who wants the last piece of cake?|You can have it.|It lasted a week.|From the bakery.|마지막 케이크 조각 먹을 사람?|당신이 드세요.|last 다른 뜻 함정입니다.
When do you usually get to work?|Around half past eight.|By subway.|I work in sales.|보통 몇 시에 출근하나요?|8시 30분쯤이요.|교통수단 답은 How에 맞습니다.
When is our next safety check?|It's on the shared calendar.|Yes, it's very safe.|A check for fifty dollars.|다음 안전 점검은 언제인가요?|공유 달력에 있어요.|check 다른 뜻 함정입니다.
When will you hear about the job?|Sometime next week, they said.|I heard it loud and clear.|It's an office job.|채용 결과는 언제 듣나요?|다음 주 중이라고 했어요.|hear 반복 함정입니다.
When did you last update your résumé?|Just a few months ago.|The latest version of the app.|To three companies.|이력서를 마지막으로 고친 게 언제예요?|몇 달 전에요.|last와 latest 함정입니다.
Where do you keep the first aid kit?|Under the reception counter.|It's for emergencies.|I kept it for a year.|구급상자는 어디에 두나요?|접수대 아래에요.|keep 반복 함정입니다.
Where's the fitting room?|Just past the shoe section.|It fits perfectly.|Room for improvement.|탈의실은 어디인가요?|신발 코너를 지나면 있어요.|fit 함정입니다.
Where did you hear the news?|On the radio this morning.|I'm here now.|It's good news.|그 소식은 어디서 들었나요?|오늘 아침 라디오에서요.|hear와 here 발음 함정입니다.
Where will you be on Thursday?|At the regional office.|Until Friday.|Yes, I will.|목요일에 어디 있을 건가요?|지역 사무소에요.|장소로 답합니다.
Why is the line so long today?|There's a one-day sale.|About twenty meters.|Please hold the line.|오늘 왜 이렇게 줄이 긴가요?|하루만 하는 할인이 있어요.|line, long 함정입니다.
Why did you turn down the offer?|The location was too far.|I turned left.|A special offer.|왜 제안을 거절했나요?|위치가 너무 멀었어요.|turn down은 거절하다라는 뜻입니다.
Why is Jake wearing a suit?|He's presenting to investors.|It suits him well.|A black one.|Jake는 왜 정장을 입었나요?|투자자 앞에서 발표해요.|suit 다른 뜻 함정입니다.
How would you like your steak?|Medium, please.|I like it very much.|With my card.|스테이크는 어떻게 해 드릴까요?|중간 정도로요.|굽기를 묻습니다.
How much notice do you need?|Two weeks would be ideal.|I noticed it too.|Too much noise.|얼마나 미리 알려 드려야 하나요?|2주면 좋겠어요.|notice 다른 뜻 함정입니다.
How did you get such a good rate?|I booked very early.|He's a first-rate chef.|It's good to hear.|어떻게 그렇게 좋은 요금을 받았나요?|아주 일찍 예약했어요.|rate 함정입니다.
How many copies should I make?|One for each participant.|Make yourself at home.|The coffee is ready.|몇 부를 만들까요?|참석자마다 한 부씩이요.|수를 간접적으로 알려 줍니다.
What did you think of the hotel?|The service was outstanding.|I think it's Tuesday.|A two-night stay.|그 호텔 어땠나요?|서비스가 뛰어났어요.|감상으로 답합니다.
What's holding up the order?|We're waiting on one part.|Hold it with both hands.|I'll hold the elevator.|주문이 왜 늦어지나요?|부품 하나를 기다리고 있어요.|hold up은 지연시키다라는 뜻입니다.
What do you do for a living?|I'm an interior designer.|I live on Oak Street.|I'm doing well.|무슨 일을 하세요?|실내 디자이너예요.|직업을 묻는 표현입니다.
What should I do with these old files?|Ask Mina if we still need them.|They're ten years old.|File it under B.|이 옛 서류는 어떻게 할까요?|아직 필요한지 미나 씨에게 물어보세요.|다른 사람에게 확인하라는 답입니다.
Which train goes to the airport?|The one on platform two.|The training was short.|It goes very fast.|공항 가는 열차는 어느 것인가요?|2번 승강장 열차요.|train 함정입니다.
Which hotel are we booked at?|The Harbor View, I believe.|I read the book twice.|For three nights.|우리는 어느 호텔에 예약됐나요?|Harbor View인 것 같아요.|book 함정입니다.
Did you lock the back door?|I'm sure I did.|I'll be back soon.|The dock is full.|뒷문 잠갔나요?|분명히 잠갔어요.|lock과 dock 함정입니다.
Is this your first visit to Busan?|No, I come here every summer.|The first floor, please.|He visited me.|부산은 처음인가요?|아니요, 여름마다 와요.|first 함정입니다.
Are we out of staples already?|There's a new box in my drawer.|He's on the staff.|I'm going out.|스테이플러 심이 벌써 떨어졌나요?|제 서랍에 새 상자가 있어요.|staple과 staff 함정입니다.
Has anyone seen my glasses?|Aren't they on your head?|A glass of juice.|I saw the movie.|제 안경 본 사람 있나요?|머리 위에 있지 않아요?|되물어 알려 줍니다.
Did the manager sign my leave form?|It's on your desk.|She left at five.|The sign fell down.|관리자가 제 휴가 신청서에 서명했나요?|당신 책상에 있어요.|leave, sign 함정입니다.
Is the pharmacy still open?|Only until eight, so hurry.|I'll open the window.|It's still raining.|약국이 아직 열었나요?|8시까지니까 서두르세요.|still 함정입니다.
Would you mind if I sat here?|Not at all, please do.|I set the table.|Here's your change.|여기 앉아도 될까요?|그럼요, 앉으세요.|mind 질문에 Not at all은 허락입니다.
Can you cover my shift on Sunday?|I'd be happy to.|Put a cover on it.|The shift key is stuck.|일요일 근무를 대신해 줄래요?|기꺼이요.|cover, shift 함정입니다.
Could you turn the music down a bit?|Oh, sorry about that.|It's a sad song.|Down the stairs.|음악 소리 좀 줄여 주시겠어요?|아, 미안해요.|사과가 수락이 됩니다.
Why don't you take the rest of the day off?|I still have too much to do.|I took the rest of it.|Turn off the light.|남은 하루는 쉬지 그래요?|아직 할 일이 너무 많아요.|거절을 간접적으로 합니다.
Let's review the figures together.|Sure, I have them right here.|She's a public figure.|The view is lovely.|수치를 같이 검토해요.|그래요, 여기 있어요.|review와 view 함정입니다.
The meeting room is double-booked.|We can use my office instead.|I read both books.|Double or single?|회의실이 겹쳐 예약됐어요.|대신 제 사무실을 써요.|book 함정입니다.
I'm thinking of buying a new phone.|Which model do you like?|I'll phone you later.|He bought a new one for me.|새 전화를 살까 해요.|어떤 기종이 마음에 드나요?|되묻는 답이 자주 나옵니다.
The delivery driver is at the back entrance.|I'll go and let him in.|Please enter your name.|He drives a van.|배달 기사가 뒷문에 있어요.|제가 가서 들여보낼게요.|entrance, enter 함정입니다.
We've run out of brochures at the booth.|I'll bring another box over.|She ran very fast.|The book is out.|부스에 안내 책자가 떨어졌어요.|한 상자 더 가져갈게요.|run out 표현입니다.
My flight has been canceled.|Can you get on a later one?|The light is off.|I cancel my order.|제 항공편이 취소됐어요.|더 늦은 것을 탈 수 있나요?|flight와 light 함정입니다.
That speaker was really inspiring.|I took pages of notes.|Turn up the speaker.|He retired last year.|그 강연자는 정말 인상적이었어요.|저는 필기를 여러 장 했어요.|speaker의 기기 뜻 함정입니다.
You work in accounting, don't you?|I did, until last month.|It's on my account.|Yes, the counter is open.|회계팀에서 일하시죠?|지난달까지는요.|변화를 알려 주는 답입니다.
The rent includes utilities, doesn't it?|Everything except electricity.|Yes, I rented a car.|It's very useful.|임대료에 공과금이 포함되죠?|전기만 빼고요.|except로 답합니다.
We're not meeting tomorrow, are we?|Didn't you get the e-mail?|I met her once.|Tomorrow is Friday.|내일 회의는 없는 거죠?|이메일 못 받았나요?|되물어 답합니다.
Do we need to bring our laptops?|The invitation didn't say.|I brought it yesterday.|On top of the desk.|노트북을 가져가야 하나요?|초대장에는 말이 없었어요.|모른다는 답입니다.
Are the windows being cleaned today?|No, the cleaners come Friday.|I closed the window.|The air is clean.|오늘 창문 청소를 하나요?|아니요, 금요일에 와요.|clean 반복 함정입니다.
Should I print this in color?|Black and white is fine.|It's my favorite color.|The print is small.|이걸 컬러로 인쇄할까요?|흑백이면 돼요.|선택을 알려 줍니다.
Is it faster to take the highway or the back roads?|It depends on the time of day.|Yes, it is faster.|The road is wet.|고속도로와 뒷길 중 어느 쪽이 빠른가요?|시간대에 따라 달라요.|It depends는 자주 나오는 답입니다.
`);
