/** 단어장 */
const { query } = require('../db/connection');

const inSet = (unitNo, setNo) => query('SELECT * FROM words WHERE unit_no = ? AND set_no = ? ORDER BY id', [unitNo, setNo]);

/** filter는 all, wrong(틀린 적 있음), mastered(외움)이고 text는 영어나 뜻의 일부이다. */
function search(userId, { filter, text }) {
  const where = [];
  const params = [userId];
  if (filter === 'wrong') where.push('r.wrong_count > 0');
  if (filter === 'mastered') where.push('r.box >= 3');
  if (text) {
    const like = `%${text.replace(/[\\%_]/g, '\\$&')}%`;
    where.push('(w.term LIKE ? OR w.meaning LIKE ?)');
    params.push(like, like);
  }
  return query(
    `SELECT w.*, r.box, r.wrong_count FROM words w
     LEFT JOIN word_reviews r ON r.word_id = w.id AND r.user_id = ?
     ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
     ORDER BY ${filter === 'wrong' ? 'r.wrong_count DESC, w.id' : 'w.id'}`, params);
}

module.exports = { inSet, search };
