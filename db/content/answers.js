/**
 * 오픽 답변 만들기: 질문 유형마다 답변의 뼈대, 칸마다 쓸 말머리, 추가 질문, 연결어 문제.
 *
 * ACTFL의 Advanced Low 설명(과거, 현재, 미래 시제로 문단 길이의 이어진 말을 하고, 예상 밖의 일을 다룬다)을
 * 기준으로 뼈대를 짰다. 문장과 문제는 모두 이 프로젝트에서 새로 썼다.
 */

/** steps: [이름, 할 일, [[말머리, 우리말], ...]] */
const FRAMES = [
  {
    id: 'describe', name: '묘사', kinds: ['묘사'], goal: '한 문장으로 그림을 보여 준 뒤, 한 곳씩 옮겨 가며 설명합니다.',
    watch: '있는 것만 늘어놓으면 목록이 됩니다. 왜 좋은지, 거기서 무엇을 하는지를 꼭 붙입니다.',
    steps: [
      ['말문 열기', '질문을 받아 한 문장으로 답합니다.', [['Well, let me tell you about', '음, ~에 대해 말씀드릴게요'], ['Actually, my favorite is', '사실 제가 가장 좋아하는 건'], ['The first thing that comes to mind is', '가장 먼저 떠오르는 건']]],
      ['전체 모습', '어디에 있고 전체가 어떤지 말합니다.', [['Basically, it is', '기본적으로 그곳은'], ['It is located', '~에 있어요'], ['Overall, it feels', '전체적으로 ~한 느낌이에요']]],
      ['자세히', '눈에 띄는 것 하나를 골라 두 문장 이상 말합니다.', [['What I like most is', '가장 마음에 드는 건'], ['On top of that,', '게다가'], ['Especially in the morning,', '특히 아침에는']]],
      ['나와 연결', '거기서 내가 무엇을 하는지, 예전에 어땠는지 말합니다.', [['Whenever I go there, I', '갈 때마다 저는'], ['I remember one time when', '한번은 ~했던 기억이 나요'], ['That is because', '그건 ~ 때문이에요']]],
      ['마무리', '느낌 한 문장으로 닫습니다.', [['So, that is why I', '그래서 제가'], ['All in all,', '전체적으로 보면'], ['Honestly, I cannot imagine', '솔직히 ~는 상상할 수 없어요']]],
    ],
  },
  {
    id: 'routine', name: '습관', kinds: ['습관'], goal: '하루의 순서를 따라가다가, 평소와 다른 날을 하나 끼워 넣습니다.',
    watch: 'and then만 이어 붙이지 않습니다. 순서를 바꿀 때마다 다른 말을 씁니다.',
    steps: [
      ['말문 열기', '얼마나 자주 하는지부터 말합니다.', [['Well, I usually', '음, 저는 보통'], ['It depends, but', '상황에 따라 다르지만'], ['To be honest, I', '솔직히 저는']]],
      ['처음', '가장 먼저 하는 일을 말합니다.', [['First of all, I', '우선 저는'], ['The first thing I do is', '가장 먼저 하는 일은'], ['Before anything else, I', '무엇보다 먼저']]],
      ['그다음', '이어지는 일을 이유와 함께 말합니다.', [['After that, I', '그다음에 저는'], ['While I am doing that, I', '그걸 하는 동안'], ['Once I am done, I', '다 하고 나면']]],
      ['다른 날', '평소와 다른 경우를 말합니다.', [['However, on weekends, I', '하지만 주말에는'], ['Every now and then, I', '가끔은'], ['Last week, for example, I', '예를 들어 지난주에는']]],
      ['마무리', '이 습관이 왜 좋은지 말합니다.', [['That way, I can', '그렇게 하면'], ['It helps me', '그건 제가 ~하는 데 도움이 돼요'], ['So, that is pretty much my routine.', '네, 이게 제 일상이에요']]],
    ],
  },
  {
    id: 'story', name: '경험', kinds: ['경험'], goal: '언제 어디였는지 깔고, 예상 밖의 일을 터뜨린 뒤, 어떻게 풀었는지 말합니다.',
    watch: '가장 중요한 건 과거 시제입니다. 중간에 현재 시제로 돌아가지 않도록 문장마다 동사를 확인합니다.',
    steps: [
      ['말문 열기', '어떤 일이었는지 한 줄로 예고합니다.', [['Oh, I will never forget the time when', '아, ~했던 때는 절대 잊지 못해요'], ['Actually, something funny happened', '사실 재미있는 일이 있었어요'], ['Let me tell you about the day', '~하던 날 이야기를 해 드릴게요']]],
      ['배경', '언제, 어디서, 누구와 있었는지 과거로 말합니다.', [['It was about two years ago,', '2년쯤 전이었어요'], ['At that time, I was', '그때 저는'], ['I was with my friend, and we were', '친구와 함께 있었고 우리는']]],
      ['사건', '갑자기 벌어진 일을 말합니다.', [['All of a sudden,', '갑자기'], ['The problem was that', '문제는'], ['To make matters worse,', '설상가상으로']]],
      ['해결', '무엇을 했고 어떻게 끝났는지 말합니다.', [['Luckily,', '다행히'], ['So, I decided to', '그래서 저는 ~하기로 했어요'], ['In the end,', '결국']]],
      ['마무리', '느낌과 그 뒤로 달라진 점을 말합니다.', [['Looking back,', '돌이켜 보면'], ['Since then, I have', '그 뒤로 저는'], ['That is why it was so memorable.', '그래서 그렇게 기억에 남아요']]],
    ],
  },
  {
    id: 'compare', name: '비교', kinds: ['비교'], goal: '예전 한 칸, 지금 한 칸, 왜 달라졌는지 한 칸으로 나눕니다.',
    watch: '예전은 used to와 과거형, 지금은 현재형으로 분명히 가릅니다.',
    steps: [
      ['말문 열기', '많이 달라졌는지 먼저 답합니다.', [['Well, it has changed a lot.', '음, 많이 바뀌었어요'], ['Compared to the past,', '예전과 비교하면'], ['The biggest difference is', '가장 큰 차이는']]],
      ['예전', '과거의 모습을 예로 보여 줍니다.', [['When I was a child,', '제가 어렸을 때는'], ['Back then, people used to', '그때 사람들은 ~하곤 했어요'], ['In the past, we had to', '예전에는 ~해야 했어요']]],
      ['지금', '바뀐 모습을 대조해 말합니다.', [['These days, however,', '하지만 요즘은'], ['On the other hand, now we', '반면에 지금 우리는'], ['Now, it is much', '지금은 훨씬']]],
      ['이유', '왜 바뀌었는지 말합니다.', [['I think it is mainly because', '주로 ~ 때문인 것 같아요'], ['Thanks to technology,', '기술 덕분에'], ['As a result,', '그 결과']]],
      ['마무리', '어느 쪽이 좋은지, 앞으로 어떨지 말합니다.', [['Personally, I prefer', '개인적으로 저는 ~가 더 좋아요'], ['In the future, it will probably', '앞으로는 아마'], ['Still, I sometimes miss', '그래도 가끔 ~가 그리워요']]],
    ],
  },
  {
    id: 'opinion', name: '의견', kinds: ['의견'], goal: '사람들이 무엇을 걱정하는지 말하고, 예를 들고, 내 생각으로 닫습니다.',
    watch: '정답을 찾으려 하지 않습니다. 예 하나를 길게 말하는 편이 의견 세 개를 짧게 말하는 것보다 낫습니다.',
    steps: [
      ['말문 열기', '생각할 시간을 벌면서 주제를 받습니다.', [['That is a tough question, but', '어려운 질문이지만'], ['Honestly, a lot of people', '솔직히 많은 사람이'], ['From what I have seen,', '제가 본 바로는']]],
      ['핵심', '가장 큰 문제나 의견을 하나만 말합니다.', [['The main issue is that', '가장 큰 문제는'], ['In my opinion,', '제 생각에는'], ['What concerns people most is', '사람들이 가장 걱정하는 건']]],
      ['예', '실제로 본 일을 과거 시제로 들려줍니다.', [['For example, last year,', '예를 들어 작년에'], ['For instance, one of my friends', '예컨대 제 친구 한 명은'], ['In fact, I once', '실제로 저는 한번']]],
      ['다른 면', '반대쪽 생각도 짧게 인정합니다.', [['Having said that,', '그렇기는 하지만'], ['On the other hand,', '반면에'], ['Of course, some people think', '물론 어떤 사람들은 ~라고 생각해요']]],
      ['마무리', '앞으로 어떻게 해야 할지 말합니다.', [['So, I believe we should', '그래서 우리는 ~해야 한다고 생각해요'], ['Hopefully, in the future,', '바라건대 앞으로는'], ['At the end of the day,', '결국 중요한 건']]],
    ],
  },
  {
    id: 'ask', name: '롤플레이: 묻기', kinds: ['롤플레이'], goal: '인사와 용건, 질문 세 개, 감사 인사로 끝냅니다.',
    watch: '질문 세 개의 모양을 모두 다르게 합니다. 혼잣말이 아니라 상대에게 말하듯 합니다.',
    steps: [
      ['인사와 용건', '누구이고 왜 전화했는지 말합니다.', [['Hi, I am calling about', '안녕하세요, ~ 때문에 전화드렸어요'], ['Hello, I was hoping you could help me.', '안녕하세요, 도와주실 수 있을까 해서요'], ['Hi there, I am interested in', '안녕하세요, ~에 관심이 있어요']]],
      ['첫 질문', '가장 중요한 것부터 묻습니다.', [['First of all, could you tell me', '우선 ~를 알려 주시겠어요?'], ['I was wondering if', '~인지 궁금해서요'], ['Do you happen to have', '혹시 ~가 있나요?']]],
      ['둘째 질문', '들은 답에 반응하고 이어서 묻습니다.', [['Oh, that sounds great. Also,', '아, 좋네요. 그리고'], ['I see. In that case,', '그렇군요. 그렇다면'], ['Another thing I would like to know is', '또 하나 알고 싶은 건']]],
      ['셋째 질문', '걱정되는 점을 묻습니다.', [['One last thing.', '마지막으로 하나만요'], ['By the way,', '그런데요'], ['What if', '만약 ~하면 어떻게 되나요?']]],
      ['마무리', '다음에 할 일과 감사를 말합니다.', [['Perfect. Then I will', '좋아요. 그럼 저는'], ['Thank you so much for', '~해 주셔서 정말 감사합니다'], ['I will call you back', '다시 전화드릴게요']]],
    ],
  },
  {
    id: 'solve', name: '롤플레이: 해결하기', kinds: [], goal: '사과하고, 사정을 설명하고, 대안을 두 개 냅니다.',
    watch: '사정 설명은 과거 시제, 대안은 가정이나 제안으로 말합니다. 대안은 꼭 두 개입니다.',
    steps: [
      ['인사와 사과', '문제가 생겼다고 바로 말합니다.', [['Hi, it is me. I am so sorry, but', '안녕, 나야. 정말 미안한데'], ['Hello, I am afraid there is a problem.', '안녕하세요, 죄송하지만 문제가 있어요'], ['Unfortunately, I', '아쉽게도 저는']]],
      ['사정 설명', '무슨 일이 있었는지 과거로 말합니다.', [['What happened was that', '무슨 일이 있었냐면'], ['This morning, I', '오늘 아침에 저는'], ['It turned out that', '알고 보니']]],
      ['첫 대안', '가장 좋은 방법을 제안합니다.', [['Would it be possible to', '~할 수 있을까요?'], ['How about', '~는 어때요?'], ['I was thinking we could', '우리가 ~하면 어떨까 했어요']]],
      ['둘째 대안', '안 될 때를 대비해 하나 더 냅니다.', [['If that does not work,', '그게 안 되면'], ['Otherwise,', '그렇지 않으면'], ['Alternatively,', '아니면']]],
      ['마무리', '이해해 줘서 고맙다고 하고 약속합니다.', [['Again, I am really sorry.', '다시 한번 정말 미안해요'], ['I promise I will', '꼭 ~할게요'], ['Please let me know', '알려 주세요']]],
    ],
  },
];

/** 단원의 오픽 질문에 더해 연습할 질문. [뼈대, 질문, 우리말, 예시 답변] */
const EXTRA = [
  ['compare', 'How are the homes people live in today different from the homes of the past?', '요즘 사람들이 사는 집은 예전 집과 어떻게 다른가요?', 'Well, homes have changed a lot. When I was a child, we lived in a small house with a yard, and my grandmother used to grow vegetables there. Back then, neighbors knew each other well. These days, however, most of my friends live in tall apartment buildings. They are warmer and safer, but people hardly talk in the elevator. I think it is mainly because everyone is so busy. Personally, I like living in an apartment. Still, I sometimes miss that little yard.'],
  ['compare', 'Compare the way you listened to music as a child with the way you listen to it now.', '어렸을 때 음악을 듣던 방식과 지금 방식을 비교해 주세요.', 'The biggest difference is how easy it is now. In the past, I had to save money to buy one album, and I listened to it until I knew every word. These days, on the other hand, I just open an app and pick from millions of songs. As a result, I discover new singers almost every week. Having said that, I do not remember songs as well as I used to. In the future, I will probably go back to buying a few albums again.'],
  ['compare', 'How has the way people travel changed over the years?', '사람들이 여행하는 방식은 어떻게 바뀌었나요?', 'Compared to the past, traveling is much simpler. When my parents were young, they had to visit an agency and carry a paper map. Actually, my father once got lost for three hours because he was holding the map upside down. Now, we book everything on our phones, and we can see a street before we get there. Thanks to that, more people travel alone. Personally, I prefer it this way, although getting lost made better stories.'],
  ['opinion', 'What are people in your country worried about when it comes to health?', '당신 나라 사람들은 건강과 관련해 무엇을 걱정하나요?', 'That is a tough question, but I would say stress is the main issue. A lot of people work late and sleep only five or six hours. For example, last year, one of my friends worked every weekend until he got really sick, and he had to stay in the hospital for a week. Since then, he has been much more careful. On the other hand, more people are exercising before work, which is good. So, I believe companies should help their workers rest. At the end of the day, nothing matters more than health.'],
  ['opinion', 'Some people say online shopping hurts small stores. What do you think?', '온라인 쇼핑이 작은 가게에 피해를 준다고 말하는 사람들이 있습니다. 어떻게 생각하나요?', 'Honestly, I think that is partly true. In my neighborhood, there was a small bookstore that I loved. Unfortunately, it closed two years ago because most customers started buying books online. Having said that, online shopping can also help small stores. For instance, my aunt sells handmade bags, and she gets orders from other cities through her Web site. So, in my opinion, small stores need to do something that big Web sites cannot do. Hopefully, people will keep visiting them, too.'],
  ['opinion', 'What environmental problem do people in your area talk about the most?', '당신이 사는 지역 사람들은 어떤 환경 문제를 가장 많이 이야기하나요?', 'From what I have seen, people talk about plastic waste the most. The main issue is that we order so much food at home. In fact, I once counted the plastic boxes from a single week, and there were more than twenty. I was shocked. After that, I started bringing my own container to the restaurant downstairs. Of course, some people think one person cannot change anything. However, if everyone did a little, it would make a big difference. So, I believe stores should give a discount to people who bring their own cups.'],
  ['ask', 'I will give you a situation. You want to rent a car for a weekend trip. Call the rental company and ask three or four questions.', '주말 여행을 위해 차를 빌리려고 합니다. 렌터카 회사에 전화해 서너 가지를 물어보세요.', 'Hi, I am calling about renting a car this weekend. First of all, could you tell me what kinds of cars are available? There will be four of us, and we have a lot of bags. Oh, that sounds great. Also, how much would it cost for two days, including insurance? I see. One last thing. What if we come back a little late on Sunday night? Is there an extra charge? Perfect. Then I will talk to my friends and call you back this afternoon. Thank you so much for your help.'],
  ['ask', 'I will give you a situation. Your friend invited you to a party. Call your friend and ask three or four questions about it.', '친구가 파티에 초대했습니다. 친구에게 전화해 파티에 대해 서너 가지를 물어보세요.', 'Hi, it is me. Thank you so much for inviting me on Saturday! I have a few questions, though. First of all, what time should I get there? I finish work at six, so I might be a little late. Oh, good. Also, is there anything I can bring? I was thinking of a cake or some drinks. By the way, do you mind if my sister comes along? She is visiting me that weekend. Great, she will be so happy. I will see you on Saturday, then!'],
  ['solve', 'There is a problem. You bought a jacket online, but the wrong size arrived. Call the store, explain the problem, and suggest two or three solutions.', '온라인으로 재킷을 샀는데 다른 사이즈가 왔습니다. 가게에 전화해 문제를 설명하고 해결책을 두세 가지 제안하세요.', 'Hello, I am afraid there is a problem with my order. What happened was that I ordered a medium jacket last week, but when I opened the box this morning, it was an extra large. I checked my order again, and it clearly said medium. Would it be possible to send me the right one before Friday? I need it for a trip. If that does not work, I could pick one up at your store downtown. Otherwise, I would like to get a refund. Please let me know which is easiest for you. Thank you.'],
  ['solve', 'There is a problem. You promised to help your friend move tomorrow, but you cannot go. Leave a message, explain, and suggest two alternatives.', '내일 친구 이사를 돕기로 했는데 갈 수 없게 됐습니다. 메시지를 남겨 설명하고 대안을 두 가지 제안하세요.', 'Hi, it is me. I am so sorry, but I cannot help you move tomorrow. What happened was that I hurt my back at the gym last night, and the doctor told me not to lift anything for a week. I feel terrible about it. How about asking my brother? He is free tomorrow, and he has a big car. Alternatively, if you can wait until next Saturday, I will be fine by then. Either way, let me buy you dinner. Again, I am really sorry. Call me back when you get this.'],
];

/** 연결어와 부사 고르기. [쓰임, 문장, [정답, 오답 3개], 해설] */
const LINKERS = [
  ['반전', 'I was looking forward to the trip. -------, it rained the whole time.', ['Unfortunately', 'Fortunately', 'For example', 'As a result'], '기대와 반대로 나쁜 일이 생겼으므로 Unfortunately가 맞다.'],
  ['반전', 'My old phone was slow. -------, I miss it sometimes.', ['Still', 'So', 'First of all', 'For instance'], '느렸는데도 그립다는 뜻이므로 "그래도"인 Still이 맞다.'],
  ['반전', 'Living alone is great. -------, it can get a little lonely.', ['Having said that', 'As a result', 'In the end', 'That way'], '앞의 말을 인정하면서 다른 면을 덧붙일 때 Having said that을 쓴다.'],
  ['반전', 'I usually cook at home. On weekends, -------, I like to eat out.', ['though', 'because', 'so', 'then'], 'though는 문장 중간이나 끝에서 "그런데, 하지만"이라는 뜻으로 가볍게 쓴다.'],
  ['반전', 'My brother loves crowded places. I, -------, prefer quiet cafés.', ['on the other hand', 'on top of that', 'as a result', 'for example'], '두 사람의 취향을 대조하므로 on the other hand가 맞다.'],
  ['이유와 결과', 'I missed the last bus. -------, I had to walk home.', ['As a result', 'However', 'For example', 'On the other hand'], '버스를 놓친 결과가 이어지므로 As a result가 맞다.'],
  ['이유와 결과', 'I started packing the night before. -------, I could sleep a little longer.', ['That way', 'Even so', 'By the way', 'In fact'], '미리 한 덕분에 얻는 좋은 점을 말할 때 That way를 쓴다.'],
  ['이유와 결과', 'I like that park ------- it is quiet even on weekends.', ['because', 'so', 'although', 'until'], '좋아하는 이유가 뒤에 온다.'],
  ['이유와 결과', 'I could not find my wallet, ------- I called the restaurant.', ['so', 'because', 'though', 'unless'], '지갑을 못 찾아서 전화했다는 결과이므로 so가 맞다.'],
  ['이유와 결과', '------- my sister\'s advice, I finally chose a good laptop.', ['Thanks to', 'In spite of', 'Instead of', 'Except for'], '좋은 결과의 이유를 말할 때 Thanks to를 쓴다.'],
  ['덧붙이기', 'The café has great coffee. -------, the owner always remembers my name.', ['On top of that', 'However', 'Otherwise', 'In the end'], '좋은 점을 하나 더 보태므로 On top of that이 맞다.'],
  ['덧붙이기', 'I do not have a car. -------, I do not even have a driver\'s license.', ['In fact', 'Luckily', 'After that', 'Instead'], '앞의 말보다 더 센 사실을 덧붙일 때 In fact를 쓴다.'],
  ['덧붙이기', 'The hotel was dirty. -------, there was no hot water.', ['To make matters worse', 'Luckily', 'That way', 'For example'], '나쁜 일에 더 나쁜 일이 겹쳤을 때 쓰는 말이다.'],
  ['덧붙이기', 'I love all kinds of music, ------- jazz.', ['especially', 'actually', 'suddenly', 'finally'], '여러 가지 가운데 하나를 콕 집을 때 especially를 쓴다.'],
  ['예 들기', 'I try to live a healthy life. -------, I walk to work every day.', ['For instance', 'However', 'All of a sudden', 'Otherwise'], '건강하게 사는 예가 이어지므로 For instance가 맞다.'],
  ['예 들기', 'We did a lot together, ------- hiking, cooking, and watching movies.', ['such as', 'so that', 'even if', 'as if'], '명사를 늘어놓아 예를 들 때 such as를 쓴다.'],
  ['순서', '-------, I check the weather. Then I decide what to wear.', ['First of all', 'In the end', 'Since then', 'All of a sudden'], '뒤에 Then이 이어지므로 첫 순서를 여는 말이 맞다.'],
  ['순서', 'We were eating lunch when, -------, the lights went out.', ['all of a sudden', 'every now and then', 'first of all', 'most of the time'], '예상 밖의 일이 갑자기 벌어질 때 쓴다.'],
  ['순서', 'We waited for three hours. -------, we gave up and went home.', ['In the end', 'At first', 'For example', 'Especially'], '긴 과정의 마지막 결과를 말하므로 In the end가 맞다.'],
  ['순서', '-------, I hated my piano lessons, but I grew to love them.', ['At first', 'At last', 'After all', 'In short'], '나중에 바뀐 것과 대조되는 처음의 상태를 말한다.'],
  ['순서', 'I burned my hand on the stove last year. -------, I have been very careful.', ['Since then', 'Until then', 'Back then', 'By then'], '그때부터 지금까지 이어지므로 현재완료와 함께 Since then을 쓴다.'],
  ['순서', '-------, there were no smartphones, so we used paper maps.', ['Back then', 'These days', 'Since then', 'From now on'], '예전의 상황을 말하므로 Back then이 맞다.'],
  ['태도 부사', '-------, I am not a big fan of shopping.', ['Honestly', 'Quickly', 'Carefully', 'Recently'], '속마음을 꺼낼 때 문장 앞에 Honestly를 붙인다.'],
  ['태도 부사', 'People think I am from Seoul, but -------, I grew up on an island.', ['actually', 'mostly', 'finally', 'exactly'], '상대가 잘못 알고 있는 것을 바로잡을 때 actually를 쓴다.'],
  ['태도 부사', 'I left my bag on the train. -------, someone had handed it in at the office.', ['Luckily', 'Sadly', 'Usually', 'Basically'], '다행스러운 결과이므로 Luckily가 맞다.'],
  ['태도 부사', '-------, it is a small room with a big window.', ['Basically', 'Suddenly', 'Eventually', 'Unfortunately'], '자세히 말하기 전에 한마디로 요약할 때 Basically를 쓴다.'],
  ['태도 부사', 'It was a small gift, but it was ------- the best one I got.', ['definitely', 'hardly', 'rarely', 'barely'], '확신을 더할 때 definitely를 쓴다. 나머지는 "거의 ~않다"는 뜻이다.'],
  ['대안', 'We could meet at seven. -------, how about lunch tomorrow?', ['Otherwise', 'Because', 'Especially', 'Since then'], '첫 제안이 안 될 때 다른 방법을 내므로 Otherwise가 맞다.'],
  ['대안', '------- it is not too late, could I change my order?', ['If', 'Unless', 'Although', 'Until'], '"너무 늦지 않았다면"이라는 조건이므로 If가 맞다.'],
  ['대안', 'The red one was sold out, so I bought the blue one -------.', ['instead', 'otherwise', 'however', 'although'], '대신 산 것이므로 문장 끝에 instead를 붙인다.'],
];


module.exports = { FRAMES, EXTRA, LINKERS };
