// Раздел «Паразиты»: яйца гельминтов и простейшие под микроскопом, жизненные циклы, членистоногие.
// Содержание (названия, признаки, ответы) — в js/data/parasites.js (ПРОВЕРИТЬ ПРЕПОДАВАТЕЛЮ).
// Здесь — только интерфейс и схематичные рисунки (canvas для микроскопа, SVG для членистоногих).
import { t, tr, onLang, addStrings, shuffle, esc } from '../i18n.js';
import { subTabs, h } from '../ui.js';
import { createScope } from '../microscope.js';
import {
  EGGS, EGG_QUESTIONS, MATERIAL, DEBRIS, PROTOZOA, PROTO_QUESTIONS, PREPS,
  CYCLES, CYCLE_SLOTS, ROLES, ARTHROPODS,
} from '../data/parasites.js';

addStrings({
  par_eggs: 'Яйца гельминтов', par_protozoa: 'Простейшие', par_cycles: 'Жизненные циклы', par_arthro: 'Членистоногие',
  par_prep: 'Препарат', par_um: 'мкм',
  par_taskEggs: 'Наведите резкость микровинтом и найдите яйца гельминта на <b>×10</b>. Рассмотрите яйцо на <b>×40</b>. Щелчок по объекту подскажет, что это: в мазке много похожих на яйца частиц. Отметьте признаки яйца, затем назовите вид.',
  par_taskProto: 'Найдите паразита на <b>×40</b>, наведите резкость; мелкие формы (кровь, цисты) рассматривайте на <b>×100</b> с иммерсионным маслом. Щелчок по объекту подскажет, что это. Отметьте признаки, затем назовите вид.',
  par_scoreStart: 'Препаратов в наборе: <b>{n}</b>. Ответьте на признаки и назовите вид.',
  par_score: 'Признаки верно: <b>{m}</b> · вид верно: <b>{s}</b> из <b>{d}</b> · осталось {left}',
  par_checkFeat: 'Проверить признаки', par_species: 'Какой это паразит?', par_nextSample: 'Следующий препарат',
  par_pickTarget: 'Это паразит — то, что нужно определить. Рассмотрите при большом увеличении.',
  par_pickDebris: 'Это <b>{x}</b> — не паразит.', par_pickNone: 'Здесь только фон препарата.',
  par_pickHint: 'Щёлкните по объекту в поле зрения — подскажу, что это.',
  par_size: 'Размер', par_material: 'Материал', par_disease: 'Заболевание', par_features: 'Признаки',
  par_featsAllOk: 'Все признаки отмечены верно.',
  // циклы
  par_cycTask: 'Перетащите карточки в пустые поля схемы (или нажмите карточку, затем поле). Лишние карточки останутся. Ответьте, кем для паразита является человек.',
  par_cycCards: 'Карточки', par_cycHuman: 'Человек для этого паразита —', par_cycCheck: 'Проверить схему', par_cycReset: 'Перемешать заново',
  par_cycNext: 'Следующий паразит', par_cycFill: 'Заполните все 6 полей и ответьте, кем является человек.',
  par_cycScore: 'Верно {n} из {m}', par_cycRight: 'Правильно:', par_cycDrop: 'перетащите карточку сюда',
  par_cycInHuman: 'человек', par_cycBack: 'цикл замыкается: стадия выходит из человека', par_cycDead: 'биологический тупик: из человека паразит дальше не передаётся',
  par_cycDone: 'Пройдено циклов: {n} из {m}', par_cycRole: 'Роль человека',
  // членистоногие
  par_arAtlas: 'Атлас', par_arName: 'Назови', par_arVector: 'Переносчик чего?',
  par_arQName: 'Кто изображён на рисунке?', par_arQVector: 'Какое медицинское значение у этого членистоногого?',
  par_arSize: 'Размер', par_arTaxon: 'Систематика', par_arFeat: 'Отличительные признаки', par_arMed: 'Медицинское значение',
  par_arScore: 'Верно: <b>{ok}</b> из <b>{d}</b>', par_arPickTile: 'Выберите членистоногое, чтобы открыть карточку.',
  par_arLateral: 'Вид сбоку', par_arDorsal: 'Вид сверху',
}, {
  par_eggs: 'Helminth eggs', par_protozoa: 'Protozoa', par_cycles: 'Life cycles', par_arthro: 'Arthropods',
  par_prep: 'Specimen', par_um: 'µm',
  par_taskEggs: 'Focus with the fine-focus knob and find the helminth eggs at <b>×10</b>. Examine an egg at <b>×40</b>. Click an object to learn what it is: the smear contains many egg-like particles. Mark the egg’s features, then name the species.',
  par_taskProto: 'Find the parasite at <b>×40</b> and focus; small forms (blood, cysts) are examined at <b>×100</b> with immersion oil. Click an object to learn what it is. Mark the features, then name the species.',
  par_scoreStart: 'Specimens in the set: <b>{n}</b>. Answer the features and name the species.',
  par_score: 'Features right: <b>{m}</b> · species right: <b>{s}</b> of <b>{d}</b> · {left} left',
  par_checkFeat: 'Check features', par_species: 'Which parasite is it?', par_nextSample: 'Next specimen',
  par_pickTarget: 'This is the parasite you need to identify. Examine it at high power.',
  par_pickDebris: 'This is a <b>{x}</b> — not a parasite.', par_pickNone: 'Only the specimen background here.',
  par_pickHint: 'Click an object in the field — I will tell you what it is.',
  par_size: 'Size', par_material: 'Specimen', par_disease: 'Disease', par_features: 'Features',
  par_featsAllOk: 'All features marked correctly.',
  par_cycTask: 'Drag the cards into the empty boxes of the diagram (or tap a card, then a box). Some cards are spare. Say what role humans play for the parasite.',
  par_cycCards: 'Cards', par_cycHuman: 'For this parasite a human is the —', par_cycCheck: 'Check the diagram', par_cycReset: 'Shuffle again',
  par_cycNext: 'Next parasite', par_cycFill: 'Fill all 6 boxes and say what role humans play.',
  par_cycScore: '{n} of {m} correct', par_cycRight: 'Correct:', par_cycDrop: 'drop a card here',
  par_cycInHuman: 'human', par_cycBack: 'the cycle closes: the stage leaves the human', par_cycDead: 'biological dead end: the parasite is not passed on from humans',
  par_cycDone: 'Cycles completed: {n} of {m}', par_cycRole: 'Role of humans',
  par_arAtlas: 'Atlas', par_arName: 'Name it', par_arVector: 'Vector of what?',
  par_arQName: 'What is shown in the drawing?', par_arQVector: 'What is the medical importance of this arthropod?',
  par_arSize: 'Size', par_arTaxon: 'Classification', par_arFeat: 'Distinguishing features', par_arMed: 'Medical importance',
  par_arScore: 'Correct: <b>{ok}</b> of <b>{d}</b>', par_arPickTile: 'Choose an arthropod to open its card.',
  par_arLateral: 'Side view', par_arDorsal: 'Dorsal view',
});

/* =====================================================================================
   Общие помощники рисования (единица — 1 мкм)
===================================================================================== */
const TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a);
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
/** Толщина линии: um микрометров, но не тоньше minPx экранных пикселей. */
const lw = (s, um, minPx = 1) => Math.max(um, (minPx * devicePixelRatio) / s);
function ell(ctx, x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(rx, 0.01), Math.max(ry, 0.01), rot, 0, TAU); }
function poly(ctx, pts) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
function fillS(ctx, c) { ctx.fillStyle = c; ctx.fill(); }
function strokeS(ctx, c, w) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); }
/** Много кружков одним путём: arr = [[x, y, r], ...]. */
function dots(ctx, arr, c) { ctx.beginPath(); for (const d of arr) { ctx.moveTo(d[0] + d[2], d[1]); ctx.arc(d[0], d[1], d[2], 0, TAU); } fillS(ctx, c); }
function inEll(n, rx, ry, rmin, rmax) {
  const out = [];
  for (let i = 0; i < n; i++) { const a = rnd(0, TAU), q = Math.sqrt(Math.random()); out.push([Math.cos(a) * rx * q, Math.sin(a) * ry * q, rnd(rmin, rmax)]); }
  return out;
}
/** Плотная упаковка кружков в эллипсе (желточные клетки, бластомеры). */
function pack(rx, ry, rmin, rmax, tries = 400) {
  const out = [];
  for (let i = 0; i < tries; i++) {
    const r = rnd(rmin, rmax), a = rnd(0, TAU), q = Math.sqrt(Math.random());
    const x = Math.cos(a) * (rx - r) * q, y = Math.sin(a) * (ry - r) * q;
    if ((x / (rx - r * 0.6)) ** 2 + (y / (ry - r * 0.6)) ** 2 > 1) continue;
    if (out.every((c) => Math.hypot(c[0] - x, c[1] - y) > (c[2] + r) * 0.92)) out.push([x, y, r]);
  }
  return out;
}
/** Неровный контур (амёбы, макрофаги): n радиусов. */
const blobR = (n, r0, j) => Array.from({ length: n }, () => r0 * rnd(1 - j, 1 + j));
function blob(ctx, radii, sx = 1, sy = 1) {
  const n = radii.length;
  const P = (i) => { const a = (i / n) * TAU, r = radii[(i + n) % n]; return [Math.cos(a) * r * sx, Math.sin(a) * r * sy]; };
  ctx.beginPath();
  const m0 = P(0), m1 = P(1);
  ctx.moveTo((m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2);
  for (let i = 1; i <= n; i++) { const p = P(i), q = P(i + 1); ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
  ctx.closePath();
}
/** Волнистая линия от (x0,y0) длиной len в направлении ang. */
function wavy(ctx, x0, y0, ang, len, amp, waves) {
  const c = Math.cos(ang), s = Math.sin(ang);
  ctx.moveTo(x0, y0);
  const N = 18;
  for (let i = 1; i <= N; i++) {
    const u = (i / N) * len, v = Math.sin((i / N) * waves * TAU) * amp;
    ctx.lineTo(x0 + c * u - s * v, y0 + s * u + c * v);
  }
}
/** Найти свободное место радиуса r в квадрате ±W, не пересекая occ. */
function spot(W, r, occ, pad = 4) {
  let x = 0, y = 0;
  for (let i = 0; i < 60; i++) {
    x = rnd(-W, W); y = rnd(-W, W);
    if (occ.every((o) => Math.hypot(o.x - x, o.y - y) > o.r + r + pad)) break;
  }
  occ.push({ x, y, r });
  return { x, y };
}
/** Шесть крючьев онкосферы (3 пары) вокруг точки (x0, 0). */
function hooks(ctx, s, x0, len) {
  ctx.beginPath();
  for (const a of [-0.55, -0.3, -0.08, 0.08, 0.3, 0.55]) {
    const c = Math.cos(a), sn = Math.sin(a);
    ctx.moveTo(x0, sn * 1.2); ctx.lineTo(x0 + c * len, sn * 1.2 + sn * len);
    ctx.moveTo(x0, sn * 1.2); ctx.quadraticCurveTo(x0 - 0.8, sn * 1.2 + 0.9, x0 - 0.3, sn * 1.2 + 1.4);
  }
  strokeS(ctx, '#2F2A20', lw(s, 0.35, 0.9));
}

/* =====================================================================================
   Яйца гельминтов: генераторы (случайная форма один раз) и рисование
===================================================================================== */
const EGG_GEN = {
  ascaris: () => ({ bumps: Array.from({ length: 38 }, () => rnd(0.55, 1.35)), gran: inEll(45, 12, 12, 0.4, 1.1), zy: rnd(13.5, 15.5) }),
  ascarisU: () => ({ bumps: Array.from({ length: 46 }, () => rnd(0.2, 1.2)), gran: pack(40, 18, 1.4, 3.6, 500) }),
  enterobius: () => ({ f: rnd(0.27, 0.33), flip: Math.random() < 0.5 }),
  trichuris: () => ({ gran: inEll(40, 15, 6, 0.4, 1) }),
  hookworm: () => {
    const n = pickOne([4, 4, 8, 8, 6]);
    const R = { 4: [6, 6.6], 6: [7.6, 5.4], 8: [9, 4.7] }[n];
    const cells = Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + rnd(-0.15, 0.15); return [Math.cos(a) * R[0] * 1.15, Math.sin(a) * R[0] * 0.85, R[1] * rnd(0.92, 1.08)]; });
    if (n === 8) cells.push([0, 0, 4.2]);
    return { cells, gran: inEll(30, 12, 9, 0.3, 0.7) };
  },
  hnana: () => ({ fil: Array.from({ length: 10 }, (_, i) => ({ side: i < 5 ? -1 : 1, y: rnd(-11, 11), bend: rnd(-4, 4) })), gran: inEll(30, 9, 7, 0.3, 0.7) }),
  taenia: () => ({ gran: inEll(40, 10, 10, 0.3, 0.8) }),
  diphyllo: () => ({ cells: pack(30, 19, 3, 4.2, 600), germ: [rnd(-6, 6), rnd(-5, 5)] }),
  opisth: () => ({ germ: inEll(5, 6, 2.5, 0.5, 0.9) }),
  fasciola: () => ({ cells: pack(64, 35, 5.5, 7.8, 900), germ: [-40 + rnd(-4, 4), rnd(-6, 6)] }),
  shaem: () => ({ germ: pack(36, 16, 2.6, 3.8, 200), cil: 70 }),
  smansoni: () => ({ germ: pack(36, 16, 2.6, 3.8, 200), cil: 70 }),
};

function miracidium(ctx, s, cx, rx, ry, it) {
  ell(ctx, cx, 0, rx, ry); fillS(ctx, 'rgba(198,190,160,.9)'); strokeS(ctx, '#7E7860', lw(s, 0.5, 1));
  ctx.beginPath();
  for (let i = 0; i < it.g.cil; i++) { const a = (i / it.g.cil) * TAU; const x = cx + Math.cos(a) * rx, y = Math.sin(a) * ry; ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 1.6, y + Math.sin(a) * 1.6); }
  strokeS(ctx, 'rgba(110,105,85,.7)', lw(s, 0.25, 0.6));
  ctx.save(); ctx.translate(cx, 0);
  ctx.beginPath(); for (const d of it.g.germ) { ctx.moveTo(d[0] * (rx / 40) + d[2], d[1] * (ry / 18)); ctx.arc(d[0] * (rx / 40), d[1] * (ry / 18), d[2], 0, TAU); }
  fillS(ctx, 'rgba(160,152,120,.85)'); strokeS(ctx, 'rgba(100,95,75,.6)', lw(s, 0.2, 0.5));
  ctx.restore();
  // апикальный сосочек
  ctx.beginPath(); ctx.moveTo(cx - rx, -3); ctx.lineTo(cx - rx - 3, 0); ctx.lineTo(cx - rx, 3); fillS(ctx, 'rgba(170,162,130,.9)');
}

const EGG_DRAW = {
  ascaris(ctx, it, s) {
    const a = it.L / 2 - 2.5, b = it.W / 2 - 2.5, B = it.g.bumps, n = B.length;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const th = (i / n) * TAU, x = Math.cos(th) * a, y = Math.sin(th) * b;
      if (!i) { ctx.moveTo(x, y); continue; }
      const tm = ((i - 0.5) / n) * TAU, k = B[i % n] * 3.4;
      ctx.quadraticCurveTo(Math.cos(tm) * (a + k), Math.sin(tm) * (b + k), x, y);
    }
    ctx.closePath(); fillS(ctx, '#94612A'); strokeS(ctx, '#583612', lw(s, 0.5, 1));
    ell(ctx, 0, 0, a - 3.6, b - 3.6); fillS(ctx, '#B88843'); strokeS(ctx, '#4A2D0E', lw(s, 0.9, 1));
    ell(ctx, 0, 0, a - 6.4, b - 6.4); fillS(ctx, '#E6CF95'); strokeS(ctx, '#6E4C1C', lw(s, 0.4, 0.8));
    const z = Math.min(it.g.zy, b - 7.5);
    ell(ctx, 0, 0, z, z); fillS(ctx, '#B98F4D'); strokeS(ctx, '#7A5520', lw(s, 0.35, 0.7));
    dots(ctx, it.g.gran.map(([x, y, r]) => [x * z / 12.5, y * z / 12.5, r]), 'rgba(95,62,20,.4)');
  },
  ascarisU(ctx, it, s) {
    const a = it.L / 2 - 1.5, b = it.W / 2 - 1.5, B = it.g.bumps, n = B.length;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const th = (i / n) * TAU, x = Math.cos(th) * a, y = Math.sin(th) * b;
      if (!i) { ctx.moveTo(x, y); continue; }
      const tm = ((i - 0.5) / n) * TAU, k = B[i % n] * 2;
      ctx.quadraticCurveTo(Math.cos(tm) * (a + k), Math.sin(tm) * (b + k), x, y);
    }
    ctx.closePath(); fillS(ctx, '#A06D2E'); strokeS(ctx, '#5E3C14', lw(s, 0.4, 1));
    ell(ctx, 0, 0, a - 2, b - 2); fillS(ctx, '#C59A55'); strokeS(ctx, '#5E3C14', lw(s, 0.5, 0.8));
    ctx.save(); ctx.scale((a - 3) / 40, (b - 3) / 18);
    dots(ctx, it.g.gran, '#E4CC92');
    ctx.beginPath(); for (const d of it.g.gran) { ctx.moveTo(d[0] + d[2], d[1]); ctx.arc(d[0], d[1], d[2], 0, TAU); }
    strokeS(ctx, 'rgba(110,75,25,.75)', lw(s, 0.3, 0.6));
    ctx.restore();
  },
  enterobius(ctx, it, s) {
    const a = it.L / 2, b = it.W / 2, h1 = 2 * b * it.g.f, h2 = 2 * b - h1;
    ctx.save(); if (it.g.flip) ctx.scale(1, -1);
    ctx.translate(0, -(h2 - h1) / 2);
    const path = (k) => { ctx.beginPath(); ctx.moveTo(-a * k, 0); ctx.bezierCurveTo(-a * k, (-h1 * k) / 0.75, a * k, (-h1 * k) / 0.75, a * k, 0); ctx.bezierCurveTo(a * k, (h2 * k) / 0.75, -a * k, (h2 * k) / 0.75, -a * k, 0); ctx.closePath(); };
    path(1); fillS(ctx, 'rgba(247,246,238,.9)'); strokeS(ctx, '#6C6B62', lw(s, 0.45, 1));
    path(0.93); strokeS(ctx, '#9B998C', lw(s, 0.3, 0.7));
    // личинка, свёрнутая в яйце
    ctx.beginPath();
    ctx.moveTo(-a * 0.62, h2 * 0.15);
    ctx.bezierCurveTo(-a * 0.62, h2 * 0.85, a * 0.6, h2 * 0.85, a * 0.62, h2 * 0.2);
    ctx.bezierCurveTo(a * 0.64, -h1 * 0.5, -a * 0.05, -h1 * 0.55, -a * 0.32, -h1 * 0.05);
    ctx.lineCap = 'round';
    strokeS(ctx, 'rgba(140,138,118,.55)', 5.2);
    strokeS(ctx, 'rgba(214,212,196,.85)', 3.2);
    ctx.lineCap = 'butt';
    ctx.restore();
  },
  trichuris(ctx, it, s) {
    const a = it.L / 2 - 3, b = it.W / 2;
    const body = (k) => { ctx.beginPath(); ctx.moveTo(-a * k, -2.6 * k); ctx.bezierCurveTo(-a * 0.72 * k, -b * 1.13 * k, a * 0.72 * k, -b * 1.13 * k, a * k, -2.6 * k); ctx.lineTo(a * k, 2.6 * k); ctx.bezierCurveTo(a * 0.72 * k, b * 1.13 * k, -a * 0.72 * k, b * 1.13 * k, -a * k, 2.6 * k); ctx.closePath(); };
    body(1); fillS(ctx, '#86531E'); strokeS(ctx, '#45280A', lw(s, 0.7, 1));
    body(0.8); fillS(ctx, '#CDA463'); strokeS(ctx, '#6A4416', lw(s, 0.35, 0.7));
    dots(ctx, it.g.gran, 'rgba(110,70,25,.45)');
    for (const sx of [-1, 1]) { ell(ctx, sx * (a + 1.6), 0, 2.6, 3); fillS(ctx, 'rgba(250,247,232,.97)'); strokeS(ctx, '#8C7B58', lw(s, 0.35, 0.8)); }
  },
  hookworm(ctx, it, s) {
    const a = it.L / 2, b = it.W / 2;
    ell(ctx, 0, 0, a, b); fillS(ctx, 'rgba(246,245,236,.7)'); strokeS(ctx, '#66665E', lw(s, 0.4, 1));
    ctx.save(); ctx.scale(a / 32, b / 19);
    for (const c of it.g.cells) { ell(ctx, c[0], c[1], c[2], c[2]); fillS(ctx, '#B3AE94'); strokeS(ctx, '#6B6754', lw(s, 0.35, 0.8)); }
    dots(ctx, it.g.gran, 'rgba(90,86,66,.35)');
    ctx.restore();
  },
  hnana(ctx, it, s) {
    const a = it.L / 2, b = it.W / 2, a2 = a * 0.62, b2 = b * 0.6;
    ell(ctx, 0, 0, a, b); fillS(ctx, 'rgba(245,244,236,.65)'); strokeS(ctx, '#6E6C62', lw(s, 0.4, 1));
    ctx.beginPath();
    for (const f of it.g.fil) {
      const x0 = f.side * (a2 + 1.2);
      ctx.moveTo(x0, 0);
      ctx.bezierCurveTo(x0 + f.side * 4, f.bend, x0 + f.side * 2, f.y * 0.8, f.side * (a2 * 0.5), f.y * (b / 12));
    }
    strokeS(ctx, 'rgba(120,118,100,.8)', lw(s, 0.25, 0.6));
    ell(ctx, 0, 0, a2, b2); fillS(ctx, 'rgba(226,223,205,.85)'); strokeS(ctx, '#6A675A', lw(s, 0.45, 0.9));
    for (const sx of [-1, 1]) { ell(ctx, sx * a2, 0, 1.5, 1.5); fillS(ctx, '#8E8A72'); }
    ell(ctx, 0, 0, a2 - 3, b2 - 2.5); fillS(ctx, '#CBC6AA'); strokeS(ctx, '#7A765E', lw(s, 0.3, 0.6));
    dots(ctx, it.g.gran, 'rgba(100,96,74,.3)');
    hooks(ctx, s, -3.5, 5);
  },
  taenia(ctx, it, s) {
    const r = it.L / 2;
    ell(ctx, 0, 0, r, r * 0.95); fillS(ctx, '#71491C'); strokeS(ctx, '#3A2207', lw(s, 0.5, 1));
    ctx.beginPath();
    for (let k = 0; k < 80; k++) { const t2 = (k / 80) * TAU, c = Math.cos(t2), sn = Math.sin(t2) * 0.95; ctx.moveTo(c * (r - 4.2), sn * (r - 4.2)); ctx.lineTo(c * (r - 0.5), sn * (r - 0.5)); }
    strokeS(ctx, 'rgba(205,165,100,.55)', lw(s, 0.35, 0.6));
    ell(ctx, 0, 0, r - 4.4, (r - 4.4) * 0.95); fillS(ctx, '#D2B983'); strokeS(ctx, '#4E3110', lw(s, 0.5, 0.9));
    dots(ctx, it.g.gran, 'rgba(110,80,30,.35)');
    hooks(ctx, s, -3.8, 5.2);
  },
  diphyllo(ctx, it, s) {
    const a = it.L / 2, b = it.W / 2;
    ell(ctx, 0, 0, a, b); fillS(ctx, '#CDB777'); strokeS(ctx, '#6A5524', lw(s, 0.9, 1));
    ctx.save(); ctx.scale((a - 2.5) / 30, (b - 2.5) / 19);
    for (const c of it.g.cells) { ell(ctx, c[0], c[1], c[2], c[2]); fillS(ctx, '#BC9F59'); strokeS(ctx, 'rgba(105,85,35,.6)', lw(s, 0.25, 0.5)); }
    ell(ctx, it.g.germ[0], it.g.germ[1], 5, 4.4); fillS(ctx, '#E6D7A6'); strokeS(ctx, 'rgba(105,85,35,.6)', lw(s, 0.25, 0.5));
    ctx.restore();
    // крышечка
    ctx.beginPath(); ctx.moveTo(-a + 4.2, -b * 0.56); ctx.quadraticCurveTo(-a + 6.6, 0, -a + 4.2, b * 0.56);
    strokeS(ctx, '#5A4618', lw(s, 0.6, 1));
    ell(ctx, -a + 4.2, -b * 0.56, 0.8, 0.8); fillS(ctx, '#5A4618'); ell(ctx, -a + 4.2, b * 0.56, 0.8, 0.8); fillS(ctx, '#5A4618');
    // бугорок
    ell(ctx, a + 0.6, 0, 1.6, 1.4); fillS(ctx, '#8A7234');
  },
  opisth(ctx, it, s) {
    const a = it.L / 2, b = it.W / 2 / 1.12, o = b * 0.62;
    ctx.beginPath(); ctx.moveTo(-a, -o);
    ctx.bezierCurveTo(-a * 0.35, -b * 1.32, a * 0.85, -b * 1.2, a, 0);
    ctx.bezierCurveTo(a * 0.85, b * 1.28, -a * 0.35, b * 1.4, -a, o); ctx.closePath();
    fillS(ctx, '#D6B85E'); strokeS(ctx, '#6A5114', lw(s, 0.45, 1));
    ell(ctx, 1, 0.3, a * 0.66, b * 0.66); fillS(ctx, '#B39537'); strokeS(ctx, 'rgba(90,70,20,.6)', lw(s, 0.2, 0.5));
    ctx.save(); ctx.translate(1, 0.3); dots(ctx, it.g.germ, 'rgba(230,210,140,.9)'); ctx.restore();
    // крышечка с «плечиками»
    ctx.beginPath(); ctx.moveTo(-a, -o); ctx.quadraticCurveTo(-a - 3, 0, -a, o); ctx.closePath();
    fillS(ctx, '#E3CB80'); strokeS(ctx, '#6A5114', lw(s, 0.4, 0.9));
    ctx.beginPath(); ctx.moveTo(-a - 0.3, -o); ctx.lineTo(-a + 1, -o - 1); ctx.moveTo(-a - 0.3, o); ctx.lineTo(-a + 1, o + 1);
    strokeS(ctx, '#5A430E', lw(s, 0.55, 1));
    // бугорок
    ell(ctx, a + 0.4, 0.5, 0.9, 0.8); fillS(ctx, '#7A5E16');
  },
  fasciola(ctx, it, s) {
    const a = it.L / 2, b = it.W / 2;
    ell(ctx, 0, 0, a, b); fillS(ctx, '#C8A048'); strokeS(ctx, '#6A4C12', lw(s, 0.9, 1));
    ctx.save(); ctx.scale((a - 3) / 64, (b - 3) / 35);
    for (const c of it.g.cells) { ell(ctx, c[0], c[1], c[2], c[2]); fillS(ctx, '#B48A35'); strokeS(ctx, 'rgba(95,65,15,.55)', lw(s, 0.3, 0.5)); }
    ell(ctx, it.g.germ[0], it.g.germ[1], 9, 8); fillS(ctx, '#EBD7A0'); strokeS(ctx, 'rgba(95,65,15,.55)', lw(s, 0.3, 0.5));
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-a + 8, -b * 0.42); ctx.quadraticCurveTo(-a + 11.5, 0, -a + 8, b * 0.42);
    strokeS(ctx, '#5A3E0C', lw(s, 0.8, 1));
  },
  shaem(ctx, it, s) {
    const A = it.L / 2 - 9, b = it.W / 2, th = Math.asin(6 / b);
    ctx.beginPath(); ctx.ellipse(0, 0, A, b, 0, th, TAU - th); ctx.lineTo(A + 21, 0); ctx.closePath();
    fillS(ctx, 'rgba(238,233,214,.9)'); strokeS(ctx, '#6E695A', lw(s, 0.6, 1));
    miracidium(ctx, s, -3, A * 0.8, b * 0.74, it);
  },
  smansoni(ctx, it, s) {
    const A = it.L / 2, b = it.W / 2, t1 = 0.22 * Math.PI, t2 = 0.34 * Math.PI;
    const p1 = [Math.cos(t1) * A, Math.sin(t1) * b], p2 = [Math.cos(t2) * A, Math.sin(t2) * b];
    const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
    ctx.beginPath(); ctx.ellipse(0, 0, A, b, 0, t2, t1 + TAU); ctx.lineTo(mx + 9, my + 15); ctx.closePath();
    fillS(ctx, 'rgba(232,226,204,.9)'); strokeS(ctx, '#6E695A', lw(s, 0.6, 1));
    miracidium(ctx, s, -2, A * 0.78, b * 0.72, it);
  },
};

/* =====================================================================================
   Фон препаратов и простейшие
===================================================================================== */
function genDeb(k, o = {}) {
  switch (k) {
    case 'frag': {
      const R = Math.floor(rnd(1, 3.2)), C = Math.floor(rnd(2, 4.2)), w = rnd(26, 42), hh = rnd(20, 32), P = [];
      for (let i = 0; i <= R; i++) { P.push([]); for (let j = 0; j <= C; j++) P[i].push([(j - C / 2) * w + rnd(-4, 4), (i - R / 2) * hh + rnd(-4, 4)]); }
      const cells = [];
      for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) cells.push([P[i][j], P[i][j + 1], P[i + 1][j + 1], P[i + 1][j]]);
      return { r: Math.hypot(C * w, R * hh) / 2, g: { cells }, dk: 'plant' };
    }
    case 'plant': {
      const n = Math.floor(rnd(5, 8)), r0 = rnd(18, 34);
      const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + rnd(-0.2, 0.2), r = r0 * rnd(0.75, 1.2); return [Math.cos(a) * r, Math.sin(a) * r * rnd(0.6, 0.9)]; });
      return { r: r0, g: { cells: [pts], gran: inEll(14, r0 * 0.5, r0 * 0.4, 0.6, 1.6) }, dk: 'plant' };
    }
    case 'vessel': { const len = rnd(140, 300), w = rnd(12, 18); return { r: w * 1.5, ext: len / 2, g: { len, w, pitch: rnd(3.5, 5) }, dk: 'vessel' }; }
    case 'hair': { const len = rnd(70, 170), w = rnd(6, 10); return { r: w * 1.6, ext: len / 2, g: { len, w, bend: rnd(-10, 10) }, dk: 'hair' }; }
    case 'starch': { const rx = rnd(6, 18); return { r: rx + 2, g: { rx, ry: rx * rnd(0.7, 0.95), lugol: o.lugol }, dk: 'starch' }; }
    case 'fat': { const r = rnd(3, 16); return { r: r + 2, g: { r } , dk: 'fat' }; }
    case 'bubble': { const r = rnd(o.small ? 10 : 16, o.small ? 26 : 58); return { r, g: { r }, dk: 'bubble' }; }
    case 'muscle': { const w = rnd(55, 100), hh = rnd(20, 32); return { r: hh, ext: w / 2, g: { w, h: hh, sl: rnd(-6, 6) }, dk: 'muscle' }; }
    case 'pollen': { const r = rnd(11, 17); return { r: r + 2, g: { r }, dk: 'pollen' }; }
    case 'squame': {
      const n = 6, r0 = rnd(28, 46);
      return { r: r0, g: { pts: Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + rnd(-0.2, 0.2); return [Math.cos(a) * r0 * rnd(0.8, 1.15), Math.sin(a) * r0 * rnd(0.6, 1)]; }), fold: rnd(-1, 1) }, dk: 'squame' };
    }
    case 'thread': { const len = rnd(260, 520), w = rnd(9, 14); return { r: w, ext: len / 2, g: { len, w, c: pickOne(['#5B7BB8', '#B85C5C', '#4A4A4A', '#8F8458', '#6F9A6A']), b1: rnd(-60, 60), b2: rnd(-60, 60) }, dk: 'thread' }; }
    case 'rbcU': return { r: 4, g: {}, dk: 'rbc' };
    case 'wbcU': return { r: 6.5, g: { gran: inEll(16, 4.5, 4.5, 0.3, 0.6) }, dk: 'wbc' };
    case 'epiU': {
      const r0 = rnd(20, 30), n = 6;
      return { r: r0, g: { pts: Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + rnd(-0.25, 0.25); return [Math.cos(a) * r0 * rnd(0.8, 1.15), Math.sin(a) * r0 * rnd(0.7, 1.05)]; }), nx: rnd(-4, 4), ny: rnd(-4, 4), tint: o.tint }, dk: 'epi' };
    }
    case 'oxalate': { const r = rnd(4, 9); return { r: r + 2, g: { r }, dk: 'oxalate' }; }
    case 'yeast': {
      const n = Math.floor(rnd(1, 3.5)), cells = [];
      for (let i = 0; i < n; i++) cells.push([i * 4.2 + rnd(-0.6, 0.6), rnd(-1, 1), rnd(2.4, 3.2), rnd(1.8, 2.4)]);
      return { r: 4 + n * 2, g: { cells, lugol: o.lugol }, dk: 'yeast' };
    }
    case 'mucus': { const len = rnd(120, 260); return { r: 14, ext: len / 2, g: { len, w: rnd(14, 26), ph: rnd(0, TAU) }, dk: 'mucus' }; }
    default: return { r: 5, g: {} };
  }
}
function deb(k, W, occ, o = {}) {
  const d = genDeb(k, o);
  const p = spot(W, Math.min(d.r, 40), occ, 2);
  return { k, x: p.x, y: p.y, a: rnd(0, TAU), r: d.r, ext: d.ext ?? d.r, g: d.g, dk: d.dk };
}
function detritus(W, n, cols, rmin = 0.8, rmax = 4) {
  const blobs = Array.from({ length: n }, () => [rnd(-W * 1.15, W * 1.15), rnd(-W * 1.15, W * 1.15), rnd(rmin, rmax), Math.floor(Math.random() * cols.length)]);
  return { k: 'layer', x: 0, y: 0, ext: 1e6, g: { blobs, cols } };
}

/** Мазок крови: слой эритроцитов + свободные места для паразитов и лейкоцитов. */
function bloodField(W, density = 0.82) {
  const cells = [], step = 8.4;
  let row = 0;
  for (let y = -W; y <= W; y += step * 0.88, row++) {
    for (let x = -W + (row % 2) * step / 2; x <= W; x += step) if (Math.random() < density) cells.push([x + rnd(-1.3, 1.3), y + rnd(-1.3, 1.3), rnd(3.5, 3.95)]);
  }
  return {
    cells,
    /** Забрать место у эритроцитов: удалить те, что ближе r. Возвращает центр. */
    take(r, near) {
      const c = near ?? cells[Math.floor(Math.random() * cells.length)] ?? [rnd(-W, W), rnd(-W, W)];
      const x = c[0], y = c[1];
      for (let i = cells.length - 1; i >= 0; i--) if (Math.hypot(cells[i][0] - x, cells[i][1] - y) < r + cells[i][2] * 0.6) cells.splice(i, 1);
      return { x, y };
    },
    layer() { return { k: 'rbcLayer', x: 0, y: 0, ext: 1e6, g: { cells } }; },
  };
}
const cellOf = (k, p, extra = {}) => ({ k, x: p.x, y: p.y, a: rnd(0, TAU), ...extra });

function genPv() {
  const stage = pickOne(['ring', 'ring', 'ring', 'amoeb', 'amoeb', 'amoeb', 'schiz', 'gam']);
  const r = rnd(4.8, 5.5);
  const g = { r, stage, sd: inEll(46, r * 0.92, r * 0.92, 0.13, 0.2), px: rnd(-1.4, 1.4), py: rnd(-1.4, 1.4) };
  if (stage === 'amoeb') { g.blob = blobR(9, 2.6, 0.38); g.pig = inEll(9, 2, 2, 0.13, 0.2); }
  if (stage === 'schiz') { const n = Math.floor(rnd(12, 21)); g.mer = Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU * 2.1, q = 0.8 + (i % 2) * 1.5; return [Math.cos(a) * q * 1.4, Math.sin(a) * q * 1.4, 0.62]; }); }
  if (stage === 'gam') g.pig = inEll(22, r * 0.68, r * 0.68, 0.12, 0.2);
  return { r: r + 1, g, tgt: true };
}
function genPf() {
  const n = pickOne([1, 1, 2, 2, 3]);
  const rings = Array.from({ length: n }, (_, i) => {
    const app = Math.random() < 0.3;
    const a = rnd(0, TAU), q = app ? 3.05 : rnd(0.3, 1.9);
    return { x: Math.cos(a) * q + (i ? rnd(-0.4, 0.4) : 0), y: Math.sin(a) * q, r: rnd(0.95, 1.2), dbl: Math.random() < 0.35, app, a };
  });
  return { r: 4.5, g: { rings }, tgt: true };
}

const PROTO_BUILD = {
  giardiaT() {
    const W = 200, occ = [], items = [detritus(W, 260, ['rgba(70,75,100,.25)', 'rgba(50,55,80,.35)'], 0.4, 2.2)];
    for (let i = 0; i < 5; i++) items.push(deb('mucus', W, occ));
    for (let i = 0; i < 14; i++) items.push(deb('yeast', W, occ, { hema: true }));
    const tg = []; for (let i = 0; i < 16; i++) { const p = spot(W * 0.9, 11, occ); tg.push(cellOf('gT', p, { r: 10, ext: 18, tgt: true, g: { fl: Array.from({ length: 8 }, () => rnd(-0.4, 0.4)) } })); }
    return { items: [...items, ...tg], start: tg[0] };
  },
  giardiaC: () => lugolField('gC', 18, 7, () => ({ ret: rnd(0.75, 0.86), off: rnd(-0.8, 0.8) })),
  ehC: () => lugolField('ehC', 16, 8, () => ({ chrom: Math.random() < 0.5, rx: rnd(5.4, 6.8) })),
  ecoliC: () => lugolField('ecC', 16, 11, () => ({ chrom: Math.random() < 0.5, rx: rnd(8, 10.5), nuc: Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * TAU + rnd(-0.2, 0.2), q = i % 3 === 0 ? 1.6 : 4.6; return [Math.cos(a) * q, Math.sin(a) * q]; }) })),
  ehT() {
    const W = 220, occ = [], items = [detritus(W, 200, ['rgba(120,110,80,.25)', 'rgba(90,80,60,.3)'], 0.4, 2)];
    for (let i = 0; i < 7; i++) items.push(deb('mucus', W, occ));
    for (let i = 0; i < 140; i++) items.push(deb('rbcU', W, occ));
    for (let i = 0; i < 40; i++) items.push(deb('wbcU', W, occ));
    const tg = []; for (let i = 0; i < 10; i++) { const p = spot(W * 0.85, 22, occ); tg.push(cellOf('ehT', p, { r: 18, ext: 26, tgt: true, g: { rad: blobR(12, 11, 0.22), pod: rnd(0, TAU), rbc: inEll(Math.floor(rnd(3, 7)), 6, 5, 2.6, 3.4), gran: inEll(70, 9, 8, 0.2, 0.45), nx: rnd(-3, 3), ny: rnd(-3, 3) } })); }
    return { items: [...items, ...tg], start: tg[0] };
  },
  pviv() {
    const W = 160, bf = bloodField(W), tg = [], extra = [];
    for (let i = 0; i < 34; i++) { const d = genPv(); const p = bf.take(d.g.r); tg.push(cellOf('pv', p, { r: d.r, ext: 7, tgt: true, g: d.g })); }
    bloodExtras(bf, extra, W);
    return { items: [bf.layer(), ...extra, ...tg], start: tg[0] };
  },
  pfal() {
    const W = 160, bf = bloodField(W), tg = [], extra = [];
    for (let i = 0; i < 60; i++) { const d = genPf(); const p = bf.take(3.9); tg.push(cellOf('pf', p, { r: d.r, ext: 6, tgt: true, g: d.g })); }
    for (let i = 0; i < 6; i++) { const p = bf.take(6); tg.push(cellOf('pfg', p, { r: 6.5, ext: 7, tgt: true, g: { pig: inEll(10, 1.6, 0.6, 0.13, 0.2) } })); }
    bloodExtras(bf, extra, W);
    const gi = tg.findIndex((x) => x.k === 'pfg');
    return { items: [bf.layer(), ...extra, ...tg], start: Math.random() < 0.5 ? tg[gi] : tg[0] };
  },
  tryp() {
    const W = 160, bf = bloodField(W, 0.78), tg = [], extra = [];
    bloodExtras(bf, extra, W);
    for (let i = 0; i < 28; i++) tg.push({ k: 'tryp', x: rnd(-W, W), y: rnd(-W, W), a: rnd(0, TAU), r: 11, ext: 16, tgt: true, g: { amp: rnd(1.2, 2.6), ph: rnd(0, TAU), L: rnd(17, 26) } });
    return { items: [bf.layer(), ...extra, ...tg], start: tg[0] };
  },
  leish() {
    const W = 160, bf = bloodField(W, 0.42), tg = [], extra = [];
    for (let i = 0; i < 9; i++) {
      const R = rnd(11, 14), p = bf.take(R + 1);
      const ama = []; const n = Math.floor(rnd(12, 30));
      for (let j = 0; j < 80 && ama.length < n; j++) { const a = rnd(0, TAU), q = Math.sqrt(Math.random()) * (R - 2.2); const x = Math.cos(a) * q, y = Math.sin(a) * q; if (Math.hypot(x - R * 0.35, y) < R * 0.38) continue; if (ama.every((m) => Math.hypot(m[0] - x, m[1] - y) > 3)) ama.push([x, y, rnd(0, TAU)]); }
      tg.push(cellOf('mph', p, { r: R, ext: R + 2, tgt: true, a: 0, g: { R, rad: blobR(10, R, 0.12), ama } }));
    }
    for (let i = 0; i < 16; i++) { const c = bf.take(4); for (let j = 0; j < Math.floor(rnd(1, 4)); j++) tg.push({ k: 'ama', x: c.x + rnd(-3, 3), y: c.y + rnd(-3, 3), a: rnd(0, TAU), r: 2.6, ext: 3, tgt: true }); }
    for (let i = 0; i < 24; i++) { const p = bf.take(7); extra.push(cellOf('marrowC', p, { r: 6.5, ext: 8, dk: 'marrow', g: { R: rnd(5, 7.5), nuc: rnd(0.55, 0.8), dark: Math.random() < 0.4 } })); }
    for (let i = 0; i < 18; i++) { const p = bf.take(2); extra.push(cellOf('plt', p, { r: 2.2, ext: 3, dk: 'plt', g: { d: inEll(4, 0.9, 0.9, 0.35, 0.6) } })); }
    return { items: [bf.layer(), ...extra, ...tg], start: tg[0] };
  },
  toxo() {
    const W = 160, bf = bloodField(W, 0.12), tg = [], extra = [];
    for (let i = 0; i < 14; i++) { const R = rnd(9, 12), p = bf.take(R); extra.push(cellOf('mph', p, { r: R, ext: R + 2, dk: 'macro', g: { R, rad: blobR(10, R, 0.14), ama: [] } })); }
    for (let i = 0; i < 26; i++) { const p = bf.take(6); extra.push(cellOf('neut', p, { r: 5.5, ext: 6, dk: 'wbc', g: { lobes: Math.floor(rnd(3, 5)) } })); }
    for (let i = 0; i < 14; i++) { const p = bf.take(5); extra.push(cellOf('lymph', p, { r: 4.5, ext: 5, dk: 'lymph' })); }
    for (let i = 0; i < 5; i++) {
      const R = rnd(10, 13), p = bf.take(R); const n = Math.floor(rnd(8, 16));
      tg.push(cellOf('pcyst', p, { r: R, ext: R + 2, tgt: true, g: { R, rad: blobR(10, R, 0.12), tz: Array.from({ length: n }, (_, j) => { const a = (j / n) * TAU; return [Math.cos(a) * (R * 0.45), Math.sin(a) * (R * 0.45), a + Math.PI / 2]; }) } }));
    }
    for (let i = 0; i < 70; i++) tg.push({ k: 'tz', x: rnd(-W, W), y: rnd(-W, W), a: rnd(0, TAU), r: 4, ext: 5, tgt: true });
    return { items: [bf.layer(), ...extra, ...tg], start: tg.find((x) => x.k === 'tz') };
  },
  balant() {
    const W = 380, occ = [], items = [detritus(W, 500, ['rgba(120,90,40,.32)', 'rgba(90,70,30,.42)', 'rgba(160,130,70,.32)'])];
    const add = (k, n, o) => { for (let i = 0; i < n; i++) items.push(deb(k, W, occ, o)); };
    add('frag', 3); add('plant', 10); add('starch', 14); add('fat', 16); add('bubble', 4); add('muscle', 4); add('vessel', 2);
    const tg = []; for (let i = 0; i < 8; i++) { const p = spot(W * 0.85, 40, occ); const a = rnd(32, 40); tg.push(cellOf('bal', p, { r: a + 4, ext: a + 6, tgt: true, g: { a, b: a * rnd(0.66, 0.76), fv: inEll(8, a * 0.6, a * 0.45, 1.2, 2.4) } })); }
    return { items: [...items, ...tg], start: tg[0], world: 380 };
  },
  trich() {
    const W = 200, occ = [], items = [];
    for (let i = 0; i < 26; i++) items.push(deb('epiU', W, occ, { tint: Math.random() < 0.5 ? 'pink' : 'blue' }));
    for (let i = 0; i < 60; i++) { const p = spot(W, 5, occ, 0); items.push(cellOf('neut', p, { r: 5.5, ext: 6, dk: 'wbc', g: { lobes: Math.floor(rnd(3, 5)) } })); }
    const tg = []; for (let i = 0; i < 18; i++) { const p = spot(W * 0.9, 9, occ, 0); tg.push(cellOf('tri', p, { r: 9, ext: 18, tgt: true, g: { L: rnd(12, 17), fl: Array.from({ length: 4 }, () => rnd(-0.5, 0.5)) } })); }
    return { items: [...items, ...tg], start: tg[0] };
  },
};
function bloodExtras(bf, extra, W) {
  for (let i = 0; i < 3; i++) { const p = bf.take(7); extra.push(cellOf('neut', p, { r: 6, ext: 7, dk: 'wbc', g: { lobes: Math.floor(rnd(3, 5)) } })); }
  for (let i = 0; i < 2; i++) { const p = bf.take(5.5); extra.push(cellOf('lymph', p, { r: 5, ext: 6, dk: 'lymph' })); }
  for (let i = 0; i < 28; i++) extra.push({ k: 'plt', x: rnd(-W, W), y: rnd(-W, W), r: 1.8, ext: 3, dk: 'plt', g: { d: inEll(Math.floor(rnd(1, 4)), 0.9, 0.9, 0.35, 0.6) } });
}
function lugolField(kind, n, R, gen) {
  const W = 220, occ = [], items = [detritus(W, 320, ['rgba(130,90,30,.3)', 'rgba(100,70,20,.4)'], 0.4, 2.6)];
  const add = (k, m, o) => { for (let i = 0; i < m; i++) items.push(deb(k, W, occ, o)); };
  add('plant', 5); add('starch', 12, { lugol: true }); add('fat', 10); add('bubble', 3, { small: true }); add('yeast', 26, { lugol: true });
  const tg = []; for (let i = 0; i < n; i++) { const p = spot(W * 0.85, R + 2, occ); tg.push(cellOf(kind, p, { r: R + 1, ext: R + 3, tgt: true, g: gen() })); }
  return { items: [...items, ...tg], start: tg[0] };
}

/* ---------- рисование фона и простейших ---------- */
const DRAW = {
  layer(ctx, it) {
    const { blobs, cols } = it.g;
    cols.forEach((c, ci) => { ctx.beginPath(); for (const b of blobs) if (b[3] === ci) { ctx.moveTo(b[0] + b[2], b[1]); ctx.ellipse(b[0], b[1], b[2], b[2] * 0.7, b[0] % 3, 0, TAU); } fillS(ctx, c); });
  },
  egg(ctx, it, s) { EGG_DRAW[it.sp](ctx, it, s); },
  frag(ctx, it, s) {
    for (const c of it.g.cells) {
      poly(ctx, c); fillS(ctx, 'rgba(206,200,142,.55)'); strokeS(ctx, '#77703A', lw(s, 1.6, 1));
      const cx = c.reduce((q, p) => q + p[0], 0) / c.length, cy = c.reduce((q, p) => q + p[1], 0) / c.length;
      poly(ctx, c.map(([x, y]) => [cx + (x - cx) * 0.84, cy + (y - cy) * 0.84])); strokeS(ctx, 'rgba(120,114,60,.45)', lw(s, 0.6, 0.6));
    }
  },
  plant(ctx, it, s) { DRAW.frag(ctx, it, s); dots(ctx, it.g.gran, 'rgba(110,120,50,.45)'); },
  vessel(ctx, it, s) {
    const { len, w, pitch } = it.g;
    ctx.beginPath(); ctx.rect(-len / 2, -w / 2, len, w); fillS(ctx, 'rgba(222,216,170,.5)'); strokeS(ctx, '#7D7646', lw(s, 0.9, 1));
    ctx.beginPath(); for (let x = -len / 2; x < len / 2 - pitch; x += pitch) { ctx.moveTo(x, -w / 2); ctx.lineTo(x + pitch * 0.7, w / 2); }
    strokeS(ctx, 'rgba(110,104,60,.75)', lw(s, 0.8, 0.8));
  },
  hair(ctx, it, s) {
    const { len, w, bend } = it.g;
    ctx.beginPath(); ctx.moveTo(-len / 2, -w / 2); ctx.quadraticCurveTo(0, bend - w / 4, len / 2, bend * 0.2); ctx.quadraticCurveTo(0, bend + w / 4, -len / 2, w / 2); ctx.closePath();
    fillS(ctx, 'rgba(232,228,200,.7)'); strokeS(ctx, '#857F58', lw(s, 0.7, 1));
    ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.quadraticCurveTo(0, bend, len * 0.35, bend * 0.4); strokeS(ctx, 'rgba(130,124,90,.6)', lw(s, 0.4, 0.6));
  },
  starch(ctx, it, s) {
    const { rx, ry, lugol } = it.g;
    ell(ctx, 0, 0, rx, ry); fillS(ctx, lugol ? '#2E3470' : 'rgba(250,249,240,.8)'); strokeS(ctx, lugol ? '#151838' : '#8E8A7A', lw(s, 0.5, 0.8));
    ctx.beginPath(); for (const k of [0.72, 0.48, 0.25]) { ctx.moveTo(-rx * 0.3 + rx * k, 0); ctx.ellipse(-rx * 0.3 * (1 - k), 0, rx * k, ry * k, 0, 0, TAU); }
    strokeS(ctx, lugol ? 'rgba(120,130,200,.5)' : 'rgba(140,136,120,.5)', lw(s, 0.3, 0.5));
  },
  fat(ctx, it, s) {
    const r = it.g.r;
    ell(ctx, 0, 0, r, r); fillS(ctx, '#F4E8B2'); strokeS(ctx, '#6E6026', lw(s, Math.max(0.5, r * 0.12), 1));
    ell(ctx, -r * 0.35, -r * 0.35, r * 0.22, r * 0.22); fillS(ctx, 'rgba(255,255,255,.85)');
  },
  bubble(ctx, it, s) {
    const r = it.g.r;
    ell(ctx, 0, 0, r, r); fillS(ctx, '#F7F5EC'); strokeS(ctx, '#2D2820', r * 0.17);
    ell(ctx, 0, 0, r * 0.76, r * 0.76); strokeS(ctx, 'rgba(60,55,45,.3)', lw(s, r * 0.03, 0.8));
    ell(ctx, -r * 0.3, -r * 0.32, r * 0.12, r * 0.09); fillS(ctx, '#fff');
  },
  muscle(ctx, it, s) {
    const { w, h: hh, sl } = it.g;
    poly(ctx, [[-w / 2 + sl, -hh / 2], [w / 2, -hh / 2], [w / 2 - sl, hh / 2], [-w / 2, hh / 2]]); fillS(ctx, '#CF9148'); strokeS(ctx, '#7A4E1C', lw(s, 0.8, 1));
    ctx.beginPath(); for (let x = -w / 2 + 4; x < w / 2 - 3; x += 2.6) { ctx.moveTo(x, -hh / 2 + 1); ctx.lineTo(x, hh / 2 - 1); }
    strokeS(ctx, 'rgba(110,60,20,.4)', lw(s, 0.6, 0.5));
  },
  pollen(ctx, it, s) {
    const r = it.g.r;
    ctx.beginPath(); for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU; ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(Math.cos(a) * (r + 2.2), Math.sin(a) * (r + 2.2)); }
    strokeS(ctx, '#7A6A2A', lw(s, 0.6, 0.8));
    ell(ctx, 0, 0, r, r); fillS(ctx, '#D9C47A'); strokeS(ctx, '#7A6A2A', lw(s, 0.7, 1));
    ell(ctx, 0, 0, r * 0.6, r * 0.6); strokeS(ctx, 'rgba(120,100,40,.5)', lw(s, 0.4, 0.6));
  },
  squame(ctx, it, s) {
    poly(ctx, it.g.pts); fillS(ctx, 'rgba(238,236,226,.55)'); strokeS(ctx, 'rgba(130,128,112,.55)', lw(s, 0.6, 0.8));
    ctx.beginPath(); ctx.moveTo(-18, it.g.fold * 8); ctx.quadraticCurveTo(0, it.g.fold * 14, 16, -it.g.fold * 6); strokeS(ctx, 'rgba(130,128,112,.35)', lw(s, 0.5, 0.6));
  },
  thread(ctx, it, s) {
    const { len, w, c, b1, b2 } = it.g;
    ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.bezierCurveTo(-len / 6, b1, len / 6, b2, len / 2, 0);
    ctx.lineCap = 'round'; strokeS(ctx, c, w); strokeS(ctx, 'rgba(255,255,255,.25)', w * 0.35); ctx.lineCap = 'butt';
  },
  rbcU(ctx, it, s) { ell(ctx, 0, 0, 3.7, 3.7); fillS(ctx, 'rgba(226,190,150,.75)'); strokeS(ctx, '#A47E58', lw(s, 0.35, 0.7)); ell(ctx, 0, 0, 2, 2); strokeS(ctx, 'rgba(160,120,80,.4)', lw(s, 0.25, 0.5)); },
  wbcU(ctx, it, s) { ell(ctx, 0, 0, 6, 6); fillS(ctx, 'rgba(228,226,214,.85)'); strokeS(ctx, '#87846F', lw(s, 0.4, 0.8)); dots(ctx, it.g.gran, 'rgba(110,105,85,.5)'); },
  epiU(ctx, it, s) {
    const tint = it.g.tint === 'pink' ? 'rgba(222,190,214,.6)' : it.g.tint === 'blue' ? 'rgba(186,200,232,.6)' : 'rgba(238,236,228,.7)';
    poly(ctx, it.g.pts); fillS(ctx, tint); strokeS(ctx, it.g.tint ? 'rgba(120,100,140,.6)' : '#9A988A', lw(s, 0.5, 0.8));
    ell(ctx, it.g.nx, it.g.ny, 2.6, 2.2); fillS(ctx, it.g.tint ? '#5E3A7E' : '#A8A48E');
  },
  oxalate(ctx, it, s) {
    const r = it.g.r;
    poly(ctx, [[0, -r], [r, 0], [0, r], [-r, 0]]); fillS(ctx, 'rgba(252,252,250,.7)'); strokeS(ctx, '#5E5E5E', lw(s, 0.5, 0.9));
    ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.4); ctx.lineTo(r * 0.6, r * 0.4); ctx.moveTo(-r * 0.6, r * 0.4); ctx.lineTo(r * 0.6, -r * 0.4); strokeS(ctx, '#6E6E6E', lw(s, 0.35, 0.7));
  },
  yeast(ctx, it, s) {
    const c = it.g.lugol ? '#B98A3C' : 'rgba(226,224,206,.85)';
    for (const y of it.g.cells) { ell(ctx, y[0], y[1], y[2], y[3]); fillS(ctx, c); strokeS(ctx, it.g.lugol ? '#6E4E18' : '#7E7A66', lw(s, 0.3, 0.7)); }
  },
  mucus(ctx, it, s) {
    const { len, w, ph } = it.g;
    ctx.beginPath(); ctx.moveTo(-len / 2, 0);
    for (let i = 1; i <= 20; i++) { const x = -len / 2 + (i / 20) * len; ctx.lineTo(x, Math.sin(i * 0.5 + ph) * w * 0.5); }
    ctx.lineCap = 'round'; strokeS(ctx, 'rgba(255,255,255,.28)', w); strokeS(ctx, 'rgba(150,150,140,.25)', lw(s, 0.6, 0.8)); ctx.lineCap = 'butt';
  },
  // ---- кровь ----
  rbcLayer(ctx, it, s) {
    const C = it.g.cells;
    ctx.beginPath(); for (const c of C) { ctx.moveTo(c[0] + c[2], c[1]); ctx.arc(c[0], c[1], c[2], 0, TAU); }
    fillS(ctx, '#E6AFBB'); strokeS(ctx, 'rgba(176,104,124,.6)', lw(s, 0.18, 0.6));
    ctx.beginPath(); for (const c of C) { ctx.moveTo(c[0] + c[2] * 0.42, c[1]); ctx.arc(c[0], c[1], c[2] * 0.42, 0, TAU); }
    fillS(ctx, 'rgba(246,222,228,.75)');
  },
  plt(ctx, it) { dots(ctx, it.g.d, '#8C5AA6'); },
  neut(ctx, it, s) {
    ell(ctx, 0, 0, 5.5, 5.5); fillS(ctx, '#EADCE8'); strokeS(ctx, '#B79AB4', lw(s, 0.2, 0.6));
    const n = it.g.lobes; ctx.beginPath();
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 1.3 - 0.6, x = Math.cos(a) * 2.4, y = Math.sin(a) * 2.4; ctx.moveTo(x + 1.5, y); ctx.ellipse(x, y, 1.5, 1.15, a, 0, TAU); }
    fillS(ctx, '#6A3C8C');
  },
  lymph(ctx, it, s) { ell(ctx, 0, 0, 4.6, 4.6); fillS(ctx, '#B9C6EC'); ell(ctx, 0.4, 0, 3.8, 3.7); fillS(ctx, '#4D2F7C'); },
  marrowC(ctx, it, s) {
    const { R, nuc, dark } = it.g;
    ell(ctx, 0, 0, R, R * 0.92); fillS(ctx, dark ? '#C0CBEA' : '#E2D6E6'); strokeS(ctx, 'rgba(120,100,150,.5)', lw(s, 0.2, 0.6));
    ell(ctx, R * 0.15, 0, R * nuc, R * nuc * 0.9); fillS(ctx, dark ? '#3E2770' : '#71489A');
  },
  pv(ctx, it, s) {
    const g = it.g, r = g.r;
    ell(ctx, 0, 0, r, r); fillS(ctx, '#F0CDD3'); strokeS(ctx, 'rgba(176,104,124,.6)', lw(s, 0.18, 0.6));
    dots(ctx, g.sd, '#CF4A68');
    ctx.save(); ctx.translate(g.px * (g.stage === 'ring' ? 1 : 0.3), g.py * (g.stage === 'ring' ? 1 : 0.3));
    if (g.stage === 'ring') {
      ell(ctx, 0, 0, 1.75, 1.6); strokeS(ctx, '#3653AE', lw(s, 0.5, 1));
      ell(ctx, 1.4, -0.9, 0.55, 0.5); fillS(ctx, '#A8183F');
    } else if (g.stage === 'amoeb') {
      blob(ctx, g.blob); fillS(ctx, 'rgba(70,98,190,.9)');
      ell(ctx, -0.3, 0.2, 0.9, 0.7); fillS(ctx, '#F0CDD3');
      ell(ctx, 1.4, -0.8, 0.6, 0.55); fillS(ctx, '#A8183F');
      dots(ctx, g.pig, '#5A3A12');
    } else if (g.stage === 'schiz') {
      ctx.beginPath(); for (const m of g.mer) { ctx.moveTo(m[0] + m[2], m[1]); ctx.arc(m[0], m[1], m[2], 0, TAU); } fillS(ctx, 'rgba(90,112,196,.85)');
      dots(ctx, g.mer.map(([x, y]) => [x + 0.15, y - 0.1, 0.3]), '#A8183F');
      ell(ctx, 0, 0, 0.8, 0.7); fillS(ctx, '#4A3010');
    } else {
      ell(ctx, 0, 0, r * 0.8, r * 0.8); fillS(ctx, 'rgba(76,104,192,.92)');
      ell(ctx, r * 0.25, -r * 0.2, 1.1, 0.9); fillS(ctx, '#A8183F');
      dots(ctx, g.pig, '#5A3A12');
    }
    ctx.restore();
  },
  pf(ctx, it, s) {
    ell(ctx, 0, 0, 3.8, 3.8); fillS(ctx, '#E6AFBB'); strokeS(ctx, 'rgba(176,104,124,.6)', lw(s, 0.18, 0.6));
    ell(ctx, 0, 0, 1.6, 1.6); fillS(ctx, 'rgba(246,222,228,.7)');
    for (const rg of it.g.rings) {
      if (rg.app) {
        ctx.beginPath(); ctx.arc(0, 0, 3.15, rg.a - 0.45, rg.a + 0.45); strokeS(ctx, '#3653AE', lw(s, 0.35, 0.9));
        ell(ctx, Math.cos(rg.a) * 3.15, Math.sin(rg.a) * 3.15, 0.38, 0.36); fillS(ctx, '#A8183F');
        continue;
      }
      ell(ctx, rg.x, rg.y, rg.r, rg.r * 0.92); strokeS(ctx, '#3653AE', lw(s, 0.3, 0.9));
      ell(ctx, rg.x + rg.r * 0.8, rg.y - rg.r * 0.6, 0.36, 0.34); fillS(ctx, '#A8183F');
      if (rg.dbl) { ell(ctx, rg.x - rg.r * 0.8, rg.y - rg.r * 0.6, 0.34, 0.32); fillS(ctx, '#A8183F'); }
    }
  },
  pfg(ctx, it, s) {
    ctx.beginPath(); ctx.moveTo(-4.6, 1.6); ctx.quadraticCurveTo(0, 0.6, 4.6, 1.6); strokeS(ctx, 'rgba(232,180,192,.9)', 1.1);
    ctx.beginPath(); ctx.moveTo(-4.7, 0.9); ctx.quadraticCurveTo(0, -3.4, 4.7, 0.9);
    ctx.lineCap = 'round'; strokeS(ctx, '#3E5AB0', 2.6); strokeS(ctx, '#6C86CE', 1.7); ctx.lineCap = 'butt';
    ctx.save(); ctx.translate(0, -0.9);
    ell(ctx, 0, 0, 1.1, 0.7); fillS(ctx, '#B02A55');
    dots(ctx, it.g.pig, '#4A2C0C');
    ctx.restore();
  },
  tryp(ctx, it, s) {
    const { amp, ph, L } = it.g, N = 26;
    const C = (t2) => [t2 * L / 2, Math.sin(t2 * 2.4 + ph) * amp];
    const W = (t2) => 1.35 * Math.pow(Math.max(0, 1 - t2 * t2), 0.55) + 0.15;
    const nrm = (t2) => { const a = C(t2 - 0.01), b = C(t2 + 0.01), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
    const up = [], dn = [];
    for (let i = 0; i <= N; i++) { const t2 = -1 + (2 * i) / N, c = C(t2), n = nrm(t2), w = W(t2); up.push([c[0] + n[0] * w, c[1] + n[1] * w]); dn.push([c[0] - n[0] * w, c[1] - n[1] * w]); }
    poly(ctx, [...up, ...dn.reverse()]); fillS(ctx, 'rgba(126,144,214,.92)'); strokeS(ctx, '#4E5EA8', lw(s, 0.18, 0.6));
    // ундулирующая мембрана и свободный жгутик
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t2 = -0.7 + (1.7 * i) / 40, c = C(t2), n = nrm(t2), w = t2 <= 1 ? W(Math.min(t2, 1)) + 0.5 + 0.55 * Math.abs(Math.sin(i * 0.9)) : 0;
      const p = t2 <= 1 ? [c[0] + n[0] * w, c[1] + n[1] * w] : [c[0], c[1]];
      i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
    }
    const tip = C(1); ctx.quadraticCurveTo(tip[0] + 3, tip[1] - 1.5, tip[0] + 6.5, tip[1] + 0.5);
    strokeS(ctx, '#33408A', lw(s, 0.22, 0.7));
    const nc = C(0.05); ell(ctx, nc[0], nc[1], 1.25, 0.8, 0); fillS(ctx, '#8A2A6E');
    const kp = C(-0.82); ell(ctx, kp[0], kp[1], 0.38, 0.38); fillS(ctx, '#55103E');
  },
  mph(ctx, it, s) {
    const { R, rad, ama } = it.g;
    blob(ctx, rad); fillS(ctx, 'rgba(198,204,234,.92)'); strokeS(ctx, 'rgba(130,136,190,.7)', lw(s, 0.2, 0.6));
    ell(ctx, R * 0.35, 0, R * 0.36, R * 0.42); fillS(ctx, '#6E4496');
    for (const m of ama) ama1(ctx, s, m[0], m[1], m[2]);
  },
  ama(ctx, it, s) { ama1(ctx, s, 0, 0, 0); },
  tz(ctx, it, s) { tz1(ctx, s); },
  pcyst(ctx, it, s) {
    const { R, rad, tz } = it.g;
    blob(ctx, rad); fillS(ctx, 'rgba(204,208,234,.92)'); strokeS(ctx, 'rgba(130,136,190,.7)', lw(s, 0.2, 0.6));
    ell(ctx, R * 0.6, R * 0.25, R * 0.25, R * 0.32); fillS(ctx, '#6E4496');
    for (const z of tz) { ctx.save(); ctx.translate(z[0] * 0.9, z[1] * 0.9); ctx.rotate(z[2]); ctx.scale(0.8, 0.8); tz1(ctx, s); ctx.restore(); }
  },
  bal(ctx, it, s) {
    const { a, b, fv } = it.g;
    ctx.beginPath();
    const n = Math.round((Math.PI * (a + b)) / 1.5);
    for (let i = 0; i < n; i++) { const t2 = (i / n) * TAU, x = Math.cos(t2) * a, y = Math.sin(t2) * b, l = Math.hypot(x / a ** 2, y / b ** 2); ctx.moveTo(x, y); ctx.lineTo(x + (x / a ** 2 / l) * 2.4, y + (y / b ** 2 / l) * 2.4); }
    strokeS(ctx, 'rgba(120,114,80,.75)', lw(s, 0.3, 0.5));
    ell(ctx, 0, 0, a, b); fillS(ctx, 'rgba(208,204,166,.92)'); strokeS(ctx, '#6E6844', lw(s, 0.7, 1));
    ctx.beginPath(); for (const k of [0.35, 0.65, 0.88]) { ctx.moveTo(a, 0); ctx.ellipse(0, 0, a, b * k, 0, 0, TAU); }
    strokeS(ctx, 'rgba(130,124,88,.28)', lw(s, 0.4, 0.5));
    // цитостом
    ctx.beginPath(); ctx.moveTo(-a + 0.5, -5); ctx.quadraticCurveTo(-a + 8, -2, -a + 14, -0.6); ctx.lineTo(-a + 14, 0.6); ctx.quadraticCurveTo(-a + 8, 2, -a + 0.5, 5); ctx.closePath();
    fillS(ctx, '#9C966C'); strokeS(ctx, '#5E5836', lw(s, 0.4, 0.7));
    for (const d of fv) { ell(ctx, d[0], d[1], d[2], d[2]); fillS(ctx, 'rgba(240,236,214,.85)'); ell(ctx, d[0], d[1], d[2] * 0.45, d[2] * 0.45); fillS(ctx, '#7E6A3A'); }
    for (const sy of [-1, 1]) { ell(ctx, a * 0.55, sy * b * 0.42, 3.4, 3.4); fillS(ctx, 'rgba(250,249,240,.95)'); strokeS(ctx, 'rgba(120,114,80,.6)', lw(s, 0.3, 0.6)); }
    // бобовидный макронуклеус и микронуклеус
    ctx.save(); ctx.translate(a * 0.05, b * 0.02); ctx.rotate(0.25);
    ctx.beginPath(); ctx.moveTo(-11, 0); ctx.bezierCurveTo(-11, -8.5, 11, -8.5, 11, 0); ctx.bezierCurveTo(11, 5.5, 4, 5.5, 0, 2.8); ctx.bezierCurveTo(-4, 5.5, -11, 5.5, -11, 0); ctx.closePath();
    fillS(ctx, '#8E875E'); strokeS(ctx, '#544E2E', lw(s, 0.5, 0.8));
    ell(ctx, 0, 5.6, 1.4, 1.3); fillS(ctx, '#4A4426');
    ctx.restore();
  },
  tri(ctx, it, s) {
    const L = it.g.L, k = L / 14;
    ctx.save(); ctx.scale(k, k);
    ctx.beginPath(); for (let i = 0; i < 4; i++) wavy(ctx, -6, -0.8 + i * 0.5, Math.PI + it.g.fl[i] + (i - 1.5) * 0.25, 11, 0.6, 1.6);
    strokeS(ctx, '#3E4690', lw(s / k, 0.22, 0.7));
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.bezierCurveTo(-6, -5.2, 2, -4.6, 6, -0.6); ctx.lineTo(6, 0.6); ctx.bezierCurveTo(2, 4.6, -6, 5.2, -6, 0); ctx.closePath();
    fillS(ctx, 'rgba(168,178,222,.95)'); strokeS(ctx, '#5864A6', lw(s / k, 0.2, 0.6));
    // ундулирующая мембрана
    ctx.beginPath(); for (let i = 0; i <= 24; i++) { const x = -5.4 + (i / 24) * 6.6, base = -3.9 + Math.pow((x + 5.4) / 6.6, 2) * 0.6; const y = base - 0.6 - 0.7 * Math.abs(Math.sin(i * 0.75)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    strokeS(ctx, '#3E4690', lw(s / k, 0.25, 0.7));
    ctx.beginPath(); ctx.moveTo(-5, 0.2); ctx.lineTo(9.6, 0.2); strokeS(ctx, '#4B3F7C', lw(s / k, 0.32, 0.8));
    ell(ctx, -3.3, -0.2, 1.7, 1.05); fillS(ctx, '#7A2E6C');
    ctx.restore();
  },
  gT(ctx, it, s) {
    // трофозоит лямблии (гематоксилин): передний конец — сверху (−y)
    const f = it.g.fl;
    ctx.beginPath();
    const fl = [[-3.6, -4.2, -2.4], [3.6, -4.2, -0.75], [-3.4, 1.8, 2.3], [3.4, 1.8, 0.85], [-1.1, 4, 2], [1.1, 4, 1.15], [-0.4, 7.4, 1.7], [0.4, 7.4, 1.45]];
    fl.forEach(([x, y, a], i) => wavy(ctx, x, y, a + f[i], 9, 0.45, 1.3));
    strokeS(ctx, '#2C3250', lw(s, 0.2, 0.6));
    ctx.beginPath(); ctx.moveTo(0, -7.2); ctx.bezierCurveTo(6.2, -7.2, 5.8, 0, 0.9, 7.4); ctx.lineTo(-0.9, 7.4); ctx.bezierCurveTo(-5.8, 0, -6.2, -7.2, 0, -7.2); ctx.closePath();
    fillS(ctx, 'rgba(150,158,192,.85)'); strokeS(ctx, '#2E3452', lw(s, 0.3, 0.8));
    ell(ctx, 0, -3.4, 3.9, 3.1); fillS(ctx, 'rgba(196,200,222,.6)'); strokeS(ctx, '#3A4062', lw(s, 0.3, 0.7));
    for (const sx of [-1, 1]) { ell(ctx, sx * 1.75, -3.6, 1.15, 1.5); fillS(ctx, 'rgba(230,232,240,.85)'); strokeS(ctx, '#1E2238', lw(s, 0.3, 0.7)); ell(ctx, sx * 1.75, -3.6, 0.45, 0.45); fillS(ctx, '#1E2238'); }
    ctx.beginPath(); for (const sx of [-1, 1]) { ctx.moveTo(sx * 0.35, -1.8); ctx.lineTo(sx * 0.35, 7); } strokeS(ctx, '#232842', lw(s, 0.22, 0.6));
    ctx.beginPath(); ctx.moveTo(-1.6, 1.6); ctx.quadraticCurveTo(-0.6, 2.4, 0, 1.9); ctx.moveTo(1.6, 1.6); ctx.quadraticCurveTo(0.6, 2.4, 0, 1.9); strokeS(ctx, '#1E2238', lw(s, 0.55, 0.9));
  },
  gC(ctx, it, s) {
    const { ret, off } = it.g;
    ell(ctx, 0, 0, 6, 4.3); fillS(ctx, 'rgba(240,226,180,.9)'); strokeS(ctx, '#6E5218', lw(s, 0.45, 1));
    ell(ctx, off * 0.4, 0, 6 * ret, 4.3 * ret); fillS(ctx, '#C89A46'); strokeS(ctx, '#7A5A1E', lw(s, 0.2, 0.6));
    ctx.beginPath(); ctx.moveTo(-3.6, -1.6); ctx.bezierCurveTo(-1, -0.4, 1.5, 1.2, 4, 0.4); ctx.moveTo(-3.6, 1.3); ctx.bezierCurveTo(-1, 0.8, 1.5, -0.8, 4, -0.6);
    strokeS(ctx, '#5A3E12', lw(s, 0.2, 0.6));
    for (const [x, y] of [[-3, -1.6], [-3, 1.4], [-1.4, -2.1], [-1.4, 2]]) { ell(ctx, x, y, 0.75, 0.75); fillS(ctx, 'rgba(240,220,170,.9)'); strokeS(ctx, '#4A320C', lw(s, 0.2, 0.6)); ell(ctx, x, y, 0.22, 0.22); fillS(ctx, '#4A320C'); }
  },
  ehC(ctx, it, s) {
    const r = it.g.rx;
    ell(ctx, 0, 0, r, r * 0.97); fillS(ctx, '#CFA04A'); strokeS(ctx, '#6E4E14', lw(s, 0.45, 1));
    ell(ctx, 0, 0, r - 0.6, r * 0.97 - 0.6); strokeS(ctx, 'rgba(250,236,190,.7)', lw(s, 0.25, 0.6));
    for (const [x, y] of [[-2.2, -2], [2.2, -1.8], [-1.8, 2.2], [2.4, 2]]) { ell(ctx, x * r / 6, y * r / 6, 1.05, 1.05); fillS(ctx, 'rgba(246,230,186,.95)'); strokeS(ctx, '#4A320C', lw(s, 0.22, 0.6)); ell(ctx, x * r / 6, y * r / 6, 0.25, 0.25); fillS(ctx, '#4A320C'); }
    if (it.g.chrom) { ctx.beginPath(); ctx.moveTo(-2.2, 0.2); ctx.lineTo(2, 0.4); ctx.lineCap = 'round'; strokeS(ctx, '#5A3A0E', 0.9); ctx.lineCap = 'butt'; }
  },
  ecC(ctx, it, s) {
    const r = it.g.rx;
    ell(ctx, 0, 0, r, r * 0.95); fillS(ctx, '#CFA04A'); strokeS(ctx, '#6E4E14', lw(s, 0.5, 1));
    ell(ctx, 0, 0, r - 0.7, r * 0.95 - 0.7); strokeS(ctx, 'rgba(250,236,190,.7)', lw(s, 0.25, 0.6));
    for (const [x, y] of it.g.nuc) { const X = x * r / 8, Y = y * r / 8; ell(ctx, X, Y, 1.05, 1.05); fillS(ctx, 'rgba(246,230,186,.95)'); strokeS(ctx, '#4A320C', lw(s, 0.22, 0.6)); ell(ctx, X + 0.45, Y - 0.3, 0.25, 0.25); fillS(ctx, '#4A320C'); }
    if (it.g.chrom) { ctx.beginPath(); ctx.moveTo(-3.5, 2.6); ctx.lineTo(-0.5, 3.4); ctx.lineTo(2.6, 3); ctx.lineTo(-0.5, 3.0); ctx.closePath(); fillS(ctx, '#5A3A0E'); }
  },
  ehT(ctx, it, s) {
    const g = it.g;
    // псевдоподия из прозрачной эктоплазмы
    ctx.save(); ctx.rotate(g.pod);
    ell(ctx, 10.5, 0, 6.5, 5); fillS(ctx, 'rgba(250,250,244,.85)'); strokeS(ctx, '#8E8C7C', lw(s, 0.3, 0.7));
    ctx.restore();
    blob(ctx, g.rad); fillS(ctx, 'rgba(246,246,238,.9)'); strokeS(ctx, '#8E8C7C', lw(s, 0.3, 0.7));
    blob(ctx, g.rad, 0.78, 0.78); fillS(ctx, 'rgba(206,202,182,.9)');
    dots(ctx, g.gran, 'rgba(120,116,96,.5)');
    for (const r of g.rbc) { ell(ctx, r[0], r[1], r[2], r[2]); fillS(ctx, '#D99B6E'); strokeS(ctx, '#8E5A32', lw(s, 0.25, 0.6)); }
    ell(ctx, g.nx, g.ny, 2.4, 2.4); fillS(ctx, 'rgba(236,234,222,.95)'); strokeS(ctx, '#5E5C4C', lw(s, 0.3, 0.7));
    ell(ctx, g.nx, g.ny, 0.45, 0.45); fillS(ctx, '#4A4838');
  },
};
function ama1(ctx, s, x, y, a) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  ell(ctx, 0, 0, 1.7, 1.15); fillS(ctx, '#B3BEEA'); strokeS(ctx, '#5866B0', lw(s, 0.15, 0.5));
  ell(ctx, -0.5, 0, 0.58, 0.55); fillS(ctx, '#8A2A6E');
  ctx.beginPath(); ctx.moveTo(0.55, -0.45); ctx.lineTo(0.75, 0.45); strokeS(ctx, '#3E0E34', lw(s, 0.28, 0.6));
  ctx.restore();
}
function tz1(ctx, s) {
  ctx.beginPath(); ctx.moveTo(-3.3, 0.9); ctx.quadraticCurveTo(-0.2, -2.6, 3, 0.2); ctx.quadraticCurveTo(3.6, 1.2, 2.5, 1.4); ctx.quadraticCurveTo(0, -0.2, -3.3, 0.9); ctx.closePath();
  fillS(ctx, '#8C9DD8'); strokeS(ctx, '#4C5CA4', lw(s, 0.15, 0.5));
  ell(ctx, 0.5, -0.2, 0.85, 0.6, -0.2); fillS(ctx, '#8A2A6E');
}
/**
 * Все объекты рисуются в один буфер без фильтра, а затем переносятся на поле зрения одной операцией:
 * размытие (расфокусировка микроскопа) применяется один раз за кадр, а не к каждому из тысяч объектов.
 * Остальные элементы items нужны только для щелчка (pick) и сами ничего не рисуют.
 */
let buf = null;
function drawItem(ctx, it, s) {
  if (it.k !== 'comp') return;
  const cv = ctx.canvas, M = ctx.getTransform();
  if (!buf) buf = document.createElement('canvas');
  if (buf.width !== cv.width || buf.height !== cv.height) { buf.width = cv.width; buf.height = cv.height; }
  const b = buf.getContext('2d');
  b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, buf.width, buf.height);
  const k = M.a, cx = (cv.width / 2 - M.e) / k, cy = (cv.height / 2 - M.f) / M.d, half = Math.max(cv.width, cv.height) / 2 / k;
  for (const o of it.list) {
    const ext = o.ext ?? o.r ?? 40;
    if (Math.abs(o.x - cx) > half + ext || Math.abs(o.y - cy) > half + ext) continue;
    b.setTransform(M); b.translate(o.x, o.y); if (o.a) b.rotate(o.a);
    try { (DRAW[o.k] ?? (() => {}))(b, o, s); } catch (err) { console.error(err); }
  }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(buf, 0, 0); ctx.restore();
}
/** Препарат для микроскопа: первый элемент рисует всё, остальные — только для щелчка. */
const withComp = (items) => [{ k: 'comp', x: 0, y: 0, ext: 1e7, list: items }, ...items];

/* ---------- сборка препарата яиц ---------- */
function eggSample(e) {
  const W = 1000, occ = [], items = [], eggs = [];
  const mat = e.material;
  for (let i = 0; i < e.count; i++) {
    const p = i === 0 ? { x: rnd(-80, 80), y: rnd(-80, 80) } : spot(W * 0.85, e.L / 2 + 30, occ);
    if (i === 0) occ.push({ x: p.x, y: p.y, r: e.L / 2 + 30 });
    eggs.push({ k: 'egg', sp: e.id, x: p.x, y: p.y, a: rnd(0, TAU), L: e.L * rnd(0.93, 1.06), W: e.W * rnd(0.94, 1.06), g: EGG_GEN[e.id](), tgt: true, r: e.L / 2 + 6, ext: e.L });
  }
  const add = (k, n, o) => { for (let i = 0; i < n; i++) items.push(deb(k, W, occ, o)); };
  if (mat === 'feces') {
    items.push(detritus(W, 900, ['rgba(120,90,40,.32)', 'rgba(90,70,30,.42)', 'rgba(160,130,70,.3)'], 1, 5));
    add('frag', 8); add('plant', 22); add('vessel', 7); add('hair', 5); add('muscle', 9); add('starch', 34); add('fat', 36); add('pollen', 5); add('bubble', 10);
  } else if (mat === 'perianal') {
    items.push(detritus(W, 350, ['rgba(110,105,90,.25)', 'rgba(80,76,66,.3)'], 0.8, 4));
    add('squame', 46); add('thread', 8); add('bubble', 12); add('starch', 3); add('pollen', 2);
  } else {
    items.push(detritus(W, 220, ['rgba(150,140,110,.22)'], 0.6, 2.5));
    add('epiU', 22); add('rbcU', 160); add('wbcU', 40); add('oxalate', 16); add('bubble', 6, { small: true });
  }
  const bg = { feces: '#D7C597', perianal: '#E8E6DC', urine: '#EDE9D8' }[mat];
  return { items: withComp([...items, ...eggs]), draw: drawItem, bg, world: W, field: { 10: 700, 40: 130 }, defaultObj: 10, start: eggs[0] };
}
function protoSample(p) {
  const r = PROTO_BUILD[p.id]();
  return { items: withComp(r.items), draw: drawItem, bg: PREPS[p.prep].bg, world: r.world ?? 200, field: { 10: 320, 40: 120, 100: 40 }, defaultObj: 40, start: r.start };
}

/* =====================================================================================
   Викторина «под микроскопом» (общая для яиц и простейших)
===================================================================================== */
const okVal = (want, key) => (Array.isArray(want) ? want.includes(key) : want === key);
const firstVal = (want) => (Array.isArray(want) ? want[0] : want);
const laHtml = (o) => `<i>${esc(o.la)}</i>${o.laAlt ? ` <span class="par-alt">(<i>${esc(o.laAlt)}</i>)</span>` : ''}`;

function scopeQuiz(view, cfg) {
  const lay = h(`<div class="layout-3 par-quiz">
    <section class="panel par-left">
      <div class="q-score" data-score></div>
      <h3 class="h" data-k="par_prep"></h3>
      <p class="card par-prep" data-prep></p>
      <p class="par-task muted" data-task></p>
      <div class="par-pick" data-pick aria-live="polite"></div>
      <p class="muted par-schem" data-k="schematic"></p>
    </section>
    <section class="bench" data-bench></section>
    <section class="panel par-right">
      <form class="par-form" data-form></form>
      <button class="primary wide" type="button" data-checkf></button>
      <div class="par-species" data-species hidden><h3 class="h" data-k="par_species"></h3><div class="opts" data-opts></div></div>
      <div class="result" data-result hidden></div>
      <button class="primary wide par-next" type="button" data-next hidden></button>
    </section></div>`);
  view.append(lay);
  const $ = (sel) => lay.querySelector(sel);
  const st = { queue: [], cur: null, featOk: 0, spOk: 0, done: 0, feats: null, phase: 'feat', pick: null, answer: null, opts: [] };
  const { scope } = createScope($('[data-bench]'), {
    objectives: cfg.objectives, oil: false,
    onPick: (it, p) => {
      if (!it) st.pick = { key: 'none' };
      else if (it.tgt) st.pick = { key: 'tgt' };
      else st.pick = { key: 'deb', dk: it.dk };
      if (it) {
        scope.marks.push({ x: it.x, y: it.y, r: (it.r ?? 10) + 2, color: it.tgt ? '#2E9D5B' : '#E0662B' });
        if (scope.marks.length > 4) scope.marks.shift();
        scope.invalidate();
      }
      renderPick();
    },
  });
  const questions = cfg.questions;

  function renderPick() {
    const el = $('[data-pick]'), p = st.pick;
    if (!p) { el.innerHTML = `<span class="muted">${t('par_pickHint')}</span>`; el.className = 'par-pick'; return; }
    el.className = `par-pick ${p.key === 'tgt' ? 'is-tgt' : p.key === 'deb' ? 'is-deb' : ''}`;
    el.innerHTML = p.key === 'tgt' ? t('par_pickTarget') : p.key === 'deb' ? t('par_pickDebris', { x: esc(tr(DEBRIS[p.dk] ?? { ru: '?', en: '?' })) }) : t('par_pickNone');
  }
  function renderForm() {
    const form = $('[data-form]'), o = st.cur;
    const checked = {}; form.querySelectorAll('input:checked').forEach((i) => { checked[i.name] = i.value; });
    form.innerHTML = '';
    for (const q of questions) {
      if (o.f[q.id] == null) continue;
      const fs = document.createElement('fieldset');
      fs.className = 'chips par-chips'; fs.dataset.q = q.id;
      fs.innerHTML = `<legend>${esc(tr(q))}</legend>` + q.opts.map((op) => `<label><input type="radio" name="${cfg.id}-${q.id}" value="${op.key}"><span>${esc(tr(op))}</span></label>`).join('');
      form.append(fs);
    }
    form.querySelectorAll('input').forEach((i) => { if (checked[i.name] === i.value) i.checked = true; });
    if (st.feats) markFeats();
    updateCheck();
  }
  function updateCheck() {
    const btn = $('[data-checkf]');
    btn.textContent = t('par_checkFeat');
    btn.disabled = ![...$('[data-form]').querySelectorAll('fieldset')].every((fs) => fs.querySelector('input:checked'));
    btn.hidden = st.phase !== 'feat';
  }
  function markFeats() {
    const o = st.cur;
    $('[data-form]').querySelectorAll('fieldset').forEach((fs) => {
      const want = o.f[fs.dataset.q];
      fs.querySelectorAll('label').forEach((l) => {
        const inp = l.querySelector('input'); inp.disabled = true;
        l.classList.toggle('right', okVal(want, inp.value));
        l.classList.toggle('wrong', inp.checked && !okVal(want, inp.value));
      });
    });
  }
  function score() {
    $('[data-score]').innerHTML = st.done
      ? t('par_score', { m: st.featOk, s: st.spOk, d: st.done, left: st.queue.length })
      : t('par_scoreStart', { n: cfg.samples.length });
  }
  function relabel() {
    lay.querySelectorAll('[data-k]').forEach((x) => { x.textContent = t(x.dataset.k); });
    $('[data-task]').innerHTML = t(cfg.taskKey);
    $('[data-next]').textContent = t('par_nextSample');
    if (st.cur) { $('[data-prep]').textContent = cfg.prepText(st.cur); renderForm(); }
    renderPick(); score();
    if (st.answer) showResult();
  }
  function next() {
    if (!st.queue.length) st.queue = shuffle([...cfg.samples]);
    st.cur = st.queue.shift();
    st.feats = null; st.answer = null; st.phase = 'feat'; st.pick = null;
    scope.setSample(cfg.build(st.cur));
    $('[data-form]').innerHTML = '';
    renderForm();
    $('[data-prep]').textContent = cfg.prepText(st.cur);
    $('[data-species]').hidden = true; $('[data-result]').hidden = true; $('[data-next]').hidden = true;
    renderPick(); score();
  }
  $('[data-form]').addEventListener('change', updateCheck);
  $('[data-checkf]').addEventListener('click', () => {
    const o = st.cur, res = {};
    $('[data-form]').querySelectorAll('fieldset').forEach((fs) => { const v = fs.querySelector('input:checked')?.value; res[fs.dataset.q] = okVal(o.f[fs.dataset.q], v); });
    st.feats = res; st.phase = 'species';
    markFeats(); updateCheck();
    showSpecies();
  });
  function showSpecies() {
    const o = st.cur;
    const others = [...new Map(cfg.samples.filter((x) => x.la !== o.la).map((x) => [x.la, x])).values()];
    const sim = (x) => Object.keys(o.f).reduce((q, k) => q + (o.f[k] != null && JSON.stringify(x.f[k]) === JSON.stringify(o.f[k]) ? 1 : 0), 0) + Math.random() * 1.5;
    const ranked = others.map((x) => [sim(x), x]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
    st.opts = shuffle([o, ...ranked.slice(0, 2), ...shuffle(ranked.slice(2)).slice(0, 1)]);
    const box = $('[data-opts]'); box.innerHTML = '';
    for (const x of st.opts) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'la-opt'; b.innerHTML = esc(x.la); b.dataset.la = x.la;
      b.addEventListener('click', () => answer(x, b));
      box.append(b);
    }
    $('[data-species]').hidden = false;
    box.querySelector('button')?.focus({ preventScroll: true });
  }
  function answer(x, btn) {
    const o = st.cur, ok = x.la === o.la;
    $('[data-opts]').querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.dataset.la === o.la) b.classList.add('right'); });
    if (!ok) btn.classList.add('wrong');
    const featAll = Object.values(st.feats).every(Boolean);
    st.done++; if (featAll) st.featOk++; if (ok) st.spOk++;
    st.answer = { ok, featAll }; st.phase = 'done';
    showResult(); score();
    $('[data-next]').hidden = false;
    $('[data-result]').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function showResult() {
    const o = st.cur, { ok, featAll } = st.answer, r = $('[data-result]');
    const wrongQs = questions.filter((q) => st.feats[q.id] === false);
    const featHtml = wrongQs.length
      ? `<ul>${wrongQs.map((q) => `<li>${esc(tr(q))}: <b>${esc(tr(q.opts.find((op) => op.key === firstVal(o.f[q.id]))))}</b></li>`).join('')}</ul>`
      : `<p class="muted">${t('par_featsAllOk')}</p>`;
    r.className = `result ${ok && featAll ? 'ok' : 'bad'}`;
    r.innerHTML = `<h3>${ok ? t('right') : t('wrong')}: ${laHtml(o)}</h3>
      <p class="par-name">${esc(cap(tr(o)))}</p>
      <dl class="par-dl">
        <dt>${t('par_size')}</dt><dd>${sizeHtml(tr(o, 'sizeText'))}</dd>
        <dt>${t('par_material')}</dt><dd>${esc(cfg.prepText(o))}</dd>
        <dt>${t('par_disease')}</dt><dd>${esc(tr(o.disease))}</dd>
      </dl>
      <p>${esc(tr(o, 'note'))}</p>
      <h4 class="par-h4">${t('par_features')}</h4>${featHtml}`;
    r.hidden = false;
  }
  $('[data-next]').addEventListener('click', next);
  onLang(relabel);
  relabel();
  const fit = fitHeight(lay);
  return { start() { fit(); if (!st.cur) next(); }, get state() { return st; }, scope };
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** Размер: чистые числа — моноширинным шрифтом с «мкм»; текст с единицами — как есть. */
const sizeHtml = (z) => (/[a-zа-яё]/i.test(z) ? esc(z) : `<span class="num">${esc(z)}</span> ${t('par_um')}`);
/** На широком экране раскладка занимает ровно окно (панели прокручиваются сами), микроскоп не уезжает вверх. */
function fitHeight(el) {
  const f = () => {
    if (innerWidth <= 1100 || !el.offsetParent) { el.style.height = ''; el.style.flex = ''; return; }
    const top = el.getBoundingClientRect().top + scrollY;
    const foot = document.querySelector('.foot')?.offsetHeight ?? 0;
    el.style.flex = 'none';
    el.style.height = `${Math.max(560, innerHeight - top - foot)}px`;
  };
  addEventListener('resize', f);
  return f;
}

/* =====================================================================================
   Жизненные циклы
===================================================================================== */
function cyclesView(view) {
  const lay = h(`<div class="layout-2 par-cyc">
    <section class="bench light par-cyc-bench">
      <div class="par-cyc-list" data-list role="tablist"></div>
      <div class="par-cyc-title" data-title></div>
      <div class="cyc" data-cyc><svg class="cyc-svg" data-svg aria-hidden="true"></svg></div>
      <h3 class="h" data-k="par_cycCards"></h3>
      <div class="cyc-pool" data-pool></div>
    </section>
    <section class="panel">
      <p class="muted" data-k="par_cycTask"></p>
      <fieldset class="chips stack" data-role><legend data-k="par_cycHuman"></legend></fieldset>
      <button class="primary wide" type="button" data-check></button>
      <p class="muted par-cyc-msg" data-msg></p>
      <div class="result" data-result hidden></div>
      <div class="row par-cyc-btns"><button class="ghost-btn" type="button" data-reset></button><button class="primary" type="button" data-nextc></button></div>
      <p class="q-score" data-done></p>
    </section></div>`);
  view.append(lay);
  const $ = (sel) => lay.querySelector(sel);
  const cyc = $('[data-cyc]');
  const st = { cur: null, cards: [], place: {}, sel: null, role: null, checked: false, done: new Set() };
  const order = CYCLE_SLOTS.map((x) => x.id);

  // слоты
  const slotEls = {};
  CYCLE_SLOTS.forEach((sl, i) => {
    const el = h(`<div class="cyc-slot ${i >= 4 ? 'is-human' : ''}" data-slot="${sl.id}" tabindex="0" role="button">
      <div class="cyc-cap"><span class="num">${i + 1}</span> <span data-cap></span></div><div class="cyc-drop" data-drop></div><div class="cyc-fix" data-fix hidden></div></div>`);
    el.addEventListener('click', (e) => { if (e.target.closest('.cyc-card')) return; slotClick(sl.id); });
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); slotClick(sl.id); } });
    cyc.append(el); slotEls[sl.id] = el;
  });
  const backLbl = h('<div class="cyc-back" data-back></div>'); cyc.append(backLbl);

  for (const c of CYCLES) {
    const b = h(`<button type="button" class="par-cyc-btn" data-id="${c.id}"><i>${esc(c.la)}</i></button>`);
    b.addEventListener('click', () => load(c));
    $('[data-list]').append(b);
  }
  // роль человека
  const roleBox = $('[data-role]');
  for (const r of ROLES) {
    const lab = h(`<label><input type="radio" name="par-role" value="${r.key}"><span></span></label>`);
    roleBox.append(lab);
  }
  roleBox.addEventListener('change', () => { st.role = roleBox.querySelector('input:checked')?.value ?? null; });

  function load(c) {
    st.cur = c; st.place = {}; st.sel = null; st.role = null; st.checked = false;
    // карточки: 6 верных + 4 лишних из других паразитов
    const right = order.map((sid) => ({ id: `${c.id}-${sid}`, v: c[sid] }));
    const rightTxt = new Set(right.map((x) => x.v.ru));
    const extra = [];
    for (const sid of shuffle([...order])) {
      if (extra.length >= 4) break;
      const cand = shuffle(CYCLES.filter((x) => x !== c && !rightTxt.has(x[sid].ru) && !extra.some((e) => e.v.ru === x[sid].ru)));
      if (cand[0]) extra.push({ id: `x-${cand[0].id}-${sid}`, v: cand[0][sid] });
    }
    st.cards = shuffle([...right, ...extra]);
    roleBox.querySelectorAll('input').forEach((i) => { i.checked = false; i.disabled = false; i.closest('label').classList.remove('right', 'wrong'); });
    $('[data-result]').hidden = true; $('[data-msg]').textContent = '';
    render();
  }
  function cardEl(cd) {
    const b = h(`<button type="button" class="cyc-card" data-card="${cd.id}"></button>`);
    b.textContent = tr(cd.v);
    if (st.sel === cd.id) b.classList.add('sel');
    b.addEventListener('pointerdown', (e) => dragStart(e, cd, b));
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (st.checked) return;
      if (b.dataset.dragged) { delete b.dataset.dragged; return; }
      const where = Object.keys(st.place).find((k) => st.place[k] === cd.id);
      if (where) { delete st.place[where]; st.sel = null; render(); return; }
      st.sel = st.sel === cd.id ? null : cd.id; render();
    });
    return b;
  }
  function slotClick(sid) {
    if (st.checked) return;
    if (st.sel) { putCard(st.sel, sid); st.sel = null; render(); }
  }
  function putCard(cid, sid) {
    for (const k of Object.keys(st.place)) if (st.place[k] === cid) delete st.place[k];
    st.place[sid] = cid;
  }
  // перетаскивание пальцем / мышью
  let drag = null;
  function dragStart(e, cd, el) {
    if (st.checked || e.button > 0) return;
    drag = { cd, el, x0: e.clientX, y0: e.clientY, ghost: null, id: e.pointerId };
    el.setPointerCapture?.(e.pointerId);
  }
  lay.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
      drag.ghost = drag.el.cloneNode(true); drag.ghost.classList.add('cyc-ghost');
      drag.ghost.style.width = `${drag.el.offsetWidth}px`;
      document.body.append(drag.ghost);
    }
    e.preventDefault();
    drag.ghost.style.left = `${e.clientX - drag.el.offsetWidth / 2}px`; drag.ghost.style.top = `${e.clientY - 18}px`;
    Object.values(slotEls).forEach((s) => s.classList.remove('hover'));
    const under = document.elementFromPoint(e.clientX, e.clientY)?.closest('.cyc-slot');
    under?.classList.add('hover');
  });
  const dragEnd = (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (!d.ghost) return;
    d.ghost.remove(); d.el.dataset.dragged = '1';
    setTimeout(() => { delete d.el.dataset.dragged; }, 50);
    Object.values(slotEls).forEach((s) => s.classList.remove('hover'));
    const under = document.elementFromPoint(e.clientX, e.clientY);
    const slot = under?.closest('.cyc-slot');
    if (slot) putCard(d.cd.id, slot.dataset.slot);
    else if (under?.closest('[data-pool]')) { for (const k of Object.keys(st.place)) if (st.place[k] === d.cd.id) delete st.place[k]; }
    st.sel = null; render();
  };
  lay.addEventListener('pointerup', dragEnd);
  lay.addEventListener('pointercancel', () => { if (drag?.ghost) drag.ghost.remove(); drag = null; });

  function render() {
    const c = st.cur;
    $('[data-list]').querySelectorAll('button').forEach((b) => { b.setAttribute('aria-selected', String(b.dataset.id === c.id)); b.classList.toggle('done', st.done.has(b.dataset.id)); });
    $('[data-title]').innerHTML = `<i class="par-cyc-la">${esc(c.la)}</i>${c.laAlt ? ` <span class="par-alt">(<i>${esc(c.laAlt)}</i>)</span>` : ''} <span class="par-cyc-ru">— ${esc(tr(c))}</span>`;
    CYCLE_SLOTS.forEach((sl) => {
      const el = slotEls[sl.id];
      el.querySelector('[data-cap]').textContent = tr(sl);
      const drop = el.querySelector('[data-drop]'); drop.innerHTML = '';
      const cid = st.place[sl.id];
      if (cid) drop.append(cardEl(st.cards.find((x) => x.id === cid)));
      else drop.innerHTML = `<span class="cyc-ph">${t('par_cycDrop')}</span>`;
      el.classList.toggle('armed', !!st.sel && !st.checked);
      const fix = el.querySelector('[data-fix]');
      if (st.checked) {
        const ok = cid && st.cards.find((x) => x.id === cid).v.ru === c[sl.id].ru;
        el.classList.toggle('right', !!ok); el.classList.toggle('wrong', !ok);
        fix.hidden = !!ok; fix.innerHTML = ok ? '' : `${t('par_cycRight')} <b>${esc(tr(c[sl.id]))}</b>`;
      } else { el.classList.remove('right', 'wrong'); fix.hidden = true; }
    });
    const pool = $('[data-pool]'); pool.innerHTML = '';
    const used = new Set(Object.values(st.place));
    for (const cd of st.cards) if (!used.has(cd.id)) pool.append(cardEl(cd));
    roleBox.querySelectorAll('label').forEach((l, i) => { l.querySelector('span').textContent = tr(ROLES[i]); });
    $('[data-check]').hidden = st.checked;
    backLbl.textContent = c.deadEnd ? t('par_cycDead') : t('par_cycBack');
    backLbl.classList.toggle('dead', !!c.deadEnd);
    if (st.checked) showResult();
    $('[data-done]').textContent = t('par_cycDone', { n: st.done.size, m: CYCLES.length });
    requestAnimationFrame(drawArrows);
  }
  function drawArrows() {
    const svg = $('[data-svg]'), box = cyc.getBoundingClientRect();
    if (box.width < 20) return;
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    const R = (id) => { const r = slotEls[id].getBoundingClientRect(); return { l: r.left - box.left, r: r.right - box.left, t: r.top - box.top, b: r.bottom - box.top, cx: (r.left + r.right) / 2 - box.left, cy: (r.top + r.bottom) / 2 - box.top }; };
    let d = '';
    for (let i = 0; i < order.length - 1; i++) {
      const a = R(order[i]), b = R(order[i + 1]);
      if (Math.abs(a.cy - b.cy) < 10 && b.l > a.r) d += `M${a.r + 3} ${a.cy} L${b.l - 5} ${b.cy} `;
      else if (b.t > a.b - 4 && Math.abs(a.cx - b.cx) < 10) d += `M${a.cx} ${a.b + 3} L${b.cx} ${b.t - 5} `;
      else { const y1 = a.b + 3, y2 = b.t - 5, ym = (y1 + y2) / 2; d += `M${a.cx} ${y1} C${a.cx} ${ym} ${b.cx} ${ym} ${b.cx} ${y2} `; }
    }
    const last = R(order[order.length - 1]), first = R(order[0]);
    const xl = 9, yb = last.b + 12;
    const back = `M${last.cx} ${last.b + 3} L${last.cx} ${yb} L${xl} ${yb} L${xl} ${first.cy} L${first.l - 5} ${first.cy}`;
    const dead = st.cur.deadEnd;
    const mx = Math.max(xl + 30, (last.cx + xl) / 2);
    svg.innerHTML = `<defs><marker id="parArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#55665F"/></marker>
      <marker id="parArrD" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#B5401E"/></marker></defs>
      ${d.split('M').filter(Boolean).map((seg) => `<path d="M${seg}" fill="none" stroke="#55665F" stroke-width="2" marker-end="url(#parArr)"/>`).join('')}
      <path d="${back}" fill="none" stroke="${dead ? '#B5401E' : '#55665F'}" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#${dead ? 'parArrD' : 'parArr'})"/>
      ${dead ? `<g stroke="#B5401E" stroke-width="4" stroke-linecap="round"><path d="M${mx - 9} ${yb - 9} L${mx + 9} ${yb + 9} M${mx + 9} ${yb - 9} L${mx - 9} ${yb + 9}"/></g>` : ''}`;
    backLbl.style.top = `${yb + 4}px`; backLbl.style.left = `${xl + 14}px`;
  }
  new ResizeObserver(() => drawArrows()).observe(cyc);

  $('[data-check]').addEventListener('click', () => {
    if (Object.keys(st.place).length < 6 || !st.role) { $('[data-msg]').textContent = t('par_cycFill'); return; }
    $('[data-msg]').textContent = '';
    st.checked = true; st.done.add(st.cur.id);
    render();
  });
  function showResult() {
    const c = st.cur;
    let n = 0;
    for (const sid of order) { const cid = st.place[sid]; if (cid && st.cards.find((x) => x.id === cid).v.ru === c[sid].ru) n++; }
    const roleOk = st.role === c.role; if (roleOk) n++;
    roleBox.querySelectorAll('label').forEach((l) => {
      const inp = l.querySelector('input'); inp.disabled = true;
      l.classList.toggle('right', inp.value === c.role); l.classList.toggle('wrong', inp.checked && inp.value !== c.role);
    });
    const r = $('[data-result]');
    r.className = `result ${n === 7 ? 'ok' : 'bad'}`;
    r.innerHTML = `<h3>${t('par_cycScore', { n, m: 7 })}</h3>
      <p><b>${t('par_cycRole')}:</b> ${esc(tr(ROLES.find((x) => x.key === c.role)))}${c.deadEnd ? `; ${esc(t('par_cycDead'))}` : ''}.</p>
      <p>${esc(tr(c, 'note'))}</p>`;
    r.hidden = false;
  }
  $('[data-reset]').addEventListener('click', () => load(st.cur));
  $('[data-nextc]').addEventListener('click', () => { const i = CYCLES.indexOf(st.cur); load(CYCLES[(i + 1) % CYCLES.length]); });
  function relabel() {
    lay.querySelectorAll('[data-k]').forEach((x) => { x.textContent = t(x.dataset.k); });
    $('[data-check]').textContent = t('par_cycCheck'); $('[data-reset]').textContent = t('par_cycReset'); $('[data-nextc]').textContent = t('par_cycNext');
    if ($('[data-msg]').textContent) $('[data-msg]').textContent = t('par_cycFill');
    if (st.cur) render();
  }
  onLang(relabel);
  load(CYCLES[0]);
  relabel();
  const fit = fitHeight(lay);
  return { start() { fit(); drawArrows(); }, get state() { return st; }, load, putCard, render };
}

/* =====================================================================================
   Членистоногие: схематичные SVG-рисунки (единый стиль)
===================================================================================== */
const VB = 240;
const mir = (pts) => pts.map(([x, y]) => [VB - x, y]);
const pl = (pts) => 'M' + pts.map((p) => p.map((v) => +v.toFixed(1)).join(' ')).join(' L');
const ink = '#2B1E12';
function legs(list, w, col = '#3B2416', inner = null) {
  let s = '';
  for (const [pts, ww = w] of list) for (const p of [pts, mir(pts)]) {
    s += `<path d="${pl(p)}" fill="none" stroke="${col}" stroke-width="${ww}" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (inner) s += `<path d="${pl(p)}" fill="none" stroke="${inner}" stroke-width="${ww * 0.42}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${inner === '#E2D8C2' ? '3 7' : 'none'}"/>`;
  }
  return s;
}
const both = (f) => f(false) + f(true);
const mx = (x, m) => (m ? VB - x : x);

const ART = {
  ixodes: () => `
    ${legs([[[128, 94], [150, 82], [165, 64], [172, 46], [174, 36]], [[134, 104], [164, 99], [190, 88], [206, 80]], [[136, 116], [168, 122], [194, 134], [208, 148]], [[133, 128], [158, 148], [176, 172], [184, 196]]].map((p) => [p]), 5)}
    <ellipse cx="120" cy="146" rx="44" ry="58" fill="#B0522C" stroke="${ink}" stroke-width="2"/>
    <ellipse cx="120" cy="150" rx="36" ry="48" fill="none" stroke="#8A3E20" stroke-width="1.5"/>
    <path d="M100 178 Q120 192 140 178" fill="none" stroke="#8A3E20" stroke-width="1.5"/>
    <path d="M120 84 C146 84 152 104 146 120 C140 134 128 140 120 140 C112 140 100 134 94 120 C88 104 94 84 120 84Z" fill="#2E1E15"/>
    <path d="M106 96 Q120 92 134 96" fill="none" stroke="#4A3428" stroke-width="1.2"/>
    <path d="M107 88 L110 75 L130 75 L133 88 Z" fill="#2E1E15"/>
    ${both((m) => `<path d="M${mx(111, m)} 76 C${mx(106, m)} 64 ${mx(106, m)} 52 ${mx(112, m)} 45 C${mx(116, m)} 50 ${mx(117, m)} 62 ${mx(116.5, m)} 76Z" fill="#3B2416"/>`)}
    <path d="M117.5 76 L118 52 L120 47 L122 52 L122.5 76Z" fill="#6A4A34"/>`,
  dermacentor: () => `
    ${legs([[[128, 94], [150, 82], [165, 64], [172, 46], [174, 36]], [[134, 104], [164, 99], [190, 88], [206, 80]], [[136, 116], [168, 122], [194, 134], [208, 148]], [[133, 128], [158, 148], [176, 172], [184, 196]]].map((p) => [p]), 5.5, '#4A3222', '#E2D8C2')}
    <ellipse cx="120" cy="146" rx="43" ry="57" fill="#6E4B32" stroke="${ink}" stroke-width="2"/>
    ${Array.from({ length: 10 }, (_, i) => { const th = 0.2 * Math.PI + (i + 1) * (0.6 * Math.PI / 11), x1 = 120 + Math.cos(th) * 43, y1 = 146 + Math.sin(th) * 57, x2 = 120 + Math.cos(th) * 36, y2 = 146 + Math.sin(th) * 49; return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${ink}" stroke-width="1.6"/>`; }).join('')}
    <path d="M86 186 Q120 200 154 186" fill="none" stroke="#4E321F" stroke-width="1.2"/>
    <path d="M120 84 C148 84 156 104 150 122 C144 136 130 142 120 142 C110 142 96 136 90 122 C84 104 92 84 120 84Z" fill="#5A3B26"/>
    <path d="M100 100 C108 94 116 98 114 108 C112 116 104 118 100 112Z M140 100 C132 94 124 98 126 108 C128 116 136 118 140 112Z M110 124 C116 118 124 118 130 124 C126 132 114 132 110 124Z M94 118 C98 114 102 118 100 124Z M146 118 C142 114 138 118 140 124Z" fill="#E6DFCB" opacity=".92"/>
    <circle cx="93" cy="106" r="3.2" fill="#E8D28A" stroke="${ink}"/><circle cx="147" cy="106" r="3.2" fill="#E8D28A" stroke="${ink}"/>
    <rect x="104" y="72" width="32" height="14" rx="2" fill="#4A3222" stroke="${ink}" stroke-width="1"/>
    <ellipse cx="111" cy="63" rx="5.5" ry="9" fill="#4A3222" stroke="${ink}"/><ellipse cx="129" cy="63" rx="5.5" ry="9" fill="#4A3222" stroke="${ink}"/>
    <path d="M118 72 L118.5 56 L120 53 L121.5 56 L122 72Z" fill="#7A5A44"/>`,
  sarcoptes: () => `
    <defs><clipPath id="parSarc"><ellipse cx="120" cy="130" rx="64" ry="56"/></clipPath></defs>
    ${both((m) => `<path d="M${mx(84, m)} 172 L${mx(60, m)} 214 M${mx(96, m)} 180 L${mx(82, m)} 226 M${mx(100, m)} 186 L${mx(98, m)} 230" stroke="#7A6A4E" stroke-width="1.4"/>`)}
    ${both((m) => `<path d="M${mx(90, m)} 92 L${mx(58, m)} 62 M${mx(80, m)} 108 L${mx(42, m)} 92" stroke="#6E5E44" stroke-width="13" stroke-linecap="round"/><path d="M${mx(90, m)} 92 L${mx(58, m)} 62 M${mx(80, m)} 108 L${mx(42, m)} 92" stroke="#E5D7B6" stroke-width="9.5" stroke-linecap="round"/>
      <path d="M${mx(64, m)} 68 l5 -4 M${mx(50, m)} 96 l4 -5" stroke="#9C8A66" stroke-width="1.2"/>
      <path d="M${mx(58, m)} 62 L${mx(44, m)} 42 M${mx(42, m)} 92 L${mx(22, m)} 82" stroke="#6E5E44" stroke-width="1.8"/>
      <ellipse cx="${mx(42, m)}" cy="39" rx="5.5" ry="4" fill="#E5D7B6" stroke="#6E5E44" stroke-width="1.4"/><ellipse cx="${mx(19, m)}" cy="81" rx="4" ry="5.5" fill="#E5D7B6" stroke="#6E5E44" stroke-width="1.4"/>`)}
    <ellipse cx="120" cy="130" rx="64" ry="56" fill="#EFE5CF" stroke="#6E5E44" stroke-width="2"/>
    <g clip-path="url(#parSarc)" fill="none" stroke="#BCA985" stroke-width="1.2">
      ${Array.from({ length: 8 }, (_, k) => `<path d="M50 ${92 + k * 6} q 7 -3 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0"/>`).join('')}
    </g>
    <g fill="none" stroke="#9C8A66" stroke-width="1.3">${Array.from({ length: 16 }, (_, k) => { const x = 92 + (k % 6) * 11 + (Math.floor(k / 6) % 2) * 5, y = 146 + Math.floor(k / 6) * 9; return `<path d="M${x} ${y} l3 -6 l3 6"/>`; }).join('')}</g>
    ${[[96, 170], [108, 174], [120, 175], [132, 174], [144, 170]].map(([x, y]) => `<path d="M${x} ${y} l0 7" stroke="#8C7A56" stroke-width="2.6" stroke-linecap="round"/>`).join('')}
    ${both((m) => `<path d="M${mx(62, m)} 112 l-14 -8 M${mx(58, m)} 128 l-16 0 M${mx(66, m)} 150 l-14 8" stroke="#7A6A4E" stroke-width="1.2"/>`)}
    <path d="M106 72 Q106 54 120 52 Q134 54 134 72 Z" fill="#D9C9A6" stroke="#6E5E44" stroke-width="1.6"/>
    <path d="M114 58 L114 70 M126 58 L126 70" stroke="#A8966E" stroke-width="1.2"/>`,
  pediculus: () => `
    ${legs([[[134, 94], [156, 98], [168, 110], [163, 121]], [[137, 104], [163, 114], [174, 128], [168, 139]], [[137, 112], [161, 128], [172, 146], [165, 157]]].map((p) => [p]), 6, '#6E5434', '#C9B08A')}
    ${both((m) => [[163, 121], [168, 139], [165, 157]].map(([x, y]) => `<path d="M${mx(x, m)} ${y} q ${m ? 7 : -7} 3 ${m ? 3 : -3} 9" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`).join(''))}
    ${both((m) => `<path d="${pl([[mx(105, m), 52], [mx(92, m), 46], [mx(84, m), 40], [mx(80, m), 31], [mx(79, m), 22]])}" fill="none" stroke="#5C4428" stroke-width="3" stroke-linecap="round"/>${[[92, 46], [84, 40], [80, 31]].map(([x, y]) => `<circle cx="${mx(x, m)}" cy="${y}" r="2" fill="#5C4428"/>`).join('')}`)}
    <path d="M120 34 C136 34 140 48 138 60 C136 72 130 78 120 78 C110 78 104 72 102 60 C100 48 104 34 120 34Z" fill="#C9B08A" stroke="#5C4428" stroke-width="2"/>
    <circle cx="104" cy="62" r="3.2" fill="#2A1C10"/><circle cx="136" cy="62" r="3.2" fill="#2A1C10"/>
    <path d="M106 78 L134 78 C142 88 142 104 136 114 L104 114 C98 104 98 88 106 78Z" fill="#C4A982" stroke="#5C4428" stroke-width="2"/>
    ${(() => { const hw = [22, 31, 36, 38, 37, 33, 26, 14], y0 = 114, dy = 15; let r = `M${120 + hw[0]} ${y0}`; for (let i = 0; i < 7; i++) r += ` Q${120 + hw[i] + 7} ${y0 + i * dy + 9} ${120 + hw[i + 1] - 2} ${y0 + (i + 1) * dy}`; r += ` Q120 ${y0 + 7 * dy + 22} ${120 - hw[7] + 2} ${y0 + 7 * dy}`; for (let i = 6; i >= 0; i--) r += ` Q${120 - hw[i] - 7} ${y0 + i * dy + 9} ${120 - hw[i] + (i ? 2 : 0)} ${y0 + i * dy}`; return `<path d="${r}Z" fill="#CDB592" stroke="#5C4428" stroke-width="2"/>${hw.slice(0, 7).map((w, i) => `<ellipse cx="${120 + w - 4}" cy="${y0 + i * dy + 8}" rx="3.5" ry="5" fill="#6E5434"/><ellipse cx="${120 - w + 4}" cy="${y0 + i * dy + 8}" rx="3.5" ry="5" fill="#6E5434"/><path d="M${120 - w + 10} ${y0 + (i + 1) * dy} Q120 ${y0 + (i + 1) * dy + 3} ${120 + w - 10} ${y0 + (i + 1) * dy}" fill="none" stroke="#A88E66" stroke-width="1"/>`).join('')}`; })()}
    <ellipse cx="120" cy="160" rx="16" ry="34" fill="#7A2E22" opacity=".35"/>`,
  pthirus: () => `
    ${legs([[[106, 92], [88, 84], [76, 72]]].map((p) => [p]), 4, '#6E5434')}
    ${both((m) => `<path d="M${mx(76, m)} 72 q ${m ? 6 : -6} -4 ${m ? 4 : -4} -10" fill="none" stroke="${ink}" stroke-width="2"/>`)}
    ${legs([[[96, 112], [62, 104], [42, 98]], [[96, 134], [62, 140], [42, 150]]].map((p) => [p]), 10, '#6E5434', '#C9B48E')}
    ${both((m) => `<path d="M${mx(42, m)} 98 C${mx(26, m)} 90 ${mx(18, m)} 104 ${mx(30, m)} 112" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/><path d="M${mx(42, m)} 150 C${mx(26, m)} 146 ${mx(20, m)} 160 ${mx(32, m)} 166" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`)}
    <path d="M98 84 C70 86 58 110 60 140 C62 170 86 194 120 196 C154 194 178 170 180 140 C182 110 170 86 142 84 Z" fill="#D8C7A0" stroke="#5C4428" stroke-width="2"/>
    ${both((m) => [[66, 162], [74, 176], [86, 188]].map(([x, y]) => `<circle cx="${mx(x, m)}" cy="${y}" r="5.5" fill="#C9B48E" stroke="#5C4428" stroke-width="1.4"/><path d="M${mx(x, m)} ${y + 5} l${m ? 4 : -4} 14" stroke="#5C4428" stroke-width="1.2"/>`).join(''))}
    <path d="M92 120 Q120 128 148 120 M86 146 Q120 156 154 146 M92 170 Q120 180 148 170" fill="none" stroke="#B49E78" stroke-width="1.2"/>
    <ellipse cx="120" cy="138" rx="24" ry="30" fill="#7A2E22" opacity=".25"/>
    ${both((m) => `<path d="${pl([[mx(110, m), 62], [mx(98, m), 54], [mx(92, m), 46], [mx(90, m), 38]])}" fill="none" stroke="#5C4428" stroke-width="2.6" stroke-linecap="round"/>`)}
    <path d="M120 48 C132 48 136 60 134 72 C132 82 128 86 120 86 C112 86 108 82 106 72 C104 60 108 48 120 48Z" fill="#C9B48E" stroke="#5C4428" stroke-width="2"/>
    <circle cx="108" cy="72" r="2.4" fill="#2A1C10"/><circle cx="132" cy="72" r="2.4" fill="#2A1C10"/>`,
  pulex: () => `
    <defs><clipPath id="parPul"><path d="M48 120 C46 90 66 70 96 66 C140 60 190 74 204 110 C214 140 196 168 160 172 C120 176 70 168 56 150 C50 142 48 132 48 120Z"/></clipPath></defs>
    <path d="M14 222 L228 222" stroke="#B9B2A0" stroke-width="2"/>
    ${[[[72, 150], [66, 178], [58, 200], [46, 214], [36, 220]], [[106, 160], [102, 186], [94, 206], [82, 216], [70, 221]]].map((p) => `<path d="${pl(p)}" fill="none" stroke="#4A2812" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <path d="${pl([[150, 180], [176, 196], [158, 210], [174, 218], [196, 221]])}" fill="none" stroke="#4A2812" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M132 148 C152 148 162 166 156 184 L150 188 C136 184 126 166 132 148Z" fill="#6A3A1A" stroke="#2E170A" stroke-width="1.6"/>
    <path d="M48 120 C46 90 66 70 96 66 C140 60 190 74 204 110 C214 140 196 168 160 172 C120 176 70 168 56 150 C50 142 48 132 48 120Z" fill="#7A4421" stroke="#2E170A" stroke-width="2"/>
    <g clip-path="url(#parPul)" fill="none">
      <path d="M70 76 C110 64 170 70 196 98" stroke="#B07A46" stroke-width="6" opacity=".45"/>
      ${[84, 100, 116, 134, 150, 166, 182, 196].map((x) => `<path d="M${x} 60 Q${x + 12} 120 ${x + 2} 180" stroke="#3E1E0A" stroke-width="1.4"/>`).join('')}
      ${[92, 108, 124, 142, 158, 174, 190].map((x) => `<path d="M${x} 80 l8 2 M${x + 2} 104 l8 2 M${x + 4} 128 l8 2 M${x + 2} 152 l8 2" stroke="#24100A" stroke-width="1.4"/>`).join('')}
    </g>
    <circle cx="64" cy="104" r="4.5" fill="#160A04"/>
    <ellipse cx="78" cy="100" rx="4" ry="9" fill="#5A2E12" stroke="#2E170A"/>
    <path d="M56 138 L54 160 L58 172" fill="none" stroke="#2E170A" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 116 l-6 -2 M52 128 l-6 0" stroke="#24100A" stroke-width="1.4"/>`,
  anopheles: () => `
    <path d="M8 112 L232 112" stroke="#8C8C8C" stroke-width="2"/>
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${12 + i * 10} 113 l-6 8" stroke="#C4C4C4" stroke-width="1"/>`).join('')}
    <g stroke="#3A3A3A" stroke-width="1.8" fill="none" stroke-linecap="round">
      <path d="M90 72 L72 94 L60 111"/><path d="M94 74 L100 94 L106 111"/><path d="M98 70 L130 86 L150 111"/>
      <path d="M40 110 L73 82"/><path d="M42 106 L73 80" stroke-width="1.4"/>
    </g>
    <circle cx="42" cy="106" r="2" fill="#3A3A3A"/>
    <circle cx="77" cy="79" r="7" fill="#3A3A3A"/>
    <ellipse cx="92" cy="67" rx="13" ry="9.5" transform="rotate(-40 92 67)" fill="#5A5048" stroke="${ink}"/>
    <ellipse cx="128" cy="37" rx="32" ry="6.5" transform="rotate(-40 128 37)" fill="#6A5E52" stroke="${ink}"/>
    <ellipse cx="122" cy="47" rx="36" ry="6" transform="rotate(-40 122 47)" fill="rgba(205,205,195,.55)" stroke="#7A7A70"/>
    ${[0, 1, 2, 3].map((k) => { const x = 104 + k * 13, y = 58 - k * 11; return `<rect x="${x - 2.5}" y="${y - 2}" width="5" height="4" transform="rotate(-40 ${x} ${y})" fill="#2A2A2A"/>`; }).join('')}
    <rect x="0" y="176" width="240" height="64" fill="#D6E8F1"/>
    <path d="M0 176 Q10 173 20 176 T40 176 T60 176 T80 176 T100 176 T120 176 T140 176 T160 176 T180 176 T200 176 T220 176 T240 176" fill="none" stroke="#4E86AC" stroke-width="2"/>
    <ellipse cx="49" cy="183" rx="7" ry="5.5" fill="#6E6A50" stroke="${ink}" stroke-width="1"/>
    <path d="M42 181 l-6 -3 M42 185 l-6 3" stroke="#4A4636" stroke-width="1.2"/>
    <ellipse cx="66" cy="183" rx="11" ry="7.5" fill="#8A8462" stroke="${ink}" stroke-width="1"/>
    ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="${84 + i * 12.5}" cy="182" rx="7" ry="${5 - i * 0.25}" fill="#9A9470" stroke="${ink}" stroke-width="1"/><path d="M${84 + i * 12.5} 177 l-3 -2 m3 2 l0 -3 m0 3 l3 -2" stroke="#4A4636" stroke-width="1"/>`).join('')}
    <path d="M176 178 L183 177 L184 181" fill="#4A4636" stroke="${ink}"/>
    <path d="M182 184 l7 3 M182 186 l6 6" stroke="#6E6A50" stroke-width="1.6"/>
    <g fill="#3A3428"><ellipse cx="208" cy="173" rx="6" ry="2.2"/><ellipse cx="226" cy="171" rx="6" ry="2.2" transform="rotate(-12 226 171)"/></g>
    <g fill="#B8B09A"><ellipse cx="208" cy="171" rx="2.6" ry="1.4"/><ellipse cx="226" cy="169" rx="2.6" ry="1.4"/></g>`,
  culex: () => `
    <path d="M8 112 L232 112" stroke="#8C8C8C" stroke-width="2"/>
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${12 + i * 10} 113 l-6 8" stroke="#C4C4C4" stroke-width="1"/>`).join('')}
    <g stroke="#3A3A3A" stroke-width="1.8" fill="none" stroke-linecap="round">
      <path d="M98 88 L84 100 L74 111"/><path d="M106 90 L114 100 L118 111"/><path d="M112 88 L146 98 L166 111"/>
      <path d="M80 96 L62 111"/><path d="M81 94 L74 99" stroke-width="2.4"/>
    </g>
    <circle cx="84" cy="92" r="6.5" fill="#6A5A44"/>
    <ellipse cx="102" cy="80" rx="13" ry="10" fill="#8A7458" stroke="${ink}"/>
    <ellipse cx="148" cy="86" rx="33" ry="6.5" transform="rotate(4 148 86)" fill="#9A8466" stroke="${ink}"/>
    ${[124, 134, 144, 154, 164, 172].map((x) => `<path d="M${x} 80 L${x} 92" stroke="#6A5A44" stroke-width="1"/>`).join('')}
    <ellipse cx="146" cy="78" rx="36" ry="6" transform="rotate(2 146 78)" fill="rgba(215,215,205,.55)" stroke="#7A7A70"/>
    <rect x="0" y="176" width="240" height="64" fill="#D6E8F1"/>
    <path d="M0 176 Q10 173 20 176 T40 176 T60 176 T80 176 T100 176 T120 176 T140 176 T160 176 T180 176 T200 176 T220 176 T240 176" fill="none" stroke="#4E86AC" stroke-width="2"/>
    <g transform="translate(172 176) rotate(135)">
      <rect x="0" y="-2.2" width="18" height="4.4" rx="1.5" fill="#4A4636" stroke="${ink}" stroke-width=".8"/>
      ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="${23 + i * 9}" cy="0" rx="5.5" ry="${4.2 - i * 0.12}" fill="#9A9470" stroke="${ink}" stroke-width="1"/>`).join('')}
      <ellipse cx="102" cy="0" rx="8.5" ry="6.5" fill="#8A8462" stroke="${ink}" stroke-width="1"/>
      <ellipse cx="115" cy="0" rx="5.5" ry="4.5" fill="#6E6A50" stroke="${ink}" stroke-width="1"/>
      <path d="M120 -2 l5 -3 M120 2 l5 3" stroke="#4A4636" stroke-width="1.2"/>
      <path d="M22 0 l-4 6 M22 0 l-4 -6" stroke="#6E6A50" stroke-width="1.2"/>
    </g>
    <g fill="#3A3428">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${30 + (i % 6) * 4.2}" cy="${172 + Math.floor(i / 6) * 4}" rx="1.9" ry="2.6"/>`).join('')}</g>`,
  musca: () => `
    ${both((m) => `<path d="M${mx(110, m)} 92 C${mx(72, m)} 100 ${mx(44, m)} 150 ${mx(56, m)} 178 C${mx(68, m)} 194 ${mx(98, m)} 168 ${mx(114, m)} 118 Z" fill="rgba(214,220,226,.6)" stroke="#7A7A7A" stroke-width="1.2"/>
      <path d="M${mx(110, m)} 96 C${mx(90, m)} 110 ${mx(72, m)} 140 ${mx(60, m)} 172 M${mx(112, m)} 102 C${mx(96, m)} 124 ${mx(84, m)} 150 ${mx(78, m)} 162 L${mx(66, m)} 176 M${mx(113, m)} 110 C${mx(104, m)} 136 ${mx(96, m)} 156 ${mx(88, m)} 170" fill="none" stroke="#8A8A8A" stroke-width="1"/>`)}
    ${legs([[[132, 84], [152, 74], [164, 58], [168, 48]], [[136, 98], [164, 102], [184, 114], [194, 124]], [[134, 112], [158, 136], [170, 160], [174, 176]]].map((p) => [p]), 3.6, '#262626')}
    <ellipse cx="120" cy="148" rx="24" ry="27" fill="#B9A878" stroke="${ink}" stroke-width="1.6"/>
    <path d="M120 124 L120 172" stroke="#4A4232" stroke-width="5"/>
    <path d="M98 140 Q120 146 142 140 M100 156 Q120 162 140 156" fill="none" stroke="#6A5E44" stroke-width="2"/>
    <ellipse cx="120" cy="96" rx="22" ry="24" fill="#8C8C84" stroke="${ink}" stroke-width="1.6"/>
    <defs><clipPath id="parMus"><ellipse cx="120" cy="96" rx="22" ry="24"/></clipPath></defs>
    <g clip-path="url(#parMus)" fill="#2E2E2E">${[106, 113, 124, 131].map((x) => `<rect x="${x}" y="74" width="3.4" height="40"/>`).join('')}</g>
    <path d="M110 118 Q120 128 130 118" fill="#9A9A90" stroke="${ink}"/>
    <ellipse cx="120" cy="62" rx="22" ry="13" fill="#6E6A60" stroke="${ink}" stroke-width="1.4"/>
    <ellipse cx="104" cy="60" rx="11" ry="13" fill="#8E2A1E" stroke="${ink}"/><ellipse cx="136" cy="60" rx="11" ry="13" fill="#8E2A1E" stroke="${ink}"/>
    <path d="M116 50 L124 50 L123 70 L117 70Z" fill="#D7CDAE"/>
    <path d="M118 74 L118 80 M122 74 L122 80" stroke="#3A3A3A" stroke-width="3"/>`,
  glossina: () => `
    ${legs([[[132, 84], [150, 72], [160, 58], [164, 48]], [[136, 100], [162, 104], [180, 116], [190, 126]], [[134, 112], [156, 136], [166, 158], [170, 174]]].map((p) => [p]), 3.4, '#4A3622')}
    <ellipse cx="120" cy="150" rx="20" ry="30" fill="#7A5A36" stroke="${ink}" stroke-width="1.4"/>
    <path d="M114 106 C100 140 106 190 134 216 C142 208 140 160 126 108Z" fill="rgba(196,182,150,.62)" stroke="#6A5A40" stroke-width="1.2"/>
    <path d="M126 106 C140 140 134 190 106 216 C98 208 100 160 114 108Z" fill="rgba(196,182,150,.62)" stroke="#6A5A40" stroke-width="1.2"/>
    <path d="M118 124 L124 150 L118 160 L112 156 L116 140 Z" fill="none" stroke="#5A4A30" stroke-width="1.2"/>
    <path d="M122 124 L116 150 L122 160 L128 156 L124 140 Z" fill="none" stroke="#5A4A30" stroke-width="1.2"/>
    <path d="M116 120 C108 160 116 196 132 212 M124 120 C132 160 124 196 108 212" fill="none" stroke="#7A6A50" stroke-width="1"/>
    <ellipse cx="120" cy="94" rx="20" ry="20" fill="#9A7A52" stroke="${ink}" stroke-width="1.6"/>
    <path d="M110 84 L110 104 M130 84 L130 104 M117 80 L117 100 M123 80 L123 100" stroke="#5A4228" stroke-width="2.6"/>
    <ellipse cx="120" cy="68" rx="16" ry="9" fill="#7A6044" stroke="${ink}"/>
    <ellipse cx="106" cy="67" rx="7" ry="9" fill="#7A3A26" stroke="${ink}"/><ellipse cx="134" cy="67" rx="7" ry="9" fill="#7A3A26" stroke="${ink}"/>
    <path d="M120 60 L120 16" stroke="#3E2E1E" stroke-width="5" stroke-linecap="round"/>
    <path d="M116.5 58 L117 20 M123.5 58 L123 20" stroke="#6A5236" stroke-width="2.2" stroke-linecap="round"/>`,
  cimex: () => `
    ${legs([[[134, 92], [158, 84], [172, 70], [180, 60]], [[138, 124], [166, 124], [186, 134], [194, 146]], [[136, 144], [162, 162], [178, 184], [186, 200]]].map((p) => [p]), 4.5, '#6E2E16', '#B85A34')}
    <ellipse cx="120" cy="160" rx="56" ry="52" fill="#A8482A" stroke="${ink}" stroke-width="2"/>
    ${[136, 152, 168, 184, 198].map((y, i) => `<path d="M${120 - 48 + i * 4} ${y} Q120 ${y + 8} ${120 + 48 - i * 4} ${y}" fill="none" stroke="#7A2E16" stroke-width="1.4"/>`).join('')}
    ${Array.from({ length: 26 }, (_, i) => { const a = 0.05 * Math.PI + (i / 25) * 0.9 * Math.PI, x = 120 + Math.cos(a) * 56, y = 160 + Math.sin(a) * 52; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(a) * 4).toFixed(1)} ${(Math.sin(a) * 4).toFixed(1)}" stroke="#C88A62" stroke-width="1"/>`; }).join('')}
    <ellipse cx="106" cy="112" rx="15" ry="10" fill="#8E3A1A" stroke="${ink}" stroke-width="1.4"/><ellipse cx="134" cy="112" rx="15" ry="10" fill="#8E3A1A" stroke="${ink}" stroke-width="1.4"/>
    <path d="M114 104 L126 104 L120 116Z" fill="#7A2E16" stroke="${ink}"/>
    <path d="M104 72 C80 70 66 82 70 98 C92 106 148 106 170 98 C174 82 160 70 136 72 Z" fill="#9A4220" stroke="${ink}" stroke-width="2"/>
    ${both((m) => `<path d="M${mx(72, m)} 96 l-4 3 M${mx(70, m)} 88 l-5 1 M${mx(74, m)} 80 l-4 -2" stroke="#C88A62" stroke-width="1"/>`)}
    ${both((m) => `<path d="${pl([[mx(107, m), 56], [mx(94, m), 46], [mx(86, m), 32], [mx(80, m), 20], [mx(76, m), 10]])}" fill="none" stroke="#6E2E16" stroke-width="2.6" stroke-linecap="round"/>${[[94, 46], [86, 32], [80, 20]].map(([x, y]) => `<circle cx="${mx(x, m)}" cy="${y}" r="1.8" fill="#6E2E16"/>`).join('')}`)}
    <path d="M110 48 L130 48 C134 56 134 66 132 72 L108 72 C106 66 106 56 110 48Z" fill="#8A3A1C" stroke="${ink}" stroke-width="1.6"/>
    <circle cx="105" cy="66" r="4.6" fill="#4A1208" stroke="${ink}"/><circle cx="135" cy="66" r="4.6" fill="#4A1208" stroke="${ink}"/>`,
};
const LATERAL = new Set(['pulex', 'anopheles', 'culex']);
function artSvg(id, cls = '') {
  return `<svg viewBox="0 0 ${VB} ${VB}" class="ar-svg ${cls}" role="img" aria-hidden="true">${ART[id]()}</svg>`;
}

/* ---------- вкладка «Членистоногие» ---------- */
const NEAR = { ixodes: ['dermacentor', 'sarcoptes'], dermacentor: ['ixodes', 'cimex'], sarcoptes: ['ixodes', 'pthirus'], pediculus: ['pthirus', 'cimex'], pthirus: ['pediculus', 'sarcoptes'],
  pulex: ['cimex', 'pediculus'], anopheles: ['culex', 'glossina'], culex: ['anopheles', 'musca'], musca: ['glossina', 'culex'], glossina: ['musca', 'anopheles'], cimex: ['pediculus', 'dermacentor'] };

function arthroView(view) {
  const lay = h(`<div class="layout-1 par-ar"><div class="sheet">
    <div class="par-modes" role="group"></div>
    <div data-mode="atlas" class="par-atlas">
      <div class="par-grid" data-grid></div>
      <article class="card par-detail" data-detail></article>
    </div>
    <div data-mode="quiz" class="par-arq" hidden>
      <div class="q-score" data-qscore></div>
      <div class="par-arq-grid">
        <figure class="card par-arq-fig"><div data-qfig></div><figcaption class="muted" data-qcap></figcaption></figure>
        <div><h3 class="par-arq-q" data-q></h3><div class="opts" data-qopts></div><div class="result" data-qres hidden></div>
          <button class="primary wide par-next" type="button" data-qnext hidden></button></div>
      </div>
    </div>
  </div></div>`);
  view.append(lay);
  const $ = (sel) => lay.querySelector(sel);
  const MODES = [['atlas', 'par_arAtlas'], ['name', 'par_arName'], ['vector', 'par_arVector']];
  const st = { mode: 'atlas', sel: ARTHROPODS[0].id, q: { name: { ok: 0, d: 0, queue: [] }, vector: { ok: 0, d: 0, queue: [] } }, cur: null, opts: [], ans: null };
  for (const [m, key] of MODES) {
    const b = h(`<button type="button" class="ghost-btn" data-m="${m}" data-k="${key}"></button>`);
    b.addEventListener('click', () => setMode(m));
    $('.par-modes').append(b);
  }
  for (const a of ARTHROPODS) {
    const b = h(`<button type="button" class="par-tile" data-id="${a.id}">${artSvg(a.id)}<span class="la">${esc(a.la)}</span><span class="par-tile-ru" data-ru></span></button>`);
    b.addEventListener('click', () => { st.sel = a.id; renderAtlas(); if (matchMedia('(max-width: 760px)').matches) $('[data-detail]').scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    $('[data-grid]').append(b);
  }
  const A = (id) => ARTHROPODS.find((x) => x.id === id);
  function setMode(m) {
    st.mode = m;
    lay.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
    $('[data-mode="atlas"]').hidden = m !== 'atlas'; $('[data-mode="quiz"]').hidden = m === 'atlas';
    if (m !== 'atlas') nextQ(); else renderAtlas();
  }
  function infoHtml(a) {
    return `<dl class="par-dl">
      <dt>${t('par_arTaxon')}</dt><dd>${esc(tr(a.taxon))}</dd>
      <dt>${t('par_arSize')}</dt><dd>${esc(tr(a.sizeText))}</dd></dl>
      <h4 class="par-h4">${t('par_arFeat')}</h4><ul>${(a.features[lang()] ?? a.features.ru).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      <h4 class="par-h4">${t('par_arMed')}</h4><p class="par-med par-med-${a.kind}">${esc(cap(tr(a.vector)))}</p>`;
  }
  function renderAtlas() {
    lay.querySelectorAll('.par-tile').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.id === st.sel)); b.querySelector('[data-ru]').textContent = tr(A(b.dataset.id)); });
    const a = A(st.sel);
    $('[data-detail]').innerHTML = `<div class="par-detail-fig">${artSvg(a.id, 'big')}<p class="muted">${t('schematic')} ${LATERAL.has(a.id) ? t('par_arLateral') : t('par_arDorsal')}.</p></div>
      <div><h2 class="par-detail-la">${laHtml(a)}</h2><p class="par-detail-ru">${esc(tr(a))}${lang() === 'en' ? '' : ` · <span class="muted">${esc(a.en)}</span>`}</p>${infoHtml(a)}</div>`;
  }
  function nextQ() {
    const Q = st.q[st.mode];
    if (!Q.queue.length) Q.queue = shuffle(ARTHROPODS.map((x) => x.id));
    st.cur = A(Q.queue.shift()); st.ans = null;
    const near = NEAR[st.cur.id].map(A);
    const rest = shuffle(ARTHROPODS.filter((x) => x !== st.cur && !near.includes(x)));
    if (st.mode === 'vector') {
      const pool = [...near, ...rest].filter((x) => tr(x.vector) !== tr(st.cur.vector));
      st.opts = shuffle([st.cur, ...pool.slice(0, 3)]);
    } else st.opts = shuffle([st.cur, near[0], ...shuffle([near[1], ...rest]).slice(0, 2)]);
    renderQ();
  }
  function renderQ() {
    const Q = st.q[st.mode], a = st.cur;
    $('[data-qscore]').innerHTML = t('par_arScore', { ok: Q.ok, d: Q.d });
    $('[data-qfig]').innerHTML = artSvg(a.id, 'big');
    $('[data-qcap]').innerHTML = `${t('schematic')} ${LATERAL.has(a.id) ? t('par_arLateral') : t('par_arDorsal')}.${st.mode === 'vector' ? ` ${laHtml(a)} — ${esc(tr(a))}` : ''}`;
    $('[data-q]').textContent = t(st.mode === 'name' ? 'par_arQName' : 'par_arQVector');
    const box = $('[data-qopts]'); box.innerHTML = '';
    for (const x of st.opts) {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.id = x.id;
      if (st.mode === 'name') { b.className = 'la-opt'; b.textContent = x.la; } else b.textContent = cap(tr(x.vector));
      if (st.ans) { b.disabled = true; if (x === a) b.classList.add('right'); else if (x.id === st.ans) b.classList.add('wrong'); }
      b.addEventListener('click', () => answerQ(x));
      box.append(b);
    }
    const r = $('[data-qres]');
    if (st.ans) {
      const ok = st.ans === a.id;
      r.className = `result ${ok ? 'ok' : 'bad'}`;
      r.innerHTML = `<h3>${ok ? t('right') : t('wrong')}: ${laHtml(a)}</h3><p class="par-name">${esc(tr(a))}</p>${infoHtml(a)}`;
      r.hidden = false; $('[data-qnext]').hidden = false;
    } else { r.hidden = true; $('[data-qnext]').hidden = true; }
    $('[data-qnext]').textContent = t('next');
  }
  function answerQ(x) {
    if (st.ans) return;
    const Q = st.q[st.mode];
    st.ans = x.id; Q.d++; if (x === st.cur) Q.ok++;
    renderQ();
    $('[data-qres]').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  $('[data-qnext]').addEventListener('click', nextQ);
  function relabel() {
    lay.querySelectorAll('[data-k]').forEach((x) => { x.textContent = t(x.dataset.k); });
    if (st.mode === 'atlas') renderAtlas(); else if (st.cur) renderQ();
  }
  onLang(relabel);
  setMode('atlas'); relabel();
  return { get state() { return st; }, setMode, answerQ, nextQ };
}
const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'ru');

/* =====================================================================================
   Раздел
===================================================================================== */
const SUBS = [{ id: 'eggs', key: 'par_eggs' }, { id: 'protozoa', key: 'par_protozoa' }, { id: 'cycles', key: 'par_cycles' }, { id: 'arthropods', key: 'par_arthro' }];
const views = {}, apis = {};
let tabs = null;

export default {
  id: 'parasites',
  init(root) {
    root.classList.add('par-root');
    for (const s of SUBS) { views[s.id] = h(`<div class="par-view" data-sub="${s.id}" hidden></div>`); }
    tabs = subTabs(root, 'parasites', SUBS, (id) => {
      for (const s of SUBS) views[s.id].hidden = s.id !== id;
      if (!apis[id]) {
        if (id === 'eggs') apis[id] = scopeQuiz(views[id], { id: 'egg', samples: EGGS, questions: EGG_QUESTIONS, objectives: [10, 40], taskKey: 'par_taskEggs', build: eggSample, prepText: (o) => tr(MATERIAL[o.material]) });
        if (id === 'protozoa') apis[id] = scopeQuiz(views[id], { id: 'pro', samples: PROTOZOA, questions: PROTO_QUESTIONS, objectives: [10, 40, 100], taskKey: 'par_taskProto', build: protoSample, prepText: (o) => tr(PREPS[o.prep]) });
        if (id === 'cycles') apis[id] = cyclesView(views[id]);
        if (id === 'arthropods') apis[id] = arthroView(views[id]);
      }
      apis[id].start?.();
    });
    for (const s of SUBS) root.append(views[s.id]);
    window.__parasites = { apis, EGGS, PROTOZOA, CYCLES, ARTHROPODS };
  },
  show(sub) { tabs.select(sub ?? tabs.current ?? 'eggs'); },
};
