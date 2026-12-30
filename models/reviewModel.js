/** 간격 반복 복습 상자. kind는 word, question, sentence이다. */
const { query } = require('../db/connection');

const TABLES = {
  word: { table: 'word_reviews', column: 'word_id' },
  question: { table: 'question_reviews', column: 'question_id' },
  sentence: { table: 'sentence_reviews', column: 'sentence_id' },
};
const KINDS = Object.keys(TABLES);

/** 풀어 본 것과 지금 상자 */
const boxes = (kind, userId) => {
  const { table, column } = TABLES[kind];
  return query(`SELECT ${column} AS id, box FROM ${table} WHERE user_id = ?`, [userId]);
};

/** 마지막에 틀린 것 */
const weakIds = async (kind, userId) => {
  const { table, column } = TABLES[kind];
  const rows = await query(`SELECT ${column} AS id FROM ${table} WHERE user_id = ? AND box = 0`, [userId]);
  return new Set(rows.map((r) => r.id));
};

/** 복습할 때가 된 것을 오래된 순서로 */
const due = (kind, userId, date, limit) => {
  const { table, column } = TABLES[kind];
  return query(
    `SELECT ${column} AS id, box, due_on FROM ${table} WHERE user_id = ? AND due_on <= ? ORDER BY due_on, box LIMIT ?`,
    [userId, date, limit]);
};

const counts = async (userId, date, masteredBox) => {
  const [row] = await query(
    `SELECT (SELECT COUNT(*) FROM word_reviews WHERE user_id = ? AND due_on <= ?)
          + (SELECT COUNT(*) FROM question_reviews WHERE user_id = ? AND due_on <= ?) AS due,
            (SELECT COUNT(*) FROM word_reviews WHERE user_id = ? AND box >= ?) AS mastered`,
    [userId, date, userId, date, userId, masteredBox]);
  return { due: Number(row.due), mastered: Number(row.mastered) };
};

/** 아래 둘은 한 트랜잭션 안에서 쓴다. run은 그 트랜잭션의 query이다. */
const lock = async (run, kind, userId, ids) => {
  const { table, column } = TABLES[kind];
  const rows = await run(`SELECT * FROM ${table} WHERE user_id = ? AND ${column} IN (?) FOR UPDATE`, [userId, ids]);
  return new Map(rows.map((r) => [r[column], r]));
};

/** rows는 [사용자, 항목, 상자, 다음 날짜, 틀린 횟수]의 목록 */
const save = (run, kind, rows) => {
  const { table, column } = TABLES[kind];
  return run(
    `INSERT INTO ${table} (user_id, ${column}, box, due_on, wrong_count) VALUES ? AS new
     ON DUPLICATE KEY UPDATE box = new.box, due_on = new.due_on, wrong_count = new.wrong_count`,
    [rows]);
};

module.exports = { KINDS, boxes, weakIds, due, counts, lock, save };
