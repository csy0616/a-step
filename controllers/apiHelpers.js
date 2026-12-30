/** 여러 컨트롤러가 함께 쓰는 요청 확인과 응답 모양 */
const noteService = require('../services/noteService');

/** 화면이 보낸 답안 목록. 형식이 틀리면 null */
function readAnswers(body) {
  if (!Array.isArray(body?.answers) || body.answers.length > 300) return null;
  const ok = body.answers.every((a) => a && typeof a.key === 'string'
    && (a.answer === null || (typeof a.answer === 'string' && a.answer.length <= 500))
    && (a.ms === undefined || Number.isFinite(a.ms))
    && (a.reason === undefined || Object.hasOwn(noteService.REASONS, a.reason)));
  return ok ? body.answers : null;
}

/** API 오류 응답 */
const bad = (res, error, status = 400) => res.status(status).json({ error });

/** 화면에 필요 없는 문제 원본은 응답에서 뺀다. */
const publicResults = (graded) => graded.map(({ item, ...rest }) => rest);

module.exports = { readAnswers, bad, publicResults };
