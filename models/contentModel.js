/** 학습 콘텐츠: 단원, 단어, 문제, 지문 */
const { query } = require('../db/connection');

const units = () => query('SELECT unit_no, title FROM units ORDER BY unit_no');

const unit = async (no) => (await query('SELECT * FROM units WHERE unit_no = ?', [no]))[0];

const grammarLesson = async (no) => (await query('SELECT * FROM grammar_lessons WHERE unit_no = ?', [no]))[0];

const words = () => query('SELECT * FROM words ORDER BY id');
const questions = () => query('SELECT * FROM questions ORDER BY id');
const listeningSets = () => query('SELECT * FROM listening_sets');
const passages = () => query('SELECT * FROM passages ORDER BY id');

module.exports = { units, unit, grammarLesson, words, questions, listeningSets, passages };
