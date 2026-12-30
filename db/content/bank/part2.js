/**
 * Part 2 질문과 대답 추가 문제. 직접 만든 문장이다.
 * 한 줄: 질문|정답|오답|오답|질문 뜻|정답 뜻|해설
 */
const toRows = require('./rows2');

module.exports = toRows(`
Who's leading the training session?|Ms. Alvarez from personnel.|At the train station.|Yes, it was very long.|교육은 누가 진행하나요?|인사팀의 Alvarez 씨요.|Who에는 사람으로 답합니다. train과 training 함정이 있습니다.
Who approved this purchase?|I think Mr. Grant did.|It's on sale this week.|Yes, I can prove it.|이 구매는 누가 승인했나요?|Grant 씨가 한 것 같아요.|Who에 이름으로 답합니다. approve와 prove는 발음 함정입니다.
Who should I give these forms to?|Just leave them on my desk.|About three pages.|No, I didn't give it up.|이 서류는 누구에게 드리나요?|제 책상에 두세요.|사람 대신 놓을 곳을 알려 주는 간접 답입니다.
Who's picking up the client at the airport?|Daniel volunteered to do it.|The flight was smooth.|Terminal two, I believe.|공항에 고객은 누가 마중 나가나요?|Daniel이 하겠다고 했어요.|airport에서 flight, terminal을 연상시키는 함정입니다.
Who's in charge of the budget report?|That would be the finance team.|About fifty thousand dollars.|I charged it yesterday.|예산 보고서는 누가 담당하나요?|재무팀일 거예요.|담당 부서로 답합니다. charge 반복 함정이 있습니다.
Who was at the door just now?|A delivery person with a package.|Yes, please close it.|It's the second door.|방금 문에 누가 왔었나요?|소포를 든 배달원이요.|Who에는 사람이 답입니다. door 반복을 고르면 안 됩니다.
Who can help me set up the projector?|I can, if you give me a minute.|The project ends in May.|It's a very bright room.|프로젝터 설치는 누가 도와줄 수 있나요?|잠깐만 주시면 제가 할게요.|I can으로 자원하는 답입니다.
Who designed the new logo?|We hired an outside agency.|I like the blue one.|No, I resigned last year.|새 로고는 누가 디자인했나요?|외부 업체에 맡겼어요.|designed와 resigned 발음 함정입니다.
When is the grant application due?|By the end of next week.|In the accounting office.|I applied it carefully.|지원금 신청 마감은 언제인가요?|다음 주 말까지요.|When에는 시점으로 답합니다.
When did you move into this office?|Right after the new year.|On the fourth floor.|Yes, it's a nice movie.|이 사무실로 언제 옮겼나요?|새해 직후에요.|장소 답은 Where의 것입니다.
When will the repairs be finished?|The technician said by noon.|It's the air conditioner.|About two hundred dollars.|수리는 언제 끝나나요?|기사님이 정오까지라고 했어요.|by noon처럼 시한으로 답합니다.
When does the pharmacy open?|Not until nine, I'm afraid.|Across from the bank.|It opened a new account.|약국은 언제 여나요?|아쉽게도 9시는 돼야 해요.|Not until은 "~나 되어야"입니다.
When are we meeting the architects?|Didn't you get the calendar invitation?|In the large conference room.|They're very talented.|건축가들과 언제 만나죠?|일정 초대 못 받으셨어요?|되묻는 답도 정답이 됩니다.
When should we order more toner?|As soon as possible.|From the usual supplier.|It's printed in color.|토너는 언제 더 주문할까요?|가능한 한 빨리요.|From은 출처라 Where 답입니다.
When is Mr. Sato's flight arriving?|Let me check the airline's website.|He flew economy class.|Yes, he's already tired.|Sato 씨 비행기는 언제 도착하나요?|항공사 사이트를 확인해 볼게요.|모른다, 확인해 보겠다는 자주 정답입니다.
When was the last time you backed up the files?|Sometime last Friday.|In the back of the room.|I'll file a complaint.|파일 백업을 마지막으로 한 게 언제죠?|지난 금요일쯤이요.|back, file 반복 함정이 있습니다.
Where can I find the staff directory?|It's posted on the intranet.|Since last Monday.|The director is away.|직원 연락처는 어디서 볼 수 있나요?|사내망에 올라와 있어요.|Where에는 장소나 출처로 답합니다.
Where should we hold the retirement party?|How about the rooftop garden?|After thirty years.|He's holding a box.|퇴임 파티는 어디서 열까요?|옥상 정원은 어때요?|제안형 답입니다.
Where did you put the sales brochures?|In the cabinet by the window.|About two hundred copies.|They're selling quickly.|판매 책자는 어디 두었나요?|창가 캐비닛에요.|위치 표현이 답입니다.
Where's the nearest post office?|There's one just around the corner.|I posted it online.|About twenty minutes ago.|가장 가까운 우체국은 어디인가요?|모퉁이를 돌면 바로 있어요.|post 반복 함정입니다.
Where are the new interns sitting?|Next to the marketing team.|For three months.|Yes, please have a seat.|새 인턴들은 어디에 앉나요?|마케팅팀 옆이요.|기간 답은 How long의 것입니다.
Where do I sign?|On the line at the bottom.|With a black pen.|The sign is very large.|어디에 서명하나요?|맨 아래 줄에요.|sign의 다른 뜻 함정입니다.
Where will the trade show be next year?|It hasn't been decided yet.|I'd love to see that show.|We traded places.|내년 박람회는 어디서 열리나요?|아직 안 정해졌어요.|"미정"은 만능 정답 유형입니다.
Where can we get a taxi around here?|There's a stand in front of the hotel.|About fifteen dollars.|Taxes are included.|이 근처 어디서 택시를 타나요?|호텔 앞에 승강장이 있어요.|taxi와 taxes 발음 함정입니다.
Why was the workshop canceled?|The speaker was ill.|In room 204.|Yes, it worked well.|워크숍은 왜 취소됐나요?|강연자가 아팠어요.|Why에는 이유가 옵니다. work 반복 함정입니다.
Why is the parking lot closed?|They're repaving it this week.|Near the main entrance.|No, I walked today.|주차장은 왜 닫았나요?|이번 주에 다시 포장한대요.|이유를 because 없이 말합니다.
Why don't we take a short break?|Sure, I could use some coffee.|Because it's broken.|I took it yesterday.|잠깐 쉬는 게 어때요?|좋아요, 커피가 필요했어요.|Why don't we는 제안이라 수락이나 거절로 답합니다.
Why did you choose this supplier?|Their prices are the lowest.|I supplied the documents.|About two weeks ago.|왜 이 업체를 골랐나요?|가격이 제일 낮아서요.|supply 반복 함정입니다.
Why hasn't the shipment arrived?|There was a delay at customs.|By express mail.|Ten boxes of paper.|배송품은 왜 아직 안 왔나요?|세관에서 지체됐어요.|How와 What 답은 제외합니다.
Why are the lights off in the lobby?|I think a fuse blew.|Yes, it's very light.|Turn left at the lobby.|로비 불은 왜 꺼져 있나요?|퓨즈가 나간 것 같아요.|light 반복 함정입니다.
Why did Ms. Patel leave early?|She had a dentist appointment.|At around three o'clock.|No, she lives nearby.|Patel 씨는 왜 일찍 갔나요?|치과 예약이 있었어요.|시간 답은 When의 것입니다.
How do I reserve a meeting room?|You can do it online.|For about an hour.|I prefer the small one.|회의실은 어떻게 예약하나요?|온라인으로 하면 돼요.|How는 방법으로 답합니다.
How long will the presentation last?|Roughly twenty minutes.|About the new product.|I'll present it last.|발표는 얼마나 걸리나요?|20분쯤이요.|How long에는 기간입니다.
How often is the equipment inspected?|Twice a year.|By a certified engineer.|It's quite expensive.|장비 점검은 얼마나 자주 하나요?|1년에 두 번이요.|How often에는 빈도입니다.
How much does the annual membership cost?|It's ninety dollars.|About 200 members.|It lasts one year.|연회비는 얼마인가요?|90달러예요.|How much는 금액입니다. member 반복 함정입니다.
How many chairs do we need?|At least thirty.|In the storage room.|Yes, I need one too.|의자는 몇 개 필요한가요?|최소 30개요.|How many에는 수량입니다.
How was your business trip to Jakarta?|Very productive, thanks.|By plane, mostly.|For five days.|자카르타 출장은 어땠나요?|아주 성과가 있었어요.|How was는 감상을 묻습니다.
How did the interview go?|I think it went really well.|I took the subway.|At two in the afternoon.|면접은 어땠나요?|정말 잘 본 것 같아요.|교통수단 답은 how did you get의 것입니다.
How can I get to the convention center?|Take the number 7 bus.|It was very convenient.|About 500 people.|컨벤션 센터는 어떻게 가나요?|7번 버스를 타세요.|convention과 convenient 함정입니다.
How about ordering lunch for the team?|That's a great idea.|I ordered it by mistake.|The team won yesterday.|팀 점심을 주문하면 어때요?|좋은 생각이에요.|How about은 제안입니다.
How soon can you send the estimate?|You'll have it this afternoon.|It's about 3,000 dollars.|I went there soon after.|견적서는 언제쯤 보내 줄 수 있나요?|오늘 오후면 받으실 거예요.|How soon은 시점을 묻습니다.
What time does the last train leave?|At eleven fifteen.|From platform three.|It's a long ride.|막차는 몇 시에 떠나나요?|11시 15분이요.|What time은 시각입니다.
What's the topic of today's seminar?|Effective time management.|In the main auditorium.|It starts at ten.|오늘 세미나 주제는 뭔가요?|효과적인 시간 관리예요.|What's the topic은 주제를 답합니다.
What did you think of the new design?|It looks much more modern.|I think it's on Friday.|The sign is over there.|새 디자인 어땠나요?|훨씬 현대적으로 보여요.|think, sign 함정입니다.
What's the best way to contact you?|E-mail is probably easiest.|It's on the west side.|I made good contacts there.|연락은 어떻게 드리는 게 좋나요?|이메일이 가장 편해요.|best way는 방법을 묻습니다.
What should we do with the old computers?|Let's donate them to a school.|They're from 2016.|I computed the total.|오래된 컴퓨터는 어떻게 하죠?|학교에 기부합시다.|처리 방법을 제안합니다.
What floor is the legal department on?|It's on the sixth.|Yes, it's perfectly legal.|The floor was just cleaned.|법무팀은 몇 층인가요?|6층이요.|floor, legal 반복 함정입니다.
What was the meeting about?|Mostly the hiring schedule.|It lasted two hours.|In conference room B.|회의는 무슨 내용이었나요?|주로 채용 일정이요.|about은 내용을 묻습니다.
Which printer should I use?|The one near the stairs.|About fifty pages.|Yes, you should.|어느 프린터를 써야 하나요?|계단 옆에 있는 거요.|Which에는 The one이 자주 답입니다.
Which candidate did you like best?|The second one we interviewed.|I'd like some water.|The election is in June.|어느 지원자가 가장 마음에 들었나요?|두 번째로 면접 본 사람이요.|like 반복 함정입니다.
Which hotel are we staying at?|The one across from the station.|For three nights.|No, I didn't stay.|어느 호텔에 묵나요?|역 맞은편 호텔이요.|The one 정답 유형입니다.
Which day works better for you?|Thursday would be ideal.|It works perfectly now.|I walk every day.|어느 날이 더 괜찮으세요?|목요일이 좋겠어요.|works의 다른 뜻 함정입니다.
Which supplier offers the best rates?|I'd have to compare the quotes.|The rates were posted.|I'll offer my help.|요율은 어느 업체가 가장 좋나요?|견적을 비교해 봐야 해요.|"확인이 필요하다"는 답입니다.
Have you finished reviewing the contract?|I'm about halfway through.|A two-year contract.|The view is wonderful.|계약서 검토 끝났나요?|절반쯤 했어요.|진행 상황으로 답합니다.
Did you send the invoice to the client?|Yes, first thing this morning.|The client's office is large.|It's in English.|고객에게 청구서를 보냈나요?|네, 아침에 제일 먼저요.|Yes 뒤의 내용이 질문과 맞아야 합니다.
Are you attending the conference in May?|I haven't registered yet.|It was very interesting.|In a convention hall.|5월 학회에 가시나요?|아직 등록을 안 했어요.|Yes, No 없이 상태를 말합니다.
Is this seat taken?|No, please go ahead.|I took the bus.|It's a comfortable chair.|이 자리 주인 있나요?|아뇨, 앉으세요.|seat에 대한 허락입니다.
Do you know where the stapler is?|Check the top drawer.|I've known her for years.|No, it's not staple food.|스테이플러 어디 있는지 아세요?|맨 위 서랍을 보세요.|간접 의문문은 where에 답합니다.
Has the new schedule been posted?|Yes, it's next to the elevator.|I'll mail it at the post office.|It's scheduled maintenance.|새 일정표가 붙었나요?|네, 엘리베이터 옆에요.|post, schedule 반복 함정입니다.
Can you cover my shift on Saturday?|Sorry, I have family plans.|The cover is torn.|I shifted the boxes.|토요일 근무를 대신해 줄 수 있어요?|미안해요, 가족 약속이 있어요.|부탁에는 수락이나 거절입니다.
Are the conference materials ready?|They're being printed now.|It's a raw material.|I read it already.|학회 자료 준비됐나요?|지금 인쇄 중이에요.|ready와 read 발음 함정입니다.
Did anyone call while I was out?|A Mr. Ramirez from the bank.|I was out of paper.|You can call it that.|자리 비운 사이 전화 왔나요?|은행의 Ramirez 씨요.|Yes 없이 사람을 바로 말합니다.
Would you like me to make copies?|That would be very helpful.|I like the original better.|Coffee, please.|복사해 드릴까요?|그래 주시면 큰 도움이 돼요.|Would you like me to는 도움 제안입니다.
Could you turn down the music?|Sure, is it too loud?|Turn left at the corner.|I'm a musician.|음악 소리 좀 줄여 주시겠어요?|그럼요, 너무 컸나요?|turn 반복 함정입니다.
Do you have time to look at my draft?|Can it wait until after lunch?|It's two o'clock.|There's a draft from the window.|제 초안 볼 시간 있나요?|점심 후에 봐도 될까요?|time, draft의 다른 뜻 함정입니다.
Is the cafeteria open on weekends?|Only on Saturdays.|The food is delicious.|I opened the window.|구내식당은 주말에도 여나요?|토요일만요.|open 반복 함정입니다.
Will you be joining us for dinner?|I'd love to, but I have a deadline.|I joined the firm last year.|The dinner was excellent.|저녁 함께하실 건가요?|그러고 싶은데 마감이 있어요.|정중한 거절입니다.
Has anyone fixed the coffee machine?|A repair person is coming at two.|I take mine with milk.|It's a fixed price.|커피 머신 고친 사람 있나요?|수리 기사가 2시에 와요.|coffee, fix 연상 함정입니다.
Does this jacket come in a larger size?|Let me check in the back.|It's a size larger city.|I came by car.|이 재킷 더 큰 치수 있나요?|창고를 확인해 볼게요.|점원의 확인 답변입니다.
Are we still on for Tuesday's demonstration?|Yes, the client confirmed it.|It's still on the table.|The protest was peaceful.|화요일 시연 예정대로 하나요?|네, 고객이 확인해 줬어요.|still, demonstration의 다른 뜻 함정입니다.
You've met our new accountant, haven't you?|Yes, we had lunch yesterday.|I opened an account.|The meeting room is new.|새 회계사 만나 봤죠?|네, 어제 점심 같이했어요.|부가 의문문은 사실 여부로 답합니다.
This report is due today, isn't it?|No, we have until Monday.|I reported it to the police.|It's due to the rain.|이 보고서 오늘 마감이죠?|아뇨, 월요일까지예요.|due to의 다른 뜻 함정입니다.
The elevator is out of order again, isn't it?|Yes, I had to use the stairs.|I ordered it online.|He stares a lot.|엘리베이터 또 고장이죠?|네, 계단으로 왔어요.|order, stairs 발음 함정입니다.
You're going to the warehouse, right?|Do you need me to bring something?|Turn right at the light.|The house is empty.|창고에 가시는 거죠?|뭐 가져다 드릴까요?|되묻는 답입니다.
We should update our website, shouldn't we?|I agree, it looks outdated.|I visit the site often.|The date is the tenth.|웹사이트를 새로 해야겠죠?|맞아요, 낡아 보여요.|동의로 답합니다.
Didn't you work at the Boston branch?|Yes, for almost two years.|The tree has many branches.|I'll walk there.|보스턴 지점에서 일하지 않았나요?|네, 거의 2년요.|work와 walk 발음 함정입니다.
Aren't you supposed to be on vacation?|It was postponed until July.|I suppose it's in Spain.|The vacancy is filled.|휴가 중이어야 하는 것 아니에요?|7월로 미뤄졌어요.|vacation과 vacancy 함정입니다.
Isn't there a bank in this building?|It moved out last month.|I banked on it.|The building is very tall.|이 건물에 은행 있지 않나요?|지난달에 이사 갔어요.|없어진 사정을 말합니다.
Don't we need a permit for this?|I already applied for one.|It's permanently closed.|No, I permitted him.|이거 허가가 필요하지 않나요?|이미 신청했어요.|permit과 permanent 함정입니다.
Should we take the train or drive?|Driving would be more flexible.|Yes, I think we should.|The training was useful.|기차를 탈까요, 운전할까요?|운전이 더 자유로워요.|선택 의문문에는 Yes, No가 안 됩니다.
Would you prefer a morning or afternoon session?|Either one is fine with me.|Yes, I would.|Good morning to you, too.|오전과 오후 중 어느 쪽이 좋아요?|어느 쪽이든 좋아요.|Either는 선택 의문문의 만능 답입니다.
Is the meeting on the second or third floor?|It's been moved to the fourth.|Yes, it's on the floor.|The second speaker was better.|회의는 2층인가요 3층인가요?|4층으로 옮겨졌어요.|제3의 답도 가능합니다.
Do you want to pay by card or in cash?|Card, please.|Yes, I do.|It's in the cash register.|카드로 하실래요, 현금으로 하실래요?|카드로요.|둘 중 하나를 고릅니다.
Should I e-mail the file or print it out?|E-mail is fine.|The printer is new.|No, you shouldn't file.|파일을 메일로 보낼까요, 출력할까요?|메일이면 돼요.|선택 의문문입니다.
Are you hiring full-time or part-time staff?|We're looking for both.|I'm staying full time.|Yes, the party was fun.|정규직을 뽑나요, 시간제를 뽑나요?|둘 다 찾고 있어요.|both도 가능합니다.
I can't seem to log in to my account.|Have you tried resetting your password?|The log is very heavy.|I'll count them again.|계정에 로그인이 안 되는 것 같아요.|비밀번호를 재설정해 보셨어요?|평서문에는 해결책이 답입니다.
The photocopier is out of paper.|There's more in the supply closet.|I'll read the newspaper.|It's a perfect copy.|복사기에 종이가 없어요.|비품 창고에 더 있어요.|paper 반복 함정입니다.
I'm going to miss my flight.|Then let's call a taxi right away.|I miss her, too.|The light is green.|비행기를 놓치겠어요.|그럼 바로 택시를 부릅시다.|miss의 다른 뜻 함정입니다.
It's really cold in this office.|I'll turn up the heat.|I caught a cold last week.|The officer was polite.|사무실이 정말 춥네요.|난방을 올릴게요.|cold의 다른 뜻 함정입니다.
We're running low on brochures.|I'll order some more today.|He runs very fast.|It's a low building.|책자가 얼마 안 남았어요.|오늘 더 주문할게요.|run low는 "바닥나다"입니다.
I think we should postpone the launch.|What makes you say that?|I had lunch at noon.|The post has arrived.|출시를 미루는 게 좋겠어요.|왜 그렇게 생각하세요?|이유를 되묻는 답입니다.
Our sales went up again this quarter.|That's wonderful news.|It's up on the shelf.|I only have a quarter.|이번 분기 매출이 또 올랐어요.|정말 좋은 소식이네요.|quarter의 다른 뜻 함정입니다.
I left my badge at home.|You can get a visitor pass downstairs.|Turn left at the hall.|It's not a bad idea.|출입증을 집에 두고 왔어요.|아래층에서 방문증을 받을 수 있어요.|left, badge 발음 함정입니다.
The client wants to change the order.|Which items do they want to change?|In alphabetical order.|I have some change.|고객이 주문을 바꾸고 싶어 해요.|어떤 품목을 바꾸려는 거죠?|구체적으로 되묻습니다.
I haven't received my paycheck yet.|You should speak with payroll.|The receipt is here.|I'll check the weather.|아직 급여를 못 받았어요.|급여팀에 말해 보세요.|check 반복 함정입니다.
This software is difficult to use.|There's a tutorial video you can watch.|It's software, not hardware.|I used to live there.|이 프로그램은 쓰기 어려워요.|볼 만한 안내 영상이 있어요.|use 반복 함정입니다.
The meeting room is too small for everyone.|Let's use the cafeteria instead.|I met everyone there.|It's a small world.|회의실이 다 들어가기엔 작아요.|대신 식당을 씁시다.|대안을 제시합니다.
I'd like to return these shoes.|Do you have your receipt?|He returned from Paris.|They showed me around.|이 신발을 반품하고 싶어요.|영수증 있으세요?|점원의 대응입니다.
Your presentation was very informative.|Thanks, I spent a lot of time on it.|The information desk is there.|I was presented with it.|발표가 아주 유익했어요.|고마워요, 공을 많이 들였어요.|칭찬에는 감사로 답합니다.
The delivery truck is blocking the entrance.|I'll ask the driver to move it.|The block is very long.|Please enter your name.|배달 트럭이 입구를 막고 있어요.|기사에게 옮겨 달라고 할게요.|block의 다른 뜻 함정입니다.
I can't decide which laptop to buy.|The lighter one would be better for travel.|I decided to stay.|By the end of the day.|어느 노트북을 살지 못 정하겠어요.|출장에는 가벼운 게 나아요.|조언으로 답합니다.
Mr. Tanaka will be a few minutes late.|We'll start without him, then.|He lately moved here.|It's only a few dollars.|Tanaka 씨가 몇 분 늦는대요.|그럼 먼저 시작하죠.|late와 lately 함정입니다.
I'm not sure how to fill out this form.|I can walk you through it.|The glass is full.|It's informal dress.|이 양식을 어떻게 쓰는지 모르겠어요.|제가 하나씩 알려 드릴게요.|walk through는 "차근차근 안내하다"입니다.
The forecast says it will rain all weekend.|We'd better move the picnic indoors.|The train is on time.|I forgot to say it.|예보에 주말 내내 비가 온대요.|야유회를 실내로 옮겨야겠네요.|rain과 train 발음 함정입니다.
Let's review the figures before the meeting.|Sure, I have them right here.|The figure skater was great.|I'll meet them there.|회의 전에 수치를 검토합시다.|좋아요, 여기 있어요.|figure의 다른 뜻 함정입니다.
I heard you're transferring to Singapore.|Yes, I'll start there in March.|You can transfer at Central Station.|I heard a loud noise.|싱가포르로 옮긴다면서요.|네, 3월부터 거기서 일해요.|transfer의 다른 뜻 함정입니다.
There's a problem with the air conditioning.|I'll call building maintenance.|It's a math problem.|The air fare went up.|에어컨에 문제가 있어요.|건물 관리팀에 전화할게요.|air 반복 함정입니다.
We've exceeded our marketing budget.|We should cut back on advertising.|Yes, you succeeded.|The market opens at nine.|마케팅 예산을 넘겼어요.|광고를 줄여야겠네요.|exceed와 succeed 발음 함정입니다.
I still need a volunteer for the booth.|I'd be happy to help.|I booked it already.|It's still in the box.|부스 자원봉사자가 아직 필요해요.|기꺼이 도울게요.|booth와 book 발음 함정입니다.
What if the client rejects our proposal?|We'll revise it and try again.|He projects his voice.|I propose a toast.|고객이 제안을 거절하면 어쩌죠?|고쳐서 다시 해 보죠.|What if는 대책을 묻습니다.
Why don't you apply for the manager position?|I don't think I'm qualified yet.|I applied some paint.|It's positioned in the corner.|관리직에 지원해 보지 그래요?|아직 자격이 부족한 것 같아요.|제안에 대한 사양입니다.
Where did you get that bag?|It was a gift from my sister.|I got it at three o'clock.|The bag is full.|그 가방 어디서 났어요?|언니가 선물한 거예요.|장소 대신 출처를 말합니다.
When will we know the survey results?|That depends on the response rate.|The results were in a chart.|I surveyed the land.|설문 결과는 언제 알 수 있나요?|응답률에 달렸어요.|"~에 달렸다"는 만능 답입니다.
Who's going to replace Ms. Kim?|They're still interviewing candidates.|I placed it on the table.|She's from Daegu.|Kim 씨 후임은 누가 되나요?|아직 후보를 면접 중이래요.|"아직 모른다" 유형입니다.
How do you like your new apartment?|It's much quieter than my old one.|I like apples, too.|By signing a lease.|새 아파트는 어때요?|전 집보다 훨씬 조용해요.|How do you like는 소감을 묻습니다.
What's holding up the construction?|We're waiting for a permit.|The pillars hold the roof.|Next to the old library.|공사가 왜 늦어지나요?|허가를 기다리고 있어요.|hold up은 "지체시키다"입니다.
Can I borrow your stapler for a moment?|Sure, it's in the second drawer.|I borrowed money once.|At the moment, I'm busy.|스테이플러 잠깐 빌릴 수 있을까요?|그럼요, 두 번째 서랍에 있어요.|borrow 반복 함정입니다.
Isn't the deadline tomorrow?|No, it was extended to Friday.|The line is very long.|I'll borrow one tomorrow.|마감이 내일 아닌가요?|아니요, 금요일로 연장됐어요.|line 반복 함정입니다.
Do you mind if I open the window?|Not at all, go ahead.|Yes, I have a mind.|The store opens at ten.|창문을 열어도 될까요?|괜찮아요, 여세요.|Do you mind에는 Not at all이 허락입니다.
`);
