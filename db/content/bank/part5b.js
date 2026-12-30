/** Part 5 추가 문제 두 번째 묶음. 직접 만든 문장이다. */
const toRows = require('./rows5');

module.exports = toRows(`
word|The spokesperson declined to comment on the ------- merger.|proposed|proposal|proposing|proposes|관사와 명사 사이에서 "제안된" 합병이라는 뜻의 형용사 역할이다.
word|Ms. Vance is widely regarded as a ------- negotiator.|skillful|skill|skillfully|skills|a와 negotiator 사이의 형용사다.
word|The results of the audit were ------- positive.|overwhelmingly|overwhelming|overwhelm|overwhelmed|형용사 positive를 꾸미는 부사다.
word|The city's economy depends heavily on -------.|tourism|tour|touristic|toured|전치사 on 뒤의 명사이며 "관광업"이다.
word|We appreciate your ------- while we upgrade our system.|patience|patient|patiently|patients|your 뒤의 명사 "인내"다. patients는 환자들이다.
word|The new intern is eager and very -------.|dependable|depend|dependably|dependence|very의 꾸밈을 받는 형용사다.
word|Fuel prices have remained ------- stable this year.|relatively|relative|relation|relate|stable을 꾸미는 부사다.
word|The inspector found no ------- of any safety rules.|violations|violate|violated|violating|no와 of 사이의 명사다.
word|All equipment must be handled with -------.|care|careful|carefully|cared|전치사 with 뒤의 명사다.
word|The lecture was ------- designed for beginners.|specifically|specific|specify|specification|designed를 꾸미는 부사다.
word|The company offers a ------- salary and excellent benefits.|competitive|compete|competition|competitively|a와 salary 사이의 형용사다.
word|Mr. Baird's ------- to detail impressed his supervisor.|attention|attentive|attend|attentively|소유격 뒤의 명사. attention to detail 꼼꼼함.
word|The bridge will be closed ------- for repairs.|temporarily|temporary|tempo|temporaries|closed를 꾸미는 부사다.
word|Our goal is to provide ------- and affordable housing.|safe|safety|safely|save|and로 affordable과 같은 형용사가 온다.
word|The publisher made several ------- to the manuscript.|revisions|revise|revised|revising|several 뒤의 복수명사다.
word|Please store the chemicals -------.|securely|secure|security|securing|동사 store를 꾸미는 부사다.
word|The merger will create many ------- opportunities.|exciting|excite|excitedly|excitement|opportunities를 꾸미는 형용사이며 감정을 주는 -ing다.
word|The director expressed her ------- for the team's effort.|gratitude|grateful|gratefully|gratify|소유격 뒤의 명사다.
word|The report is ------- based on last year's data.|primarily|primary|prime|primacy|based를 꾸미는 부사다.
word|Visitors must obtain ------- before entering the archive.|permission|permit to|permissive|permitted|obtain의 목적어 명사다.
tense|The workshop ------- at ten o'clock tomorrow.|begins|began|has begun|had begun|정해진 일정은 현재형으로 미래를 말할 수 있다.
tense|Ms. Reyes ------- on the report when her computer crashed.|was working|works|has worked|will work|고장 난 과거 순간에 진행 중이던 일이다.
tense|The firm ------- its headquarters to Incheon two years ago.|moved|has moved|moves|will move|ago는 과거 시제다.
tense|So far this month, we ------- forty new clients.|have signed|sign|will sign|had signed|so far는 현재완료의 신호다.
tense|Next week, Mr. Gupta ------- in Berlin for the trade fair.|will be|was|has been|had been|next week는 미래다.
tense|Before joining us, she ------- for a bank for ten years.|had worked|works|has worked|will work|입사 전의 일이라 과거완료다.
tense|Please wait here until your name -------.|is called|will be called|has been calling|calls|until절에서는 현재형이 미래를 대신한다.
tense|The number of visitors ------- every year since 2019.|has increased|increases|increased by|will increase|since + 과거는 현재완료다.
voice|The minutes of the meeting ------- to all members yesterday.|were sent|sent|have sent|were sending|회의록은 보내지는 것이고 yesterday는 과거다.
voice|New employees ------- an ID card on their first day.|are given|give|are giving|have given|직원은 카드를 받는 쪽이다.
voice|The museum ------- by a private foundation.|is funded|funds|is funding|has funded|by가 있고 박물관은 후원을 받는다.
voice|A new chief financial officer ------- next month.|will be named|will name|names|is naming|책임자는 임명되는 대상이다.
voice|The road ------- since early this morning.|has been closed|has closed by|is closing|closes|도로는 폐쇄된 상태가 이어지고 있다.
voice|Our technicians ------- the servers every weekend.|check|are checked|is checking|be checked|목적어 the servers가 있어 능동태다.
voice|The winner will ------- at the end of the ceremony.|be announced|announce|announcing|have announcing|우승자는 발표되는 대상이다.
voice|Mr. Ono was very ------- by the news.|surprised|surprising|surprise|surprises|사람이 놀란 것이라 p.p.다.
agree|The quality of our products ------- improved greatly.|has|have|are|were|주어는 The quality로 단수다.
agree|All of the furniture ------- been delivered.|has|have|are|were|furniture는 셀 수 없어 단수다.
agree|The new guidelines for hiring ------- into effect today.|go|goes|is going|has gone|주어는 guidelines로 복수다.
agree|Not only the staff but also the manager ------- invited.|was|were|have been|are|not only A but also B는 B에 맞춘다.
agree|Each year, the company ------- a scholarship to a local student.|awards|award|are awarding|have awarded|주어가 단수 the company다.
agree|What the clients want ------- faster delivery.|is|are|were being|have|명사절 주어는 단수 취급한다.
verbal|The manager asked us ------- the meeting on time.|to start|starting|start|started|ask + 목적어 + to부정사다.
verbal|Ms. Ahn enjoys ------- with international clients.|working|to work|work|worked|enjoy는 동명사를 쓴다.
verbal|The goal is too ambitious ------- in one year.|to achieve|achieving|achieve|achieved|too ~ to 구문이다.
verbal|We regret ------- you that the position has been filled.|to inform|informing of|inform|informed|regret to inform은 유감스러운 소식을 알릴 때 쓴다.
verbal|The firm is considering ------- a branch in Vietnam.|opening|to open|open|opened|consider는 동명사다.
verbal|Customers can save money by ------- online.|ordering|order|to order|ordered|전치사 by 뒤에는 동명사다.
verbal|The city plans to widen the road ------- traffic.|to ease|easing to|eased|eases|목적을 나타내는 to부정사다.
verbal|Mr. Lin offered ------- the guests to the station.|to drive|driving|drive|driven|offer는 to부정사를 쓴다.
verbal|The new policy makes it easier ------- leave.|to request|request|requested|requests|가목적어 it의 진짜 목적어는 to부정사다.
verbal|He is used to ------- under pressure.|working|work|worked|works|be used to -ing는 "~에 익숙하다"다.
participle|The ------- employees gathered in the lobby.|remaining|remained|remain|remains|남아 있는 직원은 능동의 -ing다.
participle|Please find the ------- copy of our agreement.|enclosed|enclosing|enclose|enclosure of|동봉된 사본이라 p.p.다.
participle|The speaker gave an ------- talk on market trends.|interesting|interested|interest|interests|강연이 흥미를 주므로 -ing다.
participle|Anyone ------- to park here needs a permit.|wishing|wished|wishes|wish|사람이 원하는 것이라 능동의 -ing다.
participle|The products ------- in this factory are exported worldwide.|manufactured|manufacturing|manufacture|are manufactured|제품은 만들어지는 대상이다.
participle|------- the deadline, the team decided to work overtime.|Facing|Faced by with|Face|Faces|팀이 마감을 마주한 것이라 현재분사 구문이다.
pronoun|The manager kept the best seat for -------.|herself|she|hers|her own of|주어 자신을 가리키는 재귀대명사다.
pronoun|Mr. Silva and ------- assistant will attend.|his|him|he|himself|명사 앞의 소유격이다.
pronoun|------- of the applicants meets all the requirements.|None|Nothing|No|Every|none of the 복수명사다.
pronoun|I have two laptops; one is new, and ------- is old.|the other|another|other|others|둘 중 나머지 하나는 the other다.
pronoun|The team members introduced ------- to the client.|themselves|them|their|they|주어와 목적어가 같으면 재귀대명사다.
pronoun|The hotel's rates are higher than ------- of its competitors.|those|that|them|ones|복수명사 rates를 대신하는 those of다.
relative|The engineer ------- designed the system will explain it.|who|whom|which|whose|사람 선행사의 주격이다.
relative|We need a venue ------- can hold 300 people.|that|where|who|what|뒤에 주어가 없으므로 주격 관계대명사다.
relative|The staff, many of ------- are new, need more training.|whom|them|who|which|전치사 of 뒤 사람은 whom이다.
relative|This is exactly ------- the client requested.|what|that which of|which|whose|선행사가 없으므로 what이다.
relative|The café ------- we often meet will close soon.|where|which|that|what|뒤가 완전한 문장이라 관계부사다.
relative|Students ------- grades are high may apply.|whose|who|which|whom|grades의 소유 관계다.
prep|The office is closed ------- national holidays.|on|in|at|to|특정한 날에는 on이다.
prep|The seminar starts ------- noon.|at|on|in|by of|정확한 시각에는 at이다.
prep|Sales have grown ------- 20 percent this year.|by|in|at|for|증가의 폭은 by다.
prep|The manager is away ------- business.|on|in|at|for|on business 출장 중.
prep|------- addition to salary, we offer bonuses.|In|On|At|By|in addition to ~에 더하여.
prep|The package was delivered ------- the wrong address.|to|at of|for|from|배달 도착지는 to다.
prep|Please submit your form ------- later than Friday.|no|not|none|never|no later than ~까지.
prep|The decision was made ------- consulting the staff.|without|unless|despite of|except for of|"상의 없이"라는 뜻의 without -ing다.
prep|------- the circumstances, we had to cancel.|Under|Below|Beneath|Down|under the circumstances 그런 상황에서.
prep|We are open daily ------- the exception of Monday.|with|by|for|in|with the exception of ~을 제외하고.
connect|------- the rent is high, the location is excellent.|Even though|In spite of|Because of|Regardless|절을 이끄는 양보 접속사다.
connect|The shop will stay open ------- the last customer leaves.|until|by|during|unless of|"떠날 때까지"의 접속사 until이다.
connect|------- you register early, you will receive a discount.|If|Unless|Although|Whereas|조건절이다.
connect|We chose this vendor ------- its prices are reasonable.|since|due to|despite|so that of|절 앞의 이유 접속사 since다.
connect|The data was lost; -------, we had a backup.|fortunately|because|although|unless|마침표 역할 뒤의 접속부사 자리다.
connect|------- the weather improves, the event will be held indoors.|Unless|If not only|Despite|Or else|"좋아지지 않으면"은 Unless다.
connect|Please arrive early ------- you can get a good seat.|so that|because of|in order|such that of|목적을 나타내는 so that 절이다.
pair|The package includes ------- flights and hotel rooms.|both|either|neither|nor|and와 짝을 이룬다.
pair|We cannot decide ------- to renovate or to relocate.|whether|either|both|neither|whether to A or to B다.
pair|The task was ------- complex that we hired an expert.|so|such|very|too|so ~ that 구문이다.
compare|Our new branch is the ------- of all our stores.|largest|larger|large|largely|of all이 있어 최상급이다.
compare|The second draft was ------- better than the first.|far|very|more|so much of|비교급 강조는 far다.
compare|He works more ------- than anyone else.|efficiently|efficient|efficiency|most efficient|works를 꾸미는 부사의 비교급이다.
compare|This is one of the most popular ------- in the region.|restaurants|restaurant|restaurateur of|dining|one of the 최상급 + 복수명사다.
condition|If the client had agreed, we ------- the contract last week.|would have signed|will sign|sign|had sign|과거 사실의 반대는 would have p.p.다.
condition|If we hired more staff, we ------- orders faster.|could process|can processed|will have processed|processed|가정법 과거의 주절이다.
condition|We recommend that he ------- a doctor.|see|sees|saw|seeing|recommend that 뒤는 동사원형이다.
condition|------- it not for your help, we would fail.|Were|Was|Had|Should|Were it not for ~이 없다면.
vocab|Please ------- your password every three months.|update|upgrade of|uphold|upset|비밀번호를 갱신하다는 update다.
vocab|The committee will ------- a new chairperson next week.|elect|erect|select of|eject|의장을 선출하다는 elect다.
vocab|We offer a wide ------- of office products.|range|rank|row|rate|a wide range of 다양한.
vocab|The new law will ------- small businesses.|benefit|profit of|gain to|interest in|benefit + 목적어 "이익을 주다"다.
vocab|Your feedback will help us ------- our services.|improve|approve|prove|remove|서비스를 개선하다다.
vocab|The deadline cannot be extended under any -------.|circumstances|situations of|conditionals|environments|under any circumstances 어떤 경우에도.
vocab|The manager asked for a ------- explanation.|detailed|detached|delayed|devoted|자세한 설명은 detailed다.
vocab|The factory will ------- operations on Monday.|resume|resign|reserve|resolve|가동을 재개하다는 resume다.
vocab|Please fill out the form in its -------.|entirety|entire|total of|wholeness to|in its entirety 빠짐없이 전부.
vocab|The company has a strong ------- for reliability.|reputation|repetition|representation|replacement|평판은 reputation이다.
vocab|Members receive ------- access to new products.|exclusive|excessive|exclusion|expensive of|회원만의 접근권은 exclusive access다.
vocab|The presentation was brief but -------.|informative|inactive|infinite|informal to|짧지만 유익했다는 뜻이다.
vocab|We will ------- you as soon as the item is in stock.|notify|announce to|mention|declare|notify + 사람 "알리다"다.
vocab|The two sides could not reach a -------.|compromise|complement|compliment|compartment|타협은 compromise다.
`);
