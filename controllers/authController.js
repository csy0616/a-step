/** 가입, 로그인, 체험, 탈퇴 */
const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');

// 없는 아이디도 같은 시간을 들여 비교해 아이디 존재 여부가 드러나지 않게 한다.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 10);

function startSession(req, res, userId, to) {
  // 로그인할 때 세션 id를 새로 만들어 세션 고정 공격을 막는다.
  req.session.regenerate((err) => {
    if (err) throw err;
    req.session.userId = userId;
    req.session.save(() => res.redirect(to));
  });
}

const form = (res, page, status = 200, extra = {}) =>
  res.status(status).render('auth', { title: page === 'login' ? '로그인' : '회원가입', page, error: null, username: '', ...extra });

const loginPage = (req, res) => (req.user ? res.redirect('/today') : form(res, 'login'));
const signupPage = (req, res) => (req.user ? res.redirect('/today') : form(res, 'signup'));

async function signup(req, res) {
  const username = String(req.body.username ?? '').trim();
  const password = String(req.body.password ?? '');
  const fail = (error) => form(res, 'signup', 400, { error, username });
  if (!/^[A-Za-z0-9_]{4,20}$/.test(username)) return fail('아이디는 영문, 숫자, 밑줄로 4~20자를 써 주세요.');
  if (password.length < 8 || Buffer.byteLength(password) > 72) return fail('비밀번호는 8자 이상 72자 이하로 써 주세요.');
  const hash = await bcrypt.hash(password, 10);
  try {
    if (req.user?.is_guest) {
      // 체험하던 기록을 그대로 이어받는다.
      await userModel.claimGuest(req.user.id, username, hash);
      return startSession(req, res, req.user.id, '/today');
    }
    return startSession(req, res, await userModel.create(username, hash), '/plan');
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return fail('이미 있는 아이디입니다. 다른 아이디를 써 주세요.');
    throw err;
  }
}

async function login(req, res) {
  const username = String(req.body.username ?? '').trim();
  const user = await userModel.findAccount(username);
  const ok = await bcrypt.compare(String(req.body.password ?? ''), user?.password_hash ?? DUMMY_HASH);
  if (!user || !ok) return form(res, 'login', 401, { error: '아이디나 비밀번호가 맞지 않습니다.', username });
  return startSession(req, res, user.id, '/today');
}

async function guest(req, res) {
  if (req.user) return res.redirect('/today');
  const username = `guest_${crypto.randomBytes(8).toString('hex')}`;
  return startSession(req, res, await userModel.createGuest(username), '/plan');
}

/** 로그아웃과 탈퇴 뒤에 세션을 없애고 첫 화면으로 보낸다. */
function endSession(req, res) {
  req.session.destroy(() => {
    res.clearCookie('sid');
    res.redirect('/');
  });
}

async function deleteAccount(req, res) {
  await userModel.remove(req.user.id);
  endSession(req, res);
}

module.exports = { loginPage, signupPage, signup, login, guest, logout: endSession, deleteAccount };
