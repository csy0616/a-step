import { h } from './dom.js';

const COLUMNS = /\S {3,}\S/;

/** 여러 칸을 띄워 쓴 줄(시간표, 청구서)은 표로 바꾼다. */
function table(lines) {
  return h('table', { class: 'doc-table' }, h('tbody', {}, lines.map((line) =>
    h('tr', {}, line.trim().split(/ {2,}/).map((cell) => h('td', {}, cell))))));
}

/** 지문을 시험지처럼 그린다. active는 지금 푸는 빈칸 번호 */
export function passageView(docs, active = 0) {
  return h('div', { class: 'passage', lang: 'en' }, docs.map((doc) => {
    const blocks = [];
    let rows = [];
    const flush = () => { if (rows.length) blocks.push(table(rows)); rows = []; };
    for (const line of doc.text.split('\n')) {
      if (COLUMNS.test(line)) { rows.push(line); continue; }
      flush();
      const parts = line.split(/(\(-- \d --\))/).map((part) => {
        const blank = part.match(/^\(-- (\d) --\)$/);
        return blank ? h('span', { class: `blank ${Number(blank[1]) === active ? 'active' : ''}` }, `(${blank[1]})`) : part;
      });
      blocks.push(h('p', { class: line ? '' : 'gap' }, parts));
    }
    flush();
    return h('article', { class: 'doc' }, h('p', { class: 'doc-kind', lang: 'ko' }, doc.kind), blocks);
  }));
}
export const blankNumber = (prompt) => Number(prompt.match(/^빈칸 \((\d)\)/)?.[1] ?? 0);
