/** 리딩 문법: 관계사 집중. 형식은 learn-sentence.js와 같다. */
module.exports = [
  {
    id: 'grelative', title: '관계대명사 집중', focus: true,
    lessons: [
      {
        id: 'relative', no: 46, title: '관계대명사란', summary: '두 문장을 하나로 붙이는 접착제', drill: '대명사·관계사', type: 'relative',
        asks: '앞 명사가 사람인지 사물인지, 뒤 문장에 무엇이 빠졌는지', bait: '접속사가 없는데 일반 대명사 he, it, them을 넣게 낚는다.',
        parts: [
          ['접속사 + 대명사', '앞 명사(선행사)를 다시 말하는 대명사를 who, which, that으로 바꾸면 두 문장이 하나가 된다.', { table: [
            ['단계', '문장'], ['두 문장', 'I met a man. He fixes cars.'], ['He를 who로', 'I met a man who fixes cars.'],
          ], examples: [['I met a man [who] fixes cars.', '차를 고치는 남자를 만났다.'], ['This is the bag [which] I bought.', '이것은 내가 산 가방이다.']] }],
          ['뒤 문장에는 명사 하나가 빠져 있다', '대명사가 관계대명사로 바뀌어 앞으로 갔으므로 원래 자리가 비어 있다. 이 빈자리를 찾는 것이 핵심이다.', { examples: [
            ['the clerk [who] (   ) helped me', '나를 도와준 직원. 주어 자리가 비었다'], ['the desk [which] I ordered (   )', '내가 주문한 책상. 목적어 자리가 비었다'],
          ] }],
          ['한 장으로 보는 표', '앞 명사와 빠진 자리, 두 가지만 보면 된다.', { table: [
            ['앞 명사', '주어가 빠짐', '목적어가 빠짐', '"~의"가 빠짐'], ['사람', 'who, that', 'who(m), that', 'whose'], ['사물', 'which, that', 'which, that', 'whose'],
          ], examples: [['the singer [who] won the prize', '상을 받은 가수. 사람, 주어가 빠짐'], ['the song [that] everyone knows', '모두가 아는 노래. 사물, 목적어가 빠짐']] }],
        ],
        exam: ['보기에 who, which, whose, whom이 섞여 있으면 앞 명사, 뒤 빈자리 순서로 본다.', 'he, she, it, they, them은 문장을 잇지 못한다. 동사가 둘인데 접속사가 없으면 바로 지운다.'],
        traps: ['앞 명사가 바로 앞에 없을 수도 있다. the manager of the store who speaks Korean에서 who는 the manager를 가리킨다.', 'that은 만능이지만 쉼표와 전치사 뒤에는 못 쓴다.'],
        blanks: [
          ['I know the woman [who|관계대명사] runs this shop.', '나는 이 가게를 운영하는 사람을 안다.'],
          ['The train [which|관계대명사] goes to Busan is late.', '부산으로 가는 기차가 늦는다.'],
          ['He is the only person [that|관계대명사] can help us.', '그는 우리를 도울 수 있는 유일한 사람이다.'],
          ['The guests who [stayed|stay] last night have left.', '어젯밤 묵은 손님들은 떠났다.'],
          ['This is a story that [makes|make] people laugh.', '이것은 사람들을 웃게 하는 이야기이다.'],
          ['The house [which|관계대명사] we saw yesterday was sold.', '어제 본 집은 팔렸다.'],
        ],
        quiz: [
          ['We need a translator ------- speaks both French and Arabic.', ['who', 'he', 'which', 'whose'], '두 동사 need와 speaks를 이어야 하고 앞이 사람이며 주어가 빠졌으므로 who이다.', ['대명사는 문장을 잇지 못한다', '사물 뒤에 쓴다', '뒤에 명사가 와야 한다']],
          ['The hotel offers a breakfast ------- includes local dishes.', ['that', 'who', 'it', 'what'], '앞이 사물이고 includes의 주어가 빠졌으므로 that이다.', ['사람 뒤에 쓴다', '대명사는 문장을 잇지 못한다', '앞에 명사가 없을 때 쓴다']],
          ['The gentleman ------- called yesterday did not leave his name.', ['who', 'which', 'whom', 'him'], '앞이 사람이고 called의 주어가 빠졌으므로 who이다.', ['사물 뒤에 쓴다', '목적어가 빠졌을 때 쓴다', '대명사는 문장을 잇지 못한다']],
          ['The company developed a phone ------- can be folded.', ['which', 'who', 'where', 'whose'], '앞이 사물이고 can be folded의 주어가 빠졌으므로 which이다.', ['사람 뒤에 쓴다', '뒤 문장이 완전해야 한다', '뒤에 명사가 와야 한다']],
          ['Ms. Hale is the lawyer ------- we met at the conference.', ['whom', 'which', 'she', 'whose'], '앞이 사람이고 met의 목적어가 빠졌으므로 whom이다.', ['사물 뒤에 쓴다', '대명사는 문장을 잇지 못한다', '뒤에 관사 없는 명사가 와야 한다']],
          ['Customers ------- spend over $50 receive free delivery.', ['who', 'they', 'which', 'whose'], '진짜 동사는 receive이다. 앞이 사람이고 spend의 주어가 빠졌으므로 who이다.', ['대명사는 문장을 잇지 못한다', '사물 뒤에 쓴다', '뒤에 명사가 와야 한다']],
          ['The bakery sells bread ------- is made without sugar.', ['that', 'it', 'who', 'what'], '앞이 사물이고 is의 주어가 빠졌으므로 that이다.', ['대명사는 문장을 잇지 못한다', '사람 뒤에 쓴다', '앞에 명사가 없을 때 쓴다']],
          ['The laptop ------- Mr. Shin is using belongs to the company.', ['that', 'whose', 'where', 'whom'], 'using의 목적어가 빠졌고 앞이 사물이므로 that이다.', ['뒤에 관사 없는 명사가 와야 한다', '뒤 문장이 완전해야 한다', '사람 뒤에 쓴다']],
          ['Applicants must submit a portfolio ------- shows their recent work.', ['which', 'who', 'it', 'whom'], '앞이 사물이고 shows의 주어가 빠졌으므로 which이다. 멀리 있는 Applicants에 낚이지 않는다.', ['맨 앞 Applicants를 보고 고르게 낚는다', '대명사는 문장을 잇지 못한다', '사람 뒤, 목적어가 빠졌을 때 쓴다']],
          ['The museum has a guide ------- can explain the paintings in Korean.', ['who', 'which', 'whom', 'whose'], '앞이 사람 a guide이고 can explain의 주어가 빠졌으므로 who이다.', ['museum을 보고 고르게 낚는다', '목적어가 빠졌을 때 쓴다', '뒤에 명사가 와야 한다']],
        ],
      },
      {
        id: 'relsubject', no: 47, title: '주격 관계대명사', summary: '바로 뒤에 동사가 오면 who, which', drill: '대명사·관계사', type: 'relative',
        asks: '빈칸 바로 뒤가 동사인지, 그 동사의 수가 맞는지', bait: '사람 앞이라고 whom을, 또는 바로 앞 명사에 수를 맞추게 낚는다.',
        parts: [
          ['뒤에 동사가 바로 온다', '주어가 빠졌으므로 관계대명사 바로 다음이 동사이다. 가장 자주 나오는 모양이다.', { examples: [
            ['the employee [who] [designed] the logo', '로고를 디자인한 직원'], ['a car [which] [runs] on electricity', '전기로 달리는 차'],
          ] }],
          ['동사는 앞 명사에 수를 맞춘다', 'who, which, that 자체는 단수도 복수도 아니다. 가리키는 앞 명사를 본다.', { examples: [
            ['[people] who [work] at night', '밤에 일하는 사람들. 복수'], ['[a person] who [works] at night', '밤에 일하는 사람. 단수'],
          ] }],
          ['사이에 끼어든 말', '관계대명사와 동사 사이에 부사나 "I think" 같은 말이 끼면 지우고 본다.', { examples: [
            ['the man [who] (I think) [is] the owner', '내 생각에 주인인 남자'], ['staff [who] (regularly) [travel] abroad', '자주 해외에 가는 직원'],
          ] }],
          ['주격 + be동사는 함께 빠진다', 'who is, which are를 빼면 뒤에서 꾸미는 분사나 형용사만 남는다.', { examples: [
            ['the files (which are) [stored] here', '여기 보관된 파일'], ['the people (who are) [responsible] for safety', '안전을 책임지는 사람들'],
          ] }],
        ],
        exam: ['빈칸 뒤가 동사이면 주격이다. 앞이 사람이면 who, 사물이면 which나 that이다.', '관계대명사 뒤 동사가 빈칸이면 앞 명사의 수부터 센다.'],
        traps: ['"one of the 복수 명사 who" 뒤 동사는 복수에 맞춘다. one of the teachers who speak English', 'whom은 뒤에 동사가 바로 오지 못한다.'],
        blanks: [
          ['The boy who [lives|live] next door plays the piano.', '옆집에 사는 아이는 피아노를 친다.'],
          ['Passengers [who|관계대명사] have heavy bags may use the elevator.', '무거운 짐이 있는 승객은 승강기를 쓸 수 있다.'],
          ['I like shops that [open|open] early.', '나는 일찍 여는 가게를 좋아한다.'],
          ['The bridge [which|관계대명사] crosses the river is old.', '강을 건너는 다리는 오래되었다.'],
          ['Workers who [are|be] late must call the office.', '늦는 직원은 사무실에 전화해야 한다.'],
          ['She has a dog that [barks|bark] at night.', '그 사람은 밤에 짖는 개를 기른다.'],
        ],
        quiz: [
          ['The employee ------- designed the logo received a bonus.', ['who', 'which', 'whose', 'whom'], '앞이 사람이고 뒤에 동사가 바로 오므로 주격 who이다.', ['사물 뒤에 쓴다', '뒤에 명사가 와야 한다', '뒤에 "주어 + 동사"가 와야 한다'], 3101],
          ['Hotels that ------- near the beach are usually more expensive.', ['are', 'is', 'being', 'was'], 'that은 복수 명사 Hotels를 가리키므로 are이다.', ['단수. 앞 명사는 Hotels이다', '관계대명사 뒤에는 동사가 와야 한다', '단수. 앞 명사는 Hotels이다']],
          ['The city built a park ------- is open day and night.', ['which', 'who', 'where', 'whom'], '뒤에 동사 is가 바로 오고 앞이 사물이므로 which이다.', ['사람 뒤에 쓴다', '장소라고 고르게 낚는다. 뒤에 주어가 빠져 있다', '사람 뒤, 목적어가 빠졌을 때 쓴다']],
          ['Anyone who ------- a question should raise a hand.', ['has', 'have', 'having', 'are having'], 'who는 단수 Anyone을 가리키므로 has이다.', ['복수. Anyone은 단수이다', '관계대명사 뒤에는 동사가 와야 한다', '복수이고 have는 이 뜻으로 진행형을 쓰지 않는다']],
          ['The firm hires graduates ------- have studied abroad.', ['who', 'which', 'whose', 'whom'], '앞이 사람이고 뒤에 동사 have studied가 바로 오므로 who이다.', ['사물 뒤에 쓴다', '뒤에 명사가 와야 한다', '뒤에 "주어 + 동사"가 와야 한다']],
          ['Ms. Orr, who ------- in finance for a decade, will lead the team.', ['has worked', 'have worked', 'working', 'work'], 'who는 단수 Ms. Orr를 가리키고 for a decade가 있으므로 has worked이다.', ['복수. Ms. Orr는 단수이다', '관계대명사 뒤에는 동사가 와야 한다', '단수이므로 원형이 안 된다']],
          ['The machine ------- sorts the mail needs to be replaced.', ['that', 'what', 'whose', 'who'], '앞이 사물이고 뒤에 동사 sorts가 바로 오므로 that이다.', ['앞에 명사가 없을 때 쓴다', '뒤에 관사 없는 명사가 와야 한다', '사람 뒤에 쓴다']],
          ['This is one of the restaurants that ------- vegetarian food.', ['serve', 'serves', 'serving', 'is serving'], 'that은 복수 명사 the restaurants를 가리키므로 serve이다.', ['one만 보고 단수를 고르게 낚는다', '관계대명사 뒤에는 동사가 와야 한다', '단수. 가리키는 것은 restaurants이다']],
          ['Visitors ------- wish to take photos should ask the staff first.', ['who', 'whom', 'which', 'whoever'], '앞이 사람이고 뒤에 동사 wish가 바로 오므로 who이다.', ['뒤에 "주어 + 동사"가 와야 한다', '사물 뒤에 쓴다', '앞에 명사가 없을 때 쓴다']],
          ['The report covers problems ------- frequently occur in winter.', ['that', 'who', 'where', 'they'], 'frequently를 지우면 뒤에 동사 occur가 온다. 앞이 사물이므로 that이다.', ['사람 뒤에 쓴다', '뒤 문장이 완전해야 한다', '대명사는 문장을 잇지 못한다']],
        ],
      },
      {
        id: 'relobject', no: 48, title: '목적격 관계대명사와 생략', summary: '뒤에 주어 + 동사, 목적어가 빠진 자리', drill: '대명사·관계사', type: 'relative',
        asks: '빈칸 뒤에 주어와 동사가 있고 목적어가 빠졌는지', bait: '관계대명사가 생략된 문장에서 동사를 찾지 못하게 해 낚는다.',
        parts: [
          ['뒤에 주어 + 동사가 온다', '동사의 목적어가 빠져 있다. 사람은 whom이나 who, 사물은 which, 둘 다 that도 된다.', { examples: [
            ['the desk [which] [I ordered]', '내가 주문한 책상'], ['the people [whom] [we invited]', '우리가 초대한 사람들'],
          ] }],
          ['빠진 자리를 확인한다', '동사 뒤에 목적어가 이미 있으면 관계대명사 목적격이 아니다.', { examples: [
            ['the book [that] I read', '내가 읽은 책. read의 목적어가 빠짐'], ['the news [that] we won the game', '우리가 이겼다는 소식. 빠진 것이 없음. 이 that은 접속사'],
          ] }],
          ['생략: 명사 + 주어 + 동사', '목적격은 자주 생략된다. 명사 바로 뒤에 또 "주어 + 동사"가 나오면 관계대명사가 빠진 것이다.', { examples: [
            ['The report [you sent] was useful.', '당신이 보낸 보고서는 쓸모 있었다.'], ['The hotel [we stayed at] was clean.', '우리가 묵은 호텔은 깨끗했다.'],
          ] }],
          ['진짜 동사 찾기', '생략된 관계절을 괄호로 묶으면 진짜 동사가 보인다. 수 일치는 맨 앞 주어에 맞춘다.', { examples: [
            ['[The products] (we sell) [are] made in Korea.', '우리가 파는 제품은 한국산이다.'], ['[The plan] (the managers made) [has] changed.', '관리자들이 세운 계획이 바뀌었다.'],
          ] }],
        ],
        exam: ['빈칸 뒤가 "주어 + 동사"이고 목적어가 없으면 목적격이다.', '빈칸 앞에 명사, 뒤에 동사만 있고 보기에 대명사가 있으면 생략된 문장의 주어 자리이다. the report ------- wrote'],
        traps: ['생략할 수 있는 것은 목적격뿐이다. 주격은 혼자 빠지지 않는다.', '빠진 목적어를 다시 쓰면 틀린다. the book that I read it은 틀린 말이다.'],
        blanks: [
          ['The shirt [that|관계대명사] I wanted was sold out.', '내가 원하던 셔츠는 다 팔렸다.'],
          ['The man [whom|사람, 목적격] you met is my brother.', '네가 만난 남자는 내 형제이다.'],
          ['The cake [she|her] made was delicious.', '그 사람이 만든 케이크는 맛있었다.'],
          ['The rooms we booked [are|be] on the top floor.', '우리가 예약한 방들은 맨 위층에 있다.'],
          ['Everything you [need|need] is in this box.', '필요한 것은 모두 이 상자에 있다.'],
          ['The movie [which|관계대명사] they recommended was boring.', '그들이 추천한 영화는 지루했다.'],
        ],
        quiz: [
          ['The products ------- we ordered last week have arrived.', ['that', 'who', 'whose', 'what'], '앞이 사물이고 ordered의 목적어가 빠졌으므로 목적격 that이다.', ['사람 뒤에 쓴다', '뒤에 관사 없는 명사가 와야 한다', '앞에 명사가 없을 때 쓴다'], 3105],
          ['The report ------- submitted yesterday was very detailed.', ['you', 'your', 'yours', 'yourself'], 'The report (that) you submitted에서 관계대명사가 생략되었다. submitted의 주어 자리이다.', ['뒤에 명사가 와야 한다', '주어로는 되지만 "당신의 것"이 제출하는 뜻이 된다', '주어 자리에 쓰지 못한다']],
          ['The candidate ------- the board selected has 20 years of experience.', ['whom', 'which', 'whose', 'him'], '앞이 사람이고 selected의 목적어가 빠졌으므로 whom이다.', ['사물 뒤에 쓴다', '뒤에 관사 없는 명사가 와야 한다', '대명사는 문장을 잇지 못한다']],
          ['The services our company offers ------- available in ten languages.', ['are', 'is', 'being', 'has been'], '관계대명사가 생략된 our company offers를 묶으면 주어는 복수 The services이다.', ['바로 앞 company에 맞추게 낚는다', '진짜 동사가 없어진다', '바로 앞 company에 맞추게 낚는다']],
          ['Please return the tools ------- you borrowed from the workshop.', ['that', 'whose', 'where', 'them'], 'borrowed의 목적어가 빠졌고 앞이 사물이므로 that이다.', ['뒤에 관사 없는 명사가 와야 한다', '뒤 문장이 완전해야 한다', '대명사는 문장을 잇지 못한다']],
          ['The hotel ------- we chose is within walking distance of the museum.', ['which', 'where', 'who', 'when'], 'chose의 목적어가 빠졌으므로 which이다.', ['장소라고 고르게 낚는다. 뒤가 완전하지 않다', '사람 뒤에 쓴다', '시간 뒤에 쓴다']],
          ['The training session the managers attended ------- three hours.', ['lasted', 'lasting', 'to last', 'have lasted'], '(that) the managers attended를 묶으면 진짜 동사가 없다. 주어는 단수 The training session이다.', ['분사. 진짜 동사가 없어진다', 'to부정사. 진짜 동사가 없어진다', '복수. managers에 맞추게 낚는다']],
          ['The dessert ------- the chef recommended was already sold out.', ['that', 'who', 'what', 'whose'], '앞이 사물이고 recommended의 목적어가 빠졌으므로 that이다.', ['chef를 보고 고르게 낚는다', '앞에 명사가 없을 때 쓴다', '뒤에 관사 없는 명사가 와야 한다']],
          ['Mr. Ahn lost the umbrella ------- had just bought.', ['he', 'him', 'his', 'who'], 'the umbrella (that) he had just bought에서 관계대명사가 생략되었다. had bought의 주어 자리이다.', ['목적격. 주어 자리이다', '소유격. 뒤에 명사가 없다', '우산이 사람이 된다']],
          ['Everyone ------- we interviewed was well prepared.', ['whom', 'which', 'whose', 'what'], '앞이 사람이고 interviewed의 목적어가 빠졌으므로 whom이다.', ['사물 뒤에 쓴다', '뒤에 관사 없는 명사가 와야 한다', '앞에 명사가 없을 때 쓴다']],
        ],
      },
      {
        id: 'relwhose', no: 49, title: '소유격 whose', summary: '뒤에 관사 없는 명사가 오면 whose', drill: '대명사·관계사', type: 'relative',
        asks: '빈칸 뒤 명사가 앞 명사의 것인지', bait: '앞이 사람이라 who, 사물이라 which를 바로 고르게 낚는다.',
        parts: [
          ['his, her, its 대신 whose', '"그 사람의, 그것의"를 whose로 바꾸어 두 문장을 잇는다. 사람과 사물 모두에 쓴다.', { table: [
            ['단계', '문장'], ['두 문장', 'I know a chef. His restaurant is famous.'], ['His를 whose로', 'I know a chef whose restaurant is famous.'],
          ], examples: [['a chef [whose restaurant] is famous', '식당이 유명한 요리사'], ['a company [whose products] sell well', '제품이 잘 팔리는 회사']] }],
          ['알아보는 법', 'whose 바로 뒤에는 관사도 소유격도 없는 명사가 온다. 그 뒤 문장은 빠진 것 없이 완전하다.', { table: [
            ['빈칸 뒤', '고를 것'], ['동사', 'who, which, that'], ['주어(관사 있는 명사, 대명사) + 동사', 'whom, which, that'], ['관사 없는 명사 + 동사', 'whose'],
          ], examples: [['the writer [whose] [books] I like', '내가 책을 좋아하는 작가'], ['the writer [who] [wrote] the book', '그 책을 쓴 작가']] }],
          ['"~의"를 넣어 확인', '"앞 명사의 뒤 명사"로 읽어 말이 되면 whose이다.', { examples: [
            ['students [whose] scores are high', '학생의 점수. 말이 된다'], ['a house [whose] roof is red', '집의 지붕. 말이 된다'],
          ] }],
        ],
        exam: ['빈칸 양쪽이 모두 명사이고 뒤 명사에 관사가 없으면 whose이다.', '쉼표 뒤에도 whose를 쓸 수 있다.'],
        traps: ['who\'s는 who is이다. whose와 소리가 같다.', '복수 명사나 불가산 명사는 원래 관사가 없으므로 "~의"를 넣어 뜻까지 확인한다. the shop which customers love'],
        blanks: [
          ['I met a girl [whose|소유격] father is a pilot.', '아버지가 조종사인 아이를 만났다.'],
          ['We stayed at a hotel [whose|소유격] rooms face the sea.', '방이 바다를 향한 호텔에 묵었다.'],
          ['The man [who|주격] called you is here.', '너에게 전화한 남자가 여기 있다.'],
          ['She works for a firm [whose|소유격] office is in Seoul.', '그 사람은 사무실이 서울에 있는 회사에서 일한다.'],
          ['A teacher whose students [respect|respect] her is lucky.', '학생들이 존경하는 교사는 운이 좋다.'],
          ['He is an artist [whose|소유격] work is popular.', '그는 작품이 인기 있는 예술가이다.'],
        ],
        quiz: [
          ['We hired a consultant ------- clients include major banks.', ['whose', 'who', 'whom', 'which'], '뒤에 관사 없는 명사 clients가 오고 "그 사람의 고객"이므로 whose이다.', ['뒤에 동사가 와야 한다', '뒤에 목적어가 빠진 문장이 와야 한다', '사물 뒤에 쓰고 명사 하나가 빠져야 한다'], 3102],
          ['The company, ------- headquarters are in Toronto, employs 900 people.', ['whose', 'which', 'that', 'where'], '"그 회사의 본사"이므로 whose이다.', ['뒤 문장에 빠진 명사가 없다', '쉼표 뒤에 쓰지 못한다', '장소라고 고르게 낚는다. 회사의 본사라는 소유 관계이다']],
          ['Drivers ------- licenses have expired may not rent a car.', ['whose', 'who', 'their', 'which'], '"운전자의 면허증"이고 두 동사를 이어야 하므로 whose이다.', ['뒤에 동사가 와야 한다', '뜻은 같지만 문장을 잇지 못한다', '사물 뒤에 쓴다']],
          ['Ms. Bell is an architect ------- designed several museums.', ['who', 'whose', 'whom', 'which'], '뒤에 동사 designed가 바로 오므로 주격 who이다.', ['뒤에 명사가 와야 한다', '뒤에 "주어 + 동사"가 와야 한다', '사물 뒤에 쓴다']],
          ['Customers ------- orders are over $100 will receive a gift.', ['whose', 'who', 'that', 'whom'], '"고객의 주문"이고 뒤 문장이 완전하므로 whose이다.', ['orders를 동사로 읽게 낚는다. 뒤에 are가 있다', '뒤 문장에 빠진 명사가 없다', '뒤 문장에 빠진 명사가 없다']],
          ['The city is famous for a tower ------- height is over 300 meters.', ['whose', 'which', 'its', 'that'], '"탑의 높이"이므로 사물이어도 whose이다.', ['사물이라고 고르게 낚는다. 뒤에 관사 없는 명사가 있다', '문장을 잇지 못한다', '뒤 문장에 빠진 명사가 없다']],
          ['Mr. Voss is a designer ------- the whole industry respects.', ['whom', 'whose', 'which', 'where'], '뒤에 관사 the가 있고 respects의 목적어가 빠졌으므로 whom이다.', ['뒤 명사에 관사가 있어 안 된다', '사물 뒤에 쓴다', '뒤 문장이 완전해야 한다']],
          ['Employees ------- desks are near the window complained about the heat.', ['whose', 'who', 'their', 'whom'], '"직원의 책상"이고 두 동사를 이어야 하므로 whose이다.', ['뒤에 동사가 와야 한다', '문장을 잇지 못한다', '뒤 문장에 빠진 명사가 없다']],
          ['We visited a farm ------- owner grows rare flowers.', ['whose', 'which', 'where', 'who'], '"농장의 주인"이므로 whose이다.', ['뒤 문장에 빠진 명사가 없다', '장소라고 고르게 낚는다. owner에 관사가 없다', '사람 뒤에 쓴다']],
          ['The author, ------- latest novel became a movie, will sign books today.', ['whose', 'who', 'which', 'that'], 'latest는 형용사이고 뒤가 관사 없는 명사이다. "작가의 최신 소설"이므로 whose이다.', ['뒤에 동사가 와야 한다', '사물 뒤에 쓴다', '쉼표 뒤에 쓰지 못한다']],
        ],
      },
      {
        id: 'relcomma', no: 50, title: '쉼표가 있는 관계대명사', summary: '덧붙여 설명할 때는 that을 못 쓴다', drill: '대명사·관계사', type: 'relative',
        asks: '쉼표 뒤에 that을 쓸 수 없다는 것을 아는지', bait: '어디에나 되는 줄 아는 that을 첫 보기로 놓아 낚는다.',
        parts: [
          ['쉼표가 있으면 덧붙이는 설명', '이미 누구인지, 무엇인지 아는 명사에 정보를 더한다. 이 자리에는 that을 쓰지 못한다.', { examples: [
            ['Ms. Han, [who] lives in Seoul, is a doctor.', '한 씨는 서울에 사는데 의사이다.'], ['The hall, [which] was built in 1950, is closed.', '그 홀은 1950년에 지었는데 지금은 닫혀 있다.'],
          ] }],
          ['쉼표 사이를 지우고 본다', '쉼표와 쉼표 사이를 덮으면 주어와 진짜 동사가 바로 이어진다.', { examples: [
            ['[The café], (which opened last month), [is] always full.', '지난달에 연 카페는 늘 붐빈다.'], ['[My boss], (who loves coffee), [drinks] five cups a day.', '커피를 좋아하는 상사는 하루에 다섯 잔을 마신다.'],
          ] }],
          ['which는 앞 문장 전체도 받는다', '쉼표 뒤 which가 앞 문장의 내용을 통째로 가리키기도 한다. 동사는 단수로 쓴다.', { examples: [
            ['The flight was canceled, [which] [ruined] our plan.', '비행기가 취소되었고, 그 일이 계획을 망쳤다.'], ['Sales doubled, [which] [was] a surprise.', '매출이 두 배가 되었고, 그것은 놀라운 일이었다.'],
          ] }],
        ],
        exam: ['쉼표 바로 뒤가 빈칸이면 보기에서 that을 먼저 지운다.', '쉼표 뒤에 it이나 they를 넣으면 쉼표 하나로 두 문장을 이은 것이 되어 틀린다.'],
        traps: ['쉼표가 있다고 모두 관계사는 아니다. 접속사 that절이 목적어 두 개로 나열될 때도 쉼표가 온다.', '쉼표가 있는 목적격은 생략할 수 없다.'],
        blanks: [
          ['My sister, [who|사람] lives in Canada, is visiting.', '캐나다에 사는 언니가 와 있다.'],
          ['The old library, [which|사물] was closed for years, has reopened.', '몇 년 동안 닫혔던 옛 도서관이 다시 문을 열었다.'],
          ['He missed the train, [which|앞 문장 전체] made him late.', '그는 기차를 놓쳤고 그래서 늦었다.'],
          ['Mr. Lim, [whose|소유격] desk is next to mine, is on vacation.', '내 옆자리인 임 씨는 휴가 중이다.'],
          ['The two parks, which [are|be] near the river, are popular.', '강 근처에 있는 두 공원은 인기가 있다.'],
          ['Our CEO, [whom|사람, 목적격] you met yesterday, liked your idea.', '어제 만난 대표가 당신의 생각을 마음에 들어 했다.'],
        ],
        quiz: [
          ['The conference room, ------- seats 50 people, is on the third floor.', ['which', 'that', 'who', 'where'], '쉼표 뒤에는 that을 쓰지 못한다. 앞이 사물이고 뒤에 동사가 오므로 which이다.', ['쉼표 뒤에 쓰지 못한다', '사람 뒤에 쓴다', '장소라고 고르게 낚는다. 뒤에 주어가 빠져 있다'], 3103],
          ['Mr. Osei, ------- founded the company in 1998, will retire this year.', ['who', 'that', 'which', 'he'], '쉼표 뒤이고 앞이 사람이며 뒤에 동사가 오므로 who이다.', ['쉼표 뒤에 쓰지 못한다', '사물 뒤에 쓴다', '대명사는 문장을 잇지 못한다']],
          ['The road was icy, ------- caused several accidents.', ['which', 'that', 'it', 'what'], '앞 문장 전체를 가리키는 which이다.', ['쉼표 뒤에 쓰지 못한다', '쉼표만으로 두 문장을 잇지 못한다', '쉼표 뒤에서 앞 내용을 받지 못한다']],
          ['The product manual, which ------- in six languages, is available online.', ['is printed', 'are printed', 'printing', 'print'], 'which는 단수 manual을 가리키고 설명서는 인쇄되는 쪽이므로 is printed이다.', ['복수. manual은 단수이다', '관계대명사 뒤에는 동사가 와야 한다', '단수이고 수동이어야 한다']],
          ['Our main office, ------- we moved into last May, has a rooftop garden.', ['which', 'that', 'where', 'whose'], 'into의 목적어가 빠졌고 쉼표 뒤이므로 which이다.', ['쉼표 뒤에 쓰지 못한다', '장소라고 고르게 낚는다. into의 목적어가 빠져 있다', '뒤에 관사 없는 명사가 와야 한다']],
          ['Dr. Kaya, ------- research won an award, will give a speech.', ['whose', 'who', 'that', 'which'], '"카야 박사의 연구"이고 research에 관사가 없으므로 whose이다.', ['research를 동사로 읽게 낚는다. 뒤에 won이 있다', '쉼표 뒤에 쓰지 못한다', '사물 뒤에 쓴다']],
          ['The Grand Hotel, which has 400 rooms, ------- the largest hotel in town.', ['is', 'being', 'are', 'which is'], '쉼표 사이를 지우면 주어 The Grand Hotel의 동사가 없다. 단수이므로 is이다.', ['진짜 동사가 없어진다', '복수. rooms에 맞추게 낚는다', '진짜 동사가 없어진다']],
          ['The client canceled the order, ------- was a disappointment to the sales team.', ['which', 'who', 'that', 'this'], '앞 문장 전체를 받는 which이다. client를 가리키지 않는다.', ['client를 보고 고르게 낚는다', '쉼표 뒤에 쓰지 못한다', '쉼표만으로 두 문장을 잇지 못한다']],
          ['Ms. Fern, ------- you will meet at lunch, handles all travel requests.', ['whom', 'which', 'that', 'her'], '앞이 사람이고 meet의 목적어가 빠졌으므로 whom이다.', ['사물 뒤에 쓴다', '쉼표 뒤에 쓰지 못한다', '대명사는 문장을 잇지 못한다']],
          ['The museum\'s new wing, ------- cost two million dollars, opens on Friday.', ['which', 'whose', 'that', 'it'], '여기서 cost는 동사이다. 주어가 빠졌고 쉼표 뒤이므로 which이다.', ['cost를 명사로 읽게 낚는다. 뒤에 다른 동사가 없다', '쉼표 뒤에 쓰지 못한다', '대명사는 문장을 잇지 못한다']],
        ],
      },
      {
        id: 'relprep', no: 51, title: '전치사 + 관계대명사', summary: 'with whom, in which, most of whom', drill: '대명사·관계사', type: 'relative',
        asks: '전치사 뒤에 무엇이 올 수 있는지', bait: '전치사 뒤에 that이나 who, 또는 them을 넣게 낚는다.',
        parts: [
          ['전치사 뒤에는 whom과 which만', '사람은 whom, 사물은 which이다. who와 that은 전치사 바로 뒤에 못 온다.', { examples: [
            ['the people [with whom] I work', '내가 함께 일하는 사람들'], ['the chair [on which] he sat', '그가 앉은 의자'],
          ] }],
          ['뒤 문장이 완전해 보인다', '전치사까지 앞으로 갔으므로 뒤에는 빠진 것이 없어 보인다. 전치사를 뒤로 돌려보내면 확인된다.', { table: [
            ['앞으로 간 모양', '원래 모양'], ['the house in which she lives', 'she lives in the house'], ['the date on which it starts', 'it starts on the date'], ['the reason for which he left', 'he left for the reason'],
          ], examples: [['the room [in which] we met', '우리가 만난 방. = where we met'], ['the day [on which] we met', '우리가 만난 날. = when we met']] }],
          ['어떤 전치사인지 고르기', '뒤 동사나 앞 명사가 원래 함께 쓰는 전치사를 찾는다.', { table: [
            ['단서', '전치사'], ['depend, rely, focus', 'on which'], ['deal, comply, be satisfied', 'with which'], ['apply, pay, search', 'for which'], ['respond, refer, belong', 'to which'], ['the extent, the degree', 'to which'], ['the rate, the speed', 'at which'],
          ], examples: [['the rules [with which] we must comply', '우리가 지켜야 하는 규칙'], ['the job [for which] she applied', '그 사람이 지원한 자리']] }],
          ['수량 + of whom, of which', '"그 가운데 몇"이다. 접속사가 없는데 them을 쓰면 틀린다.', { examples: [
            ['twenty guests, [most of whom] are teachers', '손님 스무 명, 대부분은 교사'], ['three offers, [none of which] we accepted', '제안 세 개, 하나도 받아들이지 않았다'],
          ] }],
        ],
        exam: ['빈칸 바로 앞이 전치사이면 whom과 which만 남긴다. 사람이면 whom이다.', '"쉼표 + 수량 of + 빈칸"이면 whom이나 which이다. 접속사 and가 있으면 them이다.'],
        traps: ['and가 있으면 관계대명사가 아니다. ten people applied, and two of them were hired', '전치사가 뒤에 남아 있으면 that도 된다. the chair that he sat on'],
        blanks: [
          ['The woman with [whom|사람] he spoke is a judge.', '그가 이야기한 사람은 판사이다.'],
          ['This is the box in [which|사물] I keep my letters.', '이것은 내가 편지를 넣어 두는 상자이다.'],
          ['We have ten staff, all of [whom|사람] speak English.', '직원 열 명이 있고 모두 영어를 한다.'],
          ['The date [on|전치사] which the store opens is not fixed.', '가게가 여는 날짜는 정해지지 않았다.'],
          ['He bought five books, two of [which|사물] were novels.', '그는 책 다섯 권을 샀는데 두 권은 소설이었다.'],
          ['The topic [about|전치사] which she spoke was interesting.', '그 사람이 말한 주제는 흥미로웠다.'],
        ],
        quiz: [
          ['The firm interviewed ten applicants, two of ------- were hired.', ['whom', 'them', 'who', 'which'], '두 절을 이어야 하고 전치사 of 뒤이며 사람이므로 whom이다.', ['접속사가 없어 문장을 잇지 못한다', '전치사 뒤에 쓰지 못한다', '사물일 때 쓴다'], 3104],
          ['The building in ------- the offices are located was built in 1975.', ['which', 'that', 'where', 'whom'], '전치사 in 뒤이고 사물이므로 which이다.', ['전치사 뒤에 쓰지 못한다', 'where에는 in이 이미 들어 있다', '사람일 때 쓴다']],
          ['The customers with ------- we spoke were satisfied with the service.', ['whom', 'who', 'that', 'them'], '전치사 with 뒤이고 사람이므로 whom이다.', ['전치사 뒤에 쓰지 못한다', '전치사 뒤에 쓰지 못한다', '문장을 잇지 못한다']],
          ['The company sells 60 products, most of ------- are made locally.', ['which', 'them', 'that', 'whom'], '접속사가 없으므로 문장을 이어야 하고 사물이므로 which이다.', ['접속사가 없어 문장을 잇지 못한다', '전치사 뒤에 쓰지 못한다', '사람일 때 쓴다']],
          ['The position ------- which Ms. Lane applied has been filled.', ['for', 'on', 'with', 'by'], 'apply for에서 for가 앞으로 나왔다.', ['depend on처럼 on을 쓰는 동사가 아니다', 'comply with처럼 with를 쓰는 동사가 아니다', 'apply와 함께 쓰지 않는다']],
          ['We invited 80 guests, and half of ------- have replied.', ['them', 'whom', 'which', 'who'], '접속사 and가 이미 있으므로 일반 대명사 them이다.', ['and가 있어 관계대명사가 필요 없다', 'and가 있고 사람이다', '전치사 뒤에 쓰지 못한다']],
          ['The safety rules with ------- all workers must comply are posted here.', ['which', 'that', 'whom', 'what'], 'comply with에서 with가 앞으로 나왔고 사물이므로 which이다.', ['전치사 뒤에 쓰지 못한다', 'workers를 보고 고르게 낚는다. 앞 명사는 rules이다', '앞에 명사 rules가 있다']],
          ['The date on ------- the contract ends is printed on the first page.', ['which', 'when', 'that', 'where'], '전치사 on 뒤이고 사물이므로 which이다.', ['when에는 on이 이미 들어 있다', '전치사 뒤에 쓰지 못한다', '장소일 때 쓰고 전치사와 겹친다']],
          ['Mr. Cho manages a staff of twelve, all of ------- work part-time.', ['whom', 'which', 'them', 'who'], 'twelve는 사람이고 전치사 of 뒤이며 문장을 이어야 하므로 whom이다.', ['사물일 때 쓴다', '접속사가 없어 문장을 잇지 못한다', '전치사 뒤에 쓰지 못한다']],
          ['The speed ------- which the machine operates can be adjusted.', ['at', 'for', 'of', 'to'], 'at a speed로 쓰므로 at which이다.', ['speed와 함께 쓰지 않는다', '"~의 속도"일 때 쓴다', 'the extent to which와 섞어 낚는다']],
        ],
      },
      {
        id: 'relwhat', no: 52, title: 'what과 that 가르기', summary: '앞에 명사가 없으면 what', drill: '대명사·관계사', type: 'relative',
        asks: '앞에 명사가 있는지, 뒤 문장이 완전한지', bait: '둘 다 "~하는 것"으로 옮겨지는 점을 이용해 낚는다.',
        parts: [
          ['what은 명사를 품고 있다', 'what = the thing that이다. 그래서 앞에 명사가 없고, 덩어리 전체가 주어나 목적어가 된다.', { examples: [
            ['[What] we need is time.', '우리에게 필요한 것은 시간이다.'], ['This is [what] I ordered.', '이것이 내가 주문한 것이다.'],
          ] }],
          ['두 질문으로 가른다', '앞에 명사가 있나? 뒤 문장이 완전한가?', { table: [
            ['앞 명사', '뒤 문장', '고를 것'], ['있음', '빠진 것이 있음', '관계대명사 that, which, who'], ['없음', '빠진 것이 있음', 'what'], ['없음', '완전', '접속사 that'], ['있음 (fact, news, idea)', '완전', '접속사 that (동격)'],
          ], examples: [['I know [what] you want.', '네가 원하는 것을 안다. want의 목적어가 빠짐'], ['I know [that] you want a car.', '네가 차를 원한다는 것을 안다. 빠진 것이 없음']] }],
          ['동격의 that', 'the fact, the news, the idea 뒤에 완전한 문장이 오면 "~라는"이라는 접속사 that이다. which로 바꿀 수 없다.', { examples: [
            ['the fact [that] prices fell', '가격이 떨어졌다는 사실. 뒤가 완전'], ['the fact [that] he hid', '그가 숨긴 사실. hid의 목적어가 빠짐. 이것은 관계대명사'],
          ] }],
        ],
        exam: ['보기에 what과 that이 함께 있으면 바로 앞이 명사인지부터 본다. 명사가 있으면 what은 지운다.', '문장이 빈칸으로 시작하고 뒤에 빠진 것이 있으면 What이다.'],
        traps: ['the thing what, everything what은 틀린 말이다. everything that이다.', '동사 뒤라고 무조건 that이 아니다. 뒤 문장이 완전한지 꼭 본다.'],
        blanks: [
          ['[What|~하는 것] she said was important.', '그 사람이 말한 것은 중요했다.'],
          ['Everything [that|관계대명사] he told us was true.', '그가 우리에게 말한 것은 모두 사실이었다.'],
          ['I believe [that|접속사] the plan is good.', '그 계획이 좋다고 믿는다.'],
          ['Show me [what|~하는 것] you bought.', '무엇을 샀는지 보여 주세요.'],
          ['The news [that|~라는] the store will close is sad.', '가게가 문을 닫는다는 소식은 슬프다.'],
          ['That is not [what|~하는 것] I meant.', '그것은 내가 뜻한 것이 아니다.'],
        ],
        quiz: [
          ['------- customers want most is fast delivery.', ['What', 'That', 'Which', 'Whose'], '앞에 명사가 없고 want의 목적어가 빠졌으므로 What이다.', ['뒤 문장이 완전해야 한다', '앞에 명사가 있거나 정해진 것 가운데 고를 때 쓴다', '뒤에 "누구의" 물건이 와야 한다']],
          ['The manager announced ------- the store would close early.', ['that', 'what', 'which', 'about'], '앞에 명사가 없고 뒤 문장이 완전하므로 접속사 that이다.', ['뒤 문장에 빠진 것이 있어야 한다', '앞에 명사가 없다', '전치사 뒤에 절이 바로 오지 못한다']],
          ['Everything ------- you need for the course is on this list.', ['that', 'what', 'who', 'where'], '앞에 Everything이 있고 need의 목적어가 빠졌으므로 that이다.', ['앞에 명사 Everything이 있어 못 쓴다', '사람 뒤에 쓴다', '뒤 문장이 완전해야 한다']],
          ['The fact ------- the bridge is unsafe worries many residents.', ['that', 'which', 'what', 'whose'], '뒤 문장이 완전하고 "~라는 사실"이므로 동격의 that이다.', ['뒤 문장에 빠진 것이 없다', '앞에 명사 fact가 있다', '뒤 명사에 관사가 있다']],
          ['Please write down ------- you remember about the accident.', ['what', 'that', 'which one', 'when'], '앞에 명사가 없고 remember의 목적어가 빠졌으므로 what이다.', ['뒤 문장이 완전해야 한다', '정해진 것 가운데 하나를 고를 때 쓴다', '뒤 문장이 완전해야 한다']],
          ['The first thing ------- visitors notice is the high ceiling.', ['that', 'what', 'who', 'where'], '앞에 명사 thing이 있고 notice의 목적어가 빠졌으므로 that이다.', ['"~하는 것"이라는 우리말로 낚는다. thing이 이미 있다', 'visitors를 보고 고르게 낚는다', '뒤 문장이 완전해야 한다']],
          ['The survey shows ------- most employees prefer flexible hours.', ['that', 'what', 'which', 'whom'], 'shows의 목적어 자리이고 뒤 문장이 완전하므로 that이다.', ['뒤 문장에 빠진 것이 없다', '앞에 명사가 없다', '앞에 사람 명사가 없다']],
          ['Mr. Ives did not understand ------- the guide was saying.', ['what', 'that', 'whose', 'where'], 'saying의 목적어가 빠졌고 앞에 명사가 없으므로 what이다.', ['뒤 문장이 완전해야 한다', '뒤에 관사 없는 명사가 와야 한다', '뒤 문장이 완전해야 한다']],
          ['The news ------- the festival was canceled spread quickly.', ['that', 'what', 'which', 'who'], '뒤 문장이 완전하고 "~라는 소식"이므로 that이다.', ['앞에 명사 news가 있다', '뒤 문장에 빠진 것이 없다', '사람 뒤에 쓴다']],
          ['------- makes this café special is its homemade bread.', ['What', 'That', 'Who', 'It'], '앞에 명사가 없고 makes의 주어가 빠졌으며 전체가 is의 주어가 되므로 What이다.', ['뒤 문장이 완전해야 한다', '사람을 물을 때 쓴다', '동사 makes와 is를 잇지 못한다']],
        ],
      },
      {
        id: 'relativeadverb', no: 53, title: '관계부사', summary: '뒤가 완전하면 where, when, why', drill: '대명사·관계사', type: 'relative',
        asks: '뒤 문장이 완전한지', bait: '앞이 장소라는 이유만으로 where를 고르게 낚는다.',
        parts: [
          ['전치사 + which를 한 단어로', '관계부사 안에는 전치사가 이미 들어 있다. 그래서 뒤 문장에 빠진 명사가 없다.', { table: [
            ['앞 명사', '관계부사', '바꿔 쓰기'], ['장소', 'where', 'in(at, on) which'], ['시간', 'when', 'on(at, in) which'], ['이유 (the reason)', 'why', 'for which'], ['방법', 'how (the way와 함께 쓰지 않음)', 'the way in which'],
          ], examples: [['the hotel [where] we stayed', '우리가 묵은 호텔'], ['the day [when] we met', '우리가 만난 날']] }],
          ['where와 which 가르기', '앞이 장소라고 무조건 where가 아니다. 뒤에 주어나 목적어가 빠졌으면 which이다.', { examples: [
            ['the city [where] my parents live', '부모님이 사시는 도시. live는 목적어가 필요 없어 완전'], ['the city [which] attracts tourists', '관광객을 끄는 도시. 주어가 빠짐'], ['the city [which] we visited', '우리가 간 도시. visited의 목적어가 빠짐'],
          ] }],
          ['장소가 아닌 장소', 'where는 상황, 단계, 회사, 행사처럼 "그 안에서"라고 할 수 있는 말에도 쓴다.', { examples: [
            ['a situation [where] everyone wins', '모두가 이득을 보는 상황'], ['the company [where] he works', '그가 일하는 회사'],
          ] }],
        ],
        exam: ['앞이 장소나 시간 명사이면 빈칸 뒤에서 주어와 목적어를 하나씩 짚어 본다. 다 있으면 관계부사이다.', '빈칸 앞에 전치사가 있으면 관계부사는 지운다. in where는 틀린 말이다.'],
        traps: ['the way how는 틀린 말이다. the way나 how 하나만 쓴다.', 'visit, leave, enter는 장소를 바로 목적어로 받는다. 뒤가 비어 있으면 which이다.'],
        blanks: [
          ['This is the school [where|장소] I studied.', '이곳은 내가 공부한 학교이다.'],
          ['I remember the year [when|시간] we moved here.', '우리가 여기로 이사 온 해를 기억한다.'],
          ['Tell me the reason [why|이유] you left.', '떠난 이유를 말해 주세요.'],
          ['The island [which|사물, 목적어 빠짐] we visited was beautiful.', '우리가 간 섬은 아름다웠다.'],
          ['The office [where|장소] she works is downtown.', '그 사람이 일하는 사무실은 시내에 있다.'],
          ['I like [the way|방법] he talks.', '나는 그가 말하는 방식이 좋다.'],
        ],
        quiz: [
          ['This is the factory ------- our parts are produced.', ['where', 'which', 'what', 'who'], '뒤 문장이 완전하고 앞이 장소이므로 where이다.', ['뒤 문장에 빠진 것이 없다', '앞에 명사가 있다', '사람 뒤에 쓴다'], 3201],
          ['Ms. Roh visited the museum ------- opened last month.', ['which', 'where', 'when', 'whose'], '뒤에 opened의 주어가 빠져 있으므로 which이다. 장소라고 where를 고르면 안 된다.', ['장소라고 고르게 낚는다', 'last month를 보고 고르게 낚는다', '뒤에 명사가 와야 한다'], 3202],
          ['Friday is the day ------- the weekly report is due.', ['when', 'where', 'which', 'what'], '앞이 시간이고 뒤가 완전하므로 when이다.', ['장소 뒤에 쓴다', '뒤 문장에 빠진 것이 없다', '앞에 명사가 있다'], 3204],
          ['The restaurant ------- Mr. Kang recommended was fully booked.', ['which', 'where', 'when', 'who'], 'recommended의 목적어가 빠졌으므로 which이다.', ['장소라고 고르게 낚는다', '시간 뒤에 쓴다', 'Mr. Kang을 보고 고르게 낚는다']],
          ['The reason ------- the flight was delayed was not explained.', ['why', 'where', 'what', 'who'], '앞이 The reason이고 뒤가 완전하므로 why이다.', ['장소 뒤에 쓴다', '앞에 명사가 있다', '사람 뒤에 쓴다']],
          ['We moved to an area ------- there are many good schools.', ['where', 'which', 'that is', 'whose'], '뒤 문장 there are가 완전하고 앞이 장소이므로 where이다.', ['뒤 문장에 빠진 것이 없다', '뒤에 there are가 와서 동사가 겹친다', '뒤에 관사 없는 명사가 와야 한다']],
          ['2015 was the year in ------- the company went public.', ['which', 'when', 'that', 'where'], '전치사 in이 앞에 있으므로 which이다. in which = when이다.', ['in이 이미 있어 겹친다', '전치사 뒤에 쓰지 못한다', 'in이 이미 있어 겹친다']],
          ['The building ------- the city sold last year is now a hotel.', ['that', 'where', 'when', 'whose'], 'sold의 목적어가 빠졌으므로 that이다.', ['장소라고 고르게 낚는다', '뒤의 last year를 보고 고르게 낚는다', '뒤 명사에 관사가 있다']],
          ['Ms. Diaz works at a clinic ------- patients can get free advice.', ['where', 'which', 'whom', 'what'], 'patients can get free advice에는 빠진 것이 없으므로 where이다.', ['뒤 문장에 빠진 것이 없다', '사람 뒤에 쓴다', '앞에 명사가 있다']],
          ['Summer is the season ------- the hotel is busiest.', ['when', 'which', 'where', 'whose'], '앞이 시간이고 뒤가 완전하므로 when이다.', ['뒤 문장에 빠진 것이 없다', '장소 뒤에 쓴다', '뒤 명사에 관사가 있다']],
        ],
      },
      {
        id: 'relever', no: 54, title: '복합관계사', summary: 'whoever, whatever, however', drill: '대명사·관계사', type: 'relative',
        asks: '"누구든, 무엇이든, 아무리"라는 뜻과 뒤 문장 모양', bait: 'whoever와 whomever, 접속부사 however와 "아무리"의 however를 섞어 낚는다.',
        parts: [
          ['-ever는 "~든지"', '앞에 명사가 없다. 관계사 안에 "anyone, anything"이 들어 있다.', { table: [
            ['단어', '뜻', '바꿔 쓰기'], ['whoever', '~하는 누구든', 'anyone who'], ['whatever', '~하는 무엇이든', 'anything that'], ['whichever', '~하는 어느 것이든', 'any one that'], ['whenever', '~할 때마다, 언제든', 'any time when'], ['wherever', '~하는 곳마다', 'any place where'],
          ], examples: [['[Whoever] arrives first should open the door.', '먼저 오는 사람이 문을 열어야 한다.'], ['Order [whatever] you like.', '좋아하는 것은 무엇이든 시키세요.']] }],
          ['whoever와 whomever', '뒤를 본다. 바로 동사가 오면 whoever, 주어와 동사가 오면 whomever이다. 앞의 전치사는 보지 않는다.', { examples: [
            ['Give it to [whoever] needs it.', '필요한 사람 누구에게든 주세요. 뒤에 동사 needs'], ['Invite [whomever] you want.', '원하는 사람 누구든 초대하세요. want의 목적어가 빠짐'],
          ] }],
          ['however + 형용사, 부사', '"아무리 ~해도"이다. 바로 뒤에 형용사나 부사가 붙는다. 쉼표가 붙으면 "그러나"이다.', { examples: [
            ['[However] busy you are, take a break.', '아무리 바빠도 쉬세요.'], ['It was late. [However], we kept working.', '늦었다. 그러나 계속 일했다.'],
          ] }],
        ],
        exam: ['앞에 명사가 없고 뒤에 동사가 두 개 있으면 Whoever나 What을 떠올린다.', 'However 바로 뒤가 형용사나 부사이면 "아무리 ~해도"이다.'],
        traps: ['to whoever가 틀려 보이지만 맞다. 전치사의 목적어는 절 전체이다.', 'no matter who, no matter how는 "~하더라도"로만 쓰고 주어나 목적어 자리에는 못 쓴다.'],
        blanks: [
          ['[Whoever|누구든] wins will get a trophy.', '이기는 사람은 누구든 트로피를 받는다.'],
          ['You can sit [wherever|어디든] you want.', '원하는 곳 어디든 앉아도 된다.'],
          ['Call me [whenever|언제든] you need help.', '도움이 필요하면 언제든 전화하세요.'],
          ['Take [whichever|어느 것이든] you prefer.', '더 좋은 것을 어느 것이든 가져가세요.'],
          ['[However|아무리] hard I tried, I could not open it.', '아무리 애써도 열 수 없었다.'],
          ['[Whatever|무엇이든] happens, stay calm.', '무슨 일이 생기든 침착하세요.'],
        ],
        quiz: [
          ['------- finishes first may leave early.', ['Whoever', 'Who', 'Anyone', 'Whenever'], '"먼저 끝내는 누구든"이고 finishes와 may leave 두 동사를 이어야 하므로 Whoever이다.', ['의문사라 "누구든"이라는 뜻이 없다', '문장을 잇지 못한다. Anyone who라야 한다', '뒤 문장이 완전해야 한다'], 3203],
          ['------- difficult the task may be, the team never gives up.', ['However', 'Whatever', 'Whenever', 'Although'], '뒤에 형용사 difficult가 바로 붙으므로 "아무리 ~해도"의 However이다.', ['뒤에 명사가 오거나 빠진 것이 있어야 한다', '뒤에 바로 주어와 동사가 온다', '뒤에 바로 주어와 동사가 온다'], 3205],
          ['The prize will go to ------- submits the best photo.', ['whoever', 'whomever', 'anyone', 'who'], '전치사 to 뒤지만 바로 다음이 동사 submits이므로 주격 whoever이다.', ['to만 보고 목적격을 고르게 낚는다', '문장을 잇지 못한다. anyone who라야 한다', '"누구든"이라는 뜻이 없다']],
          ['Please call the help desk ------- you have trouble logging in.', ['whenever', 'whatever', 'whoever', 'however'], '뒤 문장이 완전하고 "~할 때마다"이므로 whenever이다.', ['뒤 문장에 빠진 것이 있어야 한다', '뒤 문장에 빠진 것이 있어야 한다', '바로 뒤에 형용사나 부사가 와야 한다']],
          ['Guests may choose ------- they like from the dessert table.', ['whatever', 'whenever', 'however', 'wherever'], 'like의 목적어가 빠졌으므로 whatever이다.', ['뒤 문장이 완전해야 한다', '뒤 문장이 완전해야 한다', '뒤 문장이 완전해야 한다']],
          ['------- route you take, the trip will last about an hour.', ['Whichever', 'However', 'Whoever', 'Wherever'], '명사 route를 바로 꾸미며 "어느 길로 가든"이므로 Whichever이다.', ['바로 뒤에 형용사나 부사가 와야 한다', '명사를 꾸미지 못한다', '명사를 꾸미지 못한다']],
          ['The committee will hire ------- the director recommends.', ['whomever', 'whenever', 'whichever time', 'however'], 'recommends의 목적어가 빠졌고 사람을 뽑는 것이므로 whomever이다.', ['뒤 문장이 완전해야 한다', '시간이 되어 hire의 목적어가 없다', '바로 뒤에 형용사나 부사가 와야 한다']],
          ['------- carefully you pack, some items may be damaged in shipping.', ['However', 'Whatever', 'Despite', 'Whichever'], '바로 뒤에 부사 carefully가 있으므로 "아무리 조심스럽게 ~해도"의 However이다.', ['부사를 바로 꾸미지 못한다', '전치사. 뒤에 절이 올 수 없다', '부사를 바로 꾸미지 못한다']],
          ['Our drivers will take you ------- you need to go.', ['wherever', 'whatever', 'whoever', 'whichever'], '"가야 하는 곳 어디든"이고 뒤 문장이 완전하므로 wherever이다.', ['go는 목적어가 없어 빠진 것이 없다', '사람일 때 쓴다', '정해진 것 가운데 고를 때 쓴다']],
          ['------- leaves the office last must turn off the lights.', ['Whoever', 'Whomever', 'Those who', 'Everyone'], '뒤에 단수 동사 leaves가 오고 두 동사를 이어야 하므로 Whoever이다.', ['뒤에 "주어 + 동사"가 와야 한다', '복수라 동사가 leave여야 한다', '문장을 잇지 못한다']],
        ],
      },
    ],
  },
];
