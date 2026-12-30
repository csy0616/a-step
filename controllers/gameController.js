/** 게임 센터 화면과 API */
const gameModel = require('../models/gameModel');
const recordModel = require('../models/recordModel');
const gameService = require('../services/gameService');
const { reward } = require('../services/progressService');
const { transaction } = require('../db/connection');
const { today } = require('../services/dateService');
const { bad } = require('./apiHelpers');

async function index(req, res) {
  const rows = await gameModel.all(req.user.id);
  const games = gameService.GAMES.map((g) => {
    const mine = rows.filter((r) => r.game === g.id);
    return { id: g.id, name: g.name, about: g.about, group: g.group, stages: g.stages, cleared: mine.filter((r) => r.stars > 0).length, stars: mine.reduce((sum, r) => sum + r.stars, 0) };
  });
  res.render('games', { title: '게임', games, total: games.reduce((sum, g) => sum + g.stages, 0), stars: games.reduce((sum, g) => sum + g.stars, 0) });
}

function page(req, res, next) {
  const game = gameService.find(req.params.id);
  if (!game) return next('route');
  return res.render('game', { title: game.name, game });
}

async function start(req, res) {
  const game = gameService.find(req.params.id);
  if (!game) return bad(res, '없는 게임입니다.', 404);
  const mine = await gameModel.stagesOf(req.user.id, game.id);
  // 단계를 고르지 않으면 아직 통과하지 못한 가장 앞 단계를 연다.
  const done = new Set(mine.filter((r) => r.stars > 0).map((r) => r.stage));
  let first = 1;
  while (done.has(first) && first < game.stages) first += 1;
  const asked = Number(req.query.stage);
  const stage = Number.isInteger(asked) && asked >= 1 && asked <= game.stages ? asked : first;
  return res.json({
    stage, stages: game.stages, kind: game.kind, seconds: game.seconds ?? null,
    stars: mine.find((r) => r.stage === stage)?.stars ?? 0, items: gameService.round(game, stage),
  });
}

async function submit(req, res) {
  const game = gameService.find(req.params.id);
  if (!game) return bad(res, '없는 게임입니다.', 404);
  const { stage, correct, combo } = req.body ?? {};
  const whole = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  if (!whole(stage, game.stages) || stage < 1 || !whole(correct, game.size)) return bad(res, '결과 형식이 올바르지 않습니다.');
  const stars = gameService.starsFor(correct, game.size);
  await gameModel.save(req.user.id, game.id, stage, stars);
  const score = { answered: game.size, correct, points: correct * 10, bestCombo: whole(combo, game.size) ? combo : 0 };
  await transaction((run) => recordModel.addToDay(run, req.user.id, today(), score));
  return res.json({ ...(await reward(req.user.id, score)), stars });
}

module.exports = { index, page, start, submit };
