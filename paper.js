(() => {
  'use strict';

  const REGION_NAMES = [
    ['阏逢', '柔兆', '上章', '玄黓'],
    ['旃蒙', '强圉', '重光', '昭阳']
  ];
  const PUZZLE_TITLES = ['井井有条', '曲径通幽', '明察秋毫', '学贯中西'];
  const SVG = PRINTS;

  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  const INK_NAMES = ['青', '蓝', '白', '黑', '黄', '红'];
  function sealBadge(value) {
    const i = INK_NAMES.indexOf(value);
    return el('span', value, `seal-badge${i >= 0 ? ' mineral pigment-' + i : ''}`);
  }

  const A1_SYMS = ['△', '□', '○', '◇', '☆', '✙'];
  const A1_CLUES = [
    ['−{天桥}', '−{天桥, 白堆子}', '−{军事博物馆}', '＋{南锣鼓巷}', '＋{白堆子}', '−{白堆子}'],
    ['−{北京南站}', '−{古城, 天桥}', '＋{天桥, 七里庄}', '＋{大望路}', '−{古城, 枣营}', '−{南锣鼓巷, 七里庄}'],
    ['−{枣营}', '＋{金台路}', '−{金台路}', '＋{六里桥}', '＋{国家图书馆}', '＋{大望路}'],
    ['＋{科怡路}', '−{白堆子}', '−{白堆子}', '−{古城, 七里庄}', '−{白堆子}', 'STAMP'],
    ['−{陶然亭}', '−{陶然亭}', '−{古城}', '＋{西苑}', '＋{永定门外}', '−{国家图书馆}'],
    ['＋{北宫门}', '−{古城}', '＋{金台路}', '＋{大望路}', '−{永定门外}', '−{古城}']
  ];
  const A1_TAGS = { '0,0': '❸', '1,5': '❶', '4,5': '❷' };
  const E1_ROWS = [
    'TSSTWHHEW',
    'SOEAEASTO',
    'ETWEEWNSO',
    'UTHSOUOOU',
    'OSTSTURUA',
    'ANEAEHTTN',
    'ANUTONAHT',
    'NWONTSEWS',
    'ERRTHEAST'
  ];
  const E1_DOTS = new Set([
    '0,2', '0,3', '0,6', '0,8',
    '1,4', '1,5', '2,2', '2,8',
    '3,0', '3,2', '3,4', '3,6',
    '4,1', '4,4', '4,6', '4,7',
    '5,2', '5,3', '5,4', '5,5', '5,6', '5,7',
    '6,5', '6,8', '7,3', '7,4', '7,6', '8,6'
  ]);

  const D4_SPECIMENS = [
    ['/平安里/', '1'],
    ['/苏州街/', '2'],
    ['/惠新西街北口/', '3'],
    ['(广渠门内)', '广渠门外'],
    ['[东坝，西]', '东坝西'],
    ['[六里桥东，东]', '六里桥'],
    ['{(惠新西街北口)，南锣鼓巷}', '南'],
    ['{和平西桥，和平里北街}', '×（和·平）'],
    ['〈[六里桥东，东]，公主坟〉', '10'],
    ['〈西直门，东直门〉', '×（2·13）'],
    ['|10，火器营，知春里|', '巴沟'],
    ['|2，鼓楼大街，前门|', '×（积水潭·安定门）'],
    ['《/苏州街/，(东直门)，门》', '阜成门'],
    ['《2，车公庄，和》', '×（和平门·雍和宫）'],
    ['《6，十里堡，黄》', '黄渠'],
    ['|10，莲花桥，金台夕照|', '六里桥']
  ];
  const D4_OPERATOR = {
    '《': '0', '》': '0', '〈': '1', '〉': '1', '|': '2',
    '{': '3', '}': '3', '[': '4', ']': '4', '(': '5', ')': '5', '/': '6'
  };
  const $ = (id) => document.getElementById(id);
  function puzzleName(rd, idx) {
    return REGION_NAMES[Number(rd)][idx];
  }
  function cardHeading(tag, name, subtitle) {
    const title = el(tag);
    title.append(name);
    title.tabIndex = -1;
    if (subtitle) {
      title.insertAdjacentHTML('beforeend', SVG.renderTitleOrbSvg());
      if (subtitle === PUZZLE_TITLES[2]) title.append(el('span','明','bright-clue'),'察秋毫');
      else if (subtitle === PUZZLE_TITLES[3]) title.append('学贯', el('u','中西','west-clue'));
      else title.append(subtitle);
      const label = part => typeof part === 'string' ? part : part.textContent.replace(/　/g, '〔污损〕');
      title.setAttribute('aria-label', label(name) + ' ◯ ' + label(subtitle));
    }
    return title;
  }

  const names = [...REGION_NAMES.flat(), '著雍'];
  const state = {inputs: {}, work: {}, marked: {}};
  const bookmarksByVolume = [null, null], copy = value => JSON.parse(JSON.stringify(value));
  const navButtons = [], pages = new Map();
  const memoryKey = 'twin-paper-v1';
  function remember() {
    const data = JSON.stringify([state, bookmarksByVolume]);
    try {
      localStorage.setItem(memoryKey, data);
      return 'local';
    } catch {
      try {
        sessionStorage.setItem(memoryKey, data);
        return 'session';
      } catch {
        return 'none';
      }
    }
  }
  function restore() {
    const validCell = (pair, n) => Array.isArray(pair) && pair.length === 2 &&
      pair.every(v => Number.isInteger(v) && v >= 0 && v < n);
    const validGrid = grid => Array.isArray(grid) && grid.length === 6 &&
      grid.every(row => Array.isArray(row) && row.length === 6 &&
        row.every(v => typeof v === 'string' && [...v].every(c => A1_SYMS.includes(c))));
    for (const store of ['localStorage','sessionStorage']) {
      let saved;
      try { saved = JSON.parse(window[store].getItem(memoryKey)); } catch { continue; }
      if (!Array.isArray(saved) || !saved[0]?.inputs || !saved[0]?.work) continue;
      const [{inputs, work, marked}, slots] = saved;
      names.forEach((_, i) => {
        const key = i === 8 ? 'seal' : i;
        if (typeof inputs[key] !== 'string') return;
        state.inputs[key] = inputs[key].slice(0,128);
        if (state.inputs[key].trim() && marked?.[i]) state.marked[i] = true;
      });
      for (const rd of [0,1]) {
        for (const key of ['a1_grid_', 'a1_notes_']) {
          if (validGrid(work[key+rd])) state.work[key+rd] = work[key+rd];
        }
        const path = work['e1_path_'+rd], cell = work['a1_sel_'+rd], slot = slots?.[rd];
        if (Array.isArray(path) && path.length <= 18 && path.every(pair => validCell(pair,9))) state.work['e1_path_'+rd] = path;
        if (validCell(cell,6)) state.work['a1_sel_'+rd] = cell;
        state.work['a1_pencil_'+rd] = !!work['a1_pencil_'+rd];
        if (validGrid(slot?.grid) && validGrid(slot?.notes)) bookmarksByVolume[rd] = slot;
        for (const key of ['specimen-line_', 'expr-clause_']) {
          if (Number.isInteger(work[key+rd])) state.work[key+rd] = work[key+rd];
        }
      }
      if (store === 'sessionStorage' && remember() === 'local') {
        try { sessionStorage.removeItem(memoryKey); } catch {}
      }
      break;
    }
  }
  function saveBookmark(rd,grid,notes) {
    bookmarksByVolume[rd] = copy({grid, notes});
    remember();
  }
  function statusBadge(label) { return el('span', label, 'status-tag'); }
  function puzzleCard(rd,index) {
    const card = el('article', '', 'card puzzle-card');
    const head = el('div', '', 'puzzle-head');
    const toggle = el('button', '', 'world-toggle');
    toggle.type = 'button';
    toggle.title = rd ? '往火卷' : '往星卷';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.innerHTML = SVG.renderWorldToggleSvg(Boolean(rd));
    toggle.onclick = () => visit((1-rd)*4+index, true);
    head.append(cardHeading('h3',puzzleName(rd,index),PUZZLE_TITLES[index]),
      statusBadge(state.marked[rd*4+index] ? '已记' : '待解'), toggle);
    card.append(head);
    return card;
  }
  function visit(i,toggle=false) {
    if (location.hash !== '#'+(i+1)) location.hash = String(i+1);
    else display(i);
    if (toggle) requestAnimationFrame(()=>$('workspace').querySelector('.world-toggle')?.focus({preventScroll:true}));
  }
  function display(i) {
    const rd = Number(i>=4 && i<8), kind = i%4, world = rd ? 'night' : 'day';
    document.documentElement.dataset.sky = document.documentElement.dataset.theme = world;
    $('worldTitle').textContent = i === 8 ? '终' : rd ? '星' : '火';
    SVG.orientSkyDial($('scrollScene').querySelector('.sky-dial'), ['南','南',rd ? '東':'北','南'][kind]);
    navButtons.forEach((item,k)=>item.setAttribute('aria-pressed',String(k===i)));
    if (!pages.has(i)) pages.set(i,i===8 ? sealPage() :
      [renderPuzzle1_A1,renderPuzzle2_A4,renderPuzzle3_E1,renderPuzzle4_D4][kind](rd));
    const page = pages.get(i);
    if (i === 8) updateSeals(page);
    $('workspace').replaceChildren(page);
    $('answerStatus').textContent = names[i];
    MOTION.page(page);
    if (window.scrollY>0) window.scrollTo(0,0);
  }
  function current() {
    return /^[1-9]$/.test(location.hash.slice(1)) ? Number(location.hash.slice(1))-1 : 0;
  }
  function renderPuzzle1_A1(rd, bookmarks = bookmarksByVolume) {
    const ink = rd ? '红' : '青';
    const card = puzzleCard(rd, 0);

    const bench = el('div', '', 'bench');
    bench.innerHTML = `
      <p>每行、每列、每个两行三列的粗框各集六枚。＋取经过所列任一站的徽章，−取其余。</p>
      <div class="spec-box badge-examples">
        <div>＋{白石桥南，枣营} ⇒ ○ ☆ ${SVG.renderSymSvg('✙')}</div>
        <div>−{国家图书馆} ⇒ △ ○ ◇ ${SVG.renderSymSvg('✙')}</div>
        <div>＋{南锣鼓巷} ⇒ ○ ◇</div>
      </div>`;

    const gKey = `a1_grid_${rd}`;
    const nKey = `a1_notes_${rd}`;
    const modeKey = `a1_pencil_${rd}`;
    const selKey = `a1_sel_${rd}`;
    const emptyGrid = () => Array.from({ length: 6 }, () => Array(6).fill(''));
    const grid = state.work[gKey] ||= emptyGrid();
    const notes = state.work[nKey] ||= emptyGrid();
    const cellSelected = () => state.work[selKey] || [0, 0];
    const wrap = el('div', '', 'sudoku-wrap');
    const sGrid = el('div', '', 'sudoku-grid');
    sGrid.setAttribute('role', 'group');
    const side = el('div', '', 'palette-box');

    function hasConflict(r, c) {
      const val = grid[r][c];
      return val && grid.some((row, i) => row.some((other, j) =>
        (i !== r || j !== c) && other === val &&
        (i === r || j === c || (Math.floor(i / 2) === Math.floor(r / 2) && Math.floor(j / 3) === Math.floor(c / 3)))
      ));
    }

    const cells = [];
    const frame = el('i', '', 's-frame');
    frame.setAttribute('aria-hidden','true');
    const labelFor = sym => sym === '✙' ? '医疗十字' : sym;
    function drawCell(index, animate) {
      const {r,c,cell,label,val,marks} = cells[index];
      const value = grid[r][c], candidates = !value ? notes[r][c] : '';
      const symbol = value || candidates;
      if (cell.dataset.ink === symbol && cell.dataset.kind === (value ? 'ink' : 'note')) return;
      cell.dataset.ink = symbol;
      cell.dataset.kind = value ? 'ink' : 'note';
      cell.setAttribute('aria-label', label + ' ' + (candidates ? '候选 ' : '') + symbol.replaceAll('✙', '医疗十字'));
      val.querySelector('.lifted-mark')?.remove();
      if (animate && !symbol && val.firstElementChild) MOTION.lift(val.firstElementChild);
      if (value) val.innerHTML = SVG.renderSymSvg(value);
      else val.querySelector('.sym-icon:not(.lifted-mark)')?.remove();
      const previous = marks.dataset.symbols || '';
      marks.dataset.symbols = candidates;
      const visible = A1_SYMS.filter(s => candidates.includes(s));
      marks.innerHTML = visible.map(SVG.renderSymSvg).join('');
      if (animate) {
        if (value) MOTION.land(val);
        else if (candidates) {
          const added = visible.findIndex(sym => !previous.includes(sym));
          MOTION.land(added < 0 ? marks : marks.children[added],true);
        } else if (previous) MOTION.ink(val,140,0);
      }
    }
    function conflicts(animate) {
      for (const {r,c,cell} of cells) {
        const invalid = !!hasConflict(r,c);
        if (invalid === cell.classList.contains('conflict')) continue;
        cell.classList.toggle('conflict', invalid);
        cell.setAttribute('aria-invalid', String(invalid));
        if (invalid && animate) MOTION.warn(cell);
      }
    }
    function drawSudoku(animate = false) {
      for (let i = 0; i < cells.length; i++) drawCell(i, false);
      conflicts(false);
      drawPalette();
      if (animate) MOTION.ink(sGrid, 240, 0);
    }
    function selectCell(r,c) {
      const [sr,sc] = cellSelected();
      if (sr === r && sc === c) return;
      const previous = cells[sr*6+sc].cell, cell = cells[r*6+c].cell;
      MOTION.moveFrame(frame,cell);
      previous.classList.remove('selected');
      previous.setAttribute('aria-pressed','false');
      previous.tabIndex = -1;
      state.work[selKey] = [r,c];
      cell.classList.add('selected');
      cell.setAttribute('aria-pressed','true');
      cell.tabIndex = 0;
      drawPalette();
      remember();
    }
    const [sr,sc] = cellSelected();
    const directions = {ArrowUp:[-1,0], ArrowDown:[1,0], ArrowLeft:[0,-1], ArrowRight:[0,1]};
    sGrid.setAttribute('aria-label', `${puzzleName(rd,0)} 数独盘，方向键移格，选择徽章填入`);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const stamp = A1_CLUES[r][c] === 'STAMP';
        const clue = stamp ? `＋{含「${ink}」}` : A1_CLUES[r][c];
        const tag = A1_TAGS[`${r},${c}`], selected = r === sr && c === sc;
        const cls = ['s-cell', c === 2 && 'box-right', (r === 1 || r === 3) && 'box-bottom',
          stamp && 'stamp-cell', selected && 'selected'].filter(Boolean).join(' ');
        const cell = el('button', '', cls);
        const label = `第 ${r+1} 行第 ${c+1} 列　${tag || ''} ${clue}`;
        cell.type = 'button';
        cell.tabIndex = selected ? 0 : -1;
        cell.setAttribute('aria-pressed', String(selected));
        if (tag) cell.append(el('span', tag, 's-tag'));
        const clueEl = el('span', clue, 's-clue');
        if (stamp) clueEl.replaceChildren('＋{含「', sealBadge(ink), '」}');
        const val = el('span', '', 's-val'), marks = el('span', '', 's-notes');
        cell.append(clueEl, val, marks);
        if (selected) cell.append(frame);
        cells.push({r,c,cell,label,val,marks});
        cell.onclick = () => selectCell(r,c);
        cell.onkeydown = e => {
          const d = directions[e.key];
          if (!d || e.ctrlKey || e.metaKey || e.altKey) return;
          e.preventDefault();
          const nr = r+d[0], nc = c+d[1];
          if (nr<0 || nc<0 || nr>=6 || nc>=6) return;
          selectCell(nr,nc);
          cells[nr*6+nc].cell.focus();
        };
        sGrid.append(cell);
      }
    }

    const modeRow = el('div', '', 'btn-row writing-mode');
    const modes = ['显现', '朦胧'];
    const buttons = modes.map((title, idx) => {
      const btn = el('button', title, 'btn small');
      btn.type = 'button';
      btn.onclick = () => {
        if (Boolean(state.work[modeKey]) === Boolean(idx)) return;
        state.work[modeKey] = Boolean(idx);
        drawMode(); drawPalette(); remember();
      };
      return btn;
    });
    function drawMode() {
      modeRow.classList.toggle('pencil', Boolean(state.work[modeKey]));
      buttons.forEach((btn, i) => {
        const active = Boolean(i) === Boolean(state.work[modeKey]);
        btn.classList.toggle('action', active);
        btn.classList.toggle('secondary', !active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    modeRow.append(...buttons);
    drawMode();

    const palette = el('div', '', 'sym-btns');
    function drawPalette() {
      const [r,c] = cellSelected(), pencil = !!state.work[modeKey];
      const locked = pencil && !!grid[r][c];
      const values = locked ? '' : pencil ? notes[r][c] : grid[r][c];
      Array.from(palette.children).forEach((btn,i) => {
        btn.disabled = locked;
        btn.setAttribute('aria-pressed',String(values.includes(A1_SYMS[i])));
      });
    }
    A1_SYMS.forEach(sym => {
      const btn = el('button', '', 'sym-btn');
      btn.type = 'button';
      btn.setAttribute('aria-label', `徽章 ${labelFor(sym)}`);
      btn.innerHTML = SVG.renderSymSvg(sym);
      btn.onclick = () => {
        const [r, c] = cellSelected();
        if (state.work[modeKey]) {
          if (grid[r][c]) return;
          const current = notes[r][c];
          notes[r][c] = current.includes(sym) ? current.replace(sym, '') : current + sym;
        } else {
          grid[r][c] = grid[r][c] === sym ? '' : sym;
        }
        drawCell(r*6+c,true);
        if (!state.work[modeKey]) conflicts(true);
        drawPalette();
        remember();
      };
      palette.append(btn);
    });
    const keep = el('button', '留页', 'btn small secondary');
    const reopen = el('button', '重展', 'btn small secondary');
    keep.type = reopen.type = 'button';
    keep.title = '保存当前盘面和候选';
    reopen.title = '恢复已留盘面和候选';
    const hint = el('span', '', 'bookmark-hint sr-only');
    hint.setAttribute('role', 'status');
    const slot = () => bookmarks[rd];
    function drawBookmark() {
      reopen.disabled = !slot();
      hint.classList.toggle('saved',!!slot());
      hint.textContent = slot() ? '已留页' : '';
    }
    keep.onclick = () => {
      saveBookmark(rd, grid, notes, bookmarks);
      drawBookmark();
      MOTION.land(keep,true);
    };
    reopen.onclick = async () => {
      if (!slot() || !await askConfirm('依上回留页，复盘中之子与格旁之记，可乎？', '是', '否') || !reopen.isConnected) return;
      grid.splice(0, 6, ...copy(slot().grid));
      notes.splice(0, 6, ...copy(slot().notes));
      remember();
      drawSudoku(true);
    };
    const pageRow = el('div', '', 'btn-row');
    pageRow.append(keep, reopen);
    side.append(modeRow, palette, pageRow, hint);
    drawBookmark();
    drawSudoku();
    wrap.append(sGrid, side);
    bench.append(wrap);
    bench.insertAdjacentHTML('beforeend', `
      <div class="spec-box extraction-spec">
        <strong>❶ [ ❷ → ❸ ] ＝ ？</strong>
        <div class="extraction-examples">
          <span>☆ [ □ → △ ] ＝ 白石桥南</span><span>☆ [ △ → □ ] ＝ 白堆子</span>
          <span>○ [ □ → ☆ ] ＝ 车公庄</span><span>○ [ □ → ${SVG.renderSymSvg('✙')} ] ＝ 北海北</span>
          <span>${SVG.renderSymSvg('✙')} [ ◇ → ○ ] ＝ 景泰</span>
        </div>
      </div>`);
    card.append(bench);

    card.append(puzzleStationForm(rd, 0));
    return card;
  }

  function plate(art, name, cls) {
    const button = el('button', '', 'plate-opener ' + cls);
    button.type = 'button';
    button.innerHTML = art;
    button.title = '放大查看' + name;
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-controls','plateModal');
    const print = button.firstElementChild;
    const label = print.getAttribute('aria-label') || name;
    const description = print.querySelector('desc')?.textContent || '';
    button.setAttribute('aria-description', label + ' ' + description);
    button.dataset.plate = name;
    return button;
  }

  let openRailMap;
  function initPlates() {
    const dialog = $('plateModal'), port = $('platePort'), image = $('plateImage');
    const back = $('plateBack'), forward = $('plateForward'), zoom = $('plateZoom');
    let book = [], page = 0, opener, drag;
    const selectedStop = () => SVG.snakeExamples[book[page]?.dataset.stop]?.answer;
    const close = () => MOTION.dismiss(dialog, () => dialog.close());
    const reset = () => {
      port.classList.remove('enlarged');
      const stop = selectedStop();
      zoom.textContent = stop ? '看站点' : '细看';
      zoom.title = stop ? '在帝都潜龙图上看' + stop : '';
      if (stop) {
        zoom.removeAttribute('aria-pressed');
        zoom.setAttribute('aria-haspopup','dialog');
      } else {
        zoom.removeAttribute('aria-haspopup');
        zoom.setAttribute('aria-pressed','false');
      }
      port.scrollTo(0,0);
    };
    function display(n) {
      if (n < 0 || n >= book.length) return;
      const direction = Math.sign(n - page);
      page = n;
      const plate = book[page];
      $('plateTitle').textContent = plate.dataset.plate;
      $('plateCount').textContent = `${page+1} / ${book.length}`;
      const graphic = plate.querySelector('svg').cloneNode(true);
      MOTION.refit(image);
      image.replaceChildren(graphic);
      dialog.dataset.format = graphic.classList.contains('snake-mini') ? 'chart' :
        graphic.classList.contains('main-tape') ? 'long' : 'ticket';
      reset();
      back.disabled = page === 0;
      forward.disabled = page === book.length-1;
      if (direction && !MOTION.reduced()) {
        graphic.animate?.([{opacity:.38,transform:`translateX(${direction*12}px)`},{opacity:1,transform:'none'}],
          {duration:230,easing:'cubic-bezier(.22,.75,.25,1)'});
      }
    }
    function magnify(event) {

      const before = image.getBoundingClientRect();
      if (port.classList.contains('enlarged')) reset();
      else {
        const point = event.currentTarget === image && event.detail;
        const u = point ? (event.clientX-before.left)/before.width : .5;
        const v = point ? (event.clientY-before.top)/before.height : .5;
        port.classList.add('enlarged');
        zoom.removeAttribute('aria-haspopup');
        zoom.title = '';
        zoom.setAttribute('aria-pressed','true');
        zoom.textContent = '还原';
        port.scrollTo((port.scrollWidth-port.clientWidth)/2 + (u-.5)*image.clientWidth,
          (port.scrollHeight-port.clientHeight)/2 + (v-.5)*image.clientHeight);
      }
      MOTION.refit(image, before);
    }
    document.addEventListener('click', event => {
      const source = event.target.closest('.plate-opener');
      if (!source || dialog.open) return;
      opener = source;
      book = Array.from(source.closest('.bench').querySelectorAll('.plate-opener'));
      page = book.indexOf(source);
      display(page);
      dialog.showModal();
    });
    $('plateClose').onclick = close;
    back.onclick = () => display(page-1);
    forward.onclick = () => display(page+1);
    zoom.onclick = e => {
      const stop = selectedStop();
      if (stop && !port.classList.contains('enlarged')) openRailMap(stop);
      else magnify(e);
    };
    dialog.oncancel = e => { e.preventDefault(); close(); };
    dialog.onclick = e => { if (outsideDialog(dialog,e)) close(); };
    dialog.onkeydown = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || port.classList.contains('enlarged')) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault(); display(page + (e.key === 'ArrowRight' ? 1 : -1));
      }
    };
    dialog.onclose = () => {
      if (dialog.open) return;
      MOTION.refit(image);
      image.replaceChildren(); book = []; drag = null;
      if (opener?.isConnected) opener.focus({preventScroll:true});
      opener = null;
    };

    port.onpointerdown = e => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !port.classList.contains('enlarged')) return;
      port.setPointerCapture(e.pointerId);
      drag = {id:e.pointerId, x:e.clientX+port.scrollLeft, y:e.clientY+port.scrollTop};
    };
    port.onpointermove = e => {
      if (drag?.id !== e.pointerId) return;
      port.scrollTo(drag.x-e.clientX, drag.y-e.clientY);
    };
    port.onpointerup = port.onlostpointercapture = port.onpointercancel = () => { drag = null; };
    image.onclick = e => { if (!port.classList.contains('enlarged')) magnify(e); };
  }

  function outsideDialog(dialog,event) {
    if (event.target !== dialog) return false;
    const r = dialog.getBoundingClientRect();
    return event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom;
  }

  function renderPuzzle2_A4(rd) {
    const hole = rd ? 4 : 7;
    const card = puzzleCard(rd, 1);
    const bench = el('div', '', 'bench');
    const examples = el('div', '', 'ticket-examples');
    for (const name of ['青龙', '白虎', '朱雀', '玄武']) {
      examples.append(plate(SVG.renderTicketExampleSvg(name), name, 'ticket-sample'));
    }
    const tape = plate(SVG.renderMainTapeSvg(hole), '终票', 'tape-scroll');
    bench.append(examples, tape);

    card.append(bench, puzzleStationForm(rd, 1));
    return card;
  }

  function renderPuzzle3_E1(rd) {
    const card = puzzleCard(rd, 2);
    const bench = el('div', '', 'bench');
    const examples = el('div', '', 'snake-examples');
    examples.setAttribute('role', 'group');
    examples.setAttribute('aria-label', '两组对照图');
    for (const [i, {dir}] of SVG.snakeExamples.entries()) {
      const sample = plate(SVG.renderSnakeExampleSvg(i), '字径 · ' + dir + ' · ' + '一二三四'[i], 'snake-example');
      sample.dataset.stop = i;
      examples.append(sample);
    }
    const controls = el('div', '', 'btn-row');
    const undo = el('button', '海阔天空', 'btn small secondary');
    const clear = el('button', '石沉大海', 'btn small secondary');
    undo.type = clear.type = 'button';
    undo.title = '退回一步';
    clear.title = '清除连线';
    undo.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4 3 9l5 5M3 9h9a5 5 0 0 1 5 5v2"/></svg>');
    clear.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m3 12 9-10 6 6-9 10H7l-4-4ZM7 8l6 6m-4 4h9"/></svg>');
    controls.append(undo, clear);
    const chart = el('div', '', 'snake-chart');
    const cols = el('div', '', 'snake-axis snake-axis-cols');
    const rows = el('div', '', 'snake-axis snake-axis-rows');
    cols.setAttribute('aria-hidden', 'true');
    rows.setAttribute('aria-hidden', 'true');
    const board = el('div', '', 'snake-grid');
    board.setAttribute('role', 'group');
    board.setAttribute('aria-label', '9×9 字母盘，方向键移动，回车或空格选择。');

    const overlay = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    overlay.setAttribute('class', 'snake-strokes');
    overlay.setAttribute('viewBox', '0 0 90 90');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline stroke-width="2.8" opacity=".27"/><polyline stroke-width=".45" opacity=".65" transform="translate(0 .7)"/></g>';
    const drawPath = MOTION.pen(overlay);
    const pathKey = 'e1_path_' + rd;
    const path = state.work[pathKey] || (state.work[pathKey] = []);
    const buttons = [];
    let focusCell, tip;
    const redraw = () => {
      const picked = new Set(path.map(([r, c]) => r * 9 + c));
      const last = path.at(-1);
      buttons.forEach((button, i) => {
        const on = picked.has(i);
        if (button.getAttribute('aria-pressed') !== String(on)) {
          button.classList.toggle('on',on);
          button.setAttribute('aria-pressed', String(on));
        }
      });
      tip?.classList.remove('last');
      tip = last && buttons[last[0]*9+last[1]];
      tip?.classList.add('last');
      for (const [axis, coord] of [[rows,0],[cols,1]]) {
        const old = axis.querySelector('.current'), next = last && axis.children[last[coord]];
        if (old !== next) { old?.classList.remove('current'); next?.classList.add('current'); }
      }
      drawPath(path);
      undo.disabled = clear.disabled = !path.length;
    };
    const persist = () => {
      redraw();
      const last = path.at(-1);
      if (last) MOTION.land(buttons[last[0]*9+last[1]].firstElementChild,true);
      remember();
    };
    E1_ROWS.forEach((row, r) => {
      cols.append(el('span', String(r + 1)));
      rows.append(el('span', String.fromCharCode(65 + r)));
      Array.from(row).forEach((letter, c) => {
        const lamp = E1_DOTS.has(r + ',' + c);
        const button = el('button', '', 'snake-square' + (lamp ? ' has-lamp' : ''));
        button.type = 'button';
        button.tabIndex = r || c ? -1 : 0;
        button.setAttribute('aria-label', String.fromCharCode(65 + r) + (c + 1) + ' ' + letter + (lamp ? ' 有灯' : ''));
        button.append(el('span', letter, 'snake-square-letter'));
        if (lamp) button.append(el('span', '●', 'snake-square-lamp'));
        if (!focusCell) focusCell = button;
        button.onfocus = () => {
          if (focusCell === button) return;
          focusCell.tabIndex = -1;
          focusCell = button;
          focusCell.tabIndex = 0;
        };
        button.onkeydown = (event) => {
          const dir = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key];
          if (!dir || event.ctrlKey || event.metaKey || event.altKey) return;
          event.preventDefault();
          const nr = r + dir[0], nc = c + dir[1];
          if (nr >= 0 && nr < 9 && nc >= 0 && nc < 9) buttons[nr * 9 + nc].focus();
        };
        button.onclick = () => {
          const last = path.at(-1);
          if (last && last[0] === r && last[1] === c) {
            path.pop();
          } else {
            if (path.length >= 18 || button.classList.contains('on') ||
                (last && Math.abs(last[0]-r) + Math.abs(last[1]-c) !== 1)) {
              MOTION.warn(button);
              $('answerStatus').textContent = '此处无法落笔，连线未变。';
              return;
            }
            path.push([r, c]);
          }
          persist();
        };
        buttons.push(button);
        board.append(button);
      });
    });
    undo.onclick = () => { path.pop(); persist(); };
    clear.onclick = () => { path.length = 0; persist(); };
    redraw();
    board.append(overlay);
    chart.append(cols, rows, board);
    const working = el('div', '', 'snake-work');
    working.append(chart, controls);
    bench.append(examples, working);
    card.append(bench, puzzleStationForm(rd, 2));
    return card;
  }

  function renderPuzzle4_D4(rd) {
    const ink = rd ? '黑' : '黄';
    const card = puzzleCard(rd, 3);
    const bench = el('div', '', 'bench');
    function typeset(expression) {
      const tokens = document.createDocumentFragment();
      for (const token of expression.split(/([《》〈〉|{}\[\]()\/，])/u)) {
        if (!token) continue;
        if (INK_NAMES.includes(token)) tokens.append(sealBadge(token));
        else tokens.append(D4_OPERATOR[token] ? el('span', token, 'op-' + D4_OPERATOR[token]) : token);
      }
      return tokens;
    }

    function marker(cls, container) {
      const mark = el('button', '', cls);
      const key = cls + '_' + rd, index = container.childElementCount;
      mark.type = 'button';
      mark.title = '点按标记，再点取消';
      mark.setAttribute('aria-pressed', String(state.work[key] === index));
      mark.onclick = () => {
        const prev = container.querySelector('[aria-pressed="true"]');
        prev?.setAttribute('aria-pressed','false');
        mark.setAttribute('aria-pressed',String(prev !== mark));
        if (prev === mark) delete state.work[key];
        else state.work[key] = index;
        remember();
      };
      return mark;
    }
    const list = el('ol', '', 'bracket-examples');
    for (const [expression, result] of D4_SPECIMENS) {
      const item = el('li');
      const row = marker('specimen-line', list);
      row.append(typeset(expression), ' ＝ ', el('strong', result));
      item.append(row);
      list.append(item);
    }
    const target = el('div', '', 'target-expr-box algebra-target');
    target.setAttribute('role', 'region');
    target.setAttribute('aria-label', '目标算式');
    const clauses = [
      '《〈|10，《10，西局，', '{《6，金安桥，', `{《7，湾子，${ink}》，`,
      '海淀黄庄}》，', '[车公庄，西]}》，', '金台夕照|，(西单)〉，',
      '|/前门/，建国门，王府井|，', '天》 ＝ ？'
    ];
    for (const clause of clauses) {
      const group = marker('expr-clause', target);
      group.append(typeset(clause));
      target.append(group);
    }
    bench.append(list, target);
    card.append(bench, puzzleStationForm(rd, 3));
    return card;
  }

  function askConfirm(message, yesLabel, noLabel, required = false) {
    const dialog = $('confirmModal');
    $('confirmMessage').textContent = message;
    dialog.querySelector('[value="yes"]').textContent = yesLabel;
    dialog.querySelector('[value="no"]').textContent = noLabel;
    dialog.returnValue = '';
    return new Promise(resolve => {
      const onClose = () => resolve(dialog.returnValue === 'yes');
      dialog.oncancel = event => {
        event.preventDefault();
        if (!required) MOTION.dismiss(dialog, () => dialog.close('no'));
      };
      dialog.querySelector('form').onsubmit = event => {
        event.preventDefault();
        const choice = event.submitter?.value || 'no';
        MOTION.dismiss(dialog, () => dialog.close(choice));
      };
      dialog.addEventListener('close', onClose, {once: true});
      dialog.showModal();
    });
  }

  function printCorners() {
    return ['start', 'end'].map(side => `<svg class="print-corner ${side}" xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28 22" aria-hidden="true" focusable="false">
      <path d="M1 19V1h25M5 14V5h13v6h-8V8h4M21 5h6" fill="none" stroke="currentColor" stroke-width="1"/>
    </svg>`).join('');
  }

  function puzzleStationForm(rd, index) {
    return entry(String(rd*4+index));
  }
  function entry(key, submitLabel='往也！') {
    const meta = key === 'seal';
    const form = el('form', '', 'submit-row station-answer' + (meta ? ' meta-answer' : ''));
    const label = el('label', meta ? '' : '安之？', 'proof-field');
    if (meta) {
      label.append(wornImprint('安之', true));
      form.innerHTML = printCorners();
    }
    const input = el('input');
    input.type = 'text';
    input.name = input.id = key;
    input.placeholder = meta ? '' : '安之？';
    input.maxLength = 128;
    input.autocapitalize = 'off';
    input.spellcheck = false;
    input.autocomplete = 'off';
    input.enterKeyHint = 'done';
    input.value = state.inputs[key] ?? '';
    label.htmlFor = key;
    input.setAttribute('aria-label', meta ? '安，后一字污损' : '安之？');
    const socket = el('span', '', 'proof-socket');
    socket.append(input);
    label.append(socket);

    const submit = el('button', submitLabel, 'btn action');
    submit.type = 'submit';
    const feedback = el('span', '', 'feedback');
    feedback.id = key + '_feedback';
    const id = meta ? 8 : Number(key);
    const caption=()=>form.closest('.card')?.querySelector('.status-tag');
    input.required = true;
    input.oninput = () => {
      state.inputs[key]=input.value;
      if (state.marked[id]) {
        delete state.marked[id];
        navButtons[id].classList.remove('written');
        caption().textContent = '待解';
      }
      feedback.textContent = '';
      remember();
    };
    form.onsubmit = event => {
      event.preventDefault();
      const value = input.value.trim();
      if (!value) return input.focus();
      state.inputs[key]=value;
      state.marked[id]=true;
      navButtons[id].classList.add('written');
      caption().textContent='已记';
      feedback.textContent = {local:'已保存在本机', session:'仅保存在当前标签页', none:'无法保存，请复制答案'}[remember()];
      MOTION.ink(feedback);
    };
    feedback.setAttribute('role','status');
    form.append(label,submit,feedback);
    return form;
  }
  let paperPrepared = false;
  function preparePaper() {
    if (paperPrepared) return;
    paperPrepared = true;
    try {
      const sheet = document.createElement('canvas');
      if (!SVG.makeWaterStains(sheet)) return;
      const show = url => {
        const root = document.documentElement;
        root.style.setProperty('--paper-scars', `url("${url}")`);
        root.classList.add('stained-paper');
      };
      if (sheet.toBlob && window.URL?.createObjectURL) {
        sheet.toBlob(blob => { if (blob) show(URL.createObjectURL(blob)); });
      } else show(sheet.toDataURL());
    } catch { /* The plain-paper wash in styles.css needs no canvas. */ }
  }

  const paperSeed = 9131;
  function paperRandom(offset) {
    let seed = (paperSeed ^ Math.imul(0x9e3779b9, offset)) >>> 0;
    return () => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function paperLoss(letters, row) {
    const span = el('span', letters, 'paper-loss');
    const n = letters.length;

    span.style.setProperty('--scar-w', 1000/n + '%');
    span.style.setProperty('--scar-x', 50*n*(n-1)/(10-n) + '%');
    span.style.setProperty('--scar-y', 100*row/15 + '%');
    return span;
  }

  function wornImprint(name, question, index = 4) {
    const mask = damagedText(name);
    const wrap = el('span', '', 'worn-imprint ' + (question ? 'worn-question' : 'worn-stem'));
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = question ? SVG.renderMetaQuestionSvg() :
      SVG.renderStemSealSvg(name, Array.from(mask, ch => ch !== '\u3000'));
    for (const gap of mask.matchAll(/\u3000+/gu)) {
      preparePaper();
      const row = (Math.floor(paperRandom(1)()*16) + 5*index) % 16;
      const loss = paperLoss(gap[0],row);
      loss.style.left = 100*gap.index / name.length + '%';
      loss.style.width = 100*gap[0].length / name.length + '%';
      wrap.append(loss);
    }
    return wrap;
  }

  function damagedText(text) {
    const imprints = {'阏逢':'阏逢', '柔兆':'　　', '上章':'上章', '玄黓':'玄　', '安之':'安　'};
    return imprints[text];
  }
  function faded(text, row) {
    const span = document.createDocumentFragment();
    for(const ch of text) span.append(ch==='　' ? paperLoss('　',row++) : ch);
    return span;
  }
  function updateSeals(card) {
    card.querySelectorAll('.stem-seal small').forEach((label, i) => {
      const answer = state.inputs[i]?.trim();
      label.setAttribute('translate', answer ? 'no' : 'yes');
      label.textContent = answer || '待解';
    });
  }
  function sealPage() {
    preparePaper();
    const card=el('article','','card meta-card');
    const head=el('div','','puzzle-head');
    const chapter=el('span','','worn-name'), subtitle=el('span','','worn-title');
    chapter.append(faded('　雍',3));
    subtitle.append(faded('　梁三　',7));
    head.append(cardHeading('h2',chapter,subtitle),statusBadge(state.marked[8]?'已记':'待解'));
    const bench=el('div','','bench');
    const examples=el('div','','meta-examples');
    for (const sample of ['前门 → I','安定门 → R','望京南 → G','天通苑南 → L']) examples.append(el('div',sample));
    const seals=el('div','','meta-slots');
    for(const [index,name] of REGION_NAMES[0].entries()){
      const seal=el('div','','stem-seal');
      seal.innerHTML=printCorners();
      seal.append(wornImprint(name,false,index), el('small'));
      seal.setAttribute('role','group');
      seal.setAttribute('aria-label',damagedText(name).replace(/　/g,'〔污损〕'));
      seals.append(seal);
    }
    bench.append(examples,seals);
    card.append(head,bench,entry('seal','验符'));
    return card;
  }
  function initSheet(modal) {
    const pick = $('mapFile'), figure = $('sheetPort'), pic = $('sheetImage');
    const swap = $('mapToggle'), info = $('mapInfo'), range = $('magnification');
    const pointers = new Map();
    let gesture, ready = false, loadSeq = 0, url = '', scale = 100;
    let viewWidth = 0, viewHeight = 0;

    function clearGesture() {
      pointers.clear();
      gesture = null;
    }
    function show(on) {
      clearGesture();
      const visible = on && ready;
      $('routeBar').hidden = $('network').hidden = visible;
      $('sheetBar').hidden = figure.hidden = !visible;
      swap.textContent = visible ? '站表 · List' : '看图 · View';
      swap.hidden = !ready;
      if (visible) resize();
    }

    // Keep the same point on the map under the cursor or the two fingertips.
    function anchor(x, y) {
      return [(figure.scrollLeft + x) / (pic.width || 1), (figure.scrollTop + y) / (pic.height || 1)];
    }
    function zoom(level, x = figure.clientWidth/2, y = figure.clientHeight/2, [u,v] = anchor(x,y)) {
      if (!ready || figure.hidden || !figure.clientWidth) return;
      scale = Math.max(+range.min, Math.min(+range.max, level));
      range.value = Math.round(scale);
      viewWidth = figure.clientWidth;
      viewHeight = figure.clientHeight;
      pic.width = Math.round(viewWidth * scale / 100);
      figure.scrollTo(pic.width*u - x, pic.height*v - y);
      $('zoomRead').textContent = range.value + '%';
    }
    function resize() {
      if (!ready || !figure.clientWidth || figure.hidden) return;
      if (viewWidth === figure.clientWidth && viewHeight === figure.clientHeight) return;
      clearGesture();
      const center = viewWidth ? anchor(viewWidth/2, viewHeight/2) : [0,0];
      zoom(scale, figure.clientWidth/2, figure.clientHeight/2, center);
    }
    if (window.ResizeObserver) new ResizeObserver(resize).observe(figure);
    else window.addEventListener('resize', resize);
    modal.addEventListener('close', clearGesture);

    function releaseImage() {
      ready = false;
      show(false);
      pic.removeAttribute('src');
      if (url) URL.revokeObjectURL(url);
      url = '';
    }
    pick.addEventListener('change', async () => {
      const file = pick.files?.[0];
      if (!file) return;
      pick.value = '';
      const seq = ++loadSeq;
      if (!['image/jpeg','image/png','image/webp'].includes(file.type)) {
        if (!ready) releaseImage();
        info.textContent = '请选择图像 · Choose an image';
        return;
      }
      releaseImage();
      info.textContent = '载入中 · Loading';
      try {
        url = URL.createObjectURL(file);
        pic.src = url;
        await pic.decode();
      } catch {
        if (seq !== loadSeq) return;
        releaseImage();
        info.textContent = '无法读取 · Cannot read image';
        return;
      }
      if (seq !== loadSeq) return;
      info.textContent = pic.naturalWidth + ' × ' + pic.naturalHeight;
      ready = true;
      scale = 100;
      viewWidth = 0;
      show(true);
      if (modal.open) figure.focus({preventScroll:true});
    });
    swap.onclick = () => show(figure.hidden);
    range.oninput = () => zoom(+range.value);
    $('resetView').onclick = () => zoom(100, 0, 0, [0,0]);
    figure.addEventListener('wheel', e => {
      if (!e.deltaY) return;
      e.preventDefault();
      const r = figure.getBoundingClientRect();
      const factor = e.ctrlKey || e.metaKey ? Math.exp(-e.deltaY * .01) : e.deltaY > 0 ? .85 : 1.18;
      zoom(scale * factor, e.clientX-r.left, e.clientY-r.top);
    }, {passive:false});

    function fingers() {
      const [a, b = a] = pointers.values();
      const rect = figure.getBoundingClientRect();
      return {
        x: (a.clientX + b.clientX)/2 - rect.left,
        y: (a.clientY + b.clientY)/2 - rect.top,
        span: Math.max(1, Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY))
      };
    }
    function startGesture() {
      if (!pointers.size) { gesture = null; return; }
      const {x,y,span} = fingers();
      gesture = {scale, span, point: anchor(x,y)};
    }
    figure.addEventListener('pointerdown', e => {
      if (e.button !== 0 || pointers.size >= 2) return;
      figure.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, e);
      startGesture();
    });
    figure.addEventListener('pointermove', e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, e);
      const {x,y,span} = fingers();
      if (pointers.size === 2) zoom(gesture.scale * span / gesture.span, x, y, gesture.point);
      else figure.scrollTo(pic.width*gesture.point[0] - x, pic.height*gesture.point[1] - y);
    });
    function endPointer(e) {
      if (pointers.delete(e.pointerId)) startGesture();
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      figure.addEventListener(type, endPointer);
    }
    show(false);
    return {show, visible: () => !figure.hidden};
  }

  function initRoutes() {
    const modal=$('mapModal'), network=$('network'), search=$('search');
    const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[\s'‘’ʼ“”"]/gu,'');
    const focusStop=(name, exact = true)=>{
      search.value=name;
      update(exact);
      requestAnimationFrame(()=>network.querySelector('mark')?.scrollIntoView({block:'center',inline:'center'}));
    };
    const badge=(n,raw=false)=>{
      const b=el(raw ? 'span':'button',n,'line-badge');
      b.style.setProperty('--line-color',colors[n-1]);
      if(!raw) { b.type='button'; b.setAttribute('aria-label',n+'号线'); }
      return b;
    };
    const colors=['#a42a27','#125886','#aa285a','#087566','#a72066','#95691e','#aa5413','#027765','#537719','#087b9d','#a84744','#946431','#846412','#9b565d','#652564','#38744e','#127270','#524487','#925778'];
    const nodes=[];
    const transfer=new Set(ROUTES.transfer);
    for(const [n,list] of Object.entries(ROUTES.lines)){
      const link=badge(n);
      $('routes').append(link);
      const section=el('section','','rail');
      const heading=el('h3');
      heading.append(badge(n,true),n+' 号线'+(ROUTES.loop.includes(+n)?' · 环线':''));
      section.append(heading);
      const panel=el('ol');
      panel.style.setProperty('--line-color',colors[n-1]);
      for(const name of list) {
        const row=el('li'), b=el('button','','stop'+(transfer.has(name)?' exchange':''));
        b.type='button';
        const cn=el('span',name), latin=el('small',ROUTES.labels[name]);
        b.append(cn,latin);
        b.onclick=()=>focusStop(name);
        row.append(b);panel.append(row);
        nodes.push({section,cn,name,key:normalize(latin.textContent)});
      }
      section.append(panel);network.append(section);
      link.onclick=()=>{
        search.value=''; update();section.scrollIntoView({block:'start'});
      };
    }
    function update(exact = false) {
      const term = normalize(search.value);
      let total=0;
      for(const section of network.children) section.hidden=Boolean(term);
      for(const {section,cn,key,name} of nodes){
        const match = !!term && (exact ? name === term : name.includes(term) || key.includes(term));
        if (match !== !!cn.firstElementChild) cn.replaceChildren(match ? el('mark',name) : name);
        if(match){ total++; section.hidden=false; }
      }
      $('count').textContent=term ? (total?'共 '+total+' 处':'未找到车站'):'双圈为换乘站';
      network.scrollTop=0;
    }
    search.oninput=()=>update();
    search.onkeydown=e=>{
      if (e.key === 'Enter' && !e.isComposing) focusStop(search.value, Object.hasOwn(ROUTES.labels, normalize(search.value)));
    };
    const sheet = initSheet(modal);
    openRailMap=stop=>{
      modal.showModal();
      if (stop || !sheet.visible()) {
        sheet.show(false);
        focusStop(stop || '');
      } else sheet.show(true);
    };
    $('openMapBtn').onclick=()=>openRailMap();
    $('mapClose').onclick=()=>modal.close();
    modal.onclick=e=>{if(outsideDialog(modal,e)) modal.close();};
  }
  function initCopy() {
    const button = $('copyAnswers'), manual = $('manualCopy'), text = $('answerText');
    let timer;
    button.onclick = async () => {
      const answers = names.map((_,i) => {
        const answer = state.inputs[i === 8 ? 'seal' : i]?.trim() || '';
        return (i + 1) + '. ' + answer;
      }).join('\n');
      manual.hidden = true;
      try {
        await navigator.clipboard.writeText(answers);
        button.textContent = '已复制';
        $('answerStatus').textContent = '已复制';
        clearTimeout(timer);
        timer = setTimeout(() => { button.textContent = '复制九题答案'; }, 1800);
      } catch {
        text.value = answers;
        manual.hidden = false;
        text.focus();
        text.select();
      }
    };
    text.onblur = () => { manual.hidden = true; };
  }
  restore();
  initCopy();
  $('brandSeal').innerHTML=SVG.renderDeSealLogo();
  $('scrollScene').innerHTML=SVG.renderScrollSceneSvg();
  const unit=$('scrollTitle').querySelector('.world-title-unit');
  unit.innerHTML=SVG.renderTitleOrbSvg()+'<span id="worldTitle">火</span>';
  for (const [vol, range] of [['火卷',[0,1,2,3]],['星卷',[4,5,6,7]],['',[8]]]) {
    const group=el('div','','nav-group');
    if(vol) group.append(el('h2',vol));
    for (const i of range) {
      const b=el('button',names[i],'stage-tab');
      b.type='button';
      b.classList.toggle('written',Boolean(state.marked[i]));
      b.setAttribute('aria-controls','workspace');
      b.onclick=()=>visit(i);
      navButtons[i]=b;
      group.append(b);
    }
    $('nav').append(group);
  }
  addEventListener('hashchange',()=>display(current()));
  initPlates();
  initRoutes();
  MOTION.pressFeedback();
  display(current());

})();
