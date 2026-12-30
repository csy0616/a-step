/** 추가 문제 창고를 파트별로 모은다. 지문 묶음은 {title, docs, ko, speaker?, questions} 모양이다. */
const part3 = ['./part3a', './part3b', './part3c', './part3d', './part3e'].flatMap((f) => require(f));
const talks = ['./talks', './talksb', './talksc', './talksd', './talkse'].flatMap((f) => require(f))
  .map(({ title, docs, ...set }) => ({ ...set, title: title.slice(2), docs: [{ ...docs[0], speaker: title[0] }] }));

/** 이중 지문은 시험처럼 뒤에 둔다. */
const part7 = ['./part7a', './part7c', './part7b', './part7d', './part7e', './part7f'].flatMap((f) => require(f));

module.exports = {
  part2: ['./part2', './part2b', './part2c', './part2d', './part2e', './part2f', './part2g'].flatMap((f) => require(f)),
  part3,
  part4: talks,
  part5: ['./part5', './part5b', './part5c', './part5d', './part5e', './part5f', './part5g', './part5h', './part5i', './part5j'].flatMap((f) => require(f)),
  part6: ['./part6', './part6b', './part6c'].flatMap((f) => require(f)),
  part7,
};
