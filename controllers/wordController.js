/** 단어장 */
const wordModel = require('../models/wordModel');

async function index(req, res) {
  const filter = ['all', 'wrong', 'mastered'].includes(req.query.filter) ? req.query.filter : 'all';
  const q = String(req.query.q ?? '').trim().slice(0, 50);
  res.render('words', { title: '단어장', words: await wordModel.search(req.user.id, { filter, text: q }), filter, q });
}

module.exports = { index };
