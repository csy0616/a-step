/** 오답 노트 */
const noteService = require('../services/noteService');
const { loadBank, resolve, TYPE_LABELS } = require('../services/questionService');
const { bad } = require('./apiHelpers');

async function index(req, res) {
  const data = await loadBank();
  const view = req.query.view === 'cleared' ? 'cleared' : 'open';
  const group = typeof req.query.group === 'string' ? req.query.group.slice(0, 20) : '';
  const book = await noteService.notebook(req.user.id, (key) => resolve(key, data), TYPE_LABELS, { group, view });
  res.render('notes', { title: '오답 노트', ...book, view, group, REASONS: noteService.REASONS, daysAgo: noteService.daysAgo });
}

async function edit(req, res) {
  const { kind, id } = req.params;
  const { reason, memo, cleared } = req.body ?? {};
  const ok = ['word', 'question'].includes(kind)
    && (reason === undefined || reason === null || (typeof reason === 'string' && Object.hasOwn(noteService.REASONS, reason)))
    && (memo === undefined || (typeof memo === 'string' && memo.length <= 300))
    && (cleared === undefined || typeof cleared === 'boolean');
  if (!ok) return bad(res, '오답 노트에 적을 내용이 올바르지 않습니다. 메모는 300자까지 쓸 수 있습니다.');
  const saved = await noteService.editNote(req.user.id, kind, Number(id) || 0, { reason, memo, cleared });
  return saved ? res.json({ saved: true }) : bad(res, '오답 노트에 없는 문제입니다.', 404);
}

module.exports = { index, edit };
