/** Part 5 추가 문제 7. 직접 만든 문장이다. 한 줄: 유형|문장|정답|오답|오답|오답|해설 */
const toRows = require('./rows5');

module.exports = toRows(`
word|The receptionist greeted each guest -------.|warmly|warm|warmth|warmer|greeted를 꾸미는 부사다.
word|A ------- copy of the form is available at the desk.|blank|blankly|blankness|blanks|copy를 꾸미는 형용사다.
word|The council welcomed the ------- of a new library.|construction|construct|constructive|constructed|관사와 of 사이의 명사다.
word|The new assistant is ------- and well organized.|reliable|reliably|rely on|reliance|well organized와 병렬인 형용사다.
word|The firm was ------- affected by the strike.|seriously|serious|seriousness|more serious|affected를 꾸미는 부사다.
word|Please give your ------- to the speaker.|attention|attend|attentive|attentively|소유격 뒤의 명사다.
word|The device is small but surprisingly -------.|powerful|powerfully|power|empower|부사 surprisingly의 꾸밈을 받는 형용사다.
word|The two sides negotiated for hours before reaching an -------.|agreement|agree|agreeable|agreeably|부정관사 뒤의 명사다.
word|The workshop was ------- designed for beginners.|specifically|specific|specify|specification|designed를 꾸미는 부사다.
word|Customer ------- has risen since the renovation.|satisfaction|satisfy|satisfied|satisfactory|Customer와 복합명사를 이루는 명사다.
word|The staff are ------- trained every six months.|regularly|regular|regularity|regulate|trained를 꾸미는 부사다.
word|The museum offers ------- tours in three languages.|informative|inform|informatively|information of|tours를 꾸미는 형용사다.
word|The ------- of the two proposals took all morning.|comparison|compare|comparable|comparatively|관사와 of 사이의 명사다.
word|Ms. Yim was chosen for her ------- in negotiation.|expertise|expert|expertly|expertness of|소유격 뒤에서 전문 지식을 뜻하는 명사다.
vocab|The supplier promised to ------- the missing items.|send|post up|drive|move off|물품을 보내다는 send다.
vocab|The manager asked us to keep the cost ------- control.|under|below to|down|beneath|keep under control 표현이다.
vocab|The new office is ------- located for commuters.|ideally|ideal|idea|idealize|located를 꾸며 위치가 이상적이라는 뜻이다.
vocab|The festival will take ------- in the city park.|place|part to|position|spot|take place는 열리다라는 뜻이다.
vocab|Please take ------- of the free training.|advantage|benefit up|profit|gain|take advantage of는 활용하다라는 뜻이다.
vocab|The app keeps ------- of your daily expenses.|track|trace up|road|trail to|keep track of는 기록하며 파악하다라는 뜻이다.
vocab|The firm has made great ------- in reducing waste.|progress|process|proceed|procedure|make progress는 진전을 이루다라는 뜻이다.
vocab|We are in ------- of two more technicians.|need|want to|require|demanding|in need of는 ~이 필요한이라는 뜻이다.
vocab|The updated rules will come into ------- next year.|force|power up|strength|might|come into force는 발효되다라는 뜻이다.
vocab|The staff are on ------- twenty-four hours a day.|call|phone|ring|voice|on call은 대기 중이라는 뜻이다.
tense|The store ------- open late every night this week.|is staying|stayed|has stayed to|stay been|this week의 일시적인 일은 현재진행이다.
tense|The board ------- the plan before the news came out.|had approved|approves|has approved|will approve|소식보다 앞선 과거완료다.
tense|The prices ------- since the start of the year.|have not changed|do not change to|did not changed|will not change|since the start는 현재완료다.
tense|The crew ------- the roof when it started to snow.|was fixing|fixes|has fixed|will fix|눈이 시작될 때 진행 중이던 일이다.
voice|The tickets ------- online from next week.|can be purchased|can purchase|can purchasing|can have purchase|표는 구매되는 대상이다.
voice|The path ------- with fallen leaves.|is covered|covers|is covering|has covering|be covered with 표현이다.
voice|The staff ------- about the changes last week.|were told|told|have told|were telling|전달받는 쪽이므로 수동태다.
voice|A new manager ------- for the Daejeon branch.|is being sought|is seeking|seeks|has sought|관리자는 구해지는 대상이다.
agree|The pair of scissors on the desk ------- broken.|is|are|were being|have been|The pair of는 단수다.
agree|Several items on the list ------- out of stock.|are|is|was being|has been|Several items는 복수다.
agree|Nobody in the two departments ------- the answer.|knows|know|are knowing|have known|Nobody는 단수다.
verbal|The company is looking into ------- solar panels.|installing|install|to install|installed|전치사 into 뒤의 동명사다.
verbal|She declined ------- on the rumor.|to comment|commenting|comment|commented|decline은 to부정사를 쓴다.
verbal|The hotel arranged for a taxi ------- us up.|to pick|picking|pick|picked|arrange for A to B 형태다.
verbal|The new rule is difficult ------- .|to follow|following|follow|followed|형용사 뒤의 to부정사다.
participle|The ------- reaction surprised the organizers.|public's enthusiastic|public enthusiasm|enthusiastically public|publicly enthusiasm|reaction 앞에는 소유격과 형용사가 온다.
participle|The files ------- in this cabinet are confidential.|kept|keeping|keeps|keep|보관되는 파일이다.
participle|The bus ------- to the airport leaves hourly.|going|gone|goes|go|공항으로 가는 버스다.
pronoun|The staff can reserve the room for ------- own use.|their|them|theirs|themselves|own 앞의 소유격이다.
pronoun|The company's sales exceed ------- of last year.|those|that|them|ones|복수 sales를 대신한다.
relative|The day ------- we opened was rainy.|when|which|what|who|때를 나타내는 관계부사다.
relative|The artist ------- work is on display lives nearby.|whose|who|whom|which|work의 소유를 나타낸다.
noun|The museum has a large ------- of old maps.|collection|collect|collective|collector|관사와 형용사 뒤의 명사다.
noun|The job ------- are listed on our website.|openings|opening to|open|opens|job openings는 채용 공석이다.
prep|The meeting was put off ------- next Monday.|until|by|at|since|미루는 시점은 until이다.
prep|The building is ------- walking distance of the subway.|within|among|between|during|within walking distance 표현이다.
prep|The award is given ------- recognition of long service.|in|on|at|by|in recognition of 표현이다.
connect|------- the elevator is broken, please use the stairs.|As|Despite|Because of|Due to|뒤에 절이 오는 이유 접속사다.
connect|The show will go on ------- it rains.|even if|despite|in spite of|due to|비가 오더라도라는 뜻이다.
connect|------- receiving your order, we will begin production.|Upon|While it|Although|Unless|Upon -ing는 ~하자마자라는 뜻이다.
compare|The new warehouse is three times as ------- as the old one.|large|larger|largest|largely|as ~ as 사이에는 원급이다.
condition|If I had a spare ticket, I ------- it to you.|would give|will give|gave|have given|가정법 과거다.
condition|The manager insisted that every member ------- on time.|arrive|arrives|arrived|will arrive|insist that절은 원형이다.
`);
