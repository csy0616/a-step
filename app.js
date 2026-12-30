const path = require('node:path');
const express = require('express');
const helmet = require('helmet').default;
const session = require('express-session');
const config = require('./config');
const MySQLSessionStore = require('./middleware/sessionStore');
const { loadUser, requireUser, sameOrigin } = require('./middleware/authMiddleware');
const { notFound, apiNotFound, handleError } = require('./middleware/errorMiddleware');

const app = express();
const modules = path.join(__dirname, 'node_modules');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1); // GCP에서 Nginx 뒤에 둘 때 실제 접속 주소를 쓴다.

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      'media-src': ["'self'", 'blob:'],
      // HTTPS가 아닌 주소에서 자원이 막히지 않게 한다.
      'upgrade-insecure-requests': config.cookieSecure ? [] : null,
    },
  },
  // 기본값(no-referrer)이면 브라우저가 폼 전송의 Origin을 null로 보내 sameOrigin 검사에 걸린다.
  referrerPolicy: { policy: 'same-origin' },
  strictTransportSecurity: config.cookieSecure,
}));

const staticOptions = { maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0 };
app.use(express.static(path.join(__dirname, 'public'), staticOptions));
app.use('/vendor/bootstrap', express.static(path.join(modules, 'bootstrap/dist'), staticOptions));
app.use('/vendor/fonts/plex', express.static(path.join(modules, '@fontsource/ibm-plex-sans-kr'), staticOptions));
app.use('/vendor/fonts/serif', express.static(path.join(modules, '@fontsource/source-serif-4'), staticOptions));

app.use(sameOrigin);
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use(express.json({ limit: '200kb' }));
app.use(session({
  name: 'sid',
  secret: config.sessionSecret,
  store: new MySQLSessionStore(),
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: config.cookieSecure, maxAge: 1000 * 60 * 60 * 24 * 14 },
}));
app.use(loadUser);

for (const name of ['index', 'auth', 'dashboard', 'goal', 'study', 'learn', 'drill', 'reading', 'routine', 'game', 'mock', 'opic', 'word', 'note']) {
  app.use(require(`./routes/${name}Routes`));
}

app.use('/api', requireUser, apiNotFound);
app.use(notFound);
app.use(handleError);

module.exports = app;

// `node app.js`로 실행할 때만 서버를 켠다. 테스트는 app을 불러다 쓴다.
if (require.main === module) {
  app.listen(config.port, () => console.log(`http://localhost:${config.port}`));
}
