/** 리딩 문법: 분사 집중. 형식은 learn-sentence.js와 같다. */
module.exports = [
  {
    id: 'gparticiple', title: '분사 집중', focus: true,
    lessons: [
      {
        id: 'participle', no: 39, title: '현재분사와 과거분사', summary: '하면 -ing, 당하면 -ed', drill: '준동사·분사', type: 'participle',
        asks: '꾸밈을 받는 명사가 스스로 하는지 당하는지', bait: '우리말로는 둘 다 자연스럽게 들리는 -ing와 -ed를 나란히 놓아 낚는다.',
        parts: [
          ['분사는 동사로 만든 형용사', '동사에 -ing나 -ed를 붙여 명사를 꾸민다. 형용사이므로 형용사 자리에 들어간다.', { examples: [
            ['a [growing] company', '성장하는 회사'], ['a [signed] contract', '서명된 계약서'],
          ] }],
          ['명사에게 물어본다', '"이 명사가 직접 하나?"에 그렇다면 -ing, "이 명사가 당하나?"에 그렇다면 -ed이다. 우리말 해석보다 이 질문이 정확하다.', { table: [
            ['명사', '질문', '답'], ['company + grow', '회사가 성장하나? 그렇다', 'a growing company'], ['contract + sign', '계약서가 서명하나? 당한다', 'a signed contract'], ['machine + break', '기계가 고장 났나? 끝난 상태', 'a broken machine'], ['demand + rise', '수요가 오르나? 그렇다', 'rising demand'],
          ], examples: [['We need the [updated] list.', '새로 고친 목록이 필요하다. 목록은 고쳐지는 쪽'], ['The [remaining] seats are in the back.', '남은 좌석은 뒤쪽에 있다. 좌석이 남아 있는 쪽']] }],
          ['목적어가 없는 동사는 거의 -ing', 'remain, exist, last, rise, grow, emerge는 당할 수가 없으므로 -ed로 명사를 꾸미지 않는다.', { examples: [
            ['the [existing] rules', '지금 있는 규칙. (existed가 아니다)'], ['a [lasting] effect', '오래가는 효과'],
          ] }],
        ],
        exam: ['"관사 + 빈칸 + 명사"인데 보기에 -ing와 -ed만 남으면 명사가 하는지 당하는지만 묻는다.', '보기에 진짜 형용사가 있으면 분사보다 형용사를 먼저 넣어 본다.'],
        traps: ['"남은"이라는 우리말 때문에 remained seats로 쓰기 쉽다. remaining seats이다.', '끝난 상태를 말하는 -ed도 있다. a retired teacher(은퇴한 교사), fallen leaves(떨어진 잎)'],
        blanks: [
          ['Please read the [attached|attach] file.', '첨부된 파일을 읽어 주세요.'],
          ['The [existing|exist] system is too slow.', '지금 있는 시스템은 너무 느리다.'],
          ['They fixed the [broken|break] window.', '그들은 깨진 창문을 고쳤다.'],
          ['The city has a [growing|grow] population.', '그 도시는 인구가 늘고 있다.'],
          ['We found the [stolen|steal] car.', '도난당한 차를 찾았다.'],
          ['Use only [recycled|recycle] paper.', '재활용된 종이만 쓰세요.'],
        ],
        quiz: [
          ['Please read the ------- document before the meeting.', ['attached', 'attaching', 'attach', 'attaches'], '문서는 첨부된 것이므로 과거분사이다.', ['문서가 무엇을 붙이는 뜻이 된다', '동사. 관사와 명사 사이에 못 온다', '동사. 관사와 명사 사이에 못 온다'], 2001],
          ['The company plans to replace its ------- equipment next year.', ['existing', 'existed', 'exists', 'exist'], 'exist는 당할 수 없는 동사이므로 -ing로 꾸민다.', ['우리말 "기존의"로 낚는다. exist는 -ed로 꾸미지 않는다', '동사. 소유격과 명사 사이에 못 온다', '동사. 소유격과 명사 사이에 못 온다']],
          ['The ------- chairs will be donated to a local school.', ['used', 'using', 'use', 'uses'], '의자는 사람이 쓴 것이므로 과거분사이다. used는 "중고의"이다.', ['의자가 무엇을 쓰는 뜻이 된다', '명사나 동사. chairs를 꾸미지 못한다', '명사나 동사. chairs를 꾸미지 못한다']],
          ['Because of ------- costs, ticket prices will go up.', ['rising', 'risen up', 'raise', 'rose'], '비용이 스스로 오르는 쪽이므로 -ing이다.', ['당하는 뜻이 없고 명사 앞에서 쓰지 않는다', '동사원형. 명사를 꾸미지 못한다', '과거형. 명사를 꾸미지 못한다']],
          ['The guide handed out a ------- schedule for the tour.', ['revised', 'revising', 'revise', 'revision'], '일정은 수정되는 쪽이므로 과거분사이다.', ['일정이 무엇을 고치는 뜻이 된다', '동사. 관사와 명사 사이에 못 온다', '명사. schedule과 복합명사를 이루지 않는다']],
          ['The ------- tasks must be finished by noon.', ['remaining', 'remained', 'remains', 'remain'], 'remain은 당할 수 없는 동사이므로 remaining으로 꾸민다.', ['"남은"이라는 우리말로 낚는다', '동사. 관사와 명사 사이에 못 온다', '동사. 관사와 명사 사이에 못 온다']],
          ['Customers may return ------- items within two weeks.', ['damaged', 'damaging', 'damage', 'damages'], '물건은 손상을 입은 쪽이므로 과거분사이다.', ['물건이 해를 끼치는 뜻이 된다', '명사나 동사원형. items를 꾸미지 못한다', '명사나 동사. items를 꾸미지 못한다']],
          ['The ------- population of the city has created a need for more housing.', ['growing', 'grown', 'growth', 'grows'], '인구가 스스로 늘고 있으므로 -ing이다.', ['"다 자란"이라는 끝난 상태이다. grown children', '명사. population과 복합명사를 이루려면 순서가 반대이다', '동사. 관사와 명사 사이에 못 온다']],
          ['Mr. Pine is a ------- police officer who now teaches safety classes.', ['retired', 'retiring from', 'retire', 'retirement'], '이미 은퇴한 상태이므로 retired이다. 당하는 뜻이 아니라 끝난 상태를 나타낸다.', ['명사 앞에 전치사까지 붙어 구조가 깨진다', '동사. 관사와 명사 사이에 못 온다', '명사. police officer를 꾸미지 못한다']],
          ['The factory produces parts from ------- plastic.', ['recycled', 'recycling', 'recycle', 'recycles'], '플라스틱은 재활용되는 쪽이므로 과거분사이다.', ['플라스틱이 재활용하는 뜻이 된다', '동사. 전치사와 명사 사이에 못 온다', '동사. 전치사와 명사 사이에 못 온다']],
        ],
      },
      {
        id: 'partback', no: 40, title: '명사 뒤에서 꾸미는 분사', summary: '뒤에 목적어가 있으면 -ing', drill: '준동사·분사', type: 'participle',
        asks: '문장의 진짜 동사가 따로 있는지, 빈칸 뒤에 목적어가 있는지', bait: '문장에 동사가 이미 있는데 또 동사를 넣게 낚는다.',
        parts: [
          ['who is, which are가 빠진 모양', '분사에 딸린 말이 있으면 명사 뒤에서 꾸민다. "명사 + (who is) + 분사"로 되살려 보면 쉽다.', { examples: [
            ['the man (who is) [standing] by the door', '문 옆에 서 있는 남자'], ['the items (which are) [listed] below', '아래에 적힌 물품'],
          ] }],
          ['뒤를 보면 답이 나온다', '빈칸 뒤에 목적어가 있으면 -ing, 없고 전치사구나 부사가 오면 -ed가 많다.', { table: [
            ['빈칸 뒤', '답', '예'], ['목적어(명사)', '-ing', 'employees attending the seminar'], ['by, in, on, at', '-ed', 'the seminar held in Daegu'], ['아무것도 없음', '대개 -ed', 'the amount paid'],
          ], examples: [['employees [attending] the seminar', '세미나에 참석하는 직원. 뒤에 목적어'], ['the seminar [held] in Daegu', '대구에서 열린 세미나. 뒤에 전치사구']] }],
          ['먼저 진짜 동사를 센다', '접속사나 관계사가 없으면 문장에 동사는 하나이다. 이미 동사가 있으면 빈칸은 분사이고, 없으면 빈칸이 동사이다.', { examples: [
            ['The letter [sent] yesterday [was] lost.', '어제 보낸 편지가 없어졌다. 진짜 동사는 was'], ['The letter [was sent] yesterday.', '편지는 어제 보내졌다. 다른 동사가 없으므로 빈칸이 동사'],
          ] }],
        ],
        exam: ['명사 바로 뒤가 빈칸이면 문장 끝까지 훑어 진짜 동사를 찾는다. 있으면 분사이다.', '동사가 아닌 보기 둘만 남으면 빈칸 뒤 목적어로 -ing와 -ed를 가른다.'],
        traps: ['과거형과 과거분사가 같은 모양이면 동사로 착각하기 쉽다. The books ordered last week are here.', '목적어가 없는 동사는 뒤에 목적어가 없어도 -ing이다. the people living here'],
        blanks: [
          ['The woman [wearing|wear] a red coat is my boss.', '빨간 외투를 입은 사람이 내 상사이다.'],
          ['The photos [taken|take] in Rome are beautiful.', '로마에서 찍은 사진은 아름답다.'],
          ['People [living|live] near the airport complain about noise.', '공항 근처에 사는 사람들은 소음을 불평한다.'],
          ['Here is the list of items [needed|need] for the trip.', '여행에 필요한 물건 목록이 여기 있다.'],
          ['The road [leading|lead] to the beach is closed.', '해변으로 가는 길이 막혔다.'],
          ['The report [written|write] by Ms. Ha was excellent.', '하 씨가 쓴 보고서는 훌륭했다.'],
        ],
        quiz: [
          ['The woman ------- the presentation is our new director.', ['giving', 'given', 'gave', 'gives'], '진짜 동사는 is이다. 발표를 하는 쪽이고 목적어가 있으므로 giving이다.', ['뒤에 목적어가 있어 당하는 뜻이 안 된다', '동사. 이미 is가 있다', '동사. 이미 is가 있다'], 2002],
          ['Tickets ------- online are ten percent cheaper.', ['purchased', 'purchasing', 'purchase', 'purchases'], '표는 구입되는 것이고 뒤에 목적어가 없으므로 과거분사이다.', ['표가 무엇을 사는 뜻이 된다', '동사. 이미 are가 있다', '동사. 이미 are가 있다'], 2003],
          ['Residents ------- in the old building will move out by May.', ['living', 'lived', 'live', 'lives'], 'live는 목적어가 없는 동사라 뒤에 전치사구가 와도 -ing이다. 진짜 동사는 will move이다.', ['전치사구만 보고 -ed를 고르게 낚는다', '동사. 이미 will move가 있다', '동사. 이미 will move가 있다']],
          ['The method ------- in this article can save a lot of time.', ['described', 'describing', 'describes', 'is described'], '방법은 설명되는 쪽이고 뒤에 목적어가 없으므로 과거분사이다.', ['방법이 무엇을 설명하는 뜻이 된다', '동사. 이미 can save가 있다', '동사. 이미 can save가 있다']],
          ['A package ------- office supplies was left at the front desk.', ['containing', 'contained', 'contains', 'content'], '뒤에 목적어 office supplies가 있으므로 -ing이다. 진짜 동사는 was left이다.', ['뒤에 목적어가 있어 안 된다', '동사. 이미 was left가 있다', '명사나 형용사. 목적어를 못 받는다']],
          ['The bridge ------- the two islands will open in June.', ['connecting', 'connected', 'connects', 'connection'], '뒤에 목적어 the two islands가 있으므로 -ing이다.', ['뒤에 목적어가 있어 안 된다', '동사. 이미 will open이 있다', '명사. 목적어를 못 받는다']],
          ['All documents ------- by the deadline will be reviewed.', ['submitted', 'submitting', 'submit', 'are submitted'], '서류는 제출되는 쪽이다. 진짜 동사는 will be reviewed이다.', ['서류가 무엇을 내는 뜻이 된다', '동사. 이미 will be reviewed가 있다', '동사. 이미 will be reviewed가 있다']],
          ['Anyone ------- in volunteering should call Ms. Park.', ['interested', 'interesting', 'interest', 'interests'], '사람이 관심을 느끼는 쪽이고 be interested in에서 be가 빠진 모양이다.', ['관심을 주는 쪽일 때 쓴다', '동사. 이미 should call이 있다', '동사. 이미 should call이 있다']],
          ['The festival, ------- every spring, attracts thousands of visitors.', ['held', 'holding', 'holds', 'is held'], '축제는 열리는 쪽이고 뒤에 목적어가 없다. 진짜 동사는 attracts이다.', ['축제가 무엇을 여는 뜻이 된다', '동사. 이미 attracts가 있다', '동사. 이미 attracts가 있다']],
          ['The new software ------- by all departments since March.', ['has been used', 'used', 'using', 'to be used'], '다른 동사가 없으므로 빈칸이 진짜 동사이다. since가 있어 현재완료 수동이다.', ['과거분사로 보면 문장에 동사가 없다', '분사. 문장에 동사가 없어진다', 'to부정사. 문장에 동사가 없어진다']],
        ],
      },
      {
        id: 'partfeel', no: 41, title: '감정을 나타내는 분사', summary: '감정을 주면 -ing, 느끼면 -ed', drill: '준동사·분사', type: 'participle',
        asks: '감정을 일으키는 쪽인지 느끼는 쪽인지', bait: '"실망한, 실망스러운"처럼 우리말이 비슷한 것을 이용해 낚는다.',
        parts: [
          ['원래 뜻이 "~하게 만들다"', 'interest는 "관심 있다"가 아니라 "관심을 갖게 하다"이다. 그래서 만드는 쪽은 -ing, 그렇게 된 쪽은 -ed이다.', { examples: [
            ['The news was [surprising].', '소식이 놀라웠다. 소식이 놀라게 함'], ['We were [surprised].', '우리는 놀랐다. 우리가 놀람을 느낌'],
          ] }],
          ['짝으로 외우기', '한 줄씩 소리 내어 읽는다.', { table: [
            ['주는 쪽 (대개 사물)', '느끼는 쪽 (대개 사람)'], ['interesting news', 'interested readers'], ['exciting results', 'excited fans'], ['disappointing sales', 'disappointed investors'], ['satisfying work', 'satisfied customers'], ['confusing signs', 'confused drivers'], ['tiring trip', 'tired travelers'], ['impressive speech (형용사)', 'impressed audience'],
          ], examples: [['It was a [tiring] trip.', '피곤한 여행이었다.'], ['The [satisfied] customers came back.', '만족한 고객들이 다시 왔다.']] }],
          ['사람도 -ing가 될 수 있다', '사람이 감정을 일으키면 -ing이다. 사람이면 무조건 -ed라고 외우면 틀린다.', { examples: [
            ['He is a [boring] speaker.', '그는 지루한 연설자이다. 듣는 사람을 지루하게 함'], ['He looks [bored].', '그는 지루해 보인다. 그가 지루함을 느낌'],
          ] }],
        ],
        exam: ['감정 동사가 보기에 있으면 꾸밈을 받는 말이 감정을 느낄 수 있는지 본다. 느낄 수 없으면 -ing이다.', 'be pleased to, be interested in, be satisfied with처럼 굳은 표현이면 바로 -ed이다.'],
        traps: ['사람 앞이라도 "듣는 사람을 ~하게 하는" 사람이면 -ing이다. an inspiring teacher', '"감명 깊은"은 impressing이 아니라 형용사 impressive이다.'],
        blanks: [
          ['The movie was very [exciting|excite].', '영화는 아주 신났다.'],
          ['The children were [excited|excite] about the trip.', '아이들은 여행 생각에 신이 났다.'],
          ['I am [interested|interest] in this job.', '나는 이 일에 관심이 있다.'],
          ['The map was [confusing|confuse].', '지도는 헷갈렸다.'],
          ['We are [pleased|please] to announce the winner.', '우승자를 발표하게 되어 기쁩니다.'],
          ['It was a [tiring|tire] day.', '피곤한 하루였다.'],
        ],
        quiz: [
          ['The results of the survey were -------.', ['disappointing', 'disappointed', 'disappoint', 'disappointedly'], '결과는 실망을 주는 쪽이므로 disappointing이다.', ['결과는 감정을 느끼지 못한다', '동사. 이미 were가 있다', '부사는 보어가 못 된다'], 2004],
          ['Investors were ------- by the company\'s poor sales.', ['disappointed', 'disappointing', 'disappoint', 'disappointment'], '투자자가 실망을 느끼는 쪽이고 by가 있으므로 과거분사이다.', ['투자자가 남을 실망시키는 뜻이 된다', '동사. 이미 were가 있다', '명사. 투자자 = 실망이 아니다']],
          ['Dr. Shah gave an ------- talk on the history of flight.', ['interesting', 'interested', 'interest', 'interestingly'], '강연이 관심을 갖게 하는 쪽이므로 -ing이다.', ['강연은 감정을 느끼지 못한다', '명사. talk을 꾸미지 못한다', '부사. 명사 talk을 꾸미지 못한다']],
          ['------- customers often recommend the store to their friends.', ['Satisfied', 'Satisfying', 'Satisfy', 'Satisfaction'], '고객이 만족을 느끼는 쪽이므로 -ed이다.', ['고객이 남을 만족시키는 뜻이 된다', '동사. 문장에 이미 recommend가 있다', '명사. customers를 꾸미지 못한다']],
          ['The signs at the airport are ------- for first-time visitors.', ['confusing', 'confused', 'confuse', 'confusion'], '표지판이 헷갈리게 하는 쪽이므로 -ing이다.', ['사람 visitors를 보고 고르게 낚는다. 주어는 The signs이다', '동사. 이미 are가 있다', '명사. 표지판 = 혼란이 아니다']],
          ['We are ------- to inform you that your application has been accepted.', ['pleased', 'pleasing', 'pleasure', 'please'], 'be pleased to는 "~하게 되어 기쁘다"라는 굳은 표현이다.', ['남을 기쁘게 하는 쪽일 때 쓴다', '명사. 우리 = 기쁨이 아니다', '동사. 이미 are가 있다']],
          ['The new teacher is so ------- that no one falls asleep in class.', ['inspiring', 'inspired', 'inspire', 'inspiration'], '교사가 학생에게 의욕을 주는 쪽이므로 사람이어도 -ing이다.', ['사람이면 -ed라는 공식으로 낚는다', '동사. 이미 is가 있다', '명사. so가 꾸미지 못한다']],
          ['Passengers became ------- after waiting for three hours.', ['frustrated', 'frustrating', 'frustrate', 'frustration'], '승객이 답답함을 느끼는 쪽이므로 -ed이다.', ['승객이 남을 답답하게 하는 뜻이 된다', '동사. 이미 became이 있다', '명사. 승객 = 답답함이 아니다']],
          ['It was ------- to hear that the park would remain open.', ['encouraging', 'encouraged', 'encourage', 'encouragement of'], 'It은 "그 소식을 들은 일"이다. 힘을 주는 쪽이므로 -ing이다.', ['가주어 It은 감정을 느끼지 못한다', '동사. 이미 was가 있다', '뒤에 to부정사가 와서 of와 겹친다']],
          ['The judges were ------- with the quality of the paintings.', ['impressed', 'impressive', 'impressing', 'impress'], '심사위원이 감명을 받은 쪽이므로 impressed이다.', ['"인상적인"이라 감명을 주는 쪽에 쓴다', '심사위원이 감명을 주는 뜻이 된다', '동사. 이미 were가 있다']],
        ],
      },
      {
        id: 'partwords', no: 42, title: '통째로 외우는 분사 표현', summary: '따지지 않고 덩어리로 고르기', drill: '준동사·분사', type: 'participle',
        asks: '굳어진 분사 + 명사 짝을 아는지', bait: '하는지 당하는지 따지다가 시간을 쓰게 하거나 반대 모양을 고르게 낚는다.',
        parts: [
          ['-ing로 굳은 표현', '보자마자 고를 수 있게 명사까지 붙여 외운다.', { table: [
            ['표현', '뜻'], ['a leading company', '선도 기업'], ['existing equipment', '기존 장비'], ['the remaining work', '남은 일'], ['the upcoming event', '다가오는 행사'], ['a promising candidate', '유망한 지원자'], ['missing luggage', '없어진 짐'], ['a lasting impression', '오래가는 인상'], ['a demanding job', '힘든 일'], ['a rewarding career', '보람 있는 직업'],
          ], examples: [['She is a [promising] candidate.', '그 사람은 유망한 지원자이다.'], ['It is a [demanding] job.', '힘든 일이다.']] }],
          ['-ed로 굳은 표현', '서류와 안내문에 자주 나온다.', { table: [
            ['표현', '뜻'], ['the attached document', '첨부 문서'], ['the enclosed form', '동봉된 양식'], ['detailed information', '자세한 정보'], ['an experienced worker', '경력 있는 직원'], ['a limited time', '한정된 시간'], ['a designated area', '지정 구역'], ['a preferred method', '선호하는 방법'], ['a complicated process', '복잡한 절차'], ['qualified applicants', '자격을 갖춘 지원자'],
          ], examples: [['Park only in the [designated] area.', '지정된 구역에만 주차하세요.'], ['We hire [experienced] drivers.', '우리는 경력 있는 운전사를 뽑는다.']] }],
          ['-ing로 끝나는 전치사', '분사처럼 보이지만 전치사이다. 뒤에 명사가 바로 온다.', { table: [
            ['단어', '뜻'], ['including', '~을 포함해'], ['regarding, concerning', '~에 관해'], ['following', '~ 후에'], ['considering, given', '~을 생각하면'], ['excluding', '~을 빼고'],
          ], examples: [['Call us [regarding] your order.', '주문에 관해 전화 주세요.'], ['[Following] the speech, lunch will be served.', '연설 후에 점심이 나온다.']] }],
        ],
        exam: ['명사가 candidate, impression, information, area이면 목록부터 떠올린다. 따지는 시간보다 빠르다.', 'experience가 보기에 있고 뒤가 사람이면 거의 experienced이다.'],
        traps: ['"경력 있는"을 experiencing으로 고르지 않는다. "겪고 있는"이라는 뜻이다.', 'missing은 "없어진"이다. missed는 "놓친"이라 a missed call처럼 쓴다.'],
        blanks: [
          ['This offer is for a [limited|limit] time only.', '이 할인은 한정된 기간에만 한다.'],
          ['The [upcoming|다가오는] sale starts on Friday.', '다가오는 할인 행사는 금요일에 시작한다.'],
          ['He made a [lasting|last] impression on us.', '그는 우리에게 오래가는 인상을 남겼다.'],
          ['For [detailed|detail] information, visit our website.', '자세한 정보는 웹사이트에서 보세요.'],
          ['Only [qualified|qualify] applicants will be contacted.', '자격을 갖춘 지원자에게만 연락합니다.'],
          ['The [missing|miss] suitcase was found.', '없어진 여행 가방을 찾았다.'],
        ],
        quiz: [
          ['We are looking for an ------- accountant.', ['experienced', 'experiencing', 'experience', 'experiences'], '"경력이 있는"은 experienced로 굳어진 표현이다.', ['"겪고 있는"이라는 뜻이다', '명사. accountant를 꾸미지 못한다', '명사나 동사. accountant를 꾸미지 못한다'], 2005],
          ['The firm is a ------- provider of office furniture.', ['leading', 'led', 'leader', 'leads'], 'a leading company처럼 "앞서가는"은 leading으로 굳어 있다.', ['"이끌림을 당한"이 되어 뜻이 다르다', '명사. provider를 꾸미지 못한다', '동사. 관사와 명사 사이에 못 온다']],
          ['Smoking is allowed only in ------- areas.', ['designated', 'designating', 'designate', 'designation'], 'a designated area는 "지정 구역"이다.', ['구역이 무엇을 지정하는 뜻이 된다', '동사. 전치사와 명사 사이에 못 온다', '명사. areas를 꾸미지 못한다']],
          ['Nursing is a ------- profession that requires patience.', ['demanding', 'demanded', 'demand', 'demands'], 'demanding은 "힘이 많이 드는"이다.', ['"요구된"이라 직업의 성격을 말하지 못한다', '명사나 동사. profession을 꾸미지 못한다', '명사나 동사. profession을 꾸미지 못한다']],
          ['Please complete the ------- form and return it by mail.', ['enclosed', 'enclosing', 'enclose', 'enclosure'], 'the enclosed form은 "동봉된 양식"이다.', ['양식이 무엇을 넣는 뜻이 된다', '동사. 관사와 명사 사이에 못 온다', '명사. form을 꾸미지 못한다']],
          ['The airline is still searching for the ------- luggage.', ['missing', 'missed', 'miss', 'misses'], '"없어진" 짐은 missing luggage이다.', ['"놓친"이다. a missed flight처럼 쓴다', '동사. 관사와 명사 사이에 못 온다', '동사. 관사와 명사 사이에 못 온다']],
          ['Several staff members, ------- Mr. Wu, will attend the fair.', ['including', 'included', 'include', 'inclusion'], 'including은 "~을 포함해"라는 전치사이고 뒤에 명사가 온다.', ['뒤에 명사가 바로 와서 안 된다', '동사. 이미 will attend가 있다', '명사. 뒤 명사와 이어지지 않는다']],
          ['Teaching children can be a very ------- experience.', ['rewarding', 'rewarded', 'reward', 'rewards'], 'rewarding은 "보람 있는"이다.', ['"상을 받은"이라 경험에 맞지 않는다', '명사나 동사. very가 꾸미지 못한다', '명사나 동사. very가 꾸미지 못한다']],
          ['Bank transfer is our ------- method of payment.', ['preferred', 'preferring', 'prefer', 'preference'], 'a preferred method는 "선호하는 방법"이다. 방법은 선호를 받는 쪽이다.', ['"선호하는"이라는 우리말로 낚는다', '동사. 소유격과 명사 사이에 못 온다', '명사. method를 꾸미지 못한다']],
          ['Applying for a visa is often a ------- process.', ['complicated', 'complicating', 'complicate', 'complication'], 'complicated는 "복잡한"으로 굳어진 형용사이다.', ['절차가 무엇을 복잡하게 하는 뜻이 된다', '동사. 관사와 명사 사이에 못 온다', '명사. process를 꾸미지 못한다']],
        ],
      },
      {
        id: 'participial', no: 43, title: '분사구문 만들기', summary: '접속사와 주어가 사라진 문장', drill: '준동사·분사', type: 'participle',
        asks: '생략된 주어(주절의 주어)가 하는지 당하는지', bait: '빈칸이 문장 맨 앞이라 주어를 찾지 못하게 하고 동사원형이나 -ed로 낚는다.',
        parts: [
          ['세 단계로 줄이기', '부사절과 주절의 주어가 같을 때 접속사를 지우고, 주어를 지우고, 동사를 -ing로 바꾼다.', { table: [
            ['단계', '문장'], ['처음', 'When we opened the box, we found a letter.'], ['접속사와 주어 지우기', 'opened the box, we found a letter.'], ['동사를 -ing로', 'Opening the box, we found a letter.'],
          ], examples: [['[Opening] the box, we found a letter.', '상자를 열자 편지가 있었다.'], ['[Feeling] tired, he went home early.', '피곤해서 그는 일찍 집에 갔다.']] }],
          ['수동이면 과거분사만 남는다', 'being + 과거분사에서 being은 대개 생략한다.', { table: [
            ['단계', '문장'], ['처음', 'Because it is located downtown, the hotel is popular.'], ['바꾼 뒤', '(Being) Located downtown, the hotel is popular.'],
          ], examples: [['[Located] downtown, the hotel is popular.', '시내에 있어서 그 호텔은 인기가 있다.'], ['[Written] in simple English, the manual is easy to follow.', '쉬운 영어로 쓰여서 설명서는 따라 하기 쉽다.']] }],
          ['고르는 순서', '쉼표 뒤의 주어를 빈칸 앞에 세워 본다. 그 주어가 하면 -ing, 당하면 -ed이다. 뒤에 목적어가 있으면 거의 -ing이다.', { examples: [
            ['[Reviewing] the file, Mr. Jin noticed an error.', 'Mr. Jin이 파일을 검토함. 뒤에 목적어 the file'], ['[Reviewed] by an expert, the file had no errors.', 'the file이 검토를 당함. 뒤에 by'],
          ] }],
          ['먼저 일어난 일이면 Having p.p.', '주절보다 앞서 끝난 일이면 having + 과거분사로 쓴다.', { examples: [
            ['[Having finished] the report, she took a break.', '보고서를 끝내고 나서 쉬었다.'], ['[Having lived] in Spain, he speaks Spanish well.', '스페인에 살아 봐서 스페인어를 잘한다.'],
          ] }],
        ],
        exam: ['문장이 "빈칸 ~ , 주어 + 동사"이면 쉼표 뒤 주어부터 찾는다.', '빈칸 뒤에 목적어가 있으면 -ing, 전치사(by, in, with)가 바로 오면 -ed를 먼저 넣는다.'],
        traps: ['"~하기 위해"라는 목적이면 분사구문이 아니라 to부정사이다. To save time, we took a taxi.', 'compared to, based on, faced with는 -ed로 굳은 표현이다.'],
        blanks: [
          ['[Walking|walk] to work, I met an old friend.', '걸어서 출근하다가 옛 친구를 만났다.'],
          ['[Surrounded|surround] by mountains, the village is quiet.', '산에 둘러싸여 마을은 조용하다.'],
          ['[Not knowing|not know] the address, he called me.', '주소를 몰라서 그는 나에게 전화했다.'],
          ['[Made|make] of paper, the bag is very light.', '종이로 만들어서 가방이 아주 가볍다.'],
          ['Having [lost|lose] his key, he could not get in.', '열쇠를 잃어버려서 그는 들어가지 못했다.'],
          ['[Compared|compare] to last year, sales are up.', '작년과 비교하면 매출이 올랐다.'],
        ],
        quiz: [
          ['------- in 1920, the theater is the oldest building in town.', ['Built', 'Building', 'Build', 'Builds'], '극장은 지어진 것이므로 과거분사이다.', ['극장이 무엇을 짓는 뜻이 된다', '동사원형. 명령문이 되어 이어지지 않는다', '동사. 주어가 없다'], 2102],
          ['------- the customer list, Ms. Wade found several old addresses.', ['Updating', 'Updated', 'Update', 'Updates'], 'Ms. Wade가 고치는 쪽이고 목적어 the customer list가 있으므로 -ing이다.', ['뒤에 목적어가 있어 안 된다', '동사원형. 명령문이 되어 이어지지 않는다', '동사나 명사. 구조가 이어지지 않는다']],
          ['------- by the noise, the residents called the city office.', ['Annoyed', 'Annoying', 'Annoy', 'Annoyance'], '주민이 짜증을 느끼는 쪽이고 by가 있으므로 과거분사이다.', ['주민이 남을 짜증 나게 하는 뜻이 된다', '동사원형. 명령문이 되어 이어지지 않는다', '명사. 구조가 이어지지 않는다']],
          ['------- all the interviews, the panel chose two candidates.', ['Having completed', 'Completed', 'To be completed', 'Complete'], '면접을 먼저 끝내고 골랐고 목적어가 있으므로 Having completed이다.', ['뒤에 목적어가 있어 안 된다', '수동이라 목적어가 올 수 없다', '동사원형. 명령문이 되어 이어지지 않는다']],
          ['------- on recycled paper, the calendar is good for the environment.', ['Printed', 'Printing', 'Print', 'Printer'], '달력은 인쇄되는 쪽이고 뒤에 전치사 on이 오므로 과거분사이다.', ['달력이 인쇄하는 뜻이 된다', '동사원형. 명령문이 되어 이어지지 않는다', '명사. 관사도 없고 구조가 이어지지 않는다']],
          ['------- the traffic was heavy, we left an hour early.', ['Knowing', 'Known', 'Know', 'To known'], '우리가 아는 쪽이고 뒤에 (that)절이 목적어로 오므로 -ing이다.', ['뒤에 목적어절이 있어 안 된다', '동사원형. 명령문이 되어 이어지지 않는다', 'to 뒤에는 원형이 온다']],
          ['------- with other brands, this vacuum cleaner is very quiet.', ['Compared', 'Comparing', 'Compare', 'Comparison'], '청소기가 비교되는 쪽이다. compared with(to)는 굳은 표현이다.', ['"비교하면"이라는 우리말로 낚는다', '동사원형. 명령문이 되어 이어지지 않는다', '명사. In comparison with라야 한다']],
          ['------- a discount, you must show your student card.', ['To receive', 'Received', 'Receiving of', 'Receive'], '"할인을 받으려면"이라는 목적이므로 to부정사이다.', ['뒤에 목적어가 있어 안 된다', 'of가 붙어 구조가 어색하다', '동사원형. 두 절이 이어지지 않는다']],
          ['------- near the airport, the hotel offers free shuttle service.', ['Situated', 'Situating', 'Situate', 'Situation'], '호텔이 놓여 있는 쪽이므로 과거분사이다. located와 같은 뜻이다.', ['호텔이 무엇을 두는 뜻이 된다', '동사원형. 명령문이 되어 이어지지 않는다', '명사. 구조가 이어지지 않는다']],
          ['------- at the station, passengers should check the display board.', ['Arriving', 'Arrived', 'Arrive', 'Arrival'], '승객이 도착하는 쪽이다. arrive는 목적어가 없어도 -ing이다.', ['당하는 뜻이 없는 동사라 안 된다', '동사원형. 두 절이 이어지지 않는다', '명사. Upon arrival이라야 한다']],
        ],
      },
      {
        id: 'partconj', no: 44, title: '접속사 뒤, 쉼표 뒤의 분사', summary: 'when -ing, as p.p., 결과의 -ing', drill: '준동사·분사', type: 'participle',
        asks: '접속사나 쉼표 뒤에 주어가 없다는 것을 알아보는지', bait: '접속사가 보이니 주어와 동사가 있는 절이라고 착각하게 해 동사로 낚는다.',
        parts: [
          ['접속사를 남긴 분사구문', 'when, while, after, before, if, once, unless, as 바로 뒤에 주어가 없으면 분사 자리이다.', { examples: [
            ['[When ordering] by phone, have your card ready.', '전화로 주문할 때는 카드를 준비하세요.'], ['[Once completed], the form cannot be changed.', '작성이 끝나면 양식은 고칠 수 없다.'],
          ] }],
          ['굳어진 접속사 + 과거분사', '통째로 외운다. 이 덩어리는 따지지 않는다.', { table: [
            ['표현', '뜻'], ['as mentioned, as stated', '말했듯이, 명시된 대로'], ['as planned, as scheduled', '계획대로, 예정대로'], ['as expected, as requested', '예상대로, 요청대로'], ['unless otherwise noted(stated)', '따로 적혀 있지 않으면'], ['if needed, if requested', '필요하면, 요청하면'], ['when asked, once signed', '질문받으면, 서명하면'],
          ], examples: [['The event ended [as planned].', '행사는 계획대로 끝났다.'], ['[Unless otherwise noted], prices include tax.', '따로 적혀 있지 않으면 세금이 포함된 가격입니다.']] }],
          ['완전한 문장, -ing', '완전한 문장 뒤 쉼표에 붙는 -ing는 "그래서 ~하게 되다"나 "~하면서"이다. 뒤에 목적어가 따라온다.', { examples: [
            ['The road was closed, [causing] long delays.', '길이 막혀서 오래 지체되었다.'], ['He left the room, [leaving] the lights on.', '그는 불을 켜 둔 채 방을 나갔다.'],
          ] }],
          ['with + 명사 + 분사', '"~한 채로"이다. 명사가 하면 -ing, 당하면 -ed이다.', { examples: [
            ['With sales [rising], the firm hired more staff.', '매출이 오르면서 회사는 직원을 더 뽑았다.'], ['She waited with her arms [folded].', '그 사람은 팔짱을 낀 채 기다렸다.'],
          ] }],
        ],
        exam: ['접속사 바로 뒤가 빈칸이고 주어가 없으면 분사이다. 뒤에 목적어가 있으면 -ing, 없으면 -ed이다.', '"완전한 문장, ------- 목적어"이면 -ing이다.'],
        traps: ['during 뒤에는 분사가 아니라 명사가 온다. while working, during work', 'before와 after 뒤는 목적어가 없어도 사람이 하는 일이면 -ing이다. before leaving'],
        blanks: [
          ['While [waiting|wait] for the bus, I read a book.', '버스를 기다리는 동안 책을 읽었다.'],
          ['The package arrived as [scheduled|schedule].', '소포는 예정대로 도착했다.'],
          ['The storm hit the coast, [damaging|damage] many homes.', '폭풍이 해안을 덮쳐 많은 집이 부서졌다.'],
          ['If [needed|need], we can stay longer.', '필요하면 더 오래 있을 수 있다.'],
          ['Before [signing|sign] the form, read it carefully.', '양식에 서명하기 전에 잘 읽어 보세요.'],
          ['With the door [locked|lock], no one could enter.', '문이 잠겨 있어서 아무도 들어가지 못했다.'],
        ],
        quiz: [
          ['When ------- the equipment, always wear protective gloves.', ['handling', 'handled', 'handle', 'handles'], '접속사가 남은 분사구문이다. 사람이 장비를 다루고 목적어가 있으므로 handling이다.', ['뒤에 목적어가 있어 안 된다', '주어가 없는데 동사를 넣게 낚는다', '주어가 없는데 동사를 넣게 낚는다'], 2101],
          ['The factory increased production, ------- 200 new jobs.', ['creating', 'created', 'create', 'creates'], '완전한 문장 뒤에서 결과를 나타내고 목적어가 있으므로 creating이다.', ['and가 없어 동사를 나란히 둘 수 없다', '동사. 접속사 없이 이어질 수 없다', '동사. 접속사 없이 이어질 수 없다'], 2103],
          ['As ------- in the contract, payment is due within 30 days.', ['stated', 'stating', 'state', 'states'], 'as stated는 "명시된 대로"라는 굳은 표현이다.', ['뒤에 목적어가 없다', '주어가 없는데 동사를 넣게 낚는다', '주어가 없는데 동사를 넣게 낚는다'], 2104],
          ['After ------- the results, the researchers wrote a short summary.', ['analyzing', 'analyzed', 'analyze', 'analysis'], '연구원들이 분석하는 쪽이고 목적어 the results가 있으므로 -ing이다.', ['뒤에 목적어가 있어 안 된다', '전치사이자 접속사인 After 뒤에 원형은 못 온다', '명사. the results를 바로 받지 못한다'], 2105],
          ['Unless otherwise -------, all classes are held in Room 201.', ['noted', 'noting', 'notes', 'notice'], 'unless otherwise noted는 "따로 적혀 있지 않으면"이라는 굳은 표현이다.', ['뒤에 목적어가 없다', '주어가 없는데 동사를 넣게 낚는다', '명사. otherwise가 꾸미지 못한다']],
          ['While ------- abroad, Mr. Cole learned three languages.', ['working', 'worked', 'works', 'work'], 'Mr. Cole이 일하는 쪽이다. While 뒤에 주어가 없으므로 분사이다.', ['work는 당하는 뜻이 없다', '주어가 없는데 동사를 넣게 낚는다', '주어가 없는데 동사를 넣게 낚는다']],
          ['Once -------, the new library will serve 5,000 residents.', ['completed', 'completing', 'completes', 'completion'], '도서관은 완공되는 쪽이므로 과거분사이다. Once it is completed가 줄었다.', ['도서관이 무엇을 끝내는 뜻이 된다', '주어가 없는데 동사를 넣게 낚는다', '명사. Upon completion이라야 한다']],
          ['The airline canceled ten flights, ------- hundreds of passengers without a seat.', ['leaving', 'left', 'leaves', 'to leaving'], '취소해서 승객이 자리를 잃게 되었다는 결과이고 목적어가 있으므로 leaving이다.', ['and가 없어 동사를 나란히 둘 수 없다', '동사. 접속사 없이 이어질 수 없다', 'to 뒤에는 원형이 온다']],
          ['The shipment was sent on Monday as -------.', ['requested', 'requesting', 'request', 'requests'], 'as requested는 "요청한 대로"라는 굳은 표현이다.', ['뒤에 목적어가 없다', '주어가 없는데 동사를 넣게 낚는다', '주어가 없는데 동사를 넣게 낚는다']],
          ['With the holiday season -------, stores are hiring extra workers.', ['approaching', 'approached', 'approach', 'approaches'], 'with + 명사 + 분사이다. 연휴가 다가오는 쪽이므로 -ing이다.', ['연휴가 다가감을 당하는 뜻이 된다', '동사. with 뒤에 절이 올 수 없다', '동사. with 뒤에 절이 올 수 없다']],
        ],
      },
      {
        id: 'partmix', no: 45, title: '분사 종합: 네 가지 질문', summary: '동사, 분사, 형용사, 명사 한 번에 가르기', drill: '준동사·분사', type: 'participle',
        asks: '빈칸이 동사 자리인지 분사 자리인지, 분사라면 어느 쪽인지', bait: '같은 뿌리의 동사, 분사, 명사를 모두 섞어 순서 없이 풀면 틀리게 만든다.',
        parts: [
          ['네 가지 질문을 순서대로', '해석은 맨 마지막이다. 앞 질문에서 대부분 답이 정해진다.', { table: [
            ['순서', '질문', '그렇다면'], ['1', '문장에 진짜 동사가 없나?', '빈칸은 동사이다. 수와 시제를 본다'], ['2', '빈칸 뒤에 목적어가 있나?', '-ing이다'], ['3', '감정 동사인가?', '느끼면 -ed, 주면 -ing이다'], ['4', '굳은 표현인가?', '외운 대로 고른다'], ['남으면', '명사가 하나, 당하나?', '하면 -ing, 당하면 -ed이다'],
          ], examples: [['The company [announcing] the sale is new.', '할인을 발표하는 회사는 새 회사이다. 목적어 있음'], ['The sale [announced] today ends soon.', '오늘 발표된 할인은 곧 끝난다. 목적어 없음']] }],
          ['자리별로 다시 보기', '같은 동사가 자리에 따라 어떻게 바뀌는지 비교한다.', { table: [
            ['자리', '예문'], ['진짜 동사', 'The museum displays old maps.'], ['명사 뒤, 목적어 있음', 'the museum displaying old maps'], ['명사 뒤, 목적어 없음', 'the maps displayed in the hall'], ['명사 앞', 'the displayed maps'], ['문장 앞', 'Displayed in the hall, the maps draw visitors.'],
          ], examples: [['The maps [displayed] in the hall are old.', '홀에 전시된 지도는 오래되었다.'], ['The museum [displays] old maps.', '박물관은 옛 지도를 전시한다.']] }],
        ],
        exam: ['시간이 없으면 2번 질문만 해도 절반은 풀린다. 뒤에 목적어가 있으면 -ing이다.', '보기에 has been p.p.나 will이 있으면 동사 자리인지부터 묻는 문제이다.'],
        traps: ['관계사 who, which, that 뒤의 동사는 진짜 동사로 세지 않는다. 절마다 동사가 하나씩 있다.', '4형식 동사는 -ed여도 뒤에 목적어가 남는다. the students given a prize'],
        blanks: [
          ['The man [repairing|repair] the roof is my uncle.', '지붕을 고치는 남자는 내 삼촌이다.'],
          ['The roof [repaired|repair] last week is leaking again.', '지난주에 고친 지붕이 또 샌다.'],
          ['The store [sells|sell] used books.', '그 가게는 중고 책을 판다.'],
          ['Books [sold|sell] here are cheap.', '여기서 파는 책은 싸다.'],
          ['[Founded|found] in 1980, the school has 300 students.', '1980년에 세워진 그 학교에는 학생이 300명 있다.'],
          ['The trip was long but [satisfying|satisfy].', '여행은 길었지만 만족스러웠다.'],
        ],
        quiz: [
          ['The engineers ------- the new engine work in Building C.', ['developing', 'developed', 'develop', 'have developed'], '진짜 동사는 work이고 뒤에 목적어 the new engine이 있으므로 -ing이다.', ['뒤에 목적어가 있어 안 된다', '동사. 이미 work가 있다', '동사. 이미 work가 있다']],
          ['The invoice ------- to your office last week contains an error.', ['sent', 'sending', 'was sent', 'sends'], '진짜 동사는 contains이다. 청구서는 보내진 쪽이므로 과거분사이다.', ['청구서가 보내는 뜻이 된다', '동사. 이미 contains가 있다', '동사. 이미 contains가 있다']],
          ['The restaurant ------- fresh seafood every day.', ['serves', 'serving', 'served by', 'to serve'], '다른 동사가 없으므로 빈칸이 진짜 동사이다. 주어가 단수이므로 serves이다.', ['분사. 문장에 동사가 없어진다', '뒤에 목적어가 있어 수동이 안 된다', 'to부정사. 문장에 동사가 없어진다']],
          ['The audience was ------- by the young pianist\'s performance.', ['amazed', 'amazing', 'amaze', 'amazement'], '관객이 놀라움을 느끼는 쪽이므로 -ed이다.', ['관객이 남을 놀라게 하는 뜻이 된다', '동사. 이미 was가 있다', '명사. 관객 = 놀라움이 아니다']],
          ['Drivers ------- a valid permit may park behind the building.', ['holding', 'held', 'hold', 'holds'], '진짜 동사는 may park이고 뒤에 목적어가 있으므로 -ing이다.', ['뒤에 목적어가 있어 안 된다', '동사. 이미 may park가 있다', '동사. 이미 may park가 있다']],
          ['The gallery will display paintings ------- by local artists.', ['created', 'creating', 'create', 'creation'], '그림은 만들어진 쪽이고 by가 있으므로 과거분사이다.', ['그림이 무엇을 만드는 뜻이 된다', '동사. 이미 will display가 있다', '명사. paintings 뒤에 바로 붙지 못한다']],
          ['------- its tenth anniversary, the café is giving away free drinks.', ['Celebrating', 'Celebrated', 'Celebrate', 'Celebration'], '카페가 기념하는 쪽이고 목적어가 있으므로 -ing이다.', ['뒤에 목적어가 있어 안 된다', '동사원형. 두 절이 이어지지 않는다', '명사. 뒤에 목적어를 바로 받지 못한다']],
          ['The company offers ------- training for all new drivers.', ['required', 'requiring', 'require', 'requires'], '교육은 요구되는 것이므로 "필수의" required이다.', ['교육이 무엇을 요구하는 뜻이 된다', '동사. 이미 offers가 있다', '동사. 이미 offers가 있다']],
          ['Employees ------- the training will receive a certificate.', ['who complete', 'completed', 'complete', 'are completing'], '관계사가 있으면 그 뒤에 동사가 올 수 있다. 진짜 동사는 will receive이다.', ['뒤에 목적어가 있어 안 된다', '동사. 이미 will receive가 있다', '동사. 이미 will receive가 있다']],
          ['The number of people ------- from home has doubled.', ['working', 'worked', 'work', 'works'], '진짜 동사는 has doubled이다. work는 목적어가 없는 동사라 -ing이다.', ['work는 당하는 뜻이 없다', '동사. 이미 has doubled가 있다', '동사. 이미 has doubled가 있다']],
        ],
      },
    ],
  },
];
