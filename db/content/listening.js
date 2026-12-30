/**
 * 리스닝 14개 단원. 단원마다 Part 2형 3문제와 대화 또는 담화 1세트(3문제).
 * responses[0]과 choices[0]이 항상 정답이고, 보기는 출제할 때 섞는다.
 * 화자 표기: W(여성), M(남성)
 */
module.exports = [
  {
    unit: 1, focus: 'Who, Where, When 의문문', tip: '첫 단어만 정확히 들어도 오답 두 개를 지울 수 있다. 의문사에 Yes나 No로 답한 보기는 바로 버린다.',
    responses: [
      ['Who has the key to the supply room?', ['Ms. Baker at the front desk.', 'Yes, it is locked.', 'In the second drawer.'], '누가 비품실 열쇠를 갖고 있나요? / 프런트의 베이커 씨요.', 'Who로 물었으므로 사람으로 답한 보기가 맞다. Where로 잘못 들으면 "서랍 안"을 고르게 된다.'],
      ['Where should I leave these packages?', ['Next to the elevator, please.', 'At three o\'clock.', 'They are quite heavy.'], '이 소포들을 어디에 둘까요? / 엘리베이터 옆에 놓아 주세요.', 'Where에는 장소로 답한다. 시간을 말한 보기는 When에 대한 답이다.'],
      ['When does the cafeteria open?', ['Not until eleven thirty.', 'On the ground floor.', 'The soup is good.'], '구내식당은 언제 여나요? / 11시 30분이 되어야 열어요.', 'Not until은 "~이 되어야"라는 뜻으로 When에 자주 나오는 답이다.'],
    ],
    set: {
      kind: 'conversation', title: '첫 출근',
      lines: [['W', 'Hi, I am Dana Wells. Today is my first day in the design department.'], ['M', 'Welcome, Dana. I have your badge here, but your computer will not be ready until this afternoon.'], ['W', 'No problem. Is there something I can do in the meantime?'], ['M', 'Yes, there is an orientation in Room 5 at ten. I will walk you there.']],
      ko: '여: 안녕하세요, 데이나 웰스입니다. 오늘 디자인 부서에 첫 출근이에요.\n남: 환영해요, 데이나. 출입증은 여기 있는데 컴퓨터는 오늘 오후에야 준비돼요.\n여: 괜찮아요. 그동안 제가 할 일이 있을까요?\n남: 네, 10시에 5번 방에서 오리엔테이션이 있어요. 제가 모셔다 드릴게요.',
      questions: [
        ['Who most likely is the woman?', ['A new employee', 'A computer technician', 'A job recruiter', 'A tour guide'], '여자가 "Today is my first day"라고 했으므로 신입 직원이다.'],
        ['What is not ready yet?', ['A computer', 'A badge', 'A meeting room', 'A desk'], '남자가 컴퓨터는 오후에야 준비된다고 했다. 출입증은 이미 준비되어 있다.'],
        ['What will the speakers probably do next?', ['Go to Room 5', 'Have lunch', 'Print a document', 'Call the design department'], '남자가 5번 방까지 데려다주겠다고 했다.'],
      ],
    },
  },
  {
    unit: 2, focus: 'What, Which 의문문', tip: 'What 뒤의 명사까지 묶어서 듣는다. What time, What kind, What color가 답을 정한다.',
    responses: [
      ['What time is the interview?', ['It starts at nine.', 'With Mr. Song.', 'In the main building.'], '면접이 몇 시인가요? / 9시에 시작해요.', 'What time은 시각을 묻는다. 사람과 장소를 말한 보기는 Who, Where에 대한 답이다.'],
      ['Which applicant did you like best?', ['The one with sales experience.', 'Yes, I applied yesterday.', 'It was the best price.'], '어떤 지원자가 가장 마음에 들었나요? / 영업 경력이 있는 분이요.', 'Which에는 The one으로 시작하는 답이 자주 나온다. applied와 best는 소리로 유혹하는 오답이다.'],
      ['What kind of work did you do before?', ['I managed a hotel.', 'That is very kind of you.', 'Before the holiday.'], '전에는 어떤 일을 하셨나요? / 호텔을 관리했어요.', 'What kind of work는 직업의 종류를 묻는다. kind가 다른 뜻으로 반복된 보기는 함정이다.'],
    ],
    set: {
      kind: 'conversation', title: '면접 일정 전화',
      lines: [['M', 'Hello, this is Victor Han from Bright Path Travel. I am calling about your application for the internship.'], ['W', 'Oh, thank you for calling. I was hoping to hear from you.'], ['M', 'We would like to interview you on Wednesday. Could you also bring a sample of your writing?'], ['W', 'Of course. I have a few articles from my school newspaper.']],
      ko: '남: 안녕하세요, 브라이트 패스 여행사의 빅터 한입니다. 지원하신 인턴십 일로 전화드렸어요.\n여: 전화 주셔서 감사합니다. 연락을 기다리고 있었어요.\n남: 수요일에 면접을 보고 싶은데요. 직접 쓴 글도 하나 가져오실 수 있을까요?\n여: 물론이죠. 학교 신문에 쓴 기사가 몇 개 있어요.',
      questions: [
        ['Why is the man calling?', ['To arrange an interview', 'To sell a vacation package', 'To cancel an appointment', 'To request a payment'], '남자가 인턴십 지원 건으로 전화해 수요일에 면접을 보자고 했다.'],
        ['What does the man ask the woman to bring?', ['A writing sample', 'A photo', 'A passport', 'A letter from her school'], '"bring a sample of your writing"이 근거이다.'],
        ['What did the woman do in the past?', ['She wrote for a newspaper.', 'She worked at a travel agency.', 'She taught English.', 'She managed interns.'], '학교 신문에 쓴 기사가 있다고 말했다.'],
      ],
    },
  },
  {
    unit: 3, focus: 'Why, How 의문문', tip: 'Why에는 Because 없이 이유만 말하는 답이 더 많다. How 뒤에 오는 long, often, much를 놓치지 않는다.',
    responses: [
      ['Why was the meeting postponed?', ['The manager is out sick.', 'Until next Monday.', 'In the boardroom.'], '회의가 왜 연기되었나요? / 관리자가 아파서 안 나왔어요.', 'Because가 없어도 이유를 말하면 정답이다. 연기된 날짜를 말한 보기는 함정이다.'],
      ['How long will the presentation take?', ['About half an hour.', 'It is two meters long.', 'He took the train.'], '발표는 얼마나 걸리나요? / 30분 정도요.', 'How long ~ take는 걸리는 시간을 묻는다. 길이를 말한 보기는 long의 다른 뜻을 이용한 함정이다.'],
      ['How do I turn on this projector?', ['Press the red button.', 'Turn left at the corner.', 'It was a good project.'], '이 프로젝터는 어떻게 켜나요? / 빨간 버튼을 누르세요.', 'How do I는 방법을 묻는다. turn과 project가 소리로 반복된 보기는 오답이다.'],
    ],
    set: {
      kind: 'talk', title: '회의 안내',
      lines: [['W', 'Good morning, everyone. Before we begin, I have a quick change to announce. Our weekly meeting will move from Monday to Tuesday, starting next week. Several people on the sales team are at client sites on Mondays, so this will let everyone attend. The time will stay the same. Please update your calendar today, and tell me if you have a conflict.']],
      ko: '안녕하세요, 여러분. 시작하기 전에 짧게 변경 사항을 알려 드립니다. 다음 주부터 주간 회의가 월요일에서 화요일로 바뀝니다. 영업팀 몇 분이 월요일마다 고객사에 나가 계셔서, 이렇게 하면 모두 참석할 수 있습니다. 시간은 그대로입니다. 오늘 일정표를 수정해 주시고, 겹치는 일정이 있으면 저에게 알려 주세요.',
      questions: [
        ['What is being announced?', ['A change of meeting day', 'A new sales manager', 'A client visit', 'A longer lunch break'], '주간 회의가 월요일에서 화요일로 바뀐다는 내용이다.'],
        ['Why is the change being made?', ['Some employees are away on Mondays.', 'The room is too small.', 'A client requested it.', 'The office closes early.'], '영업팀 몇 명이 월요일마다 고객사에 나가 있기 때문이다.'],
        ['What are listeners asked to do today?', ['Update their calendars', 'Call their clients', 'Submit a sales report', 'Reserve a room'], '"Please update your calendar today"가 근거이다.'],
      ],
    },
  },
  {
    unit: 4, focus: 'Yes/No 의문문', tip: 'Yes, No를 생략하고 바로 내용을 말하는 답이 많다. 뒤에 붙은 설명이 질문과 맞는지 끝까지 듣는다.',
    responses: [
      ['Did you keep the receipt?', ['It is in my wallet.', 'I will receive it tomorrow.', 'Yes, it is a nice jacket.'], '영수증을 보관했나요? / 지갑 안에 있어요.', 'Yes를 생략하고 위치를 말해 "보관했다"는 뜻을 전했다. Yes로 시작해도 내용이 엉뚱하면 오답이다.'],
      ['Is this seat taken?', ['No, please sit down.', 'I took the bus.', 'Yes, it is on sale.'], '여기 자리 있나요? / 아니요, 앉으세요.', 'taken은 "이미 차지된"이라는 뜻이다. took을 넣은 보기는 소리 함정이다.'],
      ['Have you spoken to the customer yet?', ['I left her a message.', 'She speaks French.', 'Yes, it is custom made.'], '그 고객과 통화하셨나요? / 메시지를 남겨 뒀어요.', '아직 통화는 못 했다는 뜻을 돌려 말한 답이다.'],
    ],
    set: {
      kind: 'conversation', title: '환불 요청',
      lines: [['W', 'Hi, I bought this kettle here last week, but it stopped working after two days.'], ['M', 'I am sorry to hear that. Do you have your receipt?'], ['W', 'Yes, here it is. I would rather have a new one than get my money back.'], ['M', 'Sure. We are out of the white ones, but I can give you the same model in black.']],
      ko: '여: 안녕하세요, 지난주에 여기서 이 주전자를 샀는데 이틀 만에 작동을 멈췄어요.\n남: 죄송합니다. 영수증 있으신가요?\n여: 네, 여기요. 환불보다는 새것으로 받고 싶어요.\n남: 알겠습니다. 흰색은 다 나갔지만 같은 모델 검은색으로 드릴 수 있어요.',
      questions: [
        ['What is the problem?', ['A product does not work.', 'A receipt was lost.', 'A price was wrong.', 'A delivery was late.'], '주전자가 이틀 만에 작동을 멈췄다고 했다.'],
        ['What does the woman want?', ['A replacement', 'A refund', 'A repair', 'A discount'], '돈을 돌려받기보다 새것을 원한다고 했으므로 교체를 원한다.'],
        ['What does the man offer?', ['The same model in another color', 'A more expensive model', 'Free delivery', 'A gift card'], '흰색이 없어 같은 모델의 검은색을 제안했다.'],
      ],
    },
  },
  {
    unit: 5, focus: '제안과 요청문', tip: 'Why don\'t we, Could you, Would you like은 이유나 능력을 묻는 말이 아니다. 수락, 거절, 대안 중 하나가 답이다.',
    responses: [
      ['Could you help me carry these boxes?', ['Sure, just a moment.', 'The box office is closed.', 'Yes, I carried them yesterday.'], '이 상자들 옮기는 것 좀 도와주실래요? / 네, 잠시만요.', '부탁에는 Sure, Of course 같은 수락이 답이 된다. box office는 소리 함정이다.'],
      ['Why don\'t we check the inventory first?', ['That is a good idea.', 'Because it was late.', 'I paid by check.'], '재고부터 확인하는 게 어때요? / 좋은 생각이에요.', 'Why don\'t we는 이유가 아니라 제안이다. Because로 시작한 보기에 속지 않는다.'],
      ['Would you like me to call the courier?', ['I already did, thanks.', 'It is called a carrier.', 'He looks like my brother.'], '제가 택배 기사에게 전화할까요? / 제가 이미 했어요, 고마워요.', '이미 했다는 말로 제안을 정중히 거절했다.'],
    ],
    set: {
      kind: 'talk', title: '배송 지연 음성 메시지',
      lines: [['M', 'Hello, this message is for Ms. Ortiz. This is Glen from Harbor Furniture. The bookcase you ordered has arrived at our warehouse, but one of the shelves was damaged on the way. We have asked the factory for a new shelf, and it should be here by Thursday. If you would like, we can bring you the rest tomorrow and the shelf later. Please call me back at this number and tell me which you prefer.']],
      ko: '안녕하세요, 오르티스 씨께 드리는 메시지입니다. 하버 가구의 글렌입니다. 주문하신 책장이 저희 창고에 도착했는데, 운송 중에 선반 하나가 파손되었습니다. 공장에 새 선반을 요청했고 목요일까지는 올 것 같습니다. 원하시면 나머지를 내일 먼저 가져다드리고 선반은 나중에 드릴 수 있습니다. 이 번호로 전화 주셔서 어느 쪽이 좋으신지 알려 주세요.',
      questions: [
        ['What is the problem?', ['A shelf was damaged.', 'An address was wrong.', 'A payment failed.', 'A warehouse is closed.'], '운송 중 선반 하나가 파손되었다고 했다.'],
        ['When will the new part probably arrive?', ['By Thursday', 'This afternoon', 'Tomorrow', 'Next month'], '새 선반은 목요일까지 올 것이라고 했다. 내일은 나머지를 먼저 배송할 수 있는 날이다.'],
        ['What is Ms. Ortiz asked to do?', ['Return a phone call', 'Visit a factory', 'Send a photo', 'Pay a fee'], '전화해서 원하는 쪽을 알려 달라고 했다.'],
      ],
    },
  },
  {
    unit: 6, focus: '선택 의문문', tip: 'A or B에는 둘 중 하나, 둘 다 좋다, 둘 다 아니다가 모두 답이 될 수 있다. Yes나 No는 거의 오답이다.',
    responses: [
      ['Would you prefer a window or an aisle seat?', ['Either is fine with me.', 'Yes, I would.', 'The window is open.'], '창가 좌석과 통로 좌석 중 어느 쪽이 좋으세요? / 어느 쪽이든 괜찮아요.', 'Either is fine은 선택 의문문의 대표적인 정답이다.'],
      ['Are you flying or taking the train?', ['The train is cheaper.', 'Yes, on Friday.', 'It was a long flight.'], '비행기로 가세요, 기차로 가세요? / 기차가 더 싸요.', '기차가 싸다는 말로 기차를 골랐음을 돌려 말했다.'],
      ['Should we meet at the airport or at the hotel?', ['Let us meet at the hotel.', 'No, we have never met.', 'She works at the airport.'], '공항에서 만날까요, 호텔에서 만날까요? / 호텔에서 만나요.', '둘 중 하나를 고른 답이다. met과 airport는 소리로 유혹하는 단어이다.'],
    ],
    set: {
      kind: 'talk', title: '공항 안내 방송',
      lines: [['W', 'Attention, passengers on Flight 280 to Osaka. Because of strong winds, your flight will now depart at four forty instead of three fifteen. Your gate has also changed. Please go to Gate 22, which is next to the bookstore. We are offering a free drink at the cafe near the gate. Just show your boarding pass at the counter. We apologize for the delay.']],
      ko: '오사카행 280편 승객 여러분께 알려 드립니다. 강풍 때문에 항공편이 3시 15분이 아니라 4시 40분에 출발합니다. 탑승구도 변경되었습니다. 서점 옆 22번 탑승구로 가 주십시오. 탑승구 근처 카페에서 무료 음료를 드립니다. 계산대에서 탑승권을 보여 주시면 됩니다. 지연되어 죄송합니다.',
      questions: [
        ['Why is the flight delayed?', ['Bad weather', 'A mechanical problem', 'A missing passenger', 'A crowded runway'], '강풍 때문이라고 했다.'],
        ['What time will the flight leave?', ['4:40', '3:15', '2:22', '2:80'], '3시 15분에서 4시 40분으로 바뀌었다. 원래 시간을 고르지 않도록 주의한다.'],
        ['How can passengers get a free drink?', ['By showing a boarding pass', 'By visiting the bookstore', 'By filling out a form', 'By calling the airline'], '계산대에서 탑승권을 보여 주면 된다고 했다.'],
      ],
    },
  },
  {
    unit: 7, focus: '부가 의문문과 부정 의문문', tip: 'Isn\'t it, Didn\'t you가 붙어도 겁내지 않는다. 사실이면 Yes, 아니면 No로 생각하면 된다.',
    responses: [
      ['You made a reservation, didn\'t you?', ['Yes, for six people.', 'It was made in Italy.', 'I reserve the right.'], '예약하셨죠? / 네, 여섯 명으로요.', '예약했으면 Yes이다. made와 reserve는 소리 함정이다.'],
      ['Isn\'t the restaurant open on Sundays?', ['No, only on weekdays.', 'Yes, I ate already.', 'The door is over there.'], '그 식당은 일요일에 열지 않나요? / 네, 평일에만 열어요.', '열지 않으면 No이다. 우리말로는 "네"가 되므로 헷갈리기 쉽다.'],
      ['The soup is a little salty, isn\'t it?', ['I think it tastes fine.', 'The sale ends today.', 'A bowl and a spoon.'], '수프가 조금 짜죠? / 저는 괜찮은 것 같은데요.', 'No를 말하지 않고 자기 의견으로 반대한 답이다.'],
    ],
    set: {
      kind: 'conversation', title: '호텔 체크인',
      lines: [['M', 'Good evening. I have a reservation under the name Fischer.'], ['W', 'Welcome, Mr. Fischer. You booked a standard room, but we have a suite available tonight at no extra cost.'], ['M', 'That is wonderful. Is breakfast included?'], ['W', 'Yes, it is served on the second floor from seven to ten. Would you like me to have your bags sent up?']],
      ko: '남: 안녕하세요. 피셔라는 이름으로 예약했습니다.\n여: 어서 오세요, 피셔 씨. 일반실을 예약하셨는데, 오늘 밤은 추가 요금 없이 스위트룸을 드릴 수 있어요.\n남: 정말 좋네요. 조식은 포함인가요?\n여: 네, 2층에서 7시부터 10시까지 제공됩니다. 가방을 방으로 올려 드릴까요?',
      questions: [
        ['Where does the conversation take place?', ['At a hotel', 'At an airport', 'At a restaurant', 'At a clothing store'], '예약, 일반실, 스위트룸이라는 말에서 호텔임을 알 수 있다.'],
        ['What does the woman offer the man?', ['A better room for free', 'A discount on breakfast', 'A later checkout', 'A ride to the station'], '추가 요금 없이 스위트룸을 주겠다고 했다.'],
        ['What time does breakfast end?', ['At ten', 'At seven', 'At two', 'At eleven'], '7시부터 10시까지라고 했다. 2는 층수이다.'],
      ],
    },
  },
  {
    unit: 8, focus: '평서문', tip: '질문이 아닌 문장에는 맞장구, 해결책, 되묻기가 답이 된다. 말한 사람이 왜 그 말을 했는지 생각한다.',
    responses: [
      ['I can\'t find the invoice from last month.', ['Try the blue folder.', 'It was a good month.', 'Yes, I found him.'], '지난달 청구서를 못 찾겠어요. / 파란 서류철을 찾아보세요.', '문제를 말하면 해결책이 답이 된다.'],
      ['The accountant will be here at two.', ['Then I will get the files ready.', 'I counted twenty.', 'No, for two people.'], '회계사가 2시에 올 거예요. / 그럼 서류를 준비해 둘게요.', '정보를 듣고 다음 행동을 말한 답이다. counted는 accountant와 소리가 비슷한 함정이다.'],
      ['Our electricity bill went up again.', ['Maybe we should turn off more lights.', 'Bill is on the phone.', 'Yes, I went up the stairs.'], '전기 요금이 또 올랐어요. / 불을 더 꺼야 할까 봐요.', 'bill이 사람 이름으로, went up이 "올라가다"로 바뀐 보기는 함정이다.'],
    ],
    set: {
      kind: 'conversation', title: '출장비 정산',
      lines: [['W', 'Leo, I just looked at your travel report. One of the receipts is missing.'], ['M', 'Really? Which one?'], ['W', 'The taxi from the airport on the ninth. Without it, we cannot pay you back for that ride.'], ['M', 'I paid with a card, so I can print the record from my bank. I will send it to you before lunch.']],
      ko: '여: 리오, 방금 출장 보고서를 봤는데 영수증 하나가 빠졌어요.\n남: 정말요? 어떤 거요?\n여: 9일에 공항에서 탄 택시요. 그게 없으면 그 비용은 돌려드릴 수 없어요.\n남: 카드로 냈으니까 은행 기록을 출력할 수 있어요. 점심 전에 보내 드릴게요.',
      questions: [
        ['What are the speakers mainly discussing?', ['A missing receipt', 'A late flight', 'A new taxi company', 'A bank loan'], '출장 보고서에서 택시 영수증이 빠진 일을 이야기한다.'],
        ['What did the man do on the ninth?', ['He took a taxi.', 'He visited a bank.', 'He bought a printer.', 'He wrote a report.'], '9일에 공항에서 탄 택시라고 했다.'],
        ['What will the man send?', ['A payment record', 'A new report', 'A plane ticket', 'A credit card'], '은행 결제 기록을 출력해 보내겠다고 했다.'],
      ],
    },
  },
  {
    unit: 9, focus: '돌려 말하는 답', tip: '정답이 질문에 바로 답하지 않는 문제이다. "모른다", "다른 사람에게 물어봐라", "아직 안 정해졌다"가 자주 정답이다.',
    responses: [
      ['When will the renovation be finished?', ['You should ask the contractor.', 'On the fifth floor.', 'A new kitchen.'], '보수 공사는 언제 끝나나요? / 시공사에 물어보세요.', '모른다는 뜻을 다른 사람에게 물어보라는 말로 바꾸었다.'],
      ['Who is going to fix the leak?', ['It has already been taken care of.', 'Last week, I think.', 'Fifty dollars.'], '누수는 누가 고치나요? / 이미 해결됐어요.', '사람을 말하지 않았지만 고칠 필요가 없다는 정보를 준 답이다.'],
      ['Where will the new office be?', ['They have not decided yet.', 'At nine every day.', 'It is an official letter.'], '새 사무실은 어디로 가나요? / 아직 안 정해졌어요.', '"아직 결정되지 않았다"는 어떤 의문사에도 답이 될 수 있다.'],
    ],
    set: {
      kind: 'conversation', title: '사무실 임대',
      lines: [['M', 'This is the last space I wanted to show you. It is smaller, but it is right next to the subway.'], ['W', 'I like the location. How much is the rent?'], ['M', 'It is nine hundred a month, and that includes water and electricity.'], ['W', 'That fits our budget. I would like my business partner to see it before we sign anything.']],
      ko: '남: 마지막으로 보여 드리고 싶었던 공간이에요. 더 작지만 지하철 바로 옆입니다.\n여: 위치가 마음에 드네요. 임대료는 얼마인가요?\n남: 한 달에 900이고 수도와 전기가 포함돼요.\n여: 예산에 맞네요. 계약하기 전에 동업자에게도 보여 주고 싶어요.',
      questions: [
        ['Who most likely is the man?', ['A real estate agent', 'A subway worker', 'An electrician', 'A bank clerk'], '공간을 보여 주고 임대료를 설명하므로 부동산 중개인이다.'],
        ['What does the woman like about the space?', ['Its location', 'Its size', 'Its view', 'Its furniture'], '"I like the location"이라고 했다. 크기는 다른 곳보다 작다.'],
        ['What does the woman want to do before signing?', ['Show the space to her partner', 'Ask for a lower price', 'Measure the rooms', 'Check the water'], '계약 전에 동업자가 보기를 원한다고 했다.'],
      ],
    },
  },
  {
    unit: 10, focus: '비슷한 소리 함정', tip: '질문에서 들은 단어와 똑같거나 비슷한 소리가 보기에 나오면 일단 의심한다.',
    responses: [
      ['Have the brochures been printed?', ['They will be ready tomorrow.', 'The printer is on sale.', 'She bought a brooch.'], '안내 책자는 인쇄됐나요? / 내일 준비될 거예요.', 'printer와 brooch는 printed와 brochure를 흉내 낸 소리 함정이다.'],
      ['Who wrote this article?', ['A reporter named Dean Cole.', 'Turn right at the light.', 'It is an art museum.'], '이 기사는 누가 썼나요? / 딘 콜이라는 기자요.', 'wrote와 right, article과 art가 비슷하게 들린다.'],
      ['Do you subscribe to any magazines?', ['Just one, about cooking.', 'I can describe it.', 'The store is on Main Street.'], '구독하는 잡지가 있나요? / 요리 잡지 하나만요.', 'describe는 subscribe와 소리가 비슷한 함정이다.'],
    ],
    set: {
      kind: 'talk', title: '라디오 광고',
      lines: [['M', 'Are you tired of the same old lunch? Visit Green Bowl, the new salad shop on Pine Street. Everything is made from vegetables grown on local farms. This week only, students can buy one bowl and get a second one free. Just bring your student card. We are open every day except Sunday. Green Bowl. Fresh food, fast.']],
      ko: '늘 똑같은 점심이 지겨우신가요? 파인 거리에 새로 생긴 샐러드 가게 그린 볼로 오세요. 모든 음식은 지역 농장에서 기른 채소로 만듭니다. 이번 주에만 학생은 한 그릇을 사면 한 그릇을 더 드립니다. 학생증만 가져오세요. 일요일을 빼고 매일 엽니다. 그린 볼. 신선한 음식을 빠르게.',
      questions: [
        ['What is being advertised?', ['A salad shop', 'A farm tour', 'A cooking class', 'A grocery delivery service'], '새로 생긴 샐러드 가게 광고이다.'],
        ['Who can get the special offer?', ['Students', 'Farmers', 'Senior citizens', 'New employees'], '학생증을 가져온 학생이 대상이다.'],
        ['When is the business closed?', ['On Sunday', 'On Monday', 'On Saturday', 'Every evening'], '일요일을 빼고 매일 연다고 했다.'],
      ],
    },
  },
  {
    unit: 11, focus: '화자의 의도 파악', tip: '문장 뜻보다 상황을 본다. 바로 앞에서 상대가 무슨 말을 했는지가 단서이다.',
    responses: [
      ['Are you coming to the workshop this weekend?', ['My sister is getting married.', 'It comes with a case.', 'The shop is closed.'], '이번 주말 워크숍에 오세요? / 여동생이 결혼해요.', '결혼식이 있어서 못 간다는 뜻을 이유만으로 전했다.'],
      ['Do we have enough chairs for the seminar?', ['Only thirty people signed up.', 'He is the chairman.', 'Yes, it was enough food.'], '세미나에 의자가 충분한가요? / 서른 명만 신청했어요.', '인원이 적으니 충분하다는 뜻이다.'],
      ['Can I still buy a ticket at the door?', ['The show sold out last night.', 'The door is blue.', 'I bought it for him.'], '현장에서 아직 표를 살 수 있나요? / 어젯밤에 매진됐어요.', '매진되었으므로 살 수 없다는 뜻이다.'],
    ],
    set: {
      kind: 'conversation', title: '행사 준비',
      lines: [['W', 'The anniversary party is next Friday, and we still do not have a band.'], ['M', 'My cousin plays in a jazz group. They performed at the city festival last month.'], ['W', 'That sounds perfect. Do you think they are free that night?'], ['M', 'I will call him right now. By the way, did you order the cake?'], ['W', 'It is on my list for this afternoon.']],
      ko: '여: 기념 파티가 다음 주 금요일인데 아직 밴드가 없어요.\n남: 제 사촌이 재즈 그룹에서 연주해요. 지난달 시 축제에서 공연했어요.\n여: 딱 좋네요. 그날 밤에 시간이 될까요?\n남: 지금 바로 전화해 볼게요. 그런데 케이크는 주문했어요?\n여: 오늘 오후에 할 일 목록에 있어요.',
      questions: [
        ['What are the speakers planning?', ['A party', 'A city festival', 'A concert tour', 'A cooking contest'], '다음 주 금요일 기념 파티를 준비하고 있다.'],
        ['What will the man do next?', ['Make a phone call', 'Order a cake', 'Play music', 'Write a list'], '사촌에게 지금 바로 전화하겠다고 했다.'],
        ['What does the woman mean when she says, "It is on my list for this afternoon"?', ['She has not ordered the cake yet.', 'She forgot about the party.', 'She does not want a cake.', 'She already paid for the cake.'], '케이크를 주문했냐는 질문에 오후에 할 일이라고 답했으므로 아직 주문하지 않았다는 뜻이다.'],
      ],
    },
  },
  {
    unit: 12, focus: '문제 상황과 해결책', tip: '대화에서 but, unfortunately, actually 뒤에 문제의 핵심이 나온다.',
    responses: [
      ['This machine keeps making a strange noise.', ['I will ask the technician to look at it.', 'No, I made it myself.', 'The boys are outside.'], '이 기계에서 계속 이상한 소리가 나요. / 기술자에게 봐 달라고 할게요.', '문제를 들었으므로 해결책을 말한 보기가 맞다. noise와 boys는 소리 함정이다.'],
      ['How often is the equipment inspected?', ['Twice a year.', 'By a safety officer.', 'It is quite expensive.'], '장비는 얼마나 자주 점검하나요? / 1년에 두 번요.', 'How often은 빈도를 묻는다.'],
      ['Shouldn\'t we test the new model first?', ['The lab is doing that now.', 'She is a fashion model.', 'I passed the test.'], '새 모델을 먼저 시험해야 하지 않나요? / 연구실에서 지금 하고 있어요.', '이미 진행 중이라고 알려 준 답이다. model과 test의 다른 뜻을 조심한다.'],
    ],
    set: {
      kind: 'talk', title: '공장 견학 안내',
      lines: [['W', 'Welcome to the Kellan bicycle factory. My name is Rosa, and I will be your guide. First, we will see how the frames are made, and then we will visit the paint room. Unfortunately, the testing area is closed today because new machines are being installed. At the end of the tour, you can design your own bell to take home. Please wear your safety glasses at all times.']],
      ko: '켈런 자전거 공장에 오신 것을 환영합니다. 저는 안내를 맡은 로사입니다. 먼저 프레임이 만들어지는 과정을 보고, 그다음 도색실로 가겠습니다. 아쉽게도 새 기계를 설치하고 있어서 시험 구역은 오늘 닫혀 있습니다. 견학이 끝나면 나만의 벨을 디자인해서 가져가실 수 있습니다. 보호 안경은 항상 착용해 주세요.',
      questions: [
        ['What is made at the factory?', ['Bicycles', 'Glasses', 'Paint', 'Doorbells'], '자전거 공장이라고 소개했다.'],
        ['Why is one area closed?', ['New machines are being installed.', 'It is being painted.', 'It is a holiday.', 'There was an accident.'], '시험 구역은 새 기계 설치 때문에 닫혀 있다.'],
        ['What can visitors do at the end of the tour?', ['Design a bell', 'Ride a bicycle', 'Buy safety glasses', 'Meet the owner'], '나만의 벨을 디자인해 가져갈 수 있다고 했다.'],
      ],
    },
  },
  {
    unit: 13, focus: '숫자와 조건 듣기', tip: '숫자가 두 개 나오면 하나는 함정이다. 바뀌기 전과 후를 구분해 메모한다.',
    responses: [
      ['How much does it cost to renew the license?', ['Twenty dollars, if you do it online.', 'For two more years.', 'I lost my license.'], '면허증을 갱신하는 데 얼마인가요? / 온라인으로 하면 20달러예요.', 'How much는 가격을 묻는다. 기간을 말한 보기는 How long에 대한 답이다.'],
      ['When does the contract expire?', ['At the end of the year.', 'An expert in law.', 'With a new partner.'], '계약은 언제 만료되나요? / 연말에요.', 'expert는 expire와 소리가 비슷한 함정이다.'],
      ['How many copies do you need?', ['One for each person here.', 'Coffee with milk, please.', 'At the copy shop.'], '몇 부가 필요하세요? / 여기 계신 분마다 한 부씩요.', '숫자를 직접 말하지 않고 사람 수만큼이라고 답했다. coffee는 소리 함정이다.'],
    ],
    set: {
      kind: 'talk', title: '헬스장 규정 안내',
      lines: [['M', 'Thank you for calling Riverside Gym. Starting June first, our opening hours will change. On weekdays, we will open at six instead of seven. Weekend hours will stay the same. Also, all members must show their new card at the door. If you do not have one yet, please pick it up at the front desk. It is free until June fifteenth. After that, there will be a five dollar fee.']],
      ko: '리버사이드 헬스장에 전화 주셔서 감사합니다. 6월 1일부터 운영 시간이 바뀝니다. 평일에는 7시가 아니라 6시에 엽니다. 주말 시간은 그대로입니다. 또한 모든 회원은 입구에서 새 카드를 보여 주셔야 합니다. 아직 없으시면 프런트에서 받아 가세요. 6월 15일까지는 무료이고, 그 뒤에는 5달러의 요금이 있습니다.',
      questions: [
        ['What time will the gym open on weekdays in June?', ['At six', 'At seven', 'At five', 'At fifteen past one'], '7시가 아니라 6시에 연다고 했다. 7시는 바뀌기 전 시간이다.'],
        ['What must members do?', ['Show a new card', 'Pay a monthly fee', 'Sign a contract', 'Bring a towel'], '입구에서 새 카드를 보여야 한다고 했다.'],
        ['What will happen after June 15?', ['A card will cost money.', 'The gym will close.', 'Weekend hours will change.', 'Classes will be free.'], '15일까지는 무료이고 그 뒤에는 5달러를 받는다.'],
      ],
    },
  },
  {
    unit: 14, focus: '실전 종합', tip: '문제를 먼저 읽고 들을 내용을 정한 다음 듣는다. 놓친 문제는 바로 버리고 다음 문제로 간다.',
    responses: [
      ['Who will replace Mr. Grant when he retires?', ['The board will announce it on Monday.', 'He is very tired.', 'We replaced the carpet.'], '그랜트 씨가 은퇴하면 누가 후임이 되나요? / 이사회가 월요일에 발표할 거예요.', '아직 모른다는 뜻을 돌려 말했다. tired는 retires와 소리가 비슷하다.'],
      ['Our sales were higher than expected, weren\'t they?', ['Yes, by almost ten percent.', 'The shelf is too high.', 'I expect him at noon.'], '매출이 예상보다 높았죠? / 네, 거의 10퍼센트요.', '사실이므로 Yes로 답하고 수치를 덧붙였다.'],
      ['Why don\'t you delegate some of this work?', ['Everyone else is busy too.', 'Because I walked here.', 'It is a delicate glass.'], '이 일을 좀 나눠 맡기는 게 어때요? / 다른 사람들도 다 바빠요.', '제안을 거절하는 이유를 말한 답이다. delicate는 소리 함정이다.'],
    ],
    set: {
      kind: 'conversation', title: '합병 소식',
      lines: [['W', 'Did you read the e-mail about the merger with Nolan Foods?'], ['M', 'Yes. I was surprised, but I think it will help us reach more stores.'], ['W', 'I agree. I am a little worried about the move, though. Our team may go to their building.'], ['M', 'There is a meeting about that tomorrow at three. We can ask questions there.'], ['W', 'Good. I will write mine down tonight.']],
      ko: '여: 놀런 식품과의 합병에 관한 이메일 읽었어요?\n남: 네. 놀랐지만 더 많은 매장에 들어가는 데 도움이 될 것 같아요.\n여: 저도 그렇게 생각해요. 그런데 이사가 조금 걱정돼요. 우리 팀이 그쪽 건물로 갈지도 몰라요.\n남: 내일 3시에 그 문제로 회의가 있어요. 거기서 질문할 수 있어요.\n여: 좋네요. 오늘 밤에 질문을 적어 둘게요.',
      questions: [
        ['What are the speakers discussing?', ['A company merger', 'A store opening', 'A job interview', 'A lunch menu'], '놀런 식품과의 합병 이메일을 이야기한다.'],
        ['What is the woman worried about?', ['Moving to another building', 'Losing her e-mail', 'Working on weekends', 'Raising prices'], '팀이 상대 회사 건물로 옮길 수 있다며 걱정했다.'],
        ['What will the woman do tonight?', ['Prepare questions', 'Attend a meeting', 'Visit a store', 'Pack her desk'], '오늘 밤 질문을 적어 두겠다고 했다. 회의는 내일이다.'],
      ],
    },
  },
];
