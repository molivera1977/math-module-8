'use strict';
/* ═══════════════════════════════════════════════════════
   Mr. O's Math Module 8 videos — the SHARED DRAWING KIT (every chapter loads it after lib/engine.js).
   The first half is Math Module 5's kit (its lines, sticky notes, stories, title and Remember cards). The second half
   is HIS MODULE 8 BOARD (Lessons 8.3-8.6): the area model with 4 boxes, partial products and the short way up and
   down, the ones circled RED, the tens circled BLUE, a dashed box for each regrouped number.
   Colours: RED = the ones row and BLUE = the tens row (his two pens) · TEAL = the answer · ORANGE = a mistake.
   Red is never a mistake here, because his ones row is red.
═══════════════════════════════════════════════════════ */
const TEAL = '#1f7a6c', WRONG = '#b8450f', RED = '#c62828', BLUE = '#1d3f8f', INK = '#16211f';
const PEN_RED = RED, PEN_BLUE = '#1d4fd8';
const GROUP = ['#2f74e0', '#16a34a', '#9333ea', '#e0457b', '#4338ca', '#65a30d', '#0284c7', '#c026d3', '#475569'];
const GROUP_BG = ['#e3eeff', '#dcf5e5', '#f1e4fd', '#fde4ef', '#e3e1fb', '#e8f5d3', '#dcf0fb', '#f8e1fb', '#e5e9ee'];
const TEAL_BG = '#d3efe8', WRONG_BG = '#fbe0cf', BLUE_BG = '#e6efff', SUN_BG = '#fff3cf';
const NOTE = '#ffd966', NOTE_EDGE = '#c99a06';     // the sticky note that covers the zeros
const FONT_STORY = '"Avenir Next", Arial, sans-serif';

/* one line of maths made of pieces, some coloured; hidden until t0. Returns its group; .row = the pieces
   (each piece has _px = its centre x and _w = its width, so other things can be placed on it). */
const dLine = (p, items, x, y, t0, { size = 64, anchor = 'middle', card = null } = {}) => {
  const g = G(p, { o: 0 });
  const row = tokens(g, items, { x, y, size, anchor });
  if (card) {                                       // a soft coloured card behind the line, drawn under it
    const w = row.w + size * 1.1, left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - row.w - size * .55 : x - size * .55;
    const r = mk('rect', { x: left, y: y - size * .98, width: w, height: size * 1.36, rx: size * .38, fill: card }, g);
    g.insertBefore(r, g.firstChild);
    g._card = { x: left, y: y - size * .98, w, h: size * 1.36 };
  }
  show(g, t0, .5);
  return Object.assign(g, { row });
};
// a soft coloured strip (behind several lines)
const dCard = (p, x, y, w, h, fill, t0) => {
  const r = mk('rect', { x, y, width: w, height: h, rx: 22, fill }, p);
  put(r, { o: 0 }); show(r, t0, .5);
  return r;
};
const dText = (p, str, x, y, t0, { size = 34, fill = COL.chalk, anchor = 'middle', weight = 600 } = {}) => {
  const e = T(p, str, { x, y, size, fill, anchor, weight, o: 0 });
  show(e, t0);
  return e;
};
// a short pop to point at something already on screen
const dNudge = (e, t0) => { tw(e, { s: 1.22 }, t0, .3, out); tw(e, { s: 1 }, t0 + .3, .35, io); };
/* THE STICKY NOTE that covers zeros: over pieces i..j of a dLine's row. It drops on at t0 and lifts off at t1
   (t1 optional). Kids see the zeros hidden, do the fact, then see the zeros come back. */
const dCover = (line, i, j, t0, t1, pad = .02) => {
  const row = line.row, size = row.size;
  const left = row[i]._px - row[i]._w / 2 - size * pad, right = row[j]._px + row[j]._w / 2 + size * pad;
  // drawn around its own centre, so a dNudge pops it in place (11/13: drawn from the stage corner it jumped ~170 px)
  const cx = (left + right) / 2, cy = row.y - size * .31, w = right - left, h = size * 1.22;
  const g = G(line, { o: 0, x: cx, y: cy - 40 });
  mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: NOTE, stroke: NOTE_EDGE, 'stroke-width': 3 }, g);
  path(g, `M${w / 2 - 26} ${h / 2}l26 -26v26z`, { fill: NOTE_EDGE, 'fill-opacity': .35 });   // a turned corner
  g._cy = cy;
  tw(g, { o: 1, y: cy }, t0, .45, out);
  if (t1 != null) dLift(g, t1);
  return g;
};
// lift a sticky note off (the zeros come back): up and away
const dLift = (note, t0) => tw(note, { o: 0, y: (note._cy != null ? note._cy : 0) - 70 }, t0, .5, io);
// a check mark beside something right
const dTick = (p, x, y, t0, color = '#2e7d32') => {
  const t = path(p, `M${x - 22} ${y}l16 18l32 -38`, { stroke: color, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, { d: 0 });
  draw(t, t0, .4);
  return t;
};
/* THE TITLE CARD every video opens with (beat 'intro': "<title>. [[sub]]<subtitle>.") */
const titleBeat = (lesson, title, sub) => (m) => {
  // on its own panel, with no fade at the end: the next beat's cut takes it away (Video Director 11/13 — the subtitle
  // faded out while Ava was still reading it, then the board stood empty)
  const g = G(panel(0), { o: 0, y: 24 });
  mk('rect', { x: 230, y: 210, width: 1140, height: 300, rx: 40, fill: SUN_BG }, g);
  T(g, `Math Module 8 · ${lesson}`, { x: 800, y: 290, size: 34, fill: '#8a5a00', anchor: 'middle', weight: 700 });
  T(g, title, { x: 800, y: 410, size: title.length > 22 ? 70 : title.length > 18 ? 80 : 96, weight: 800, anchor: 'middle', fill: BLUE });   // 11/20: 'Area model: the boxes' at 96 ran edge to edge
  GROUP.slice(0, 4).forEach((c, i) => mk('circle', { cx: 680 + i * 80, cy: 466, r: 16, fill: c }, g));
  tw(g, { o: 1, y: 0 }, .2, 1.1, out);
  dText(g.parentNode, sub, 800, 580, m('sub'), { size: 40, fill: COL.dim });
};
/* THE "REMEMBER" CARD every video ends with: numbered steps at their marks, then "Now you try." at [[end]].
   rows = each row's colours: ROW_RED for the ones row, ROW_BLUE for the tens row, ROW_TEAL for the rest */
const ROW_RED = ['#fbdcdc', PEN_RED], ROW_BLUE = ['#dfe8ff', PEN_BLUE], ROW_TEAL = [TEAL_BG, TEAL];
const rememberBeat = (lines = [], rows = [ROW_TEAL, ROW_TEAL, ROW_TEAL]) => (m) => {
  const p = panel(0);
  const top = lines.length ? 250 : 380;
  if (lines.length) dText(p, 'Remember', 800, 120, .3, { size: 52, fill: BLUE, weight: 800 });
  lines.forEach(([str, mark], i) => {
    const g = G(p, { x: -16, y: top + i * 132, o: 0 });
    mk('rect', { x: 250, y: -70, width: 1100, height: 108, rx: 26, fill: rows[i][0] }, g);
    mk('circle', { cx: 300, cy: -16, r: 30, fill: rows[i][1] }, g);
    T(g, String(i + 1), { x: 300, y: -4, size: 34, fill: '#ffffff', weight: 700, anchor: 'middle' });
    T(g, str, { x: 370, y: 0, size: 44, weight: 600 });
    tw(g, { o: 1, x: 0 }, m(mark), .6);
  });
  const y = top + lines.length * 132 + 40;
  const g = G(p, { o: 0, s: .8, x: 800, y });
  T(g, '✏️ Now you try.', { x: 0, y: 8, size: 64, weight: 800, anchor: 'middle', fill: BLUE });
  tw(g, { o: 1, s: 1 }, m('end'), .5, back);
};
// his numbered step: a teal circle with the number, popping in at t0 (centre x, y)
const dBadge = (p, n, x, y, t0, { r = 30 } = {}) => {
  const g = G(p, { x, y, o: 0, s: .6 });
  mk('circle', { cx: 0, cy: 0, r, fill: TEAL }, g);
  T(g, String(n), { x: 0, y: r * .4, size: r * 1.2, fill: '#ffffff', weight: 700, anchor: 'middle' });
  tw(g, { o: 1, s: 1 }, t0, .45, back);
  return g;
};
// a numbered line of his board: the badge at x, the line's pieces starting at x + 56 (baseline y)
const dStepLine = (p, n, items, x, y, t0, { size = 60, card = null } = {}) => {
  dBadge(p, n, x, y - size * .34, t0, { r: size * .48 });
  return dLine(p, items, x + size * .48 + 34, y, t0 + .15, { size, anchor: 'start', card });
};
// show pieces ks of a line only at t (a number arrives when the voice says it)
const dLater = (line, ks, t) => ks.forEach(k => { put(line.row[k], { o: 0 }); show(line.row[k], t, .4); });
/* A STORY on the board, his way (Lesson 5.7: "Underline the question."): the text wrapped in a width, the question
   (the last sentence, or q = its first words) underlined in red at tU. Returns { g, lines, bottom, underline(t),
   word(str): the element of a word (to pop it) }. */
const storyW = (str, size) => { ctx2d.font = `500 ${size}px ${FONT_STORY}`; return ctx2d.measureText(str).width; };
const dStory = (p, text, x, y, t0, { w = 1300, size = 46, lead = 1.32, q = null } = {}) => {
  const g = G(p, { o: 0 });
  show(g, t0, .5);
  const words = text.split(' ');
  const qStart = q ? text.indexOf(q) : text.search(/[^.?!]*\?$/);
  let line = 0, cx = x, pos = 0;
  const sp = storyW(' ', size), out = [];
  words.forEach(wd => {
    const ww = storyW(wd, size);
    if (cx + ww > x + w && cx > x) { line++; cx = x; }
    const e = T(g, wd, { x: cx, y: y + line * size * lead, size, font: FONT_STORY, weight: 500, fill: INK });
    out.push({ e, wd, x: cx, w: ww, line, inQ: qStart >= 0 && pos >= qStart });
    cx += ww + sp; pos += wd.length + 1;
  });
  const underline = t => {
    const byLine = {};
    out.filter(o => o.inQ).forEach(o => { const b = byLine[o.line] || (byLine[o.line] = [o.x, o.x + o.w]); b[0] = Math.min(b[0], o.x); b[1] = Math.max(b[1], o.x + o.w); });
    Object.entries(byLine).forEach(([ln, [a, b]], k) => {
      const yy = y + (+ln) * size * lead + size * .22;
      const u = path(g, `M${a} ${yy}H${b}`, { stroke: RED, 'stroke-width': 5, fill: 'none' }, { d: 0 });
      draw(u, t + k * .35, .4);
    });
  };
  const word = str => (out.find(o => o.wd.replace(/[.,?!]/g, '') === str) || {}).e;
  return { g, lines: line + 1, bottom: y + line * size * lead, underline, word, words: out };
};
/* 11/20 (Video Director): THE SERIES' MISTAKE MARKS
   · dSlash — a red diagonal slash through one short thing (a digit, a small number): a level strike through a single
     digit sat on its own bars and read as nothing at half size. (cx, cy) = its centre, w × h = its box.
   · dNote — the red note under a mistake: Ava's own words, 44 px bold, the same in every video.
   · On the mistake beat the RIGHT answer comes first (left, or on top) with a green ✓ and no red ring; red is only for
     the heading, the struck mistake and the note. */
const dSlash = (p, cx, cy, w, h, t0, color = WRONG) => {
  const s = path(p, `M${cx - w / 2} ${cy + h / 2}L${cx + w / 2} ${cy - h / 2}`, { stroke: color, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' }, { d: 0 });
  draw(s, t0, .35);
  return s;
};

/* ═══════════════ THE MARKS ON A MISTAKE BEAT (orange; red is his ones row) ═══════════════ */
const dWatchOut = (p, t0, x = 800, y = 100) => dText(p, '⚠ Watch out!', x, y, t0, { size: 50, fill: WRONG, weight: 800 });
const dNote = (p, str, x, y, t0, { anchor = 'middle', size = 44 } = {}) => dText(p, str, x, y, t0, { size, fill: WRONG, weight: 700, anchor });
// something right on a teal card with a ✓ (at tOk), something wrong on an orange card; a slash is drawn by the chapter
const dGood = (p, items, x, y, t0, tOk, { size = 64, anchor = 'middle' } = {}) => {
  const l = dLine(p, items, x, y, t0, { size, card: TEAL_BG, anchor });
  dTick(p, l._card.x + l._card.w + 46, y - size * .3, tOk);
  return l;
};
const dBad = (p, items, x, y, t0, { size = 64, anchor = 'middle' } = {}) => dLine(p, items, x, y, t0, { size, card: WRONG_BG, anchor });

// his ring round an answer: a rounded box drawn on
const dPill = (p, cx, cy, w, h, t0, color = TEAL, { width = 5, dur = .7 } = {}) => {
  const r = h / 2, x = cx - w / 2, y = cy - h / 2;
  const e = path(p, `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x + r} ${y}`, { stroke: color, 'stroke-width': width, fill: 'none' }, { d: 0 });
  draw(e, t0, dur);
  return e;
};
// a number that starts somewhere (a fact) and lands somewhere (its row or its box): it shows, then travels
const dTravel = (p, str, from, to, t0, { size = 90, fromSize = size, fill = INK, dur = .7, weight = 700, gone = false } = {}) => {
  const e = T(p, str, { x: from[0], y: from[1], size, anchor: 'middle', weight, fill, font: MATH, o: 0 });
  put(e, { s: fromSize / size });
  tw(e, { o: 1 }, t0, .12); tw(e, { x: to[0], y: to[1], s: 1 }, t0, dur, io);
  if (gone) hide(e, t0 + dur, .15);                // the line's own number takes its place
  return e;
};
// a fact being said, big on a white card: pieces [text, time]; it leaves at `until`
const dFact = (p, pieces, x, y, { size = 84, fill = INK, until = null } = {}) => {
  const l = dLine(p, pieces.map(([t, , f]) => ({ t, fill: f || fill })), x, y, pieces[0][1], { size, card: '#ffffff' });
  pieces.forEach(([, t], k) => { if (k) dLater(l, [k], t); });
  // the white card is only as wide as what has been said
  const rect = l.querySelector('rect'), left = l._card.x, edge = k => l.row[k]._px + l.row[k]._w / 2 + size * .5 - left;
  let k0 = 0; while (k0 + 1 < pieces.length && pieces[k0 + 1][1] <= pieces[0][1]) k0++;
  put(rect, { a_width: edge(k0) });
  pieces.forEach(([, t], k) => { if (k > k0) tw(rect, { a_width: edge(k) }, t, .25); });
  if (until != null) hide(l, until, .35);
  l.at = k => [l.row[k]._px, y];
  // where digit j (0 = left) of piece k sits
  l.digit = (k, j) => { const s = pieces[k][0].trim(), w = l.row[k]._w; return [l.row[k]._px - w / 2 + w * (j + .5) / s.length, y]; };
  return l;
};

/* HIS UP-AND-DOWN WORK (8.4 and 8.5): the first number on top, × and the second number, a line, then rows.
   x = the centre of the ones column, y = the top number's baseline, rows = how many rows before the sum.
   circ(i, t): the circle on the bottom number's digit i (0 = ones: red, 1 = tens: blue)
   boxes(t): the two dashed boxes over the top number's tens digit (blue over red) · carry(k, d, t, from): a number in one
   digit(k, place, ch, t, from): one digit in row k · num(k, str, t, from): a whole number in row k
   plus(t), sum(str, t): his + and line, the sum and its ring · note(k, str, t): "← 3 × 7" beside row k
   rowMid(k): the middle of row k's number (for a slash) */
const dWork = (p, a, b, x, y, t0, { size = 90, col = 78, rows = 2, places = 4 } = {}) => {
  const g = G(p, { o: 0 });
  show(g, t0, .5);
  const cx = i => x - i * col;
  const put1 = (str, i, yy, o = {}) => T(o.p || g, str, { x: cx(i), y: yy, size, anchor: 'middle', weight: 600, font: MATH, ...o });
  const top = String(a).split('').reverse().map((d, i) => put1(d, i, y));
  const y2 = y + size * 1.16, bot = String(b).split('').reverse().map((d, i) => put1(d, i, y2));
  put1('×', places - .1, y2);
  const x1 = cx(places) - col * .35, x2 = cx(0) + col * .62, yl = y2 + size * .42;
  path(g, `M${x1} ${yl}H${x2}`, { stroke: INK, 'stroke-width': 5, fill: 'none' });
  const ry = k => yl + size * 1.02 + k * size * 1.1, colorOf = k => (k < rows / 2 ? PEN_RED : PEN_BLUE);
  const circ = (i, t) => {
    const R = size * .46, c = path(p, `M${cx(i) + R} ${y2 - size * .34}A${R} ${R} 0 1 1 ${cx(i) + R - .1} ${y2 - size * .34 - 4}`, { stroke: i ? PEN_BLUE : PEN_RED, 'stroke-width': 5, fill: 'none' }, { d: 0 });
    draw(c, t, .5);
    return c;
  };
  const bw = size * .62, bh = size * .62;
  const boxY = { red: y - size * .88 - bh / 2, blue: y - size * .88 - bh * 1.5 - 9 };           // the boxes' middles
  const boxEls = {};
  const boxes = t => ['red', 'blue'].forEach(k => {
    const r = mk('rect', { x: cx(1) - bw / 2, y: boxY[k] - bh / 2, width: bw, height: bh, rx: 6, fill: '#ffffff', 'fill-opacity': .55, stroke: k === 'red' ? PEN_RED : PEN_BLUE, 'stroke-width': 3.5, 'stroke-dasharray': '9 7' }, p);
    put(r, { o: 0 }); show(r, t, .4); boxEls[k] = r;
  });
  const carryAt = k => [cx(1), boxY[k] + size * .2];
  const carry = (k, d, t, from = null) => {
    const s = size * .56, o = { size: s, fill: k === 'red' ? PEN_RED : PEN_BLUE, weight: 800 };
    if (from) return dTravel(p, String(d), from, carryAt(k), t, { ...o, fromSize: from[2] || s });
    const e = T(p, String(d), { x: carryAt(k)[0], y: carryAt(k)[1], anchor: 'middle', font: MATH, o: 0, ...o }); show(e, t, .4);
    return e;
  };
  const at = (k, place) => [cx(place), ry(k)];
  const digit = (k, place, ch, t, from = null, fill = colorOf(k)) => {
    if (from) return dTravel(p, ch, from, at(k, place), t, { size, fill, fromSize: from[2] || size });
    const e = T(p, ch, { x: cx(place), y: ry(k), size, anchor: 'middle', weight: 700, fill, font: MATH, o: 0 }); show(e, t, .4);
    return e;
  };
  const num = (k, str, t, from = null, fill = colorOf(k)) => str.split('').map((c, j) => digit(k, str.length - 1 - j, c, t + j * .06, from, fill));
  const ys = ry(rows - 1) + size * .4;
  const plus = t => { const e = T(p, '+', { x: cx(places - .1), y: ry(rows - 1), size, anchor: 'middle', weight: 600, font: MATH, o: 0 }); show(e, t, .4);
    const l = path(p, `M${x1} ${ys}H${x2}`, { stroke: INK, 'stroke-width': 5, fill: 'none' }, { d: 0 }); draw(l, t + .15, .4); };
  const sum = (str, t, { fill = TEAL, ring = true } = {}) => {
    const yy = ys + size * 1.06, els = str.split('').map((c, j) => { const e = T(p, c, { x: cx(str.length - 1 - j), y: yy, size, anchor: 'middle', weight: 800, fill, font: MATH, o: 0 }); show(e, t + j * .1, .4); return e; });
    if (ring) dPill(p, x - (str.length - 1) * col / 2, yy - size * .35, str.length * col + size * .5, size * 1.18, t + .35);
    return els;
  };
  const note = (k, str, t) => { const e = T(p, str, { x: cx(0) + col * .95, y: ry(k) - size * .07, size: size * .5, anchor: 'start', weight: 700, fill: colorOf(k), font: MATH, o: 0 }); show(e, t, .4); return e; };
  const rowMid = (k, len) => [x - (len - 1) * col / 2, ry(k) - size * .35, len * col];
  return { g, top, bot, circ, boxes, boxEls, boxY, carry, carryAt, digit, num, plus, sum, note, rowMid, at, cx, ry, x, y, y2, size, col, bw, bh };
};

/* HIS AREA MODEL (8.3): the first number across the top, the second down the side, 4 boxes in his 4 colours; inside each
   box "10 × 40" over its product. top(i, t, from) and side(i, t, from): the numbers outside; box(k, t): "10 × 40" in box k
   (0 1 on top, 2 3 below: across the rows, as he adds them (his 8.3 ink)); prod(k, t): its product · mid(k): the box's centre */
const dBoxes = (p, a, b, x, y, t0, { w = [400, 300], h = [220, 170], size = 66 } = {}) => {
  const A = [a - a % 10, a % 10], S = [b - b % 10, b % 10], xs = [x, x + w[0]], ys = [y, y + h[0]], TINT = ['#cfe9e3', '#ddd5f5', '#f8e6c4', '#f5d3d6'];
  const g = G(p, { o: 0 });
  show(g, t0, .5);
  const cells = [0, 1, 2, 3].map(k => { const r = mk('rect', { x: xs[k % 2], y: ys[k >> 1], width: w[k % 2], height: h[k >> 1], fill: TINT[k] }, g); put(r, { c_fill: TINT[k] }); return r; });
  [0, 1, 2, 3].forEach(k => mk('rect', { x: xs[k % 2], y: ys[k >> 1], width: w[k % 2], height: h[k >> 1], fill: 'none', stroke: INK, 'stroke-width': 5 }, g));
  const lab = (n, to, t, from, anchor = 'middle') => {
    if (from) return dTravel(p, String(n), from, to, t, { size, fromSize: from[2] || size });
    const e = T(p, String(n), { x: to[0], y: to[1], size, anchor, weight: 700, fill: INK, font: MATH, o: 0 }); show(e, t, .4); return e;
  };
  const top = (i, t, from) => lab(A[i], [xs[i] + w[i] / 2, y - 24], t, from), side = (i, t, from) => lab(S[i], [x - 62, ys[i] + h[i] / 2 + size * .34], t, from);
  const mid = k => [xs[k % 2] + w[k % 2] / 2, ys[k >> 1] + h[k >> 1] / 2], val = k => A[k % 2] * S[k >> 1];
  const box = (k, t) => { const [cx, cy] = mid(k), e = T(p, `${A[k % 2]} × ${S[k >> 1]}`, { x: cx, y: cy - size * .32, size: size * .68, anchor: 'middle', weight: 600, fill: INK, font: MATH, o: 0 }); show(e, t, .4); return e; };
  const prod = (k, t, sz = size) => { const [cx, cy] = mid(k), e = T(p, String(val(k)), { x: cx, y: cy + size * .72, size: sz, anchor: 'middle', weight: 800, fill: TEAL, font: MATH, o: 0 }); put(e, { s: .6 }); tw(e, { o: 1, s: 1 }, t, .45, back); return e; };
  const dim = (k, t) => tw(cells[k], { c_fill: '#d5d9dd' }, t, .4);
  return { g, top, side, box, prod, mid, val, dim, A, S, x, y, w, h, size };
};
// numbers to add, up and down, lined up on the ones: show(k, t, from), then sum(t). rows of 0..n-1; x = the ones column
const dAddUp = (p, nums, x, y, { size = 72, col = 44, lead = 1.2 } = {}) => {
  const ry = k => y + k * size * lead, dg = (c, j, n, yy, t, o = {}) => { const e = T(p, c, { x: x - (n - 1 - j) * col, y: yy, size, anchor: 'middle', weight: 800, fill: TEAL, font: MATH, o: 0, ...o }); show(e, t, .4); return e; };
  const row = (k, t, from = null) => String(nums[k]).split('').map((c, j, all) => { const e = dg(c, j, all.length, ry(k), t);
    if (from) { put(e, { x: from[0] - (all.length / 2 - j - .5) * col, y: from[1] }); tw(e, { x: x - (all.length - 1 - j) * col, y: ry(k) }, t, .7, io); } return e; });
  const line = t => { const n = nums.length - 1, yl = ry(n) + size * .34, w = String(Math.max(...nums)).length; const e = T(p, '+', { x: x - (w + .3) * col, y: ry(n), size, anchor: 'middle', weight: 700, fill: INK, font: MATH, o: 0 }); show(e, t, .4);
    const l = path(p, `M${x - (w + .8) * col} ${yl}H${x + col * .8}`, { stroke: INK, 'stroke-width': 5, fill: 'none' }, { d: 0 }); draw(l, t + .1, .4); };
  const sum = t => { const s = String(nums.reduce((q, z) => q + z, 0)), yy = ry(nums.length - 1) + size * 1.36; s.split('').forEach((c, j) => dg(c, j, s.length, yy, t + j * .1)); dPill(p, x - (s.length - 1) * col / 2, yy - size * .35, s.length * col + size * .75, size * 1.22, t + .35); };
  return { row, line, sum, ry };
};
