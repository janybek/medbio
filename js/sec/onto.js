// Раздел «Онтогенез»: стадии эмбриогенеза (анимированные схемы), производные зародышевых листков (сортировка),
// типы яйцеклеток и дробления + критические периоды (тест). Всё содержание — в js/data/onto.js (проверить преподавателю).
import { addStrings, t, tr, onLang, shuffle, esc, lang } from '../i18n.js';
import { subTabs, h, scoreText } from '../ui.js';
import { LAYERS, TERMS, LANCELET, HUMAN, DERIV, SORT_ROUND, CLEAV, EGGS, QUIZ } from '../data/onto.js';

addStrings({
  onto_t_stages: 'Стадии эмбриогенеза', onto_t_layers: 'Производные зародышевых листков', onto_t_quiz: 'Яйцеклетки, дробление, критические периоды',
  onto_lancelet: 'Ланцетник', onto_human: 'Человек', onto_modelAria: 'Объект изучения',
  onto_play: '▶ Пуск', onto_pause: '❚❚ Пауза', onto_prev: '◀', onto_next: '▶▶', onto_prevAria: 'Предыдущая стадия', onto_nextAria: 'Следующая стадия',
  onto_slider: 'Ход развития', onto_stageN: 'Стадия {n} из {N}', onto_events: 'Ключевые события', onto_layersH: 'Листки и зачатки на схеме',
  onto_legend: 'Обозначения на схеме', onto_timing: 'Сроки',
  onto_colors: 'Цвета: эктодерма — синий, мезодерма — красный, энтодерма — жёлтый, хорда — зелёный.',
  onto_svgAria: 'Схема стадии развития', onto_cranial: 'краниальный конец', onto_caudal: 'каудальный конец',
  onto_capTop: 'вид сверху (со стороны амниона)', onto_capSec: 'разрез через первичную полоску',
  onto_h30: '≈ 30 ч', onto_hd2: '≈ 2-е сутки', onto_hd3: '≈ 3-и сутки',
  // сортировка
  onto_sortTask: 'Разложите ткани и органы по зародышевым листкам, из которых они развиваются. Нажмите карточку, затем столбец листка (мышью можно перетаскивать).',
  onto_pool: 'Карточки', onto_left: 'осталось: {n}', onto_poolEmpty: 'Все карточки разложены — нажмите «Проверить».',
  onto_newSet: 'Новый набор', onto_putTo: 'Положить в:', onto_cancel: 'Отмена', onto_toPool: 'Вернуть в карточки',
  onto_zoneEmpty: 'Нажмите сюда, чтобы положить выбранную карточку',
  onto_needAll: 'Сначала разложите все карточки ({n} ещё не разложено).', onto_sortRes: 'Верно {ok} из {n}',
  onto_sortOk: 'Всё разложено верно!', onto_sortBad: 'Есть ошибки: красные карточки лежат не там. Их можно переложить и проверить снова.',
  onto_mistakes: 'Ошибки', onto_trickyH: 'Карточки с подвохом', onto_tricky: 'с подвохом', onto_correctIs: 'верно: {x}',
  // тест
  onto_ref: 'Справка: типы яйцеклеток и дробления', onto_yolk: 'Желток', onto_examples: 'Примеры', onto_cleavage: 'Дробление',
  onto_eggPic: 'Яйцеклетка', onto_cleavePic: 'Дробление',
  onto_qN: 'Вопрос {n} из {N}', onto_repeat: 'Повтор вопроса, на который был дан неверный ответ', onto_done: 'Тест пройден',
  onto_doneTxt: 'С первой попытки верно: {ok} из {n}. Все ошибки повторены и исправлены.', onto_restart: 'Пройти заново',
  onto_quizTask: 'Выберите один ответ. Вопросы идут в случайном порядке; вопрос с ошибкой повторится в конце.',
  onto_animal: 'анимальный полюс', onto_vegetal: 'вегетативный полюс', onto_disc: 'зародышевый диск',
}, {
  onto_t_stages: 'Stages of embryogenesis', onto_t_layers: 'Germ layer derivatives', onto_t_quiz: 'Eggs, cleavage, critical periods',
  onto_lancelet: 'Lancelet', onto_human: 'Human', onto_modelAria: 'Organism',
  onto_play: '▶ Play', onto_pause: '❚❚ Pause', onto_prev: '◀', onto_next: '▶▶', onto_prevAria: 'Previous stage', onto_nextAria: 'Next stage',
  onto_slider: 'Course of development', onto_stageN: 'Stage {n} of {N}', onto_events: 'Key events', onto_layersH: 'Layers and rudiments shown',
  onto_legend: 'Labels', onto_timing: 'Timing',
  onto_colors: 'Colours: ectoderm — blue, mesoderm — red, endoderm — yellow, notochord — green.',
  onto_svgAria: 'Diagram of the developmental stage', onto_cranial: 'cranial end', onto_caudal: 'caudal end',
  onto_capTop: 'dorsal view (amnion removed)', onto_capSec: 'section through the primitive streak',
  onto_h30: '≈ 30 h', onto_hd2: '≈ day 2', onto_hd3: '≈ day 3',
  onto_sortTask: 'Sort the tissues and organs into the germ layers they develop from. Tap a card, then a layer column (with a mouse you can drag).',
  onto_pool: 'Cards', onto_left: '{n} left', onto_poolEmpty: 'All cards are placed — press “Check”.',
  onto_newSet: 'New set', onto_putTo: 'Put into:', onto_cancel: 'Cancel', onto_toPool: 'Back to cards',
  onto_zoneEmpty: 'Tap here to put the selected card',
  onto_needAll: 'Place all the cards first ({n} not placed yet).', onto_sortRes: '{ok} of {n} correct',
  onto_sortOk: 'Everything is sorted correctly!', onto_sortBad: 'There are mistakes: the red cards are in the wrong place. Move them and check again.',
  onto_mistakes: 'Mistakes', onto_trickyH: 'Tricky cards', onto_tricky: 'tricky', onto_correctIs: 'correct: {x}',
  onto_ref: 'Reference: egg types and cleavage', onto_yolk: 'Yolk', onto_examples: 'Examples', onto_cleavage: 'Cleavage',
  onto_eggPic: 'Egg', onto_cleavePic: 'Cleavage',
  onto_qN: 'Question {n} of {N}', onto_repeat: 'Repeat of a question you got wrong', onto_done: 'Quiz complete',
  onto_doneTxt: 'Correct at the first attempt: {ok} of {n}. All mistakes have been repeated and corrected.', onto_restart: 'Start again',
  onto_quizTask: 'Choose one answer. Questions come in random order; a question answered wrongly comes back at the end.',
  onto_animal: 'animal pole', onto_vegetal: 'vegetal pole', onto_disc: 'germinal disc',
});

/* =====================================================================================
   Геометрия схем (SVG, единицы viewBox 720×440)
   ===================================================================================== */
const PI = Math.PI, CX = 360, CY = 220;
const PAL = {
  ecto: ['#7FAEE6', '#2F5F9E'], neural: ['#4F7FC9', '#1F3F78'], meso: ['#E7806F', '#9E3426'], endo: ['#F0CF5E', '#9A7712'],
  chord: ['#7CC48A', '#2D7342'], cell: ['#F4E0C6', '#A9865C'], troph: ['#C4B0E0', '#6B5396'], syn: ['#A58DCE', '#5E4789'],
  icm: ['#EDBFA8', '#9A5E45'], epi: ['#A9C8EE', '#3C6AA8'], hypo: ['#EFE6C4', '#958A62'],
};
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const lerp = (a, b, u) => a + (b - a) * u;
const F = (n) => Math.round(n * 10) / 10;
const P = (pts) => pts.map((p) => `${F(p[0])},${F(p[1])}`).join(' ');
const polyS = (pts, fill, stroke, sw = 1, extra = '') => `<polygon points="${P(pts)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
const circ = (x, y, r, fill, stroke = 'none', sw = 1, extra = '') => `<circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${extra}/>`;
const ell = (x, y, rx, ry, fill, stroke = 'none', sw = 1, rot = 0, extra = '') =>
  `<ellipse cx="${F(x)}" cy="${F(y)}" rx="${F(rx)}" ry="${F(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rot ? ` transform="rotate(${F(rot)} ${F(x)} ${F(y)})"` : ''}${extra}/>`;
function mix(a, b, u) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  return '#' + [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - u) + ((pb >> s) & 255) * u).toString(16).padStart(2, '0')).join('');
}
const mixP = (A, B, u) => [mix(A[0], B[0], u), mix(A[1], B[1], u)];
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
// эллипс, параметр φ отсчитывается от нижней точки (вегетативный полюс / брюшная сторона)
const ellPt = (cx, cy, rx, ry, phi) => [cx + rx * Math.sin(phi), cy + ry * Math.cos(phi)];
const ellPts = (cx, cy, rx, ry, n) => Array.from({ length: n }, (_, i) => ellPt(cx, cy, rx, ry, (2 * PI * i) / n));
// точка по углу в градусах (0° — вправо, 90° — вниз)
const pol = (cx, cy, r, deg) => [cx + r * Math.cos((deg * PI) / 180), cy + r * Math.sin((deg * PI) / 180)];

/** Эпителиальный пласт вдоль средней линии pts: n клеток, толщина w (число или функция u), цвет col(u) → [заливка, обводка]. */
function sheet(pts, closed, n, w, col, nuc = true) {
  const N = pts.length, M = closed ? N : N - 1;
  const wf = typeof w === 'function' ? w : () => w;
  const nor = pts.map((p, i) => {
    const a = pts[closed ? (i - 1 + N) % N : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % N : Math.min(N - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return [-dy / l, dx / l];
  });
  const side = (sg) => pts.map((p, i) => { const hw = (wf(i / M) / 2) * sg; return [p[0] + nor[i][0] * hw, p[1] + nor[i][1] * hw]; });
  const A = side(1), B = side(-1);
  let out = '';
  for (let c = 0; c < n; c++) {
    const i0 = Math.round((c * M) / n), i1 = Math.round(((c + 1) * M) / n);
    const idx = []; for (let i = i0; i <= i1; i++) idx.push(i % N);
    const [f, s] = col((c + 0.5) / n);
    out += polyS([...idx.map((i) => A[i]), ...idx.slice().reverse().map((i) => B[i])], f, s, 0.9);
    if (nuc) {
      const m = idx[idx.length >> 1], ww = wf(m / M);
      if (ww > 8) out += circ(pts[m][0], pts[m][1], Math.min(ww * 0.15, 4.2), s, 'none', 1, ' opacity=".55"');
    }
  }
  return out;
}

/** Шары-бластомеры в «3D»: list [{x,y,z,r,k}] (y вверх). Возвращает svg и экранные центры. */
function spheres(list, cx, cy, sc = 1, yaw = 0.5, pitch = 0.42) {
  const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const pr = list.map((s) => {
    const x1 = s.x * cyw + s.z * syw, z1 = -s.x * syw + s.z * cyw;
    return { ...s, X: cx + x1 * sc, Y: cy - (s.y * cp - z1 * sp) * sc, Z: s.y * sp + z1 * cp, R: s.r * sc };
  });
  const order = pr.slice().sort((a, b) => a.Z - b.Z);
  const k = (s) => s.k || 'cell';
  return { svg: order.map((s) => circ(s.X, s.Y, s.R, `url(#onto-g-${k(s)})`, PAL[k(s)][1], 1.2)).join(''), pts: pr };
}

// конфигурации дробления ланцетника (3D, мкм условные)
const CL = (() => {
  const c1 = [{ x: 0, y: 0, z: 0, r: 100 }];
  const c2 = [-1, 1].map((s) => ({ x: 52 * s, y: 0, z: 0, r: 80, p: 0 }));
  const c4 = []; for (const sx of [-1, 1]) for (const sz of [-1, 1]) c4.push({ x: 42 * sx, y: 0, z: 42 * sz, r: 64, p: sx < 0 ? 0 : 1 });
  const c8 = []; c4.forEach((q, i) => { c8.push({ x: q.x * 0.85, y: 40, z: q.z * 0.85, r: 48, p: i }); c8.push({ x: q.x * 0.85, y: -42, z: q.z * 0.85, r: 53, p: i }); });
  const fib = (n, R, r, par) => Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n, rr = Math.sqrt(1 - y * y), th = i * 2.39996;
    const v = [Math.cos(th) * rr, y, Math.sin(th) * rr];
    let best = 0, bd = -9;
    par.forEach((q, j) => { const l = Math.hypot(q.x, q.y, q.z) || 1; const d = (q.x * v[0] + q.y * v[1] + q.z * v[2]) / l; if (d > bd) { bd = d; best = j; } });
    return { x: v[0] * R, y: v[1] * R, z: v[2] * R, r, p: best };
  });
  return { c1, c2, c4, c8, m32: fib(32, 80, 31, c8), m16: fib(16, 62, 36, c8) };
})();
function divide(par, kids, u, win) {
  return kids.map((kd, i) => {
    const q = par[kd.p], e = win ? ss(win[i][0], win[i][1], u) : ss(0, 1, u);
    return { x: lerp(q.x, kd.x, e), y: lerp(q.y, kd.y, e), z: lerp(q.z, kd.z, e), r: lerp(q.r, kd.r, e), k: kd.k };
  });
}
const scaleL = (l, s) => l.map((q) => ({ ...q, x: q.x * s, y: q.y * s, z: q.z * s, r: q.r * s }));

const YOLK = (() => { const r = rng(7), a = []; while (a.length < 44) { const x = r() * 2 - 1, y = r() * 2 - 1; if (x * x + y * y < 0.78) a.push([x, y, 1.5 + r() * 1.6]); } return a; })();
const yolkDots = (cx, cy, R, op = 0.85) => YOLK.map(([x, y, s]) => circ(cx + x * R, cy + y * R, s, '#CFA765', 'none', 1, ` opacity="${op}"`)).join('');
function nucleus(x, y, r, op = 1) {
  return `<g opacity="${F(op)}">${circ(x, y, r, '#FFF8EC', '#7E5E3C', 1.4)}${circ(x - r * 0.3, y - r * 0.2, r * 0.16, '#7E5E3C')}${circ(x + r * 0.28, y + r * 0.1, r * 0.13, '#7E5E3C')}${circ(x - r * 0.05, y + r * 0.38, r * 0.11, '#7E5E3C')}</g>`;
}
const membrane = (r, op = 1) => circ(CX, CY, r, '#FBFCFA', '#8E9C96', 2, ` opacity="${F(op)}"`);
function sperm(x, y, ang, ph, op = 1) {
  const dx = Math.cos(ang), dy = Math.sin(ang), pts = [];
  for (let i = 0; i <= 26; i++) { const s = 9 + i * 3.5, w = Math.sin(i * 0.55 - ph) * Math.min(1, i / 6) * 5; pts.push([x - dx * s - dy * w, y - dy * s + dx * w]); }
  return `<g opacity="${F(op)}"><polyline points="${P(pts)}" fill="none" stroke="#56655F" stroke-width="1.6" stroke-linecap="round"/>`
    + ell(x, y, 9.5, 5, '#9DB4D8', '#3E5A80', 1.3, (ang * 180) / PI) + '</g>';
}
function zona(cx, cy, rOut, rIn, op = 1) {
  return `<g opacity="${F(op)}">${circ(cx, cy, rOut, '#EEE6F4', '#A893BD', 1.6)}${circ(cx, cy, rIn, '#FBFBF8', '#C9BBD8', 1)}</g>`;
}

/* ---------- Ланцетник ---------- */
const DRAW = {
  fert(u) {
    const e1 = ss(0, 0.55, u), e2 = ss(0.55, 0.85, u);
    const S = pol(CX, CY, 100, -50);
    let hx, hy, op = 1;
    if (u < 0.55) { hx = lerp(650, S[0], e1); hy = lerp(40, S[1], e1); } else { hx = lerp(S[0], CX + 42, e2); hy = lerp(S[1], CY - 30, e2); op = 1 - ss(0.6, 0.85, u); }
    const ang = Math.atan2(S[1] - 40, S[0] - 650);
    let s = membrane(lerp(101, 128, e2), ss(0.5, 0.62, u));
    s += circ(CX, CY, 100, 'url(#onto-g-cell)', PAL.cell[1], 1.6) + yolkDots(CX, CY, 92) + nucleus(CX - 6, CY - 46, 17);
    s += circ(CX + 4, CY - 108, 7.5, '#F7EBDA', PAL.cell[1], 1.2);
    s += sperm(hx, hy, ang, u * 40, op);
    if (u > 0.6) s += nucleus(CX + 44, CY - 30, lerp(5, 13, ss(0.6, 0.95, u)), ss(0.6, 0.8, u));
    return {
      s, L: [
        { k: 'egg', a: [CX - 66, CY + 52], p: [190, 330] },
        { k: 'eggNucleus', a: [CX - 18, CY - 52], p: [190, 150] },
        { k: 'polarBody', a: [CX + 1, CY - 113], p: [190, 60] },
        { k: 'fertMembrane', a: pol(CX, CY, 127, 205), p: [190, 245], from: 0.68 },
        { k: 'sperm', a: [hx, hy], p: [560, 175], to: 0.62 },
        { k: 'pronucM', a: [CX + 50, CY - 22], p: [560, 175], from: 0.82 },
        { k: 'yolk', a: [CX + YOLK[3][0] * 92, CY + YOLK[3][1] * 92], p: [560, 330] },
      ],
    };
  },
  zygote(u) {
    const e = ss(0, 0.8, u), d = lerp(46, 0, e), f = ss(0.78, 0.95, u);
    let s = membrane(128) + circ(CX, CY, 100, 'url(#onto-g-cell)', PAL.cell[1], 1.6) + yolkDots(CX, CY, 92);
    s += circ(CX + 4, CY - 108, 7.5, '#F7EBDA', PAL.cell[1], 1.2);
    s += nucleus(CX - d, CY - 12, 19, 1 - f) + nucleus(CX + d, CY - 12, 18, 1 - f) + nucleus(CX, CY - 12, 24, f);
    return {
      s, L: [
        { k: 'pronucF', a: [CX - d - 16, CY - 18], p: [190, 140], to: 0.82 },
        { k: 'pronucM', a: [CX + d + 16, CY - 18], p: [540, 140], to: 0.82 },
        { k: 'syncaryon', a: [CX + 20, CY - 20], p: [540, 140], from: 0.86 },
        { k: 'fertMembrane', a: pol(CX, CY, 127, 205), p: [190, 270] },
        { k: 'yolk', a: [CX + YOLK[3][0] * 92, CY + YOLK[3][1] * 92], p: [540, 330] },
      ],
    };
  },
  c2(u) { return cleaveL(CL.c1, CL.c2, u, false); },
  c4(u) { return cleaveL(CL.c2, CL.c4, u, false); },
  c8(u) { return cleaveL(CL.c4, CL.c8, u, true); },
  morula(u) {
    const sp = spheres(divide(CL.c8, CL.m32, ss(0, 0.9, u)), CX, CY + 4);
    const front = sp.pts.slice().sort((a, b) => b.Z - a.Z)[0];
    return { s: membrane(132) + sp.svg, L: [
      { k: 'blastomere', a: [front.X + front.R * 0.3, front.Y], p: [550, 150] },
      { k: 'fertMembrane', a: pol(CX, CY, 131, 205), p: [190, 300] },
    ] };
  },
  blastula(u) {
    const e = ss(0, 0.85, u), R = lerp(76, 110, e), N = 180;
    const pts = Array.from({ length: N }, (_, i) => ellPt(CX, CY, R, R, (2 * PI * i) / N));
    const w = (uu) => lerp(50, 23, e) * (1 + 0.33 * Math.cos(2 * PI * uu));
    let s = circ(CX, CY, R, '#EEF4F7') + sheet(pts, true, 30, w, () => PAL.cell);
    return { s, L: [
      { k: 'animalPole', a: [CX, CY - R - 8], p: [190, 70] },
      { k: 'blastoderm', a: pol(CX, CY, R, -20), p: [540, 110] },
      { k: 'blastocoel', a: [CX + 10, CY + 6], p: [540, 225], from: 0.3 },
      { k: 'vegPole', a: [CX, CY + R + 12], p: [190, 380] },
    ] };
  },
  gastrula(u) {
    const e = ss(0, 0.85, u), N = 240, lip = 0.2 * PI, oy = CY + 8;
    const Ro = [118, 130], Ri = [90, 100], Rm = [(118 + 90) / 2, (130 + 100) / 2], dw = 0.32;
    const bend = (d) => (d < dw ? (1 - d / dw) ** 2 : 0);
    const target = (phi) => {
      if (phi >= 0.4 * PI && phi <= 1.6 * PI) {
        const psi = lip + ((phi - 0.4 * PI) / (1.2 * PI)) * (2 * PI - 2 * lip), b = bend(Math.min(psi - lip, 2 * PI - lip - psi));
        return ellPt(CX, oy, lerp(Ro[0], Rm[0], b), lerp(Ro[1], Rm[1], b), psi);
      }
      const f = phi < 0.4 * PI ? phi + 2 * PI : phi;
      const chi = 2 * PI - lip - ((f - 1.6 * PI) / (0.8 * PI)) * (2 * PI - 2 * lip), b = bend(Math.min(chi - lip, 2 * PI - lip - chi));
      return ellPt(CX, oy, lerp(Ri[0], Rm[0], b), lerp(Ri[1], Rm[1], b), chi);
    };
    const pts = Array.from({ length: N }, (_, i) => {
      const phi = (2 * PI * i) / N, b = ellPt(CX, CY, 110, 110, phi), g = target(phi);
      return [lerp(b[0], g[0], e), lerp(b[1], g[1], e)];
    });
    const isEcto = (uu) => { const phi = 2 * PI * uu; return phi >= 0.4 * PI && phi <= 1.6 * PI; };
    const c = ss(0.25, 0.9, u);
    const w = (uu) => lerp(23 * (1 + 0.33 * Math.cos(2 * PI * uu)), 22, e);
    let s = polyS(pts, '#EEF4F7', 'none', 0) + sheet(pts, true, 40, w, (uu) => mixP(PAL.cell, isEcto(uu) ? PAL.ecto : PAL.endo, c));
    const at = (phi) => pts[Math.round((phi / (2 * PI)) * N) % N];
    return { s, L: [
      { k: 'invagPlate', a: at(0), p: [540, 380], to: 0.45 },
      { k: 'blastocoel', a: [CX + 5, CY - 40], p: [540, 140], to: 0.45 },
      { k: 'ecto', a: at(1.15 * PI), p: [190, 70], from: 0.5 },
      { k: 'endo', a: at(1.85 * PI), p: [190, 300], from: 0.5 },
      { k: 'archenteron', a: [CX + 12, CY + 30], p: [540, 205], from: 0.6 },
      { k: 'blastopore', a: [CX, oy + 118], p: [540, 395], from: 0.7 },
    ] };
  },
  mesoderm(u) {
    const e = ss(0, 0.85, u), by = 226;
    const body = ellPts(CX, by, 160, 138, 200);
    const isN = (uu) => Math.abs(2 * PI * uu - PI) < 0.27 * PI;
    let s = polyS(body, '#FBFCFA', 'none', 0) + sheet(body, true, 46, (uu) => (isN(uu) ? lerp(17, 27, e) : 15), (uu) => (isN(uu) ? mixP(PAL.ecto, PAL.neural, e) : PAL.ecto));
    const gy = 252, gut = ellPts(CX, gy, 92, 78, 240);
    const colG = (uu) => {
      const phi = 2 * PI * uu;
      if (Math.abs(phi - PI) < 0.1 * PI) return mixP(PAL.endo, PAL.chord, ss(0.1, 0.7, u));
      if (Math.abs(phi - 0.7 * PI) < 0.15 * PI || Math.abs(phi - 1.3 * PI) < 0.15 * PI) return mixP(PAL.endo, PAL.meso, ss(0.1, 0.7, u));
      return PAL.endo;
    };
    s += polyS(gut, '#F4F1E6', 'none', 0) + sheet(gut, true, 50, 18, colG);
    // мезодермальные карманы выпячиваются из стенки первичной кишки (энтероцельный способ)
    let pouch = null;
    for (const phi of [0.7 * PI, 1.3 * PI]) {
      const b = ellPt(CX, gy, 92, 78, phi), nx = Math.sin(phi) / 92, ny = Math.cos(phi) / 78, l = Math.hypot(nx, ny);
      const ang = Math.atan2(ny / l, nx / l), off = lerp(0, 24, e), c = [b[0] + (nx / l) * off, b[1] + (ny / l) * off];
      const rx = lerp(6, 26, e), ry = lerp(5, 18, e);
      const loop = Array.from({ length: 60 }, (_, i) => { const a = (2 * PI * i) / 60, x = rx * Math.cos(a), y = ry * Math.sin(a); return [c[0] + x * Math.cos(ang) - y * Math.sin(ang), c[1] + x * Math.sin(ang) + y * Math.cos(ang)]; });
      if (e > 0.05) s += polyS(loop, '#FDF0EE', 'none', 0) + sheet(loop, true, 12, lerp(4, 12, e), () => PAL.meso, e > 0.6);
      if (phi < PI) pouch = [c[0] + (nx / l) * rx * 0.9, c[1] + (ny / l) * rx * 0.9];
    }
    return { s, L: [
      { k: 'neuralPlate', a: [CX - 28, by - 136], p: [190, 50] },
      { k: 'skinEcto', a: pol(CX, by, 152, 200), p: [190, 175] },
      { k: 'chordPlate', a: [CX, gy - 78], p: [540, 50] },
      { k: 'mesoPouch', a: pouch, p: [540, 128], from: 0.3 },
      { k: 'archenteron', a: [CX + 20, gy + 20], p: [540, 250] },
      { k: 'endo', a: ellPt(CX, gy, 92, 78, 0.15 * PI), p: [540, 370] },
    ] };
  },
  neurula(u) {
    const L = 70, wn = 16, k = Math.max(1e-4, (u * PI) / L), yb = lerp(100, 162, u), by = 230;
    const plate = Array.from({ length: 41 }, (_, i) => {
      const v = (i - 20) / 20, th = v * L * k;
      return [CX + Math.sin(th) / k, yb - (1 - Math.cos(th)) / k];
    });
    const cl = ss(0.72, 1, u), E = [plate[0], plate[40]].map((p, j) => [lerp(p[0], CX + (j ? 1 : -1), cl), lerp(p[1], 96, cl)]);
    const arc = []; for (let a = -118; a >= -422; a -= 6) arc.push([CX + 160 * Math.cos((a * PI) / 180), by + 135 * Math.sin((a * PI) / 180)]);
    const epi = [E[0], ...arc, E[1]];
    let s = polyS([...arc], '#FBFCFA', 'none', 0);
    // мезодерма: сомиты и спланхнотом
    const gx = CX, gy = 276;
    for (const sg of [-1, 1]) {
      const cres = [];
      for (let i = 0; i <= 24; i++) { const q = i / 24, a = lerp(-52, 86, q), hh = Math.sqrt(Math.sin(PI * q)); const A = sg > 0 ? a : 180 - a; cres.push([gx + (93 + 19 * hh) * Math.cos((A * PI) / 180), gy + (65 + 12 * hh) * Math.sin((A * PI) / 180)]); }
      for (let i = 23; i >= 1; i--) { const q = i / 24, a = lerp(-52, 86, q), hh = Math.sqrt(Math.sin(PI * q)); const A = sg > 0 ? a : 180 - a; cres.push([gx + (93 - 19 * hh) * Math.cos((A * PI) / 180), gy + (65 - 12 * hh) * Math.sin((A * PI) / 180)]); }
      s += polyS(cres, '#FDF3F1', 'none', 0) + sheet(cres, true, 16, 9, () => PAL.meso, false);
      const so = ellPts(CX + sg * 70, 170, 21, 30, 60);
      s += polyS(so, '#FDF3F1', 'none', 0) + sheet(so, true, 10, 11, () => PAL.meso);
    }
    const gut = ellPts(gx, gy, 56, 42, 120);
    s += polyS(gut, '#F4F1E6', 'none', 0) + sheet(gut, true, 22, 14, () => PAL.endo);
    // хорда
    s += circ(CX, 192, 19, PAL.chord[0], PAL.chord[1], 1.4);
    for (const [dx, dy] of [[-7, -6], [7, -6], [0, 6], [-9, 7], [9, 7]]) s += circ(CX + dx, 192 + dy, 4.2, '#D9F0DD', PAL.chord[1], 0.6);
    s += sheet(epi, false, 40, 13, () => PAL.ecto);
    s += sheet(plate, false, 9, wn, () => PAL.neural);
    const key = u < 0.33 ? 'neuralPlate' : u < 0.82 ? 'neuralGroove' : 'neuralTube';
    return { s, L: [
      { k: key, a: plate[30], p: [190, 50] },
      { k: 'skinEcto', a: [CX + 160 * Math.cos(-2.6), by + 135 * Math.sin(-2.6)], p: [190, 135] },
      { k: 'somite', a: [CX - 88, 172], p: [190, 215] },
      { k: 'coelom', a: [gx - 93, gy + 8], p: [190, 330] },
      { k: 'chord', a: [CX + 16, 196], p: [540, 140] },
      { k: 'splanch', a: [gx + 112 * 0.93, gy + 26], p: [540, 250] },
      { k: 'gut', a: [gx + 40, gy + 22], p: [540, 380] },
    ] };
  },
};
function cleaveL(par, kids, u, poles) {
  const sp = spheres(divide(par, kids, ss(0, 0.85, u)), CX, CY + 4);
  const front = sp.pts.slice().sort((a, b) => b.Z - a.Z)[0];
  const L = [{ k: 'blastomere', a: [front.X + front.R * 0.35, front.Y + front.R * 0.1], p: [550, 150] }, { k: 'fertMembrane', a: pol(CX, CY, 131, 205), p: [190, 300] }];
  if (poles) L.push({ k: 'micromere', a: [CX - 30, CY - 62], p: [190, 80], from: 0.6 }, { k: 'macromere', a: [CX + 30, CY + 75], p: [550, 360], from: 0.6 });
  return { s: membrane(132) + sp.svg, L };
}

/* ---------- Человек ---------- */
const HD = {
  hzyg(u) {
    const e = ss(0, 0.8, u), d = lerp(40, 9, e);
    let s = zona(CX, CY, 136, 118) + circ(CX, CY, 100, 'url(#onto-g-cell)', PAL.cell[1], 1.6);
    s += circ(...pol(CX, CY, 109, -62), 8, '#F7EBDA', PAL.cell[1], 1.2) + circ(...pol(CX, CY, 109, -40), 6.5, '#F7EBDA', PAL.cell[1], 1.2);
    s += nucleus(CX - d, CY + 4, 18) + nucleus(CX + d, CY + 4, 17);
    return { s, L: [
      { k: 'zona', a: pol(CX, CY, 128, 200), p: [190, 300] },
      { k: 'pronucF', a: [CX - d - 15, CY], p: [190, 150] },
      { k: 'pronucM', a: [CX + d + 14, CY + 6], p: [540, 230] },
      { k: 'polarBody', a: pol(CX, CY, 112, -62), p: [540, 50] },
    ] };
  },
  hcleave(u) {
    const S = 0.88;
    let list, cap;
    if (u < 0.3) { list = divide(CL.c1, CL.c2, ss(0, 0.28, u)); cap = 'onto_h30'; }
    else if (u < 0.7) {
      list = divide(CL.c2, CL.c4.map((q, i) => ({ ...q, r: i < 2 ? 60 : 68 })), u, [[0.33, 0.48], [0.33, 0.48], [0.52, 0.67], [0.52, 0.67]]);
      cap = 'onto_hd2';
    } else { list = divide(CL.c4, CL.c8, ss(0.72, 0.95, u)); cap = 'onto_hd3'; }
    const sp = spheres(scaleL(list, S), CX, CY + 4);
    const front = sp.pts.slice().sort((a, b) => b.Z - a.Z)[0];
    const s = zona(CX, CY, 136, 120) + sp.svg + `<text x="36" y="40" class="onto-svgnum">${esc(t(cap))}</text>`;
    return { s, L: [
      { k: 'blastomere', a: [front.X + front.R * 0.3, front.Y], p: [550, 150] },
      { k: 'zona', a: pol(CX, CY, 128, 200), p: [190, 300] },
    ] };
  },
  hmorula(u) {
    const e = ss(0, 0.9, u);
    const list = divide(scaleL(CL.c8, 0.88), CL.m16, ss(0, 0.6, u))
      .map((q) => ({ ...q, x: q.x * lerp(1, 0.9, e), y: q.y * lerp(1, 0.9, e), z: q.z * lerp(1, 0.9, e), r: q.r * lerp(1, 1.08, e) }));
    const sp = spheres(list, CX, CY + 4);
    const front = sp.pts.slice().sort((a, b) => b.Z - a.Z)[0];
    return { s: zona(CX, CY, 136, 120) + sp.svg, L: [
      { k: 'blastomere', a: [front.X + front.R * 0.3, front.Y], p: [550, 150] },
      { k: 'zona', a: pol(CX, CY, 128, 200), p: [190, 300] },
    ] };
  },
  hblast(u) {
    const e = ss(0, 0.7, u), R = lerp(66, 108, e), w = lerp(30, 11, e);
    const pts = ellPts(CX, CY, R, R, 160);
    let s = zona(CX, CY, 136, 120, 1 - 0.8 * ss(0.75, 1, u));
    s += circ(CX, CY, R, '#EEF4F7') + sheet(pts, true, 24, w, () => mixP(PAL.cell, PAL.troph, e));
    s += ICM.map(([x, y]) => circ(CX + lerp(x * 0.55, x, e), CY + lerp(y * 0.55 + 30, y, e), 14, 'url(#onto-g-icm)', PAL.icm[1], 1.1)).join('');
    return { s, L: [
      { k: 'embryoblast', a: [CX - 30, CY - 80], p: [190, 80], from: 0.35 },
      { k: 'troph', a: pol(CX, CY, R, -25), p: [540, 110], from: 0.35 },
      { k: 'blastoCavity', a: [CX + 12, CY + 30], p: [540, 260], from: 0.4 },
      { k: 'zona', a: pol(CX, CY, 128, 200), p: [190, 330], to: 0.95 },
    ] };
  },
  himpl(u) {
    const e = ss(0, 0.85, u), R = 90, yb = lerp(122, 236, e), sy = 270, e2 = ss(0.3, 1, u);
    let s = endometrium(sy);
    // синцитиотрофобласт — разрастается в эндометрий
    if (e2 > 0) {
      const outer = [], inner = [];
      for (let a = 8; a <= 172; a += 3) {
        const q = (a - 8) / 164, g = Math.sin(PI * q) ** 0.7, wv = 1 + 0.16 * Math.sin(a * 0.2);
        outer.push(pol(CX, yb, R + 6 + g * (6 + 40 * e2) * wv, a));
        inner.push(pol(CX, yb, R + 4, a));
      }
      s += polyS([...outer, ...inner.reverse()], PAL.syn[0], PAL.syn[1], 1.2);
    }
    s += circ(CX, yb, R, '#EEF4F7') + sheet(ellPts(CX, yb, R, R, 150), true, 26, 12, () => PAL.troph);
    s += ICM.map(([x, y]) => circ(CX + x * 0.95, yb - y * 0.88, 13.5, 'url(#onto-g-icm)', PAL.icm[1], 1.1)).join('');
    return { s, L: [
      { k: 'blastoCavity', a: [CX - 10, yb - 30], p: [190, 60] },
      { k: 'cytotroph', a: pol(CX, yb, R, 200), p: [190, 150] },
      { k: 'embryoblast', a: [CX - 30, yb + 66], p: [190, 238], to: 1.1 },
      { k: 'uterGland', a: [140, 330], p: [190, 410] },
      { k: 'uterEpith', a: [565, sy + 6], p: [555, 228], anchor: 'start' },
      { k: 'syncytio', a: pol(CX, yb, R + 22, 30), p: [560, 330], from: 0.45 },
      { k: 'endometrium', a: [640, 400], p: [560, 420] },
    ] };
  },
  hdisc(u) {
    const e = ss(0, 0.75, u), f = ss(0.45, 1, u), oy = 250, X = 335;
    let s = endometrium(60, true, X);
    s += circ(X, oy, 138, PAL.syn[0], PAL.syn[1], 1.4);
    for (let i = 0; i < 16; i++) { const a = i * 22.5 + 8, [x, y] = pol(X, oy, 126, a); s += ell(x, y, 7, 4.4, '#C9554E', '#8E2F2A', 0.8, a + 90, ` opacity="${F(f)}"`); }
    s += circ(X, oy, 107, '#FCF8F6') + circ(X, oy, 106, 'url(#onto-p-mes)', 'none', 0, ` opacity="${F(0.25 + 0.75 * f)}"`);
    s += sheet(ellPts(X, oy, 112, 112, 160), true, 42, 11, () => PAL.troph);
    // амниотическая полость и желточный мешок
    const am = []; for (let a = 180; a <= 360; a += 6) am.push([X + 66 * Math.cos((a * PI) / 180), oy - 16 + 48 * Math.sin((a * PI) / 180)]);
    const ys = []; for (let a = 0; a <= 180; a += 6) ys.push([X + 66 * Math.cos((a * PI) / 180), oy + 18 + 54 * Math.sin((a * PI) / 180)]);
    s += `<g opacity="${F(f)}">${polyS(am, '#E6F1FC', 'none', 0)}${sheet(am, false, 14, 6, () => PAL.epi, false)}${polyS(ys, '#FFF4D6', 'none', 0)}${sheet(ys, false, 14, 6, () => PAL.hypo, false)}</g>`;
    // эмбриобласт → эпибласт + гипобласт
    for (let i = 0; i < 22; i++) {
      const r0 = 34 * Math.sqrt((i + 0.5) / 22), th = i * 2.4, x0 = X + r0 * Math.cos(th), y0 = oy + r0 * Math.sin(th);
      const epi = i < 11, j = epi ? i : i - 11;
      const x1 = X - 62 + j * 12.4, y1 = epi ? oy - 4 : oy + 13;
      const [fc, sc] = mixP(PAL.icm, epi ? PAL.epi : PAL.hypo, e);
      s += ell(lerp(x0, x1, e), lerp(y0, y1, e), lerp(9, 6.2, e), lerp(9, epi ? 11 : 5.5, e), fc, sc, 1);
    }
    return { s, L: [
      { k: 'amnionCav', a: [X - 20, oy - 40], p: [180, 105], from: 0.5 },
      { k: 'epiblast', a: [X - 50, oy - 6], p: [180, 190], from: 0.5 },
      { k: 'hypoblast', a: [X - 50, oy + 14], p: [180, 262], from: 0.5 },
      { k: 'yolkSac', a: [X - 20, oy + 50], p: [180, 340], from: 0.5 },
      { k: 'embryoblast', a: [X - 20, oy], p: [180, 225], to: 0.45 },
      { k: 'syncytio', a: pol(X, oy, 132, -62), p: [505, 82] },
      { k: 'cytotroph', a: pol(X, oy, 112, -25), p: [505, 160] },
      { k: 'lacunae', a: pol(X, oy, 126, 8 + 22.5), p: [505, 255], from: 0.5 },
      { k: 'extraMeso', a: pol(X, oy, 94, 52), p: [505, 335] },
      { k: 'endometrium', a: [600, 415], p: [505, 418] },
    ] };
  },
  hgastr(u) {
    const dx = 330, dy = 235, e1 = ss(0, 0.4, u), top = lerp(350, 240, e1), ech = ss(0.6, 1, u), mig = ss(0.3, 0.6, u);
    const x0 = 520, cw = 14, n = 26, cx2 = x0 + (n * cw) / 2, ry1 = 132, ry2 = 290;
    let s = `<text x="${dx}" y="28" text-anchor="middle" class="onto-cap">${esc(t('onto_capTop'))}</text>`
      + `<text x="${F(cx2)}" y="28" text-anchor="middle" class="onto-cap">${esc(t('onto_capSec'))}</text>`
      + `<line x1="470" y1="50" x2="470" y2="410" stroke="#D3DBD3" stroke-dasharray="4 4"/>`;
    // диск, вид сверху
    s += ell(dx, dy, 82, 138, PAL.epi[0], PAL.epi[1], 1.6);
    s += ell(dx, dy - 104, 16, 8, PAL.endo[0], PAL.endo[1], 1.2, 0, ' opacity=".95"');
    s += ell(dx, dy + 122, 13, 7, '#E9D7C2', '#8C7A64', 1);
    s += `<text x="${dx}" y="${dy - 146}" text-anchor="middle" class="onto-tiny">${esc(t('onto_cranial'))}</text><text x="${dx}" y="${dy + 156}" text-anchor="middle" class="onto-tiny">${esc(t('onto_caudal'))}</text>`;
    // стрелки миграции клеток
    for (const sg of [-1, 1]) for (const [y0, x1, y1] of [[top + 28, 52, top - 14], [top + 55, 60, top + 46], [336, 50, 342]]) {
      const xs = dx + sg * 8, xe = dx + sg * x1;
      s += `<path d="M${F(xs)} ${F(y0)} Q ${F(dx + sg * x1 * 0.6)} ${F(y0)} ${F(xe)} ${F(y1)}" fill="none" stroke="${PAL.meso[1]}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#onto-arr)" opacity="${F(mig)}"/>`;
    }
    s += `<rect x="${dx - 9}" y="${F(top)}" width="18" height="${F(356 - top)}" rx="9" fill="${PAL.epi[1]}" opacity=".35"/>`
      + `<line x1="${dx}" y1="${F(top + 6)}" x2="${dx}" y2="350" stroke="${PAL.neural[1]}" stroke-width="2.6" stroke-linecap="round"/>`;
    if (ech > 0) s += `<rect x="${dx - 5}" y="${F(lerp(top - 8, dy - 94, ech))}" width="10" height="${F(lerp(0, top - 8 - (dy - 94), ech))}" rx="5" fill="${PAL.chord[0]}" stroke="${PAL.chord[1]}" stroke-width="1.2"/>`;
    s += circ(dx, top - 4, 9 * Math.max(0.2, e1), PAL.neural[0], PAL.neural[1], 1.4);
    // поперечный разрез через первичную полоску
    const r = rng(11);
    for (let i = 0; i < n; i++) {
      const x = x0 + i * cw + cw / 2, dc = Math.abs(x - cx2);
      if (dc < 6) continue;
      const dip = dc < 24 ? 10 : 0;
      const [fc, sc] = mixP(PAL.epi, PAL.ecto, ss(0.6, 1, u));
      s += `<rect x="${F(x - cw / 2 + 0.6)}" y="${F(ry1 + dip)}" width="${F(cw - 1.2)}" height="${F(36 - dip * 0.6)}" rx="3" fill="${fc}" stroke="${sc}" stroke-width=".9"/>`;
      const [f2, s2] = dc < lerp(0, 140, ss(0.35, 1, u)) ? PAL.endo : PAL.hypo;
      s += `<rect x="${F(x - cw / 2 + 0.6)}" y="${ry2}" width="${F(cw - 1.2)}" height="14" rx="3" fill="${f2}" stroke="${s2}" stroke-width=".9"/>`;
    }
    let mA = [cx2 + 90, 232];
    for (let k = 0; k < 26; k++) {
      const fx = x0 + 14 + r() * (n * cw - 28), fy = 194 + r() * 76, d = 0.25 + (k / 26) * 0.5, ek = ss(d, d + 0.22, u), rot = r() * 180;
      if (ek <= 0) continue;
      const mx = lerp(cx2, fx, ek), my = lerp(172, fy, ek);
      if (ek > 0.99 && fx > cx2 + 60 && fx < cx2 + 140) mA = [mx, my];
      s += ell(mx, my, 8.5, 4.8, PAL.meso[0], PAL.meso[1], 1, rot);
    }
    for (const sg of [-1, 1]) s += `<path d="M${F(cx2 + sg * 4)} 172 Q ${F(cx2 + sg * 10)} 212 ${F(cx2 + sg * 46)} 230" fill="none" stroke="${PAL.meso[1]}" stroke-width="2" marker-end="url(#onto-arr)" opacity="${F(mig)}"/>`;
    s += `<path d="M${F(cx2)} 178 L ${F(cx2)} 278" fill="none" stroke="${PAL.endo[1]}" stroke-width="2" marker-end="url(#onto-arry)" opacity="${F(mig)}"/>`;
    return { vb: 900, s, L: [
      { k: 'prechordal', a: [dx - 14, dy - 104], p: [225, 95] },
      { k: 'chordProc', a: [dx - 5, dy - 60], p: [225, 165], from: 0.7 },
      { k: 'primNode', a: [dx - 8, top - 4], p: [225, 240] },
      { k: 'primStreak', a: [dx - 8, 320], p: [225, 325] },
      { k: 'disc', a: [dx + 58, dy - 50], p: [452, 56], anchor: 'end' },
      { k: 'epiblast', a: [x0 + 60, ry1], p: [x0 + 60, 72], anchor: 'middle', to: 0.62 },
      { k: 'ecto', a: [x0 + 60, ry1], p: [x0 + 60, 72], anchor: 'middle', from: 0.62 },
      { k: 'primGroove', a: [cx2, ry1 + 10], p: [cx2 + 95, 72], anchor: 'middle' },
      { k: 'meso', a: mA, p: [cx2 + 120, 360], anchor: 'middle', from: 0.4 },
      { k: 'endo', a: [cx2 - 20, ry2 + 14], p: [cx2 - 50, 360], anchor: 'middle', from: 0.45 },
      { k: 'hypoblast', a: [x0 + n * cw - 8, ry2 + 14], p: [cx2 + 60, 408], anchor: 'middle' },
    ] };
  },
};
const ICM = [[-34, -86], [-11, -95], [12, -95], [35, -86], [-24, -64], [0, -71], [24, -64], [-11, -47], [13, -47]];
function endometrium(sy, plug = false, px = CX) {
  let s = `<rect x="-300" y="${sy}" width="1500" height="${440 - sy}" fill="#F7DAD6"/>`;
  for (const gx of [-40, 70, 150, 590, 660, 760]) {
    const d = `M${gx} ${sy + 8} C ${gx - 14} ${sy + 60}, ${gx + 16} ${sy + 100}, ${gx} ${sy + 150}`;
    s += `<path d="${d}" fill="none" stroke="#E4A9A1" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#FFF3F1" stroke-width="5" stroke-linecap="round"/>`;
  }
  for (const [x, y] of [[230, sy + 120], [510, sy + 140], [40, sy + 60], [700, sy + 90], [300, 420], [430, 430]]) s += circ(x, y, 5, '#D2665E', '#9C3F39', 1);
  for (let x = -297; x < 1200; x += 11) s += `<rect x="${x + 0.5}" y="${sy}" width="10" height="13" rx="2" fill="#EDB7B0" stroke="#C08B85" stroke-width=".7"/>`;
  if (plug) s += ell(px, sy + 6, 34, 12, '#EFD9A6', '#B79A5A', 1.2);
  return s;
}

const SVG_DEFS = `<svg class="onto-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
${['cell', 'icm'].map((k) => `<radialGradient id="onto-g-${k}" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".38" stop-color="${PAL[k][0]}"/><stop offset="1" stop-color="${mix(PAL[k][0], PAL[k][1], 0.5)}"/></radialGradient>`).join('')}
<radialGradient id="onto-g-yolk" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#FCEBB5"/><stop offset="1" stop-color="#E2B95A"/></radialGradient>
<pattern id="onto-p-mes" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#FBE7E3"/><circle cx="2.5" cy="2.5" r="1.4" fill="#DE9488"/><circle cx="7.5" cy="7.5" r="1.1" fill="#DE9488"/></pattern>
<marker id="onto-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${PAL.meso[1]}"/></marker>
<marker id="onto-arry" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${PAL.endo[1]}"/></marker>
</defs></svg>`;

const shortName = (k) => tr(TERMS[k]).replace(/\s*\([^)]*\)/g, '');
function fadeOp(l, u) {
  let op = 1;
  if (l.from != null) op *= ss(l.from - 0.06, l.from + 0.04, u);
  if (l.to != null) op *= 1 - ss(l.to - 0.06, l.to + 0.02, u);
  return op;
}
function labelsSvg(L, numbers) {
  let s = '', n = 0;
  for (const l of L) {
    if (l.op <= 0.02) continue;
    n++;
    const [ax, ay] = l.a, [px, py] = l.p;
    const an = l.anchor || (px < ax ? 'end' : 'start');
    s += `<g opacity="${F(l.op)}"><line x1="${F(ax)}" y1="${F(ay)}" x2="${F(px)}" y2="${F(py)}" class="onto-lead"/>${circ(ax, ay, 2.6, '#26332F')}`;
    if (numbers) s += `${circ(px, py, 13, '#1C2A26')}<text x="${F(px)}" y="${F(py + 5)}" text-anchor="middle" class="onto-numlbl">${l.n}</text>`;
    else {
      const ox = an === 'end' ? -6 : an === 'start' ? 6 : 0, oy = an === 'middle' ? (py < ay ? -6 : 16) : 5;
      s += `<text x="${F(px + ox)}" y="${F(py + oy)}" text-anchor="${an}" class="onto-lbl">${esc(shortName(l.k))}</text>`;
    }
    s += '</g>';
  }
  return s;
}

/* =====================================================================================
   Подвкладка 1: стадии
   ===================================================================================== */
function buildStages(pane) {
  const st = { model: 'lancelet', pos: 0, playing: false, stopAt: null, last: 0, legendKey: '' };
  const list = () => (st.model === 'lancelet' ? LANCELET : HUMAN);
  const maxPos = () => list().length - 0.25;
  pane.innerHTML = `<div class="layout-2 onto-stages">
    <section class="bench light onto-bench">
      <div class="onto-top">
        <div class="onto-seg" role="group" data-i18n-aria="onto_modelAria">
          <button data-m="lancelet"></button><button data-m="human"></button>
        </div>
        <span class="onto-view muted"></span>
      </div>
      <div class="onto-stage"><svg role="img"></svg></div>
      <p class="onto-schem muted"></p>
      <div class="onto-ctrl">
        <button class="ghost-btn onto-prev"></button>
        <button class="primary onto-play"></button>
        <button class="ghost-btn onto-nextb"></button>
        <input type="range" class="onto-range" min="0" step="0.005">
      </div>
      <div class="onto-chips" role="list"></div>
    </section>
    <aside class="panel onto-panel" aria-live="polite"></aside>
  </div>`;
  const svg = pane.querySelector('svg'), stageEl = pane.querySelector('.onto-stage'), panel = pane.querySelector('.onto-panel'), range = pane.querySelector('.onto-range');
  const playB = pane.querySelector('.onto-play'), chips = pane.querySelector('.onto-chips');
  pane.querySelectorAll('.onto-seg button').forEach((b) => b.addEventListener('click', () => setModel(b.dataset.m)));
  pane.querySelector('.onto-prev').addEventListener('click', () => go(Math.floor(st.pos) - 1));
  pane.querySelector('.onto-nextb').addEventListener('click', () => go(Math.floor(st.pos) + 1));
  playB.addEventListener('click', () => {
    if (st.playing) { st.playing = false; } else {
      if (st.pos >= maxPos() - 0.01) st.pos = 0;
      st.playing = true; st.stopAt = null; kick();
    }
    labels();
  });
  range.addEventListener('input', () => { st.playing = false; st.pos = +range.value; render(); labels(); });

  function setModel(m) { st.model = m; st.pos = 0; st.playing = false; relang(); go(0); }
  function go(i) {
    const n = list().length; i = clamp(i, 0, n - 1);
    st.pos = i; st.stopAt = i + 0.75; st.playing = true; kick();
  }
  function buildChips() {
    chips.innerHTML = list().map((s, i) => `<button role="listitem" data-i="${i}"><span class="num">${i + 1}</span> ${esc(tr(s))}</button>`).join('');
    chips.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => go(+b.dataset.i)));
  }
  let raf = 0;
  function kick() { if (!raf) { st.last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = 0;
    const dt = Math.min(0.1, (now - st.last) / 1000); st.last = now;
    if (!svg.isConnected || svg.getBoundingClientRect().width === 0) { st.playing = false; labels(); return; }
    if (st.playing) {
      st.pos += dt / 3.2;
      const lim = st.stopAt ?? maxPos();
      if (st.pos >= lim) { st.pos = lim; st.playing = false; st.stopAt = null; labels(); }
    }
    render();
    if (st.playing) raf = requestAnimationFrame(tick);
  }
  function labels() {
    playB.textContent = st.playing ? t('onto_pause') : t('onto_play');
  }
  let lastStage = -1, lastModel = '';
  function render() {
    const L = list(), i = clamp(Math.floor(st.pos), 0, L.length - 1), u = clamp((st.pos - i) / 0.75, 0, 1);
    const stg = L[i];
    const fn = (st.model === 'lancelet' ? DRAW : HD)[stg.id];
    let out;
    try { out = fn(u); } catch (e) { console.error(e); return; }
    const vb = out.vb || 720;
    const numbers = svg.clientWidth > 0 && svg.clientWidth < 600;
    // на телефоне подписи заменяются номерами, а схема обрезается по краям — так она крупнее
    const crop = numbers && vb === 720;
    svg.setAttribute('viewBox', crop ? '115 0 490 440' : `0 0 ${vb} 440`);
    stageEl.classList.toggle('crop', crop);
    let n = 0;
    out.L.forEach((l) => {
      l.op = fadeOp(l, u); if (l.op > 0.02) l.n = ++n;
      if (crop) l.p = [clamp(l.p[0], 132, 580), clamp(l.p[1], 16, 424)];
    });
    svg.innerHTML = out.s + labelsSvg(out.L, numbers);
    range.max = String(maxPos()); range.value = String(st.pos);
    if (i !== lastStage || st.model !== lastModel) { lastStage = i; lastModel = st.model; panelInfo(); }
    const vis = out.L.filter((l) => l.op > 0.02);
    const key = lang + vis.map((l) => l.k).join(',') + numbers;
    if (key !== st.legendKey) { st.legendKey = key; legend(vis, numbers); }
  }
  function panelInfo() {
    const L = list(), i = clamp(Math.floor(st.pos), 0, L.length - 1), s = L[i];
    const other = lang === 'en' ? s.ru : s.en;
    chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', String(+b.dataset.i === i)));
    chips.querySelector(`[data-i="${i}"]`)?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    pane.querySelector('.onto-view').textContent = `${t('onto_stageN', { n: i + 1, N: L.length })} · ${tr(s.view)}`;
    svg.setAttribute('aria-label', `${t('onto_svgAria')}: ${tr(s)}`);
    panel.innerHTML = `<div class="onto-head">
        <div class="muted">${esc(st.model === 'lancelet' ? t('onto_lancelet') : t('onto_human'))} · ${esc(t('onto_stageN', { n: i + 1, N: L.length }))}</div>
        <h2>${esc(tr(s))}</h2>
        ${s.la ? `<div class="la onto-la">${esc(s.la)}</div>` : ''}
        <div class="muted">${esc(other)}</div>
        ${s.day ? `<div class="onto-day"><span>${esc(t('onto_timing'))}:</span> <b>${esc(tr(s.day))}</b></div>` : ''}
      </div>
      <h3 class="h">${esc(t('onto_events'))}</h3>
      <ul class="onto-ev">${(lang === 'en' ? s.ev.en : s.ev.ru).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3 class="h">${esc(t('onto_layersH'))}</h3>
      <ul class="onto-sw">${s.layers.map((k) => `<li><i class="sw" style="background:${LAYERS[k].color}"></i><span>${esc(tr(LAYERS[k]))}${LAYERS[k].la ? ` <span class="la">${esc(LAYERS[k].la)}</span>` : ''}</span></li>`).join('')}</ul>
      <h3 class="h">${esc(t('onto_legend'))}</h3>
      <ol class="onto-legend"></ol>
      <p class="muted onto-colors">${esc(t('onto_colors'))}</p>`;
    st.legendKey = '';
  }
  function legend(vis, numbers) {
    const ol = panel.querySelector('.onto-legend'); if (!ol) return;
    ol.classList.toggle('nums', numbers);
    ol.innerHTML = vis.map((l) => `<li><span class="onto-n num">${l.n}</span><span>${esc(tr(TERMS[l.k]))}${TERMS[l.k].la ? ` — <span class="la">${esc(TERMS[l.k].la)}</span>` : ''}</span></li>`).join('');
  }
  function relang() {
    pane.querySelectorAll('.onto-seg button').forEach((b) => { b.textContent = t(b.dataset.m === 'lancelet' ? 'onto_lancelet' : 'onto_human'); b.setAttribute('aria-pressed', String(b.dataset.m === st.model)); });
    pane.querySelector('.onto-seg').setAttribute('aria-label', t('onto_modelAria'));
    pane.querySelector('.onto-prev').textContent = t('onto_prev'); pane.querySelector('.onto-prev').setAttribute('aria-label', t('onto_prevAria'));
    pane.querySelector('.onto-nextb').textContent = t('onto_next'); pane.querySelector('.onto-nextb').setAttribute('aria-label', t('onto_nextAria'));
    range.setAttribute('aria-label', t('onto_slider'));
    pane.querySelector('.onto-schem').textContent = t('schematic');
    buildChips(); labels(); lastStage = -1; render();
  }
  onLang(relang);
  new ResizeObserver(() => { st.legendKey = ''; render(); }).observe(svg);
  relang();
  return { show() { render(); }, _set(m, pos) { if (m !== st.model) { st.model = m; relang(); } st.playing = false; st.pos = pos; render(); }, _st: st };
}

/* =====================================================================================
   Подвкладка 2: сортировка производных
   ===================================================================================== */
function buildSort(pane) {
  const st = { cards: [], place: {}, sel: null, checked: false };
  pane.innerHTML = `<div class="layout-1"><div class="sheet onto-sortsheet">
    <p class="task onto-task"></p>
    <div class="onto-sort">
      <section class="onto-pool card" data-z="">
        <div class="onto-poolhead"><span class="h onto-poolh"></span><span class="muted onto-left"></span></div>
        <div class="onto-cards onto-poolcards"></div>
      </section>
      <div class="onto-zones">${['ecto', 'meso', 'endo'].map((z) => `<section class="onto-zone z-${z}" data-z="${z}">
        <button class="onto-zh" data-z="${z}"><b></b> <i class="la"></i></button><div class="onto-cards"></div></section>`).join('')}</div>
    </div>
    <div class="row onto-actions"><button class="primary onto-check"></button><button class="ghost-btn onto-new"></button></div>
    <div class="onto-res"></div>
    <div class="onto-putbar" hidden><span class="onto-putl"></span>
      ${['ecto', 'meso', 'endo'].map((z) => `<button data-z="${z}" class="z-${z}"></button>`).join('')}<button data-z="" class="onto-putpool"></button></div>
  </div></div>`;
  const poolC = pane.querySelector('.onto-poolcards'), bar = pane.querySelector('.onto-putbar'), res = pane.querySelector('.onto-res');
  pane.querySelector('.onto-check').addEventListener('click', check);
  pane.querySelector('.onto-new').addEventListener('click', () => { newSet(); });
  pane.querySelectorAll('.onto-zone, .onto-pool').forEach((z) => z.addEventListener('click', (ev) => {
    if (ev.target.closest('.onto-card')) return;
    if (st.sel) move(st.sel, z.dataset.z || null);
  }));
  bar.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { if (st.sel) move(st.sel, b.dataset.z || null); }));

  function newSet() {
    const pick = (l) => shuffle(DERIV.filter((d) => d.layer === l)).slice(0, SORT_ROUND / 3);
    st.cards = shuffle([...pick('ecto'), ...pick('meso'), ...pick('endo')]);
    st.place = {}; st.sel = null; st.checked = false; res.innerHTML = ''; draw();
  }
  function move(id, z) {
    st.place[id] = z; st.sel = null;
    if (st.checked) { st.checked = false; res.innerHTML = ''; }
    draw();
  }
  function cardHtml(d) {
    const z = st.place[d.id];
    let cls = 'onto-card';
    if (st.sel === d.id) cls += ' sel';
    if (st.checked && z) cls += z === d.layer ? ' right' : ' wrong';
    const badge = st.checked && d.tricky ? `<span class="onto-badge">${esc(t('onto_tricky'))}</span>` : '';
    return `<button class="${cls}" data-id="${d.id}" aria-pressed="${st.sel === d.id}">${esc(tr(d))}${badge}</button>`;
  }
  function draw() {
    const left = st.cards.filter((d) => !st.place[d.id]);
    poolC.innerHTML = left.length ? left.map(cardHtml).join('') : `<p class="muted onto-empty">${esc(t('onto_poolEmpty'))}</p>`;
    pane.querySelector('.onto-left').textContent = t('onto_left', { n: left.length });
    pane.querySelectorAll('.onto-zone').forEach((zEl) => {
      const z = zEl.dataset.z, inZ = st.cards.filter((d) => st.place[d.id] === z);
      zEl.querySelector('.onto-cards').innerHTML = inZ.length ? inZ.map(cardHtml).join('') : `<p class="muted onto-empty">${esc(t('onto_zoneEmpty'))}</p>`;
      zEl.classList.toggle('target', !!st.sel);
    });
    pane.querySelectorAll('.onto-card').forEach((b) => {
      b.addEventListener('click', () => { st.sel = st.sel === b.dataset.id ? null : b.dataset.id; draw(); });
      b.addEventListener('pointerdown', (ev) => startDrag(ev, b));
    });
    bar.hidden = !st.sel;
    if (st.sel) {
      const d = st.cards.find((x) => x.id === st.sel);
      bar.querySelector('.onto-putl').textContent = lang === 'en' ? `${t('onto_putTo')} “${tr(d)}”` : `${t('onto_putTo')} «${tr(d)}»`;
      bar.querySelector('.onto-putpool').hidden = !st.place[st.sel];
    }
    if (st.checked) showResult();
  }
  // перетаскивание мышью (на сенсорном экране — нажатие карточки, затем столбца)
  function startDrag(ev, b) {
    if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
    const sx = ev.clientX, sy = ev.clientY; let ghost = null;
    const mv = (e) => {
      if (!ghost && Math.hypot(e.clientX - sx, e.clientY - sy) < 6) return;
      if (!ghost) { ghost = b.cloneNode(true); ghost.className = 'onto-card onto-ghost'; document.body.append(ghost); }
      ghost.style.left = `${e.clientX + 8}px`; ghost.style.top = `${e.clientY + 8}px`;
      pane.querySelectorAll('.onto-zone, .onto-pool').forEach((z) => z.classList.toggle('over', z.contains(document.elementFromPoint(e.clientX, e.clientY))));
    };
    const up = (e) => {
      removeEventListener('pointermove', mv); removeEventListener('pointerup', up);
      if (!ghost) return;
      ghost.remove();
      const z = document.elementFromPoint(e.clientX, e.clientY)?.closest('.onto-zone, .onto-pool');
      pane.querySelectorAll('.over').forEach((x) => x.classList.remove('over'));
      if (z && pane.contains(z)) move(b.dataset.id, z.dataset.z || null);
    };
    addEventListener('pointermove', mv); addEventListener('pointerup', up);
  }
  function check() {
    const left = st.cards.filter((d) => !st.place[d.id]).length;
    if (left) { res.innerHTML = `<div class="result bad"><h3>${esc(t('onto_needAll', { n: left }))}</h3></div>`; return; }
    st.checked = true; st.sel = null; draw();
  }
  function showResult() {
    const ok = st.cards.filter((d) => st.place[d.id] === d.layer), bad = st.cards.filter((d) => st.place[d.id] !== d.layer);
    const tricky = st.cards.filter((d) => d.tricky && st.place[d.id] === d.layer);
    const li = (d) => `<li><b>${esc(tr(d))}</b> — ${esc(t('onto_correctIs', { x: tr(LAYERS[d.layer]) }))}. ${esc(tr(d, 'note'))}</li>`;
    res.innerHTML = `<div class="result ${bad.length ? 'bad' : 'ok'}"><h3>${esc(t('onto_sortRes', { ok: ok.length, n: st.cards.length }))}. ${esc(bad.length ? t('onto_sortBad') : t('onto_sortOk'))}</h3>
      ${bad.length ? `<div class="h">${esc(t('onto_mistakes'))}</div><ul>${bad.map(li).join('')}</ul>` : ''}
      ${tricky.length ? `<div class="h">${esc(t('onto_trickyH'))}</div><ul>${tricky.map(li).join('')}</ul>` : ''}</div>`;
  }
  function relang() {
    pane.querySelector('.onto-task').textContent = t('onto_sortTask');
    pane.querySelector('.onto-poolh').textContent = t('onto_pool');
    pane.querySelectorAll('.onto-zh').forEach((b) => { const L = LAYERS[b.dataset.z]; b.querySelector('b').textContent = tr(L); b.querySelector('i').textContent = L.la; });
    bar.querySelectorAll('button').forEach((b) => { b.textContent = b.dataset.z ? tr(LAYERS[b.dataset.z]) : t('onto_toPool'); });
    pane.querySelector('.onto-check').textContent = t('check');
    pane.querySelector('.onto-new').textContent = t('onto_newSet');
    if (!st.checked && res.innerHTML) res.innerHTML = '';
    draw();
  }
  onLang(relang);
  newSet(); relang();
  return { show() {}, _st: st };
}

/* =====================================================================================
   Подвкладка 3: типы яйцеклеток, дробление, критические периоды — тест
   ===================================================================================== */
function eggSvg(id) {
  const c = 100, cy = 100;
  let s = '';
  const dots = (R, filter, scale = 1, col = '#CFA765') => YOLK.concat(YOLK.map(([x, y, r]) => [-y * 0.9, x * 0.9, r])).filter(([x, y]) => filter(x, y))
    .map(([x, y, r]) => circ(c + x * R, cy + y * R, r * scale, col, 'none', 1, ' opacity=".9"')).join('');
  if (id === 'iso') s = circ(c, cy, 80, 'url(#onto-g-cell)', PAL.cell[1], 1.6) + dots(76, () => true, 0.9) + nucleus(c, cy, 15);
  else if (id === 'aleci') s = zona(c, cy, 94, 84) + circ(c, cy, 76, 'url(#onto-g-cell)', PAL.cell[1], 1.6) + nucleus(c, cy, 15);
  else if (id === 'meso') {
    s = circ(c, cy, 82, 'url(#onto-g-cell)', PAL.cell[1], 1.6)
      + `<path d="M${c - 82} ${cy} A82 82 0 0 0 ${c + 82} ${cy} Q ${c} ${cy - 22} ${c - 82} ${cy}Z" fill="#EBCB86" opacity=".75"/>`
      + dots(78, (x, y) => y > -0.05, 1.5, '#C29445') + nucleus(c, cy - 44, 14);
  } else if (id === 'poly') {
    s = circ(c, cy + 6, 84, 'url(#onto-g-yolk)', '#A98432', 1.6);
    for (const r of [64, 44, 24]) s += circ(c, cy + 6, r, 'none', '#D6AE52', 1.2, ' opacity=".8"');
    s += `<path d="M${c - 3} ${cy - 76} Q ${c} ${cy - 30} ${c + 3} ${cy - 76}" fill="none" stroke="#F6E8C2" stroke-width="5"/>`;
    s += ell(c, cy - 76, 28, 8, '#FFF6EA', PAL.cell[1], 1.3) + circ(c, cy - 77, 4.2, '#7E5E3C');
  } else if (id === 'centro') {
    s = ell(c, cy, 92, 54, PAL.cell[0], PAL.cell[1], 1.6) + ell(c, cy, 84, 46, 'url(#onto-g-yolk)', 'none');
    s += dots(40, () => true, 0.8, '#C9A04B').replace(/cy="([\d.]+)"/g, (m, v) => `cy="${F(cy + (v - cy) * 0.95)}"`);
    for (const a of [0, 60, 120, 180, 240, 300]) { const [x, y] = [c + Math.cos((a * PI) / 180) * 30, cy + Math.sin((a * PI) / 180) * 16]; s += `<line x1="${c}" y1="${cy}" x2="${F(x)}" y2="${F(y)}" stroke="${PAL.cell[0]}" stroke-width="3"/>`; }
    s += circ(c, cy, 17, PAL.cell[0]) + nucleus(c, cy, 11);
  }
  return `<svg viewBox="0 0 200 200" class="onto-egg" role="img" aria-label="${esc(t('onto_eggPic'))}">${s}</svg>`;
}
function cleaveSvg(cl) {
  let s = '';
  if (cl === 'holoEqual') s = spheres(scaleL(CL.c8.map((q) => ({ ...q, r: 50 })), 0.62), 100, 82).svg;
  else if (cl === 'holoAsync') s = zona(100, 82, 74, 66) + spheres(scaleL([{ x: -50, y: 0, z: 0, r: 76 }, { x: 40, y: 30, z: -10, r: 60 }, { x: 40, y: -30, z: 10, r: 60 }], 0.62), 100, 82, 1, 0.2, 0.2).svg;
  else if (cl === 'holoUnequal') s = spheres(scaleL(CL.c8.map((q) => (q.y > 0 ? { ...q, y: 62, r: 36 } : { ...q, y: -24, r: 64 })), 0.62), 100, 82).svg;
  else if (cl === 'discoidal') {
    s = circ(100, 96, 66, 'url(#onto-g-yolk)', '#A98432', 1.4);
    // бластодиск — пласт клеток на анимальном полюсе, желток не дробится
    for (let i = -4; i <= 4; i++) s += `<rect x="${F(100 + i * 12 - 6)}" y="${F(32 + i * i * 0.9)}" width="12" height="12" rx="2.5" fill="${PAL.cell[0]}" stroke="${PAL.cell[1]}"/>`;
    for (let i = -3; i <= 3; i++) s += `<rect x="${F(100 + i * 12 - 6)}" y="${F(21 + i * i * 0.9)}" width="12" height="12" rx="2.5" fill="${PAL.cell[0]}" stroke="${PAL.cell[1]}"/>`;
  } else if (cl === 'superficial') {
    s = ell(100, 82, 86, 52, 'url(#onto-g-yolk)', '#A98432', 1.4);
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * 2 * PI, x = 100 + 80 * Math.cos(a), y = 82 + 46 * Math.sin(a);
      s += ell(x, y, 6.4, 4.6, PAL.cell[0], PAL.cell[1], 1, (Math.atan2(46 * Math.cos(a), -80 * Math.sin(a)) * 180) / PI) + circ(x, y, 1.6, '#7E5E3C');
    }
  }
  return `<svg viewBox="0 0 200 165" class="onto-cl" role="img" aria-label="${esc(t('onto_cleavePic'))}">${s}</svg>`;
}

function buildQuiz(pane) {
  const st = { queue: [], cur: null, order: [], answered: null, ok: 0, done: 0, wrongIds: new Set(), total: QUIZ.length, n: 0, finished: false };
  pane.innerHTML = `<div class="layout-1"><div class="sheet onto-quizsheet">
    <details class="onto-ref card"><summary></summary><div class="onto-eggs"></div></details>
    <div class="card onto-q"></div>
  </div></div>`;
  const box = pane.querySelector('.onto-q');
  function restart() {
    st.queue = shuffle(QUIZ.map((q) => ({ id: q.id, rep: false }))); st.ok = 0; st.done = 0; st.n = 0; st.wrongIds = new Set(); st.finished = false;
    nextQ();
  }
  function nextQ() {
    st.answered = null;
    st.cur = st.queue.shift() || null;
    if (!st.cur) { st.finished = true; drawQ(); return; }
    st.n++;
    const q = QUIZ.find((x) => x.id === st.cur.id);
    st.order = shuffle(q.o.map((_, i) => i));
    drawQ();
  }
  function answer(i) {
    if (st.answered != null) return;
    st.answered = i;
    const right = i === 0;
    if (!st.cur.rep) { st.done++; if (right) st.ok++; }
    if (!right) st.queue.push({ id: st.cur.id, rep: true });
    drawQ();
    box.querySelector('.onto-qnext')?.focus();
  }
  function drawQ() {
    if (st.finished) {
      box.innerHTML = `<div class="q-score">${scoreText(st.ok, st.done)}</div><div class="result ok"><h3>${esc(t('onto_done'))}</h3>
        <p>${esc(t('onto_doneTxt', { ok: st.ok, n: st.total }))}</p></div><div class="row" style="margin-top:12px"><button class="primary onto-restart">${esc(t('onto_restart'))}</button></div>`;
      box.querySelector('.onto-restart').addEventListener('click', restart);
      return;
    }
    const q = QUIZ.find((x) => x.id === st.cur.id), a = st.answered;
    const remaining = st.queue.length + 1;
    box.innerHTML = `<div class="onto-qtop"><div class="q-score">${scoreText(st.ok, st.done)}</div>
        <div class="muted num">${esc(t('onto_qN', { n: st.n, N: st.n + remaining - 1 }))}</div></div>
      ${st.cur.rep ? `<div class="onto-rep">${esc(t('onto_repeat'))}</div>` : ''}
      ${q.pic ? `<figure class="onto-qpic">${eggSvg(q.pic)}<figcaption class="muted">${esc(t('schematic'))}</figcaption></figure>` : ''}
      <p class="onto-qtext">${esc(tr(q.q))}</p>
      <div class="opts">${st.order.map((i) => {
        let cls = '';
        if (a != null) { if (i === 0) cls = 'right'; else if (i === a) cls = 'wrong'; }
        return `<button data-i="${i}" class="${cls}" ${a != null ? 'disabled' : ''}>${esc(tr(q.o[i]))}</button>`;
      }).join('')}</div>
      ${a != null ? `<div class="result ${a === 0 ? 'ok' : 'bad'}"><h3>${esc(a === 0 ? t('right') : t('wrong'))}</h3><p>${esc(tr(q.ex))}</p></div>
        <div class="row" style="margin-top:12px"><button class="primary onto-qnext">${esc(t('next'))}</button></div>` : ''}`;
    box.querySelectorAll('.opts button').forEach((b) => b.addEventListener('click', () => answer(+b.dataset.i)));
    box.querySelector('.onto-qnext')?.addEventListener('click', nextQ);
  }
  function drawRef() {
    pane.querySelector('.onto-ref summary').textContent = t('onto_ref');
    pane.querySelector('.onto-eggs').innerHTML = EGGS.map((e) => `<article class="onto-egcard">
      <div class="onto-pics">${eggSvg(e.id)}<span class="onto-arrow" aria-hidden="true">→</span>${cleaveSvg(e.cl)}</div>
      <h4>${esc(tr(e))}</h4>
      <dl><dt>${esc(t('onto_yolk'))}</dt><dd>${esc(tr(e.yolk))}</dd><dt>${esc(t('onto_examples'))}</dt><dd>${esc(tr(e.ex))}</dd>
      <dt>${esc(t('onto_cleavage'))}</dt><dd><b>${esc(tr(CLEAV[e.cl]))}</b></dd></dl></article>`).join('')
      + `<p class="muted onto-refnote">${esc(t('schematic'))} ${esc(t('onto_quizTask'))}</p>`;
  }
  onLang(() => { drawRef(); drawQ(); });
  drawRef(); restart();
  return { show() {}, _st: st };
}

/* ===================================================================================== */
let tabs, panes = {}, built = {};
const BUILD = { stages: buildStages, layers: buildSort, quiz: buildQuiz };
export default {
  id: 'onto',
  init(root) {
    root.classList.add('onto');
    root.insertAdjacentHTML('beforeend', SVG_DEFS);
    tabs = subTabs(root, 'onto', [{ id: 'stages', key: 'onto_t_stages' }, { id: 'layers', key: 'onto_t_layers' }, { id: 'quiz', key: 'onto_t_quiz' }], (id) => {
      for (const k of Object.keys(BUILD)) {
        if (!panes[k]) { panes[k] = document.createElement('div'); panes[k].className = `onto-pane onto-pane-${k}`; root.append(panes[k]); }
        panes[k].hidden = k !== id;
      }
      if (!built[id]) built[id] = BUILD[id](panes[id]);
      built[id].show();
    });
    window.__onto = { built, h };
  },
  show(sub) { tabs.select(sub || tabs.current || 'stages'); },
};
