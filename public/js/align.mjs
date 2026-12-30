/**
 * 말한 내용과 문장을 단어 단위로 맞춰 본다. 브라우저는 말하는 동안 단어를 켜는 데,
 * 서버는 저장하기 전에 점수를 다시 계산하는 데 쓴다.
 */
const CONTRACTIONS = {
  "can't": 'can not', cannot: 'can not', "won't": 'will not', "let's": 'let us', okay: 'ok', yeah: 'yes',
};
const NUMBERS = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten' };

/** 줄임말과 숫자를 풀어 "I'm"과 "I am", "4"와 "four"를 같게 본다. */
export function tokens(text) {
  return String(text).toLowerCase().replace(/[‘’]/g, "'").replace(/[-–]/g, ' ').replace(/[^a-z0-9' ]/g, ' ')
    .split(/\s+/).filter(Boolean)
    .flatMap((word) => (CONTRACTIONS[word] ?? NUMBERS[word] ?? word
      .replace(/n't$/, ' not').replace(/'m$/, ' am').replace(/'re$/, ' are').replace(/'ve$/, ' have')
      .replace(/'ll$/, ' will').replace(/'d$/, ' would').replace(/'s$/, ' is')).split(' '))
    .map((word) => word.replace(/'/g, '')).filter(Boolean);
}

/** 긴 단어는 인식기가 끝소리 하나를 놓쳐도 맞게 본다. */
function similar(a, b) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  let j = 0;
  while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j += 1;
  return Math.max(a.length, b.length) - i - j <= 1;
}

/** 문장의 각 단어를 순서대로 말했는지. @returns {{words: string[], hit: boolean[], ratio: number}} */
export function align(sentence, spoken) {
  const words = sentence.split(/\s+/).filter(Boolean);
  const target = words.flatMap((word, index) => tokens(word).map((token) => ({ token, index })));
  const heard = tokens(spoken).slice(-80);

  // 최장 공통 부분 수열. 중간에 군말이 섞이거나 단어를 건너뛰어도 나머지는 맞춘다.
  const table = Array.from({ length: target.length + 1 }, () => new Uint8Array(heard.length + 1));
  for (let i = target.length - 1; i >= 0; i -= 1) {
    for (let j = heard.length - 1; j >= 0; j -= 1) {
      table[i][j] = similar(target[i].token, heard[j]) ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const left = words.map((word) => tokens(word).length);
  let i = 0;
  let j = 0;
  while (i < target.length && j < heard.length) {
    if (similar(target[i].token, heard[j]) && table[i][j] === table[i + 1][j + 1] + 1) {
      left[target[i].index] -= 1;
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) i += 1;
    else j += 1;
  }
  const hit = left.map((n) => n === 0);
  return { words, hit, ratio: words.length ? hit.filter(Boolean).length / words.length : 0 };
}

export const PASS_RATIO = 0.8;
