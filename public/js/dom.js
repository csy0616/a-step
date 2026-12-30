/** 작은 DOM 도우미. 글자는 항상 텍스트로 넣어 HTML로 해석되지 않는다. */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (name.startsWith('on')) el.addEventListener(name.slice(2), value);
    else if (name === 'class') el.className = value;
    else el.setAttribute(name, value === true ? '' : value);
  }
  el.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

const SVG = 'http://www.w3.org/2000/svg';
export function svg(tag, attrs, ...children) {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...children);
  return el;
}
export const sheep = (cls = '') => svg('svg', { class: `sheep-icon ${cls}`, 'aria-hidden': 'true' }, svg('use', { href: '#sheep' }));

/** 채점펜 표시: 맞으면 동그라미, 틀리면 빗금 */
export function penMark(correct) {
  const d = correct ? 'M44 9C30 1 8 5 5 21c-2 13 13 21 27 19s23-13 19-24C48 8 38 5 27 6' : 'M46 5L12 41';
  return svg('svg', { class: 'pen-mark', viewBox: '0 0 58 46', 'aria-hidden': 'true' }, svg('path', { d }));
}

export async function api(url, body) {
  const res = await fetch(url, body && {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  if (res.status === 401) { location.href = '/login'; throw new Error('로그인이 필요합니다.'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || '서버에 연결하지 못했습니다.');
  return data;
}

export const num = (n) => Number(n).toLocaleString('ko-KR');
