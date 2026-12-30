/** 게임 센터의 단계별 별 */
const { query } = require('../db/connection');

const stagesOf = (userId, game) => query('SELECT stage, stars FROM game_stages WHERE user_id = ? AND game = ?', [userId, game]);
const all = (userId) => query('SELECT game, stars FROM game_stages WHERE user_id = ?', [userId]);

/** 다시 해서 별이 적게 나와도 가장 좋았던 별을 남긴다. */
const save = (userId, game, stage, stars) => query(
  `INSERT INTO game_stages (user_id, game, stage, stars) VALUES (?, ?, ?, ?) AS new
     ON DUPLICATE KEY UPDATE stars = GREATEST(game_stages.stars, new.stars)`,
  [userId, game, stage, stars]);

module.exports = { stagesOf, all, save };
