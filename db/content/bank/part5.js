/**
 * Part 5 추가 문제. 직접 만든 문장이다.
 * 한 줄: 유형|문장|정답|오답|오답|오답|해설
 */
const toRows = require('./rows5');

module.exports = toRows(`
word|The marketing team presented a highly ------- proposal at the Monday meeting.|creative|create|creation|creatively|관사와 명사 사이에서 highly의 꾸밈을 받는 것은 형용사다.
word|Ms. Ortiz reviewed the contract ------- before signing it.|carefully|careful|care|caring|완전한 문장 뒤에서 동사 reviewed를 꾸미는 부사 자리다.
word|The ------- of the new software took less than a week.|installation|install|installed|installing|관사와 of 사이는 명사 자리다.
word|Our technicians respond ------- to all service requests.|promptly|prompt|promptness|prompted|자동사 respond를 꾸미는 부사다.
word|The hotel is ------- located near the central station.|conveniently|convenient|convenience|conveniences|be동사와 분사 사이에서 분사를 꾸미는 부사다.
word|Mr. Han is an ------- member of the research department.|essential|essentially|essence|essentials|명사 member를 꾸미는 형용사다.
word|All applicants must submit proof of ------- to work in the country.|eligibility|eligible|eligibly|elect|전치사 of 뒤의 명사 자리다.
word|The board gave its ------- to the revised budget.|approval|approve|approved|approvingly|소유격 its 뒤에는 명사가 온다.
word|Sales have increased ------- since the campaign began.|considerably|considerable|consider|consideration|동사 increased의 정도를 나타내는 부사다.
word|The instructions on the label are very -------.|clear|clearly|clarity|clearness|be동사 뒤에서 very의 꾸밈을 받는 형용사 보어다.
word|Please keep your receipt as ------- of purchase.|confirmation|confirm|confirmed|confirmable|전치사 as 뒤의 명사 자리다.
word|The factory has become more ------- since the upgrade.|productive|production|productively|produce|become의 보어로 more 뒤에 형용사가 온다.
word|Dr. Weiss spoke ------- about the benefits of early planning.|persuasively|persuasive|persuasion|persuade|spoke를 꾸미는 부사다.
word|Employee ------- is one of the company's top priorities.|safety|safe|safely|save|주어 자리에서 Employee와 복합명사를 이루는 명사다.
word|The museum offers a ------- of guided tours every weekend.|variety|various|vary|variously|a와 of 사이는 명사다. a variety of 다양한.
word|The new chairs are both stylish and -------.|comfortable|comfort|comfortably|comforts|both A and B는 같은 품사를 잇는다. stylish가 형용사다.
word|We are ------- committed to protecting customer data.|fully|full|fuller|fullness|committed를 꾸미는 부사다.
word|The manager praised the intern for her ------- attitude.|enthusiastic|enthusiasm|enthusiastically|enthuse|소유격과 명사 사이의 형용사다.
word|Construction of the parking garage is ------- complete.|nearly|near|nearness|nearing|형용사 complete를 꾸미는 부사다. nearly 거의.
word|Attendance at the seminar was ------- lower than expected.|slightly|slight|slightness|slighted|비교급 lower를 꾸미는 부사다.
word|The company's ------- to quality has earned it many awards.|dedication|dedicate|dedicated|dedicatedly|소유격 뒤, to 앞의 명사 자리다.
word|Mr. Bello will serve as the ------- between the two offices.|coordinator|coordinate|coordinated|coordinately|the 뒤에서 사람을 뜻하는 명사다.
word|Visitors are ------- requested to sign in at the front desk.|kindly|kind|kindness|kinder|requested를 꾸미는 부사다.
word|The updated manual is more ------- than the old one.|informative|information|inform|informatively|be동사 뒤 more와 than 사이의 형용사다.
word|Our ------- plan includes opening two stores overseas.|expansion|expand|expansive|expanded|plan 앞에서 뜻상 "확장 계획"이 되는 복합명사다.
word|The speaker's remarks were ------- received by the audience.|warmly|warm|warmth|warmed|were와 received 사이의 부사다.
word|Before making a -------, compare prices from several vendors.|decision|decide|decisive|decisively|a 뒤의 명사. make a decision 결정하다.
word|The ventilation system operates very -------.|efficiently|efficient|efficiency|efficiencies|operates를 꾸미는 부사다.
word|The restaurant is known for its ------- service.|attentive|attention|attentively|attend|its와 service 사이의 형용사다.
word|Participation in the survey is entirely -------.|voluntary|volunteer|voluntarily|volunteers|be동사 뒤 보어. entirely가 꾸미는 형용사다.
word|The engineers are testing the ------- of the bridge design.|durability|durable|durably|endure|the와 of 사이의 명사다.
word|Please respond ------- you can attend the dinner or not.|whether|despite|during|neither|whether ... or not은 "~인지 아닌지"다.
word|Ms. Lee handled the complaint in a very ------- manner.|professional|professionally|profession|professionalism|a very와 manner 사이의 형용사다.
word|The two firms have agreed to ------- on the project.|collaborate|collaboration|collaborative|collaboratively|to 뒤에는 동사원형이 온다.
word|Rents in the downtown area have risen -------.|sharply|sharp|sharpness|sharpen|risen을 꾸미는 부사다.
word|The ------- of the grand opening has been changed to May 3.|date|dated|dating|datable|the와 of 사이의 명사다.
word|The consultant provided ------- advice on reducing costs.|valuable|value|valuably|valued at|명사 advice를 꾸미는 형용사다.
word|Residents expressed ------- about the noise from the site.|concern|concerned|concerning|concerns about|expressed의 목적어가 되는 명사다. about이 뒤에 있으므로 concern만 온다.
word|The online system is ------- available except during maintenance.|always|all|whole|entire|형용사 available을 꾸미는 빈도부사다.
word|Each product is ------- inspected before shipment.|individually|individual|individuality|individuals|is와 inspected 사이의 부사다.
tense|The finance director ------- the quarterly report yesterday.|submitted|submits|will submit|has submitted|yesterday는 과거 시제다. 현재완료와 함께 쓰지 않는다.
tense|Ms. Novak ------- for this company since 2015.|has worked|works|worked|will work|since + 과거 시점은 현재완료다.
tense|The new branch ------- next Monday.|will open|opened|has opened|had opened|next Monday는 미래다.
tense|By the time the guests arrived, the staff ------- the room.|had prepared|prepares|will prepare|has prepared|과거의 도착보다 먼저 끝난 일은 과거완료다.
tense|The committee usually ------- on the first Friday of each month.|meets|met|is meeting|has met|usually는 반복되는 일이라 현재 시제다.
tense|At the moment, our team ------- the client's request.|is reviewing|reviews|reviewed|has reviewed|At the moment는 지금 진행 중이라는 신호다.
tense|By the end of next year, we ------- over 500 units.|will have sold|sold|have sold|had sold|by the end of next year는 미래완료다.
tense|Over the past five years, demand for electric bikes ------- steadily.|has grown|grows|grew up|will grow|over the past ~ 는 현재완료다.
tense|When Mr. Diaz ------- the office, he will contact you.|reaches|will reach|reached|has been reaching|시간 부사절에서는 현재형이 미래를 대신한다.
tense|The shipment ------- two days ago.|arrived|arrives|has arrived|will arrive|ago는 과거 시제다.
tense|We ------- our website at the time the order was placed.|were updating|update|will update|have updated|과거의 그 시점에 진행 중이던 일이다.
tense|The CEO ------- the merger at tomorrow's press conference.|will announce|announced|has announced|announces yesterday|tomorrow's는 미래다.
tense|Since the policy took effect, complaints ------- significantly.|have decreased|decrease|will decrease|had been decrease|since절이 과거면 주절은 현재완료다.
tense|Last quarter, the company ------- three new patents.|received|receives|has received|will receive|last quarter는 과거다.
tense|Mr. Ito ------- in Osaka before he moved to Seoul.|had lived|lives|has lived|will live|이사한 것보다 앞선 일이라 과거완료다.
tense|The library ------- closed for renovations until June.|will remain|remained since|has remaining|remain|until June은 앞으로의 기간이고 주어가 단수라 will remain이다.
voice|All expense reports must ------- by the end of the month.|be submitted|submit|submitting|to submit|보고서는 제출되는 대상이고 뒤에 목적어가 없다.
voice|The annual conference ------- in Busan last year.|was held|held|was holding|has hold|회의는 열리는 것이라 수동태다.
voice|Ms. Grant ------- as the new head of marketing.|has been appointed|has appointed|is appointing|appoint|임명을 받는 쪽이고 목적어가 없다.
voice|The technician ------- the faulty cable this morning.|replaced|was replaced|has been replaced|replacing|뒤에 목적어 the faulty cable이 있어 능동태다.
voice|Free parking ------- to all conference attendees.|is offered|offers|offering|has offered|주차는 제공되는 대상이다.
voice|The office building ------- at the moment.|is being renovated|is renovating|renovates|has renovated|건물은 수리되는 중이므로 진행 수동태다.
voice|Customers ------- of any delay by e-mail.|will be informed|will inform|inform|will be informing|고객은 알림을 받는 쪽이다.
voice|The new policy ------- all full-time employees.|affects|is affected|affecting|be affected|뒤에 목적어가 있어 능동태다.
voice|Applications ------- until September 30.|will be accepted|will accept|accept|are accepting|지원서는 접수되는 대상이다.
voice|The award ------- to Ms. Cruz at last night's ceremony.|was presented|presented|was presenting|presents|상은 수여되는 것이다.
voice|The company ------- its profits to local charities every year.|donates|is donated|donating|be donated|뒤에 목적어 its profits가 있다.
voice|The meeting room ------- in advance through the intranet.|can be reserved|can reserve|reserving|can be reserving|방은 예약되는 대상이다.
voice|Mr. Ali was ------- to lead the negotiation team.|asked|asking|ask|asks|be asked to 부정사 "~해 달라는 요청을 받다"다.
voice|We are ------- with the results of the trial.|pleased|pleasing|please|pleasure|사람이 감정을 느끼면 p.p.다.
voice|The sales figures were rather -------.|disappointing|disappointed|disappoint|disappointment|수치가 실망을 주므로 -ing다.
voice|The product ------- of recycled materials.|is made|makes|is making|made|be made of "~로 만들어지다"다.
agree|The list of attendees ------- on the bulletin board.|is posted|are posted|post|have been posted|주어는 The list로 단수다. of attendees는 수식어다.
agree|Each of the rooms ------- a projector.|has|have|having|are having|Each of + 복수명사는 단수 동사를 쓴다.
agree|A number of employees ------- requested flexible hours.|have|has|is|was|A number of는 "많은"이라는 뜻으로 복수 취급한다.
agree|The number of online orders ------- doubled this year.|has|have|are|were|The number of는 "~의 수"로 단수다.
agree|Neither the manager nor the assistants ------- available today.|are|is|was being|has|neither A nor B는 B에 수를 맞춘다.
agree|The information in these brochures ------- outdated.|is|are|were being|have been|주어는 information으로 셀 수 없는 명사다.
agree|Every department ------- its own supply budget.|manages|manage|are managing|have managed|Every + 단수명사는 단수 동사다.
agree|Those who ------- to join the workshop should sign up today.|wish|wishes|is wishing|has wished|Those who의 동사는 복수다.
agree|Several of the proposals ------- further review.|require|requires|is requiring|has required|Several은 복수다.
agree|One of our suppliers ------- moving to a new location.|is|are|were|have been|One of + 복수명사의 주어는 One이다.
agree|The equipment in the laboratory ------- inspected monthly.|is|are|were being|have|equipment는 셀 수 없는 명사라 단수다.
agree|Both of the candidates ------- excellent references.|have|has|having|is having|Both는 복수다.
agree|Ms. Kim, along with her colleagues, ------- the trade show every year.|attends|attend|are attending|have attended|along with는 주어 수에 영향을 주지 않는다.
agree|There ------- several reasons for the delay.|are|is|has|was being|There 뒤의 진짜 주어 reasons가 복수다.
verbal|The company plans ------- a new warehouse next spring.|to build|building|build|built|plan은 to부정사를 목적어로 쓴다.
verbal|We look forward to ------- with you.|working|work|worked|works|look forward to의 to는 전치사라 동명사가 온다.
verbal|Mr. Sato suggested ------- the meeting until Friday.|postponing|to postpone|postpone|postponed|suggest는 동명사를 목적어로 쓴다.
verbal|The manager decided ------- two more assistants.|to hire|hiring|hire|hired|decide는 to부정사를 쓴다.
verbal|Employees should avoid ------- personal calls during work hours.|making|to make|make|made|avoid는 동명사를 쓴다.
verbal|------- our services, we are conducting a customer survey.|To improve|Improve|Improved|Improvement|"개선하기 위해"라는 목적의 to부정사다.
verbal|The vendor agreed ------- the price by five percent.|to lower|lowering|lower|lowered|agree는 to부정사를 쓴다.
verbal|Please consider ------- a paperless billing option.|choosing|to choose|choose|chosen|consider는 동명사를 쓴다.
verbal|The software enables users ------- files securely.|to share|sharing|share|shared|enable + 목적어 + to부정사다.
verbal|Ms. Rossi is responsible for ------- new staff.|training|train|to train|trained|전치사 for 뒤에는 동명사다.
verbal|The airline failed ------- passengers of the schedule change.|to notify|notifying|notify|notified|fail to ~ "~하지 못하다"다.
verbal|We cannot afford ------- another deadline.|to miss|missing|miss|missed|afford는 to부정사를 쓴다.
verbal|The landlord allowed the tenants ------- the walls.|to paint|painting|paint|painted|allow + 목적어 + to부정사다.
verbal|After ------- the survey, please return it to reception.|completing|complete|completed|completion of by|전치사 After 뒤에 동명사가 오고 the survey를 목적어로 쓴다.
verbal|The goal of the program is ------- young entrepreneurs.|to support|support to|supported|supports|be동사 뒤 "~하는 것"은 to부정사다.
verbal|Mr. Park has difficulty ------- the new system.|using|to use|use|used|have difficulty -ing다.
verbal|The firm is committed to ------- its carbon emissions.|reducing|reduce|reduced|reduction of|be committed to의 to는 전치사다.
verbal|Staff members are encouraged ------- their ideas.|to share|sharing|share|shared|be encouraged to부정사다.
participle|The documents ------- to this e-mail contain the details.|attached|attaching|attach|attaches|첨부된 서류이므로 과거분사가 뒤에서 꾸민다.
participle|Anyone ------- in the course should contact Ms. Ray.|interested|interesting|interest|interests|사람이 관심을 느끼므로 interested다.
participle|The company ------- the software is based in Dublin.|developing|developed by|develops|develop|회사가 소프트웨어를 개발하므로 현재분사다.
participle|Orders ------- before noon are shipped the same day.|placed|placing|place|are placed|주문은 접수되는 것이라 과거분사다.
participle|------- in 1998, the firm now employs 300 people.|Founded|Founding|Found|To found|회사는 설립되는 대상이다.
participle|Passengers ------- on Flight 207 should proceed to Gate 9.|traveling|traveled|travels|travel|승객이 이동하므로 현재분사다.
participle|The seminar was so ------- that many people left early.|boring|bored|bore|boredom|세미나가 지루함을 주므로 -ing다.
participle|Please review the ------- schedule before the meeting.|revised|revising|revise|revision to|일정은 수정되는 대상이다.
participle|The ------- cost of the renovation is $40,000.|estimated|estimating|estimate to|estimates|estimated cost 추정 비용.
participle|------- the new regulations, the factory changed its process.|Following|Followed|Follow|Follows|공장이 규정을 따른 것이라 능동의 분사구문이다.
participle|Employees ------- outstanding work will receive a bonus.|demonstrating|demonstrated|demonstrate|demonstration|직원이 성과를 보여 주므로 현재분사다.
participle|The items ------- in the catalog are all in stock.|listed|listing|list|lists|품목은 목록에 실리는 대상이다.
pronoun|Ms. Chen asked that the files be sent to ------- office.|her|she|hers|herself|명사 office 앞에는 소유격이다.
pronoun|Mr. Lopez prepared the slides -------.|himself|him|his|he|"직접"이라는 강조의 재귀대명사다.
pronoun|If you have any questions, please contact ------- directly.|us|we|our|ourselves|동사의 목적어는 목적격이다.
pronoun|The interns completed the project by -------.|themselves|them|their|theirs|by oneself "혼자 힘으로"다.
pronoun|Our prices are lower than -------.|theirs|they|them|their|비교 대상은 "그들의 가격"이라 소유대명사다.
pronoun|------- who wish to attend must register by Monday.|Those|They|Them|That|Those who "~하는 사람들"이다.
pronoun|The new model is faster than the previous -------.|one|ones|it|that of|앞의 단수명사 model을 대신하는 one이다.
pronoun|The two assistants help ------- with heavy workloads.|each other|themselves of|one another's|every|help each other 서로 돕다.
pronoun|------- of the two proposals was accepted.|Neither|None|No|Any one|둘 중 어느 것도 아닐 때는 neither다.
pronoun|The company is proud of ------- safety record.|its|it|it's|itself|명사 앞의 소유격 its다.
pronoun|Some of the guests have arrived, but ------- are still on the way.|others|another|other|the other one|나머지 여러 명은 others다.
pronoun|If this charger does not work, I will bring you ------- one.|another|other|others|the others|단수명사 one 앞에는 another다.
relative|The consultant ------- we hired last month is very skilled.|whom|which|whose|what|사람 선행사이고 hired의 목적어다.
relative|The supplier ------- delivers our paper has raised its prices.|that|who it|whose|what|선행사를 받는 주격 관계대명사다.
relative|Applicants ------- résumés are selected will be called.|whose|who|whom|which|뒤의 명사 résumés를 소유한다.
relative|The hotel, ------- was built in 1920, is still popular.|which|that|what|where|콤마 뒤에는 that을 쓰지 않는다.
relative|This is the room ------- the interviews will be held.|where|which|whose|what|뒤가 완전한 문장이고 장소이므로 관계부사다.
relative|Please tell me ------- you need for the presentation.|what|that|which it|whose|선행사가 없고 need의 목적어가 빠져 있다.
relative|Employees ------- work overtime receive extra pay.|who|which|whose|whom|사람 선행사 뒤에 동사가 바로 온다.
relative|The reason ------- sales fell is still unclear.|why|which|what|who|이유를 나타내는 관계부사다.
relative|The vendor from ------- we buy equipment has moved.|which|that|whom it|what|전치사 뒤에는 that을 쓸 수 없다.
relative|The candidate to ------- the job was offered has accepted.|whom|who|that|which|전치사 to 뒤의 사람은 whom이다.
relative|The year ------- the company was founded was difficult.|when|which|what|where|때를 나타내는 관계부사다.
relative|We received 40 applications, most of ------- were excellent.|which|them|that|what|콤마 뒤 두 절을 잇는 것은 관계대명사다.
relative|------- arrives first should turn on the lights.|Whoever|Who|Anyone|Whom|"먼저 오는 사람은 누구든"이고 절을 이끈다.
relative|The museum has a gallery ------- features local artists.|which|where|what|whose|뒤에 주어가 없으므로 관계대명사다.
relative|Ms. Ford, ------- office is next to mine, will retire soon.|whose|who|which|that|office의 소유 관계다.
relative|You may choose ------- color you prefer.|whichever|however|what of|wherever|명사 color 앞에서 "어느 것이든"이다.
noun|The store does not accept returns without a -------.|receipt|receiving|receptive|receivable of|관사 a 뒤의 셀 수 있는 명사 receipt다.
noun|We need more ------- before we can make a decision.|information|informations|an information|informant|information은 셀 수 없다.
noun|------- are required to wear badges in the building.|Visitors|Visitor|Visiting|A visit|동사가 are라 복수명사다.
noun|The department has ordered new office -------.|furniture|furnitures|a furniture|furnishes|furniture는 셀 수 없는 명사다.
noun|All ------- must be checked at the counter.|luggage|luggages|suitcase|a bag|All 뒤에 셀 수 없는 luggage가 온다.
noun|Only a ------- of seats are still available.|few|little|much|less|a few + 복수명사다.
noun|There is very ------- time left before the deadline.|little|few|many|a few of|time은 셀 수 없어 little이다.
noun|------- employee must attend the fire drill.|Every|All|Most of|Several|단수명사 employee 앞에는 Every다.
noun|------- of the information is confidential.|Much|Many|A few|Several|셀 수 없는 명사에는 Much다.
noun|The job requires previous ------- in sales.|experience|experiences of|experienced|an experience|"경력"이라는 뜻의 experience는 셀 수 없다.
prep|The store is open ------- 9 A.M. to 8 P.M.|from|at|between|since|from A to B다.
prep|The report must be finished ------- Friday.|by|until|in|during|finish처럼 한 번에 끝나는 일의 마감은 by다.
prep|The parking lot will be closed ------- Sunday.|until|by|to|within of|closed 상태가 계속되므로 until이다.
prep|The meeting has been rescheduled ------- March 14.|for|in|during|among|reschedule for + 날짜다.
prep|Refunds are processed ------- seven business days.|within|until|by|since|"7일 이내"는 within이다.
prep|Sales rose sharply ------- the holiday season.|during|while|when|whereas|명사구 앞에는 전치사 during이다.
prep|We have been waiting for the parts ------- two weeks.|for|since|during|from|기간의 길이 앞에는 for다.
prep|The office has been closed ------- Monday.|since|for|during|within|시작 시점 앞에는 since다.
prep|------- the bad weather, the outdoor concert was not canceled.|Despite|Although|Because of|Even though|명사구 앞이고 "그럼에도"라 Despite다.
prep|------- a technical problem, the launch was delayed.|Because of|Because|Although|So that|명사구 앞의 원인은 Because of다.
prep|All staff ------- the security team must leave by 8 P.M.|except|besides of|unless|without of|"보안팀을 제외한"은 except다.
prep|The bakery is located ------- the bank and the post office.|between|among|amid|along with|둘 사이는 between이다.
prep|Ms. Yoon is popular ------- her colleagues.|among|between|through|into|여러 사람 사이는 among이다.
prep|Please send your questions ------- e-mail.|by|in|on the|at|by e-mail 전자 우편으로.
prep|The bus stops right ------- front of the museum.|in|on|at|by|in front of ~ 앞에.
prep|The workshop will be held ------- the third floor.|on|in|at|to|층 앞에는 on이다.
prep|The company has offices ------- the country.|throughout|between|onto|amid of|"전국 곳곳에"는 throughout이다.
prep|------- receiving your payment, we will ship the order.|Upon|While|During|As soon as|Upon -ing "~하자마자"다.
prep|This discount cannot be used ------- conjunction with other offers.|in|on|at|for|in conjunction with ~와 함께.
prep|Mr. Kwon is in charge ------- the new project.|of|for|with|to|in charge of ~을 맡은.
prep|The success of the event depends ------- careful planning.|on|of|at|to|depend on ~에 달려 있다.
prep|Participants must comply ------- all safety rules.|with|to|on|for|comply with ~을 준수하다.
prep|The new model is similar ------- the old one.|to|with|as|of|be similar to다.
prep|The gym is free of charge ------- hotel guests.|to|with|of|at|"투숙객에게" 무료다.
connect|------- the printer was repaired, it still jams often.|Although|Despite|Because of|During|뒤에 절이 오고 양보의 뜻이다.
connect|The flight was delayed ------- there was heavy fog.|because|because of|due to|despite|뒤에 주어와 동사가 있어 접속사다.
connect|Please turn off the lights ------- you leave.|before|prior|during|despite|절 앞에는 접속사 before다.
connect|------- the store is renovated, sales will be online only.|While|During|Despite|Meanwhile|절을 이끄는 "~하는 동안"은 While이다.
connect|You may not enter the lab ------- you have a badge.|unless|except|without|besides|"~하지 않으면"은 unless다.
connect|------- you have any concerns, please let us know.|If|Whether|Unless not|So that|조건절이다.
connect|The team worked late ------- the report would be ready.|so that|in order to|because of|such as|뒤에 절이 오는 목적은 so that이다.
connect|------- the order is over $50, shipping is free.|As long as|As well as|As far as of|Rather than|"~하기만 하면"은 as long as다.
connect|Ms. Jung will call you ------- she returns.|as soon as|as well as|as long|so as|"돌아오자마자"다.
connect|The event was popular; -------, it will be held again.|therefore|because|although|despite|세미콜론 뒤에서 결과를 잇는 접속부사다.
connect|The budget was cut. -------, the project continued.|Nevertheless|Because|Although|Despite of|앞뒤가 반대이고 마침표 뒤라 접속부사다.
connect|The hotel is fully booked. -------, we can offer you another one.|However|Although|Whereas|Unless|문장을 새로 시작하며 반대를 잇는다.
connect|Our fees have not changed. -------, we have added new services.|In addition|In spite|Because|Even if|덧붙이는 접속부사다.
connect|------- no one objects, the plan will move forward.|Assuming that|Despite|In case of|Due to|절 앞에서 "~라고 가정하면"이다.
connect|I do not know ------- the client has replied.|whether|that if|although|unless|"~했는지"를 뜻하는 명사절이다.
connect|The manager announced ------- the office would close early.|that|what|which|whether of|완전한 문장을 목적어로 만드는 that이다.
connect|------- demand has risen, we will hire more staff.|Now that|So as|Due to|Instead of|"이제 ~하므로"는 now that이다.
connect|Some prefer mornings, ------- others like evenings.|whereas|despite|so that|in case of|두 절을 대조한다.
connect|Keep a copy of the form ------- it gets lost.|in case|in spite of|instead|so as to|"~할 경우에 대비해"다.
pair|The position requires both patience ------- attention to detail.|and|or|but|nor|both A and B다.
pair|You may pay either by card ------- in cash.|or|and|nor|but|either A or B다.
pair|The service is neither fast ------- reliable.|nor|or|and|but|neither A nor B다.
pair|The app is not only free ------- also easy to use.|but|and|or|nor|not only A but also B다.
pair|The fee covers lunch ------- well as materials.|as|so|too|also|A as well as B다.
pair|The problem was caused not by the software ------- by the user.|but|and|or|than|not A but B다.
pair|------- the director or her assistant will greet you.|Either|Both|Neither of|Not only|or와 짝이다.
pair|The room is ------- small that only five people fit.|so|such|too|very|so 형용사 that 구문이다.
pair|It was ------- a useful seminar that I took many notes.|such|so|too|very|such a 형용사 명사 that 구문이다.
pair|The box is ------- heavy for one person to lift.|too|so|very much|enough|too ~ to "너무 ~해서 할 수 없다"다.
pair|The room is large ------- to hold 100 people.|enough|too|so|very|형용사 + enough to부정사다.
compare|This year's profits are ------- than last year's.|higher|high|highest|highly|than이 있으므로 비교급이다.
compare|Ms. Park is the ------- experienced member of the team.|most|more|much|mostly|the와 of the team 뜻의 최상급이다.
compare|The new route is ------- faster than the old one.|much|very|more|many|비교급 강조는 much다.
compare|Please reply as ------- as possible.|soon|sooner|soonest|more soon|as 원급 as possible다.
compare|The ------- we order, the lower the unit price is.|more|most|many|much of|the 비교급, the 비교급이다.
compare|Of all the branches, the Daegu office is the -------.|busiest|busier|busy|busily|Of all이 있어 최상급이다.
compare|The revised plan is ------- expensive than the original.|less|little|least|fewer|than 앞의 비교급 less다.
compare|This printer is just as ------- as the more costly model.|reliable|reliably|more reliable|most reliable|as ~ as 사이는 원급이고 is의 보어다.
compare|No other vendor offers ------- prices than we do.|better|best|good|well|than과 짝인 비교급이다.
compare|Attendance was ------- higher than we had predicted.|even|very|too|so|비교급을 강조하는 even이다.
compare|The laptop is the lightest ------- its class.|in|than|as|to|최상급 뒤 범위는 in이다.
compare|Ticket sales this month are twice as high ------- last month's.|as|than|to|with|배수 + as 원급 as다.
condition|If it ------- tomorrow, the picnic will be moved indoors.|rains|will rain|rained|had rained|조건절에서는 현재형이 미래를 대신한다.
condition|If I ------- you, I would accept the offer.|were|am|will be|have been|가정법 과거의 be동사는 were다.
condition|If we had left earlier, we ------- the train.|would have caught|will catch|catch|would catch yesterday|가정법 과거완료의 주절은 would have p.p.다.
condition|------- you need assistance, please press the call button.|Should|Would|Might|Did|If you should need에서 if를 생략한 도치다.
condition|------- the manager known about the error, she would have fixed it.|Had|If|Should|Were|If를 생략하면 Had가 앞으로 간다.
condition|The supervisor requested that every report ------- on time.|be filed|is filed|was filed|files|요청 동사 뒤 that절은 (should) 동사원형이다.
condition|It is essential that each visitor ------- a badge.|wear|wears|wore|wearing|essential that 뒤는 동사원형이다.
condition|If the software ------- updated regularly, errors are rare.|is|will be|would be|be|일반적인 사실의 조건문은 현재형이다.
condition|I wish our office ------- closer to the station.|were|is|will be|be|I wish 가정법은 과거형이다.
condition|Without your help, the event ------- such a success.|would not have been|will not be|is not|has not been|Without은 가정의 뜻이고 이미 끝난 일이다.
vocab|The company will ------- a survey to measure customer satisfaction.|conduct|behave|perform to|commit|conduct a survey 설문을 실시하다.
vocab|Please ------- your reservation at least 24 hours in advance.|confirm|conform|conceal|confine|confirm a reservation 예약을 확인하다.
vocab|The manager will ------- the new employees to the team.|introduce|induce|inform|insist|introduce A to B 소개하다.
vocab|We offer a full ------- if you are not satisfied.|refund|fund|fee|fare|full refund 전액 환불.
vocab|The museum charges a small admission -------.|fee|wage|salary|income|admission fee 입장료.
vocab|The contract will ------- at the end of December.|expire|expend|expand|explode|계약이 만료되다는 expire다.
vocab|Employees are ------- for reimbursement of travel expenses.|eligible|possible|capable|probable|be eligible for ~을 받을 자격이 있다.
vocab|The factory has the ------- to produce 10,000 units a day.|capacity|capability for of|capital|captivity|생산 능력, 수용력은 capacity다.
vocab|Ticket prices are subject to ------- without notice.|change|exchange|charge|chance|be subject to change 변경될 수 있다.
vocab|The sales representative will ------- the features of the product.|demonstrate|demand|deposit|depart|제품 기능을 시연하다는 demonstrate다.
vocab|Please ------- the invoice for any errors.|examine|exempt|exceed|excel|invoice를 살펴보다는 examine이다.
vocab|The repair costs ------- our original estimate.|exceeded|excluded|excused|exchanged|예상 금액을 넘다는 exceed다.
vocab|The library has ------- its hours during the exam period.|extended|expended|excluded|extracted|운영 시간을 연장하다는 extend다.
vocab|Mr. Cho has been ------- to regional manager.|promoted|provided|proposed|prompted|promote 승진시키다.
vocab|The store will ------- the damaged item at no cost.|replace|reply|repay to|reside|파손품을 교체하다는 replace다.
vocab|We ------- apologize for any inconvenience.|sincerely|scarcely|severely|seldom|sincerely apologize 진심으로 사과하다.
vocab|The two companies reached an ------- after long talks.|agreement|amusement|apartment|argument of|reach an agreement 합의에 이르다.
vocab|Your order is ------- being processed.|currently|recently|formerly|previously|지금 처리 중이므로 currently다.
vocab|The position is ------- filled, so we are no longer accepting applications.|already|yet|still not|ever|"이미" 채워졌다는 already다.
vocab|The package has not arrived -------.|yet|already|still|ever since|부정문 끝의 "아직"은 yet이다.
vocab|Ms. Han ------- attends the weekly meeting; she rarely misses it.|regularly|rarely|hardly|lately|거의 빠지지 않으므로 regularly다.
vocab|The new policy will take ------- on July 1.|effect|affect|effort|afford|take effect 시행되다.
vocab|Please take ------- of our limited-time offer.|advantage|advance|advice|benefit on|take advantage of ~을 이용하다.
vocab|Orders are shipped on a first-come, first-served -------.|basis|base on|bottom|ground|on a ~ basis ~ 방식으로.
vocab|The architect submitted a ------- estimate for the project.|preliminary|preventive|prior to|premature of|초기 견적은 preliminary estimate다.
vocab|The seminar is ------- at new business owners.|aimed|meant of|targeted on|pointed out|be aimed at ~을 대상으로 하다.
vocab|Our staff will ------- you with your luggage.|assist|attend|assure|assume|assist A with B 돕다.
vocab|I can ------- you that the data is secure.|assure|ensure to|insure for|secure|assure + 사람 + that "장담하다"다.
vocab|Please ------- that all windows are closed before leaving.|ensure|assure|insure|reassure|ensure that ~을 확실히 하다.
vocab|The company ------- a 5 percent increase in revenue.|reported|told|said to|spoke|수치를 보고하다는 report다.
vocab|The new hires will ------- a two-week training program.|undergo|undertake of|underline|undo|교육을 받다는 undergo다.
vocab|The warranty ------- parts and labor for one year.|covers|includes of|contains in|holds up|보증이 비용을 보장하다는 cover다.
vocab|Traffic was ------- to one lane during the repairs.|restricted|resisted|resigned|respected|be restricted to ~로 제한되다.
vocab|The client was impressed by the ------- of the report.|accuracy|currency|urgency to|agency|보고서의 정확성은 accuracy다.
vocab|Please keep this information strictly -------.|confidential|confident|confiding|considerate|기밀의는 confidential이다.
vocab|We were ------- by the number of responses.|overwhelmed|overcharged|overlooked|overtaken|응답 수에 압도되었다는 뜻이다.
vocab|The meeting was ------- until further notice.|postponed|proposed|posted|possessed|연기되다는 postpone이다.
vocab|The hotel ------- free breakfast to all guests.|provides|supplies with|gives for|delivers of|provide A to B 제공하다.
vocab|Mr. Jang will ------- from his position next month.|resign|assign|design|sign off of|resign from 사임하다.
vocab|The research team made a ------- improvement in battery life.|remarkable|remarking|reminding|removable|눈에 띄는 개선은 remarkable이다.
vocab|A ------- number of people attended the free event.|substantial|substitute|subtle|subsequent|상당한 수는 a substantial number다.
vocab|The office supplies will be ------- this afternoon.|delivered|deliberated|delighted|delayed by to|비품이 배달된다는 뜻이다.
vocab|Please ------- to the manual for further details.|refer|prefer|infer|confer|refer to 참조하다.
vocab|The board will ------- the proposal at its next meeting.|consider|concern|consist|conserve|제안을 검토하다는 consider다.
vocab|The festival ------- thousands of visitors every year.|attracts|attaches|attempts|attends|방문객을 끌다는 attract다.
vocab|Only ------- personnel may enter the server room.|authorized|authentic|automatic|authored|허가받은 인원은 authorized personnel이다.
vocab|The airline will ------- passengers for the lost baggage.|compensate|compete|compile|comply|보상하다는 compensate다.
vocab|We need to ------- expenses this quarter.|reduce|refuse|remove of|resume|비용을 줄이다는 reduce다.
vocab|The new system will ------- the ordering process.|streamline|strengthen up|stretch|straighten out of|절차를 간소화하다는 streamline이다.
`);
