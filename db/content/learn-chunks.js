/**
 * 긴 문장 끊어 읽기.
 * items: { ko: 전체 뜻, chunks: [영어, 우리말, 역할, 진짜 동사가 아닌 이유(선택)] }
 * 역할이 '동사'인 덩어리가 진짜 동사이고 문장마다 하나이다.
 */
module.exports = [
  {
    title: '주어 뒤에 전치사구가 낀 문장', tip: 'of, in, for로 시작하는 덩어리를 묶으면 주어와 동사가 붙는다.',
    items: [
      { ko: '3층 공사 일정이 바뀌었다.', chunks: [['The schedule', '일정이', '주어'], ['for the construction', '공사의', '꾸밈말'], ['on the third floor', '3층에서 하는', '꾸밈말'], ['has changed.', '바뀌었다', '동사']] },
      { ko: '시내 두 지점의 직원들은 다음 주에 교육을 받을 것이다.', chunks: [['Employees', '직원들은', '주어'], ['at the two downtown branches', '시내 두 지점의', '꾸밈말'], ['will receive', '받을 것이다', '동사'], ['training', '교육을', '목적어'], ['next week.', '다음 주에', '꾸밈말']] },
      { ko: '지난달 고객 설문 결과는 매우 긍정적이었다.', chunks: [['The results', '결과는', '주어'], ['of the customer survey', '고객 설문의', '꾸밈말'], ['from last month', '지난달의', '꾸밈말'], ['were', '이었다', '동사'], ['very positive.', '매우 긍정적인', '보어']] },
      { ko: '새 주차장 이용 규칙은 정문 옆에 붙어 있다.', chunks: [['The rules', '규칙은', '주어'], ['for using the new parking lot', '새 주차장을 쓰는', '꾸밈말', 'using은 전치사 for 뒤의 동명사라 진짜 동사가 아니다.'], ['are posted', '붙어 있다', '동사'], ['next to the main gate.', '정문 옆에', '꾸밈말']] },
    ],
  },
  {
    title: '분사가 뒤에서 꾸미는 문장', tip: '명사 바로 뒤의 -ing와 -ed는 진짜 동사가 아닐 때가 많다. 뒤에 동사가 또 있는지 본다.',
    items: [
      { ko: '어제 배달된 상자들에는 새 노트북이 들어 있다.', chunks: [['The boxes', '상자들에는', '주어'], ['delivered yesterday', '어제 배달된', '꾸밈말', 'delivered는 boxes를 꾸미는 과거분사이다. 상자가 배달하는 것이 아니다.'], ['contain', '들어 있다', '동사'], ['new laptops.', '새 노트북이', '목적어']] },
      { ko: '회의에 참석하는 관리자들은 명찰을 달아야 한다.', chunks: [['Managers', '관리자들은', '주어'], ['attending the conference', '회의에 참석하는', '꾸밈말', 'attending은 Managers를 꾸미는 현재분사이다.'], ['must wear', '달아야 한다', '동사'], ['name tags.', '명찰을', '목적어']] },
      { ko: '지역 예술가들이 그린 그림이 로비에 걸려 있다.', chunks: [['Paintings', '그림이', '주어'], ['created by local artists', '지역 예술가들이 그린', '꾸밈말', 'created는 뒤에 by가 있는 과거분사이다.'], ['are displayed', '걸려 있다', '동사'], ['in the lobby.', '로비에', '꾸밈말']] },
      { ko: '환불을 원하는 고객은 영수증을 보여 주어야 한다.', chunks: [['Customers', '고객은', '주어'], ['wishing to get a refund', '환불받기를 원하는', '꾸밈말', 'wishing은 Customers를 꾸미는 현재분사이다.'], ['should show', '보여 주어야 한다', '동사'], ['their receipts.', '영수증을', '목적어']] },
    ],
  },
  {
    title: '관계대명사가 낀 문장', tip: 'who, which, that 뒤의 첫 동사는 꾸밈말 속 동사이다. 진짜 동사는 그다음에 온다.',
    items: [
      { ko: '로고를 디자인한 직원이 상을 받았다.', chunks: [['The employee', '직원이', '주어'], ['who designed the logo', '로고를 디자인한', '꾸밈말', 'designed는 who절 안의 동사이다.'], ['received', '받았다', '동사'], ['an award.', '상을', '목적어']] },
      { ko: '우리가 지난주에 주문한 의자들이 도착했다.', chunks: [['The chairs', '의자들이', '주어'], ['that we ordered last week', '우리가 지난주에 주문한', '꾸밈말', 'ordered는 that절 안의 동사이다. 주어도 we이다.'], ['have arrived.', '도착했다', '동사']] },
      { ko: '본사가 부산에 있는 그 회사는 천 명을 고용한다.', chunks: [['The company,', '그 회사는', '주어'], ['whose main office is in Busan,', '본사가 부산에 있는', '꾸밈말', 'is는 whose절 안의 동사이다.'], ['employs', '고용한다', '동사'], ['1,000 people.', '천 명을', '목적어']] },
      { ko: '당신이 보낸 보고서는 아주 유용했다.', chunks: [['The report', '보고서는', '주어'], ['you sent', '당신이 보낸', '꾸밈말', 'sent 앞에 관계대명사 that이 생략되었다. 주어는 you이다.'], ['was', '이었다', '동사'], ['very useful.', '아주 유용한', '보어']] },
    ],
  },
  {
    title: '앞에 긴 꾸밈말이 있는 문장', tip: '쉼표가 나올 때까지 통째로 묶는다. 쉼표 뒤가 진짜 주어이다.',
    items: [
      { ko: '비가 많이 왔지만 축제는 예정대로 시작했다.', chunks: [['Although it rained heavily,', '비가 많이 왔지만', '꾸밈말', 'rained는 Although절 안의 동사이다.'], ['the festival', '축제는', '주어'], ['started', '시작했다', '동사'], ['as scheduled.', '예정대로', '꾸밈말']] },
      { ko: '1920년에 지어진 그 극장은 도시에서 가장 오래된 건물이다.', chunks: [['Built in 1920,', '1920년에 지어진', '꾸밈말', 'Built는 분사구문이다. 주어 없이 문장 앞에 왔다.'], ['the theater', '그 극장은', '주어'], ['is', '이다', '동사'], ['the oldest building in the city.', '도시에서 가장 오래된 건물', '보어']] },
      { ko: '비용을 줄이기 위해 회사는 더 작은 사무실로 옮겼다.', chunks: [['To reduce costs,', '비용을 줄이기 위해', '꾸밈말', 'To reduce는 to부정사라 문장의 동사가 못 된다.'], ['the company', '회사는', '주어'], ['moved', '옮겼다', '동사'], ['to a smaller office.', '더 작은 사무실로', '꾸밈말']] },
      { ko: '계약서에 서명하기 전에 모든 쪽을 읽어 보세요.', chunks: [['Before signing the contract,', '계약서에 서명하기 전에', '꾸밈말', 'signing은 Before 뒤의 -ing이다.'], ['please', '부디', '꾸밈말'], ['read', '읽어 보세요', '동사'], ['every page.', '모든 쪽을', '목적어']] },
    ],
  },
  {
    title: '주어 자체가 긴 문장', tip: '동명사, that절, what절이 주어이면 덩어리 전체를 하나로 보고 단수 동사를 찾는다.',
    items: [
      { ko: '큰 행사를 준비하는 일은 많은 시간이 걸린다.', chunks: [['Organizing large events', '큰 행사를 준비하는 일은', '주어', 'Organizing은 주어가 되는 동명사이다.'], ['takes', '걸린다', '동사'], ['a lot of time.', '많은 시간이', '목적어']] },
      { ko: '고객이 가장 원하는 것은 빠른 배송이다.', chunks: [['What customers want most', '고객이 가장 원하는 것은', '주어', 'want는 What절 안의 동사이다.'], ['is', '이다', '동사'], ['fast delivery.', '빠른 배송', '보어']] },
      { ko: '우리가 직원을 더 뽑아야 하는지는 월요일에 논의될 것이다.', chunks: [['Whether we should hire more staff', '우리가 직원을 더 뽑아야 하는지는', '주어', 'should hire는 Whether절 안의 동사이다.'], ['will be discussed', '논의될 것이다', '동사'], ['on Monday.', '월요일에', '꾸밈말']] },
      { ko: '자격증이 있는 지원자의 수가 두 배가 되었다.', chunks: [['The number of applicants', '지원자의 수가', '주어'], ['with a license', '자격증이 있는', '꾸밈말'], ['has doubled.', '두 배가 되었다', '동사']] },
    ],
  },
  {
    title: '목적어 자리에 절이 온 문장', tip: '첫 번째 동사가 진짜 동사이다. that 뒤는 통째로 목적어이다.',
    items: [
      { ko: '설문은 대부분의 고객이 온라인 쇼핑을 더 좋아한다는 것을 보여 준다.', chunks: [['The survey', '설문은', '주어'], ['shows', '보여 준다', '동사'], ['that most customers prefer online shopping.', '대부분의 고객이 온라인 쇼핑을 더 좋아한다는 것을', '목적어', 'prefer는 that절 안의 동사이다.']] },
      { ko: '관리자는 직원들에게 승강기가 닫힐 것이라고 알렸다.', chunks: [['The manager', '관리자는', '주어'], ['informed', '알렸다', '동사'], ['the staff', '직원들에게', '목적어'], ['that the elevator would be closed.', '승강기가 닫힐 것이라고', '목적어', 'would be closed는 that절 안의 동사이다.']] },
      { ko: '위원회는 아직 제안을 받아들일지 결정하지 않았다.', chunks: [['The committee', '위원회는', '주어'], ['has not decided', '아직 결정하지 않았다', '동사'], ['whether to accept the proposal.', '제안을 받아들일지', '목적어', 'to accept는 to부정사라 문장의 동사가 못 된다.']] },
      { ko: '새 관리자는 사무실이 훨씬 조용해졌다고 말했다.', chunks: [['The new manager', '새 관리자는', '주어'], ['said', '말했다', '동사'], ['the office had become much quieter.', '사무실이 훨씬 조용해졌다고', '목적어', 'had become은 said 뒤에 that이 생략된 절 안의 동사이다.']] },
    ],
  },
];
