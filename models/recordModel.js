/** 하루 통계, 게임 최고 기록, 단계 시험 결과 */
const { query } = require('../db/connection');

const answeredOn = async (userId, date) => {
  const [row] = await query('SELECT answered FROM daily_stats WHERE user_id = ? AND stat_date = ?', [userId, date]);
  return row?.answered ?? 0;
};

const days = (userId) => query('SELECT * FROM daily_stats WHERE user_id = ? ORDER BY stat_date DESC', [userId]);

/** 오늘 누적에 이번 점수를 더한다. run은 트랜잭션의 query이다. */
const addToDay = (run, userId, date, score) => run(
  `INSERT INTO daily_stats (user_id, stat_date, answered, correct, xp, best_combo)
       VALUES (?, ?, ?, ?, ?, ?) AS new
       ON DUPLICATE KEY UPDATE answered = daily_stats.answered + new.answered,
         correct = daily_stats.correct + new.correct, xp = daily_stats.xp + new.xp,
         best_combo = GREATEST(daily_stats.best_combo, new.best_combo)`,
  [userId, date, score.answered, score.correct, score.points, score.bestCombo]);

/** 모드마다 최고 기록: { sprint: 1200, steps: 160 } */
const games = async (userId) => Object.fromEntries(
  (await query('SELECT mode, best_score FROM game_records WHERE user_id = ?', [userId])).map((r) => [r.mode, r.best_score]));

/** 짝맞추기는 걸린 시간이 기록이라 작을수록 좋다. */
const saveGame = (userId, mode, score) => {
  const better = mode === 'match' ? 'LEAST' : 'GREATEST';
  return query(
    `INSERT INTO game_records (user_id, mode, best_score) VALUES (?, ?, ?) AS new
     ON DUPLICATE KEY UPDATE best_score = ${better}(game_records.best_score, new.best_score), plays = plays + 1`,
    [userId, mode, score]);
};

const stages = (userId) => query('SELECT * FROM stage_results WHERE user_id = ?', [userId]);

/** 한번 통과한 날짜는 다시 봐도 바뀌지 않는다. */
const saveStage = (userId, unitNo, stage, score, total, passedOn) => query(
  `INSERT INTO stage_results (user_id, unit_no, stage, best_score, total, passed_on)
     VALUES (?, ?, ?, ?, ?, ?) AS new
     ON DUPLICATE KEY UPDATE best_score = GREATEST(stage_results.best_score, new.best_score),
       tries = tries + 1, passed_on = COALESCE(stage_results.passed_on, new.passed_on)`,
  [userId, unitNo, stage, score, total, passedOn]);

module.exports = { answeredOn, days, addToDay, games, saveGame, stages, saveStage };
