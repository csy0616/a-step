/** 없는 주소와 서버 오류 */
const notFound = (req, res) => res.status(404).render('error', { title: '없는 페이지', message: '찾는 페이지가 없습니다.' });

const apiNotFound = (req, res) => res.status(404).json({ error: '없는 주소입니다.' });

// Express는 인자가 네 개인 함수를 오류 처리기로 본다.
function handleError(err, req, res, next) {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  const message = status >= 500 ? '서버에서 문제가 생겼습니다. 잠시 뒤에 다시 시도해 주세요.' : '요청을 처리할 수 없습니다.';
  if (req.path.startsWith('/api/')) return res.status(status).json({ error: message });
  return res.status(status).render('error', { title: '오류', message });
}

module.exports = { notFound, apiNotFound, handleError };
