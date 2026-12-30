/** 오픽 빈출 문장 말하기: 고르기와 채점 */
const opicModel = require('../models/opicModel');
const { today } = require('./dateService');

const PER_ROUND = 10;

/** 브라우저와 서버가 같은 규칙으로 채점하도록 화면용 모듈을 함께 쓴다. */
const aligner = import('../public/js/align.mjs');

const pick = (userId, category) => opicModel.pickSentences(userId, category, today(), PER_ROUND);

/** @param {{id:number, heard?:string, self?:boolean}[]} answers heard는 인식된 말, self는 스스로 매긴 결과 */
async function grade(answers) {
  const { align, PASS_RATIO } = await aligner;
  const rows = await opicModel.sentences(answers.map((a) => a.id));
  const byId = new Map(rows.map((r) => [r.id, r.en]));
  return answers.filter((a) => byId.has(a.id)).map((a) => {
    const ratio = typeof a.heard === 'string' ? align(byId.get(a.id), a.heard).ratio : Number(a.self);
    return { key: `sentence:${a.id}`, kind: 'sentence', id: a.id, ratio, correct: ratio >= PASS_RATIO };
  });
}

const categories = (userId) => opicModel.sentenceCategories(userId, today());

module.exports = { pick, grade, categories };
