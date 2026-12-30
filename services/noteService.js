/**
 * 오답 노트.
 * 틀리면 저절로 들어오고, 두 번 이어서 맞히거나 직접 옮기면 정리된 것으로 본다.
 * 단어는 뜻 고르기에서 틀렸든 받아쓰기에서 틀렸든 한 줄로 모은다.
 */
const noteModel = require('../models/noteModel');
const { today } = require('./dateService');

const CLEAR_STREAK = 2;
const REASONS = { unknown: '몰랐다', confused: '헷갈렸다', careless: '실수했다', hurried: '시간에 쫓겼다' };
const RETRY_COUNT = 20;
const LIST_LIMIT = 60;

/** 채점 결과로 노트를 고친다. 맞힌 문제는 노트에 이미 있을 때만 건드린다. */
async function saveNotes(run, userId, graded, date) {
  for (const kind of ['word', 'question']) {
    // 한 묶음에 같은 단어가 여러 번 나오면 틀린 쪽을 남긴다.
    const last = new Map();
    for (const g of graded) if (g.kind === kind && (!last.has(g.id) || !g.correct)) last.set(g.id, g);
    if (!last.size) continue;
    const old = await noteModel.lock(run, userId, kind, [...last.keys()]);
    const changes = [];
    for (const [id, g] of last) {
      const note = old.get(id);
      if (!g.correct) changes.push([userId, kind, id, g.key, g.given, (note?.wrong_count ?? 0) + 1, 0, date, g.reason ?? note?.reason ?? null]);
      else if (note) changes.push([userId, kind, id, note.last_key, note.given, note.wrong_count, Math.min(note.streak + 1, 99), note.wrong_on, note.reason]);
    }
    if (changes.length) await noteModel.save(run, changes);
  }
}

/** 노트를 묶는 이름. 문법과 리딩은 푸는 순서로, 나머지는 문제 종류로 묶는다. */
function groupOf(resolved, labels) {
  if (resolved.kind === 'word') return { id: 'words', title: '단어' };
  if (resolved.guide) return { id: resolved.guide.type.id, title: resolved.guide.type.title };
  return { id: resolved.type, title: resolved.type === 'lesson' ? '관용어와 짝' : labels[resolved.type] };
}

/** 노트 전체를 읽어 문제 내용과 묶음을 붙인다. 콘텐츠에서 빠진 문제는 건너뛴다. */
async function allNotes(userId, find, labels) {
  const rows = await noteModel.all(userId);
  return rows.flatMap((note) => {
    const resolved = find(note.last_key);
    return resolved ? [{ ...note, isCleared: note.streak >= CLEAR_STREAK, resolved, group: groupOf(resolved, labels) }] : [];
  });
}

/** 화면에 보일 노트. group은 묶음 id, view는 open(정리할 것)이나 cleared(정리됨)이다. */
async function notebook(userId, find, labels, { group = '', view = 'open' } = {}) {
  const all = await allNotes(userId, find, labels);
  const inView = all.filter((n) => n.isCleared === (view === 'cleared'));
  const groups = new Map();
  for (const n of inView) groups.set(n.group.id, { ...n.group, count: (groups.get(n.group.id)?.count ?? 0) + 1 });
  const chosen = inView.filter((n) => !group || n.group.id === group);
  const reasons = Object.entries(REASONS).map(([id, name]) => ({ id, name, count: inView.filter((n) => n.reason === id).length }));
  return {
    notes: chosen.slice(0, LIST_LIMIT), total: chosen.length, reasons,
    open: all.filter((n) => !n.isCleared).length, cleared: all.filter((n) => n.isCleared).length,
    groups: [...groups.values()].sort((a, b) => b.count - a.count),
  };
}

/** 다시 풀 문제. 많이 틀린 것부터 낸다. */
async function retryKeys(userId, find, labels, group) {
  const open = (await allNotes(userId, find, labels)).filter((n) => !n.isCleared && (!group || n.group.id === group));
  return open.sort((a, b) => b.wrong_count - a.wrong_count || a.streak - b.streak).slice(0, RETRY_COUNT).map((n) => n.last_key);
}

/** 이유, 메모, 정리 여부를 고친다. 보낸 것만 바꾼다. */
async function editNote(userId, kind, id, { reason, memo, cleared }) {
  if (!await noteModel.exists(userId, kind, id)) return false;
  // 메모와 이유가 거의 동시에 올 수 있어, 읽은 값을 되쓰지 않고 바뀐 칸만 고친다.
  const changes = Object.fromEntries(Object.entries({
    reason, memo: memo === undefined ? undefined : memo.trim() || null, streak: cleared === undefined ? undefined : cleared ? CLEAR_STREAK : 0,
  }).filter(([, value]) => value !== undefined));
  if (Object.keys(changes).length) await noteModel.update(userId, kind, id, changes);
  return true;
}

const daysAgo = (date, now = today()) => {
  const n = Math.round((Date.parse(now) - Date.parse(date)) / 86400000);
  return n <= 0 ? '오늘' : n === 1 ? '어제' : `${n}일 전`;
};

module.exports = { REASONS, CLEAR_STREAK, saveNotes, notebook, retryKeys, editNote, daysAgo };
