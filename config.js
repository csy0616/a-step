require('dotenv').config({ quiet: true });

const isProduction = process.env.NODE_ENV === 'production';

if (isProduction && (process.env.SESSION_SECRET || 'change-me') === 'change-me') {
  throw new Error('운영 환경에서는 SESSION_SECRET을 반드시 바꿔야 합니다.');
}

const dbHost = process.env.DB_HOST || '127.0.0.1';
const isLocalDb = ['127.0.0.1', 'localhost', '::1'].includes(dbHost);

module.exports = {
  port: Number(process.env.PORT || 3000),
  sessionSecret: process.env.SESSION_SECRET || 'local-only-secret',
  cookieSecure: process.env.COOKIE_SECURE === 'true',
  db: {
    host: dbHost,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'a_step',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'a_step',
    // MySQL 8 기본 인증은 TLS가 없으면 공개 키를 받아야 한다. 같은 컴퓨터일 때만 허용하고,
    // 다른 서버의 DB를 쓸 때는 TLS로 연결한다.
    allowPublicKeyRetrieval: isLocalDb,
    ...(isLocalDb ? {} : { ssl: { rejectUnauthorized: process.env.DB_SSL_VERIFY !== 'false' } }),
  },
};
