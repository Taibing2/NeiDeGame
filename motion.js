const MOTION = (() => {
  'use strict';
  const SVG = PRINTS;
  const preference = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const reduced = () => !!preference?.matches;
  const active = new WeakMap();

  function play(node, frames, options) {
    active.get(node)?.cancel();
    if (reduced() || !node.animate) return;
    const anim = node.animate(frames, options);
    active.set(node, anim);
    return anim;
  }

  const ease = 'cubic-bezier(.22,.75,.25,1)';
  function ink(node, duration = 200, y = 3) {
    if (!node) return;
    play(node, [{transform:`translateY(${y}px)`, opacity:.42}, {transform:'none', opacity:1}],
      {duration, easing:ease});
  }

  function page(card, turn = 0) {
    if (!card || reduced()) return;
    const head = card.querySelector('.puzzle-head, h2, h3');
    if (head) {
      play(head, [{opacity:.44, transform:`translate(${turn * 7}px,${turn ? 0 : -3}px)`},
        {opacity:1, transform:'none'}], {duration:230, easing:ease});
    }

    const line = card.querySelector('.puzzle-head');
    if (line) {
      const rule = document.createElement('i');
      rule.className = 'head-thread';
      rule.setAttribute('aria-hidden','true');
      line.querySelector('.head-thread')?.remove();
      line.append(rule);
      const trace = play(rule, [{transform:'scaleX(0)',opacity:0}, {opacity:.82,offset:.25},
        {transform:'scaleX(1)',opacity:0}], {duration:430, easing:ease});
      const remove = () => rule.remove();
      if (trace) trace.onfinish = trace.oncancel = remove;
      else remove();
    }
    if (card.classList.contains('puzzle-card')) {

      const body = card.querySelector(':scope > .bench');
      if (body) play(body, [{opacity:.42},{opacity:1}], {duration:280, easing:ease});
    } else ink(card.querySelector('.meta-examples'), 280, 4);
  }

  function pressFeedback() {

    document.addEventListener('click', event => {
      if (reduced()) return;
      const button = event.target.closest?.('.btn, .sym-btn, .world-toggle');
      if (!button || button.disabled || !button.animate) return;
      const rect = event.detail ? button.getBoundingClientRect() : null;
      const spot = (value, length) => Math.min(length,Math.max(0,value)) + 'px';
      button.querySelector('.touch-ink')?.remove();
      const bloom = document.createElement('i');
      bloom.setAttribute('aria-hidden','true');
      bloom.className = 'touch-ink';
      if (rect) {
        bloom.style.setProperty('--tip-x', spot(event.clientX-rect.left,rect.width));
        bloom.style.setProperty('--tip-y', spot(event.clientY-rect.top,rect.height));
      }
      button.append(bloom);
      const anim = play(bloom, [{opacity:.2}, {opacity:0}], {duration:255, easing:'ease-out'});
      const remove = () => bloom.remove();
      if (anim) anim.onfinish = anim.oncancel = remove;
      else remove();
    }, true);
  }

  function land(node, soft = false) {
    if (!node) return;
    play(node, soft ? [{opacity:.35,transform:'scale(.76)'},{opacity:1,transform:'none'}] : [
      {transform:'scale(1.29) rotate(-6deg)',opacity:.25},
      {transform:'scale(.93)',opacity:1,offset:.62},
      {transform:'none',opacity:1}], {duration:soft ? 145 : 215, easing:ease});
  }

  function lift(node) {
    if (!node || !node.animate || reduced()) return;
    const ghost = node.cloneNode(true);
    ghost.classList.add('lifted-mark');
    ghost.setAttribute('aria-hidden','true');
    node.parentElement.append(ghost);
    const fade = play(ghost,[{opacity:.78,transform:'none'},{opacity:0,transform:'translateY(-4px) scale(.8)'}],
      {duration:155, easing:'ease-out'});
    const remove = () => ghost.remove();
    if (fade) fade.onfinish = fade.oncancel = remove;
    else remove();
  }

  function moveFrame(frame, cell) {
    if (frame.parentNode === cell) return;
    if (reduced() || !frame.isConnected || !cell.isConnected) { cell.append(frame); return; }
    const a = frame.getBoundingClientRect(), b = cell.getBoundingClientRect();
    cell.append(frame);
    const dx = a.left - b.left, dy = a.top - b.top;

    if (Math.hypot(dx,dy) > Math.max(b.width,b.height)*1.65) {
      play(frame,[{opacity:.3,transform:'scale(.95)'},{opacity:1,transform:'none'}], {duration:150, easing:ease});
    } else {
      play(frame,[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}], {duration:145, easing:ease});
    }
  }

  const warningTimers = new WeakMap();
  function warn(node) {

    if (reduced() || !node.animate) {
      clearTimeout(warningTimers.get(node));
      node.classList.add('ink-warning');
      warningTimers.set(node, setTimeout(() => node.classList.remove('ink-warning'), 360));
      return;
    }
    play(node, [{boxShadow:'inset 0 0 0 2px var(--err)'}, {boxShadow:'inset 0 0 0 2px transparent'}],
      {duration:350, easing:'ease-out'});
  }

  function refit(image, before) {
    active.get(image)?.cancel();
    if (!before?.width || reduced() || !image.animate) return;
    const after = image.getBoundingClientRect();
    if (!after.width) return;
    const unit = image.offsetWidth / after.width;
    const x = (before.left-after.left)*unit, y = (before.top-after.top)*unit;
    const scale = before.width / after.width;
    play(image, [{transform:`translate(${x}px,${y}px) scale(${scale})`}, {transform:'none'}],
      {duration:240,easing:ease});
  }

  function pen(overlay) {
    const strokes = overlay.querySelectorAll('polyline');
    const group = strokes[0].parentElement;
    const put = points => strokes.forEach(stroke => stroke.setAttribute('points',points));
    let count = 0, current = '', animation;
    return path => {
      const next = path.map(([r,c]) => (5+c*10)+','+(5+r*10)).join(' ');
      const n = path.length, backwards = n < count;
      const length = Math.max(0,(count-1)*10), target = Math.max(0,(n-1)*10);
      if (animation) { animation.onfinish = null; animation.cancel(); }
      put(backwards ? current : next);
      if (length !== target && count && group.animate && !reduced()) {
        const dash = end => ({strokeDasharray:'180 180',strokeDashoffset:String(180-end)});
        animation = play(group, [dash(length),dash(target)],
          {duration:!n ? 245 : backwards ? 125 : 160, easing:ease, fill:'forwards'});
        animation.onfinish = () => { put(next); animation.cancel(); animation = null; };
      } else {
        put(next);
        animation = null;
      }
      count = n;
      current = next;
    };
  }

  function dismiss(dialog, done) {
    if (!dialog.open || dialog.classList.contains('is-leaving')) return;
    if (reduced() || !dialog.animate) { done(); return; }
    const opacity = getComputedStyle(dialog).opacity;
    dialog.classList.add('is-leaving');
    const fading = play(dialog, [{opacity,transform:'none'},{opacity:0, transform:'translateY(4px)'}],
      {duration:138,easing:'ease-in',fill:'forwards'});
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      dialog.classList.remove('is-leaving');
      fading.cancel();
      if (dialog.open) done();
    };
    // A suspended animation may never settle its finished promise.
    const timeout = setTimeout(finish, 250);
    fading.finished?.then(finish,finish);
  }

  return {reduced, ink, page, pressFeedback, land, lift, moveFrame, warn, refit, pen, dismiss};
})();
