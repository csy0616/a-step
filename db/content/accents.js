/**
 * 영국과 뉴질랜드 발음 듣기.
 *
 * 녹음은 모두 실제 사람이 읽은 VCTK Corpus 0.92(CC BY 4.0)이다. 음성 파일은
 * scripts/build-audio.py가 public/audio/accent에 "화자-문장번호.mp3" 이름으로 만든다.
 */
const SPEAKERS = {
  p335: { accent: 'nz', gender: 'F' },
  p257: { accent: 'uk', gender: 'F' },
  p228: { accent: 'uk', gender: 'F' },
  p258: { accent: 'uk', gender: 'M' },
  p232: { accent: 'uk', gender: 'M' },
  p294: { accent: 'us', gender: 'F' },
  p360: { accent: 'us', gender: 'M' },
  p374: { accent: 'au', gender: 'M' },
};

const ACCENTS = { nz: '뉴질랜드', uk: '영국', us: '미국', au: '호주' };

/** 네 나라 사람이 똑같이 읽은 문장. [문장번호, 영어, 우리말, 들을 곳] */
const SHARED = [
  ['002', 'Ask her to bring these things with her from the store.', '그녀에게 가게에서 이것들을 가져오라고 해 주세요.', 'Ask의 모음은 영국과 뉴질랜드에서 길고 깊은 "아"에 가깝다. her와 store 끝의 r은 미국에서만 또렷하다.'],
  ['004', 'We also need a small plastic snake and a big toy frog for the kids.', '아이들에게 줄 작은 플라스틱 뱀과 큰 장난감 개구리도 필요해요.', 'big과 kids의 짧은 i를 비교한다. 뉴질랜드에서는 힘을 뺀 "으"에 가깝게 들린다. frog의 o는 미국에서 "아"에 가깝다.'],
  ['005', 'She can scoop these things into three red bags, and we will go meet her Wednesday at the train station.', '그녀는 이것들을 빨간 가방 세 개에 담을 수 있고, 우리는 수요일에 기차역으로 그녀를 만나러 갈 거예요.', 'red bags를 비교한다. 뉴질랜드에서는 red가 "리드", bags가 "베그즈" 쪽으로 옮겨 간다.'],
  ['007', 'The rainbow is a division of white light into many beautiful colors.', '무지개는 흰빛이 여러 아름다운 색으로 나뉜 것이다.', 'beautiful의 t는 미국에서 ㄹ처럼 부드럽고, 영국에서는 또렷한 ㅌ에 가깝다.'],
  ['010', 'People look, but no one ever finds it.', '사람들은 찾아보지만 아무도 찾지 못한다.', '짧은 문장이라 끝을 어떻게 내리는지 비교하기 좋다. ever 끝의 r도 들어 본다.'],
  ['012', 'Throughout the centuries people have explained the rainbow in various ways.', '여러 세기에 걸쳐 사람들은 무지개를 다양하게 설명해 왔다.', 'centuries의 첫 모음은 뉴질랜드에서 "신"에 가깝게 올라간다.'],
  ['017', 'Others have tried to explain the phenomenon physically.', '다른 사람들은 그 현상을 물리적으로 설명하려 했다.', 'Others의 r이 사라지면 "아더즈"처럼 들린다.'],
  ['020', 'Many complicated ideas about the rainbow have been formed.', '무지개에 대해 복잡한 생각이 많이 생겨났다.', 'complicated의 t와 formed의 r을 미국 발음과 비교한다.'],
];

/** 나라별로 먼저 알아 둘 소리 규칙. [무엇이, 어떻게 들리나, 예] */
const RULES = {
  uk: [
    ['단어 끝의 r', '거의 소리 내지 않는다', 'car는 "카-", four는 "포-"'],
    ['ask, last의 a', '길고 깊은 "아"', 'ask는 "아-스크", last는 "라-스트"'],
    ['not, stop의 o', '입술을 둥글린 짧은 "오"', 'not은 "놋", stop은 "스톱"'],
    ['모음 사이의 t', '또렷한 ㅌ. ㄹ로 굴리지 않는다', 'water는 "워-터", better는 "베터"'],
    ['다른 이름', '낱말 자체가 다르다', 'lift(엘리베이터), car park(주차장), queue(줄)'],
    ['schedule', '"셰"로 시작하는 사람이 많다', '"셰줄"과 "스케줄"을 모두 알아 둔다'],
  ],
  nz: [
    ['pen의 짧은 e', '"이"에 가깝게 올라간다', 'pen은 "핀", desk는 "디스크"처럼'],
    ['bad의 짧은 a', '"에"에 가깝게 올라간다', 'bad는 "베드", back은 "벡"처럼'],
    ['fish의 짧은 i', '힘을 뺀 "으"에 가깝다', 'fish는 "프쉬", six는 "슥스"처럼'],
    ['air와 ear', '둘이 비슷해지는 사람이 많다', 'chair와 cheer는 앞뒤 문맥으로 구분한다'],
    ['단어 끝의 r', '영국처럼 거의 소리 내지 않는다', 'park는 "파-크"'],
    ['평서문의 끝', '올려 말하는 사람이 많다', '질문이 아니어도 끝이 올라갈 수 있다. 어순으로 판단한다'],
  ],
};

/** 빈칸 듣기. "문장번호|문장|정답|오답 3개|우리말" */
const parse = (speaker, text) => text.trim().split('\n').map((line) => {
  const [no, sentence, answer, wrong, ko] = line.split('|');
  return { speaker, no, sentence, answer, wrong: wrong.split(','), ko };
});

const CLIPS = [
  ...parse('p335', `
025|He was born in London of Scottish parents.|parents|presence,patents,pardons|그는 스코틀랜드인 부모에게서 런던에서 태어났다.
029|Frankly, it was worth the booking.|worth|worse,word,with|솔직히 예약할 가치가 있었다.
030|They tend to be easily influenced by others.|tend|tinned,tent,attend|그들은 남의 영향을 쉽게 받는 편이다.
036|Pupils and staff were sent home early.|sent|spent,set,seen|학생과 교직원은 일찍 집으로 보내졌다.
037|There were no proposals on the table.|table|title,cable,label|논의할 제안이 하나도 없었다.
038|Who does he think will win?|win|when,one,wind|그는 누가 이길 거라고 생각하나요?
039|He will emerge as a world leader.|emerge|merge,immerse,emigrate|그는 세계적 지도자로 떠오를 것이다.
050|But he just carried on anyway.|carried|cared,hurried,married|하지만 그는 그냥 계속했다.
056|I don't want to hear any excuses.|hear|hair,have,share|어떤 변명도 듣고 싶지 않다.
069|It is a family day out.|day|die,date,play|가족 나들이 날이다.
073|Seven people were later detained by police.|detained|retained,obtained,contained|일곱 명이 나중에 경찰에 구금되었다.
079|It plans to return to this field.|return|retire,refer,report|그곳은 이 분야로 돌아올 계획이다.
080|He said because people had invited him.|invited|united,ignited,excited|사람들이 그를 초대했기 때문이라고 말했다.
086|Hopefully, it will pay off for me.|pay|play,pie,stay|바라건대 내게 보람이 있을 것이다.
096|I would think they are just behind them.|behind|beyond,beside,between|그들이 바로 뒤에 있는 것 같다.
099|That is nearly four people every day.|nearly|newly,clearly,rarely|매일 거의 네 명꼴이다.
100|There are nine people here now.|nine|none,known,fine|지금 여기에 아홉 명이 있다.
102|This would not be my first choice.|first|fast,forced,fussed|이것은 내 첫 번째 선택이 아닐 것이다.
107|They receive a high profile in the media.|receive|release,relieve,review|그들은 언론에서 큰 주목을 받는다.
109|There will be plenty to keep them occupied.|plenty|twenty,planted,penalty|그들을 바쁘게 할 일이 많을 것이다.
119|Britain may now be forced to listen.|listen|lesson,lessen,loosen|영국은 이제 귀를 기울일 수밖에 없을지 모른다.
125|We represent a wide range of society.|wide|wade,white,weighed|우리는 사회의 폭넓은 층을 대표한다.
130|This is the high point of my career.|point|pint,paint,part|지금이 내 경력의 정점이다.
134|We are trying to clarify the issues.|clarify|classify,qualify,verify|우리는 쟁점을 분명히 하려 한다.
135|These awards will deliver improvements on the ground.|deliver|develop,believe,delay|이 지원금은 현장을 실제로 개선할 것이다.
145|It's too big a risk to take.|risk|rest,wrist,desk|감수하기에는 너무 큰 위험이다.
148|Drink and petrol prices remain untouched.|petrol|metal,patrol,pedal|주류와 휘발유 가격은 그대로다.
150|The pilot was making a visual approach.|pilot|parrot,private,pallet|조종사는 눈으로 보며 착륙 접근을 하고 있었다.
151|I'd say we should give it a week.|week|wick,walk,work|일주일은 줘 봐야 할 것 같다.
163|But the price has been very high.|price|prize,press,place|하지만 치른 대가가 매우 컸다.
164|I'm very surprised and obviously delighted.|surprised|supplied,revised,advised|매우 놀랐고 당연히 기쁘다.
178|Market research indicates that this is not feasible.|indicates|educates,dedicates,imitates|시장 조사에 따르면 이것은 실현하기 어렵다.
186|McCall is unlikely to change a winning team.|winning|wanting,running,warning|매콜은 이기고 있는 팀을 바꿀 것 같지 않다.
212|We are not ruling it out.|ruling|rolling,running,raining|우리는 그 가능성을 배제하지 않는다.
220|They will have to make changes.|changes|chances,charges,choices|그들은 변화를 주어야 할 것이다.
226|Both sides have to step back.|step|stop,slip,sit|양쪽 모두 한발 물러서야 한다.
230|It shows that painting is still relevant.|painting|pointing,printing,planting|그것은 그림이 여전히 의미 있다는 것을 보여 준다.
235|This is a big step up.|big|bag,beg,bug|이것은 큰 도약이다.
246|Tourism is a vital industry for Scotland.|vital|fatal,final,total|관광은 스코틀랜드에 매우 중요한 산업이다.
247|It needs to be sorted out by Easter.|sorted|started,stated,sought|부활절까지는 해결되어야 한다.
259|That was a bonus, but it was not the main objective.|main|mine,mean,man|그것은 덤이었지 주된 목표는 아니었다.
262|Intensive care has been very busy.|busy|easy,messy,bossy|중환자실은 매우 바빴다.`),
  ...parse('p232', `
036|But it may take some time to confirm the findings.|confirm|conform,inform,confer|하지만 결과를 확인하는 데 시간이 걸릴 수 있다.
042|You must always attempt to raise the bar.|raise|rise,race,erase|항상 기준을 높이려고 노력해야 한다.
062|The problems are a result of that shortfall.|result|resort,reserve,remark|그 문제들은 부족분에서 비롯된 결과이다.
068|It is like a river running by my home.|running|ruining,raining,turning|우리 집 옆을 흐르는 강과 같다.
075|The price cuts are really exciting.|cuts|costs,cats,carts|가격 인하는 정말 반갑다.
078|It is a job creation scheme.|scheme|scene,skim,theme|그것은 일자리 창출 사업이다.
085|It's all going to clear the debt.|clear|clean,claim,close|그것은 모두 빚을 갚는 데 들어간다.
098|I wish I had put on a brighter tie.|tie|toy,tea,tire|더 밝은 넥타이를 맬 걸 그랬다.
099|They were under a lot of pressure from the other clubs.|pressure|presence,pleasure,measure|그들은 다른 구단들로부터 많은 압박을 받았다.
103|We recognise the important role of golf in attracting visitors.|role|rule,row,road|우리는 방문객을 끄는 데 골프가 하는 중요한 역할을 인정한다.
107|While they went on holiday, we got the contract.|contract|contact,contrast,context|그들이 휴가를 간 사이 우리가 계약을 따냈다.
109|He plans to call for an aid package from Mr Macdonald.|plans|plants,planned,places|그는 맥도널드 씨에게 지원책을 요청할 계획이다.
123|An announcement on his replacement is expected within three weeks.|expected|accepted,inspected,respected|후임자 발표는 3주 안에 있을 예정이다.`),
  ...parse('p257', `
052|But the law is very clear on this.|law|low,lower,lot|하지만 이에 대해 법은 매우 분명하다.
053|For the meantime, though, the signs are good.|signs|science,sides,sites|그래도 당분간은 조짐이 좋다.
063|Have a look at our accounts.|accounts|accents,counts,amounts|저희 계좌 내역을 한번 보세요.
073|She died in hospital two hours later.|later|latter,letter,lighter|그녀는 두 시간 뒤 병원에서 숨졌다.
079|It is not long term, but I need time to recover.|recover|discover,record,recall|장기적인 것은 아니지만 회복할 시간이 필요하다.
083|He seems to be pleased with the picture.|picture|pitcher,feature,future|그는 그 그림이 마음에 드는 것 같다.
102|Tomorrow he will make a keynote speech on Europe.|speech|search,switch,speak|내일 그는 유럽에 관한 기조연설을 할 것이다.
107|They will want to perform well.|perform|reform,inform,conform|그들은 잘 해내고 싶을 것이다.
115|We do not expect any surplus.|expect|accept,inspect,respect|우리는 남는 것이 있으리라 예상하지 않는다.
117|It's not a new concept in jazz.|concept|contest,concert,context|재즈에서 새로운 개념은 아니다.
123|You can spend money on housing.|housing|hosting,hosing,hearing|주거에 돈을 쓸 수 있다.
132|The trial is funded solely by Edinburgh City Council.|trial|trail,tile,travel|그 시범 사업은 에든버러 시의회가 단독으로 지원한다.`),
  ...parse('p258', `
032|He took me on a tour of the wards.|tour|tower,tool,tier|그는 나에게 병동을 둘러보게 해 주었다.
055|Until recently, she worked as a recruitment consultant in London.|worked|walked,waited,watched|최근까지 그녀는 런던에서 채용 상담사로 일했다.
072|This is the way things should be handled.|handled|headed,hundred,handed|일은 이렇게 처리해야 한다.
075|However, we will obviously keep the matter under review.|matter|mother,meter,market|하지만 우리는 당연히 그 문제를 계속 검토할 것이다.
082|The city council is a major property owner in the area.|owner|honour,only,order|시의회는 그 지역의 주요 부동산 소유자이다.
090|The selection process is still at a very early stage.|stage|state,station,steak|선발 과정은 아직 매우 초기 단계이다.
116|It is a delight on every level.|level|lever,label,novel|모든 면에서 즐거움을 준다.
120|There will be no shortage of quality applicants.|shortage|storage,sausage,shortest|우수한 지원자가 부족하지는 않을 것이다.
129|The move has provoked a mixed response.|mixed|missed,fixed,masked|그 조치는 엇갈린 반응을 불러일으켰다.`),
  ...parse('p228', `
032|We must provide a long-term solution to tackle this attitude.|provide|divide,provoke,prevent|이런 태도를 다룰 장기적인 해결책을 마련해야 한다.
048|The Scottish Parliament is also looking at similar measures.|measures|members,pressures,messages|스코틀랜드 의회도 비슷한 조치를 살펴보고 있다.
050|Hopefully, it will be built by next year.|built|bought,belt,boiled|바라건대 내년까지는 지어질 것이다.
060|He will now seek to sell his shares in the club.|shares|chairs,shoes,shelves|그는 이제 구단 지분을 팔려고 할 것이다.
120|I don't want to use the term.|term|team,time,turn|그 용어는 쓰고 싶지 않다.
144|She hopes to study in Britain one day.|hopes|helps,holds,has|그녀는 언젠가 영국에서 공부하고 싶어 한다.
153|It is not just about pay.|pay|pie,play,pair|급여만의 문제가 아니다.
173|We have to sort it out ourselves.|sort|start,short,sold|우리가 스스로 해결해야 한다.
183|The hotel was now for sale.|sale|sell,scale,seal|그 호텔은 이제 매물로 나와 있었다.
199|The appeal tribunal will give its decision at a later date.|date|debt,gate,day|항소 재판소는 추후에 결정을 내릴 것이다.`),
];

module.exports = { SPEAKERS, ACCENTS, SHARED, RULES, CLIPS };
