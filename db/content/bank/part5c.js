/** Part 5 추가 문제 3. 직접 만든 문장이다. 한 줄: 유형|문장|정답|오답|오답|오답|해설 */
const toRows = require('./rows5');

module.exports = toRows(`
word|The accountant prepared a ------- summary of the yearly expenses.|detailed|detail|details|detailing|관사와 명사 사이의 형용사 자리다.
word|Ms. Novak speaks ------- with every new client.|politely|polite|politeness|politest|동사를 꾸미는 부사 자리다.
word|The ------- of the lobby will begin in early March.|renovation|renovate|renovated|renovates|관사 뒤, of 앞은 명사 자리다.
word|Our delivery schedule is highly -------.|flexible|flexibly|flexibility|flex|highly의 꾸밈을 받는 형용사 보어다.
word|The supervisor gave a ------- explanation of the safety rules.|thorough|thoroughly|thoroughness|more thoroughly|명사 explanation을 꾸미는 형용사다.
word|All visitors are ------- requested to wear a badge.|kindly|kind|kindness|kinder|be동사와 과거분사 사이는 부사 자리다.
word|The committee reached a unanimous ------- on Thursday.|decision|decide|decisive|decisively|형용사 뒤의 명사 자리다.
word|The new printer operates far more ------- than the old one.|quietly|quiet|quietness|quieten|동사 operates를 꾸미는 부사다.
word|We value the ------- of our customers' personal data.|security|secure|securely|secured|관사 뒤의 명사 자리다.
word|Mr. Ito is ------- for managing the regional accounts.|responsible|responsibly|responsibility|response|be responsible for 형태다.
word|The museum's collection is ------- impressive.|remarkably|remarkable|remark|remarked|형용사를 꾸미는 부사다.
word|Please submit a ------- of your work experience.|description|describe|descriptive|descriptively|부정관사 뒤의 명사 자리다.
word|The manager was ------- with the team's progress.|satisfied|satisfying|satisfaction|satisfy|감정을 느끼는 주어에는 과거분사를 쓴다.
word|The results of the survey were very -------.|encouraging|encouraged|encourage|encouragement|결과가 격려를 주는 것이므로 현재분사다.
word|The company is seeking an ------- designer for its web team.|experienced|experience|experiencing|experiences|designer를 꾸미는 형용사 experienced다.
word|Employees may park in the lot ------- behind the warehouse.|directly|direct|direction|director|전치사구를 꾸미는 부사다.
word|The ------- between the two firms has been very successful.|partnership|partner|partnered|partnering|관사와 between 사이의 추상명사 자리다.
word|Ms. Rahman's presentation was both clear and -------.|persuasive|persuasively|persuade|persuasion|and로 형용사 clear와 병렬이다.
word|The factory must ------- with the new environmental rules.|comply|compliance|compliant|compliantly|조동사 must 뒤의 동사원형이다.
word|The hotel offers ------- rates to long-term guests.|competitive|competitively|compete|competition|rates를 꾸미는 형용사다.
word|The system will ------- notify you of any changes.|automatically|automatic|automation|automate|will과 동사 사이의 부사다.
word|The ------- of the merger surprised many investors.|announcement|announce|announced|announcer|surprised의 주어가 되는 명사이며 발표라는 뜻이다.
word|Ticket prices vary ------- on the date of travel.|depending|depend|dependent|dependence|depending on은 ~에 따라라는 뜻이다.
word|The landlord agreed to make the ------- repairs.|necessary|necessarily|necessity|necessitate|repairs를 꾸미는 형용사다.
word|The new hire adapted ------- to the company culture.|quickly|quick|quickness|quicken|adapted를 꾸미는 부사다.
word|Staff members showed great ------- during the busy season.|dedication|dedicate|dedicated|dedicatedly|great의 꾸밈을 받는 명사다.
vocab|The clinic is open daily ------- on national holidays.|except|despite|unless|besides|except on은 ~은 제외하고라는 뜻이다.
vocab|The warranty ------- all parts for two years.|covers|hides|wraps|spreads|보증이 적용된다는 뜻은 cover다.
vocab|Please ------- your seat belt while the vehicle is moving.|fasten|attend|install|secure up|안전벨트를 매다는 fasten이다.
vocab|The airline will ------- passengers for the delayed flight.|compensate|compose|compare|compete|보상하다는 compensate다.
vocab|Due to strong ------- , the concert was moved to a larger hall.|demand|request|order|claim|strong demand는 높은 수요다.
vocab|Ms. Yoon will ------- the meeting while the director is away.|chair|seat|sit|table|chair a meeting은 회의를 주재하다라는 뜻이다.
vocab|The store offers a full ------- on unused items.|refund|return|repay|reward|환불은 refund다.
vocab|Applicants should ------- a résumé with the application form.|enclose|include in|surround|involve|서류를 동봉하다는 enclose다.
vocab|The firm plans to ------- its operations into Asia.|expand|extend out|enlarge up|stretch|사업을 확장하다는 expand다.
vocab|The seminar is ------- to all employees free of charge.|available|capable|possible|able|누구나 이용할 수 있다는 available이다.
vocab|Please ------- receipt of this email by replying.|acknowledge|admit|accept to|agree|수신을 확인해 주다는 acknowledge다.
vocab|The inspector will ------- the equipment next week.|examine|watch|look|notice|점검하다는 examine이다.
vocab|The deadline has been ------- until Friday.|extended|expanded|increased|lasted|기한 연장은 extend다.
vocab|The restaurant ------- a variety of vegetarian dishes.|serves|delivers out|presents to|provides to|식당이 음식을 내는 것은 serve다.
vocab|Customers can ------- their orders online.|track|chase|trail after|search|주문 배송을 추적하다는 track이다.
vocab|The mayor will ------- the new bridge on Monday.|inaugurate|initiate to|originate|introduce to|개통식을 하다는 inaugurate다.
vocab|We ------- apologize for the inconvenience.|sincerely|hardly|nearly|mostly|진심으로 사과하다는 sincerely apologize다.
vocab|Ms. Kim has been ------- to senior manager.|promoted|advanced up|raised|elevated to be|승진은 promote다.
vocab|The information in the file is strictly -------.|confidential|confident|confiding|confidence|기밀의는 confidential이다.
vocab|The two plans are ------- in cost.|comparable|comparing|comparison|compare|비용이 비슷하다는 comparable이다.
vocab|The company will ------- the cost of your travel.|reimburse|refund to|repay for|return|비용을 환급해 주다는 reimburse다.
vocab|Sales figures are expected to ------- in the fourth quarter.|rise|raise|arise|lift|자동사 오르다는 rise다.
vocab|The museum does not ------- photography in the galleries.|permit|let|accept of|admit to|허용하다는 permit이다.
tense|The director ------- the report yesterday afternoon.|approved|approves|will approve|has approved|yesterday는 과거 시제다.
tense|By the time we arrived, the presentation -------.|had started|starts|has started|will start|과거보다 먼저 일어난 일은 과거완료다.
tense|Ms. Lopez ------- at this company since 2015.|has worked|works|worked|is working|since와 함께 현재완료를 쓴다.
tense|The team ------- the prototype next Tuesday.|will test|tested|has tested|had tested|next Tuesday는 미래 시제다.
tense|The store usually ------- at nine in the morning.|opens|opened|is opened by|will have opened|usually는 현재 시제와 어울린다.
tense|Mr. Ahn ------- with a client at the moment.|is meeting|meets|met|has met|at the moment는 현재진행이다.
tense|By next June, we ------- the new office building.|will have completed|completed|complete|have completed|by next June은 미래완료다.
tense|While the technician ------- the server, the lights went out.|was repairing|repairs|has repaired|will repair|과거에 진행 중이던 일이다.
tense|The company ------- three new branches last year.|opened|opens|has opened|will open|last year는 과거 시제다.
tense|Over the past month, orders ------- steadily.|have increased|increase|increased to|will increase|over the past month는 현재완료다.
tense|Please wait until the manager ------- .|returns|will return|returned|returning|시간 부사절에서는 현재 시제를 쓴다.
voice|The package ------- by courier this morning.|was delivered|delivered|has delivering|delivers|소포는 배달되는 대상이므로 수동태다.
voice|All employees ------- to attend the orientation.|are required|require|requiring|have required|be required to 수동태다.
voice|The annual report ------- by the finance team.|is being prepared|is preparing|prepares|has prepared|보고서는 작성되는 것이다.
voice|The new software ------- next week.|will be installed|will install|installs|is installing|설치되는 대상이다.
voice|The meeting room ------- already ------- .|has, been booked|has, booked|is, booking|was, book|회의실은 예약되는 대상이므로 완료 수동태다.
voice|The accident ------- shortly after midnight.|occurred|was occurred|has been occurred|is occurred|occur는 자동사라 수동태가 없다.
voice|Refunds ------- within ten business days.|will be issued|will issue|are issuing|issue|환불은 지급되는 것이다.
voice|The candidates ------- of the results by email.|were informed|informed|have informed|are informing|inform A of B의 수동태다.
voice|Construction of the road ------- by the end of May.|should be finished|should finish|should finishing|should have finish|공사는 완료되는 대상이다.
voice|The shop ------- in this district for decades.|has remained|has been remained|is remained|was remain|remain은 자동사다.
agree|The list of approved vendors ------- on the website.|is posted|are posted|have been posted|post|주어는 단수 The list다.
agree|A number of guests ------- early.|have arrived|has arrived|arrives|is arriving|A number of는 복수 취급한다.
agree|The number of applicants ------- risen this year.|has|have|are|were|The number of는 단수 취급한다.
agree|Neither the manager nor the assistants ------- available.|are|is|was being|be|nor에 가까운 assistants에 일치한다.
agree|The equipment in these laboratories ------- new.|is|are|were being|have been|equipment는 셀 수 없는 명사다.
agree|Our staff members ------- the policy carefully.|follow|follows|is following|has followed|members는 복수다.
agree|Everyone in the sales department ------- a bonus.|receives|receive|are receiving|have received|Everyone은 단수 취급한다.
verbal|The company decided ------- its headquarters.|to relocate|relocating|relocate|relocated|decide는 to부정사를 목적어로 한다.
verbal|Mr. Seo suggested ------- the launch date.|postponing|to postpone|postpone|postponed|suggest는 동명사를 목적어로 한다.
verbal|We look forward to ------- from you.|hearing|hear|heard|be heard|look forward to의 to는 전치사다.
verbal|The manager asked us ------- the forms by noon.|to submit|submitting|submit|submitted|ask 목적어 to부정사 형태다.
verbal|She is considering ------- a new position abroad.|accepting|to accept|accept|accepts|consider는 동명사를 쓴다.
verbal|The new system allows users ------- files remotely.|to access|accessing|access|accessed|allow 목적어 to부정사다.
verbal|Please avoid ------- personal items in the hallway.|leaving|to leave|leave|left|avoid는 동명사를 쓴다.
verbal|The firm hopes ------- the contract by Friday.|to sign|signing|sign|signed|hope는 to부정사를 쓴다.
verbal|Mr. Bae is responsible for ------- the schedule.|arranging|arrange|arranged|to arrange|전치사 for 뒤에는 동명사다.
verbal|The supervisor had the technician ------- the cables.|check|to check|checked|checking|사역동사 have 뒤에는 원형이 온다.
verbal|The survey is too long ------- in five minutes.|to complete|completing|complete|completed|too ~ to 구문이다.
verbal|The goal of the campaign is ------- awareness.|to raise|raise|raised|rises|be 동사 보어의 to부정사다.
verbal|Employees are encouraged ------- ideas.|to share|sharing|share|shared|be encouraged to 형태다.
verbal|After ------- the manual, call our help line.|reading|read|to read|reads|전치사처럼 쓰인 After 뒤 동명사다.
participle|The documents ------- to the report are confidential.|attached|attaching|attach|attachment|첨부된 문서이므로 과거분사다.
participle|Passengers ------- on Flight 27 should go to Gate 3.|traveling|traveled|travel|to traveled|여행하는 승객이므로 현재분사다.
participle|The ------- equipment will be replaced.|damaged|damaging|damage|damages|손상된 장비다.
participle|We received an ------- number of applications.|overwhelming|overwhelmed|overwhelm|overwhelmingly|압도적인 수라는 뜻의 형용사다.
participle|------- in 1990, the company is now well known.|Founded|Founding|Found|To found|회사는 설립된 것이므로 과거분사 구문이다.
participle|------- the instructions, Ms. Ha assembled the desk.|Following|Followed|Follow|To be followed|주어가 지시를 따르는 것이므로 현재분사다.
participle|The items ------- in the catalog are on sale.|listed|listing|list|lists|목록에 실린 물품이다.
participle|Anyone ------- to attend should register online.|wishing|wished|wish|wishes|바라는 사람이므로 현재분사다.
pronoun|Ms. Jung submitted ------- report before the deadline.|her|hers|she|herself|명사 앞 소유격이다.
pronoun|The managers will interview the candidates -------.|themselves|they|their|theirs|강조 용법의 재귀대명사다.
pronoun|Please contact ------- if you have any questions.|us|we|our|ours|동사 contact의 목적어다.
pronoun|Our prices are lower than ------- of our competitors.|those|that|them|they|복수 명사 prices를 대신한다.
pronoun|Mr. Lim prepared the slides by -------.|himself|him|his|he|by oneself는 혼자라는 뜻이다.
pronoun|The two assistants help ------- with the filing.|each other|each|itself|one|서로라는 뜻이다.
relative|The consultant ------- visited us last week sent a report.|who|which|whose|what|사람 선행사의 주격 관계대명사다.
relative|The software, ------- was released in May, is popular.|which|that|what|who|계속적 용법에는 which다.
relative|The client ------- order was delayed received a discount.|whose|who|which|that|뒤의 명사 order를 소유하는 관계대명사다.
relative|This is the office ------- we held the first meeting.|where|which|what|whose|뒤가 완전한 절이므로 관계부사다.
relative|The staff member to ------- you spoke is on leave.|whom|who|which|that|전치사 뒤에는 whom이다.
relative|------- we need now is more time.|What|That|Which|Who|선행사를 포함한 What이다.
relative|The building ------- roof was repaired is very old.|whose|which|that|where|roof의 소유를 나타낸다.
relative|The reason ------- the event was canceled is unclear.|why|which|what|whom|reason 뒤의 관계부사다.
noun|The ------- of the new branch will be announced soon.|location|locate|located|locating|관사와 of 사이의 명사다.
noun|All ------- must show identification at the gate.|visitors|visit|visiting|visited|must의 주어가 되는 사람 복수명사다.
noun|We appreciate your ------- in this matter.|cooperation|cooperate|cooperative|cooperatively|소유격 뒤의 명사다.
noun|Each ------- will receive a training kit.|participant|participate|participation|participants|Each 뒤에는 단수 가산명사다.
noun|The report provides ------- about market trends.|information|informations|an information|informative|information은 셀 수 없다.
noun|Ms. Ko is a leading ------- on tax law.|authority|authorize|authorized|authoritative|부정관사와 형용사 뒤의 명사다.
prep|The office will be closed ------- the holidays.|during|while|when|among|명사 앞에는 during이다.
prep|Please submit the form ------- Friday.|by|until|since|during|마감 시한은 by다.
prep|The store stays open ------- midnight.|until|by|within|at|계속되는 상태는 until이다.
prep|The package will arrive ------- three days.|within|since|until|among|기간 이내는 within이다.
prep|The meeting is scheduled ------- Monday morning.|for|in|at|of|schedule for + 날짜다.
prep|Sales rose ------- 10 percent last quarter.|by|to on|for up|of|증가 폭은 by다.
prep|------- the heavy rain, the game continued.|Despite|Although|Even|However|명사구 앞에는 Despite다.
prep|The bank is located ------- the post office and the library.|between|among|across|through|두 곳 사이는 between이다.
connect|------- the weather was bad, the flight left on time.|Although|Despite|During|Because of|뒤에 절이 오므로 접속사다.
connect|------- the budget is approved, we can start hiring.|Once|Despite|During|Meanwhile|일단 ~하면이라는 접속사다.
connect|We cannot process your order ------- we receive payment.|until|by|despite|from|받을 때까지라는 접속사다.
connect|------- you have any questions, please call us.|If|Whether or|Despite|Owing to|조건 접속사다.
connect|The shipment was late ------- a storm.|because of|because|although|while|명사 앞에는 because of다.
connect|Sales are up; -------, costs have also risen.|however|despite|although|whereas of|두 문장을 잇는 접속부사다.
connect|------- Ms. Han is on vacation, Mr. Do will answer calls.|While|During|Despite|Due to|동안이라는 접속사다.
connect|The room is small; -------, it is very comfortable.|nevertheless|because|unless|so that|반대 흐름의 접속부사다.
pair|The position requires both experience ------- creativity.|and|or|nor|but|both A and B다.
pair|You may pay either by cash ------- by card.|or|and|nor|but|either A or B다.
pair|The update is not only faster ------- also safer.|but|and|or|so|not only A but also B다.
pair|Neither the price ------- the schedule has changed.|nor|or|and|but|neither A nor B다.
pair|------- you accept or decline, please reply soon.|Whether|Either|Neither|Both|whether A or B다.
compare|This model is ------- expensive than the previous one.|less|little|least|fewer|than과 함께 비교급이다.
compare|The new route is the ------- of all options.|shortest|shorter|short|shortly|the ~ of all은 최상급이다.
compare|Ms. Oh works as ------- as anyone on the team.|efficiently|efficient|efficiency|more efficient|as ~ as 사이에서 works를 꾸미는 부사다.
compare|Demand is ------- higher than expected.|much|very|so|too|비교급 강조는 much다.
condition|------- you need assistance, please ask at the desk.|Should|Would|Could be|Might|If you should의 도치다.
condition|The boss requested that he ------- the report today.|finish|finishes|finished|will finish|요구 동사 뒤 that절은 원형이다.
`);
