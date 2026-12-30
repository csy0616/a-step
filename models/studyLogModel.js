/** 아침 루틴과 모의고사 기록 */
const { query } = require('../db/connection');

const routineSince = (userId, day) => query(
  'SELECT day, step, correct, total FROM routine_logs WHERE user_id = ? AND day >= ? ORDER BY day', [userId, day]);

/** 같은 날 다시 하면 더 잘한 점수를 남긴다. */
const saveRoutine = (userId, day, step, correct, total) => query(
  `INSERT INTO routine_logs (user_id, day, step, correct, total) VALUES (?, ?, ?, ?, ?) AS new
   ON DUPLICATE KEY UPDATE correct = GREATEST(routine_logs.correct, new.correct), total = new.total`,
  [userId, day, step, correct, total]);

const recentMocks = (userId) => query('SELECT * FROM mock_logs WHERE user_id = ? ORDER BY id DESC LIMIT 10', [userId]);

const saveMock = (userId, day, kind, correct, total, seconds) => query(
  'INSERT INTO mock_logs (user_id, day, kind, correct, total, seconds) VALUES (?, ?, ?, ?, ?, ?)',
  [userId, day, kind, correct, total, seconds]);

module.exports = { routineSince, saveRoutine, recentMocks, saveMock };
