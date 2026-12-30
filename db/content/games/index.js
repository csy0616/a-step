/** 게임에 쓰는 단어와 표현. 단어장 560개에 게임용 단어를 더한다. */
const units = require('../words');
const phrases = require('./phrases');

const words = new Map(units.flatMap((u) => u.words.map(([, term, , meaning]) => [term, meaning])));
for (const n of [1, 2, 3, 4, 5, 6]) {
  for (const entry of require(`./words${n}`).trim().split(';')) {
    const [term, meaning] = entry.split('=');
    if (!words.has(term)) words.set(term, meaning);
  }
}

module.exports = { words: [...words], ...phrases };
