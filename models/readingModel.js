/** 리딩 문제마다 걸린 시간 */
const { query } = require('../db/connection');

/** rows는 [사용자, 문제, 파트, 정답 여부, 밀리초]의 목록 */
const saveLogs = (rows) => query('INSERT INTO reading_logs (user_id, question_id, part, correct, ms) VALUES ?', [rows]);

const recentIds = async (userId) => new Set(
  (await query('SELECT question_id AS id FROM reading_logs WHERE user_id = ? ORDER BY id DESC LIMIT 150', [userId])).map((r) => r.id));

const logs = (userId, limit) => query(
  `SELECT l.part, l.correct, l.ms, q.tag FROM reading_logs l JOIN questions q ON q.id = l.question_id
     WHERE l.user_id = ? ORDER BY l.id DESC LIMIT ?`, [userId, limit]);

module.exports = { saveLogs, recentIds, logs };
