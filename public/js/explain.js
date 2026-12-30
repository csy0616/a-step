/** 자세한 풀이. 양치기, 시험 결과, 리딩 결과가 함께 쓴다. */
import { h } from './dom.js';

const row = (name, ...content) => [h('dt', {}, name), h('dd', {}, ...content)];

/** 무엇을 묻고 어떻게 낚는지, 다른 보기는 왜 안 되는지. shown은 화면에 나온 보기, given은 내가 고른 답이다. */
function guideView({ asks, bait, notes, type }, shown, given) {
  const visible = shown ? notes.filter(([choice]) => shown.includes(choice)) : notes;
  return h('div', { class: 'guide' },
    h('dl', {},
      ...(asks ? row('묻는 것', asks) : []),
      ...(bait ? row('낚는 방법', bait) : []),
      ...(visible.length ? row('다른 보기', h('ul', {}, visible.map(([choice, note]) => h('li', { class: choice === given ? 'mine' : null },
        h('b', { class: 'en', lang: 'en' }, choice), ` ${note}`, choice === given ? h('span', { class: 'text-red' }, ' (내 답)') : null)))) : [])),
    h('details', {}, h('summary', {}, `${type.title} 문제 푸는 순서`),
      h('ol', {}, type.steps.map((s) => h('li', {}, s))),
      h('a', { href: `/learn/types/${type.id}` }, '이게 나오면 이것, 규칙까지 보기')));
}

/** 맞힌 문제는 핵심만 보여 주고 나머지는 접어 둔다. */
export function details(item, { correct = false, given = null } = {}) {
  const guide = item.guide ? guideView(item.guide, item.choices, given) : null;
  return [
    item.explanation ? h('p', { class: item.guide ? 'clue' : null }, item.explanation) : null,
    item.example ? h('p', { class: 'en', lang: 'en' }, item.example.en) : null,
    item.example ? h('p', { class: 'text-soft' }, item.example.ko) : null,
    guide && correct ? h('details', {}, h('summary', {}, '자세한 풀이 보기'), guide) : guide,
    item.script ? h('details', {}, h('summary', {}, item.script.title),
      ...item.script.lines.map((text) => h('p', { class: 'en', lang: 'en' }, text)),
      ...item.script.ko.split('\n').map((t) => h('p', { class: 'text-soft' }, t))) : null,
  ].filter(Boolean);
}

export const REASONS = [['unknown', '몰랐다'], ['confused', '헷갈렸다'], ['careless', '실수했다'], ['hurried', '시간에 쫓겼다']];

/** 하나만 고르는 버튼 묶음 */
export const segment = (label, options, current, pick) => h('div', { class: 'segment', role: 'group', 'aria-label': label },
  options.map(([value, name]) => h('button', {
    type: 'button', 'aria-pressed': String(value === current),
    onclick(e) {
      e.currentTarget.parentElement.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      pick(value);
    },
  }, name)));
