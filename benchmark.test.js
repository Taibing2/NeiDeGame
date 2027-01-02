'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {join} = require('node:path');
const {tmpdir} = require('node:os');
const {spawnSync} = require('node:child_process');
const {evaluate, rankTable, clock, modelNames} = require('./benchmark-r1');
const {readPaper, makeKey, grade} = require('./verify-answers');
const read = file => fs.readFileSync(join(__dirname, file),'utf8');

test('Both snapshots preserve scores and distinguish search permission from use', () => {
  const initial = evaluate({original:true}), final = evaluate();
  assert.equal(initial.combined.planned,42);
  assert.equal(initial.combined.scored,37);
  assert.deepEqual(final.runs.slice(0,37),initial.runs);
  assert.equal(final.combined.planned,46);
  assert.equal(final.combined.scored,39);
  assert.equal(final.combined.correct,185);
  assert.equal(final.combined.perfect,8);
  assert.equal(final.runs.filter(r => r.track === 'web').length,19);
  assert.deepEqual(final.runs.filter(r => r.searches).map(r => [r.id,r.searches]),[
    ['gpt-6.2-astra',1],['deepseek-flash',2],['k3.2-flash',9]
  ]);
  assert.equal(final.runs.filter(r => r.image17TruncationReported).length,10);
  assert.equal(final.runs.filter(r => r.host === 'Codex').length,16);
  assert.deepEqual(final.tables.pi.slice(0,4).map(row => row.totalRank),[1,2,2,4]);
  assert(final.unscored.every(r => !Object.hasOwn(r,'score')));
});

test('README and both reports reproduce the ranked pairs. RUNS keeps all slots', () => {
  const result = evaluate();
  for (const file of ['README.md','BENCHMARK.md','BENCHMARK.en.md','RUNS.md']) {
    const doc = read(file);
    assert.equal(doc.match(/^\| ---/gm).length,2);
    assert(doc.indexOf('# Codex') < doc.indexOf('# pi 1.12.0'));
    if (file === 'RUNS.md') continue;
    for (const host of ['Codex','pi']) {
      const table = rankTable(result, host);
      assert(doc.includes(file === 'README.md' ? table : table.split('\n').slice(1).join('\n')));
    }
  }
  for (const section of read('RUNS.md').split(/^## /m).slice(1)) {
    const host = section.startsWith('Codex') ? 'Codex' : 'pi';
    const lines = section.split('\n').filter(s => s.startsWith('| ')).slice(2);
    assert.equal(lines.length,result.groups[host].planned);
    for (const run of [...result.runs,...result.unscored].filter(v => v.host === host)) {
      const row = lines.find(s => s.startsWith('| ' + modelNames[run.id] + ' | ' + run.track + ' |'));
      assert(row);
      const cells = row.split('|').slice(1,-1).map(s => s.trim());
      assert.equal(cells[3], String(run.code || run.score));
      if (run.marks) {
        assert.equal(cells[4], String(run.searches));
        assert.equal(cells[5].replace(/[^01-]/g,''),run.marks);
        if (host === 'Codex') assert.equal(cells[8],run.image17TruncationReported ? '有 Yes' : '—');
      }
      if (host === 'pi') assert.equal(cells[8],clock(run.thinkingMs));
    }
  }
});

test('Paired times are rounded once, after summing milliseconds', () => {
  const {tables,runs} = evaluate();
  const extraSecond = tables.pi.filter(r => {
    if (r.total === null) return false;
    const values = runs.filter(s => s.host === 'pi' && s.id === r.id).map(s => s.thinkingMs);
    assert.equal(r.thinkingMs,values[0] + values[1]);
    return Math.round(r.thinkingMs/1000) === values.reduce((sum,v) => sum + Math.round(v/1000),0) + 1;
  });
  assert.deepEqual(extraSecond.map(r => r.id), ['gpt-6.3-astra','k3.2-flash','k3.1-pro','deepseek-flash']);
  assert.equal(clock(598697),'0:09:59');
});

test('Offline checking handles copied answers, empty lines, UTF-8 and invalid input', () => {
  const paper = 'é\nb\nc\nd\ne\nf\ng\nh\ni';
  const key = makeKey(readPaper(paper));
  const numbered = '\uFEFF1. e\u0301\r\n2. b\r\n3. other\r\n4. d\r\n5. \r\n6. wrong\r\n7. g\r\n8. h\r\n9. i\r\n';
  assert.deepEqual(grade(readPaper(numbered),key), {marks:'1101-0111',score:6});
  assert.equal(grade(readPaper(paper),key).score,9);
  assert.equal(grade(readPaper('\n'.repeat(8)),key).score,0);
  assert.throws(() => readPaper(paper.slice(2)),/nine lines/);
  assert.throws(() => readPaper(numbered.replace('2.','3.')),/order/);
  assert.throws(() => makeKey(readPaper(numbered)),/nonblank/);
  assert.throws(() => grade(readPaper(paper),{}),/Invalid/);
});

test('CLI keeps the key separate, never overwrites it and prints only marks and score', t => {
  const dir = fs.mkdtempSync(join(tmpdir(),'twin-nine-test-'));
  t.after(() => fs.rmSync(dir,{recursive:true,force:true}));
  const file = join(dir,'key.json');
  const run = (input, ...args) => spawnSync(process.execPath,[join(__dirname,'verify-answers.js'),...args,file],{input,encoding:'utf8'});
  const sample = Array.from({length:9},(_,i) => 'test answer ' + i).join('\n');
  const created = run(sample,'--make-key');
  assert.equal(created.status,0);
  assert.equal(created.stdout,'');
  assert(!fs.readFileSync(file,'utf8').includes('test answer'));
  assert.notEqual(run(sample.replace('0','1'),'--make-key').status,0);
  assert.equal(run(sample).stdout,'111111111 9/9\n');
  assert.notEqual(run('one answer').status,0);
});
