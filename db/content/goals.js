/**
 * 목표 점수와 레벨마다 필요한 것.
 *
 * 토익 correct: 맞은 개수를 점수로 바꾸는 공식 표는 공개되지 않고 시험마다 달라진다.
 *   공개된 여러 환산표의 중간쯤을 잡은 어림값이다. [리스닝, 리딩]
 * 토익 attempt: 75분 안에 끝까지 읽고 풀 문제 수. 나머지는 찍는다. pace는 Part 5, 6의 문제당 초.
 * 공부 시간 HOURS: Oxford University Press의 TOEIC 교사용 안내서에 실린 표.
 * 오픽 레벨은 공식 기준이 숫자가 아니다. 길이와 개수는 연습 목표로 정한 값이다.
 */
const TOEIC = [
  { score: 600, correct: [64, 63], attempt: 78, pace: [25, 38], words: 200, speed: 100, first: ['word', 'verb', 'response'], focus: '품사 자리와 동사 형태만 정확해도 점수가 오르는 구간입니다. 어려운 Part 7은 찍고, 풀 문제를 정확히 풉니다.' },
  { score: 700, correct: [73, 74], attempt: 86, pace: [22, 35], words: 300, speed: 120, first: ['verbal', 'participle', 'link'], focus: '준동사, 분사, 접속사와 전치사를 해석 없이 가려내야 합니다. Part 7은 이중 지문 전까지 풀 시간을 남깁니다.' },
  { score: 800, correct: [81, 85], attempt: 94, pace: [20, 30], words: 420, speed: 140, first: ['relative', 'vocab', 'part6'], focus: '문법은 거의 틀리지 않아야 하고, 어휘와 문장 넣기에서 갈립니다. 리딩을 거의 다 읽어야 합니다.' },
  { score: 850, correct: [85, 89], attempt: 100, pace: [20, 30], words: 480, speed: 150, first: ['vocab', 'part7', 'talk'], focus: '리딩 100문제를 모두 풀어야 합니다. 추론과 연계 문제에서 시간을 잃지 않는 연습이 먼저입니다.' },
  { score: 900, correct: [89, 92], attempt: 100, pace: [18, 28], words: 520, speed: 160, first: ['part7', 'talk', 'accent'], focus: '파트마다 한두 문제만 틀릴 수 있습니다. 영국과 호주 발음, 연계 문제처럼 약한 곳 하나가 점수를 정합니다.' },
  { score: 950, correct: [92, 95], attempt: 100, pace: [17, 25], words: 560, speed: 180, first: ['compare', 'part7', 'accent'], focus: '실수를 없애는 구간입니다. 드물게 나오는 도치와 가정법, 어려운 어휘까지 빠짐없이 봅니다.' },
];

const HOURS = {
  to: [350, 450, 550, 650, 750, 850, 950],
  from: {
    250: [200, 425, 700, 950, 1150, 1450, 1750], 350: [0, 225, 450, 700, 950, 1225, 1550], 450: [0, 0, 225, 450, 700, 975, 1300],
    550: [0, 0, 0, 225, 450, 725, 1050], 650: [0, 0, 0, 0, 225, 500, 825], 750: [0, 0, 0, 0, 0, 275, 600], 850: [0, 0, 0, 0, 0, 0, 325],
  },
};

/** 고를 수 있는 지금 점수. 표의 첫 줄이 250점이다. */
const NOW_SCORES = [250, 350, 450, 550, 650, 750, 850];

/**
 * 감각마다 어떤 문제로 재는지. types는 유형별 푸는 순서의 id, sections는 문제 종류이다.
 * area는 필요한 정답률을 가져올 영역이다.
 */
const SKILLS = [
  { id: 'word', area: 'reading', name: '품사와 문장 형식', what: '빈칸 앞뒤만 보고 어떤 품사인지 고르기', types: ['word', 'form'], href: '/drill/lesson?tag=skillword' },
  { id: 'verb', area: 'reading', name: '수 일치, 시제, 태', what: '주어, 시간 표현, 목적어를 차례로 보기', types: ['verb', 'agree', 'tense', 'voice'], href: '/drill/lesson?tag=skillverb' },
  { id: 'noun', area: 'reading', name: '명사와 대명사', what: '셀 수 있는지, 어떤 격인지 고르기', types: ['noun', 'pronoun'], href: '/drill/lesson?tag=skillnoun' },
  { id: 'verbal', area: 'reading', name: 'to부정사와 동명사', what: '앞 단어만 보고 to와 -ing 고르기', types: ['verbal'], href: '/drill/lesson?tag=skillverbal' },
  { id: 'participle', area: 'reading', name: '분사', what: '하는 쪽인지 당하는 쪽인지 고르기', types: ['participle'], href: '/drill/lesson?tag=skillparticiple' },
  { id: 'link', area: 'reading', name: '접속사, 전치사, 명사절', what: '뒤가 절인지 명사인지 보기', types: ['connect', 'clause', 'pair', 'prep'], href: '/drill/lesson?tag=skilllink' },
  { id: 'relative', area: 'reading', name: '관계사', what: '앞 명사와 뒤 빈자리 보기', types: ['relative'], href: '/drill/lesson?tag=skillrelative' },
  { id: 'compare', area: 'reading', name: '비교와 가정법', what: 'than, as, if절의 짝 맞추기', types: ['compare', 'condition'], href: '/drill/lesson?tag=skillcompare' },
  { id: 'vocab', area: 'reading', name: '어휘와 짝 표현', what: '함께 다니는 단어 떠올리기', types: ['vocab'], href: '/drill/lesson?tag=skillvocab' },
  { id: 'part6', area: 'reading', name: 'Part 6 흐름', what: '앞뒤 문장을 이어 연결어와 문장 넣기', sections: ['part6'], href: '/reading/p6' },
  { id: 'part7', area: 'reading', name: 'Part 7 찾아 읽기', what: '질문에 맞는 자리를 바로 찾기', sections: ['part7'], href: '/reading/p7' },
  { id: 'response', area: 'listening', name: '짧은 질문에 답하기', what: '의문사와 돌려 말하는 대답 알아듣기', sections: ['response', 'part2'], href: '/drill/ear' },
  { id: 'talk', area: 'listening', name: '대화와 담화', what: '긴 말에서 질문의 답 잡기', sections: ['talk', 'part3', 'part4'], href: '/drill/part4' },
  { id: 'accent', area: 'listening', name: '영국과 뉴질랜드 발음', what: '나라가 달라도 같은 단어로 듣기', sections: ['accent'], href: '/drill/accent' },
];

const OPIC = [
  {
    level: 'IM1', seconds: 30, firstMs: 5000, linkers: 2, sentences: 40, frames: ['describe', 'routine'],
    focus: '익숙한 주제를 현재 시제 문장 몇 개로 말할 수 있으면 됩니다. 외운 문장을 내 이야기로 바꾸는 연습부터 합니다.',
    checks: ['present', 'basic'],
  },
  {
    level: 'IM2', seconds: 45, firstMs: 4000, linkers: 3, sentences: 60, frames: ['describe', 'routine', 'story'],
    focus: '문장을 끊기지 않게 이어 말하고, 지난 경험도 짧게 말합니다.',
    checks: ['present', 'basic', 'past'],
  },
  {
    level: 'IM3', seconds: 60, firstMs: 4000, linkers: 4, sentences: 80, frames: ['describe', 'routine', 'story', 'ask'],
    focus: '문장 여러 개를 연결어로 묶고, 롤플레이에서 질문을 만들어 냅니다.',
    checks: ['basic', 'past', 'ask'],
  },
  {
    level: 'IH', seconds: 80, firstMs: 3000, linkers: 5, sentences: 100, frames: ['describe', 'routine', 'story', 'compare', 'ask', 'solve'],
    focus: '지난 일을 처음부터 끝까지 이야기하고, 롤플레이의 돌발 상황을 풀어냅니다. 과거 시제가 대부분 맞아야 합니다.',
    checks: ['past', 'ask', 'solve', 'paragraph'],
  },
  {
    level: 'AL', seconds: 100, firstMs: 3000, linkers: 6, sentences: 120, frames: ['describe', 'routine', 'story', 'compare', 'opinion', 'ask', 'solve'],
    focus: '과거, 현재, 미래를 섞어도 시제가 흔들리지 않고, 문단처럼 짜임새 있게 말합니다. 변화 비교와 의견까지 다룹니다.',
    checks: ['past', 'solve', 'paragraph', 'tenses', 'detail'],
  },
];

/** 사이트가 잴 수 없어 스스로 표시하는 것 */
const CHECKS = {
  present: '주어와 동사가 있는 완전한 문장으로 말한다',
  basic: '내 집, 하루, 취미를 외우지 않고 말할 수 있다',
  past: '지난 일을 말할 때 동사를 과거형으로 바꾼다',
  ask: '롤플레이에서 질문 세 개를 바로 만든다',
  solve: '문제를 설명하고 해결 방법 두 가지를 제안한다',
  paragraph: '시작, 자세한 이야기, 마무리를 갖춰 말한다',
  tenses: '과거와 현재와 미래를 섞어도 시제가 흔들리지 않는다',
  detail: '느낌, 이유, 대화 내용을 넣어 자세히 말한다',
};

module.exports = { TOEIC, HOURS, NOW_SCORES, SKILLS, OPIC, CHECKS };
