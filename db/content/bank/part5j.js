/** Part 5 추가 문제 10. 직접 만든 문장이다. 한 줄: 유형|문장|정답|오답|오답|오답|해설 */
const toRows = require('./rows5');

module.exports = toRows(`
word|The update will be ------- installed overnight.|automatically|automatic|automation|automated to|installed를 꾸미는 부사다.
word|The store's staff are known for being -------.|helpful|helpfully|helpfulness|help|being의 보어인 형용사다.
word|The ------- of the contract took three weeks.|negotiation|negotiate|negotiable|negotiated|관사와 of 사이의 명사다.
word|The new chairs are ------- designed to support the back.|ergonomically|ergonomic|ergonomics|ergonomy|designed를 꾸미는 부사다.
word|Ms. Tran is ------- qualified for the role.|highly|high|height|highness|qualified를 꾸미며 매우라는 뜻이다.
word|The team works ------- under tight deadlines.|effectively|effective|effect|effectiveness|works를 꾸미는 부사다.
word|The company issued a ------- apology.|formal|formally|formality|formalize|apology를 꾸미는 형용사다.
word|The ------- of the seminar were pleased with the turnout.|organizers|organize|organizational|organizes|사람 복수명사다.
word|The clinic provides care at an ------- cost.|affordable|afford|affordably|affordability|cost를 꾸미는 형용사다.
word|Please store the medicine -------.|properly|proper|property|properness|store를 꾸미는 부사다.
vocab|The company will ------- new safety gear to all workers.|distribute|contribute|attribute|tribute|배포하다는 distribute다.
vocab|The manager will ------- the schedule if necessary.|adjust|adjoin|adhere|admire|일정을 조정하다는 adjust다.
vocab|The museum ------- visitors from around the world.|attracts|attaches|attains|attends|끌어들이다는 attract다.
vocab|The firm ------- a survey to gather opinions.|conducted|conducted up|contacted|contracted|설문을 실시하다는 conduct다.
vocab|Please ------- a copy of the receipt for your records.|retain|remain|refrain|restrain|보관하다는 retain이다.
vocab|The new policy ------- employees to work from home.|allows|lets|makes|has|to부정사를 취하는 동사는 allow다.
vocab|The director ------- the importance of punctuality.|stressed|stretched|strained|strayed|강조하다는 stress다.
vocab|The firm will ------- a new office in Incheon.|open|start up to|begin|found of|사무실을 열다는 open이다.
tense|The company ------- record profits last quarter.|posted|has posted|posts|will post|last quarter는 과거다.
tense|The staff ------- the new system for two weeks now.|have been using|are using to|used|will use|for ~ now는 현재완료진행이다.
voice|The winner of the contest ------- by e-mail.|will be contacted|will contact|contacts|is contacting|연락받는 대상이다.
voice|The old files ------- to the archive last week.|were moved|moved by|have moved|were moving|파일은 옮겨지는 대상이다.
verbal|The manager encouraged us ------- questions.|to ask|asking|ask|asked|encourage 목적어 to부정사다.
verbal|Ms. Beck finished ------- the proposal at midnight.|writing|to write|write|wrote|finish는 동명사를 쓴다.
participle|The ------- meeting will be held online.|upcoming|upcome|upcomes|to upcoming|다가오는이라는 형용사다.
participle|The hotel ------- near the park is fully booked.|situated|situating|situate|situation|위치한이라는 과거분사다.
pronoun|The team achieved the goal on ------- own.|its|it|itself|it's|on its own 표현이다.
relative|The year ------- sales peaked was 2025.|in which|which in|what|whom|때를 나타내는 전치사+관계대명사다.
prep|The store is located ------- from the post office.|across|opposite of|against|over to|across from은 맞은편이라는 뜻이다.
prep|The fee can be paid ------- three installments.|in|on|at|by to|in installments는 분할이라는 뜻이다.
connect|------- the budget was tight, the event was a success.|Even though|Despite|In spite|Regardless|뒤에 절이 오는 양보 접속사다.
connect|Order now ------- you can receive it by Friday.|so that|because of|in spite of|despite|목적을 나타낸다.
`);
