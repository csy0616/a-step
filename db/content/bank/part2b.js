/** Part 2 추가 문제 두 번째 묶음. 직접 만든 문장이다. */
const toRows = require('./rows2');

module.exports = toRows(`
Who's taking the minutes today?|I believe it's Sophie's turn.|About forty-five minutes.|No, I didn't take it.|오늘 회의록은 누가 쓰나요?|Sophie 차례인 것 같아요.|minutes의 다른 뜻 함정입니다.
Who did you send the samples to?|The buyer in Toronto.|By overnight courier.|They were simple to use.|샘플은 누구에게 보냈나요?|토론토의 바이어요.|to 뒤의 대상을 묻는 Who입니다.
When is the best time to call you?|Any time after two.|On my office phone.|The call was dropped.|언제 전화드리면 좋을까요?|2시 이후 아무 때나요.|call 반복 함정입니다.
When did the new policy take effect?|At the start of this month.|It affects everyone.|In the policy manual.|새 정책은 언제부터 시행됐나요?|이달 초부터요.|effect와 affect 함정입니다.
Where is the annual report kept?|In the records room downstairs.|Every January.|I reported it already.|연간 보고서는 어디에 보관하나요?|아래층 기록실에요.|annual에서 January를 연상시키는 함정입니다.
Where are you going for your holiday?|I'm just staying home this year.|For about a week.|It's a national holiday.|휴가는 어디로 가세요?|올해는 그냥 집에 있어요.|"안 간다"는 답도 됩니다.
Why was the meeting moved?|The director's flight was delayed.|To room 301.|I moved last weekend.|회의는 왜 옮겨졌나요?|이사님 비행기가 지연됐어요.|room 답은 where의 것입니다.
Why don't you ask Ms. Do for help?|I did, but she was busy.|Because I helped her.|She asked a question.|Do 씨에게 도움을 청하지 그래요?|그랬는데 바쁘시더라고요.|이미 시도했다는 답입니다.
How was the food at the banquet?|I didn't get a chance to try it.|By a local caterer.|It's in the food court.|연회 음식은 어땠나요?|맛볼 기회가 없었어요.|예상 밖의 답도 정답입니다.
How many people signed up?|More than we expected.|At the sign-up desk.|I signed it yesterday.|몇 명이 신청했나요?|예상보다 많아요.|숫자 대신 비교로 답합니다.
How do I get reimbursed?|Submit your receipts to accounting.|About eighty dollars.|I got it last week.|비용은 어떻게 돌려받나요?|영수증을 회계팀에 내세요.|방법을 안내합니다.
How long have you worked here?|It'll be five years in June.|It's a long hallway.|I work from nine to six.|여기서 일한 지 얼마나 됐어요?|6월이면 5년이에요.|long의 다른 뜻 함정입니다.
What's the price of this monitor?|Let me scan it for you.|It's a prize for the winner.|Yes, I monitor it daily.|이 모니터는 얼마인가요?|찍어 봐 드릴게요.|price와 prize 함정입니다.
What time should we arrive?|No later than nine.|About a two-hour drive.|We arrived by taxi.|몇 시에 도착해야 하나요?|늦어도 9시까지요.|No later than은 마감입니다.
What happened to the old sofa in the lobby?|It's being reupholstered.|It's so far from here.|Just wait in the lobby.|로비의 낡은 소파는 어떻게 됐나요?|천을 새로 씌우는 중이에요.|sofa와 so far 함정입니다.
Which way is the registration desk?|Just follow the blue signs.|I registered online.|It weighs about ten kilos.|등록 데스크는 어느 쪽인가요?|파란 표지판을 따라가세요.|way와 weigh 함정입니다.
Which proposal did the board accept?|The one from the Daejeon team.|I'll propose it later.|They're on the board.|이사회는 어느 안을 채택했나요?|대전 팀 안이요.|The one 답입니다.
Did the printer arrive this morning?|It's still in the delivery truck.|I printed twenty copies.|The morning shift is busy.|프린터가 오늘 아침 왔나요?|아직 배송 트럭에 있어요.|No 없이 상황을 말합니다.
Have you tried the new Thai restaurant?|No, but I've heard good things.|I tried it on, and it fits.|They're resting now.|새 태국 식당 가 봤어요?|아뇨, 근데 평이 좋더라고요.|try의 다른 뜻 함정입니다.
Is Mr. Kang in the office today?|He's working from home.|The office is on Main Street.|I can do it today.|Kang 씨 오늘 사무실에 있나요?|재택근무 중이에요.|없다는 뜻을 돌려 말합니다.
Are these seats reserved?|Only the front two rows.|I reserve my opinion.|He grows vegetables.|이 좌석들은 예약석인가요?|앞 두 줄만요.|rows와 grows 함정입니다.
Can you tell me how this works?|Sure, press the green button first.|He works at a bank.|I told him yesterday.|이건 어떻게 작동하나요?|먼저 초록 버튼을 누르세요.|works 반복 함정입니다.
Could you proofread this for me?|I can do it after three.|Yes, the roof leaks.|I read it in the paper.|이것 좀 교정해 줄 수 있어요?|3시 이후에 할게요.|proof와 roof 함정입니다.
Would you mind carrying this box upstairs?|Not at all.|Yes, the stairs are steep.|I keep it in mind.|이 상자를 위층에 옮겨 주시겠어요?|그럼요.|Would you mind에 Not at all은 수락입니다.
Shall I turn off the projector?|No, leave it on for the next group.|It turned out well.|The project is finished.|프로젝터를 끌까요?|아뇨, 다음 팀을 위해 켜 두세요.|turn 반복 함정입니다.
Would you like the window seat or the aisle?|The aisle, if possible.|Yes, please close it.|I'd like to see it.|창가와 통로 중 어디로 드릴까요?|가능하면 통로요.|선택 의문문입니다.
Should we meet today or wait until Monday?|Monday gives us more time to prepare.|Yes, we should wait.|I met him last Monday.|오늘 만날까요, 월요일까지 기다릴까요?|월요일이면 준비할 시간이 더 있죠.|이유를 붙여 하나를 고릅니다.
Is the discount for members or everyone?|It's available to all customers.|Yes, it's ten percent.|I remember him.|할인은 회원만인가요, 모두인가요?|모든 고객에게 적용돼요.|members와 remember 함정입니다.
You've ordered the name tags, haven't you?|I'll do that right now.|His name is Tag.|In alphabetical order.|이름표 주문했죠?|지금 바로 할게요.|아직 안 했다는 뜻입니다.
The museum is closed on Mondays, isn't it?|Not during the summer.|It's close to the park.|I saw it on Monday.|박물관은 월요일에 닫죠?|여름에는 안 닫아요.|close의 다른 뜻 함정입니다.
We're having the workshop here, right?|No, it's in the annex.|Turn right at the shop.|I'm having lunch.|워크숍은 여기서 하죠?|아뇨, 별관에서요.|right 반복 함정입니다.
Haven't you received the agenda?|No, could you send it again?|The agent called me.|I received an award.|안건 자료 못 받았어요?|못 받았어요, 다시 보내 줄래요?|agenda와 agent 함정입니다.
Isn't this the same file you sent yesterday?|I've added two more pages.|The same to you.|I sat there yesterday.|어제 보낸 파일과 같은 것 아니에요?|두 쪽을 더 넣었어요.|다른 점을 말합니다.
Won't the clients be here soon?|They just called from the lobby.|No, I won't be here.|I heard it soon after.|고객들이 곧 오지 않나요?|방금 로비에서 전화했어요.|won't 반복 함정입니다.
I'm thinking of taking an online course.|Which subject interests you?|The golf course is lovely.|I took a taxi.|온라인 강좌를 들을까 해요.|어떤 과목에 관심 있어요?|course의 다른 뜻 함정입니다.
The Internet connection is very slow today.|Others have complained about it too.|Connect the two dots.|Walk slowly, please.|오늘 인터넷이 아주 느려요.|다른 사람들도 그러더라고요.|connect, slow 반복 함정입니다.
I can't open the attachment you sent.|I'll send it in a different format.|The store isn't open yet.|I'm very attached to it.|보내 주신 첨부 파일이 안 열려요.|다른 형식으로 보낼게요.|open, attach 반복 함정입니다.
We need someone to work this weekend.|I wouldn't mind some extra hours.|The weekend was relaxing.|It doesn't work.|이번 주말에 일할 사람이 필요해요.|저는 추가 근무 괜찮아요.|work의 다른 뜻 함정입니다.
I've never been to this branch before.|Let me show you around.|The branch fell off the tree.|I've been waiting.|이 지점은 처음 와 봐요.|둘러보게 해 드릴게요.|branch의 다른 뜻 함정입니다.
The sandwiches haven't arrived yet.|I'll call the shop to check.|I had a sandwich.|She arrived in May.|샌드위치가 아직 안 왔어요.|가게에 전화해 확인할게요.|해결 행동을 말합니다.
Your car's headlights are still on.|Oh, thanks for telling me.|It's a light meal.|I'm still on the phone.|차 전조등이 켜져 있어요.|알려 줘서 고마워요.|light, on 반복 함정입니다.
I think I left my glasses in your office.|Are these the ones?|A glass of water, please.|Turn left there.|안경을 사무실에 두고 온 것 같아요.|이건가요?|물건을 보여 주며 되묻습니다.
This chair is really uncomfortable.|You can swap it for mine.|She chaired the meeting.|The fort is very old.|이 의자 정말 불편해요.|제 것과 바꿔요.|chair의 다른 뜻 함정입니다.
I heard Mr. Ryu got promoted.|Yes, he's now head of sales.|It's on promotion this week.|I hardly know.|Ryu 씨가 승진했다면서요.|네, 이제 영업부장이에요.|promotion의 다른 뜻 함정입니다.
Why hasn't the elevator been repaired?|The part is being shipped from abroad.|Press the fifth floor.|I prepared it.|엘리베이터는 왜 아직 안 고쳐졌나요?|부품이 해외에서 오는 중이에요.|repair와 prepare 함정입니다.
Where can I charge my phone?|There are outlets under the counter.|They charge ten dollars.|I phoned him.|휴대전화는 어디서 충전하나요?|카운터 아래에 콘센트가 있어요.|charge의 다른 뜻 함정입니다.
Who has the key to the supply cabinet?|Check with the receptionist.|It's the key point.|Yes, it's locked.|비품장 열쇠는 누가 갖고 있나요?|접수 직원에게 물어보세요.|누구인지 알 만한 사람을 알려 줍니다.
When are you transferring to the London office?|That's still under discussion.|By plane, I think.|It was transferred to me.|런던 사무실로 언제 옮기세요?|아직 논의 중이에요.|"미정" 유형입니다.
How about we hire a temporary assistant?|Do we have the budget for that?|A temperature of ten degrees.|Higher than before.|임시 직원을 쓰면 어때요?|그럴 예산이 있나요?|조건을 되묻습니다.
What should I wear to the dinner?|Business casual is fine.|I'll be there at seven.|It's worn out.|저녁 자리에 뭘 입어야 하나요?|비즈니스 캐주얼이면 돼요.|wear 반복 함정입니다.
Do you want me to book the flights now?|Let's wait until the dates are confirmed.|I read a good book.|The flight was long.|지금 항공편을 예약할까요?|날짜가 확정되면 하죠.|보류하는 답입니다.
Has the budget been approved?|The committee meets tomorrow.|It's a budget hotel.|I can prove it.|예산이 승인됐나요?|위원회가 내일 모여요.|아직이라는 뜻을 돌려 말합니다.
Are you free for lunch on Friday?|I have a training session until one.|The lunch is free.|It's freezing outside.|금요일 점심에 시간 있어요?|1시까지 교육이 있어요.|free의 다른 뜻 함정입니다.
Did you hear back from the applicant?|She accepted the offer this morning.|Put it at the back.|I can't hear the music.|지원자에게서 답이 왔나요?|오늘 아침에 제안을 수락했어요.|hear, back 반복 함정입니다.
Is there a pharmacy near the hotel?|I'm not from around here.|The hotel has 200 rooms.|Nearly an hour.|호텔 근처에 약국이 있나요?|저도 여기 사람이 아니에요.|"모른다"를 돌려 말합니다.
Why is it so noisy outside?|They're resurfacing the road.|On the outside wall.|No, it isn't noon.|밖이 왜 이렇게 시끄럽죠?|도로를 다시 포장하고 있어요.|noisy와 noon 함정입니다.
Where did the marketing team move to?|Didn't you see the floor plan?|At the supermarket.|Last Wednesday.|마케팅팀은 어디로 옮겼나요?|층별 배치도 못 봤어요?|되묻는 답입니다.
Who will be interviewing me?|Two members of the design team.|At ten thirty sharp.|The view is great.|면접은 누가 보나요?|디자인팀 두 분이요.|interview, view 함정입니다.
How often do you update the price list?|Whenever our costs change.|The list is on my desk.|I went up a flight of stairs.|가격표는 얼마나 자주 바꾸나요?|원가가 바뀔 때마다요.|빈도를 조건으로 답합니다.
`);
