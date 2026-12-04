// Раздел «Деление»: митоз в корешке лука (виртуальный препарат), митоз и мейоз по шагам с тестами.
// Содержание (тексты, формулы, признаки фаз) — в js/data/division.js (ПРОВЕРИТЬ ПРЕПОДАВАТЕЛЮ).
import { addStrings, t, tr, onLang, shuffle, esc, lang } from '../i18n.js';
import { subTabs, scoreText } from '../ui.js';
import { createScope } from '../microscope.js';
import { ONION_PHASES, ONION, MITOSIS, MITOSIS_ORDER, MEIOSIS, FORMULAS, TF } from '../data/division.js';

addStrings({
  dv_tab_onion: 'Митоз в корешке лука', dv_tab_mitosis: 'Митоз по шагам', dv_tab_meiosis: 'Мейоз по шагам',
  dv_slide: 'Препарат', dv_slideName: 'Кончик корня лука (<i>Allium cepa</i>), продольный срез, окраска ацетокармином.',
  dv_task: 'Задание', dv_m_find: 'Найди фазу', dv_m_mi: 'Митотический индекс',
  dv_legend: 'Признаки фаз',
  dv_zones: 'Справа — корневой чехлик, за ним зона деления (меристема), левее — зона растяжения с длинными клетками.',
  dv_find_task: 'Найдите клетку в фазе <b>{phase}</b> и щёлкните по ней.',
  dv_find_hint: 'Больше всего делящихся клеток в меристеме — рядом с корневым чехликом. Осмотрите препарат при ×10, затем перейдите на ×40 (или ×100 с маслом) и наведите резкость микровинтом.',
  dv_find_now: 'Найдите:', dv_find_ok: 'Верно: это {phase}.', dv_find_bad: 'Нет: это {phase}.',
  dv_find_need: 'Нужно было найти: {phase}.', dv_find_miss: 'Щёлкните точно по клетке препарата.',
  dv_find_cap: 'Это клетка корневого чехлика — здесь клетки не делятся.',
  dv_find_elong: 'Это зона растяжения: клетки длинные, вакуолизированные и почти не делятся.',
  dv_next_task: 'Следующее задание', dv_clickCell: 'Щёлкните по клетке в поле зрения.',
  dv_mi_task: 'Подсчитайте митотический индекс (МИ) в одном поле зрения при объективе ×40.',
  dv_mi_steps: '<li>Включите ×40 и выберите поле в зоне деления.</li><li>Нажмите «Начать подсчёт» — поле будет обведено золотым кругом.</li><li>Щёлкните по каждой делящейся клетке (профаза, метафаза, анафаза, телофаза) внутри круга; повторный щелчок снимает отметку.</li><li>Нажмите «Проверить».</li>',
  dv_mi_start: 'Начать подсчёт в этом поле', dv_mi_other: 'Выбрать другое поле',
  dv_mi_need40: 'Для подсчёта переключитесь на объектив ×40.',
  dv_mi_counting: 'Всего клеток в круге (считает программа): <b>{n}</b><br>Отмечено вами делящихся: <b>{m}</b>',
  dv_mi_rule: 'Клетка считается, если её центр внутри круга.',
  dv_mi_formula: 'МИ = (П + М + А + Т) / N × 100 %',
  dv_mi_yours: 'Ваш МИ', dv_mi_true: 'Истинный МИ',
  dv_mi_ok: 'Верно: расхождение не больше {tol} процентных пунктов.', dv_mi_bad: 'Расхождение больше {tol} процентных пунктов — пересчитайте.',
  dv_mi_detail: 'В этом поле N = {n}: профаза {p}, метафаза {m}, анафаза {a}, телофаза {t}, интерфаза {i}.',
  dv_mi_marks: 'Отмечено верно: {ok}; лишние (интерфаза): {fp}; пропущено: {miss}.',
  dv_mi_colors: 'Зелёный круг — верная отметка, красный — лишняя, жёлтый — пропущенная делящаяся клетка.',
  dv_mi_about: 'Митотический индекс — доля делящихся клеток среди всех клеток ткани (в процентах). Он отражает пролиферативную активность: в меристеме корня высокий, в зоне растяжения близок к нулю. П, М, А, Т — число клеток в профазе, метафазе, анафазе и телофазе; N — всего клеток.',
  dv_mi_outside: 'Эта клетка вне круга подсчёта.',
  dv_v_watch: 'Просмотр', dv_v_order: 'Расставь по порядку', dv_v_name: 'Назови стадию', dv_v_tf: 'Мейоз и митоз: верно ли?',
  dv_play: '▶ Пуск', dv_pause: '❚❚ Пауза', dv_prev: '◀ Назад', dv_next: 'Вперёд ▶', dv_restart: '⟲ Сначала',
  dv_stages: 'Все стадии', dv_formula: 'Формула', dv_events: 'Что происходит',
  dv_cellMit: 'Животная клетка, 2n = 4.',
  dv_chrLegend: '<span class="dv-sw" style="--c:#D9534F"></span><span class="dv-sw" style="--c:#3E7CC9"></span> длинная пара гомологов · <span class="dv-sw" style="--c:#E39B32"></span><span class="dv-sw" style="--c:#3A9E74"></span> короткая пара. Тёплый цвет — хромосома от матери, холодный — от отца.',
  dv_fnote: 'n — число хромосом в гаплоидном наборе, c — количество ДНК (хроматид) в гаплоидном наборе.',
  dv_order_task: 'Нажимайте на рисунки в том порядке, в котором идут стадии митоза, начиная с интерфазы (G2). Повторное нажатие снимает номер.',
  dv_order_ok: 'Все стадии на своих местах!', dv_order_bad: 'Есть ошибки. На карточках показан правильный номер.',
  dv_order_left: 'Осталось расставить: {n}',
  dv_name_task: 'Какая стадия изображена и каков набор хромосом и ДНК в клетке?',
  dv_name_stage: 'Стадия', dv_name_formula: 'Формула (n, c)',
  dv_tf_task: 'Верно или неверно? Отличия мейоза от митоза.',
  dv_true: 'Верно', dv_false: 'Неверно', dv_tf_done: 'Итог: {ok} из {n}.',
  dv_cmpMit: 'Митоз: 1 клетка 2n → 2 клетки 2n2c, генетически одинаковые',
  dv_cmpMei: 'Мейоз: 1 клетка 2n → 4 клетки n1c, генетически разные',
  dv_correct: 'правильно: {x}',
}, {
  dv_tab_onion: 'Mitosis in onion root tip', dv_tab_mitosis: 'Mitosis step by step', dv_tab_meiosis: 'Meiosis step by step',
  dv_slide: 'Slide', dv_slideName: 'Onion root tip (<i>Allium cepa</i>), longitudinal section, acetocarmine stain.',
  dv_task: 'Task', dv_m_find: 'Find the phase', dv_m_mi: 'Mitotic index',
  dv_legend: 'Features of the phases',
  dv_zones: 'On the right is the root cap, behind it the zone of cell division (meristem), further left the elongation zone with long cells.',
  dv_find_task: 'Find a cell in <b>{phase}</b> and click it.',
  dv_find_hint: 'Most dividing cells are in the meristem, next to the root cap. Survey the slide at ×10, then switch to ×40 (or ×100 with oil) and focus with the fine focus.',
  dv_find_now: 'Find:', dv_find_ok: 'Correct: this is {phase}.', dv_find_bad: 'No: this is {phase}.',
  dv_find_need: 'You had to find: {phase}.', dv_find_miss: 'Click exactly on a cell of the slide.',
  dv_find_cap: 'This is a root cap cell — cells do not divide here.',
  dv_find_elong: 'This is the elongation zone: the cells are long, vacuolated and almost never divide.',
  dv_next_task: 'Next task', dv_clickCell: 'Click a cell in the field of view.',
  dv_mi_task: 'Count the mitotic index (MI) in one field of view with the ×40 objective.',
  dv_mi_steps: '<li>Switch to ×40 and choose a field in the division zone.</li><li>Press “Start counting” — the field will be outlined with a gold circle.</li><li>Click every dividing cell (prophase, metaphase, anaphase, telophase) inside the circle; a second click removes the mark.</li><li>Press “Check”.</li>',
  dv_mi_start: 'Start counting in this field', dv_mi_other: 'Choose another field',
  dv_mi_need40: 'Switch to the ×40 objective to count.',
  dv_mi_counting: 'Cells inside the circle (counted by the program): <b>{n}</b><br>Dividing cells you marked: <b>{m}</b>',
  dv_mi_rule: 'A cell is counted if its centre lies inside the circle.',
  dv_mi_formula: 'MI = (P + M + A + T) / N × 100%',
  dv_mi_yours: 'Your MI', dv_mi_true: 'True MI',
  dv_mi_ok: 'Correct: the difference is within {tol} percentage points.', dv_mi_bad: 'The difference exceeds {tol} percentage points — count again.',
  dv_mi_detail: 'In this field N = {n}: prophase {p}, metaphase {m}, anaphase {a}, telophase {t}, interphase {i}.',
  dv_mi_marks: 'Correct marks: {ok}; extra (interphase): {fp}; missed: {miss}.',
  dv_mi_colors: 'Green circle — correct mark, red — extra mark, yellow — missed dividing cell.',
  dv_mi_about: 'The mitotic index is the proportion of dividing cells among all cells of a tissue (in per cent). It reflects proliferative activity: high in the root meristem, close to zero in the elongation zone. P, M, A, T are the numbers of cells in prophase, metaphase, anaphase and telophase; N is the total number of cells.',
  dv_mi_outside: 'This cell is outside the counting circle.',
  dv_v_watch: 'Watch', dv_v_order: 'Put in order', dv_v_name: 'Name the stage', dv_v_tf: 'Meiosis vs mitosis: true?',
  dv_play: '▶ Play', dv_pause: '❚❚ Pause', dv_prev: '◀ Back', dv_next: 'Next ▶', dv_restart: '⟲ Restart',
  dv_stages: 'All stages', dv_formula: 'Formula', dv_events: 'What happens',
  dv_cellMit: 'Animal cell, 2n = 4.',
  dv_chrLegend: '<span class="dv-sw" style="--c:#D9534F"></span><span class="dv-sw" style="--c:#3E7CC9"></span> long pair of homologues · <span class="dv-sw" style="--c:#E39B32"></span><span class="dv-sw" style="--c:#3A9E74"></span> short pair. Warm colour — chromosome from the mother, cool — from the father.',
  dv_fnote: 'n — number of chromosomes in the haploid set, c — amount of DNA (chromatids) per haploid set.',
  dv_order_task: 'Tap the pictures in the order in which the stages of mitosis follow, starting with interphase (G2). Tap again to remove a number.',
  dv_order_ok: 'All stages are in the right place!', dv_order_bad: 'There are mistakes. The correct number is shown on the cards.',
  dv_order_left: 'Still to place: {n}',
  dv_name_task: 'Which stage is shown, and what is the chromosome and DNA content of the cell?',
  dv_name_stage: 'Stage', dv_name_formula: 'Formula (n, c)',
  dv_tf_task: 'True or false? Differences between meiosis and mitosis.',
  dv_true: 'True', dv_false: 'False', dv_tf_done: 'Result: {ok} of {n}.',
  dv_cmpMit: 'Mitosis: 1 cell 2n → 2 cells 2n2c, genetically identical',
  dv_cmpMei: 'Meiosis: 1 cell 2n → 4 cells n1c, genetically different',
  dv_correct: 'correct: {x}',
});

const PI = Math.PI;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
function lerpAng(a, b, t) { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * t; }
// Формула «2n4c» с моноширинным шрифтом
const fml = (s) => `<span class="num dv-f">${esc(s)}</span>`;
// Детерминированный генератор случайных чисел (одинаковый препарат при каждой отрисовке)
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }

/* =====================================================================
   1. ВИРТУАЛЬНЫЙ ПРЕПАРАТ: КОРЕШОК ЛУКА
   Корень лежит вдоль оси x, кончик (чехлик) справа. Единица — 1 мкм.
   ===================================================================== */
const ROOT = { W: 230, xMin: -980, xBend: 170, xTip: 560, xCapIn: 420 };
function rootHalfW(x) { return x < ROOT.xBend ? ROOT.W : ROOT.W * Math.sqrt(Math.max(0, 1 - ((x - ROOT.xBend) / (ROOT.xTip - ROOT.xBend)) ** 2)); }
function inCap(x, y) { return x > ROOT.xBend && ((x - ROOT.xBend) / (ROOT.xCapIn - ROOT.xBend)) ** 2 + (y / (ROOT.W - 6)) ** 2 > 1; }
// Доля делящихся клеток по длине корня
function divProb(x) {
  const m = ONION.meristemDividing;
  if (x > -120) return m;
  if (x > -330) return lerp(0.01, m, (x + 330) / 210);
  return 0.006;
}
function pickPhase(R) {
  const s = ONION.phaseShare; let r = R();
  for (const k of ['prophase', 'metaphase', 'anaphase']) { if (r < s[k]) return k; r -= s[k]; }
  return 'telophase';
}
function buildRoot(seed) {
  const R = rng(seed), cells = [];
  let id = 0;
  for (let y0 = -ROOT.W; y0 < ROOT.W - 8;) {
    const hgt = 17 + R() * 6, cy = y0 + hgt / 2;
    let x = ROOT.xMin + R() * 30;
    while (x < ROOT.xTip) {
      const zoneLen = x < -330 ? 46 + R() * 34 : x < -120 ? 30 + R() * 16 : 19 + R() * 11;
      const cx = x + zoneLen / 2;
      const hw = rootHalfW(cx);
      if (Math.abs(cy) + hgt * 0.25 < hw) {
        const cap = inCap(cx, cy);
        const c = { id: id++, x: cx, y: cy, w: zoneLen - 0.4, h: hgt - 0.4, seed: (R() * 1e9) | 0, cap, elong: cx < -330 && !cap };
        if (cap) { c.w *= 1.05; c.phase = 'interphase'; }
        else c.phase = R() < divProb(cx) ? pickPhase(R) : 'interphase';
        c.tilt = (R() - 0.5) * 0.25;
        c.stage = R();              // ранняя / поздняя часть фазы
        c.r = Math.hypot(c.w, c.h) / 2;
        c.ext = c.r;
        cells.push(c);
      }
      x += zoneLen;
    }
    y0 += hgt;
  }
  // несколько слущенных клеток чехлика за кончиком
  for (let i = 0; i < 7; i++) {
    const a = (R() - 0.5) * 1.6, d = ROOT.xTip - ROOT.xBend + 14 + R() * 40;
    const cx = ROOT.xBend + Math.cos(a) * d, cy = Math.sin(a) * ROOT.W * 1.05;
    cells.push({ id: id++, x: cx, y: cy, w: 22 + R() * 8, h: 15 + R() * 6, seed: (R() * 1e9) | 0, cap: true, loose: true, phase: 'interphase', tilt: (R() - 0.5) * 1.5, stage: 0, r: 14, ext: 20 });
  }
  return cells;
}

const INK = { cyto: '#EBD6E0', cytoCap: '#F1E5E9', cytoEl: '#EFE0E8', wall: '#B8899F', nuc: '#BD87A8', nucEdge: '#86466E', gran: '#7E2F60', chr: '#5A143F', nl: '#4E1236', spindle: 'rgba(150,95,125,.45)' };

// Нарисовать клетку корешка (ctx в центре клетки, единица — 1 мкм, s — экранных пикселей на мкм)
function drawOnionCell(ctx, c, s) {
  const w = c.w, hh = c.h, R = rng(c.seed), detail = s > 0.9;
  if (c.loose) ctx.rotate(c.tilt);
  ctx.fillStyle = c.cap ? INK.cytoCap : c.elong ? INK.cytoEl : INK.cyto;
  ctx.strokeStyle = INK.wall; ctx.lineWidth = Math.max(0.9, 1.1 / s);
  roundRect(ctx, -w / 2, -hh / 2, w, hh, c.cap ? 4 : 1.5); ctx.fill(); ctx.stroke();
  if (c.elong && detail) { // крупные вакуоли
    ctx.fillStyle = 'rgba(255,250,252,.55)';
    ctx.beginPath(); ctx.ellipse(-w * 0.22, 0, w * 0.2, hh * 0.32, 0, 0, PI * 2); ctx.ellipse(w * 0.26, 0, w * 0.16, hh * 0.3, 0, 0, PI * 2); ctx.fill();
  }
  ctx.save();
  ctx.rotate(c.loose ? 0 : c.tilt);
  const ph = c.phase;
  const nx = (R() - 0.5) * 2, ny = (R() - 0.5) * 1.5;
  const base = Math.min(w, hh);
  if (ph === 'interphase') {
    const r = c.cap ? base * 0.2 : c.elong ? base * 0.26 : base * 0.3;
    const ex = c.elong ? w * 0.1 * (R() - 0.5) : 0;
    ctx.translate(nx + ex, ny);
    ctx.fillStyle = c.cap ? '#CDA4BC' : INK.nuc; ctx.strokeStyle = INK.nucEdge; ctx.lineWidth = Math.max(0.5, 0.7 / s);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.06, r * 0.94, R() * PI, 0, PI * 2); ctx.fill(); ctx.stroke();
    if (detail) {
      ctx.fillStyle = INK.gran; ctx.globalAlpha = 0.55;
      for (let i = 0; i < 26; i++) { const a = R() * PI * 2, d = Math.sqrt(R()) * r * 0.85; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, 0.3 + R() * 0.3, 0, PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = INK.nl;
    const nn = R() < 0.3 ? 2 : 1;
    for (let i = 0; i < nn; i++) { ctx.beginPath(); ctx.arc((R() - 0.5) * r * 0.7, (R() - 0.5) * r * 0.6, r * (0.24 + R() * 0.08), 0, PI * 2); ctx.fill(); }
  } else if (ph === 'prophase') {
    const r = base * 0.34;
    ctx.translate(nx * 0.5, ny * 0.5);
    ctx.fillStyle = '#CFA2BE'; ctx.strokeStyle = INK.nucEdge; ctx.lineWidth = Math.max(0.5, 0.7 / s);
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.05, r * 0.95, 0, 0, PI * 2); ctx.fill(); if (c.stage < 0.7) ctx.stroke();
    ctx.strokeStyle = INK.chr; ctx.lineCap = 'round';
    const n = detail ? 12 : 6, thick = 0.55 + c.stage * 0.5;
    ctx.lineWidth = Math.max(thick, 0.9 / s);
    for (let i = 0; i < n; i++) { // извитые нити «клубка»
      let a = R() * PI * 2, x = Math.cos(a) * r * 0.5 * R(), y = Math.sin(a) * r * 0.5 * R(), dir = R() * PI * 2;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 0; k < 7; k++) {
        dir += (R() - 0.5) * 1.6; x += Math.cos(dir) * 1.3; y += Math.sin(dir) * 1.3;
        const d = Math.hypot(x, y); if (d > r * 0.85) { x *= r * 0.85 / d; y *= r * 0.85 / d; dir += PI * 0.6; }
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    if (c.stage < 0.5) { ctx.fillStyle = 'rgba(78,18,54,.45)'; ctx.beginPath(); ctx.arc(r * 0.2, -r * 0.15, r * 0.17, 0, PI * 2); ctx.fill(); }
  } else if (ph === 'metaphase') {
    spindleHint(ctx, w, hh, s, 0);
    ctx.strokeStyle = INK.chr; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.15, 1 / s);
    const n = detail ? 16 : 9, span = hh * 0.36;
    for (let i = 0; i < n; i++) {
      const y = (i / (n - 1) - 0.5) * 2 * span + (R() - 0.5) * 1.2, x = (R() - 0.5) * 1.6;
      const a = (R() - 0.5) * 1.1, L = 2.2 + R() * 2.6;
      ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2); ctx.lineTo(x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2); ctx.stroke();
    }
  } else if (ph === 'anaphase') {
    const x0 = lerp(2.4, w * 0.3, c.stage);
    spindleHint(ctx, w, hh, s, x0);
    ctx.strokeStyle = INK.chr; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(1.0, 0.9 / s);
    const n = detail ? 8 : 5, span = hh * 0.3;
    for (const side of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        const y = (i / (n - 1) - 0.5) * 2 * span + (R() - 0.5), x = side * (x0 + (R() - 0.5) * 1.2);
        const L1 = 2 + R() * 2.4, L2 = 2 + R() * 2.4, op = 0.25 + R() * 0.35, back = side > 0 ? PI : 0;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(back - op) * L1, y + Math.sin(back - op) * L1); ctx.lineTo(x, y);
        ctx.lineTo(x + Math.cos(back + op) * L2, y + Math.sin(back + op) * L2); ctx.stroke();
      }
    }
  } else if (ph === 'telophase') {
    const x0 = w * 0.3;
    // клеточная пластинка и фрагмопласт
    const plate = hh * (0.25 + c.stage * 0.25);
    ctx.strokeStyle = 'rgba(150,95,125,.35)'; ctx.lineWidth = Math.max(0.4, 0.6 / s);
    for (let i = -3; i <= 3; i++) { const y = i / 3 * plate * 0.9; ctx.beginPath(); ctx.moveTo(-3.2, y); ctx.lineTo(3.2, y); ctx.stroke(); }
    ctx.strokeStyle = '#8A4A70'; ctx.lineWidth = Math.max(0.8, 1 / s);
    ctx.beginPath(); ctx.moveTo(0, -plate); ctx.lineTo(0, plate); ctx.stroke();
    for (const side of [-1, 1]) {
      ctx.save(); ctx.translate(side * x0, 0);
      if (c.stage > 0.5) { ctx.strokeStyle = 'rgba(134,70,110,.6)'; ctx.lineWidth = Math.max(0.4, 0.6 / s); ctx.beginPath(); ctx.ellipse(0, 0, 3.4, hh * 0.3, 0, 0, PI * 2); ctx.stroke(); }
      ctx.fillStyle = INK.chr;
      ctx.beginPath(); ctx.ellipse(0, 0, 2.3, hh * 0.24, 0, 0, PI * 2); ctx.fill();
      if (detail) { ctx.fillStyle = '#9C5A82'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc((R() - 0.5) * 2.6, (R() - 0.5) * hh * 0.4, 0.35, 0, PI * 2); ctx.fill(); } }
      ctx.restore();
    }
  }
  ctx.restore();
}
/* Препарат рисуется плитками 100×100 мкм, заранее отрисованными в offscreen-canvas:
   фильтр размытия микроскопа применяется к каждой операции рисования, поэтому одна плитка = одна операция. */
const TILE = 100, tileCache = new Map();
function tilesFor(cells) {
  const tiles = new Map();
  for (const c of cells) {
    const x0 = Math.floor((c.x - c.ext) / TILE), x1 = Math.floor((c.x + c.ext) / TILE);
    const y0 = Math.floor((c.y - c.ext) / TILE), y1 = Math.floor((c.y + c.ext) / TILE);
    for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) {
      const k = `${i},${j}`;
      if (!tiles.has(k)) tiles.set(k, { tile: true, key: k, x: (i + 0.5) * TILE, y: (j + 0.5) * TILE, ext: TILE * 0.72, cells: [] });
      tiles.get(k).cells.push(c);
    }
  }
  return [...tiles.values()];
}
function drawTile(ctx, o, s) {
  if (!o.tile) return; // клетки — только для щелчка
  let lv = 0.5; while (lv < s && lv < 8) lv *= 2;
  const key = `${o.key}@${lv}`;
  let cv = tileCache.get(key);
  if (!cv) {
    const m = 1, px = Math.ceil((TILE + 2 * m) * lv);
    cv = document.createElement('canvas'); cv.width = cv.height = px;
    const c2 = cv.getContext('2d');
    c2.scale(lv, lv); c2.translate(m + TILE / 2, m + TILE / 2);
    for (const c of o.cells) { c2.save(); c2.translate(c.x - o.x, c.y - o.y); drawOnionCell(c2, c, lv); c2.restore(); }
    tileCache.set(key, cv);
    if (tileCache.size > 160) tileCache.delete(tileCache.keys().next().value);
  }
  ctx.drawImage(cv, -TILE / 2 - 1, -TILE / 2 - 1, TILE + 2, TILE + 2);
}
function spindleHint(ctx, w, hh, s, x0) {
  ctx.strokeStyle = INK.spindle; ctx.lineWidth = Math.max(0.35, 0.55 / s);
  const px = w * 0.44, span = hh * 0.34;
  for (const side of [-1, 1]) {
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(side * px, i * hh * 0.035); ctx.lineTo(side * Math.max(x0, 0.5), i / 3 * span); ctx.stroke();
    }
  }
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}
// Значок фазы для легенды (canvas фиксированного размера)
function phaseIcon(phase) {
  const cv = document.createElement('canvas'), dpr = Math.max(2, devicePixelRatio || 1);
  cv.width = 64 * dpr; cv.height = 52 * dpr; cv.className = 'dv-icon';
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#F3EFEA'; ctx.fillRect(0, 0, cv.width, cv.height);
  const s = 2.0 * dpr;
  ctx.translate(cv.width / 2, cv.height / 2); ctx.scale(s, s);
  drawOnionCell(ctx, { w: 29, h: 22, seed: { interphase: 11, prophase: 23, metaphase: 5, anaphase: 7, telophase: 9 }[phase], phase, tilt: 0, stage: phase === 'anaphase' ? 0.55 : 0.6 }, s);
  return cv;
}

function buildOnion(el) {
  el.className = 'layout-3 dv-onion';
  el.innerHTML = `
    <aside class="panel">
      <div class="h" data-k="dv_task"></div>
      <div class="chips" role="radiogroup">
        <label><input type="radio" name="dvmode" value="find" checked><span data-k="dv_m_find"></span></label>
        <label><input type="radio" name="dvmode" value="mi"><span data-k="dv_m_mi"></span></label>
      </div>
      <p class="muted"><b data-k="dv_slide"></b>: <span data-kh="dv_slideName"></span></p>
      <p class="muted" data-k="dv_zones"></p>
      <div class="h" data-k="dv_legend"></div>
      <ul class="dv-legend"></ul>
      <p class="muted dv-schem" data-k="schematic"></p>
    </aside>
    <section class="bench">
      <p class="task dv-task" aria-live="polite"></p>
      <div class="dv-scope"></div>
    </section>
    <aside class="panel dv-side" aria-live="polite"></aside>`;
  const legend = el.querySelector('.dv-legend');
  for (const ph of ONION_PHASES) {
    const li = document.createElement('li');
    li.append(phaseIcon(ph.id));
    li.insertAdjacentHTML('beforeend', `<div><b data-ph="${ph.id}"></b> <i class="la">${ph.la}</i><br><span class="muted" data-phs="${ph.id}"></span></div>`);
    legend.append(li);
  }
  const cells = buildRoot(20261204);
  const byPhase = (p) => ONION_PHASES.find((x) => x.id === p);
  const side = el.querySelector('.dv-side'), taskEl = el.querySelector('.dv-task');
  const st = { mode: 'find', target: null, answered: null, score: 0, done: 0, mi: null };
  const { scope } = createScope(el.querySelector('.dv-scope'), { objectives: [10, 40, 100], onPick: (item, pt) => pick(item, pt) });
  scope.setSample({ items: [...tilesFor(cells), ...cells], draw: drawTile, bg: '#F3EFEA', world: 900, field: ONION.field, defaultObj: 40, start: { x: 230, y: 20 } });
  const zoneOf = (c) => (c.cap ? 'cap' : c.elong ? 'elong' : '');

  function newTarget() {
    const opts = ['prophase', 'metaphase', 'anaphase', 'telophase', 'prophase', 'metaphase', 'anaphase', 'telophase', 'interphase'].filter((p) => p !== st.target);
    st.target = opts[Math.floor(Math.random() * opts.length)];
    st.answered = null; scope.marks = []; scope.invalidate();
  }
  function pick(item) {
    if (st.mode === 'find') {
      if (st.answered?.ok) return;
      if (!item) { st.answered = { miss: true }; render(); return; }
      const ok = item.phase === st.target;
      if (!st.answered || st.answered.miss) { st.done++; if (ok) st.score++; }
      st.answered = { ok, phase: item.phase, zone: zoneOf(item) };
      scope.marks = [{ x: item.x, y: item.y, r: Math.min(item.w, item.h) * 0.62, color: ok ? '#2E9D5B' : '#D2452B' }];
      scope.invalidate(); render();
    } else {
      const m = st.mi;
      if (!m || m.warn || m.checked || !item) return;
      if (Math.hypot(item.x - m.x, item.y - m.y) > m.R) { m.msg = 'dv_mi_outside'; render(); return; }
      m.msg = null;
      if (m.marked.has(item.id)) m.marked.delete(item.id); else m.marked.add(item.id);
      miMarks(); render();
    }
  }
  function miMarks() {
    const m = st.mi;
    scope.marks = [{ x: m.x, y: m.y, r: m.R, color: '#C9A45C' }];
    for (const c of m.inField) {
      const isDiv = c.phase !== 'interphase', mk = m.marked.has(c.id);
      let color = null;
      if (!m.checked) color = mk ? '#E0662B' : null;
      else if (mk) color = isDiv ? '#2E9D5B' : '#D2452B';
      else if (isDiv) color = '#F2C230';
      if (color) scope.marks.push({ x: c.x, y: c.y, r: Math.min(c.w, c.h) * 0.55, color });
    }
    scope.invalidate();
  }
  function startMI() {
    if (scope.obj !== 40) { st.mi = { warn: true }; render(); return; }
    const R = ONION.field[40] * 0.97, x = scope.panX, y = scope.panY;
    const inField = cells.filter((c) => !c.loose && Math.hypot(c.x - x, c.y - y) <= R);
    st.mi = { x, y, R, inField, marked: new Set(), checked: false };
    miMarks(); render();
  }
  function checkMI() {
    const m = st.mi; m.checked = true;
    const cnt = { prophase: 0, metaphase: 0, anaphase: 0, telophase: 0, interphase: 0 };
    let ok = 0, fp = 0;
    for (const c of m.inField) { cnt[c.phase]++; if (m.marked.has(c.id)) { if (c.phase !== 'interphase') ok++; else fp++; } }
    const n = m.inField.length, div = n - cnt.interphase;
    m.res = { cnt, n, div, ok, fp, miss: div - ok, yours: n ? m.marked.size / n * 100 : 0, truth: n ? div / n * 100 : 0 };
    m.res.good = Math.abs(m.res.yours - m.res.truth) <= ONION.miTolerance;
    miMarks(); render();
  }

  function render() {
    el.querySelectorAll('[data-k]').forEach((x) => { x.textContent = t(x.dataset.k); });
    el.querySelectorAll('[data-kh]').forEach((x) => { x.innerHTML = t(x.dataset.kh); });
    el.querySelectorAll('[data-ph]').forEach((x) => { x.textContent = tr(byPhase(x.dataset.ph)); });
    el.querySelectorAll('[data-phs]').forEach((x) => { x.textContent = tr(byPhase(x.dataset.phs), 'short'); });
    if (st.mode === 'find') {
      const name = tr(byPhase(st.target)).toLowerCase();
      taskEl.innerHTML = t('dv_find_task', { phase: esc(name) });
      let html = `<div class="h" data-x>${t('dv_m_find')}</div><div class="q-score">${scoreText(st.score, st.done)}</div>
        <div class="dv-target"><span class="muted">${t('dv_find_now')}</span> <b>${esc(tr(byPhase(st.target)))}</b> <i class="la">${byPhase(st.target).la}</i></div>`;
      const a = st.answered;
      if (!a) html += `<p class="muted">${t('dv_find_hint')}</p>`;
      else if (a.miss) html += `<p class="muted">${t('dv_find_miss')}</p>`;
      else {
        const got = byPhase(a.phase);
        const extra = a.zone ? `<li>${t(a.zone === 'cap' ? 'dv_find_cap' : 'dv_find_elong')}</li>` : '';
        html += `<div class="result ${a.ok ? 'ok' : 'bad'}"><h3>${t(a.ok ? 'dv_find_ok' : 'dv_find_bad', { phase: esc(tr(got).toLowerCase()) })}</h3>
          <ul><li>${esc(tr(got, 'feat'))}</li>${extra}${a.ok ? '' : `<li>${t('dv_find_need', { phase: esc(tr(byPhase(st.target)).toLowerCase()) })} ${esc(tr(byPhase(st.target), 'short'))}</li>`}</ul></div>`;
      }
      html += `<div class="row dv-btns"><button class="primary" data-act="nextFind">${t('dv_next_task')}</button></div>`;
      side.innerHTML = html;
    } else {
      taskEl.innerHTML = esc(t('dv_mi_task'));
      const m = st.mi;
      let html = `<div class="h">${t('dv_m_mi')}</div><ol class="dv-steps">${t('dv_mi_steps')}</ol>
        <p class="dv-formula">${fml(t('dv_mi_formula'))}</p>`;
      if (!m || m.warn) {
        if (m?.warn) html += `<p class="dv-warn">${t('dv_mi_need40')}</p>`;
        html += `<button class="primary wide" data-act="startMI">${t('dv_mi_start')}</button>`;
      } else {
        html += `<p class="dv-count">${t('dv_mi_counting', { n: `<span class="num">${m.inField.length}</span>`, m: `<span class="num">${m.marked.size}</span>` })}</p>
          <p class="muted">${t('dv_mi_rule')}</p>`;
        if (m.msg) html += `<p class="dv-warn">${t(m.msg)}</p>`;
        if (!m.checked) html += `<div class="row dv-btns"><button class="primary" data-act="checkMI">${t('check')}</button><button class="ghost-btn" data-act="resetMI">${t('dv_mi_other')}</button></div>`;
        else {
          const r = m.res, dec = (v) => (lang === 'en' ? v.toFixed(1) : v.toFixed(1).replace('.', ','));
          html += `<div class="result ${r.good ? 'ok' : 'bad'}"><h3>${t(r.good ? 'dv_mi_ok' : 'dv_mi_bad', { tol: ONION.miTolerance })}</h3>
            <table class="dv-mi"><tr><td>${t('dv_mi_yours')}</td><td class="num">${m.marked.size} / ${r.n} × 100 % = <b>${dec(r.yours)} %</b></td></tr>
            <tr><td>${t('dv_mi_true')}</td><td class="num">${r.div} / ${r.n} × 100 % = <b>${dec(r.truth)} %</b></td></tr></table>
            <ul><li>${t('dv_mi_detail', { n: r.n, p: r.cnt.prophase, m: r.cnt.metaphase, a: r.cnt.anaphase, t: r.cnt.telophase, i: r.cnt.interphase })}</li>
            <li>${t('dv_mi_marks', { ok: r.ok, fp: r.fp, miss: r.miss })}</li><li>${t('dv_mi_colors')}</li></ul></div>
            <div class="row dv-btns"><button class="primary" data-act="resetMI">${t('dv_mi_other')}</button></div>`;
        }
      }
      html += `<details class="method"><summary>${t('dv_m_mi')}</summary><p>${t('dv_mi_about')}</p></details>`;
      side.innerHTML = html;
    }
  }
  side.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]')?.dataset.act;
    if (a === 'nextFind') { newTarget(); render(); }
    else if (a === 'startMI') startMI();
    else if (a === 'checkMI') checkMI();
    else if (a === 'resetMI') { st.mi = null; scope.marks = []; scope.invalidate(); render(); }
  });
  el.querySelectorAll('input[name="dvmode"]').forEach((r) => r.addEventListener('change', () => {
    st.mode = r.value; scope.marks = []; scope.invalidate();
    if (st.mode === 'mi') { st.mi = null; if (scope.obj !== 40) scope.setObjective(40); }
    else newTarget();
    render();
  }));
  newTarget(); render();
  onLang(render);
  return { scope, cells, st, startMI, checkMI, pick };
}

/* =====================================================================
   2–3. СХЕМА КЛЕТКИ С ХРОМОСОМАМИ (2n = 4): ПОЗЫ И АНИМАЦИЯ
   Единица — «радиус клетки». Хроматиды j = 2·i + s (i — хромосома, s — сестра).
   ===================================================================== */
const COL = ['#D9534F', '#3E7CC9', '#E39B32', '#3A9E74'];
const CHR = [{ L: 0.36, cen: 0.38 }, { L: 0.36, cen: 0.38 }, { L: 0.22, cen: 0.5 }, { L: 0.22, cen: 0.5 }];
// Кроссинговер: внутренние (несестринские) хроматиды бивалента обмениваются концами длинного плеча
const XO = { 1: { f: 0.5, col: COL[1] }, 2: { f: 0.5, col: COL[0] }, 5: { f: 0.42, col: COL[3] }, 6: { f: 0.42, col: COL[2] } };

function newPose(nc, nn, nk) {
  return {
    cells: Array.from({ length: nc }, () => ({ x: 0, y: 0, rx: 1, ry: 0.8, f: 0, fx: 1, a: 0 })),
    nuc: Array.from({ length: nn }, () => ({ x: 0, y: 0, r: 0.3, a: 0, nl: 0 })),
    cen: Array.from({ length: nk }, () => ({ x: 0, y: -0.64, a: 0 })),
    spin: Array.from({ length: nk >> 1 }, (_, i) => ({ p: 2 * i, q: 2 * i + 1, a: 0 })),
    ch: Array.from({ length: 8 }, () => ({ x: 0, y: 0, ang: 0, tr: 0, b: 0, k: 1, a: 1, att: 0, pole: 0, sz: 1 })),
    xo: 0, chi: 0,
  };
}
const DISCRETE = new Set(['pole', 'p', 'q', 'fx']);
function lerpPose(A, B, t) {
  if (typeof A === 'number') return lerp(A, B, t);
  if (Array.isArray(A)) return A.map((v, i) => lerpPose(v, B[i], t));
  const o = {};
  for (const k in A) o[k] = DISCRETE.has(k) ? (t < 0.5 ? A[k] : B[k]) : (k === 'ang' || k === 'tr') ? lerpAng(A[k], B[k], t) : lerpPose(A[k], B[k], t);
  return o;
}
const clone = (p) => JSON.parse(JSON.stringify(p));
// Хромосома из двух сестёр: s0 со стороны −perp, s1 со стороны +perp
function chrom(p, i, x, y, ang, o = {}) {
  const sep = o.sep ?? 0.032, px = -Math.sin(ang), py = Math.cos(ang);
  for (const s of [0, 1]) {
    const d = (s ? 0.5 : -0.5) * sep;
    Object.assign(p.ch[2 * i + s], { x: x + px * d, y: y + py * d, ang, k: o.k ?? 1, b: o.b ?? 0, tr: o.tr ?? 0, a: s && o.single ? 0 : 1,
      att: o.att ?? 0, pole: Array.isArray(o.pole) ? o.pole[s] : (o.pole ?? 0), sz: o.sz ?? 1 });
  }
}
function chromatid(p, j, x, y, ang, o = {}) {
  Object.assign(p.ch[j], { x, y, ang, k: o.k ?? 1, b: o.b ?? 0, tr: o.tr ?? 0, a: 1, att: o.att ?? 0, pole: o.pole ?? 0, sz: o.sz ?? 1 });
}
// Бивалент: гомолог iA со стороны −perp, iB — со стороны +perp; внутренние хроматиды — iA·s1 и iB·s0
function bivalent(p, iA, iB, x, y, ang, gap, o = {}) {
  const px = -Math.sin(ang), py = Math.cos(ang);
  chrom(p, iA, x - px * gap / 2, y - py * gap / 2, ang, { ...o, pole: o.poleA ?? 0 });
  chrom(p, iB, x + px * gap / 2, y + py * gap / 2, ang, { ...o, pole: o.poleB ?? 0 });
}
// Расположение хромосом в интерфазном ядре
const IOFF = [{ x: -0.17, y: -0.14, ang: 0.35 }, { x: 0.1, y: 0.2, ang: 2.9 }, { x: 0.22, y: -0.02, ang: 1.4 }, { x: -0.2, y: 0.1, ang: -1.2 }];
function interphase(p, cx, cy, o) {
  IOFF.forEach((q, i) => chrom(p, i, cx + q.x * (o.spread ?? 1), cy + q.y * (o.spread ?? 1), q.ang, { k: o.k, sep: o.sep, single: o.single, sz: o.sz ?? 0.78 }));
}

function mitosisPoses() {
  const base = () => {
    const p = newPose(3, 3, 2);
    p.cells[0] = { x: 0, y: 0, rx: 1, ry: 0.8, f: 0, fx: 1, a: 1 };
    p.cells[1] = { x: -0.5, y: 0, rx: 0.48, ry: 0.62, f: 0, fx: 1, a: 0 };
    p.cells[2] = { x: 0.5, y: 0, rx: 0.48, ry: 0.62, f: 0, fx: 1, a: 0 };
    p.nuc[0] = { x: 0, y: 0, r: 0.46, a: 1, nl: 1 };
    p.nuc[1] = { x: -0.55, y: 0, r: 0.27, a: 0, nl: 0 };
    p.nuc[2] = { x: 0.55, y: 0, r: 0.27, a: 0, nl: 0 };
    return p;
  };
  const P = {};
  let p = base();
  p.cen[0] = { x: 0, y: -0.62, a: 1 }; p.cen[1] = { x: 0, y: -0.62, a: 0 };
  interphase(p, 0, 0, { k: 0, sep: 0, single: true }); P.g1 = p;
  p = base(); p.cen[0] = { x: -0.07, y: -0.62, a: 1 }; p.cen[1] = { x: 0.07, y: -0.62, a: 1 };
  interphase(p, 0, 0, { k: 0, sep: 0.024 }); P.s = p;
  p = clone(p); p.nuc[0].r = 0.48; interphase(p, 0, 0, { k: 0.08, sep: 0.026 }); P.g2 = p;
  p = base(); p.nuc[0] = { x: 0, y: 0, r: 0.5, a: 1, nl: 0.2 };
  p.cen[0] = { x: -0.5, y: -0.5, a: 1 }; p.cen[1] = { x: 0.5, y: -0.5, a: 1 }; p.spin[0].a = 0.45;
  interphase(p, 0, 0, { k: 0.62, sep: 0.03, spread: 1.1, sz: 0.92 }); P.pro = p;
  p = base(); p.nuc[0] = { x: 0, y: 0, r: 0.52, a: 0.4, nl: 0 };
  p.cen[0] = { x: -0.8, y: 0, a: 1 }; p.cen[1] = { x: 0.8, y: 0, a: 1 }; p.spin[0].a = 1;
  [[-0.26, -0.3, 1.1], [0.22, 0.24, 2.2], [0.3, -0.24, 0.5], [-0.24, 0.32, 2.7]].forEach(([x, y, a], i) => chrom(p, i, x, y, a, { k: 0.92, att: 0.55, pole: x < 0 ? [0, 0] : [1, 1] }));
  P.prometa = p;
  p = base(); p.nuc[0].a = 0; p.nuc[0].nl = 0;
  p.cen[0] = { x: -0.8, y: 0, a: 1 }; p.cen[1] = { x: 0.8, y: 0, a: 1 }; p.spin[0].a = 1;
  const MY = [-0.62, 0.17, -0.2, 0.6]; p.cells[0].ry = 0.92; p.cells[0].rx = 0.98;
  MY.forEach((y, i) => chrom(p, i, 0, y, PI / 2, { k: 1, att: 1, sep: 0.036, pole: [1, 0] }));
  P.meta = p;
  p = clone(p); p.cells[0].rx = 1.06; p.cells[0].ry = 0.84; p.cen[0].x = -0.88; p.cen[1].x = 0.88;
  MY.forEach((y, i) => {
    chromatid(p, 2 * i, 0.5, y * 0.78, PI / 2, { k: 1, b: 0.85, tr: PI, att: 1, pole: 1 });
    chromatid(p, 2 * i + 1, -0.5, y * 0.78, PI / 2, { k: 1, b: 0.85, tr: 0, att: 1, pole: 0 });
  });
  P.ana = p;
  p = base(); p.cells[0] = { x: 0, y: 0, rx: 1.06, ry: 0.74, f: 0.5, fx: 1, a: 1 }; p.nuc[0].a = 0; p.nuc[0].nl = 0;
  p.nuc[1] = { x: -0.6, y: 0, r: 0.3, a: 1, nl: 0.4 }; p.nuc[2] = { x: 0.6, y: 0, r: 0.3, a: 1, nl: 0.4 };
  p.cen[0] = { x: -0.92, y: 0, a: 1 }; p.cen[1] = { x: 0.92, y: 0, a: 1 }; p.spin[0].a = 0.25;
  IOFF.forEach((q, i) => {
    chromatid(p, 2 * i, 0.6 + q.x * 0.55, q.y * 0.6, q.ang, { k: 0.5, sz: 0.62 });
    chromatid(p, 2 * i + 1, -0.6 + q.x * 0.55, q.y * 0.6, q.ang, { k: 0.5, sz: 0.62 });
  });
  P.telo = p;
  p = clone(p); p.cells[0].a = 0; p.cells[0].f = 1; p.cells[1].a = 1; p.cells[2].a = 1; p.spin[0].a = 0;
  p.nuc[1] = { x: -0.52, y: 0.02, r: 0.27, a: 1, nl: 1 }; p.nuc[2] = { x: 0.52, y: 0.02, r: 0.27, a: 1, nl: 1 };
  p.cen[0] = { x: -0.52, y: -0.44, a: 1 }; p.cen[1] = { x: 0.52, y: -0.44, a: 1 };
  IOFF.forEach((q, i) => {
    chromatid(p, 2 * i, 0.52 + q.x * 0.55, 0.02 + q.y * 0.55, q.ang, { k: 0.05, sz: 0.48 });
    chromatid(p, 2 * i + 1, -0.52 + q.x * 0.55, 0.02 + q.y * 0.55, q.ang, { k: 0.05, sz: 0.48 });
  });
  P.cyto = p;
  return P;
}

function meiosisPoses() {
  const C4 = [[-0.52, -0.42], [-0.52, 0.42], [0.52, -0.42], [0.52, 0.42]];
  const base = () => {
    const p = newPose(7, 7, 4);
    p.cells[0] = { x: 0, y: 0, rx: 1, ry: 0.8, f: 0, fx: 1, a: 1 };
    p.cells[1] = { x: -0.52, y: 0, rx: 0.46, ry: 0.64, f: 0, fx: 0, a: 0 };
    p.cells[2] = { x: 0.52, y: 0, rx: 0.46, ry: 0.64, f: 0, fx: 0, a: 0 };
    C4.forEach(([x, y], i) => { p.cells[3 + i] = { x, y, rx: 0.44, ry: 0.38, f: 0, fx: 1, a: 0 }; p.nuc[3 + i] = { x, y, r: 0.2, a: 0, nl: 0, nx: 0.62, ny: 0.05 }; });
    p.nuc[0] = { x: 0, y: 0, r: 0.46, a: 1, nl: 1 };
    p.nuc[1] = { x: -0.58, y: 0, r: 0.27, a: 0, nl: 0 };
    p.nuc[2] = { x: 0.58, y: 0, r: 0.27, a: 0, nl: 0 };
    for (const c of p.cen) Object.assign(c, { x: 0, y: -0.62 });
    return p;
  };
  const P = {};
  let p = base(); p.cen[0].a = 1; interphase(p, 0, 0, { k: 0, sep: 0, single: true }); P.g1 = p;
  p = base(); p.cen[0] = { x: -0.07, y: -0.62, a: 1 }; p.cen[1] = { x: 0.07, y: -0.62, a: 1 };
  interphase(p, 0, 0, { k: 0.05, sep: 0.026 }); P.sg2 = p;
  p = clone(p); p.nuc[0].nl = 0.6; interphase(p, 0, 0, { k: 0.3, sep: 0.024, sz: 0.85 }); P.lepto = p;
  p = clone(p); p.nuc[0].nl = 0.3; p.cen[0].x = -0.25; p.cen[1].x = 0.25; p.cen[0].y = p.cen[1].y = -0.6;
  bivalent(p, 0, 1, -0.04, -0.17, 0.12, 0.11, { k: 0.55, sep: 0.028, sz: 0.88 });
  bivalent(p, 2, 3, 0.06, 0.2, -0.25, 0.11, { k: 0.55, sep: 0.028, sz: 0.88 }); P.zygo = p;
  p = clone(p); p.nuc[0].nl = 0.1; p.xo = 1; p.cen[0] = { x: -0.5, y: -0.48, a: 1 }; p.cen[1] = { x: 0.5, y: -0.48, a: 1 }; p.spin[0].a = 0.35;
  bivalent(p, 0, 1, -0.04, -0.17, 0.12, 0.064, { k: 0.78, sep: 0.03 });
  bivalent(p, 2, 3, 0.06, 0.2, -0.25, 0.064, { k: 0.78, sep: 0.03 }); P.pachy = p;
  p = clone(p); p.nuc[0].a = 0.4; p.nuc[0].nl = 0; p.chi = 1; p.cen[0] = { x: -0.8, y: 0, a: 1 }; p.cen[1] = { x: 0.8, y: 0, a: 1 }; p.spin[0].a = 0.9;
  bivalent(p, 0, 1, -0.06, -0.2, 0.3, 0.12, { k: 0.94, sep: 0.034 });
  bivalent(p, 2, 3, 0.08, 0.24, -0.4, 0.12, { k: 0.94, sep: 0.034 }); P.diplo = p;
  p = clone(p); p.nuc[0].a = 0;
  bivalent(p, 0, 1, 0, -0.3, -PI / 2, 0.11, { k: 1, sep: 0.036, att: 1, poleA: 0, poleB: 1 });
  bivalent(p, 2, 3, 0, 0.3, PI / 2, 0.11, { k: 1, sep: 0.036, att: 1, poleA: 1, poleB: 0 }); P.meta1 = p;
  p = clone(p); p.chi = 0; p.cells[0].rx = 1.06; p.cells[0].ry = 0.76; p.cen[0].x = -0.88; p.cen[1].x = 0.88;
  chrom(p, 0, -0.5, -0.24, -PI / 2, { sep: 0.04, b: 0.7, tr: 0, att: 1, pole: 0 });
  chrom(p, 1, 0.5, -0.24, -PI / 2, { sep: 0.04, b: 0.7, tr: PI, att: 1, pole: 1 });
  chrom(p, 2, 0.5, 0.26, PI / 2, { sep: 0.04, b: 0.7, tr: PI, att: 1, pole: 1 });
  chrom(p, 3, -0.5, 0.26, PI / 2, { sep: 0.04, b: 0.7, tr: 0, att: 1, pole: 0 }); P.ana1 = p;
  p = clone(p); p.cells[0] = { x: 0, y: 0, rx: 1.06, ry: 0.74, f: 0.55, fx: 1, a: 1 }; p.spin[0].a = 0.2;
  p.nuc[1] = { x: -0.6, y: 0, r: 0.3, a: 1, nl: 0.3 }; p.nuc[2] = { x: 0.6, y: 0, r: 0.3, a: 1, nl: 0.3 };
  p.cen[0] = { x: -0.93, y: 0, a: 1 }; p.cen[1] = { x: 0.93, y: 0, a: 1 }; p.cen[2] = { ...p.cen[0], a: 0 }; p.cen[3] = { ...p.cen[1], a: 0 };
  chrom(p, 0, -0.71, -0.01, 1.45, { k: 0.6, sz: 0.62 }); chrom(p, 3, -0.5, 0.03, 1.65, { k: 0.6, sz: 0.62 });
  chrom(p, 1, 0.5, -0.01, 1.45, { k: 0.6, sz: 0.62 }); chrom(p, 2, 0.71, 0.03, 1.65, { k: 0.6, sz: 0.62 }); P.telo1 = p;
  p = clone(p); p.cells[0].a = 0; p.cells[0].f = 1; p.cells[1].a = 1; p.cells[2].a = 1;
  p.nuc[1] = { x: -0.52, y: 0, r: 0.34, a: 0.35, nl: 0 }; p.nuc[2] = { x: 0.52, y: 0, r: 0.34, a: 0.35, nl: 0 };
  p.cen[0] = { x: -0.52, y: -0.5, a: 1 }; p.cen[2] = { x: -0.52, y: 0.5, a: 1 }; p.cen[1] = { x: 0.52, y: -0.5, a: 1 }; p.cen[3] = { x: 0.52, y: 0.5, a: 1 };
  p.spin = [{ p: 0, q: 2, a: 0.5 }, { p: 1, q: 3, a: 0.5 }];
  chrom(p, 0, -0.62, -0.1, 0.9, { k: 0.9, sz: 0.9 }); chrom(p, 3, -0.4, 0.16, 2.1, { k: 0.9, sz: 0.9 });
  chrom(p, 1, 0.42, -0.12, 2.3, { k: 0.9, sz: 0.9 }); chrom(p, 2, 0.62, 0.16, 1.1, { k: 0.9, sz: 0.9 }); P.pro2 = p;
  p = clone(p); p.nuc[1].a = 0; p.nuc[2].a = 0; p.spin[0].a = 1; p.spin[1].a = 1;
  chrom(p, 0, -0.7, 0, 0, { sep: 0.036, att: 1, pole: [0, 2] }); chrom(p, 3, -0.33, 0, 0, { sep: 0.036, att: 1, pole: [0, 2] });
  chrom(p, 1, 0.34, 0, 0, { sep: 0.036, att: 1, pole: [1, 3] }); chrom(p, 2, 0.7, 0, 0, { sep: 0.036, att: 1, pole: [1, 3] }); P.meta2 = p;
  p = clone(p); p.cells[1].ry = 0.7; p.cells[2].ry = 0.7; p.cells[1].f = 0.25; p.cells[2].f = 0.25;
  p.cen[0].y = p.cen[1].y = -0.58; p.cen[2].y = p.cen[3].y = 0.58;
  [[0, -0.7], [3, -0.33], [1, 0.34], [2, 0.7]].forEach(([i, x]) => {
    const L = x < 0 ? [0, 2] : [1, 3];
    chromatid(p, 2 * i, x, -0.34, 0, { b: 0.8, tr: PI / 2, att: 1, pole: L[0] });
    chromatid(p, 2 * i + 1, x, 0.34, 0, { b: 0.8, tr: -PI / 2, att: 1, pole: L[1] });
  });
  P.ana2 = p;
  p = clone(p); p.cells[1].a = 0; p.cells[2].a = 0; p.cells[1].f = 1; p.cells[2].f = 1; p.spin[0].a = 0; p.spin[1].a = 0;
  for (let i = 0; i < 4; i++) { p.cells[3 + i].a = 1; p.nuc[3 + i].a = 1; p.nuc[3 + i].nl = 0.8; }
  p.cen[0] = { x: -0.52, y: -0.7, a: 1 }; p.cen[2] = { x: -0.52, y: 0.7, a: 1 }; p.cen[1] = { x: 0.52, y: -0.7, a: 1 }; p.cen[3] = { x: 0.52, y: 0.7, a: 1 };
  // в каждой из 4 клеток — по одной хроматиде каждой пары
  const put = (j, ci, dx, dy, ang) => chromatid(p, j, C4[ci][0] + dx, C4[ci][1] + dy, ang, { k: 0.3, sz: 0.42 });
  put(0, 0, -0.06, -0.07, 0.12); put(6, 0, -0.04, 0.08, -0.1);
  put(1, 1, -0.06, -0.07, -0.1); put(7, 1, -0.04, 0.08, 0.12);
  put(2, 2, -0.06, -0.07, 0.1); put(4, 2, -0.04, 0.08, -0.12);
  put(3, 3, -0.06, -0.07, -0.12); put(5, 3, -0.04, 0.08, 0.1);
  P.telo2 = p;
  return P;
}

// --- рисование схемы ---
function cellPath(ctx, c) {
  ctx.beginPath();
  for (let i = 0; i <= 96; i++) {
    const th = i / 96 * PI * 2, co = Math.cos(th), si = Math.sin(th);
    let x = c.rx * co, y = c.ry * si;
    if (c.f > 0) { if (c.fx) y *= 1 - c.f * 0.96 * Math.exp(-(co * co) / 0.05); else x *= 1 - c.f * 0.96 * Math.exp(-(si * si) / 0.05); }
    i ? ctx.lineTo(c.x + x, c.y + y) : ctx.moveTo(c.x + x, c.y + y);
  }
  ctx.closePath();
}
// Точки плеча хроматиды от центромеры к концу
function armPts(c, j, arm) {
  const st = CHR[j >> 1], k = c.k, sz = c.sz ?? 1;
  const L = st.L * sz * (1 + 0.9 * (1 - k));
  const len = arm ? L * (1 - st.cen) : L * st.cen;
  const ang = lerpAng(arm ? c.ang : c.ang + PI, c.tr, c.b * 0.72);
  const dx = Math.cos(ang), dy = Math.sin(ang), amp = (1 - k) * 0.032 * sz, ph = (j >> 1) * 1.7 + arm * 0.9;
  const pts = [], n = 22;
  for (let u = 0; u <= n; u++) {
    const d = u / n * len, off = amp * Math.sin(d * 36 / Math.max(sz, 0.5) + ph) * Math.min(1, d / 0.03);
    pts.push([c.x + dx * d - dy * off, c.y + dy * d + dx * off]);
  }
  return pts;
}
const cwidth = (c) => (0.007 + 0.026 * c.k) * Math.max(0.65, c.sz ?? 1);
function strokePts(ctx, pts, from = 0) { ctx.beginPath(); for (let i = from; i < pts.length; i++) i > from ? ctx.lineTo(...pts[i]) : ctx.moveTo(...pts[i]); ctx.stroke(); }

function drawScene(ctx, p, W, H) {
  const S = Math.min(W / 2.3, H / 1.92);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(S, S);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // клетки
  for (const c of p.cells) {
    if (c.a < 0.01) continue;
    ctx.globalAlpha = c.a; cellPath(ctx, c);
    ctx.fillStyle = '#F2F1E6'; ctx.fill(); ctx.strokeStyle = '#A9C2B5'; ctx.lineWidth = 0.014; ctx.stroke();
  }
  // ядра
  for (const n of p.nuc) {
    if (n.a < 0.01) continue;
    ctx.globalAlpha = n.a;
    ctx.fillStyle = '#E3DDEC'; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, PI * 2); ctx.fill();
    ctx.strokeStyle = '#8B7DAA'; ctx.lineWidth = 0.012;
    ctx.setLineDash(n.a < 0.9 ? [0.05, 0.035] : []); ctx.stroke(); ctx.setLineDash([]);
    if (n.nl > 0.01) { ctx.globalAlpha = n.a * n.nl; ctx.fillStyle = '#6E5C96'; ctx.beginPath(); ctx.arc(n.x + n.r * (n.nx ?? -0.05), n.y + n.r * (n.ny ?? -0.6), n.r * 0.15, 0, PI * 2); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  // веретено
  ctx.strokeStyle = '#6F978A'; ctx.lineWidth = 0.006;
  for (const sp of p.spin) {
    if (sp.a < 0.01) continue;
    const A = p.cen[sp.p], B = p.cen[sp.q], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1;
    ctx.globalAlpha = sp.a * 0.55;
    for (let i = -3; i <= 3; i++) { const o = i * 0.11 * L / 1.6; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.quadraticCurveTo(mx - dy / L * o, my + dx / L * o, B.x, B.y); ctx.stroke(); }
  }
  for (const c of p.ch) {
    if (c.att < 0.01 || c.a < 0.01) continue;
    const P = p.cen[c.pole]; ctx.globalAlpha = c.att * 0.7; ctx.strokeStyle = '#5E8576'; ctx.lineWidth = 0.007;
    ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(c.x, c.y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // хроматиды: тёмный контур, затем цвет
  const arms = p.ch.map((c, j) => (c.a < 0.01 ? null : [armPts(c, j, 0), armPts(c, j, 1)]));
  p.ch.forEach((c, j) => {
    if (!arms[j]) return;
    const pts = [...arms[j][0].slice().reverse(), ...arms[j][1].slice(1)], w = cwidth(c);
    ctx.globalAlpha = c.a;
    ctx.strokeStyle = 'rgba(25,30,40,.55)'; ctx.lineWidth = w + 0.009; strokePts(ctx, pts);
    ctx.strokeStyle = COL[j >> 1]; ctx.lineWidth = w; strokePts(ctx, pts);
    const xo = XO[j];
    if (xo && p.xo > 0.01) { const q = arms[j][1]; ctx.globalAlpha = c.a * p.xo; ctx.strokeStyle = xo.col; strokePts(ctx, q, Math.round(xo.f * (q.length - 1))); }
  });
  // хиазмы
  if (p.chi > 0.01) {
    for (const [a, b] of [[1, 2], [5, 6]]) {
      if (!arms[a] || !arms[b]) continue;
      const qa = arms[a][1], qb = arms[b][1], i0 = Math.round(XO[a].f * (qa.length - 1)), d = 2;
      ctx.globalAlpha = p.chi; ctx.lineWidth = cwidth(p.ch[a]) * 0.75;
      ctx.strokeStyle = COL[a >> 1]; ctx.beginPath(); ctx.moveTo(...qa[i0 - d]); ctx.lineTo(...qb[i0 + d]); ctx.stroke();
      ctx.strokeStyle = COL[b >> 1]; ctx.beginPath(); ctx.moveTo(...qb[i0 - d]); ctx.lineTo(...qa[i0 + d]); ctx.stroke();
    }
  }
  // центромеры (кинетохоры)
  p.ch.forEach((c) => {
    if (c.a < 0.01 || c.k < 0.3) return;
    ctx.globalAlpha = c.a * clamp((c.k - 0.3) / 0.4); ctx.fillStyle = '#2A2833';
    ctx.beginPath(); ctx.arc(c.x, c.y, cwidth(c) * 0.62, 0, PI * 2); ctx.fill();
  });
  // центросомы: пара центриолей и лучи
  for (const k of p.cen) {
    if (k.a < 0.01) continue;
    ctx.globalAlpha = k.a; ctx.strokeStyle = '#7B9A8E'; ctx.lineWidth = 0.005;
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; ctx.beginPath(); ctx.moveTo(k.x + Math.cos(a) * 0.035, k.y + Math.sin(a) * 0.035); ctx.lineTo(k.x + Math.cos(a) * 0.09, k.y + Math.sin(a) * 0.09); ctx.stroke(); }
    ctx.fillStyle = '#3B4A44';
    ctx.fillRect(k.x - 0.026, k.y - 0.008, 0.03, 0.016); ctx.fillRect(k.x + 0.006, k.y - 0.006, 0.016, 0.03);
  }
  ctx.restore();
}

/** Холст, который подстраивается под размер контейнера; рисует позу. */
function paint(canvas, pose) {
  const dpr = devicePixelRatio || 1, w = Math.round(canvas.clientWidth * dpr), hh = Math.round(canvas.clientHeight * dpr);
  if (w < 20 || hh < 20) return false;
  if (canvas.width !== w || canvas.height !== hh) { canvas.width = w; canvas.height = hh; }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, hh);
  drawScene(ctx, pose, w, hh);
  return true;
}
// Картинка фиксированного размера (для карточек — рисуется и на скрытой вкладке)
function thumb(pose, w = 260, hh = 210) {
  const cv = document.createElement('canvas'), dpr = Math.max(1.5, devicePixelRatio || 1);
  cv.width = w * dpr; cv.height = hh * dpr;
  drawScene(cv.getContext('2d'), pose, cv.width, cv.height);
  return cv;
}

/* ---------- Вкладка «по шагам» (митоз или мейоз) ---------- */
function buildSeq(el, kind) {
  const STAGES = kind === 'mitosis' ? MITOSIS : MEIOSIS;
  const POSES = kind === 'mitosis' ? mitosisPoses() : meiosisPoses();
  const keyPose = (id) => POSES[id];
  const N = STAGES.length;
  const modes = kind === 'mitosis' ? ['watch', 'order', 'name'] : ['watch', 'name', 'tf'];
  el.className = `layout-2 dv-seq dv-${kind}`;
  el.innerHTML = `
    <section class="bench">
      <div class="dv-modes" role="tablist">${modes.map((m) => `<button class="dv-mode" data-mode="${m}" data-k="dv_v_${m}"></button>`).join('')}</div>
      <div class="dv-play">
        <div class="stage dv-stage"><canvas></canvas><div class="dv-ov"></div></div>
        <div class="dv-ctrl">
          <button class="ghost-btn" data-c="prev" data-k="dv_prev"></button>
          <button class="primary" data-c="play"></button>
          <button class="ghost-btn" data-c="next" data-k="dv_next"></button>
          <input type="range" min="0" max="${N - 0.001}" step="0.001" value="0" aria-label="timeline">
        </div>
      </div>
      <div class="dv-cards" hidden></div>
      <p class="dv-cap"><span data-kh="dv_chrLegend"></span> <span data-k="schematic"></span></p>
    </section>
    <aside class="panel dv-side" aria-live="polite"></aside>`;
  const canvas = el.querySelector('canvas'), ov = el.querySelector('.dv-ov'), slider = el.querySelector('input[type=range]');
  const side = el.querySelector('.dv-side'), cards = el.querySelector('.dv-cards'), playBox = el.querySelector('.dv-play'), ctrl = el.querySelector('.dv-ctrl');
  const st = { mode: 'watch', T: 0.62, playing: false, target: null, last: 0, dirty: true, fixed: null,
    order: null, name: null, tf: null, nameScore: [0, 0] };
  const stageIdx = () => clamp(Math.floor(st.T), 0, N - 1);
  function poseAt(T) {
    const i = clamp(Math.floor(T), 0, N - 1), f = T - i;
    if (i === 0) return keyPose(STAGES[0].id);
    return lerpPose(keyPose(STAGES[i - 1].id), keyPose(STAGES[i].id), ease(clamp(f / 0.6)));
  }
  let lastIdx = -1;
  function frame(now) {
    const dt = Math.min(0.1, (now - (st.last || now)) / 1000); st.last = now;
    if (st.playing) {
      st.T += dt / 2.6;
      if (st.target != null && st.T >= st.target) { st.T = st.target; st.playing = false; st.target = null; }
      if (st.T >= N - 0.001) { st.T = N - 0.001; st.playing = false; }
      st.dirty = true;
    }
    if (st.dirty && el.offsetParent !== null) {
      const ok = paint(canvas, st.fixed ?? poseAt(st.T));
      if (ok) st.dirty = false;
      if (!st.fixed) {
        slider.value = st.T;
        if (stageIdx() !== lastIdx || !st.playing) { lastIdx = stageIdx(); renderWatch(); }
      }
    }
    requestAnimationFrame(frame);
  }
  new ResizeObserver(() => { st.dirty = true; }).observe(canvas);
  const go = (T, animate) => { st.playing = false; st.target = null; st.T = clamp(T, 0, N - 0.001); if (animate) { st.target = st.T + 0.62; st.T = Math.floor(st.T); st.playing = true; } st.dirty = true; };
  ctrl.addEventListener('click', (e) => {
    const c = e.target.closest('[data-c]')?.dataset.c; const i = stageIdx();
    if (c === 'play') {
      if (st.playing) { st.playing = false; st.target = null; }
      else { if (st.T >= N - 0.01) st.T = 0; st.playing = true; st.target = null; }
      st.dirty = true; renderCtrl();
    } else if (c === 'next' && i < N - 1) { go(i + 1, true); }
    else if (c === 'prev') go(i > 0 ? i - 1 + (i - 1 ? 0.62 : 0) : 0);
  });
  slider.addEventListener('input', () => { st.playing = false; st.target = null; st.T = +slider.value; st.dirty = true; });

  function renderCtrl() {
    const b = ctrl.querySelector('[data-c=play]');
    b.textContent = t(st.playing ? 'dv_pause' : (st.T >= N - 0.01 ? 'dv_restart' : 'dv_play'));
  }
  function stageHead(s) {
    return `<div class="dv-stname">${esc(tr(s))}</div><div class="dv-la"><i class="la">${esc(s.la)}</i></div>
      <div class="dv-frow"><span class="muted">${t('dv_formula')}:</span> ${fml(s.formula)} ${s.note ? `<span class="muted">(${esc(tr(s, 'note'))})</span>` : ''}</div>`;
  }
  function renderWatch() {
    renderCtrl();
    if (st.mode !== 'watch') return;
    const i = stageIdx(), s = STAGES[i];
    ov.innerHTML = `<b>${esc(tr(s))}</b> ${fml(s.formula)}`;
    side.innerHTML = `${stageHead(s)}
      <div class="h">${t('dv_events')}</div><ul class="dv-ev">${tr(s, 'events').map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="h">${t('dv_stages')}</div>
      <ol class="dv-list">${STAGES.map((x, k) => `<li><button data-go="${k}" ${k === i ? 'aria-current="step"' : ''}><span>${esc(tr(x))}</span>${fml(x.formula)}</button></li>`).join('')}</ol>
      <p class="muted">${kind === 'mitosis' ? t('dv_cellMit') + ' ' : ''}${t('dv_fnote')}</p>`;
  }
  side.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'); if (g) { const k = +g.dataset.go; go(k ? k + 0.62 : 0); renderWatch(); return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    const act = a.dataset.act;
    if (act === 'nameStage' || act === 'nameF') answerName(act, a.dataset.v);
    else if (act === 'nameNext') { newName(); renderName(); }
    else if (act === 'orderCheck') { st.order.checked = true; renderOrder(); }
    else if (act === 'orderNew') { newOrder(); renderOrder(); }
    else if (act === 'tf') answerTF(+a.dataset.i, a.dataset.v === '1');
    else if (act === 'tfNew') { newTF(); renderTF(); }
  });

  /* --- задача «расставь по порядку» (митоз) --- */
  function newOrder() { st.order = { ids: shuffle([...MITOSIS_ORDER]), picked: [], checked: false }; }
  function renderOrder() {
    const o = st.order;
    cards.innerHTML = '';
    cards.className = 'dv-cards dv-grid';
    o.ids.forEach((id) => {
      const k = o.picked.indexOf(id), right = MITOSIS_ORDER.indexOf(id);
      const b = document.createElement('button');
      b.className = 'dv-card'; b.dataset.id = id;
      if (o.checked) b.classList.add(k === right ? 'right' : 'wrong');
      b.append(thumb(keyPose(id)));
      const badge = k >= 0 ? `<span class="dv-badge num">${k + 1}</span>` : '';
      const fix = o.checked && k !== right ? `<span class="dv-fix">${t('dv_correct', { x: right + 1 })} · ${esc(tr(MITOSIS.find((x) => x.id === id)))}</span>` : (o.checked ? `<span class="dv-fix ok">${esc(tr(MITOSIS.find((x) => x.id === id)))}</span>` : '');
      b.insertAdjacentHTML('beforeend', badge + fix);
      b.addEventListener('click', () => {
        if (o.checked) return;
        if (k >= 0) o.picked.splice(k, 1); else o.picked.push(id);
        renderOrder();
      });
      cards.append(b);
    });
    const allOk = o.checked && o.picked.every((id, k) => MITOSIS_ORDER[k] === id);
    let html = `<div class="h">${t('dv_v_order')}</div><p>${t('dv_order_task')}</p>`;
    if (!o.checked) {
      html += `<p class="muted">${t('dv_order_left', { n: o.ids.length - o.picked.length })}</p>
        <button class="primary wide" data-act="orderCheck" ${o.picked.length < o.ids.length ? 'disabled' : ''}>${t('check')}</button>`;
    } else {
      html += `<div class="result ${allOk ? 'ok' : 'bad'}"><h3>${t(allOk ? 'dv_order_ok' : 'dv_order_bad')}</h3>
        <ol>${MITOSIS_ORDER.map((id) => { const s = MITOSIS.find((x) => x.id === id); return `<li>${esc(tr(s))} — ${fml(s.formula)}</li>`; }).join('')}</ol></div>
        <button class="primary wide" data-act="orderNew">${t('again')}</button>`;
    }
    side.innerHTML = html;
  }

  /* --- задача «назови стадию и формулу» --- */
  function newName() {
    const pool = STAGES.filter((s) => s.quiz && s.id !== st.name?.id);
    const s = pool[Math.floor(Math.random() * pool.length)];
    const others = shuffle(STAGES.filter((x) => x.quiz && x.id !== s.id && tr(x) !== tr(s))).slice(0, 3);
    st.name = { id: s.id, opts: shuffle([s, ...others]).map((x) => x.id), stage: null, f: null };
    st.fixed = keyPose(s.id); st.dirty = true;
  }
  function answerName(act, v) {
    const n = st.name, s = STAGES.find((x) => x.id === n.id);
    if (act === 'nameStage' && !n.stage) n.stage = v;
    if (act === 'nameF' && !n.f) n.f = v;
    if (n.stage && n.f && !n.counted) { n.counted = true; st.nameScore[1]++; if (n.stage === s.id && n.f === s.qf) st.nameScore[0]++; }
    renderName();
  }
  function renderName() {
    const n = st.name, s = STAGES.find((x) => x.id === n.id);
    ov.innerHTML = '';
    let html = `<div class="h">${t('dv_v_name')}</div><div class="q-score">${scoreText(...st.nameScore)}</div><p>${t('dv_name_task')}</p>
      <p class="dv-qh">${t('dv_name_stage')}</p><div class="opts">${n.opts.map((id) => {
        const x = STAGES.find((y) => y.id === id), cls = n.stage ? (id === s.id ? 'right' : id === n.stage ? 'wrong' : '') : '';
        return `<button class="${cls}" data-act="nameStage" data-v="${id}" ${n.stage ? 'disabled' : ''}>${esc(tr(x))}</button>`;
      }).join('')}</div>
      <p class="dv-qh">${t('dv_name_formula')}</p><div class="dv-fopts">${FORMULAS.map((f) => {
        const cls = n.f ? (f === s.qf ? 'right' : f === n.f ? 'wrong' : '') : '';
        return `<button class="num ${cls}" data-act="nameF" data-v="${f}" ${n.f ? 'disabled' : ''}>${f}</button>`;
      }).join('')}</div>`;
    if (n.stage && n.f) {
      const ok = n.stage === s.id && n.f === s.qf;
      html += `<div class="result ${ok ? 'ok' : 'bad'}"><h3>${t(ok ? 'right' : 'wrong')}: ${esc(tr(s))} — ${fml(s.qf)}${s.note ? ` <span class="muted">(${esc(tr(s, 'note'))})</span>` : ''}</h3>
        <ul>${tr(s, 'events').map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <button class="primary wide" data-act="nameNext">${t('next')}</button>`;
    }
    html += `<p class="muted">${t('dv_fnote')}</p>`;
    side.innerHTML = html;
  }

  /* --- верно / неверно (мейоз) --- */
  function newTF() { st.tf = { order: shuffle(TF.map((_, i) => i)), ans: {} }; }
  function answerTF(i, v) { if (st.tf.ans[i] === undefined) st.tf.ans[i] = v; renderTF(); }
  function renderTF() {
    const o = st.tf, done = Object.keys(o.ans).length;
    const ok = Object.entries(o.ans).filter(([i, v]) => TF[i].ok === v).length;
    let html = `<div class="h">${t('dv_v_tf')}</div><div class="q-score">${scoreText(ok, done)}</div><p>${t('dv_tf_task')}</p><ol class="dv-tf">`;
    for (const i of o.order) {
      const q = TF[i], a = o.ans[i];
      const cls = (v) => (a === undefined ? '' : v === q.ok ? 'right' : v === a ? 'wrong' : '');
      html += `<li class="${a === undefined ? '' : a === q.ok ? 'ok' : 'bad'}"><p>${esc(tr(q))}</p><div class="row">
        <button class="ghost-btn ${cls(true)}" data-act="tf" data-i="${i}" data-v="1" ${a !== undefined ? 'disabled' : ''}>${t('dv_true')}</button>
        <button class="ghost-btn ${cls(false)}" data-act="tf" data-i="${i}" data-v="0" ${a !== undefined ? 'disabled' : ''}>${t('dv_false')}</button></div>
        ${a !== undefined ? `<p class="dv-why">${esc(tr(q, 'why'))}</p>` : ''}</li>`;
    }
    html += '</ol>';
    if (done === TF.length) html += `<div class="result ${ok >= TF.length - 1 ? 'ok' : 'bad'}"><h3>${t('dv_tf_done', { ok, n: TF.length })}</h3></div><button class="primary wide" data-act="tfNew">${t('again')}</button>`;
    side.innerHTML = html;
    // слева — сравнение итогов митоза и мейоза
    cards.className = 'dv-cards dv-cmp'; cards.innerHTML = '';
    const mit = mitosisPoses().cyto, mei = POSES.telo2;
    for (const [pose, key] of [[mit, 'dv_cmpMit'], [mei, 'dv_cmpMei']]) {
      const f = document.createElement('figure'); f.append(thumb(pose, 300, 240));
      f.insertAdjacentHTML('beforeend', `<figcaption>${t(key)}</figcaption>`); cards.append(f);
    }
  }

  function setMode(m) {
    st.mode = m; st.playing = false; st.target = null;
    el.querySelectorAll('.dv-mode').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.mode === m)));
    playBox.hidden = m === 'order' || m === 'tf';
    ctrl.hidden = m !== 'watch';
    cards.hidden = !(m === 'order' || m === 'tf');
    st.fixed = null; st.dirty = true;
    if (m === 'watch') { lastIdx = -1; renderWatch(); }
    else if (m === 'order') { if (!st.order) newOrder(); renderOrder(); }
    else if (m === 'name') { if (!st.name) newName(); else st.fixed = keyPose(st.name.id); renderName(); }
    else if (m === 'tf') { if (!st.tf) newTF(); renderTF(); }
  }
  el.querySelector('.dv-modes').addEventListener('click', (e) => { const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode); });
  function relabel() {
    el.querySelectorAll('[data-k]').forEach((x) => { x.textContent = t(x.dataset.k); });
    el.querySelectorAll('[data-kh]').forEach((x) => { x.innerHTML = t(x.dataset.kh); });
    setMode(st.mode);
  }
  onLang(relabel);
  el.querySelectorAll('[data-k]').forEach((x) => { x.textContent = t(x.dataset.k); });
  el.querySelectorAll('[data-kh]').forEach((x) => { x.innerHTML = t(x.dataset.kh); });
  setMode('watch');
  requestAnimationFrame(frame);
  return { st, setMode, go, STAGES, answerName, answerTF, pause: () => { st.playing = false; } };
}

/* ---------- Раздел ---------- */
const panes = {};
let tabs, rootEl;
function switchTo(id) {
  for (const k in panes) { panes[k].el.hidden = k !== id; panes[k].api?.pause?.(); }
  if (!panes[id]) {
    const el = document.createElement('div');
    rootEl.append(el);
    panes[id] = { el, api: id === 'onion' ? buildOnion(el) : buildSeq(el, id) };
  }
  panes[id].el.hidden = false;
  panes[id].api.scope?.invalidate();
  if (panes[id].api.st) panes[id].api.st.dirty = true;
}
window.__division = { panes };

export default {
  id: 'division',
  init(root) {
    rootEl = root;
    tabs = subTabs(root, 'division', [
      { id: 'onion', key: 'dv_tab_onion' }, { id: 'mitosis', key: 'dv_tab_mitosis' }, { id: 'meiosis', key: 'dv_tab_meiosis' },
    ], switchTo);
  },
  show(sub) { tabs.select(sub ?? tabs.current ?? 'onion'); },
};
