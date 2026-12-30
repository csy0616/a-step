const { Store } = require('express-session');
const { query } = require('../db/connection');

const DEFAULT_TTL_MS = 1000 * 60 * 60 * 24 * 14;

/** 세션을 MySQL에 저장한다. 서버를 다시 켜도 로그인이 풀리지 않는다. */
class MySQLSessionStore extends Store {
  constructor() {
    super();
    this.cleaner = setInterval(() => {
      query('DELETE FROM sessions WHERE expires_at < UTC_TIMESTAMP()').catch(() => {});
    }, 1000 * 60 * 30);
    this.cleaner.unref();
  }

  get(sid, done) {
    query('SELECT data FROM sessions WHERE sid = ? AND expires_at > UTC_TIMESTAMP()', [sid])
      .then(([row]) => done(null, row ? row.data : null))
      .catch(done);
  }

  set(sid, data, done = () => {}) {
    const ttl = Math.round((data.cookie?.originalMaxAge ?? DEFAULT_TTL_MS) / 1000);
    query(
      `INSERT INTO sessions (sid, data, expires_at)
       VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL ? SECOND) AS new
       ON DUPLICATE KEY UPDATE data = new.data, expires_at = new.expires_at`,
      [sid, JSON.stringify(data), ttl],
    ).then(() => done(null)).catch(done);
  }

  touch(sid, data, done) { this.set(sid, data, done); }

  destroy(sid, done = () => {}) {
    query('DELETE FROM sessions WHERE sid = ?', [sid]).then(() => done(null)).catch(done);
  }
}

module.exports = MySQLSessionStore;
