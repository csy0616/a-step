/** 오픽: 단원별 말하기, 빈출 문장, 답변 만들기 */
const { query } = require('../db/connection');

// 단원별 말하기 -------------------------------------------------------------

const topic = async (unitNo) => (await query('SELECT * FROM opic_topics WHERE unit_no = ?', [unitNo]))[0];

const prompts = (unitNo, userId) => query(
  `SELECT p.*, (SELECT MAX(seconds) FROM speaking_logs l WHERE l.prompt_id = p.id AND l.user_id = ?) AS best_seconds
       FROM opic_prompts p WHERE unit_no = ? ORDER BY id`, [userId, unitNo]);

const prompt = async (id) => (await query('SELECT id, unit_no FROM opic_prompts WHERE id = ?', [id]))[0];

const saveSpeaking = (userId, promptId, seconds, transcript) => query(
  'INSERT INTO speaking_logs (user_id, prompt_id, seconds, transcript) VALUES (?, ?, ?, ?)', [userId, promptId, seconds, transcript]);

/** 단원의 질문 가운데 minSeconds 이상 답한 것의 수 */
const spokenCount = async (userId, unitNo, minSeconds) => {
  const [{ done }] = await query(
    `SELECT COUNT(DISTINCT l.prompt_id) AS done FROM speaking_logs l JOIN opic_prompts p ON p.id = l.prompt_id
     WHERE l.user_id = ? AND p.unit_no = ? AND l.seconds >= ?`, [userId, unitNo, minSeconds]);
  const [{ total }] = await query('SELECT COUNT(*) AS total FROM opic_prompts WHERE unit_no = ?', [unitNo]);
  return { done, total };
};

const allPrompts = () => query('SELECT * FROM opic_prompts ORDER BY id');
const allAnswerQuestions = () => query('SELECT * FROM answer_questions ORDER BY id');

// 빈출 문장 ----------------------------------------------------------------

/** 다시 볼 때가 된 문장, 처음 보는 문장, 나머지 순서로 고른다. */
const pickSentences = (userId, category, date, limit) => query(
  `SELECT s.id, s.title, s.en, s.ko FROM opic_sentences s
   LEFT JOIN sentence_reviews r ON r.sentence_id = s.id AND r.user_id = ?
   WHERE ? IS NULL OR s.category = ?
   ORDER BY CASE WHEN r.due_on <= ? THEN 0 WHEN r.sentence_id IS NULL THEN 1 ELSE 2 END, RAND() LIMIT ?`,
  [userId, category, category, date, limit]);

const sentences = (ids) => query('SELECT id, en FROM opic_sentences WHERE id IN (?)', [ids]);

/** 묶음별로 몇 문장을 말할 수 있는지 */
const sentenceCategories = (userId, date) => query(
  `SELECT s.category, MIN(s.title) AS title, MIN(s.use_when) AS use_when, COUNT(*) AS total,
          SUM(COALESCE(r.box, 0) >= 1) AS spoken, SUM(COALESCE(r.due_on <= ?, 0)) AS due
   FROM opic_sentences s LEFT JOIN sentence_reviews r ON r.sentence_id = s.id AND r.user_id = ?
   GROUP BY s.category ORDER BY s.category`, [date, userId]);

// 답변 만들기 ---------------------------------------------------------------

const answerQuestions = (frame, userId) => query(
  `SELECT q.*, (SELECT MAX(level) FROM answer_logs l WHERE l.question_id = q.id AND l.user_id = ?) AS best_level
   FROM answer_questions q WHERE q.frame = ? ORDER BY q.id`, [userId, frame]);

const answerFrames = () => query('SELECT id, frame FROM answer_questions');

const answerQuestion = async (id) => (await query('SELECT id FROM answer_questions WHERE id = ?', [id]))[0];

const lastAnswer = async (userId, questionId) => (await query(
  'SELECT level, seconds, first_ms, words, linkers FROM answer_logs WHERE user_id = ? AND question_id = ? ORDER BY id DESC LIMIT 1',
  [userId, questionId]))[0] ?? null;

const saveAnswer = (userId, questionId, { level, seconds, firstMs, words, linkers }) => query(
  'INSERT INTO answer_logs (user_id, question_id, level, seconds, first_ms, words, linkers) VALUES (?, ?, ?, ?, ?, ?, ?)',
  [userId, questionId, level, seconds, firstMs, words, linkers]);

const recentAnswers = (userId) => query('SELECT seconds, first_ms, linkers FROM answer_logs WHERE user_id = ? ORDER BY id DESC LIMIT 20', [userId]);

const answerLevels = (userId) => query('SELECT question_id, level FROM answer_logs WHERE user_id = ?', [userId]);

module.exports = {
  topic, prompts, prompt, saveSpeaking, spokenCount, pickSentences, sentences, sentenceCategories,
  answerQuestions, allPrompts, allAnswerQuestions, answerFrames, answerQuestion, lastAnswer, saveAnswer, recentAnswers, answerLevels,
};
