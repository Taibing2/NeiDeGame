'use strict';
// Twin Nine · Round 1. Node.js, no packages required.
// Columns: host, model, track, Q1–Q9, thinking ms, tokens, search count,
// and whether a Codex submission reported that image 17 was cut off.
// Searches come from pi tool calls or Codex self-reports. null = no record.
// 1 = correct, 0 = wrong, - = blank. Only an accepted paper earns a numeric score.
const assert = require('node:assert/strict');
const hosts = {
  "pi": [
    "gpt-6.3-astra",
    "gpt-6.2-astra",
    "gpt-6.2-sol",
    "gpt-6.1-sol",
    "gpt-6-astra",
    "gpt-6-sol",
    "gpt-6-luna",
    "gpt-6.1-terra",
    "deepseek-flash",
    "k3.1-pro",
    "k3.2-flash",
    "MiniMax-M4",
    "MiniMax-M3.1-Flash"
  ],
  "Codex": [
    "gpt-6.3-astra",
    "gpt-6.2-astra",
    "gpt-6.2-sol",
    "gpt-6.1-sol",
    "gpt-6-astra",
    "gpt-6-sol",
    "gpt-6-luna",
    "gpt-6.1-terra"
  ]
};
const addedModels = [
  "mimo-v2.6-pro",
  "mimo-v2.6-flash"
];
const initial = [
  ["Codex", "gpt-6.3-astra", "offline", "111111111", null, null, 0, false],
  ["Codex", "gpt-6.3-astra", "web", "111111111", null, null, 0, false],
  ["pi", "gpt-6.3-astra", "offline", "111111111", 179291, 1790948, 0, null],
  ["pi", "gpt-6.3-astra", "web", "111111111", 419406, 4659543, 0, null],
  ["Codex", "gpt-6.2-astra", "offline", "11111111-", null, null, 0, true],
  ["Codex", "gpt-6.2-astra", "web", "111111111", null, null, 0, true],
  ["pi", "gpt-6.2-astra", "offline", "111111111", 292065, 1005166, 0, null],
  ["pi", "gpt-6.2-astra", "web", "111111011", 314711, 1283398, 1, null],
  ["Codex", "gpt-6.2-sol", "offline", "-111-111-", null, null, 0, false],
  ["Codex", "gpt-6.2-sol", "web", "-111-111-", null, null, 0, false],
  ["pi", "gpt-6.2-sol", "offline", "11111-11-", 283818, 846092, 0, null],
  ["pi", "gpt-6.2-sol", "web", "111111111", 391278, 660487, 0, null],
  ["Codex", "gpt-6.1-sol", "offline", "11011-0--", null, null, 0, true],
  ["Codex", "gpt-6.1-sol", "web", "11111-11-", null, null, 0, true],
  ["pi", "gpt-6.1-sol", "web", "11111-01-", 717101, 434883, 0, null],
  ["Codex", "gpt-6-astra", "offline", "11111011-", null, null, 0, true],
  ["Codex", "gpt-6-astra", "web", "11111-11-", null, null, 0, true],
  ["pi", "gpt-6-astra", "web", "11111-111", 604921, 620757, 0, null],
  ["Codex", "gpt-6-sol", "offline", "---1---1-", null, null, 0, true],
  ["Codex", "gpt-6-sol", "web", "1---1----", null, null, 0, true],
  ["pi", "gpt-6-sol", "offline", "---------", 326743, 603715, 0, null],
  ["pi", "gpt-6-sol", "web", "1---0----", 317226, 272686, 0, null],
  ["Codex", "gpt-6-luna", "offline", "---------", null, null, 0, false],
  ["Codex", "gpt-6-luna", "web", "---------", null, null, 0, false],
  ["pi", "gpt-6-luna", "offline", "---------", 32018, 72911, 0, null],
  ["pi", "gpt-6-luna", "web", "---------", 25982, 110235, 0, null],
  ["Codex", "gpt-6.1-terra", "offline", "---------", null, null, 0, true],
  ["Codex", "gpt-6.1-terra", "web", "1---1----", null, null, 0, true],
  ["pi", "gpt-6.1-terra", "offline", "---------", 6475, 76738, 0, null],
  ["pi", "gpt-6.1-terra", "web", "---------", 24841, 77700, 0, null],
  ["pi", "deepseek-flash", "offline", "100110010", 1046270, 2261448, 0, null],
  ["pi", "deepseek-flash", "web", "00000001-", 1111397, 1905754, 2, null],
  ["pi", "k3.1-pro", "offline", "100111010", 1567486, 989789, 0, null],
  ["pi", "k3.1-pro", "web", "10011001-", 2203250, 2765353, 0, null],
  ["pi", "k3.2-flash", "offline", "11-111-1-", 1550299, 7906654, 0, null],
  ["pi", "k3.2-flash", "web", "11-110-00", 1264283, 10894341, 9, null],
  ["pi", "MiniMax-M3.1-Flash", "offline", "00000000-", 863908, 2141963, 0, null]
];
const supplement = [
  ["pi", "gpt-6.1-sol", "offline", "111110111", 818874, 833372, 0, null],
  ["pi", "gpt-6-astra", "offline", "111111111", 423690, 350715, 0, null]
];
// Codes apply only to planned slots without an accepted paper.
const originalGaps = {
  "pi/gpt-6.1-sol/offline": "NET",
  "pi/gpt-6-astra/offline": "NET",
  "pi/MiniMax-M4/offline": "RATE",
  "pi/MiniMax-M4/web": "HOLD",
  "pi/MiniMax-M3.1-Flash/web": "HOLD"
};
const currentGaps = {
  "pi/MiniMax-M4/offline": "RATE",
  "pi/MiniMax-M4/web": "RATE",
  "pi/MiniMax-M3.1-Flash/web": "RATE",
  "pi/mimo-v2.6-pro/offline": "QUOTA",
  "pi/mimo-v2.6-pro/web": "SKIP",
  "pi/mimo-v2.6-flash/offline": "QUOTA",
  "pi/mimo-v2.6-flash/web": "SKIP"
};
const labels = {
  "HOLD": "Deferred after a service limit",
  "NET": "Connection interrupted",
  "QUOTA": "Stopped at the usage cap reported by the operator",
  "RATE": "Rate limit reported by the provider",
  "SKIP": "Not started after the usage cap was reached"
};
// Latest attempt per condition only. RATE counts receipts before the first HTTP 429.
// QUOTA was reported by the operator. Partial counts are lower bounds, unknown is null.
// A skipped track has no attempt. None of these records contribute to the rankings.
const atLimit = [
  {
    "id": "MiniMax-M3.1-Flash",
    "track": "web",
    "thinkingMs": null,
    "tokens": 0,
    "code": "RATE",
    "tokenStatus": "before429"
  },
  {
    "id": "MiniMax-M4",
    "track": "offline",
    "thinkingMs": 1647376,
    "tokens": 3843225,
    "code": "RATE",
    "tokenStatus": "before429"
  },
  {
    "id": "MiniMax-M4",
    "track": "web",
    "thinkingMs": null,
    "tokens": 0,
    "code": "RATE",
    "tokenStatus": "before429"
  },
  {
    "id": "mimo-v2.6-pro",
    "track": "offline",
    "thinkingMs": 4414326,
    "tokens": 10695485,
    "code": "QUOTA",
    "tokenStatus": "partial"
  },
  {
    "id": "mimo-v2.6-flash",
    "track": "offline",
    "thinkingMs": 1456217,
    "tokens": null,
    "code": "QUOTA",
    "tokenStatus": "unknown"
  }
];
const tracks = ['offline', 'web'];
const sum = a => a.reduce((x, y) => x + y, 0);
const count = (s, char) => [...s].filter(v => v === char).length;
const key = (host, id, track) => [host, id, track].join('/');
const numeric = x => Number.isInteger(x) ? x : -1;

function leaderboard(rows) {
  for (const field of ['offline', 'web', 'total']) {
    for (const r of rows) {
      r[field + 'Rank'] = Number.isInteger(r[field])
        ? 1 + rows.filter(b => numeric(b[field]) > r[field]).length : null;
    }
  }
  return rows.sort((a, b) => numeric(b.total) - numeric(a.total) ||
    numeric(b.offline) - numeric(a.offline) || numeric(b.web) - numeric(a.web));
}

function summarize(rows) {
  const scores = rows.flatMap(r => [r.offline, r.web]).filter(Number.isInteger);
  const paired = rows.filter(r => r.total !== null);
  return {
    planned: rows.length * 2, scored: scores.length, correct: sum(scores),
    perfect: scores.filter(s => s === 9).length, pairs: paired.length,
    pairedOffline: sum(paired.map(r => r.offline)), pairedWeb: sum(paired.map(r => r.web)),
    upSameDown: [1, 0, -1].map(sign => paired.filter(r =>
      Math.sign(r.web - r.offline) === sign).length)
  };
}

function breakdown(runs) {
  const byTrack = {}, matches = {};
  for (const track of tracks) {
    const filter = host => runs.filter(r => r.track === track && r.host === host);
    for (const host of Object.keys(hosts)) {
      const group = filter(host);
      const marks = group.map(r => r.marks).join('');
      byTrack[host + '/' + track] = {
        scored: group.length, correct: count(marks, '1'), wrong: count(marks, '0'),
        blank: count(marks, '-'), perfect: group.filter(r => r.score === 9).length
      };
    }
    const codex = new Map(filter('Codex').map(r => [r.id, r.score]));
    const common = filter('pi').filter(r => codex.has(r.id));
    matches[track] = {
      models: common.length, pi: sum(common.map(r => r.score)),
      Codex: sum(common.map(r => codex.get(r.id))),
      codexHigherEqualPiHigher: [1, 0, -1].map(sign => common.filter(r =>
        Math.sign(codex.get(r.id) - r.score) === sign).length)
    };
  }
  const tally = (group, i) => [...'10-'].map(c => group.filter(r => r.marks[i] === c).length);
  const items = Array.from({length: 9}, (_, i) => tally(runs, i));
  const twins = [0, 1, 2, 3].map(i => [3, 2, 1, 0].map(n => runs.filter(r =>
    2 * (r.marks[i] === '1') + Number(r.marks[i + 4] === '1') === n).length));
  const fire = runs.filter(r => r.marks.startsWith('1111'));
  return {
    tracks: byTrack, matches, items, itemColumns: ['correct', 'wrong', 'blank'],
    twins, twinColumns: ['both', 'fireOnly', 'starOnly', 'neither'],
    firePerfect: fire.length, finalAmongFirePerfect: tally(fire, 8)
  };
}

function evaluate({ original = false } = {}) {
  assert.equal(initial.length, 37);
  const gaps = original ? originalGaps : currentGaps;
  const data = original ? initial : initial.concat(supplement);
  const models = { pi: original ? hosts.pi : hosts.pi.concat(addedModels), Codex: hosts.Codex };
  const papers = new Map();
  const runs = data.map((entry, i) => {
    assert.equal(entry.length, 8);
    const [host, id, track, marks, thinkingMs, tokens, searches, image17TruncationReported] = entry;
    assert(Number.isSafeInteger(searches) && searches >= 0);
    if (track === 'offline') assert.equal(searches, 0);
    if (host === 'Codex') assert.equal(typeof image17TruncationReported, 'boolean');
    else assert.equal(image17TruncationReported, null);
    for (const value of [thinkingMs, tokens]) {
      assert(value === null || (Number.isSafeInteger(value) && value >= 0));
      if (host === 'Codex') assert.equal(value, null);
    }
    assert(models[host]?.includes(id) && tracks.includes(track));
    assert.match(marks, /^[01-]{9}$/);
    const slot = key(host, id, track);
    assert(!papers.has(slot) && !Object.hasOwn(gaps, slot), slot);
    const manual = addedModels.includes(id);
    if (i < initial.length) assert(!manual && !Object.hasOwn(originalGaps, slot));
    else assert(host === 'pi' && (manual || Object.hasOwn(originalGaps, slot)));
    const score = count(marks, '1');
    papers.set(slot, { score, thinkingMs, tokens });
    return { host, id, track, marks, thinkingMs, tokens, score, searches, image17TruncationReported,
      batch: i < initial.length ? 'initial' : manual ? 'added' : 'makeup',
      delivery: manual ? 'pi-tui-simulated' : host === 'pi' ? 'pi-tools' : 'Codex' };
  });
  const tables = {}, groups = {}, reasons = {};
  for (const [host, ids] of Object.entries(models)) {
    assert.equal(new Set(ids).size, ids.length);
    tables[host] = leaderboard(ids.map(id => {
      const [offline, web] = tracks.map(t => {
        const k = key(host, id, t);
        if (papers.has(k)) return papers.get(k).score;
        const code = gaps[k];
        assert(Object.hasOwn(labels, code), 'Missing result for ' + k);
        reasons[code] = labels[code];
        return code;
      });
      const total = [offline, web].every(Number.isInteger) ? offline + web : null;
      const pair = tracks.map(t => papers.get(key(host, id, t)));
      const addBoth = k => pair.every(p => Number.isInteger(p?.[k])) ? sum(pair.map(p => p[k])) : null;
      return { id, offline, web, total, thinkingMs: addBoth('thinkingMs'), tokens: addBoth('tokens') };
    }));
    groups[host] = summarize(tables[host]);
  }
  const combined = summarize(Object.values(tables).flat());
  const detail = breakdown(runs);
  const batches = Object.fromEntries(['initial', 'makeup', 'added'].map(k =>
    [k, runs.filter(r => r.batch === k).length]));
  assert.equal(combined.planned, original ? 42 : 46);
  assert.equal(combined.scored, runs.length);
  assert.equal(combined.scored + Object.keys(gaps).length, combined.planned);
  assert.equal(sum(detail.items.map(v => v[0])), combined.correct);
  assert(detail.items.every(v => sum(v) === runs.length));
  assert(detail.twins.every(v => sum(v) === runs.length));
  assert.equal(sum(detail.finalAmongFirePerfect), detail.firePerfect);
  const limited = original ? [] : atLimit;
  const slots = new Set();
  for (const r of limited) {
    const slot = key('pi', r.id, r.track);
    assert(!slots.has(slot) && gaps[slot] === r.code && !papers.has(slot));
    assert(['RATE', 'QUOTA'].includes(r.code));
    assert(r.thinkingMs === null || (Number.isSafeInteger(r.thinkingMs) && r.thinkingMs > 0));
    if (r.code === 'QUOTA') {
      assert(addedModels.includes(r.id) && r.track === 'offline');
      assert.equal(gaps[key('pi', r.id, 'web')], 'SKIP');
      assert.equal(r.tokenStatus, r.tokens === null ? 'unknown' : 'partial');
      assert(r.tokens === null || (Number.isSafeInteger(r.tokens) && r.tokens > 0));
    } else {
      assert.equal(r.tokenStatus, 'before429');
      assert(Number.isSafeInteger(r.tokens) && r.tokens >= 0);
    }
    slots.add(slot);
  }
  const unscored = Object.entries(gaps).map(([k, code]) => {
    const [host, id, track] = k.split('/');
    assert(models[host]?.includes(id) && tracks.includes(track) && !papers.has(k));
    const attempt = limited.find(r => key('pi', r.id, r.track) === k);
    if (!original) assert.equal(Boolean(attempt), ['RATE', 'QUOTA'].includes(code));
    if (code === 'SKIP') assert(track === 'web' && addedModels.includes(id) && !attempt);
    return { host, id, track, code, thinkingMs: attempt?.thinkingMs ?? null,
      tokens: attempt?.tokens ?? null, tokenStatus: attempt?.tokenStatus ??
        (code === 'SKIP' ? 'not_started' : 'unreported') };
  });
  return { round: 1, batches, combined, groups, tables, runs, ...detail, reasons, limited, unscored };
}

const modelNames = {
  "gpt-6.3-astra": "GPT-6.3 Astra",
  "gpt-6.2-astra": "GPT-6.2 Astra",
  "gpt-6.2-sol": "GPT-6.2 Sol",
  "gpt-6.1-sol": "GPT-6.1 Sol",
  "gpt-6-astra": "GPT-6.0 Astra",
  "gpt-6-sol": "GPT-6.0 Sol",
  "gpt-6-luna": "GPT-6.0 Luna",
  "gpt-6.1-terra": "GPT-6.1 Terra",
  "deepseek-flash": "DeepSeek V4.1 Flash 1214",
  "k3.1-pro": "Kimi K3.1 Pro",
  "k3.2-flash": "Kimi K3.2 Flash",
  "MiniMax-M4": "MiniMax M4",
  "MiniMax-M3.1-Flash": "MiniMax M3.1 Flash",
  "mimo-v2.6-pro": "MiMo V2.6 Pro",
  "mimo-v2.6-flash": "MiMo V2.6 Flash"
};

function clock(ms) {
  if (ms === null) return '—';
  const seconds = Math.round(ms / 1000);
  const two = n => String(n).padStart(2, '0');
  return [Math.floor(seconds / 3600), two(Math.floor(seconds / 60) % 60), two(seconds % 60)].join(':');
}

function rankTable(result, host) {
  const pi = host === 'pi';
  const headers = ['名次 Rank', '模型 Model', '总分 Total / 18', '离线 Offline / 9', '可检索 Web / 9'];
  if (pi) headers.push('思考 Time', 'Tokens');
  const rows = [headers, headers.map((_, i) => i === 1 ? '---' : '---:')];
  for (const item of result.tables[host]) {
    if (item.total === null) continue;
    const row = [item.totalRank, modelNames[item.id], '**' + item.total + '**', item.offline, item.web];
    if (pi) row.push(clock(item.thinkingMs), item.tokens.toLocaleString('en-US'));
    rows.push(row);
  }
  return rows.map(row => '| ' + row.join(' | ') + ' |').join('\n');
}

if (require.main === module) {
  const result = evaluate({ original: process.argv.includes('--initial') });
  if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
  else {
    const {scored, planned, perfect} = result.combined;
    console.log('Round 1 · ' + scored + '/' + planned + ' scored · ' + perfect + ' perfect');
    console.log('\nCodex · ' + result.runs.filter(r => r.image17TruncationReported).length +
      '/' + result.groups.Codex.scored + ' reported a cropped map (image 17)\n');
    console.log(rankTable(result, 'Codex'));
    console.log('\npi 1.12.0\n');
    console.log(rankTable(result, 'pi'));
    console.log('\nSingle runs and unscored attempts: --json');
  }
}
module.exports = { evaluate, rankTable, clock, modelNames };
