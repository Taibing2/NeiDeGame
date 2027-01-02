// Development only: npm install --no-save --package-lock=false jsdom@25
// node --test paper.test.js
'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInContext} = require('node:vm');
const {JSDOM} = require('jsdom');
const read = file => readFileSync(join(__dirname, file), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

function page(t, suffix = '', prepare = () => {}) {
  const dom = new JSDOM(read('index.html'), {
    url: 'https://paper.invalid/' + suffix, runScripts: 'outside-only', pretendToBeVisual: true
  });
  const w = dom.window, doc = w.document;
  t.after(() => w.close());
  w.HTMLCanvasElement.prototype.getContext = () => null;
  w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  w.HTMLDialogElement.prototype.close = function (value) {
    this.open = false;
    this.returnValue = value;
    this.dispatchEvent(new w.Event('close'));
  };
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLElement.prototype.scrollTo = function (x,y) {
    this.scrollLeft = Math.max(0,x);
    this.scrollTop = Math.max(0,y);
  };
  prepare(w);
  for (const node of doc.scripts) runInContext(read(node.getAttribute('src')), dom.getInternalVMContext());
  return {w, doc, $: sel => doc.querySelector(sel), all: sel => [...doc.querySelectorAll(sel)]};
}

test('The line strip scrolls inside one shrinkable column', t => {
  const {doc, $, all, w} = page(t);
  const style = doc.createElement('style');
  style.textContent = read('paper.css');
  doc.head.append(style);
  $('#openMapBtn').click();
  assert.equal(all('#routes button').length, 19);
  const css = sel => w.getComputedStyle($(sel));
  assert.match(css('#mapModal').gridTemplateColumns, /minmax\(0,\s*1fr\)/);
  assert.equal(css('#routeBar').minWidth, '0');
  assert.equal(css('#routes').overflowX, 'auto');
  assert.match(style.textContent, /@media \(max-width: 740px\)[^{]*\{[^@]*\.map-modal \{[^}]*margin: 0;[^}]*100dvh/);
});

test('Only the latest decode may change the map, including after a failed read', async t => {
  const {w,$} = page(t);
  const pic = $('#sheetImage'), port = $('#sheetPort'), file = $('#mapFile');
  const requests = [], revoked = [];
  let width = 388;
  Object.defineProperties(port, {
    clientWidth: {get: () => port.hidden ? 0 : width}, clientHeight: {value: 560}
  });
  Object.defineProperties(pic, {
    naturalWidth: {value:7087}, naturalHeight: {value:7087}, height: {get: () => pic.width}
  });
  w.URL.createObjectURL = f => 'blob:' + f.name;
  w.URL.revokeObjectURL = url => revoked.push(url);
  w.HTMLImageElement.prototype.decode = function () {
    assert.equal(this, pic);
    return new Promise((resolve, reject) => requests.push({resolve,reject}));
  };
  const select = name => {
    Object.defineProperty(file, 'files', {configurable:true, value:[{name,type:'image/jpeg'}]});
    file.dispatchEvent(new w.Event('change'));
  };
  $('#openMapBtn').click();
  select('slow');
  select('fast');
  assert.equal(requests.length, 2);
  requests[1].resolve();
  await tick();
  requests[0].reject(new Error('replaced'));
  await tick();
  assert.equal(pic.src, 'blob:fast');
  assert.equal($('#mapInfo').textContent, '7087 × 7087');
  assert.equal(pic.width, 388);
  const wheel = flags => port.dispatchEvent(new w.WheelEvent('wheel', {
    clientX:100, clientY:120, deltaY:-20, cancelable:true, ...flags
  }));
  assert.equal(wheel({ctrlKey:true}), false);
  assert(pic.width > width);
  const prev = pic.width;
  assert.equal(wheel({metaKey:true}), false);
  assert(pic.width > prev);
  $('#resetView').click();
  port.setPointerCapture = () => {};
  const pointer = (type, id, x) => {
    const event = new w.MouseEvent('pointer' + type, {clientX:x,clientY:100});
    Object.assign(event, {pointerId:id,pointerType:'touch'});
    port.dispatchEvent(event);
  };
  pointer('down', 1, 80);
  pointer('down', 2, 180);
  pointer('move', 2, 280);
  assert.equal(pic.width, 2 * width);
  assert.equal(port.scrollLeft, 80);
  pointer('up', 2, 280);
  pointer('move', 1, 50);
  assert.equal(port.scrollLeft, 110);
  pointer('cancel', 1, 50);
  pointer('move', 1, 80);
  assert.equal(port.scrollLeft, 110);
  width = 800;
  w.dispatchEvent(new w.Event('resize'));
  assert.equal(pic.width, 1600);
  $('#mapToggle').click();
  width = 388;
  $('#mapToggle').click();
  assert.equal(pic.width, 776);
  $('#resetView').click();
  assert.equal(port.scrollLeft, 0);
  select('slowAgain');
  select('bad');
  requests[3].reject(new Error('broken'));
  await tick();
  requests[2].resolve();
  await tick();
  assert.equal(port.hidden, true);
  assert.equal($('#network').hidden, false);
  assert.match($('#mapInfo').textContent, /无法读取/);
  assert.deepEqual(revoked, ['blob:slow','blob:fast','blob:slowAgain','blob:bad']);
});

const storageKey = 'twin-paper-v1';
const visit = async (w, n) => {
  const changed = new Promise(resolve => w.addEventListener('hashchange', resolve, {once:true}));
  w.location.hash = n;
  await changed;
  await tick();
};
function fill(w, input, value) {
  input.value = value;
  input.dispatchEvent(new w.Event('input'));
}

test('Apostrophes and spaces are optional, station clicks select only that name', t => {
  const {w, $, all} = page(t);
  $('#openMapBtn').click();
  for (const query of ['pinganli', 'PING AN LI', "Ping'anli", 'Ping’anli', '平 安 里']) {
    fill(w, $('#search'), query);
    const results = all('.stop mark').map(m => m.textContent);
    assert(results.length && results.every(name => name === '平安里'));
  }
  fill(w, $('#search'), '望京');
  assert(all('.stop mark').some(m => m.textContent === '望京西'));
  all('.stop').find(b => b.firstChild.textContent === '望京').click();
  assert.deepEqual(all('.stop mark').map(m => m.textContent), ['望京','望京']);
  const lines = new Map();
  for (const rail of all('.rail')) {
    for (const stop of rail.querySelectorAll('.stop span')) {
      const name = stop.textContent;
      if (!lines.has(name)) lines.set(name, new Set());
      lines.get(name).add(rail);
    }
  }
  const exchanges = new Set([...lines.keys()].filter(name => lines.get(name).size > 1));
  assert.equal(exchanges.size, 89);
  assert.deepEqual(new Set(all('.exchange span').map(s => s.textContent)), exchanges);
  for (const b of all('.stop')) assert.equal(b.classList.contains('exchange'), exchanges.has(b.firstChild.textContent));
});

test('Finale uses all four current drafts and copies nine numbered lines', async t => {
  const old = [{inputs:{0:'旧稿',1:'火',2:'<测试>'},work:{},marked:{0:true}},[null,null]];
  const {w,$,all,doc} = page(t, '?lang=en#9', w => w.sessionStorage.setItem(storageKey,JSON.stringify(old)));
  assert.equal(doc.documentElement.lang,'en');
  assert.equal($('#worldTitle').textContent,'Finale');
  assert.equal(w.sessionStorage.getItem(storageKey),null);
  const answers = () => all('.stem-seal small').map(e => e.textContent);
  assert.deepEqual(answers(), ['旧稿','火','<测试>','Unsolved']);
  await visit(w,1);
  assert.equal($('.station-answer input').value,'旧稿');
  fill(w, $('.station-answer input'), '  新稿  ');
  await visit(w,4);
  fill(w, $('.station-answer input'),'第四');
  $('.expr-clause').click();
  await visit(w,9);
  assert.deepEqual(answers(), ['新稿','火','<测试>','第四']);
  fill(w, $('#seal'), '第九');
  $('#seal').form.querySelector('button').click();
  await tick();
  assert.equal($('.status-tag').textContent,'Saved');
  const saved = w.localStorage.getItem(storageKey);
  const again = page(t, '#9', w => w.localStorage.setItem(storageKey, saved));
  assert.equal(again.$('#worldTitle').textContent, '终');
  assert.equal(again.$('#seal').value, '第九');
  assert.equal(again.$('.stem-seal small').textContent, '新稿');
  assert.equal(again.$('.status-tag').textContent, '已记');
  await visit(again.w, 4);
  assert.equal(again.$('.expr-clause').getAttribute('aria-pressed'), 'true');
  const expected = '1. 新稿\n2. 火\n3. <测试>\n4. 第四\n5. \n6. \n7. \n8. \n9. 第九';
  $('#copyAnswers').click();
  assert.equal($('#manualCopy').hidden,false);
  assert.equal($('#answerText').value,expected);
  let copied;
  Object.defineProperty(w.navigator,'clipboard',{value:{writeText: async value => { copied = value; }}});
  $('#copyAnswers').click();
  await tick();
  assert.equal(copied,expected);
  assert.equal($('#manualCopy').hidden,true);
  assert.equal($('#copyAnswers').textContent,'Copied');
});

test('Notes leave inked squares unchanged, bookmarks and paths survive reopening', async t => {
  const {w,$,all} = page(t,'?lang=en#1');
  const ink = all('.sym-btn')[0], note = all('.sym-btn')[1];
  ink.click();
  all('.writing-mode button')[1].click();
  assert.equal(note.disabled, true);
  note.click();
  assert.equal(JSON.parse(w.localStorage.getItem(storageKey))[0].work.a1_notes_0[0][0], '');
  all('.s-cell')[1].click();
  note.click();
  const [save,restore] = all('.palette-box .btn-row:last-of-type button');
  save.click();
  note.click();
  restore.click();
  await tick();
  assert.equal($('#confirmMessage').textContent,'Restore the saved grid and notes?');
  $('#confirmModal [value=yes]').click();
  await tick();
  assert.equal(all('.s-cell')[1].dataset.ink, '□');
  await visit(w,7);
  $('.snake-square').click();
  const saved = w.localStorage.getItem(storageKey);
  const again = page(t, '#7', w => w.localStorage.setItem(storageKey,saved));
  assert(again.$('.snake-square.on'));
  await visit(again.w,1);
  assert.equal(again.$('.s-cell').dataset.ink,'△');
  assert.equal(again.all('.s-cell')[1].dataset.ink, '□');
  assert(!again.$('.palette-box [title="恢复已留盘面和候选"]').disabled);
});

test('Invalid or unavailable storage still permits solving and copying', t => {
  const {w,$} = page(t, '#1', w => {
    w.localStorage.setItem(storageKey, JSON.stringify([{work:{a1_grid_0:[1],a1_sel_0:[6,12]},inputs:{}},null]));
    w.Storage.prototype.setItem = () => { throw new Error('blocked'); };
  });
  $('.sym-btn').click();
  fill(w, $('.station-answer input'),'草稿');
  $('.station-answer button').click();
  assert.match($('.feedback').textContent,/无法保存/);
  $('#copyAnswers').click();
  assert.match($('#answerText').value,/^1\. 草稿/);
});

test('Snake example resets first, then opens the exact station. Esc handles stalled animations', async t => {
  const {w,$} = page(t, '?lang=en#3');
  $('.snake-example').click();
  await tick();
  const zoom = $('#plateZoom'), plate = $('#plateModal');
  assert.match(zoom.title, /^Show on map/);
  $('#plateImage').click();
  await tick();
  assert.equal(zoom.textContent, 'Reset');
  assert(!zoom.hasAttribute('aria-haspopup'));
  zoom.click();
  await tick();
  assert(!$('#mapModal').open && !$('#platePort').classList.contains('enlarged'));
  assert.match(zoom.title,/^Show on map/);
  $('#plateForward').click();
  await tick();
  assert.equal(zoom.title,'Show on map · 天通苑');
  zoom.click();
  assert($('#mapModal').open);
  assert.equal($('#network mark').textContent,'天通苑');
  $('#mapClose').click();
  $('#plateImage').click();
  plate.animate = () => ({finished:new Promise(() => {}), cancel(){}});
  const closed = new Promise(resolve => plate.addEventListener('close', resolve, {once:true}));
  plate.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',cancelable:true}));
  await closed;
  assert(!plate.open && !plate.classList.contains('is-leaving'));
  await visit(w,7);
  assert.equal($('.snake-mini polyline').getAttribute('stroke'),'var(--accent)');
  assert.match($('#scrollScene').getAttribute('aria-label'), /東/);
  assert.match(read('paper.css'),/@keyframes cinnabar/);
  assert.match(read('paper.css'),/@media print/);
});

test('The animation reaches the puzzle body on every page', async t => {
  const animated = new Set();
  const {w,$} = page(t, '#1', w => {
    w.HTMLElement.prototype.animate = function () {
      animated.add(this);
      return {cancel(){}};
    };
  });
  for (let i = 1; i <= 9; i++) {
    if (i !== 1) await visit(w, i);
    assert(animated.has($(i === 9 ? '.meta-examples' : '.bench')));
  }
});
