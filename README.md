# 에이스텝 (A-Step)

토익과 오픽 목표 등급까지 한 단계씩 올라가는 영어 학습 사이트입니다. 기간은 사용자가 정하고, 푸는 방법과 문법을 먼저 배운 뒤 단어, 문법, 리스닝, 리딩, 말하기 문제를 지루하지 않게 많이 풀도록 돕습니다.

> TOEIC은 ETS, OPIc은 ACTFL의 상표입니다. 에이스텝은 두 시험의 주관사와 관련 없는 개인 프로젝트입니다.

## 실행 환경 설정 안내

Node.js 20 이상과 MySQL 8이 필요합니다. MySQL은 Docker로 켜거나 이미 설치된 것을 쓸 수 있습니다.

`.env.example`을 복사해 `.env`를 만듭니다. 내 컴퓨터에서 실행할 때는 값을 바꾸지 않아도 됩니다.

| 이름 | 설명 |
| --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL 접속 정보 |
| `SESSION_SECRET` | 로그인 세션 서명에 쓰는 값. 배포할 때는 반드시 무작위 값으로 변경 |
| `COOKIE_SECURE` | HTTPS로 서비스할 때만 `true` |

`.env`는 저장소에 올리지 않습니다.

## 실행 방법

### Docker로 실행

1. Docker Desktop을 켭니다.
2. 프로젝트 폴더에서 아래 명령을 차례로 실행합니다. MySQL이 처음 켜질 때는 1분쯤 걸릴 수 있습니다.

```bash
cp .env.example .env
docker compose up -d
npm install
npm run db:setup
npm run dev
```

3. Chrome이나 Edge에서 http://localhost:3000 을 엽니다.

### 설치된 MySQL로 실행

1. MySQL에 DB와 계정을 만듭니다.

```sql
CREATE DATABASE a_step CHARACTER SET utf8mb4;
CREATE DATABASE a_step_test CHARACTER SET utf8mb4;
CREATE USER 'a_step'@'localhost' IDENTIFIED BY 'change-me';
GRANT ALL PRIVILEGES ON a_step.* TO 'a_step'@'localhost';
GRANT ALL PRIVILEGES ON a_step_test.* TO 'a_step'@'localhost';
```

2. 위 명령에서 `docker compose up -d`만 빼고 실행합니다.

### 테스트

```bash
npm test
```

`a_step_test` DB만 쓰며 개발용 기록은 건드리지 않습니다.

## 개발 환경

| 항목 | 버전 |
| --- | --- |
| Language | JavaScript (Node.js 20 이상) |
| Express | 5.3 |
| EJS | 7.0 |
| Bootstrap | 5.3 |
| MySQL | 8.0 |

## 주요 기능

### 📅 학습 계획

기간을 정하면 하루 분량이 나옵니다.

- 3일에서 90일 사이로 기간을 고르고, 하루 목표 문제 수를 정합니다.
- 전체 84단계(14개 단원 x 6단계)를 남은 날로 매일 다시 나눕니다. 하루를 놓쳐도 계획표를 새로 짤 필요가 없습니다.
- 단어 A, 단어 B, 문법, 리스닝, 문장 시험은 80% 이상 맞히면 통과합니다. 말하기는 질문마다 20초 이상 답하면 통과합니다.
- 10문제를 풀 때마다 양이 한 마리씩 들어오고, 연속 학습일과 레벨을 보여 줍니다.

### ☀️ 아침 루틴

- 단어 시험, 문장 학습, 리스닝, 리딩 네 칸(약 21분)이 날마다 자동으로 짜입니다.
- 무엇이 나올지는 날짜와 사용자로 정해져, 미리 읽은 문장이 문제에 그대로 나옵니다.
- 한 칸만 해도 연속 기록이 이어지고, 네 칸을 다 하면 황금 양이 됩니다.

### 🎮 게임

- 뜻 번개, 거꾸로 번개, 철자 조립, 타자 사냥, 카드 뒤집기, 단어 비, OX 스피드, 귀로 뜻 찾기, 받아쓰기, 짝꿍 동사, 바꿔 말하기, 품사 변신, 전치사 명중의 13종, 모두 3,055단계입니다.
- 게임용 단어 3,025개와 표현 456개를 정해진 순서로 잘라 단계를 만듭니다. 단계마다 별 3개까지 받습니다.
- 틀린 문제는 그 판의 끝에 한 번 더 나옵니다.

### 📝 모의고사

- 토익 LC 94문제(Part 2, 3, 4)는 음성을 한 번만 들려주고 지난 문제로 돌아갈 수 없습니다. Part 1은 없습니다.
- 토익 RC 100문제는 75분 안에 답안지를 오가며 풉니다. LC와 RC 모두 절반 길이도 있습니다.
- 오픽 12문제는 질문을 소리로만 듣고 바로 녹음합니다. 연습용 3문제 이어 말하기는 순서 힌트를 함께 보여 줍니다.
- 점수는 맞힌 수만 보여 주고 실제 시험 점수로 환산하지 않습니다.

### 🎯 목표 점검

받고 싶은 점수와 레벨을 고르면, 거기에 필요한 것을 지금 실력과 하나씩 견줍니다.

- 토익은 600점에서 950점까지, 오픽은 IM1에서 AL까지 고릅니다. 하나만 골라도 됩니다.
- 시험 시간: 필요한 정답 수, 75분에 풀 문제 수, 파트마다 한 문제에 쓸 시간을 보여 줍니다.
- 공부 시간: 지금 점수에서 목표까지 걸리는 시간을 정한 기간으로 나눠 하루 분량을 알려 줍니다.
- 토익 감각 16가지: 품사, 동사, 관계사 같은 문법, Part 6과 Part 7, 발음, 빠른 말 듣기를 통과, 모자람, 아직 모름으로 나눕니다.
- 오픽 감각: 답변 길이, 첫마디, 연결어, 문장 수, 답변 종류를 재고, 기계가 재기 어려운 것은 스스로 표시합니다.
- 모자란 것부터 오늘 화면에 올리고, 그 감각만 모은 연습으로 바로 이어 줍니다.

### 📝 학습

문제를 풀기 전에 방법과 문법을 먼저 배웁니다.

- 푸는 방법: 시간 나누기, Part 1에서 Part 7까지, 오픽의 풀이 순서와 자주 하는 실수를 7개 글로 정리하고 예제를 같이 풉니다.
- 리딩 문법 48강: 1형식부터 5형식까지 하나씩, 명사와 대명사, 동사, to부정사와 동명사, 분사 7강, 관계사 9강을 다룹니다. 개념 하나를 읽으면 예문을 빈칸으로 바꿔 바로 써 봅니다. 강의마다 빈칸 6개와 확인 문제 10개가 있습니다.
- 구분 퀴즈 14가지: 능동과 수동, to부정사와 동명사, 가산과 불가산, 인칭대명사의 격, 상관접속사의 짝처럼 헷갈리는 것을 빠르게 가려냅니다.
- 짝 맞추기 98쌍: 반대말, 부사와 동사, 부사와 형용사를 서로 잇습니다. 못 맞힌 짝이 다음 판에 먼저 나옵니다.
- 유형별 푸는 순서 18가지: 보기를 보고 유형을 알아내는 법, 푸는 순서, "이게 나오면 이것" 규칙과 예외, 낚는 방법을 정리했습니다.
- 긴 문장 끊어 읽기 24문장: 진짜 동사를 먼저 찾고 덩어리마다 뜻과 역할을 확인합니다.
- 관용어와 구문 112개: 구동사, 전치사 짝, 이메일 표현, Part 7 바꿔 쓰기를 8묶음으로 나누고, 뜻을 가리고 외울 수 있습니다.

### 📕 오답 노트

- 어디서 풀든 틀린 문제가 저절로 모이고, 문제 유형별로 나뉩니다. 말로 답하는 오픽 문장은 넣지 않습니다.
- 내가 고른 답과 정답, 묻는 것, 낚는 방법, 오답마다 틀린 이유를 함께 보여 줍니다.
- 틀린 이유와 메모를 적고, 유형을 골라 다시 풉니다. 두 번 이어서 맞히면 정리됨으로 옮겨집니다.

### ✏️ 양치기

유형을 바꿔 가며 문제를 끝없이 냅니다.

- 섞어 풀기: 여덟 가지 유형이 몇 문제마다 바뀌고, 약한 단어가 더 자주 나옵니다.
- 문법 양치기: Part 5 방식 1,536문제를 유형별로 풉니다. 한 문제에 20초가 지나면 알려 줍니다.
- 복습: 틀렸거나 잊을 때가 된 문제를 0, 1, 2, 4, 7, 14, 30일 간격으로 다시 냅니다.
- 쉬엄쉬엄 하는 게임: 두 갈래 길, 2배속 계단, 어느 나라 양일까. 시간 제한과 목숨이 없습니다.
- 기록에 도전하는 게임: 60초 몰이, 늑대 피하기, 짝맞추기

### 🎧 듣기

여러 나라 발음과 빠른 속도에 익숙해지게 합니다.

- Part 2 질문 580개, Part 3 대화 99개, Part 4 담화 162개를 풉니다.
- Part 4 담화 24개는 미국, 영국, 호주, 뉴질랜드 발음의 녹음 파일이고, 나머지 대화와 담화는 브라우저 음성으로 읽습니다.
- 영국과 뉴질랜드 발음의 규칙을 읽고, 같은 문장을 네 나라 사람이 읽은 녹음을 억양 곡선과 함께 비교합니다.
- 0.75배속에서 2배속까지 바꿀 수 있고, 고른 속도는 다음에도 이어집니다.

### ⏱️ 리딩

75분 안에 다 푸는 연습을 합니다.

- Part 5, 6, 7과 미니 실전, 긴 실전에서 문제마다 걸린 시간을 잽니다.
- 목표 시간의 두 배를 쓰면 찍고 넘어가라고 알려 줍니다.
- 지금 속도로 75분 안에 몇 번까지 풀 수 있는지 계산하고, 시간을 많이 쓰는 유형을 보여 줍니다.

### 🎤 오픽

말할 순서를 익혀 끊기지 않고 답하게 합니다.

- 빈출 문장 126개를 소리 내어 말하면 맞은 단어가 바로 켜집니다.
- 질문 유형 7가지의 답변 순서와 연결어, 부사를 보며 말합니다. 힌트를 3단계로 줄여 마지막에는 혼자 답합니다.
- 답변 길이, 첫마디까지 걸린 시간, 쓴 연결어 수를 돌아봅니다.
- 단원별 말하기에서는 답변을 녹음해 다시 듣고 예시 답변과 비교합니다.

### 📖 단어장

- 단어 560개를 영어나 뜻으로 찾고, 틀린 단어와 외운 단어만 모아 볼 수 있습니다.

## 기술 스택

- **Backend:** Node.js, Express 5
- **Frontend:** EJS, Bootstrap 5, Vanilla JS(ES 모듈)
- **Database:** MySQL 8
- **Browser API:** Web Speech API, MediaRecorder, Web Audio API
- **Test:** node:test
- **Infrastructure:** GCP Compute Engine, Nginx(배포 예정)

## 프로젝트 구조

```
a-step/
├─ .github/           이슈와 PR 양식
├─ controllers/       요청을 확인하고 응답을 만듭니다
├─ db/
│  ├─ connection.js   MySQL 연결
│  ├─ schema.sql      테이블
│  ├─ seed.js         테이블 생성과 콘텐츠 입력(다시 실행해도 기록 유지)
│  └─ content/        단어, 문법, 리스닝, 파트별 문제, 오픽 원본
├─ middleware/        로그인 확인, 세션 저장, 오류 처리
├─ models/            SQL은 여기에만 씁니다
├─ public/            css, js, images, audio
├─ routes/            주소와 컨트롤러를 잇습니다
├─ scripts/           녹음과 합성 음성 만들기(평소에는 필요 없음)
├─ services/          출제와 채점, 복습 간격, 계획, 점수
├─ test/              단위 테스트와 실제 MySQL 통합 테스트
├─ views/             EJS 화면
├─ app.js             서버 시작점
└─ config.js          환경 변수
```

요청은 `routes → controllers → services → models` 순서로 흐릅니다. 규칙이 없는 단순한 조회와 저장은 컨트롤러가 모델을 바로 부릅니다. 콘텐츠는 문장과 보기가 많아 `seed.sql` 대신 JavaScript 파일과 `db/seed.js`로 넣습니다.

## ERD

```mermaid
erDiagram
  units ||--o{ words : ""
  units ||--|| grammar_lessons : ""
  units ||--|| listening_sets : ""
  units ||--o{ questions : ""
  units ||--|| opic_topics : ""
  opic_topics ||--o{ opic_prompts : ""
  users ||--o{ stage_results : ""
  units ||--o{ stage_results : ""
  users ||--o{ word_reviews : ""
  words ||--o{ word_reviews : ""
  users ||--o{ question_reviews : ""
  questions ||--o{ question_reviews : ""
  users ||--o{ daily_stats : ""
  users ||--o{ game_records : ""
  users ||--o{ speaking_logs : ""
  opic_prompts ||--o{ speaking_logs : ""
  passages ||--o{ questions : ""
  users ||--o{ sentence_reviews : ""
  opic_sentences ||--o{ sentence_reviews : ""
  users ||--o{ reading_logs : ""
  users ||--o{ answer_logs : ""
  users ||--o{ wrong_notes : ""
  users ||--o{ routine_logs : ""
  users ||--o{ game_stages : ""
  users ||--o{ mock_logs : ""
  answer_questions ||--o{ answer_logs : ""
  users {
    int id PK
    varchar username UK
    varchar password_hash
    smallint plan_days
    date plan_start
    smallint daily_goal
    smallint toeic_goal
    smallint toeic_now
    varchar opic_goal
    varchar goal_checks
  }
  words {
    int id PK
    tinyint unit_no FK
    varchar term UK
    varchar meaning
    smallint tsl_rank
  }
  questions {
    int id PK
    tinyint unit_no FK
    enum section
    varchar answer
    json distractors
  }
  word_reviews {
    int user_id PK
    int word_id PK
    tinyint box
    date due_on
    smallint wrong_count
  }
  stage_results {
    int user_id PK
    tinyint unit_no PK
    enum stage PK
    smallint best_score
    date passed_on
  }
```

## API

| 메서드 | 주소 | 설명 |
| --- | --- | --- |
| GET | `/api/stage/:unit/:stage` | 단계 시험 문제. 정답은 보내지 않음 |
| POST | `/api/stage/:unit/:stage` | 채점, 통과 여부, 해설 |
| GET | `/api/drill/:mode` | `mix`, `ear`, `sprint`, `survival`, `review`, `match`, `grammar`, `part2`, `part3`, `part4`, `accent`, `fork`, `steps`, `where`, `linker`, `lesson`, `notes` 문제 |
| POST | `/api/drill/:mode` | 채점, 점수, 최고 기록 |
| GET | `/api/pairs/:id` | 짝 맞추기 한 판. 못 맞힌 짝부터 |
| POST | `/api/notes/:kind/:id` | 오답 노트의 이유, 메모, 정리 여부 |
| POST | `/api/goal/checks` | 스스로 점검한 항목 켜고 끄기 |
| GET | `/api/reading/:set` | `p5`, `p6`, `p7`, `mini`, `long`, `half`, `full` 문제. 정답은 보내지 않음 |
| POST | `/api/reading/:set` | 채점, 문제별 시간 저장, 75분 예측 |
| GET, POST | `/api/sentences` | 오픽 문장 받기, 말한 내용 채점 |
| POST | `/api/answers/:id` | 답변 길이와 연결어 기록 |
| POST | `/api/speaking/:promptId` | 말하기 기록 |
| GET, POST | `/api/games/:id` | 게임 단계의 문제와 결과 저장. `?stage=`로 단계를 고른다 |
| GET, POST | `/api/routine/:step` | 아침 루틴 `words`, `sentences`, `listen`, `read` 문제와 채점 |
| GET, POST | `/api/mock/lc/:size` | LC 모의고사 `full`, `half`. 정답은 보내지 않음 |
| GET, POST | `/api/mock/opic` | 오픽 질문 순서, 결과 저장 |

## 설계에서 고민한 점

- **문제를 저장하지 않고 만들기:** 모든 문제를 `유형:id` 키로 나타냅니다. 단어 한 줄에서 여섯 문제가 나오고, 채점할 때는 키를 다시 풀어 서버에서 답을 확인합니다.
- **시험의 정답 보호:** 시험을 시작할 때 낸 문제 목록을 세션에 남기고 그 목록으로만 채점합니다. 빠진 답은 틀린 것으로 셉니다. 연습 모드는 바로 해설을 보여 주려고 정답을 함께 보냅니다.
- **찍은 답은 속도에서 빼기:** 2초 안에 고른 답까지 평균에 넣으면 75분 예측이 지나치게 좋게 나옵니다. 그래서 채점과 복습에는 넣되 시간 기록에는 남기지 않습니다.
- **실시간 말하기:** 음성 인식 결과는 글자마다 바뀝니다. 최장 공통 부분 수열로 말한 단어와 문장을 맞춰, 줄임말과 군말을 견디면서 빠진 단어만 남깁니다. 목소리는 저장하지 않습니다.
- **뜻이 겹치는 보기 빼기:** luggage 문제에 baggage의 뜻이 오답으로 나오지 않게 뜻을 쪼개 비교합니다.
- **오답 노트를 따로 두기:** 복습 상자는 언제 다시 볼지를, 오답 노트는 무엇을 왜 틀렸는지를 맡습니다. 같은 단어를 여러 유형으로 틀려도 한 줄로 모으고, 메모와 이유는 바뀐 칸만 고쳐 동시에 저장해도 서로 덮어쓰지 않습니다.
- **목표 숫자의 근거 밝히기:** 토익의 정답 수와 점수를 잇는 공식 표는 공개되지 않고, 오픽은 답변 길이의 공식 기준이 없습니다. 그래서 숫자를 `db/content/goals.js` 한곳에 모으고, 어림값과 이 사이트가 정한 연습 목표를 화면에서 구분해 밝힙니다. 열 문제를 풀기 전에는 실력을 판단하지 않고 아직 모름으로 둡니다.
- **몰아치기와 간격 반복의 충돌:** 하루에 같은 단어를 열 번 맞혀도 복습 상자는 한 번만 오릅니다.

## 협업 규칙

### 브랜치

| 브랜치 | 용도 |
| --- | --- |
| `main` | 최종 제출과 배포용. 직접 push하지 않습니다 |
| `develop` | 개발 내용을 합치는 곳 |
| `feature/이슈번호-기능명` | 새 기능 |
| `fix/이슈번호-수정명` | 버그 수정 |
| `docs/이슈번호-문서명` | 문서만 고칠 때 |
| `chore/이슈번호-작업명` | 설정, 테스트, 폴더 정리 |

### 작업 순서

1. GitHub에서 이슈를 만듭니다. 제목은 `[FE]`, `[BE]`, `[DB]`로 시작합니다.
2. `develop`을 최신으로 받고 작업 브랜치를 만듭니다.
3. 커밋하고 push합니다.
4. `develop`으로 PR을 올립니다. `main`으로 보내지 않습니다.

### 커밋 메시지

`타입: 작업 내용`

| 타입 | 뜻 |
| --- | --- |
| `feat` | 새로운 기능 추가 |
| `fix` | 버그 수정 |
| `docs` | 문서 수정 |
| `style` | CSS, 화면 스타일 수정 |
| `refactor` | 코드 구조 개선 |
| `chore` | 설정, 패키지, 폴더 정리, 테스트 |
| `db` | DB 관련 작업 |

### 올리지 않는 것

`node_modules/`와 `.env`는 올리지 않습니다. 필요한 환경 변수 목록은 `.env.example`에 적습니다. DB 구조를 바꾸기 전에는 먼저 공유합니다.

## 배포 (GCP Compute Engine)

1. VM에 Node.js와 MySQL, Nginx를 설치하고 코드를 올린 뒤 `npm ci --omit=dev`, `npm run db:setup`을 실행합니다.
2. `.env`에 `SESSION_SECRET`을 무작위 값으로 넣습니다. HTTPS를 붙였다면 `COOKIE_SECURE=true`로 바꿉니다.
3. `NODE_ENV=production npm start`를 systemd나 pm2로 켭니다.
4. Nginx가 3000번 포트로 넘기게 하고 `Host`, `X-Forwarded-For`, `X-Forwarded-Proto` 헤더를 함께 보냅니다.

마이크는 HTTPS나 localhost에서만 쓸 수 있으므로 말하기 녹음에는 HTTPS가 필요합니다.

## 알아 둘 점

- 예전 버전의 DB를 쓰고 있다면 `npm run db:setup`을 한 번 더 실행하세요. 기록은 그대로 두고 새 테이블과 문제를 넣습니다.
- Part 2, 3과 추가 담화는 브라우저의 영어 음성이 필요합니다. 음성이 없으면 글로 보여 줍니다.
- 실시간 말하기는 음성 인식을 지원하는 Chrome이나 Edge가 필요합니다. 브라우저에 따라 목소리가 브라우저 회사의 서버로 갈 수 있습니다. 인식이 안 되면 스스로 확인하는 방식으로 연습합니다.
- 말한 단어가 맞는지는 보지만 발음 점수나 오픽 등급은 매기지 않습니다.
- 뉴질랜드 녹음은 한 사람의 목소리입니다. Part 4 음성은 합성 음성입니다.

## 출처

단어 순위는 [TOEIC Service List 1.2](https://www.newgeneralservicelist.com/toeic-service-list)(Browne, C. & Culligan, B., CC BY-SA 4.0)를 썼습니다. 발음 녹음은 [CSTR VCTK Corpus 0.92](https://doi.org/10.7488/ds/2645)(에든버러 대학교, CC BY 4.0)를 다듬어 썼고, Part 4 음성은 같은 자료로 학습한 Piper 음성으로 만들었습니다. 자세한 내용은 [db/content/LICENSE.md](db/content/LICENSE.md)에 있습니다. 발음 연습 문장을 뺀 예문, 문제, 해설은 직접 만들었으며 교재나 기출문제를 옮기지 않았습니다.
