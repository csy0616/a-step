/** 사용자와 목표 */
const { query } = require('../db/connection');

const findById = async (id) => {
  const [user] = await query(
    `SELECT id, username, is_guest, plan_days, plan_start, daily_goal, use_timer, toeic_goal, toeic_now, opic_goal, goal_checks
     FROM users WHERE id = ?`, [id]);
  return user ?? null;
};

/** 로그인에 쓸 정보. 체험 계정은 비밀번호가 없어 뺀다. */
const findAccount = async (username) => {
  const [user] = await query('SELECT id, password_hash FROM users WHERE username = ? AND is_guest = FALSE', [username]);
  return user ?? null;
};

const create = async (username, hash) =>
  (await query('INSERT INTO users (username, password_hash) VALUES (?, ?)', [username, hash])).insertId;

const createGuest = async (username) =>
  (await query('INSERT INTO users (username, is_guest) VALUES (?, TRUE)', [username])).insertId;

/** 체험 계정을 회원으로 바꾼다. 기록은 그대로 남는다. */
const claimGuest = (id, username, hash) =>
  query('UPDATE users SET username = ?, password_hash = ?, is_guest = FALSE WHERE id = ?', [username, hash, id]);

const savePlan = (id, { days, start, dailyGoal, useTimer, toeic, toeicNow, opic }) => query(
  'UPDATE users SET plan_days = ?, plan_start = ?, daily_goal = ?, use_timer = ?, toeic_goal = ?, toeic_now = ?, opic_goal = ? WHERE id = ?',
  [days, start, dailyGoal, useTimer, toeic, toeicNow, opic, id]);

const saveGoalChecks = (id, checks) => query('UPDATE users SET goal_checks = ? WHERE id = ?', [checks, id]);

/** 학습 기록은 외래 키로 함께 지워진다. */
const remove = (id) => query('DELETE FROM users WHERE id = ?', [id]);

module.exports = { findById, findAccount, create, createGuest, claimGuest, savePlan, saveGoalChecks, remove };
