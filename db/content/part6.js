/**
 * Part 6형 지문 16개, 문제 64개. 모두 이 프로젝트에서 새로 썼다.
 * 본문의 {{1}}~{{4}}가 빈칸이다. questions: [유형, [정답, 오답 3개], 해설]
 */
module.exports = [
  {
    title: '건물 출입문 공사', kind: '회람',
    text: `To: All employees\nFrom: Building Management\nSubject: Front entrance\n\nThe front entrance of our building {{1}} from Monday, May 6, to Friday, May 10, while new automatic doors are put in. During this time, please use the side entrance on Park Street. {{2}}, you will need your employee card to enter, because the side door is locked at all times. {{3}} Visitors should be told about the change before they arrive. We are sorry for any {{4}} this work may cause.`,
    ko: '5월 6일 월요일부터 10일 금요일까지 새 자동문을 설치하는 동안 정문을 닫습니다. 이 기간에는 파크 스트리트 쪽 옆문을 이용해 주세요. 옆문은 항상 잠겨 있으므로 들어올 때 사원증도 필요합니다. 카드를 잃어버렸다면 이번 주에 안내 데스크로 연락하세요. 방문객에게는 오기 전에 알려 주세요. 불편을 드려 죄송합니다.',
    questions: [
      ['문법', ['will be closed', 'has closed', 'closed', 'closing'], '출입문은 닫히는 대상이고 공사는 앞으로 할 일이므로 미래 수동태이다.'],
      ['연결어', ['In addition', 'For example', 'Otherwise', 'Nevertheless'], '옆문을 쓰라는 안내에 사원증도 필요하다는 정보를 덧붙인다.'],
      ['문장 넣기', ['If you have lost your card, contact the front desk this week.', 'The parking lot will open an hour earlier.', 'The new doors were delivered last year.', 'Lunch will be served in the lobby.'], '바로 앞에서 사원증이 필요하다고 했으므로 카드를 잃어버린 경우의 안내가 이어진다.'],
      ['어휘', ['inconvenience', 'improvement', 'investment', 'invitation'], '"불편을 드려 죄송합니다"라는 뜻의 굳어진 표현이다.'],
    ],
  },
  {
    title: '주문 확인', kind: '이메일',
    text: `Dear Ms. Hadley,\n\nThank you for your order from Birch & Bloom. We are pleased to {{1}} that your garden table was shipped this morning. It should arrive within three business days. {{2}} You can use it to follow your package on our Web site.\n\nBecause the table is heavy, someone must be at home {{3}} it. If no one is available, the driver will try again the next day. After two attempts, the table will be {{4}} to our warehouse.\n\nBirch & Bloom Customer Care`,
    ko: '버치 앤드 블룸에서 주문해 주셔서 감사합니다. 정원용 탁자가 오늘 아침 발송되었음을 알려 드립니다. 영업일 3일 안에 도착합니다. 배송 조회 번호는 아래에 있습니다. 이 번호로 웹사이트에서 소포를 추적할 수 있습니다. 탁자가 무거워 받을 사람이 집에 있어야 합니다. 아무도 없으면 기사가 다음 날 다시 갑니다. 두 번 시도한 뒤에는 창고로 돌아옵니다.',
    questions: [
      ['어휘', ['confirm', 'confuse', 'compete', 'conclude'], '발송되었다는 사실을 "확인해 드리다"이므로 confirm that이 맞다.'],
      ['문장 넣기', ['Your tracking number is listed below.', 'We no longer sell this table.', 'Please return the chair by Friday.', 'Our garden center is hiring.'], '다음 문장의 it으로 소포를 추적한다고 했으므로 it은 배송 조회 번호이다.'],
      ['문법', ['to receive', 'received', 'receives', 'has received'], '"받기 위해"라는 목적을 나타내는 to부정사이다.'],
      ['어휘', ['returned', 'repaired', 'replaced', 'recommended'], '두 번 배송에 실패하면 창고로 "돌아간다"는 내용이다.'],
    ],
  },
  {
    title: '직원 할인 안내', kind: '공지',
    text: `Beginning in July, all full-time staff will receive a 20 percent discount at the café on the first floor. {{1}} the discount, simply show your employee badge when you pay. Part-time staff will be {{2}} for the same discount after six months of service.\n\nThe discount applies to food and drinks only. {{3}} Questions about the program {{4}} to Mr. Osei in Human Resources.`,
    ko: '7월부터 모든 정규직은 1층 카페에서 20% 할인을 받습니다. 할인을 받으려면 결제할 때 사원증을 보여 주면 됩니다. 시간제 직원은 6개월 근무 후 같은 할인을 받을 수 있습니다. 할인은 음식과 음료에만 적용됩니다. 컵과 티셔츠는 정가에 판매합니다. 문의는 인사팀 오세이 씨에게 보내 주세요.',
    questions: [
      ['문법', ['To receive', 'Receiving', 'Received', 'Receives'], '문장 앞에서 "받으려면"이라는 목적을 나타내는 to부정사이다.'],
      ['어휘', ['eligible', 'responsible', 'available', 'comfortable'], 'be eligible for는 "~을 받을 자격이 있다"이다. responsible for는 "~을 책임지는"이다.'],
      ['문장 넣기', ['Mugs and T-shirts will be sold at the regular price.', 'The café will close at the end of June.', 'Employees should wear their badges at all times.', 'The first floor is being painted.'], '음식과 음료에만 적용된다는 문장 뒤이므로 할인이 안 되는 물건이 이어진다.'],
      ['문법', ['should be sent', 'should send', 'sending', 'have sent'], '질문은 보내지는 대상이므로 수동태가 온다.'],
    ],
  },
  {
    title: '지역 신문 기사', kind: '기사',
    text: `MILLBROOK (April 9) - A new bicycle path {{1}} the train station with Millbrook College will open this Saturday. The path is four kilometers long and is {{2}} lit at night, making it safe for students who study late. {{3}} Mayor Judith Cole will ride the path with local children at 10 a.m. "This project was {{4}} by the residents, and I hope they will use it every day," she said.`,
    ko: '기차역과 밀브룩 대학을 잇는 새 자전거 길이 이번 토요일에 열린다. 길이는 4킬로미터이고 밤에 밝게 조명이 켜져 늦게까지 공부하는 학생에게 안전하다. 개통을 축하하는 짧은 행사가 계획되어 있다. 주디스 콜 시장이 오전 10시에 아이들과 함께 달린다. "주민들이 요청한 사업이니 매일 이용해 주시면 좋겠습니다"라고 시장은 말했다.',
    questions: [
      ['문법', ['connecting', 'connects', 'connected', 'connection'], '동사 will open이 있으므로 path를 꾸미는 현재분사가 온다. 길이 두 곳을 "잇는" 것이므로 능동이다.'],
      ['문법', ['brightly', 'bright', 'brighten', 'brightness'], '과거분사 lit을 꾸미는 부사 자리이다.'],
      ['문장 넣기', ['A short event is planned to celebrate the opening.', 'The train station was built in 1920.', 'Bicycles are not allowed on the path.', 'The college will reduce its fees.'], '다음 문장에서 시장이 10시에 아이들과 달린다고 했으므로 개통 행사를 알리는 문장이 맞다.'],
      ['어휘', ['requested', 'replaced', 'rejected', 'reminded'], '주민이 원해서 한 사업이고 매일 써 달라고 했으므로 "요청된"이 맞다.'],
    ],
  },
  {
    title: '호텔 후기 답변', kind: '웹 답글',
    text: `Dear Mr. Pavlov,\n\nThank you for taking the time to review your stay at the Lakeview Inn. We were happy to read that you enjoyed the breakfast and the {{1}} of our front desk staff. {{2}}, we were sorry to hear that your room was noisy. {{3}} All of them should be finished by the end of next month.\n\nWe hope you will give us another chance. Please mention this message {{4}} you book, and we will give you a room on the quiet side of the building.`,
    ko: '레이크뷰 인 숙박 후기를 남겨 주셔서 감사합니다. 아침 식사와 안내 데스크 직원의 친절함이 좋으셨다니 기쁩니다. 하지만 방이 시끄러우셨다니 죄송합니다. 모든 객실의 창문을 더 두꺼운 것으로 바꾸고 있습니다. 다음 달 말까지 모두 끝날 것입니다. 다시 기회를 주시면 좋겠습니다. 예약하실 때 이 메시지를 말씀해 주시면 조용한 쪽 방을 드리겠습니다.',
    questions: [
      ['문법', ['friendliness', 'friendly', 'friend', 'friendlier'], '관사 the와 of 사이의 명사 자리이고 직원의 "친절함"이라는 뜻이다.'],
      ['연결어', ['However', 'Therefore', 'Similarly', 'For instance'], '좋았던 점에서 불편했던 점으로 내용이 바뀌므로 However가 맞다.'],
      ['문장 넣기', ['We are replacing the windows in our rooms with thicker ones.', 'Breakfast is served from seven to ten.', 'Our front desk is open all night.', 'The lake is popular with families.'], '소음에 대한 대책이면서 다음 문장의 All of them이 가리킬 수 있는 것은 the windows이다.'],
      ['문법', ['when', 'despite', 'during', 'what'], '뒤에 주어와 동사 you book이 있으므로 접속사 when이 맞다.'],
    ],
  },
  {
    title: '도서관 회원 갱신', kind: '이메일',
    text: `Dear Library Member,\n\nYour membership will {{1}} on September 30. To continue borrowing books, please renew it online or at any branch. Renewal is free and takes {{2}} than two minutes.\n\nThis year, members can also borrow e-books and audiobooks. {{3}} Simply sign in with your card number and choose a title.\n\nIf you do not wish to renew, no action is {{4}}. Your account will be closed automatically.`,
    ko: '회원 자격이 9월 30일에 만료됩니다. 계속 책을 빌리려면 온라인이나 아무 지점에서 갱신해 주세요. 갱신은 무료이고 2분도 걸리지 않습니다. 올해부터 전자책과 오디오북도 빌릴 수 있습니다. 모두 저희 앱에서 이용할 수 있습니다. 카드 번호로 로그인하고 제목을 고르기만 하면 됩니다. 갱신을 원하지 않으면 아무것도 하지 않아도 됩니다. 계정은 자동으로 닫힙니다.',
    questions: [
      ['어휘', ['expire', 'expand', 'expect', 'explain'], '회원 자격이 "만료되다"는 expire이다.'],
      ['문법', ['less', 'little', 'least', 'fewest'], '뒤에 than이 있으므로 비교급이 온다.'],
      ['문장 넣기', ['Both are available through our mobile app.', 'The main branch is closed on Sundays.', 'Late fees have increased.', 'Printed books are heavier.'], 'Both가 앞의 e-books and audiobooks를 받고, 다음 문장의 sign in과도 이어진다.'],
      ['어휘', ['required', 'admired', 'inspired', 'acquired'], 'no action is required는 "따로 할 일이 없다"는 안내문 표현이다.'],
    ],
  },
  {
    title: '세미나 초대', kind: '이메일',
    text: `Dear Dr. Lindqvist,\n\nI am writing to invite you to speak at our annual health conference, {{1}} will be held in Denver on October 12 and 13. Last year, more than 600 doctors and nurses attended. We would be honored if you would talk about your {{2}} research on sleep.\n\n{{3}} We will also pay for your flight and two nights at the conference hotel.\n\nPlease let me know by June 1 {{4}} you are able to join us.\n\nSincerely,\nCarla Mendes`,
    ko: '10월 12일과 13일 덴버에서 열리는 연례 보건 학회의 연사로 모시고자 합니다. 작년에는 의사와 간호사 600명 이상이 참석했습니다. 최근 수면 연구에 대해 말씀해 주시면 영광이겠습니다. 연사에게는 1,000달러의 사례금을 드립니다. 항공료와 학회 호텔 2박 비용도 부담합니다. 참석하실 수 있는지 6월 1일까지 알려 주세요.',
    questions: [
      ['문법', ['which', 'who', 'where', 'what'], '선행사 conference가 사물이고 will be held의 주어가 빠졌으므로 주격 관계대명사 which가 맞다.'],
      ['어휘', ['recent', 'absent', 'frequent', 'silent'], '"최근 연구"이므로 recent가 자연스럽다.'],
      ['문장 넣기', ['Speakers receive a payment of $1,000.', 'Sleep is important for everyone.', 'The conference was canceled last year.', 'Denver is known for its mountains.'], '다음 문장이 also pay로 시작하므로 앞에도 비용을 주는 내용이 있어야 한다.'],
      ['문법', ['whether', 'unless', 'although', 'because'], 'let me know의 목적어로 "~인지 아닌지"를 이끄는 whether가 맞다.'],
    ],
  },
  {
    title: '설명서 안내', kind: '제품 안내문',
    text: `Thank you for choosing the CleanAir 200. Before using the machine for the first time, {{1}} the plastic cover from the filter. Place the machine at least 30 centimeters from the wall so that air can move {{2}} around it.\n\nThe filter should be changed every six months. {{3}} When it turns red, it is time for a new one. Never wash the filter, {{4}} water will damage it.`,
    ko: '클린에어 200을 선택해 주셔서 감사합니다. 처음 사용하기 전에 필터의 비닐 덮개를 벗기세요. 공기가 자유롭게 움직이도록 벽에서 30센티미터 이상 떨어뜨려 놓으세요. 필터는 6개월마다 갈아야 합니다. 앞면의 작은 표시등이 알려 줍니다. 빨간색이 되면 새것으로 바꿀 때입니다. 물이 손상시키므로 필터를 씻지 마세요.',
    questions: [
      ['문법', ['remove', 'removing', 'removed', 'to remove'], '주어 없이 지시하는 명령문이므로 동사원형이 온다.'],
      ['문법', ['freely', 'free', 'freedom', 'freed'], '동사 move를 꾸미는 부사 자리이다.'],
      ['문장 넣기', ['A small light on the front will remind you.', 'The machine comes in three colors.', 'You can also use it outdoors.', 'The wall should be painted white.'], '다음 문장의 it turns red가 가리킬 수 있는 것은 a small light이다.'],
      ['연결어', ['because', 'so', 'unless', 'while'], '씻지 말라는 지시의 이유가 이어지므로 because가 맞다.'],
    ],
  },
  {
    title: '구인 광고', kind: '광고',
    text: `Harbor Travel is looking for a customer service representative to join our {{1}} team. Over the past two years, we {{2}} from five employees to thirty.\n\nThe successful candidate will answer calls, book flights, and solve problems for travelers. Experience in the travel industry is helpful but not necessary. {{3}} You must, however, be able to work some weekends.\n\nTo apply, send your résumé to jobs@harbortravel.example {{4}} than March 15.`,
    ko: '하버 여행사가 성장하는 팀에 함께할 고객 서비스 담당자를 찾습니다. 지난 2년 동안 직원이 5명에서 30명으로 늘었습니다. 합격자는 전화를 받고 항공편을 예약하고 여행객의 문제를 해결합니다. 여행업 경험은 있으면 좋지만 꼭 필요하지는 않습니다. 필요한 것은 모두 가르쳐 드립니다. 다만 주말에 가끔 일할 수 있어야 합니다. 3월 15일까지 이력서를 보내 주세요.',
    questions: [
      ['문법', ['growing', 'grows', 'grow', 'growth'], 'team을 꾸미는 형용사 자리이며 "성장하는 팀"이라는 뜻이다.'],
      ['문법', ['have grown', 'grow', 'will grow', 'are growing'], 'Over the past two years는 현재완료와 함께 쓴다.'],
      ['문장 넣기', ['We will teach you everything you need to know.', 'Flights are cheaper in the winter.', 'Our office was closed for two years.', 'Travelers should arrive early.'], '경험이 꼭 필요하지 않다는 말 뒤에 가르쳐 준다는 설명이 이어지는 것이 자연스럽다.'],
      ['어휘', ['no later', 'no longer', 'not only', 'no sooner'], 'no later than은 "늦어도 ~까지"이다. 기한을 말할 때 자주 나온다.'],
    ],
  },
  {
    title: '주차 요금 변경', kind: '편지',
    text: `Dear Customer,\n\nFrom January 1, the monthly fee for parking at Grove Garage will {{1}} from $80 to $90. This is the first change in five years, and it will help us pay for better lighting and new security cameras.\n\n{{2}} If you pay for a full year in December, you can keep the {{3}} price of $80 a month.\n\nTo take advantage of this offer, please visit the office or call 555-0134. We appreciate your {{4}} support.`,
    ko: '1월 1일부터 그로브 주차장의 월 요금이 80달러에서 90달러로 오릅니다. 5년 만의 첫 변경이며, 더 나은 조명과 새 보안 카메라 비용에 쓰입니다. 현재 고객에게는 특별한 제안이 있습니다. 12월에 1년 치를 내시면 월 80달러인 현재 가격을 유지할 수 있습니다. 이용하시려면 사무실에 오시거나 전화해 주세요. 계속 이용해 주셔서 감사합니다.',
    questions: [
      ['어휘', ['increase', 'invite', 'include', 'improve'], '80달러에서 90달러로 오르므로 increase가 맞다.'],
      ['문장 넣기', ['We have a special offer for current customers.', 'The garage will be closed in January.', 'Cameras are not permitted in the office.', 'Parking on the street is free.'], '뒤에서 1년 치를 미리 내면 현재 가격을 유지할 수 있다고 하고, this offer라고 다시 부른다.'],
      ['어휘', ['present', 'absent', 'distant', 'instant'], '아직 오르기 전의 "현재 가격"이므로 present가 맞다.'],
      ['문법', ['continued', 'continue', 'continues', 'continuation'], '명사 support를 꾸미는 과거분사이다. continued support는 "변함없는 성원"이다.'],
    ],
  },
  {
    title: '회의록 공유', kind: '이메일',
    text: `Hi team,\n\nThank you all for attending this morning's meeting. {{1}} are the main points we agreed on.\n\nFirst, the new Web site will be launched on August 1. Second, Tomas will take photographs of all our products {{2}} the end of June. {{3}} Finally, we will meet every Tuesday at 9 a.m. until the project is {{4}}.\n\nIf I missed anything, please reply to this message.\n\nAnika`,
    ko: '오늘 아침 회의에 참석해 주셔서 감사합니다. 합의한 주요 사항은 다음과 같습니다. 첫째, 새 웹사이트는 8월 1일에 엽니다. 둘째, 토마스 씨가 6월 말까지 모든 제품 사진을 찍습니다. 그다음 샤론 씨가 제품마다 짧은 설명을 씁니다. 마지막으로 프로젝트가 끝날 때까지 매주 화요일 오전 9시에 만납니다. 빠진 것이 있으면 답장해 주세요.',
    questions: [
      ['문법', ['Below', 'Under', 'Beneath of', 'Down'], '"아래에 ~이 있다"는 뜻으로 부사 Below가 앞에 나오고 주어와 동사가 뒤바뀐 문장이다.'],
      ['문법', ['by', 'until', 'since', 'while'], '사진을 끝내야 하는 기한이므로 by가 맞다. until은 계속되는 일에 쓴다.'],
      ['문장 넣기', ['Sharon will then write a short description of each one.', 'The meeting room was too small.', 'Tuesday is a national holiday.', 'Our old products are no longer sold.'], 'each one이 앞의 products를 받고 then이 사진 다음 순서를 나타낸다.'],
      ['어휘', ['complete', 'complex', 'compact', 'common'], '프로젝트가 "끝난" 상태를 말하므로 complete가 맞다.'],
    ],
  },
  {
    title: '식당 재개장', kind: '보도 자료',
    text: `FOR IMMEDIATE RELEASE\n\nAfter three months of renovation, Mario's Kitchen will {{1}} its doors again on November 3. The dining room is now twice as large {{2}} before, and a new terrace offers views of the river. {{3}} Favorites such as the seafood pasta will stay, but ten new dishes will be added.\n\nTo celebrate, the restaurant will give a free dessert to {{4}} customer during the first week. Reservations are recommended.`,
    ko: '석 달간의 보수를 마치고 마리오스 키친이 11월 3일에 다시 문을 엽니다. 식사 공간은 전보다 두 배 넓어졌고, 새 테라스에서는 강이 보입니다. 메뉴도 바뀌었습니다. 해산물 파스타 같은 인기 메뉴는 남지만 새 요리 열 가지가 더해집니다. 이를 기념해 첫 주에는 모든 손님에게 디저트를 무료로 드립니다. 예약을 권합니다.',
    questions: [
      ['어휘', ['open', 'lock', 'knock', 'paint'], 'open its doors는 가게가 "문을 열다, 영업을 시작하다"이다.'],
      ['문법', ['as', 'than', 'so', 'like'], 'twice as large as는 "~보다 두 배 큰"이라는 배수 비교이다.'],
      ['문장 넣기', ['The menu has also changed.', 'The river is popular with swimmers.', 'The chef has retired.', 'Parking will no longer be available.'], '다음 문장이 남는 음식과 더해지는 음식을 말하므로 메뉴가 바뀌었다는 문장이 맞다.'],
      ['문법', ['every', 'all', 'most', 'several'], '단수 명사 customer 앞에 올 수 있는 것은 every뿐이다.'],
    ],
  },
  {
    title: '환불 정책', kind: '웹페이지',
    text: `Our Return Policy\n\nWe want you to be completely {{1}} with your purchase. If you are not, you may return any item within 30 days for a full refund. The item must be {{2}} and in its original packaging.\n\nTo start a return, fill out the form on our Web site. {{3}} Attach it to the outside of the box and drop the package off at any post office. Refunds are {{4}} issued within five business days after we receive the item.`,
    ko: '구매에 완전히 만족하시기를 바랍니다. 그렇지 않다면 30일 안에 전액 환불로 반품할 수 있습니다. 상품은 쓰지 않은 상태로 원래 포장에 있어야 합니다. 반품하려면 웹사이트의 양식을 작성하세요. 반송 라벨을 이메일로 보내 드립니다. 상자 겉면에 붙여 아무 우체국에나 맡기세요. 환불은 보통 상품을 받은 뒤 영업일 5일 안에 처리됩니다.',
    questions: [
      ['문법', ['satisfied', 'satisfying', 'satisfaction', 'satisfy'], '사람이 만족을 느끼는 것이므로 과거분사 satisfied가 맞다.'],
      ['어휘', ['unused', 'unusual', 'unable', 'unlikely'], '반품 조건이므로 "쓰지 않은"이 맞다.'],
      ['문장 넣기', ['We will then send you a shipping label by e-mail.', 'Our stores are open every day.', 'Prices may change during a sale.', 'Post offices are busy in December.'], '다음 문장에서 it을 상자 겉에 붙이라고 했으므로 it은 shipping label이다.'],
      ['문법', ['normally', 'normal', 'norm', 'normalize'], '수동태 are issued 사이에서 동사를 꾸미는 부사 자리이다.'],
    ],
  },
  {
    title: '퇴임 소식', kind: '회람',
    text: `To: All staff\nSubject: Farewell to Mr. Brandt\n\nAfter 28 years with the company, Stefan Brandt will {{1}} at the end of this month. Mr. Brandt joined us as a delivery driver and later became head of logistics, a position he {{2}} for the last twelve years. {{3}} Thanks to his ideas, our average delivery time fell from five days to two.\n\nA farewell lunch will be held on Friday, June 27, at noon in the cafeteria. Please tell Ms. Ito by Wednesday if you plan {{4}}.`,
    ko: '28년간 함께한 슈테판 브란트 씨가 이달 말 퇴임합니다. 브란트 씨는 배송 기사로 입사해 물류 책임자가 되었고 지난 12년간 그 자리를 맡아 왔습니다. 그는 여러 면에서 회사를 바꾸었습니다. 그의 아이디어 덕분에 평균 배송 기간이 5일에서 2일로 줄었습니다. 환송 점심은 6월 27일 금요일 정오에 구내식당에서 합니다. 참석하실 분은 수요일까지 이토 씨에게 알려 주세요.',
    questions: [
      ['어휘', ['retire', 'hire', 'require', 'repair'], '제목이 Farewell이고 28년 근무 뒤이므로 "퇴임하다"가 맞다.'],
      ['문법', ['has held', 'holds', 'will hold', 'holding'], 'for the last twelve years가 있으므로 현재완료가 맞다.'],
      ['문장 넣기', ['He changed the company in many ways.', 'The cafeteria serves lunch until two.', 'We are looking for new drivers.', 'He was born in Hamburg.'], '다음 문장이 그의 아이디어로 배송이 빨라진 예를 들므로 그가 끼친 변화를 말하는 문장이 맞다.'],
      ['문법', ['to attend', 'attending', 'attended', 'attend'], 'plan은 to부정사를 목적어로 갖는다.'],
    ],
  },
  {
    title: '설문 참여 요청', kind: '이메일',
    text: `Dear Mr. Rao,\n\nYou recently {{1}} our Riverside branch to open an account. We would like to know how we did. Please take a moment to complete a short survey. {{2}}\n\nYour answers will be kept private and will be used only to improve our service. {{3}} a thank-you gift, you will receive a $10 coupon for the café next door.\n\nThe survey will be open until May 31. We look forward to {{4}} from you.\n\nCentral Bank`,
    ko: '최근 리버사이드 지점에 오셔서 계좌를 만드셨습니다. 저희 서비스가 어떠셨는지 알고 싶습니다. 잠시 시간을 내어 짧은 설문에 답해 주세요. 질문은 다섯 개뿐입니다. 답변은 비공개로 보관하며 서비스 개선에만 씁니다. 감사 선물로 옆 카페의 10달러 쿠폰을 드립니다. 설문은 5월 31일까지입니다. 답변을 기다리겠습니다.',
    questions: [
      ['문법', ['visited', 'visit', 'have been visited', 'will visit'], 'recently와 함께 이미 끝난 일을 말하므로 과거 시제가 맞다.'],
      ['문장 넣기', ['There are only five questions.', 'Our branch will move next year.', 'Your account has been closed.', 'The café opens at eight.'], '짧은 설문이라고 한 뒤이므로 얼마나 짧은지 알려 주는 문장이 이어진다.'],
      ['문법', ['As', 'Like', 'By', 'To'], '"감사 선물로"라는 뜻의 자격을 나타내는 전치사 As가 맞다.'],
      ['문법', ['hearing', 'hear', 'heard', 'be heard'], 'look forward to의 to는 전치사이므로 동명사가 온다.'],
    ],
  },
  {
    title: '재택근무 지침', kind: '사내 지침',
    text: `Working from Home: Guidelines\n\nEmployees may work from home up to two days a week with their manager's {{1}}. Requests should be made at least one week in advance.\n\nWhile working from home, please be available by phone and e-mail during {{2}} office hours. Company laptops must be used for all work. {{3}} This rule protects our customers' information.\n\nManagers may ask employees to come to the office for important meetings, {{4}} on a day when they had planned to work from home.`,
    ko: '직원은 관리자의 승인을 받아 일주일에 이틀까지 재택근무를 할 수 있습니다. 신청은 적어도 일주일 전에 해야 합니다. 재택근무 중에는 정규 근무 시간에 전화와 이메일로 연락이 되어야 합니다. 모든 업무에는 회사 노트북을 써야 합니다. 파일을 개인 기기에 저장하지 마세요. 이 규칙은 고객 정보를 보호합니다. 중요한 회의가 있으면 재택근무를 하려던 날이라도 출근을 요청할 수 있습니다.',
    questions: [
      ['어휘', ['permission', 'admission', 'mission', 'commission'], '관리자의 "허락"을 받아야 하므로 permission이 맞다. admission은 "입장"이다.'],
      ['어휘', ['regular', 'popular', 'similar', 'particular'], 'regular office hours는 "정규 근무 시간"이다.'],
      ['문장 넣기', ['Do not save files on personal devices.', 'Laptops can be heavy to carry.', 'Meetings usually last an hour.', 'The office is near the subway.'], '회사 노트북을 쓰라는 말과 고객 정보를 보호하는 규칙이라는 말 사이에는 기기에 관한 규칙이 와야 한다.'],
      ['문법', ['even', 'ever', 'much', 'so'], '"~인 날이라도"라고 강조하는 부사 even이 맞다.'],
    ],
  },
];
