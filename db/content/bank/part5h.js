/** Part 5 추가 문제 8. 직접 만든 문장이다. 한 줄: 유형|문장|정답|오답|오답|오답|해설 */
const toRows = require('./rows5');

module.exports = toRows(`
word|The airline has introduced a more ------- boarding process.|efficient|efficiently|efficiency|effect|more 뒤에서 명사를 꾸미는 형용사다.
word|Ms. Peralta will be ------- in charge of the Seoul office.|temporarily|temporary|temporal|tempo|in charge를 꾸미는 부사다.
word|The ------- of the old factory will begin next month.|demolition|demolish|demolished|demolishes|관사와 of 사이의 명사다.
word|The survey was conducted to measure employee -------.|morale|moral|morally|moralize|직원의 사기는 morale이다.
word|The new policy has been ------- received by the staff.|positively|positive|positivity|positiveness|received를 꾸미는 부사다.
word|Mr. Sato's ------- to the company was recognized.|contribution|contribute|contributing|contributory|소유격 뒤의 명사다.
word|The hotel offers ------- access to the business center.|unlimited|unlimitedly|limit|limitation|access를 꾸미는 형용사다.
word|Please handle all inquiries in a ------- manner.|courteous|courteously|courtesy|courteousness|in a ~ manner에는 형용사가 온다.
word|The firm is ------- seeking experienced welders.|actively|active|activity|activate|is seeking 사이의 부사다.
word|The ------- of the software caused some confusion.|complexity|complex|complexly|complexed|관사와 of 사이의 명사다.
word|Our prices remain ------- despite rising costs.|stable|stably|stability|stabilize|remain의 보어다.
word|The team reached its sales target ------- ahead of schedule.|well|good|better of|goodness|ahead of를 강조하는 부사 well이다.
word|The chairperson spoke with great -------.|enthusiasm|enthusiastic|enthusiastically|enthuse|with great 뒤의 명사다.
word|The equipment must be ------- inspected once a year.|thoroughly|thorough|thoroughness|through|inspected를 꾸미는 부사다.
word|The board is ------- of the director's proposal.|supportive|support|supporting to|supportively|be supportive of 형태다.
word|The ------- for submitting reports has changed.|procedure|proceed|procedural|procedurally|관사 뒤의 명사다.
word|The new intern proved to be very -------.|capable|capably|capability|capacity of|to be의 보어인 형용사다.
word|Customers can ------- compare prices online.|easily|easy|ease|easier of|compare를 꾸미는 부사다.
word|The museum's ------- hours are posted on the door.|operating|operate|operates|operative to|operating hours는 운영 시간이다.
word|The merger is ------- to be completed by June.|expected|expecting|expectation|expectant|be expected to 형태다.
word|She gave a ------- account of the incident.|factual|factually|fact|factor|account를 꾸미는 형용사다.
word|The repairs cost ------- less than we feared.|considerably|considerable|considerate|consider|less를 강조하는 부사다.
word|The ------- of the new branch created thirty jobs.|establishment|establish|established|establishing|관사와 of 사이의 명사다.
word|All entries will be judged -------.|impartially|impartial|impartiality|partiality|judged를 꾸미는 부사다.
word|The job is ideal for people who are highly -------.|organized|organize|organization|organizing|highly의 꾸밈을 받는 형용사다.
word|We were ------- surprised by the number of visitors.|pleasantly|pleasant|pleasure|pleasing|surprised를 꾸미는 부사다.
vocab|The clinic will ------- patients of any delays.|inform|explain|say|mention|inform A of B 형태다.
vocab|Ms. Duval was asked to ------- the committee.|head|front|top to|lead up to|위원회를 이끌다는 head다.
vocab|Please ------- your questions until the end of the talk.|hold|stop|wait|catch|질문을 미루다는 hold다.
vocab|The store ------- a wide variety of imported goods.|carries|brings up|holds out|takes on|상점이 상품을 취급하다는 carry다.
vocab|The company will ------- its 50th anniversary in May.|mark|sign|point|note down|기념일을 맞다는 mark다.
vocab|The manager will ------- duties to each team member.|assign|sign|resign|design|업무를 배정하다는 assign이다.
vocab|We must ------- costs without reducing quality.|lower|decline|fall|drop off to|타동사 낮추다는 lower다.
vocab|The bank ------- a small fee for transfers.|charges|costs|spends|pays up|요금을 부과하다는 charge다.
vocab|The workshop will ------- participants with basic coding.|acquaint|accustom to|know|learn|acquaint A with B는 익숙하게 하다라는 뜻이다.
vocab|The new system will ------- the need for paper forms.|eliminate|eliminate from|escape|exclude out|필요를 없애다는 eliminate다.
vocab|Guests are ------- to park in the rear lot.|permitted|permissive|permitting|admitted|be permitted to 형태다.
vocab|The firm ------- its success to loyal customers.|attributes|contributes|distributes|tributes|attribute A to B는 A를 B 덕분으로 돌리다라는 뜻이다.
vocab|Ms. Choi ------- for the position of branch manager.|applied|appealed|appointed|approached|apply for는 지원하다라는 뜻이다.
vocab|The delivery was ------- due to heavy snow.|delayed|lately|slowed of|latened|배송 지연은 delay다.
vocab|The company ------- employees to take regular breaks.|encourages|suggests|recommends to|hopes|encourage 목적어 to부정사다.
vocab|The architect will ------- the plans to the client.|present|represent|presence|preside|계획을 발표하다는 present다.
vocab|A valid ticket is required to ------- the exhibit.|enter|enter into|arrive|go in to|타동사 enter다.
vocab|The warranty will ------- at the end of the year.|expire|retire|perish|terminate from|만료되다는 expire다.
vocab|The committee has yet to ------- a date.|set|sit|seat|settle on to|날짜를 정하다는 set a date다.
vocab|The staff were ------- for their hard work.|commended|commanded|commented|commenced|칭찬하다는 commend다.
vocab|The meeting will ------- promptly at nine.|commence|commend|commute|comment|시작하다는 commence다.
vocab|The report ------- several areas for improvement.|identifies|identical|identity|idealizes|문제 영역을 짚다는 identify다.
vocab|The hotel can ------- groups of up to 200.|accommodate|accompany|accumulate|accomplish|수용하다는 accommodate다.
vocab|Please ------- the enclosed form at your convenience.|return|turn back|give up|send up to|양식을 돌려보내다는 return이다.
vocab|The director will ------- on the matter tomorrow.|comment|mention|refer|state|comment on 형태다.
tense|Mr. Aziz ------- the accounts when the power failed.|was updating|updates|has updated|will update|정전 때 진행 중이던 일이다.
tense|The factory ------- production at full capacity since May.|has maintained|maintains|maintained to|will maintain|since May는 현재완료다.
tense|We ------- your order as soon as the items are in stock.|will ship|shipped|have shipped|ship to|미래의 일이며 시간절은 현재다.
tense|The consultant ------- our office two weeks ago.|visited|has visited|visits|will visit|ago는 과거 시제다.
tense|By the time the guests arrive, we ------- the hall.|will have decorated|decorated|decorate|have decorated|by the time + 현재는 주절에 미래완료다.
tense|Each morning, the manager ------- the sales figures.|reviews|reviewed by|is reviewed|reviewing|Each morning은 반복되는 현재다.
tense|The team ------- on the design for months before it was approved.|had been working|works|has been working|will work|승인 전까지 계속된 과거완료진행이다.
tense|Look, the technician ------- the cables now.|is connecting|connects to|connected|has connect|now는 현재진행이다.
voice|The annual picnic ------- because of the storm.|was postponed|postponed|has postponing|was postponing|행사는 연기되는 대상이다.
voice|All staff ------- to the new safety rules.|are expected to adhere|expect adhering|are expecting adhere|expect to adhere to by|be expected to 수동태다.
voice|The winning design ------- on the company Web site.|will be posted|will post|posts|is posting|디자인은 게시되는 대상이다.
voice|The software ------- by thousands of firms.|is used|uses|is using|has using|사용되는 대상이다.
voice|The budget ------- by the director last week.|was approved|approved|has approved|was approving|by가 있는 수동태다.
voice|A significant increase in sales -------.|has been reported|has reported|reports|is reporting|증가는 보고되는 대상이다.
voice|The accident ------- while the crew was away.|happened|was happened|has been happened|is happening by|happen은 자동사다.
agree|The collection of paintings ------- worth millions.|is|are|were being|have been|주어는 단수 The collection이다.
agree|All of the equipment ------- been checked.|has|have|are|were|equipment는 셀 수 없다.
agree|Few of the applicants ------- the requirements.|meet|meets|is meeting|has met|Few of + 복수명사는 복수다.
agree|Every one of the tickets ------- sold.|has been|have been|are|were being|Every one은 단수다.
agree|The instructions for the device ------- unclear.|are|is|has been|was being|주어는 복수 instructions다.
agree|Either the clerk or the managers ------- responsible.|are|is|was being|has been|or 뒤의 managers에 일치한다.
verbal|The firm expects ------- the deal next week.|to finalize|finalizing|finalize|finalized|expect는 to부정사를 쓴다.
verbal|He recommended ------- the order early.|placing|to place|place|placed|recommend는 동명사를 쓴다.
verbal|The new hire is learning ------- the software.|to use|use|used|uses to|learn은 to부정사를 쓴다.
verbal|The manager insisted on ------- the figures again.|checking|to check|check|checked|insist on 뒤의 동명사다.
verbal|The city is planning ------- a new park.|to build|building of|build|built|plan to 형태다.
verbal|We apologize for ------- you waiting.|keeping|to keep|keep|kept|전치사 for 뒤의 동명사다.
verbal|The company failed ------- its targets.|to meet|meeting|meet|met|fail은 to부정사를 쓴다.
verbal|Staff are not allowed ------- food at their desks.|to eat|eating|eat|eaten|be allowed to 형태다.
participle|The ------- price includes tax and delivery.|quoted|quoting|quote|quotes|제시된 가격이다.
participle|The results of the test were -------.|disappointing|disappointed|disappoint|disappointment|결과가 실망을 주는 것이다.
participle|Employees ------- in the program receive a bonus.|enrolled|enrolling of|enroll|enrollment|enrolled in은 등록한이라는 뜻이다.
participle|The ------- demand has led to higher prices.|growing|grown up|grow|grows|증가하고 있는 수요다.
participle|------- by the board, the plan went into effect.|Approved|Approving|Approve|Approval|계획은 승인받은 것이다.
participle|The woman ------- the presentation is our CFO.|giving|given|gives|to giving|발표하는 사람이다.
pronoun|The staff organized the event -------.|themselves|they|their|theirs|강조의 재귀대명사다.
pronoun|Mr. Gupta left ------- umbrella in the lobby.|his|he|him|himself|명사 앞 소유격이다.
pronoun|Please let ------- know if you need help.|me|I|my|mine|let의 목적어다.
pronoun|The two companies compete with -------.|each other|themselves of|itself|one|서로 경쟁한다.
pronoun|Our fees are comparable to ------- of other firms.|those|that|them|it|복수 fees를 대신한다.
pronoun|------- interested in the job should apply online.|Anyone|Those|Whoever|They|뒤의 분사를 받는 단수 대명사다.
relative|The manager ------- department won the award spoke briefly.|whose|who|which|that|department의 소유를 나타낸다.
relative|The report ------- was due Monday is still missing.|that|what|who|whose|사물 주격 관계대명사다.
relative|This is the reason ------- we chose your firm.|why|which|who|what|reason 뒤의 관계부사다.
relative|The hall in ------- the event is held seats 500.|which|that|where|what|전치사 뒤의 which다.
relative|Employees ------- arrive early may leave early.|who|whom|whose|which|사람 주격 관계대명사다.
relative|Take ------- you need from the supply room.|whatever|whoever|however|whomever|무엇이든이라는 뜻이다.
noun|The ------- of the new product was well attended.|unveiling|unveil|unveiled|unveils|공개 행사를 뜻하는 동명사형 명사다.
noun|We received many ------- about the new schedule.|complaints|complain|complaining|complained|many 뒤의 복수명사다.
noun|Ms. Ray is in charge of staff -------.|recruitment|recruit to|recruiting of|recruited|복합명사 채용 업무다.
noun|The lease requires a security -------.|deposit|deposition|depositing to|depository of|보증금은 security deposit이다.
noun|Visitors must obtain ------- before entering the lab.|clearance|clear|clearly|cleared|출입 허가를 뜻하는 명사다.
noun|The ------- of the meeting is to set priorities.|purpose|purposeful|purposely|proposal to|모임의 목적이다.
prep|The museum is open daily ------- Mondays.|except|besides of|without|unless|월요일을 제외하고다.
prep|The report must be submitted ------- the end of the day.|by|until|since|during|마감 기한은 by다.
prep|The new branch is located ------- Main Street.|on|in to|at of|by to|거리 이름 앞에는 on이다.
prep|Sales have improved ------- the past year.|over|since|at|on|over the past year 표현이다.
prep|------- receipt of payment, we will ship the goods.|Upon|While|Unless|Since that|Upon receipt of는 받는 즉시라는 뜻이다.
prep|The discount applies only ------- online orders.|to|for of|at|with to|apply to 형태다.
prep|Please refrain ------- smoking in the building.|from|to|of|at|refrain from 형태다.
prep|The festival was canceled ------- a lack of funding.|due to|because|since|as|명사구 앞의 이유 전치사다.
connect|------- the shop was closed, we ordered online.|Since|Due to|Despite|During|뒤에 절이 오는 이유 접속사다.
connect|The team worked late ------- meet the deadline.|so as to|so that|in order that|because|뒤에 동사원형이 온다.
connect|------- we hire more staff, delays will continue.|Unless|If not only|Without|Except|~하지 않으면이라는 접속사다.
connect|The price is high; -------, the quality is excellent.|then again|so that|because|unless|반면이라는 뜻의 연결어다.
connect|------- the meeting ends, please stack the chairs.|After|Despite|Following of|Upon to|뒤에 절이 오는 시간 접속사다.
connect|The offer is good ------- you order before Friday.|provided|despite|owing|unless that|~라는 조건이면이다.
pair|The job offers both flexibility ------- good pay.|and|or|nor|but also|both A and B다.
pair|You can register either online ------- in person.|or|and|nor|but|either A or B다.
compare|This quarter was our ------- profitable in years.|most|more|much|very|최상급이다.
compare|The revised plan is ------- simpler than the first.|far|very|too|so|비교급 강조는 far다.
compare|No other vendor offers prices as ------- as theirs.|low|lower|lowest|lowly|as ~ as 사이는 원급이다.
condition|If the budget allows, we ------- two more people.|will hire|hired|would have hired|had hired|조건절 현재에 주절 미래다.
condition|If I had known, I ------- you sooner.|would have called|will call|call|had called|가정법 과거완료다.
condition|It is important that each form ------- signed.|be|is being|was|will be|important that절은 원형이다.
condition|------- you have any concerns, please contact us.|Should|Would|Might|Could|If you should의 도치다.
`);
