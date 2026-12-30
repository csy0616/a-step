/**
 * Part 7형 지문 10세트, 문제 36개. 단일 지문 8세트와 이중 지문 2세트. 모두 이 프로젝트에서 새로 썼다.
 * docs: [{ kind, text }]. questions: [유형, 질문, [정답, 오답 3개], 해설(단서 문장 포함)]
 */
module.exports = [
  {
    title: '분실물 문자', docs: [{ kind: '문자 메시지 대화', text: `Mia Torres (10:02 A.M.)\nHi, Ben. Are you still at the client's office? I think I left my laptop charger in the meeting room.\n\nBen Adler (10:04 A.M.)\nI'm in the lobby. What does it look like?\n\nMia Torres (10:05 A.M.)\nIt's white with a green sticker. I was sitting by the window.\n\nBen Adler (10:11 A.M.)\nGot it. It was under the table.\n\nMia Torres (10:12 A.M.)\nYou're a lifesaver! I have a presentation at one, and my battery is almost dead.\n\nBen Adler (10:13 A.M.)\nNo problem. I'll be back at the office by noon.` }],
    ko: '미아: 벤, 아직 고객사에 있어요? 회의실에 노트북 충전기를 두고 온 것 같아요.\n벤: 로비예요. 어떻게 생겼어요?\n미아: 흰색이고 초록 스티커가 있어요. 창가에 앉아 있었어요.\n벤: 찾았어요. 탁자 밑에 있었어요.\n미아: 정말 살았어요! 1시에 발표가 있는데 배터리가 거의 없어요.\n벤: 별말씀을요. 정오까지 사무실로 돌아갈게요.',
    questions: [
      ['세부 사항', 'What did Ms. Torres leave behind?', ['A charger', 'A laptop', 'A sticker', 'A presentation'], '단서: "I think I left my laptop charger in the meeting room." 두고 온 것은 노트북이 아니라 충전기이다.'],
      ['의도', 'At 10:11 A.M., what does Mr. Adler most likely mean when he writes, "Got it"?', ['He found the item.', 'He understands the schedule.', 'He bought a new charger.', 'He received a message from a client.'], '단서: 바로 뒤의 "It was under the table." 물건을 찾았다는 뜻이다.'],
    ],
  },
  {
    title: '수영장 이용 안내', docs: [{ kind: '공지', text: `CEDAR PARK COMMUNITY POOL\nSummer Notice\n\nThe pool will be open from June 10 to September 3, 9 a.m. to 8 p.m. daily. Lap swimming only is allowed before 11 a.m.\n\nChildren under 12 must be with an adult at all times. Swimming caps are required and can be purchased at the front desk for $4.\n\nPlease note that the pool will close early, at 5 p.m., on July 4 for the town fireworks show.\n\nResidents of Cedar Park swim free with proof of address. Visitors pay $6 a day.` }],
    ko: '시더 파크 주민 수영장은 6월 10일부터 9월 3일까지 매일 오전 9시에서 오후 8시까지 엽니다. 오전 11시 전에는 왕복 수영만 할 수 있습니다. 12세 미만은 항상 어른과 함께 있어야 합니다. 수영 모자는 필수이며 안내 데스크에서 4달러에 살 수 있습니다. 7월 4일은 마을 불꽃놀이로 오후 5시에 일찍 닫습니다. 주민은 주소 증명서가 있으면 무료, 방문객은 하루 6달러입니다.',
    questions: [
      ['세부 사항', 'What must all swimmers have?', ['A swimming cap', 'Proof of address', 'A membership card', 'A swimming lesson'], '단서: "Swimming caps are required." 주소 증명서는 무료로 들어가려는 주민에게만 필요하다.'],
      ['세부 사항', 'What will happen on July 4?', ['The pool will close early.', 'Entry will be free for visitors.', 'The pool will open at 5 p.m.', 'A swimming race will be held.'], '단서: "the pool will close early, at 5 p.m., on July 4"'],
      ['추론', 'What is indicated about residents of Cedar Park?', ['They can use the pool at no cost.', 'They may swim without children.', 'They receive a discount on caps.', 'They can swim after 8 p.m.'], '단서: "Residents of Cedar Park swim free with proof of address." free가 at no cost로 바뀌었다.'],
    ],
  },
  {
    title: '배관 수리 영수증', docs: [{ kind: '청구서', text: `RAPID PLUMBING\nInvoice No. 3307\nDate: February 8\nCustomer: Olive Tree Bakery, 41 Mill Road\n\nEmergency visit (Sunday)            $90.00\nReplacement of kitchen pipe     $140.00\nLabor, 2 hours                          $120.00\nNew-customer discount             -$35.00\nTOTAL                                        $315.00\n\nPayment is due within 14 days. A fee of $20 will be added to late payments. All repairs are guaranteed for one year. Questions? Call Dan at 555-0162.` }],
    ko: '래피드 배관 청구서 3307번. 2월 8일. 고객: 올리브 트리 베이커리. 긴급 방문(일요일) 90달러, 주방 배관 교체 140달러, 작업 2시간 120달러, 신규 고객 할인 35달러, 합계 315달러. 14일 안에 내 주세요. 늦으면 20달러가 더해집니다. 모든 수리는 1년간 보증합니다. 문의는 댄에게 555-0162로 전화하세요.',
    questions: [
      ['추론', 'What is suggested about Olive Tree Bakery?', ['It used Rapid Plumbing for the first time.', 'It is closed on Sundays.', 'It has two kitchens.', 'It paid the bill late.'], '단서: "New-customer discount" 신규 고객 할인을 받았으므로 처음 이용한 것이다.'],
      ['세부 사항', 'What will happen if payment is made after 14 days?', ['An extra charge will be added.', 'The guarantee will end.', 'The discount will be doubled.', 'The pipe will be removed.'], '단서: "A fee of $20 will be added to late payments." fee가 charge로 바뀌었다.'],
      ['세부 사항', 'How much did the bakery pay for the new pipe?', ['$140', '$90', '$120', '$315'], '단서: "Replacement of kitchen pipe $140.00"'],
    ],
  },
  {
    title: '동네 서점 기사', docs: [{ kind: '기사', text: `HARTWELL (March 2) - When Page One opened on Main Street forty years ago, it sold only used books. Today it is the last independent bookstore in Hartwell, and its owner, Ruth Ames, says business has never been better.\n\n"People told me that online stores would finish us," Ms. Ames said. "Instead, customers come here because they want to talk to someone who has read the book."\n\nThe store now hosts three reading groups and a children's story hour every Saturday. Last year it added a small café, which brings in nearly a third of its income.\n\nMs. Ames plans to hand the store over to her daughter next spring. "She has better ideas than I do," she said with a smile. The first of those ideas is a delivery service by bicycle, which will begin in May.` }],
    ko: '40년 전 메인 스트리트에 문을 열었을 때 페이지 원은 헌책만 팔았다. 지금은 하트웰에 남은 마지막 독립 서점이며, 주인 루스 에임스 씨는 장사가 이보다 잘된 적이 없다고 말한다. "온라인 서점 때문에 끝날 거라고들 했어요. 오히려 손님들은 그 책을 읽어 본 사람과 이야기하고 싶어서 여기에 옵니다." 서점은 독서 모임 세 개와 매주 토요일 어린이 이야기 시간을 연다. 작년에 작은 카페를 더했는데 수입의 거의 3분의 1을 차지한다. 에임스 씨는 내년 봄 딸에게 서점을 물려줄 계획이다. "저보다 생각이 좋아요." 첫 아이디어는 5월에 시작하는 자전거 배달이다.',
    questions: [
      ['주제·목적', 'What is the main purpose of the article?', ['To describe a successful local business', 'To announce the closing of a store', 'To compare online bookstores', 'To review a new book'], '글 전체가 40년 된 동네 서점이 잘되고 있는 이유와 앞으로의 계획을 다룬다.'],
      ['세부 사항', 'According to Ms. Ames, why do customers visit the store?', ['To talk with knowledgeable staff', 'To find lower prices', 'To sell their used books', 'To use the computers'], '단서: "they want to talk to someone who has read the book"'],
      ['동의어', 'The word "finish" in paragraph 2, line 1, is closest in meaning to', ['destroy', 'complete', 'decorate', 'reach'], '온라인 서점이 "우리를 끝장낼 것"이라는 뜻이므로 destroy가 가깝다. 흔한 뜻인 complete에 속지 않는다.'],
      ['추론', 'What is indicated about Ms. Ames\'s daughter?', ['She will take over the store.', 'She runs the café.', 'She writes children\'s books.', 'She lives in another town.'], '단서: "Ms. Ames plans to hand the store over to her daughter next spring."'],
    ],
  },
  {
    title: '아파트 임대 이메일', docs: [{ kind: '이메일', text: `To: Jun Park\nFrom: Fiona Reid, Reid Property Services\nDate: August 14\nSubject: 22 Orchard Lane\n\nDear Mr. Park,\n\nThank you for visiting the apartment on Orchard Lane yesterday. As you requested, I spoke with the owner about the two points you raised. — [1] —. She is happy to have the walls painted before you move in, but she would prefer not to allow pets.\n\nThe rent is $1,200 a month, and water is included. Electricity is not. — [2] —. The apartment will be ready on September 1.\n\nIf you would like to go ahead, please send me a copy of your identification and a letter from your employer. — [3] —. Two other people have asked to see the apartment on Saturday, so I would suggest deciding by Friday. — [4] —.\n\nKind regards,\nFiona Reid` }],
    ko: '어제 오처드 레인의 아파트를 보러 와 주셔서 감사합니다. 말씀하신 두 가지를 집주인과 이야기했습니다. 입주 전에 벽을 칠해 드리는 것은 기꺼이 하시겠다고 하지만 반려동물은 허락하지 않았으면 하십니다. 월세는 1,200달러이고 수도 요금은 포함, 전기 요금은 별도입니다. 9월 1일에 준비됩니다. 진행하시려면 신분증 사본과 회사의 확인서를 보내 주세요. 다른 두 분이 토요일에 집을 보겠다고 하셨으니 금요일까지 결정하시기를 권합니다.',
    questions: [
      ['세부 사항', 'What did the owner agree to do?', ['Paint the walls', 'Allow a pet', 'Lower the rent', 'Pay for electricity'], '단서: "She is happy to have the walls painted before you move in"'],
      ['세부 사항', 'What is Mr. Park asked to send?', ['A letter from his company', 'A deposit', 'A photograph of the apartment', 'A list of furniture'], '단서: "a copy of your identification and a letter from your employer" employer가 company로 바뀌었다.'],
      ['추론', 'Why does Ms. Reid suggest deciding by Friday?', ['Other people are interested in the apartment.', 'The rent will go up on Saturday.', 'She will be on vacation.', 'The painters need to begin.'], '단서: "Two other people have asked to see the apartment on Saturday"'],
      ['문장 넣기', 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? "Most tenants pay about $60 a month for it."', ['[2]', '[1]', '[3]', '[4]'], 'it이 가리키는 것은 월세에 포함되지 않는 electricity이므로 바로 뒤인 [2]가 맞다.'],
    ],
  },
  {
    title: '음악 축제 자원봉사', docs: [{ kind: '웹페이지', text: `www.riverfest.example/volunteer\n\nJoin the RiverFest Team!\n\nEvery July, RiverFest brings 20,000 music lovers to Dalton. We need 150 volunteers to make it happen.\n\nWhat you'll do: check tickets, guide guests, or help performers backstage. Tell us which job you prefer, and we'll do our best to match you.\n\nWhat you'll get: a free T-shirt, meals during your shift, and a pass for the day you are not working.\n\nWhat we ask: You must be at least 18, be free for one eight-hour shift, and attend a one-hour training session on June 28.\n\nApplications close on May 31. Backstage positions fill up quickly, so apply early.` }],
    ko: '매년 7월 리버페스트에는 음악 애호가 2만 명이 돌턴에 모입니다. 자원봉사자 150명이 필요합니다. 하는 일: 표 확인, 관객 안내, 무대 뒤 공연자 돕기. 원하는 일을 알려 주시면 최대한 맞춰 드립니다. 받는 것: 무료 티셔츠, 근무 중 식사, 일하지 않는 날의 입장권. 조건: 18세 이상, 8시간 근무 한 번 가능, 6월 28일 한 시간 교육 참석. 신청은 5월 31일에 마감합니다. 무대 뒤 자리는 빨리 차니 일찍 신청하세요.',
    questions: [
      ['세부 사항', 'What is NOT offered to volunteers?', ['Payment for travel', 'A T-shirt', 'Food', 'Free entry on another day'], '티셔츠, 식사(meals), 다른 날 입장권(a pass)은 나오지만 교통비는 나오지 않는다. NOT 문제는 보기를 하나씩 지운다.'],
      ['세부 사항', 'What are volunteers required to do?', ['Attend a training session', 'Work every day of the festival', 'Have experience in music', 'Bring their own uniform'], '단서: "attend a one-hour training session on June 28"'],
      ['추론', 'What is suggested about the backstage jobs?', ['They are popular.', 'They pay well.', 'They are for musicians only.', 'They require more training.'], '단서: "Backstage positions fill up quickly" 빨리 찬다는 것은 인기가 많다는 뜻이다.'],
    ],
  },
  {
    title: '제품 후기', docs: [{ kind: '온라인 후기', text: `Product: Trail Light 3 Headlamp\nReviewer: Kofi Mensah\nRating: 4 out of 5\n\nI bought this headlamp for a week of camping in the mountains, and it did its job very well. It is so light that I forgot I was wearing it. The battery lasted six nights on a single charge, even though the box says four.\n\nMy one complaint is the button. It is small and flat, and it was hard to find while I was wearing gloves. I wrote to the company about it, and they answered the same day. They said a new version with a larger button is coming out this fall.\n\nIf you mostly run or cycle in the city, there are cheaper lights that will serve you just as well. But for the mountains, I haven't found a better one.` }],
    ko: '산에서 일주일 캠핑하려고 이 헤드램프를 샀는데 제 몫을 아주 잘했다. 너무 가벼워 쓰고 있다는 것도 잊었다. 상자에는 나흘이라고 쓰여 있지만 한 번 충전으로 여섯 밤을 썼다. 한 가지 불만은 버튼이다. 작고 납작해서 장갑을 끼면 찾기 어려웠다. 회사에 편지를 보냈더니 그날 답이 왔다. 더 큰 버튼을 단 새 제품이 올가을에 나온다고 한다. 주로 도시에서 달리거나 자전거를 탄다면 더 싼 것으로도 충분하다. 하지만 산에서는 이보다 나은 것을 찾지 못했다.',
    questions: [
      ['세부 사항', 'What surprised Mr. Mensah about the battery?', ['It lasted longer than advertised.', 'It was difficult to charge.', 'It was heavier than expected.', 'It had to be bought separately.'], '단서: "The battery lasted six nights on a single charge, even though the box says four."'],
      ['세부 사항', 'What problem does Mr. Mensah mention?', ['A button is hard to use.', 'The light is too weak.', 'The company did not reply.', 'The strap broke.'], '단서: "It is small and flat, and it was hard to find while I was wearing gloves."'],
      ['동의어', 'The word "serve" in paragraph 3, line 1, is closest in meaning to', ['suit', 'deliver', 'obey', 'pour'], '"당신에게 잘 맞을 것이다"라는 뜻이므로 suit가 가깝다.'],
    ],
  },
  {
    title: '출장 규정', docs: [{ kind: '사내 공지', text: `To: All sales staff\nFrom: Accounting\nDate: October 3\nSubject: Travel expenses\n\nStarting November 1, all travel expenses must be reported through the Expensio app. Paper forms will no longer be accepted.\n\nTo use the app, take a photo of each receipt as soon as you get it. The app reads the date and the amount automatically, but please check that they are correct. Reports sent by the 20th of the month will be paid at the end of that month. Reports sent later will be paid the following month.\n\nMeals are covered up to $50 a day. Hotel stays over $180 a night need approval from your manager before you book.\n\nExpenses from October trips may still be submitted on paper until November 15.` }],
    ko: '11월 1일부터 모든 출장비는 익스펜시오 앱으로 보고해야 합니다. 종이 양식은 더 이상 받지 않습니다. 영수증을 받는 즉시 사진을 찍으세요. 앱이 날짜와 금액을 자동으로 읽지만 맞는지 확인해 주세요. 20일까지 보낸 보고서는 그달 말에, 그 뒤에 보낸 것은 다음 달에 지급합니다. 식비는 하루 50달러까지입니다. 1박 180달러가 넘는 호텔은 예약 전에 관리자의 승인이 필요합니다. 10월 출장비는 11월 15일까지 종이로도 낼 수 있습니다.',
    questions: [
      ['주제·목적', 'Why was the memo sent?', ['To explain a new procedure', 'To announce a sales trip', 'To recommend a hotel', 'To correct a payment mistake'], '단서: 첫 문장 "Starting November 1, all travel expenses must be reported through the Expensio app."'],
      ['세부 사항', 'What should employees do after photographing a receipt?', ['Make sure the information is right', 'Mail it to Accounting', 'Throw it away', 'Write the amount on a form'], '단서: "please check that they are correct"'],
      ['추론', 'When will a report sent on November 25 most likely be paid?', ['At the end of December', 'At the end of November', 'On November 15', 'On December 20'], '단서: 20일 뒤에 보낸 보고서는 "paid the following month"이다.'],
      ['세부 사항', 'When is a manager\'s approval needed?', ['When a hotel costs more than $180 a night', 'When a meal costs $50', 'When a receipt is lost', 'When a trip lasts over a week'], '단서: "Hotel stays over $180 a night need approval from your manager before you book."'],
    ],
  },
  {
    title: '강좌 시간표와 문의',
    docs: [
      { kind: '시간표', text: `WESTON ARTS CENTER - Spring Evening Classes\n\nClass                    Day              Teacher          Fee\nDrawing Basics    Monday        L. Novak         $80\nWatercolor           Tuesday       P. Singh          $95\nPottery                 Wednesday  A. Duarte        $120\nPhotography        Thursday      M. Keller         $95\n\nAll classes run from 6:30 to 8:30 p.m. for eight weeks, beginning the week of April 7.\nMaterials are included in the fee for Pottery only.\nRegister for two classes and receive $20 off the total.` },
      { kind: '이메일', text: `To: info@westonarts.example\nFrom: Hannah Weiss\nDate: March 21\nSubject: Spring classes\n\nHello,\n\nI would like to register for two of your spring classes, Watercolor and Photography. I took Ms. Keller's class last autumn and learned a great deal, so I am looking forward to studying with her again.\n\nI have one question. I will be away on business during the second week of the course. Would it be possible to make up the lessons I miss, or are there recordings I could watch?\n\nAlso, could you tell me what kind of paint I should buy before the first class?\n\nThank you,\nHannah Weiss` },
    ],
    ko: '웨스턴 아트 센터 봄 저녁 강좌: 기초 드로잉(월, 노바크, 80달러), 수채화(화, 싱, 95달러), 도예(수, 두아르테, 120달러), 사진(목, 켈러, 95달러). 모두 4월 7일 주부터 8주간 6시 30분에서 8시 30분까지. 재료비는 도예에만 포함. 두 강좌를 등록하면 합계에서 20달러 할인.\n\n안녕하세요. 봄 강좌 중 수채화와 사진 두 개를 등록하고 싶습니다. 지난가을 켈러 선생님 수업에서 많이 배워 다시 배우기를 기대합니다. 한 가지 질문이 있습니다. 둘째 주에 출장을 갑니다. 빠진 수업을 보충하거나 볼 수 있는 녹화본이 있을까요? 그리고 첫 수업 전에 어떤 물감을 사야 하는지도 알려 주세요.',
    questions: [
      ['세부 사항', 'What is true about all of the classes?', ['They last two hours.', 'They include materials.', 'They cost the same.', 'They are taught by one teacher.'], '단서: "All classes run from 6:30 to 8:30 p.m." 재료비는 도예에만 포함된다.'],
      ['연계', 'How much will Ms. Weiss most likely pay in total?', ['$170', '$190', '$175', '$95'], '이메일에서 수채화와 사진을 신청했고 시간표에서 각각 95달러이다. 190달러에서 두 강좌 할인 20달러를 빼면 170달러이다.'],
      ['연계', 'What class did Ms. Weiss most likely take last autumn?', ['Photography', 'Pottery', 'Drawing Basics', 'Watercolor'], '지난가을 Ms. Keller에게 배웠다고 했고 시간표에서 Keller는 사진을 가르친다.'],
      ['세부 사항', 'What does Ms. Weiss ask about?', ['Making up missed lessons', 'Changing teachers', 'Parking at the center', 'Getting a refund'], '단서: "Would it be possible to make up the lessons I miss"'],
      ['추론', 'Why does Ms. Weiss need to buy paint?', ['Her class fee does not cover materials.', 'She lost her old paint.', 'The center sells it at a low price.', 'She wants to give it as a gift.'], '시간표에 재료비는 "for Pottery only" 포함된다고 했으므로 수채화 물감은 직접 사야 한다.'],
    ],
  },
  {
    title: '행사장 견적과 답장',
    docs: [
      { kind: '이메일', text: `To: events@grandoak.example\nFrom: Samir Patel, Norvo Software\nDate: May 2\nSubject: Room for June 18\n\nHello,\n\nNorvo Software would like to hold a staff dinner at the Grand Oak Hotel on Thursday, June 18, from 6 to 10 p.m. We expect about 90 people. We will need a screen for a short film, and around ten of our guests do not eat meat.\n\nCould you tell me which rooms are free that evening and what they cost? We would like to keep the room fee under $1,000.\n\nBest regards,\nSamir Patel` },
      { kind: '답장', text: `To: Samir Patel\nFrom: Grand Oak Hotel Events\nDate: May 3\n\nDear Mr. Patel,\n\nThank you for thinking of us. Three rooms are available on June 18.\n\nMaple Room: up to 60 guests, $600\nCedar Room: up to 100 guests, $900, screen included\nBallroom: up to 250 guests, $1,800, screen and stage included\n\nDinner is $45 per person, and our chef can prepare vegetarian meals at the same price. Please give us the exact number of guests one week before the event.\n\nTo hold a room, we ask for a payment of 20 percent. This will be returned in full if you cancel before June 1.\n\nSincerely,\nLena Fischer` },
    ],
    ko: '노르보 소프트웨어는 6월 18일 목요일 6시부터 10시까지 그랜드 오크 호텔에서 직원 만찬을 열고 싶습니다. 90명 정도 예상합니다. 짧은 영화를 틀 스크린이 필요하고, 열 명 정도는 고기를 먹지 않습니다. 그날 저녁 비어 있는 방과 가격을 알려 주시겠어요? 방값은 1,000달러 아래면 좋겠습니다.\n\n6월 18일에 방 세 개가 가능합니다. 메이플 룸: 60명까지 600달러. 시더 룸: 100명까지 900달러, 스크린 포함. 볼룸: 250명까지 1,800달러, 스크린과 무대 포함. 저녁은 1인당 45달러이고 채식도 같은 가격입니다. 정확한 인원은 행사 일주일 전에 알려 주세요. 방을 잡아 두려면 20%를 먼저 내셔야 합니다. 6월 1일 전에 취소하시면 전액 돌려드립니다.',
    questions: [
      ['주제·목적', 'Why did Mr. Patel write to the hotel?', ['To ask about renting a room', 'To book a night\'s stay', 'To complain about a dinner', 'To apply for a job'], '단서: "Could you tell me which rooms are free that evening and what they cost?"'],
      ['연계', 'Which room best meets Mr. Patel\'s needs?', ['The Cedar Room', 'The Maple Room', 'The Ballroom', 'None of the rooms'], '90명이 들어가고 1,000달러 아래이며 스크린이 있는 방은 Cedar Room이다.'],
      ['세부 사항', 'What does the hotel say about vegetarian meals?', ['They cost the same as other meals.', 'They must be ordered a month early.', 'They are not available in June.', 'They are served in a separate room.'], '단서: "our chef can prepare vegetarian meals at the same price"'],
      ['추론', 'By when should Mr. Patel report the final number of guests?', ['June 11', 'June 18', 'June 1', 'May 3'], '행사는 6월 18일이고 "one week before the event"까지 알려 달라고 했으므로 6월 11일이다.'],
      ['동의어', 'In the second e-mail, the word "hold" in paragraph 4, line 1, is closest in meaning to', ['reserve', 'carry', 'delay', 'contain'], '방을 "잡아 두다"라는 뜻이므로 reserve가 가깝다.'],
    ],
  },
];
