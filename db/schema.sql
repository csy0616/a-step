-- 학습 콘텐츠
CREATE TABLE IF NOT EXISTS units (
  unit_no         TINYINT UNSIGNED PRIMARY KEY,
  title           VARCHAR(50)  NOT NULL,
  listening_focus VARCHAR(80)  NOT NULL,
  listening_tip   VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS words (
  id         INT UNSIGNED PRIMARY KEY,
  unit_no    TINYINT UNSIGNED NOT NULL,
  set_no     TINYINT UNSIGNED NOT NULL COMMENT '1 = A세트, 2 = B세트',
  term       VARCHAR(50)  NOT NULL,
  pos        VARCHAR(5)   NOT NULL,
  meaning    VARCHAR(100) NOT NULL,
  example_en VARCHAR(255) NOT NULL,
  example_ko VARCHAR(255) NOT NULL,
  tsl_rank   SMALLINT UNSIGNED NULL COMMENT 'TOEIC Service List 1.2 순위',
  UNIQUE KEY uq_words_term (term),
  KEY ix_words_unit (unit_no, set_no),
  CONSTRAINT fk_words_unit FOREIGN KEY (unit_no) REFERENCES units (unit_no)
);

CREATE TABLE IF NOT EXISTS grammar_lessons (
  unit_no TINYINT UNSIGNED PRIMARY KEY,
  title   VARCHAR(50)  NOT NULL,
  rule_ko VARCHAR(255) NOT NULL,
  points  JSON NOT NULL,
  example JSON NOT NULL,
  trap    VARCHAR(255) NOT NULL,
  CONSTRAINT fk_grammar_unit FOREIGN KEY (unit_no) REFERENCES units (unit_no)
);

CREATE TABLE IF NOT EXISTS listening_sets (
  unit_no     TINYINT UNSIGNED PRIMARY KEY,
  kind        ENUM('conversation', 'talk') NOT NULL,
  title       VARCHAR(80) NOT NULL,
  script      JSON NOT NULL,
  translation TEXT NOT NULL,
  CONSTRAINT fk_listening_unit FOREIGN KEY (unit_no) REFERENCES units (unit_no)
);

CREATE TABLE IF NOT EXISTS passages (
  id          INT UNSIGNED PRIMARY KEY,
  part        TINYINT UNSIGNED NOT NULL COMMENT '3, 4, 6, 7',
  title       VARCHAR(80) NOT NULL,
  docs        JSON NOT NULL COMMENT '[{kind, text}]. Part 7 이중 지문은 두 개',
  translation TEXT NOT NULL,
  accents     JSON NULL COMMENT 'Part 4 음성이 있는 발음',
  KEY ix_passages_part (part)
);

CREATE TABLE IF NOT EXISTS questions (
  id          INT UNSIGNED PRIMARY KEY,
  unit_no     TINYINT UNSIGNED NULL COMMENT '단원에 속하지 않는 파트별 문제는 NULL',
  section     ENUM('grammar', 'response', 'talk', 'part4', 'part5', 'part6', 'part7', 'accent', 'where', 'linker', 'lesson', 'part2', 'part3') NOT NULL,
  tag         VARCHAR(20) NULL COMMENT '약한 유형을 찾는 데 쓴다',
  passage_id  INT UNSIGNED NULL,
  audio       VARCHAR(30) NULL COMMENT 'public/audio/accent의 파일 이름',
  prompt      VARCHAR(255) NOT NULL,
  answer      VARCHAR(150) NOT NULL,
  distractors JSON NOT NULL,
  translation VARCHAR(255) NULL,
  explanation VARCHAR(255) NOT NULL,
  analysis    JSON NULL COMMENT '{type: 푸는 순서 id, notes: 오답마다 틀린 이유, options: 구분 퀴즈의 칸}',
  KEY ix_questions_unit (unit_no, section),
  CONSTRAINT fk_questions_unit FOREIGN KEY (unit_no) REFERENCES units (unit_no),
  CONSTRAINT fk_questions_passage FOREIGN KEY (passage_id) REFERENCES passages (id)
);

CREATE TABLE IF NOT EXISTS opic_topics (
  unit_no  TINYINT UNSIGNED PRIMARY KEY,
  topic    VARCHAR(50) NOT NULL,
  patterns JSON NOT NULL,
  CONSTRAINT fk_opic_unit FOREIGN KEY (unit_no) REFERENCES units (unit_no)
);

CREATE TABLE IF NOT EXISTS opic_prompts (
  id          INT UNSIGNED PRIMARY KEY,
  unit_no     TINYINT UNSIGNED NOT NULL,
  kind        VARCHAR(10)  NOT NULL,
  question_en VARCHAR(400) NOT NULL,
  question_ko VARCHAR(200) NOT NULL,
  tip         VARCHAR(200) NOT NULL,
  sample_en   TEXT NOT NULL,
  KEY ix_prompts_unit (unit_no),
  CONSTRAINT fk_prompts_topic FOREIGN KEY (unit_no) REFERENCES opic_topics (unit_no)
);

CREATE TABLE IF NOT EXISTS opic_sentences (
  id       INT UNSIGNED PRIMARY KEY,
  category TINYINT UNSIGNED NOT NULL,
  title    VARCHAR(50)  NOT NULL,
  use_when VARCHAR(80)  NOT NULL,
  en       VARCHAR(150) NOT NULL,
  ko       VARCHAR(150) NOT NULL,
  KEY ix_opic_sentences_category (category)
);

CREATE TABLE IF NOT EXISTS answer_questions (
  id          INT UNSIGNED PRIMARY KEY,
  frame       VARCHAR(10)  NOT NULL COMMENT '답변 뼈대. db/content/answers.js의 FRAMES',
  question_en VARCHAR(400) NOT NULL,
  question_ko VARCHAR(200) NOT NULL,
  sample_en   TEXT NOT NULL,
  KEY ix_answer_questions_frame (frame)
);

-- 사용자와 학습 기록
CREATE TABLE IF NOT EXISTS users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(30) NOT NULL,
  password_hash VARCHAR(100) NULL COMMENT '체험 계정은 NULL',
  is_guest      BOOLEAN NOT NULL DEFAULT FALSE,
  plan_days     SMALLINT UNSIGNED NULL COMMENT '사용자가 정한 학습 기간',
  plan_start    DATE NULL,
  daily_goal    SMALLINT UNSIGNED NOT NULL DEFAULT 200 COMMENT '하루 목표 문제 수',
  use_timer     BOOLEAN NOT NULL DEFAULT TRUE,
  toeic_goal    SMALLINT UNSIGNED NULL COMMENT '목표 토익 점수',
  toeic_now     SMALLINT UNSIGNED NULL COMMENT '지금 토익 점수. 모르면 NULL',
  opic_goal     VARCHAR(3) NULL COMMENT 'IM1, IM2, IM3, IH, AL',
  goal_checks   VARCHAR(255) NULL COMMENT '스스로 점검한 항목. db/content/goals.js의 CHECKS id를 쉼표로 잇는다',
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_users_username (username)
);

CREATE TABLE IF NOT EXISTS stage_results (
  user_id    INT UNSIGNED NOT NULL,
  unit_no    TINYINT UNSIGNED NOT NULL,
  stage      ENUM('words1', 'words2', 'grammar', 'listening', 'sentences', 'speaking') NOT NULL,
  best_score SMALLINT UNSIGNED NOT NULL,
  total      SMALLINT UNSIGNED NOT NULL,
  tries      SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  passed_on  DATE NULL COMMENT '처음 통과한 날',
  PRIMARY KEY (user_id, unit_no, stage),
  CONSTRAINT fk_stage_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_stage_unit FOREIGN KEY (unit_no) REFERENCES units (unit_no)
);

CREATE TABLE IF NOT EXISTS word_reviews (
  user_id     INT UNSIGNED NOT NULL,
  word_id     INT UNSIGNED NOT NULL,
  box         TINYINT UNSIGNED NOT NULL COMMENT '0이면 방금 틀린 상태',
  due_on      DATE NOT NULL,
  wrong_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, word_id),
  KEY ix_word_reviews_due (user_id, due_on),
  CONSTRAINT fk_wr_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_wr_word FOREIGN KEY (word_id) REFERENCES words (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS question_reviews (
  user_id     INT UNSIGNED NOT NULL,
  question_id INT UNSIGNED NOT NULL,
  box         TINYINT UNSIGNED NOT NULL,
  due_on      DATE NOT NULL,
  wrong_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, question_id),
  KEY ix_question_reviews_due (user_id, due_on),
  CONSTRAINT fk_qr_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_qr_question FOREIGN KEY (question_id) REFERENCES questions (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sentence_reviews (
  user_id     INT UNSIGNED NOT NULL,
  sentence_id INT UNSIGNED NOT NULL,
  box         TINYINT UNSIGNED NOT NULL,
  due_on      DATE NOT NULL,
  wrong_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, sentence_id),
  KEY ix_sentence_reviews_due (user_id, due_on),
  CONSTRAINT fk_sr_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_sr_sentence FOREIGN KEY (sentence_id) REFERENCES opic_sentences (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS reading_logs (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     INT UNSIGNED NOT NULL,
  question_id INT UNSIGNED NOT NULL,
  part        TINYINT UNSIGNED NOT NULL,
  correct     BOOLEAN NOT NULL,
  ms          INT UNSIGNED NOT NULL COMMENT '이 문제에 쓴 시간',
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_reading_user (user_id, id),
  CONSTRAINT fk_rl_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_rl_question FOREIGN KEY (question_id) REFERENCES questions (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS daily_stats (
  user_id    INT UNSIGNED NOT NULL,
  stat_date  DATE NOT NULL,
  answered   INT UNSIGNED NOT NULL DEFAULT 0,
  correct    INT UNSIGNED NOT NULL DEFAULT 0,
  xp         INT UNSIGNED NOT NULL DEFAULT 0,
  best_combo SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, stat_date),
  CONSTRAINT fk_stats_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS game_records (
  user_id    INT UNSIGNED NOT NULL,
  mode       ENUM('sprint', 'survival', 'match', 'fork', 'steps', 'where') NOT NULL,
  best_score INT UNSIGNED NOT NULL COMMENT 'match는 걸린 시간(0.1초), steps는 배속 x 100, 나머지는 점수나 개수',
  plays      INT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (user_id, mode),
  CONSTRAINT fk_games_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS speaking_logs (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id    INT UNSIGNED NOT NULL,
  prompt_id  INT UNSIGNED NOT NULL,
  seconds    SMALLINT UNSIGNED NOT NULL,
  transcript TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_speaking_user_prompt (user_id, prompt_id),
  CONSTRAINT fk_speaking_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_speaking_prompt FOREIGN KEY (prompt_id) REFERENCES opic_prompts (id) ON DELETE CASCADE
);

-- 녹음과 받아쓴 글은 저장하지 않고, 얼마나 늘었는지 볼 수 있는 숫자만 남긴다.
CREATE TABLE IF NOT EXISTS answer_logs (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     INT UNSIGNED NOT NULL,
  question_id INT UNSIGNED NOT NULL,
  level       TINYINT UNSIGNED NOT NULL COMMENT '1 한 칸씩, 2 낱말만, 3 혼자',
  seconds     SMALLINT UNSIGNED NOT NULL,
  first_ms    INT UNSIGNED NULL COMMENT '첫마디까지 걸린 시간',
  words       SMALLINT UNSIGNED NULL,
  linkers     TINYINT UNSIGNED NULL COMMENT '서로 다른 연결어 수',
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_answer_logs_user (user_id, id),
  CONSTRAINT fk_al_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_al_question FOREIGN KEY (question_id) REFERENCES answer_questions (id) ON DELETE CASCADE
);

-- 틀린 문제를 모은다. item_id는 kind에 따라 words나 questions의 id이다.
CREATE TABLE IF NOT EXISTS wrong_notes (
  user_id     INT UNSIGNED NOT NULL,
  kind        ENUM('word', 'question') NOT NULL,
  item_id     INT UNSIGNED NOT NULL,
  last_key    VARCHAR(30)  NOT NULL COMMENT '마지막에 틀린 문제의 키. 유형:id',
  given       VARCHAR(500) NULL COMMENT '마지막에 고른 오답. 답하지 못했으면 NULL',
  wrong_count SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  streak      TINYINT UNSIGNED NOT NULL DEFAULT 0 COMMENT '이어서 맞힌 횟수. 2 이상이면 정리됨',
  wrong_on    DATE NOT NULL,
  reason      VARCHAR(10)  NULL COMMENT 'unknown, confused, careless, hurried',
  memo        VARCHAR(300) NULL,
  PRIMARY KEY (user_id, kind, item_id),
  CONSTRAINT fk_wn_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sessions (
  sid        VARCHAR(128) PRIMARY KEY,
  data       JSON NOT NULL,
  expires_at DATETIME NOT NULL,
  KEY ix_sessions_expires (expires_at)
);

CREATE TABLE IF NOT EXISTS routine_logs (
  user_id INT UNSIGNED NOT NULL,
  day     CHAR(10) NOT NULL COMMENT '학습한 날짜 YYYY-MM-DD',
  step    VARCHAR(10) NOT NULL COMMENT 'words, sentences, listen, read',
  correct SMALLINT UNSIGNED NOT NULL,
  total   SMALLINT UNSIGNED NOT NULL,
  PRIMARY KEY (user_id, day, step),
  CONSTRAINT fk_routine_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS mock_logs (
  id      INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  day     CHAR(10) NOT NULL,
  kind    VARCHAR(12) NOT NULL COMMENT 'lc, lchalf, rc, rchalf, opic',
  correct SMALLINT UNSIGNED NOT NULL COMMENT 'opic은 30초 넘게 말한 질문 수',
  total   SMALLINT UNSIGNED NOT NULL,
  seconds INT UNSIGNED NOT NULL,
  KEY ix_mock_user (user_id, id),
  CONSTRAINT fk_mock_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS game_stages (
  user_id INT UNSIGNED NOT NULL,
  game    VARCHAR(12) NOT NULL COMMENT '게임 센터의 게임 이름',
  stage   SMALLINT UNSIGNED NOT NULL,
  stars   TINYINT UNSIGNED NOT NULL COMMENT '0~3',
  PRIMARY KEY (user_id, game, stage),
  CONSTRAINT fk_game_stage_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);
