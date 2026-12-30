/**
 * Part 4형 담화 24개, 문제 72개. 모두 이 프로젝트에서 새로 썼다.
 * questions: [유형, 질문, [정답, 오답 3개], 해설]. text를 그대로 읽은 음성이 public/audio/part4에 있다.
 */
module.exports = [
  {
    title: '치과 예약 변경', kind: '전화 메시지', speaker: 'F',
    text: `Hello, this is Karen from Bright Smile Dental. I'm calling about your appointment with Dr. Lee this Thursday at two. Unfortunately, Dr. Lee has to attend a conference that day, so we need to find another time for you. She has openings on Friday morning and all day next Monday. If you prefer to keep Thursday, Dr. Grant can see you instead. Please call us back before five o'clock today to let us know which option you prefer. And one more thing. Our parking lot is being repaved this week, so please park across the street at the library.`,
    ko: '브라이트 스마일 치과의 캐런입니다. 이번 주 목요일 2시 이 선생님 진료 예약 때문에 전화드렸습니다. 아쉽게도 이 선생님이 그날 학회에 가셔서 다른 시간을 잡아야 합니다. 금요일 오전과 다음 주 월요일 종일 가능합니다. 목요일이 좋으시면 그랜트 선생님이 대신 봐 드릴 수 있습니다. 어느 쪽이 좋은지 오늘 5시 전에 전화 주세요. 그리고 이번 주에는 주차장을 다시 포장하고 있으니 길 건너 도서관에 주차해 주세요.',
    questions: [
      ['주제·목적', 'Why is the speaker calling?', ['To reschedule an appointment', 'To confirm a payment', 'To announce a new service', 'To offer a job'], 'Dr. Lee가 학회에 가야 해서 "find another time"이 필요하다고 했다.'],
      ['세부 사항', 'What does the speaker say about Dr. Grant?', ['Dr. Grant is available on Thursday.', 'Dr. Grant is attending a conference.', 'Dr. Grant works at the library.', 'Dr. Grant is retiring soon.'], '목요일을 유지하고 싶으면 Dr. Grant가 대신 볼 수 있다고 했다. 학회에 가는 사람은 Dr. Lee이다.'],
      ['세부 사항', 'What does the speaker recommend doing this week?', ['Parking at the library', 'Arriving early', 'Taking a bus', 'Using the back door'], '주차장을 다시 포장하고 있어 길 건너 도서관에 주차하라고 했다.'],
    ],
  },
  {
    title: '매장 마감 세일', kind: '안내 방송', speaker: 'M',
    text: `Attention, shoppers. Thank you for visiting Harper's Home Store. We'd like to remind you that our summer clearance sale ends tonight. All outdoor furniture is forty percent off, and every item in the kitchen section is half price. If you are a member of our rewards program, show your card at the register for an extra five percent off. Not a member yet? It takes only two minutes to sign up at the customer service desk near the main entrance. The store will be closing in thirty minutes, so please bring your final purchases to the registers now.`,
    ko: '고객 여러분, 하퍼스 홈 스토어를 찾아 주셔서 감사합니다. 여름 재고 정리 할인이 오늘 밤 끝납니다. 야외 가구는 모두 40% 할인이고 주방 용품은 모두 반값입니다. 적립 회원이시면 계산대에서 카드를 보여 주시고 5% 추가 할인을 받으세요. 아직 회원이 아니신가요? 정문 근처 고객 서비스 창구에서 2분이면 가입할 수 있습니다. 매장은 30분 뒤에 문을 닫으니 지금 계산대로 와 주세요.',
    questions: [
      ['세부 사항', 'What is half price today?', ['Kitchen items', 'Outdoor furniture', 'Garden tools', 'Summer clothing'], '"every item in the kitchen section is half price"라고 했다. 야외 가구는 40% 할인이다.'],
      ['세부 사항', 'How can listeners receive an extra discount?', ['By showing a membership card', 'By spending a certain amount', 'By shopping online', 'By completing a survey'], '적립 회원 카드를 계산대에서 보여 주면 5%를 더 할인해 준다.'],
      ['다음 행동', 'What are listeners asked to do now?', ['Go to the registers', 'Visit the second floor', 'Leave their bags', 'Move their cars'], '30분 뒤에 닫으니 "bring your final purchases to the registers now"라고 했다.'],
    ],
  },
  {
    title: '비행기 탑승구 변경', kind: '공항 방송', speaker: 'F',
    text: `Good afternoon, passengers on Skyline Airways flight 482 to Vancouver. Your departure gate has been changed from gate twelve to gate thirty. Gate thirty is in the next terminal, so please allow about fifteen minutes to walk there. We will begin boarding at three twenty, starting with passengers who need extra assistance and families with small children. Because this flight is completely full, we are looking for volunteers to check their carry-on bags free of charge. If you are interested, please speak to a staff member at the gate. We apologize for the inconvenience, and thank you for your cooperation.`,
    ko: '밴쿠버행 스카이라인 항공 482편 승객 여러분, 탑승구가 12번에서 30번으로 바뀌었습니다. 30번 탑승구는 옆 터미널에 있으니 걸어가는 데 15분 정도 잡아 주세요. 탑승은 3시 20분에 도움이 필요한 승객과 어린아이를 동반한 가족부터 시작합니다. 이 항공편은 만석이어서 기내 가방을 무료로 부쳐 주실 분을 찾고 있습니다. 원하시면 탑승구 직원에게 말씀해 주세요. 불편을 드려 죄송하며 협조해 주셔서 감사합니다.',
    questions: [
      ['주제·목적', 'What is the main purpose of the announcement?', ['To report a gate change', 'To cancel a flight', 'To describe a meal service', 'To introduce a crew'], '첫머리에서 탑승구가 12번에서 30번으로 바뀌었다고 알린다.'],
      ['세부 사항', 'Who will board first?', ['Families with small children', 'First-class passengers', 'Airline employees', 'Passengers in the back rows'], '도움이 필요한 승객과 어린아이가 있는 가족부터 탑승한다.'],
      ['세부 사항', 'What can volunteers do?', ['Check a bag for free', 'Take a later flight', 'Move to another seat', 'Receive a meal voucher'], '만석이라 기내 가방을 무료로 부칠 사람을 찾는다. 다음 항공편을 타 달라는 말은 없었다.'],
    ],
  },
  {
    title: '도심 도로 공사', kind: '교통 방송', speaker: 'M',
    text: `This is Tom Reyes with your morning traffic report. Drivers heading downtown should expect long delays on River Road. Repair work on the bridge started last night, and only one lane is open in each direction. The city expects the work to continue until the end of next week. If you can, take Highway Nine instead. It's moving well this morning. You may also want to leave the car at home. The city is offering free bus rides on all downtown routes while the bridge is being repaired. Coming up next, Lisa will tell you whether you need an umbrella today.`,
    ko: '아침 교통 정보의 톰 레예스입니다. 시내로 가시는 운전자는 리버 로드에서 오래 밀릴 것을 예상하셔야 합니다. 어젯밤 다리 보수 공사가 시작되어 방향마다 한 차로만 열려 있습니다. 시에서는 다음 주말까지 공사가 이어질 것으로 봅니다. 가능하면 9번 고속도로를 이용하세요. 오늘 아침은 잘 뚫립니다. 차를 집에 두는 것도 좋습니다. 다리를 고치는 동안 시내 모든 노선의 버스를 무료로 운행합니다. 이어서 리사가 오늘 우산이 필요한지 알려 드립니다.',
    questions: [
      ['세부 사항', 'What is causing the delays?', ['Bridge repairs', 'A car accident', 'Bad weather', 'A city festival'], '다리 보수 공사로 한 차로만 열려 있다고 했다.'],
      ['세부 사항', 'What is the city offering?', ['Free bus rides', 'Discounted parking', 'A new phone app', 'Bicycle rentals'], '공사하는 동안 시내 모든 노선의 버스가 무료라고 했다.'],
      ['다음 행동', 'What will listeners most likely hear next?', ['A weather report', 'A sports update', 'A music program', 'An advertisement'], '리사가 우산이 필요한지 알려 준다고 했으므로 날씨 예보이다.'],
    ],
  },
  {
    title: '초콜릿 공장 견학', kind: '견학 안내', speaker: 'F',
    text: `Welcome to the Alden Chocolate Factory. My name is Priya, and I'll be your guide today. The tour takes about an hour, and we'll follow a cocoa bean from the storage room to the finished bar. Before we go in, please put on the hair nets and shoe covers you received at the entrance. Photography is fine in most areas, but not in the recipe lab, where our newest flavors are being developed. We'll finish in the tasting room, and I promise you won't leave hungry. Now, please check that you have everything you need, because we won't be coming back this way.`,
    ko: '올던 초콜릿 공장에 오신 것을 환영합니다. 오늘 안내를 맡은 프리야입니다. 견학은 한 시간 정도 걸리고, 카카오 콩이 창고에서 완성된 초콜릿이 되기까지 따라갑니다. 들어가기 전에 입구에서 받은 머리망과 신발 덮개를 착용해 주세요. 사진은 대부분 괜찮지만 새로운 맛을 개발하는 조리법 연구실에서는 안 됩니다. 시식실에서 끝나는데, 배고픈 채로 가시는 일은 없을 거예요. 다시 이쪽으로 오지 않으니 필요한 것을 모두 챙겼는지 확인해 주세요.',
    questions: [
      ['세부 사항', 'What must listeners do before entering?', ['Wear protective items', 'Sign a form', 'Turn off their phones', 'Wash their hands'], '머리망과 신발 덮개, 즉 보호용품을 착용하라고 했다. hair nets가 protective items로 바뀌어 나왔다.'],
      ['세부 사항', 'Where is photography not allowed?', ['In the recipe lab', 'In the storage room', 'In the tasting room', 'At the entrance'], '새로운 맛을 개발하는 recipe lab에서는 사진을 찍을 수 없다.'],
      ['의도', 'What does the speaker imply when the speaker says, "I promise you won\'t leave hungry"?', ['Visitors will be able to eat samples.', 'Lunch is included in the price.', 'The tour will be short.', 'The cafeteria has reopened.'], '시식실에서 끝난다는 말 바로 뒤에 나왔으므로 시식을 많이 할 수 있다는 뜻이다.'],
    ],
  },
  {
    title: '새 근무 일정 프로그램', kind: '회의 발췌', speaker: 'M',
    text: `Before we wrap up, I have some news about scheduling. Starting next month, we'll stop using paper time sheets and switch to an online system called ShiftPoint. You'll be able to see your hours, request days off, and trade shifts with a coworker, all from your phone. I know some of you are worried about learning another program. I was too, but it took me five minutes. The IT team will hold two short training sessions next Wednesday, one at ten and one at three. Please choose one and write your name on the list by the coffee machine before you leave today.`,
    ko: '마치기 전에 근무 일정에 관한 소식이 있습니다. 다음 달부터 종이 근무표를 쓰지 않고 시프트포인트라는 온라인 시스템으로 바꿉니다. 휴대폰으로 근무 시간을 확인하고, 휴가를 신청하고, 동료와 근무를 바꿀 수 있습니다. 새 프로그램을 배우는 게 걱정되는 분도 있을 겁니다. 저도 그랬는데 5분 걸렸습니다. IT팀이 다음 주 수요일 10시와 3시에 짧은 교육을 두 번 합니다. 하나를 골라 오늘 가기 전에 커피 머신 옆 명단에 이름을 적어 주세요.',
    questions: [
      ['주제·목적', 'What is the speaker mainly discussing?', ['A new scheduling system', 'A change in office hours', 'A company trip', 'A hiring plan'], '종이 근무표를 온라인 일정 시스템으로 바꾼다는 소식이다.'],
      ['의도', 'Why does the speaker say, "it took me five minutes"?', ['To show that a program is easy to learn', 'To explain why he was late', 'To ask for more time', 'To complain about a delay'], '새 프로그램이 걱정된다는 말에 이어 나왔으므로 배우기 쉽다고 안심시키는 말이다.'],
      ['다음 행동', 'What should listeners do before they leave?', ['Sign up for a training session', 'Return their time sheets', 'Clean the coffee machine', 'Call the IT team'], '교육 시간을 하나 골라 명단에 이름을 적으라고 했다.'],
    ],
  },
  {
    title: '여행 가방 광고', kind: '광고', speaker: 'F',
    text: `Are you tired of suitcases that break after one trip? Then it's time to meet the Atlas Carry-On. Made from recycled plastic, it is strong enough to stand on and light enough to lift with one hand. A built-in battery keeps your phone charged from check-in to landing. And if anything ever goes wrong, we'll repair or replace it at no cost for ten years. The Atlas comes in six colors and is sold only on our Web site. Order before the end of April and we'll add your initials to the handle for free. Atlas. Pack once, travel for years.`,
    ko: '한 번 여행하면 망가지는 여행 가방에 지치셨나요? 이제 아틀라스 기내용 가방을 만나 보세요. 재활용 플라스틱으로 만들어 위에 올라설 만큼 튼튼하고 한 손으로 들 만큼 가볍습니다. 내장 배터리로 탑승 수속부터 착륙까지 휴대폰을 충전할 수 있습니다. 문제가 생기면 10년 동안 무료로 수리하거나 바꿔 드립니다. 여섯 가지 색으로 나오며 저희 웹사이트에서만 판매합니다. 4월 말 전에 주문하시면 손잡이에 머리글자를 무료로 새겨 드립니다.',
    questions: [
      ['세부 사항', 'What feature of the product is mentioned?', ['It can charge a phone.', 'It can be folded flat.', 'It has a digital lock.', 'It is waterproof.'], '내장 배터리로 휴대폰을 충전할 수 있다고 했다.'],
      ['세부 사항', 'Where can the product be purchased?', ['On a Web site', 'At airports', 'In department stores', 'At travel agencies'], '"sold only on our Web site"라고 했다. only가 붙은 부분이 자주 정답이 된다.'],
      ['세부 사항', 'What will customers receive if they order by the end of April?', ['Free personalization', 'A second bag', 'Express delivery', 'A travel guide'], '손잡이에 머리글자를 새겨 주는 것을 personalization으로 바꿔 말했다.'],
    ],
  },
  {
    title: '작가 초청 강연', kind: '소개', speaker: 'M',
    text: `Good evening, and thank you for coming to the Westfield Library. Tonight we're honored to have Elena Marsh with us. Ms. Marsh worked as a nurse for twenty years before writing her first novel at the age of forty-five. That book, The Night Ward, has now been translated into eleven languages. Tonight she will read from her new novel, which won't be in stores until next month. After the reading, she'll answer your questions, and signed copies of her earlier books will be available in the lobby. Please join me in welcoming Elena Marsh.`,
    ko: '안녕하세요, 웨스트필드 도서관에 와 주셔서 감사합니다. 오늘 밤 엘레나 마시 작가를 모시게 되어 영광입니다. 마시 작가는 20년 동안 간호사로 일하다가 마흔다섯에 첫 소설을 썼습니다. 그 책 "야간 병동"은 이제 11개 언어로 번역되었습니다. 오늘은 다음 달에야 서점에 나오는 새 소설을 낭독합니다. 낭독이 끝나면 질문에 답하고, 이전 책의 서명본을 로비에서 구할 수 있습니다. 엘레나 마시 작가를 맞아 주세요.',
    questions: [
      ['세부 사항', 'What did Ms. Marsh do before becoming a writer?', ['She worked as a nurse.', 'She taught languages.', 'She managed a library.', 'She owned a bookstore.'], '"worked as a nurse for twenty years before writing"이라고 했다.'],
      ['추론', 'What is indicated about Ms. Marsh\'s new novel?', ['It has not been released yet.', 'It has been translated.', 'It is her first book.', 'It is sold in the lobby.'], '다음 달에야 서점에 나온다고 했으므로 아직 출간되지 않았다. 번역된 책은 첫 소설이다.'],
      ['다음 행동', 'What will most likely happen next?', ['Ms. Marsh will read aloud.', 'Listeners will ask questions.', 'Books will be signed.', 'Refreshments will be served.'], '소개를 마치고 작가를 맞이하는 장면이다. 낭독이 먼저이고 질문은 그다음이다.'],
    ],
  },
  {
    title: '은행 자동 응답', kind: '녹음 안내', speaker: 'F',
    text: `You have reached First Harbor Bank. Our offices are currently closed for the national holiday and will reopen on Tuesday at nine a.m. If you have lost your bank card, please press one now to speak with an agent who can block it immediately. To check your balance or recent payments, press two and enter your account number. For all other questions, you may leave a message after the tone, and we will return your call on the next business day. You can also find answers to common questions on our mobile app, which was updated last week with a live chat feature.`,
    ko: '퍼스트 하버 은행입니다. 국경일로 현재 영업하지 않으며 화요일 오전 9시에 다시 엽니다. 카드를 잃어버리셨으면 지금 1번을 눌러 바로 정지해 줄 상담원과 통화하세요. 잔액이나 최근 결제 내역을 확인하려면 2번을 누르고 계좌번호를 입력하세요. 다른 문의는 신호음 뒤에 메시지를 남기시면 다음 영업일에 전화드립니다. 지난주에 실시간 채팅 기능이 추가된 모바일 앱에서도 자주 묻는 질문의 답을 찾을 수 있습니다.',
    questions: [
      ['세부 사항', 'Why is the bank closed?', ['It is a holiday.', 'It is being renovated.', 'It is moving to a new location.', 'Its computers are not working.'], '"closed for the national holiday"라고 했다.'],
      ['세부 사항', 'Why should listeners press one?', ['To report a missing card', 'To check a balance', 'To open an account', 'To hear the message again'], '카드를 잃어버렸으면 1번을 누르라고 했다. 잔액 확인은 2번이다.'],
      ['세부 사항', 'What was recently added to the mobile app?', ['A chat function', 'A payment calendar', 'A branch map', 'A new language'], '지난주에 live chat feature가 추가되었다.'],
    ],
  },
  {
    title: '분기 판매 결과', kind: '회의 발췌', speaker: 'F',
    text: `Let's take a look at last quarter's results. Overall sales went up eight percent, which is good news. Most of that growth came from our frozen soups, especially the spicy tomato flavor. Our salad kits, on the other hand, did not do as well as we had hoped. In customer surveys, many people said the packages were too large for one person. So I'd like the design team to come up with a smaller size by the end of March. Kenji, you led the soup project last year. Could you share what worked for your team? I think we could all learn from it.`,
    ko: '지난 분기 결과를 봅시다. 전체 매출이 8% 올라 좋은 소식입니다. 성장의 대부분은 냉동 수프, 특히 매운 토마토 맛에서 나왔습니다. 반면 샐러드 키트는 기대만큼 팔리지 않았습니다. 고객 설문에서 많은 분이 1인용으로는 너무 크다고 했습니다. 그래서 디자인팀이 3월 말까지 더 작은 크기를 만들어 주면 좋겠습니다. 겐지 씨, 작년에 수프 프로젝트를 이끌었죠. 무엇이 효과가 있었는지 나눠 주시겠어요? 모두 배울 점이 있을 겁니다.',
    questions: [
      ['추론', 'What type of company does the speaker most likely work for?', ['A food company', 'A design school', 'A restaurant chain', 'A travel agency'], '냉동 수프와 샐러드 키트를 파는 회사이다.'],
      ['세부 사항', 'What problem did customers mention?', ['Packages were too big.', 'Prices were too high.', 'Flavors were too mild.', 'Delivery was slow.'], '설문에서 1인용으로 너무 크다고 했다. large가 big으로 바뀌었다.'],
      ['다음 행동', 'What will Kenji most likely do next?', ['Talk about a past project', 'Show a new design', 'Hand out a survey', 'Taste a product'], '작년에 이끈 수프 프로젝트에서 효과가 있었던 점을 말해 달라고 했다.'],
    ],
  },
  {
    title: '박물관 라디오 안내', kind: '방송', speaker: 'M',
    text: `You're listening to City Radio, and here's what's happening this weekend. The Maritime Museum will reopen on Saturday after two years of renovation. Visitors can now walk inside a full-size fishing boat and see over three hundred objects that have never been shown before. Admission is free on opening day, but there's a catch. You have to reserve a ticket online, and only a few hundred are left. The museum's director, Helen Cho, will join us in the studio in just a moment to talk about her favorite piece in the collection. Don't go away.`,
    ko: '시티 라디오에서 이번 주말 소식을 전합니다. 해양 박물관이 2년간의 보수를 마치고 토요일에 다시 문을 엽니다. 실제 크기의 어선 안을 걸어 보고, 처음 공개되는 물건 300여 점을 볼 수 있습니다. 개관일은 무료지만 조건이 있습니다. 온라인으로 표를 예약해야 하는데 몇백 장밖에 남지 않았습니다. 잠시 뒤 헬렌 조 관장이 스튜디오에 나와 가장 아끼는 소장품을 이야기합니다. 채널을 고정해 주세요.',
    questions: [
      ['주제·목적', 'What is the broadcast mainly about?', ['The reopening of a museum', 'A boat race', 'A fishing competition', 'The history of radio'], '2년간의 보수를 마치고 토요일에 다시 여는 박물관 소식이다.'],
      ['의도', 'What does the speaker mean when the speaker says, "only a few hundred are left"?', ['Listeners should reserve soon.', 'The museum is very small.', 'Some objects were sold.', 'The event was not popular.'], '예약해야 한다는 말 뒤에 표가 얼마 남지 않았다고 했으므로 서두르라는 뜻이다.'],
      ['다음 행동', 'What will listeners hear next?', ['An interview', 'A song', 'A news report', 'A traffic update'], '관장이 곧 스튜디오에 나와 이야기한다고 했으므로 인터뷰이다.'],
    ],
  },
  {
    title: '사무실 이사 안내', kind: '공지', speaker: 'M',
    text: `Good morning, everyone. As you know, we're moving to the new building on Friday, so let me go over the plan. Boxes will be delivered to your desks tomorrow morning. Please pack your personal items yourself and write your name and new room number on every box. Don't unplug your computers. The technicians will take care of those on Thursday night. The movers will arrive at eight on Friday, so everyone should work from home that day. On Monday, go straight to the new building. Your identification cards will work there, but your old parking passes will not. New ones will be waiting at reception.`,
    ko: '안녕하세요, 여러분. 아시다시피 금요일에 새 건물로 이사하므로 계획을 설명하겠습니다. 상자는 내일 아침 책상으로 배달됩니다. 개인 물건은 직접 싸고 상자마다 이름과 새 방 번호를 적어 주세요. 컴퓨터는 뽑지 마세요. 기술자가 목요일 밤에 처리합니다. 이삿짐 업체가 금요일 8시에 오니 그날은 모두 재택근무를 하세요. 월요일에는 새 건물로 바로 오세요. 사원증은 그대로 쓸 수 있지만 예전 주차증은 안 됩니다. 새 주차증은 안내 데스크에 있습니다.',
    questions: [
      ['세부 사항', 'What should listeners write on the boxes?', ['A room number', 'A phone number', 'A delivery date', 'A list of contents'], '상자마다 이름과 새 방 번호를 적으라고 했다.'],
      ['세부 사항', 'What should listeners do on Friday?', ['Work from home', 'Meet the movers', 'Unplug their computers', 'Visit the new building'], '이삿짐 업체가 오는 금요일에는 모두 재택근무를 하라고 했다.'],
      ['세부 사항', 'What can listeners pick up at reception on Monday?', ['A parking pass', 'An identification card', 'A box', 'A building map'], '예전 주차증은 쓸 수 없어 새것을 안내 데스크에 둔다. 사원증은 그대로 쓴다.'],
    ],
  },
  {
    title: '요리 강좌 안내', kind: '전화 메시지', speaker: 'F',
    text: `Hi, Mr. Olsen. This is Nadia from the Green Table Cooking School. Thank you for registering for our Italian cooking class. I'm afraid the Tuesday evening class you chose is already full. We do have two places left on Thursday evenings, and it's the same teacher and the same menu. I've put your name down for Thursday so you don't lose the spot, but nothing is final until I hear from you. If Thursday doesn't suit you, I can return your money or put you on the waiting list. You can reach me at this number until seven tonight.`,
    ko: '올슨 씨, 그린 테이블 요리 학교의 나디아입니다. 이탈리아 요리 수업에 등록해 주셔서 감사합니다. 아쉽게도 고르신 화요일 저녁 수업은 이미 찼습니다. 목요일 저녁에는 두 자리가 남아 있고 강사와 메뉴가 같습니다. 자리를 놓치지 않도록 목요일에 이름을 올려 두었지만, 답을 주실 때까지는 확정이 아닙니다. 목요일이 안 되시면 환불해 드리거나 대기 명단에 올려 드리겠습니다. 오늘 저녁 7시까지 이 번호로 연락 주세요.',
    questions: [
      ['세부 사항', 'What problem does the speaker mention?', ['A class has no space left.', 'A teacher is unwell.', 'A payment was not received.', 'A kitchen is being repaired.'], '고른 화요일 수업이 "already full"이라고 했다.'],
      ['세부 사항', 'What did the speaker do for Mr. Olsen?', ['She held a place in another class.', 'She mailed him a menu.', 'She gave him a discount.', 'She called his teacher.'], '자리를 놓치지 않게 목요일 수업에 이름을 올려 두었다.'],
      ['다음 행동', 'What does the speaker want Mr. Olsen to do?', ['Return her call', 'Send a photograph', 'Visit the school', 'Bring his own ingredients'], '답을 들어야 확정된다며 7시까지 연락하라고 했다.'],
    ],
  },
  {
    title: '국립공원 도보 여행', kind: '관광 안내', speaker: 'M',
    text: `Good morning, hikers. I'm Daniel, your park ranger. Today's walk to Silver Falls is six kilometers and should take about three hours. The path is easy at first, but the last part is steep and still wet from yesterday's rain, so please watch your step. We'll stop for lunch at the falls. There are no shops or trash cans on the trail, which means that whatever you carry in, you carry out. You'll probably see deer, but please don't feed them, even if they look hungry. All right, fill your water bottles at the fountain behind me, and we'll set off in five minutes.`,
    ko: '안녕하세요, 등산객 여러분. 공원 관리원 대니얼입니다. 오늘 실버 폭포까지는 6킬로미터이고 세 시간 정도 걸립니다. 처음에는 길이 쉽지만 마지막은 가파르고 어제 비로 아직 젖어 있으니 발밑을 조심하세요. 폭포에서 점심을 먹습니다. 길에는 가게도 쓰레기통도 없으니 가져온 것은 모두 가지고 나가야 합니다. 사슴을 보시겠지만 배고파 보여도 먹이를 주지 마세요. 제 뒤 식수대에서 물병을 채우시면 5분 뒤에 출발합니다.',
    questions: [
      ['세부 사항', 'What does the speaker warn listeners about?', ['A slippery path', 'A dangerous animal', 'Strong winds', 'A closed road'], '마지막 구간이 가파르고 비로 젖어 있다고 했으므로 미끄러운 길이다.'],
      ['의도', 'What does the speaker mean when the speaker says, "whatever you carry in, you carry out"?', ['Visitors must take their trash with them.', 'Visitors must carry their own water.', 'Visitors may not bring large bags.', 'Visitors must pay for lunch.'], '쓰레기통이 없다는 말에 이어 나왔으므로 쓰레기를 되가져가라는 뜻이다.'],
      ['다음 행동', 'What will listeners do next?', ['Fill their bottles', 'Eat lunch', 'Take photographs', 'Feed the deer'], '식수대에서 물병을 채우면 5분 뒤에 출발한다고 했다.'],
    ],
  },
  {
    title: '우수 사원 시상', kind: '시상식 연설', speaker: 'F',
    text: `Every year, we give this award to someone who makes our hotel a better place to stay and a better place to work. This year's choice was easy. When our kitchen flooded in January, Marcus Bell arranged meals from three nearby restaurants within an hour, and not one guest complained. In fact, several of them wrote to say how much they enjoyed it. Marcus started here as a part-time porter nine years ago, and tonight I'm pleased to say that he will become our new guest services manager in June. Marcus, please come up and say a few words.`,
    ko: '매년 우리 호텔을 묵기에도 일하기에도 더 좋은 곳으로 만든 분께 이 상을 드립니다. 올해는 고르기 쉬웠습니다. 1월에 주방이 침수되었을 때 마커스 벨 씨가 한 시간 만에 근처 식당 세 곳에서 식사를 마련했고, 불평한 손님이 한 명도 없었습니다. 오히려 몇 분은 정말 즐거웠다고 편지를 보내셨습니다. 마커스 씨는 9년 전 시간제 짐꾼으로 시작했는데, 6월에 새 고객 서비스 매니저가 된다는 소식을 전하게 되어 기쁩니다. 마커스 씨, 올라와서 한마디 해 주세요.',
    questions: [
      ['세부 사항', 'What happened in January?', ['A kitchen was damaged.', 'A restaurant opened.', 'A manager retired.', 'A hotel was sold.'], '1월에 주방이 침수되었다. flooded가 was damaged로 바뀌었다.'],
      ['세부 사항', 'What will Marcus Bell do in June?', ['Start a new position', 'Leave the company', 'Open a restaurant', 'Train new porters'], '6월에 고객 서비스 매니저가 된다고 했다.'],
      ['다음 행동', 'What will most likely happen next?', ['Mr. Bell will give a speech.', 'Dinner will be served.', 'A video will be shown.', 'Another award will be given.'], '올라와서 "say a few words" 해 달라고 했으므로 소감을 말할 것이다.'],
    ],
  },
  {
    title: '헬스장 광고', kind: '광고', speaker: 'M',
    text: `Looking for a gym that fits your life? At Pulse Fitness, we're open twenty-four hours a day, so you can work out before the sun comes up or long after it goes down. There are no contracts and no joining fees. Just pay month by month and stop whenever you like. New this spring, every member can meet with a personal trainer once a month at no extra charge. Curious? Come in any day this week and try everything for free. Just bring a towel and a friend. We have three locations, including our newest one beside Central Station.`,
    ko: '생활에 맞는 헬스장을 찾으시나요? 펄스 피트니스는 24시간 열려 있어 해 뜨기 전이나 해가 진 한참 뒤에도 운동할 수 있습니다. 약정도 가입비도 없습니다. 달마다 내고 원할 때 그만두세요. 올봄부터는 모든 회원이 추가 비용 없이 한 달에 한 번 개인 트레이너를 만날 수 있습니다. 궁금하신가요? 이번 주 아무 날이나 오셔서 모두 무료로 체험해 보세요. 수건과 친구만 데려오세요. 중앙역 옆 새 지점을 포함해 세 곳이 있습니다.',
    questions: [
      ['세부 사항', 'What is emphasized about Pulse Fitness?', ['It is always open.', 'It has a swimming pool.', 'It is the oldest gym in the city.', 'It offers student prices.'], '첫머리에서 24시간 연다고 강조한다.'],
      ['세부 사항', 'What is new this spring?', ['Free sessions with a trainer', 'A longer contract', 'Group dance classes', 'A mobile app'], '한 달에 한 번 추가 비용 없이 개인 트레이너를 만날 수 있다.'],
      ['다음 행동', 'What are listeners invited to do this week?', ['Try the gym for free', 'Enter a contest', 'Vote for a new location', 'Buy a towel'], '이번 주에 와서 모두 무료로 체험해 보라고 했다.'],
    ],
  },
  {
    title: '기차 지연 안내', kind: '역 방송', speaker: 'F',
    text: `This is an announcement for passengers waiting for the ten fifteen train to Bristol. This train is running approximately forty minutes late because of a signal problem near Oxford. Passengers who need to be in Bristol before noon are advised to take the ten thirty bus from outside the station. Your train ticket will be accepted on the bus. If you choose to wait, please note that the train will now leave from platform six, not platform two. Free tea and coffee are available in the waiting room. We are sorry for the delay to your journey.`,
    ko: '브리스틀행 10시 15분 기차를 기다리시는 승객께 알립니다. 옥스퍼드 근처 신호 고장으로 기차가 40분 정도 늦어지고 있습니다. 정오 전에 브리스틀에 도착해야 하는 분은 역 밖에서 10시 30분 버스를 이용하시기 바랍니다. 기차표로 버스를 탈 수 있습니다. 기다리시는 분은 기차가 2번이 아니라 6번 승강장에서 출발한다는 점에 유의해 주세요. 대기실에서 차와 커피를 무료로 드립니다. 여정이 늦어져 죄송합니다.',
    questions: [
      ['세부 사항', 'What caused the delay?', ['A signal problem', 'Heavy snow', 'A missing driver', 'A damaged platform'], '옥스퍼드 근처 신호 고장 때문이라고 했다.'],
      ['세부 사항', 'What are some passengers advised to do?', ['Take a bus', 'Buy another ticket', 'Travel tomorrow', 'Call the station'], '정오 전에 도착해야 하면 10시 30분 버스를 타라고 했다.'],
      ['세부 사항', 'What has changed about the train?', ['Its platform', 'Its destination', 'Its ticket price', 'Its number of cars'], '2번이 아니라 6번 승강장에서 출발한다고 했다.'],
    ],
  },
  {
    title: '신입 사원 교육', kind: '강연', speaker: 'M',
    text: `Welcome to your first day at Lindon Electronics. I'm Peter Shaw from human resources. This morning we'll cover the basics: how to log your hours, where to find safety equipment, and whom to call when something breaks. After lunch, you'll each spend two hours with a partner from your own department. They've all been here at least three years, so ask them anything, even the questions you think are silly. One change to the schedule in your folder. The factory tour has been moved from this afternoon to tomorrow at nine. Now, let's begin by getting your photos taken for your badges.`,
    ko: '린던 전자에서의 첫날을 환영합니다. 인사팀 피터 쇼입니다. 오전에는 근무 시간 기록법, 안전 장비 위치, 고장이 났을 때 연락할 곳 같은 기본을 다룹니다. 점심 뒤에는 각자 자기 부서의 짝과 두 시간을 보냅니다. 모두 3년 이상 일한 분들이니 시시하다고 생각되는 질문이라도 무엇이든 물어보세요. 폴더에 있는 일정에 바뀐 점이 하나 있습니다. 공장 견학이 오늘 오후에서 내일 9시로 옮겨졌습니다. 이제 사원증 사진부터 찍겠습니다.',
    questions: [
      ['추론', 'Who most likely are the listeners?', ['New employees', 'Factory visitors', 'Safety inspectors', 'Photographers'], '첫 출근을 환영한다고 했으므로 신입 사원이다.'],
      ['세부 사항', 'What will take place tomorrow?', ['A factory tour', 'A lunch meeting', 'A safety test', 'A partner session'], '공장 견학이 내일 9시로 옮겨졌다. 짝과의 시간은 오늘 점심 뒤이다.'],
      ['다음 행동', 'What will the listeners do next?', ['Have their pictures taken', 'Meet their partners', 'Log their hours', 'Eat lunch'], '사원증에 쓸 사진부터 찍자고 했다.'],
    ],
  },
  {
    title: '일기 예보', kind: '방송', speaker: 'F',
    text: `Good evening. I'm Lisa Moreno with your weekend forecast. If you've been enjoying the sunshine, make the most of tonight, because it won't last. Heavy rain will move in from the west early Saturday and stay until Sunday afternoon. Temperatures will drop by about ten degrees, so you'll want a warm coat. Organizers of the Harbor Food Festival have already moved Saturday's events inside the convention center, and tickets you've bought are still valid. The good news is that Monday looks dry and bright. I'll be back at eleven with the latest update.`,
    ko: '안녕하세요, 주말 날씨의 리사 모레노입니다. 햇살을 즐기고 계셨다면 오늘 밤을 충분히 누리세요. 오래가지 않을 테니까요. 토요일 이른 시간에 서쪽에서 많은 비가 들어와 일요일 오후까지 이어집니다. 기온이 10도쯤 떨어지니 따뜻한 외투가 필요합니다. 항구 음식 축제 주최 측은 이미 토요일 행사를 컨벤션 센터 안으로 옮겼고, 이미 산 표는 그대로 쓸 수 있습니다. 다행히 월요일은 맑고 건조할 것으로 보입니다. 11시에 최신 소식으로 돌아오겠습니다.',
    questions: [
      ['세부 사항', 'What will the weather be like on Saturday?', ['Rainy', 'Sunny', 'Windy and dry', 'Snowy'], '토요일 일찍 많은 비가 들어온다고 했다.'],
      ['세부 사항', 'What is said about the food festival?', ['It will be held indoors.', 'It has been canceled.', 'It will start on Monday.', 'It has sold out.'], '토요일 행사를 컨벤션 센터 안으로 옮겼다. inside가 indoors로 바뀌었다.'],
      ['다음 행동', 'What will the speaker do at eleven?', ['Give another report', 'Visit the festival', 'Interview an organizer', 'End her program'], '11시에 최신 소식으로 돌아온다고 했다.'],
    ],
  },
  {
    title: '배송 문제 회신', kind: '전화 메시지', speaker: 'M',
    text: `Hello, Ms. Turner. This is Alex from Rowan Furniture returning your call. I'm very sorry that the table we delivered yesterday has a scratch on it. I've looked at the photos you sent, and you're right, it's not something you should have to live with. We have the same table in our warehouse, and I can have it brought to you this Saturday between nine and noon. The driver will take the damaged one away at the same time, so there's nothing for you to pack. I'm also sending you a gift card for your trouble. If Saturday isn't good for you, just reply to my e-mail.`,
    ko: '터너 씨, 로언 가구의 알렉스입니다. 전화 주셔서 회신드립니다. 어제 배송한 탁자에 긁힌 자국이 있어 정말 죄송합니다. 보내 주신 사진을 봤는데 말씀이 맞습니다. 그냥 쓰셔야 할 정도가 아닙니다. 창고에 같은 탁자가 있어 이번 토요일 9시에서 정오 사이에 가져다드릴 수 있습니다. 기사가 손상된 탁자를 동시에 가져가니 포장하실 필요가 없습니다. 불편을 드린 데 대해 상품권도 보내 드리겠습니다. 토요일이 안 되시면 제 이메일에 답장해 주세요.',
    questions: [
      ['주제·목적', 'Why did Ms. Turner contact the store?', ['An item was damaged.', 'An order was late.', 'A price was wrong.', 'A part was missing.'], '배송한 탁자에 긁힌 자국이 있다고 했으므로 손상된 상품 때문이다.'],
      ['세부 사항', 'What will happen on Saturday?', ['A table will be replaced.', 'A refund will be sent.', 'A repair person will visit.', 'A warehouse will close.'], '같은 탁자를 가져오고 손상된 것을 가져간다고 했으므로 교환이다.'],
      ['세부 사항', 'What will Ms. Turner also receive?', ['A gift card', 'A free chair', 'A new catalog', 'A set of photos'], '불편에 대한 사과로 gift card를 보낸다고 했다.'],
    ],
  },
  {
    title: '지역 도서관 자원봉사', kind: '공지', speaker: 'F',
    text: `Hello, everyone, and thank you for your interest in volunteering at Elm Street Library. We need help in three areas: reading to children, returning books to the shelves, and teaching older adults to use computers. You don't need any experience for the first two. For the computer lessons, we ask that you attend a short training course, which is held on the first Monday of every month. Volunteers usually give two hours a week, but any amount of time helps. There are application forms on the table by the door. If you complete one tonight, we can call you as early as tomorrow.`,
    ko: '안녕하세요, 엘름가 도서관 자원봉사에 관심을 가져 주셔서 감사합니다. 아이들에게 책 읽어 주기, 책을 서가에 다시 꽂기, 어르신께 컴퓨터 가르치기, 이렇게 세 분야에서 도움이 필요합니다. 앞의 두 가지는 경험이 없어도 됩니다. 컴퓨터 수업을 하시려면 매달 첫 월요일에 열리는 짧은 교육을 들으셔야 합니다. 보통 일주일에 두 시간씩 봉사하지만 얼마든 도움이 됩니다. 문 옆 탁자에 신청서가 있습니다. 오늘 밤 작성하시면 내일이라도 연락드릴 수 있습니다.',
    questions: [
      ['추론', 'Who most likely are the listeners?', ['People who want to volunteer', 'Library employees', 'Computer students', 'Children\'s book authors'], '자원봉사에 관심을 가져 주어 고맙다고 했다.'],
      ['세부 사항', 'What is required for the computer lessons?', ['Attending a course', 'Having a degree', 'Owning a computer', 'Working on Mondays'], '짧은 교육 과정을 들어야 한다고 했다.'],
      ['다음 행동', 'What can listeners do tonight?', ['Fill out a form', 'Borrow books', 'Take a class', 'Meet some children'], '오늘 밤 신청서를 작성하면 내일이라도 연락한다고 했다. complete가 fill out으로 바뀌었다.'],
    ],
  },
  {
    title: '신제품 발표', kind: '발표', speaker: 'M',
    text: `Thank you all for coming to the launch of the Lumo Desk Lamp. People have been making desk lamps for more than a hundred years, so why make another one? Because most of them hurt your eyes. Lumo measures the light in your room and changes its brightness automatically, all day long. We tested it with two hundred office workers, and nine out of ten said they felt less tired by the evening. It will go on sale in September for sixty dollars. There are ten lamps on the tables behind you. Go ahead and turn one on, and then I'll take your questions.`,
    ko: '루모 책상 조명 출시 행사에 와 주셔서 감사합니다. 책상 조명은 100년 넘게 만들어 왔는데 왜 또 만들까요? 대부분이 눈을 아프게 하기 때문입니다. 루모는 방의 빛을 재서 하루 종일 자동으로 밝기를 바꿉니다. 사무직 200명에게 시험했더니 열 명 중 아홉이 저녁에 덜 피곤하다고 했습니다. 9월에 60달러로 판매를 시작합니다. 뒤쪽 탁자에 조명이 열 개 있습니다. 하나 켜 보시고, 그다음 질문을 받겠습니다.',
    questions: [
      ['세부 사항', 'What is special about the lamp?', ['It adjusts its own brightness.', 'It runs on sunlight.', 'It can be controlled by voice.', 'It is over a hundred years old.'], '방의 빛을 재서 자동으로 밝기를 바꾼다. changes automatically가 adjusts its own으로 바뀌었다.'],
      ['세부 사항', 'What did most of the office workers say?', ['They were less tired.', 'They wanted a lower price.', 'They worked faster.', 'They slept longer.'], '열 명 중 아홉이 저녁에 덜 피곤했다고 답했다.'],
      ['다음 행동', 'What does the speaker invite listeners to do first?', ['Try a product', 'Ask questions', 'Place an order', 'Watch a video'], '먼저 조명을 켜 보라고 했고 질문은 그다음이다.'],
    ],
  },
  {
    title: '수도 공사 안내', kind: '녹음 안내', speaker: 'M',
    text: `This is a recorded message from the Eastwood Water Company for residents of Maple Avenue. We will be replacing old water pipes on your street next Wednesday, the fourteenth. The water will be turned off from nine in the morning until about four in the afternoon. We suggest that you fill a few bottles the night before. When the water comes back on, it may look brown for a minute or two. This is normal and safe. Simply let it run until it is clear. If you have a medical condition and need water during the day, please call us at least one day in advance.`,
    ko: '메이플 애비뉴 주민께 이스트우드 수도 회사가 알려 드리는 녹음 메시지입니다. 다음 주 수요일 14일에 오래된 수도관을 교체합니다. 오전 9시부터 오후 4시쯤까지 단수됩니다. 전날 밤 물을 몇 병 받아 두시기를 권합니다. 물이 다시 나올 때 1~2분간 갈색으로 보일 수 있습니다. 정상이며 안전합니다. 맑아질 때까지 틀어 두시면 됩니다. 질환이 있어 낮에 물이 필요하신 분은 적어도 하루 전에 전화해 주세요.',
    questions: [
      ['주제·목적', 'What is the purpose of the message?', ['To give notice of repair work', 'To request a payment', 'To introduce a new price', 'To apologize for a mistake'], '수도관을 교체하느라 단수된다고 미리 알리는 메시지이다.'],
      ['세부 사항', 'What are residents advised to do?', ['Store some water', 'Stay at home', 'Move their cars', 'Buy new pipes'], '전날 밤 물을 몇 병 받아 두라고 했다.'],
      ['세부 사항', 'What does the speaker say about the brown water?', ['It will clear quickly.', 'It should be reported.', 'It is caused by rain.', 'It should be boiled.'], '1~2분간 갈색일 수 있지만 정상이며 틀어 두면 맑아진다고 했다.'],
    ],
  },
  {
    title: '팟캐스트 시작', kind: '방송', speaker: 'F',
    text: `Hi, and welcome back to Small Business, Big Ideas. I'm Grace Lin. Last week we talked about finding your first customer. Today's topic is harder: keeping your hundredth. My guest is Omar Haddad, who runs a bakery that people drive two hours to visit. Omar has never paid for an advertisement. Instead, he remembers names, and he sends every regular customer a card on their birthday. Before we begin, I'd like to thank everyone who sent in questions through our Web site. We received over four hundred, so we'll do our best. Omar, thanks for being here.`,
    ko: '"작은 가게, 큰 생각"에 다시 오신 것을 환영합니다. 그레이스 린입니다. 지난주에는 첫 손님 찾기를 이야기했습니다. 오늘 주제는 더 어렵습니다. 백 번째 손님을 지키는 일입니다. 손님은 사람들이 두 시간을 운전해 찾아오는 빵집의 오마르 하다드 씨입니다. 오마르 씨는 광고에 돈을 쓴 적이 없습니다. 대신 이름을 기억하고 단골 모두에게 생일 카드를 보냅니다. 시작하기 전에 웹사이트로 질문을 보내 주신 모든 분께 감사드립니다. 400개가 넘게 와서 최선을 다해 보겠습니다. 오마르 씨, 나와 주셔서 감사합니다.',
    questions: [
      ['주제·목적', 'What is today\'s topic?', ['Keeping customers', 'Finding a location', 'Writing advertisements', 'Hiring bakers'], '지난주는 첫 손님 찾기, 오늘은 손님을 계속 오게 하는 법이다.'],
      ['세부 사항', 'What does Mr. Haddad do for regular customers?', ['He sends birthday cards.', 'He offers free delivery.', 'He gives discounts.', 'He teaches baking classes.'], '단골 모두에게 생일에 카드를 보낸다고 했다.'],
      ['의도', 'What does the speaker imply when the speaker says, "we\'ll do our best"?', ['Not all questions can be answered.', 'The Web site is slow.', 'The guest is running late.', 'A new episode will be longer.'], '질문이 400개가 넘는다는 말 뒤에 나왔으므로 모두 답하기 어렵다는 뜻이다.'],
    ],
  },
];
