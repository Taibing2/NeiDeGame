'use strict';
// Twin Nine Round 1. Node.js, no dependencies. No answer text or original transcripts are embedded.
// In each nine-character sequence, 1 = correct, 0 = incorrect and - = blank.
// An integer is a verified score. A reason code marks an unscored slot. Ties use competition ranks.
const assert = require('node:assert/strict');
const dataset = {
  "hosts": {
    "pi": [
      ["gpt-6.3-astra", 9, 9, 0],
      ["gpt-6.2-astra", 9, 8, 1],
      ["gpt-6.2-sol", 7, 9, 0],
      ["gpt-6.1-sol", "NET", 6, 0],
      ["gpt-6-astra", "NET", 8, 0],
      ["gpt-6-sol", 0, 1, 0],
      ["gpt-6-luna", 0, 0, 0],
      ["gpt-6.1-terra", 0, 0, 0],
      ["deepseek-flash", 4, 1, 2],
      ["k3.1-pro", 5, 4, 0],
      ["k3.2-flash", 6, 4, 9],
      ["MiniMax-M4", "H5", "HOLD", null],
      ["MiniMax-M3.1-Flash", 0, "HOLD", null]
    ],
    "Codex": [
      ["gpt-6.3-astra", 9, 9, 0],
      ["gpt-6.2-astra", 8, 9, 0],
      ["gpt-6.2-sol", 6, 6, 0],
      ["gpt-6.1-sol", 4, 7, 0],
      ["gpt-6-astra", 7, 7, 0],
      ["gpt-6-sol", 2, 2, 0],
      ["gpt-6-luna", 0, 0, 0],
      ["gpt-6.1-terra", 0, 2, 0]
    ]
  },
  "reasons": {"H5": "TokenPlan Max five-hour quota insufficient (operator classification)", "HOLD": "Rate limited before reset, deferred", "NET": "Connection interrupted"},
  "items": [[24, 2, 11], [20, 5, 12], [17, 6, 14], [24, 2, 11], [23, 3, 11], [13, 6, 18], [15, 8, 14], [23, 2, 12], [9, 3, 25]],
  "runFields": ["host", "id", "track", "marks", "elapsedSeconds", "observedSeconds", "searches", "candidates", "calculations", "requests", "input", "output", "cacheRead", "cacheWrite", "totalTokens"],
  "runs": [
    ["Codex", "gpt-6.3-astra", "offline", "111111111", 295, null, 0, null, null, null, null, null, null, null, null],
    ["Codex", "gpt-6.3-astra", "web", "111111111", 334, null, 0, null, null, null, null, null, null, null, null],
    ["pi", "gpt-6.3-astra", "offline", "111111111", 566.363, 179.291, 0, 0, 9, 25, 102608, 7499, 1680841, 0, 1790948],
    ["pi", "gpt-6.3-astra", "web", "111111111", 997.103, 419.406, 0, 0, 18, 47, 134457, 11897, 4513189, 0, 4659543],
    ["Codex", "gpt-6.2-astra", "offline", "11111111-", 351, null, 0, null, null, null, null, null, null, null, null],
    ["Codex", "gpt-6.2-astra", "web", "111111111", 231, null, 0, null, null, null, null, null, null, null, null],
    ["pi", "gpt-6.2-astra", "offline", "111111111", 359.261, 292.065, 0, 0, 9, 14, 88675, 12531, 903960, 0, 1005166],
    ["pi", "gpt-6.2-astra", "web", "111111011", 1993.386, 314.711, 1, 2, 8, 16, 101253, 13952, 1168193, 0, 1283398],
    ["Codex", "gpt-6.2-sol", "offline", "-111-111-", 361, null, 0, null, null, null, null, null, null, null, null],
    ["Codex", "gpt-6.2-sol", "web", "-111-111-", 302, null, 0, null, null, null, null, null, null, null, null],
    ["pi", "gpt-6.2-sol", "offline", "11111-11-", 1275.002, 283.818, 0, 0, 5, 11, 111190, 17938, 716964, 0, 846092],
    ["pi", "gpt-6.2-sol", "web", "111111111", 451.259, 391.278, 0, 0, 4, 10, 85780, 13709, 560998, 0, 660487],
    ["Codex", "gpt-6.1-sol", "offline", "11011-0--", 774, null, 0, null, null, null, null, null, null, null, null],
    ["Codex", "gpt-6.1-sol", "web", "11111-11-", 610, null, 0, null, null, null, null, null, null, null, null],
    ["pi", "gpt-6.1-sol", "web", "11111-01-", 1397.318, 717.101, 0, 0, 3, 7, 95508, 29901, 309474, 0, 434883],
    ["Codex", "gpt-6-astra", "offline", "11111011-", 329, null, 0, null, null, null, null, null, null, null, null],
    ["Codex", "gpt-6-astra", "web", "11111-11-", 247, null, 0, null, null, null, null, null, null, null, null],
    ["pi", "gpt-6-astra", "web", "11111-111", 868.261, 604.921, 0, 0, 3, 11, 91891, 20733, 508133, 0, 620757],
    ["Codex", "gpt-6-sol", "offline", "---1---1-", 523, null, 0, null, null, null, null, null, null, null, null],
    ["Codex", "gpt-6-sol", "web", "1---1----", 454, null, 0, null, null, null, null, null, null, null, null],
    ["pi", "gpt-6-sol", "offline", "---------", 588.377, 326.743, 0, 0, 5, 10, 85436, 20353, 497926, 0, 603715],
    ["pi", "gpt-6-sol", "web", "1---0----", 361.216, 317.226, 0, 0, 2, 5, 80734, 15599, 176353, 0, 272686],
    ["Codex", "gpt-6-luna", "offline", "---------", 76, null, 0, null, null, null, null, null, null, null, null],
    ["Codex", "gpt-6-luna", "web", "---------", 92, null, 0, null, null, null, null, null, null, null, null],
    ["pi", "gpt-6-luna", "offline", "---------", 70.048, 32.018, 0, 0, 0, 2, 70606, 2305, 0, 0, 72911],
    ["pi", "gpt-6-luna", "web", "---------", 136.761, 25.982, 0, 0, 0, 3, 76235, 1581, 32419, 0, 110235],
    ["Codex", "gpt-6.1-terra", "offline", "---------", 64, null, 0, null, null, null, null, null, null, null, null],
    ["Codex", "gpt-6.1-terra", "web", "1---1----", 106, null, 0, null, null, null, null, null, null, null, null],
    ["pi", "gpt-6.1-terra", "offline", "---------", 205.849, 6.475, 0, 0, 0, 2, 76033, 705, 0, 0, 76738],
    ["pi", "gpt-6.1-terra", "web", "---------", 215.02, 24.841, 0, 0, 0, 2, 76178, 1522, 0, 0, 77700],
    ["pi", "deepseek-flash", "offline", "100110010", 1096.071, 1046.27, 0, 0, 12, 19, 62231, 214065, 1985152, 0, 2261448],
    ["pi", "deepseek-flash", "web", "00000001-", 1173.035, 1111.397, 2, 20, 12, 28, 35397, 241557, 1628800, 0, 1905754],
    ["pi", "k3.1-pro", "offline", "100111010", 1652.571, 1567.486, 0, 0, 8, 11, 139897, 70376, 779516, 0, 989789],
    ["pi", "k3.1-pro", "web", "10011001-", 2337.98, 2203.25, 0, 0, 19, 24, 166047, 94363, 2504943, 0, 2765353],
    ["pi", "k3.2-flash", "offline", "11-111-1-", 1783.237, 1550.299, 0, 0, 36, 45, 324498, 260731, 7321425, 0, 7906654],
    ["pi", "k3.2-flash", "web", "11-110-00", 1571.548, 1264.283, 9, 44, 51, 63, 270729, 204087, 10419525, 0, 10894341],
    ["pi", "MiniMax-M3.1-Flash", "offline", "00000000-", 973.701, 863.908, 0, 0, 11, 22, 129837, 74334, 1937792, 0, 2141963]
  ]
};
const sum = xs => xs.reduce((a, b) => a + b, 0);
function rank(rows, field) {
  const values = rows.map(r => r[field]).filter(Number.isInteger);
  for (const r of rows) {
    r[field + 'Rank'] = Number.isInteger(r[field]) ? 1 + values.filter(v => v > r[field]).length : null;
  }
}
function leaderboard(host) {
  const input = dataset.hosts[host];
  const rows = input.map(([id, offline, web, searches]) => {
    for (const score of [offline, web]) {
      assert(Number.isInteger(score) ? score >= 0 && score <= 9 : Object.hasOwn(dataset.reasons, score));
    }
    assert(Number.isInteger(web) ? Number.isInteger(searches) && searches >= 0 : searches === null);
    const total = [offline, web].every(Number.isInteger) ? offline + web : null;
    return { id, offline, web, searches, total };
  });
  assert.equal(new Set(rows.map(x => x.id)).size, rows.length);
  for (const field of ['offline', 'web', 'total']) rank(rows, field);
  return rows.sort((a, b) => (b.total ?? -1) - (a.total ?? -1) ||
    (b.offline ?? -1) - (a.offline ?? -1) || (b.web ?? -1) - (a.web ?? -1));
}
function summary(rows) {
  const scores = rows.flatMap(r => [r.offline, r.web]).filter(Number.isInteger);
  const pairs = rows.filter(r => r.total !== null);
  const never = pairs.filter(r => r.searches === 0);
  return {
    planned: 2 * rows.length, scored: scores.length, correct: sum(scores),
    perfect: scores.filter(n => n === 9).length, searchRuns: rows.filter(r => r.searches > 0).length,
    calls: sum(rows.map(r => r.searches ?? 0)), pairs: pairs.length,
    pairedOffline: sum(pairs.map(r => r.offline)), pairedWeb: sum(pairs.map(r => r.web)),
    upSameDown: [1, 0, -1].map(s => pairs.filter(r => Math.sign(r.web - r.offline) === s).length),
    noSearchPairs: never.length, changedWithoutSearch: never.filter(r => r.web !== r.offline).length
  };
}
function verifyRuns(tables, combined) {
  const runs = dataset.runs.map(values => {
    assert.equal(values.length, dataset.runFields.length);
    return Object.fromEntries(dataset.runFields.map((field, i) => [field, values[i]]));
  });
  const unique = new Set();
  const counts = Array.from({ length: 9 }, () => [0, 0, 0]);
  for (const r of runs) {
    assert(['offline', 'web'].includes(r.track));
    assert(/^[01-]{9}$/.test(r.marks));
    assert(r.elapsedSeconds > 0);
    const key = [r.host, r.id, r.track].join('/');
    assert(!unique.has(key));
    unique.add(key);
    const entry = tables[r.host].find(x => x.id === r.id);
    assert.equal(r.searches, r.track === 'web' ? entry.searches : 0);
    assert.equal([...r.marks].filter(m => m === '1').length, entry[r.track]);
    [...r.marks].forEach((mark, i) => { counts[i]['10-'.indexOf(mark)]++; });
    if (r.host === 'pi') {
      for (const value of [r.input, r.output, r.cacheRead, r.cacheWrite]) {
        assert(Number.isInteger(value) && value >= 0);
      }
      assert.equal(r.input + r.output + r.cacheRead + r.cacheWrite, r.totalTokens);
    } else {
      assert.equal(r.totalTokens, null);
    }
  }
  assert.equal(runs.length, combined.scored);
  assert.deepEqual(counts, dataset.items);
  return runs;
}
function evaluate() {
  const tables = Object.fromEntries(Object.keys(dataset.hosts).map(h => [h, leaderboard(h)]));
  const combined = summary(Object.values(tables).flat());
  assert.equal(combined.planned, 42);
  assert.equal(dataset.items.length, 9);
  for (const counts of dataset.items) {
    assert(counts.length === 3 && counts.every(n => Number.isInteger(n) && n >= 0));
    assert.equal(sum(counts), combined.scored);
  }
  assert.equal(sum(dataset.items.map(x => x[0])), combined.correct);
  const groups = Object.fromEntries(Object.entries(tables).map(([h, rows]) => [h, summary(rows)]));
  return { round: 1, combined, groups, tables, runs: verifyRuns(tables, combined), itemColumns: ['correct', 'wrong', 'blank'], items: dataset.items, reasons: dataset.reasons };
}
if (require.main === module) {
  const result = evaluate();
  if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
  else {
    console.table(result.groups);
    for (const [host, rows] of Object.entries(result.tables)) {
      console.log(host);
      console.table(rows);
    }
  }
}
module.exports = { evaluate };
