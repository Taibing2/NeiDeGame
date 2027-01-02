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
