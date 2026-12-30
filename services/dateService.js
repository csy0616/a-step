const seoul = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' });

/** 한국 시간 기준 오늘 날짜(YYYY-MM-DD) */
const today = (now = new Date()) => seoul.format(now);

function addDays(date, days) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const diffDays = (from, to) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000);

module.exports = { today, addDays, diffDays };
