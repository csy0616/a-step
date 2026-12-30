/** 오답 노트. kind는 word나 question이다. */
const { query } = require('../db/connection');

const all = (userId) => query('SELECT * FROM wrong_notes WHERE user_id = ? ORDER BY wrong_on DESC, wrong_count DESC, item_id', [userId]);

const exists = async (userId, kind, id) =>
  (await query('SELECT item_id FROM wrong_notes WHERE user_id = ? AND kind = ? AND item_id = ?', [userId, kind, id])).length > 0;

/** changes에 있는 칸만 고친다. 칸 이름은 이 파일을 부르는 코드에서만 정한다. */
const update = (userId, kind, id, changes) => {
  const columns = Object.keys(changes);
  return query(`UPDATE wrong_notes SET ${columns.map((c) => `${c} = ?`).join(', ')} WHERE user_id = ? AND kind = ? AND item_id = ?`,
    [...Object.values(changes), userId, kind, id]);
};

/** 아래 둘은 한 트랜잭션 안에서 쓴다. run은 그 트랜잭션의 query이다. */
const lock = async (run, userId, kind, ids) => {
  const rows = await run('SELECT * FROM wrong_notes WHERE user_id = ? AND kind = ? AND item_id IN (?) FOR UPDATE', [userId, kind, ids]);
  return new Map(rows.map((r) => [r.item_id, r]));
};

const save = (run, rows) => run(
  `INSERT INTO wrong_notes (user_id, kind, item_id, last_key, given, wrong_count, streak, wrong_on, reason) VALUES ? AS new
       ON DUPLICATE KEY UPDATE last_key = new.last_key, given = new.given, wrong_count = new.wrong_count,
         streak = new.streak, wrong_on = new.wrong_on, reason = new.reason`, [rows]);

module.exports = { all, exists, update, lock, save };
