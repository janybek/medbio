// Раздел «Клетка»: устройство микроскопа, 3D-строение клетки, сравнение клеток.
// Всё содержание — в js/data/cell.js (ПРОВЕРИТЬ ПРЕПОДАВАТЕЛЮ).
import { t, tr, addStrings, onLang, shuffle, esc, lang } from '../i18n.js';
import { subTabs, scoreText, h } from '../ui.js';
import { SCOPE_PARTS, SCOPE_GROUPS, SCOPE_STEPS, ORGANELLES, COMPARE_COLS, COMPARE_ROWS } from '../data/cell.js';

addStrings({
  cell_sub_scope: 'Устройство микроскопа', cell_sub_3d: 'Строение клетки 3D', cell_sub_cmp: 'Сравнение клеток',
  cell_mode: 'Режим', cell_atlas: 'Атлас', cell_name: 'Назови', cell_find: 'Найди',
  cell_scopeHint: 'Наведите курсор или нажмите на часть микроскопа — она подсветится, а здесь появятся её название и назначение.',
  cell_pickPart: 'Выберите часть на рисунке или в списке.',
  cell_partsList: 'Части микроскопа', cell_group: 'Система: {g}',
  cell_qName: 'Как называется выделенная часть?', cell_qFind: 'Найдите на рисунке:',
  cell_qName3d: 'Как называется выделенный органоид?', cell_qFind3d: 'Найдите на модели (щёлкните):',
  cell_correctIs: 'Правильный ответ: {name}', cell_youPicked: 'Вы выбрали: {name}',
  cell_repeat: 'Повтор ошибок — осталось {n}', cell_errorsNext: 'Ошибок: {n}. Повторим их.',
  cell_done: 'Готово!', cell_doneTxt: 'С первого раза верно: {ok} из {n}.', cell_doneFix: 'Ошибки исправлены при повторе.',
  cell_orderH: 'Порядок работы с микроскопом',
  cell_orderTask: 'Расставьте шаги по порядку: перетащите за ⠿ или двигайте кнопками ▲ ▼.',
  cell_up: 'Выше', cell_down: 'Ниже', cell_drag: 'Перетащить',
  cell_orderOk: 'Порядок верный!', cell_orderBad: 'На своих местах: {k} из {n}. Шаги, отмеченные красным, стоят не там.',
  cell_showOrder: 'Показать правильный порядок', cell_shuffle: 'Перемешать',
  cell_svgTitle: 'Световой биологический микроскоп, вид сбоку',
  cell_cellType: 'Клетка', cell_animal: 'Животная', cell_plant: 'Растительная',
  cell_cut: 'Разрез: снять переднюю четверть', cell_resetView: 'Исходный вид',
  cell_hint3d: 'Вращайте мышью или пальцем, колесо или два пальца — масштаб. Щёлкните органоид.',
  cell_orgList: 'Органоиды', cell_loading: 'Загрузка 3D-модели…',
  cell_noGL: 'Не удалось запустить 3D (WebGL недоступен в этом браузере).',
  cell_pickOrg: 'Щёлкните органоид на модели или выберите его в списке.',
  cell_cmpTask: 'Отметьте, у каких клеток есть признак (можно несколько). Затем нажмите «Проверить».',
  cell_statement: 'Признак', cell_cmpScore: 'Строк без ошибок: {k} из {n}',
  cell_legend: 'зелёный — верно, красный — лишняя отметка, пунктир — пропущено, серый — не оценивается',
  cell_cmpAllOk: 'Всё верно!', cell_cmpSome: 'Есть ошибки — смотрите пояснения под строками.',
  cell_euk: 'Эукариоты',
}, {
  cell_sub_scope: 'Microscope parts', cell_sub_3d: 'Cell structure 3D', cell_sub_cmp: 'Comparing cells',
  cell_mode: 'Mode', cell_atlas: 'Atlas', cell_name: 'Name it', cell_find: 'Find it',
  cell_scopeHint: 'Hover over or tap a part of the microscope — it is highlighted and its name and purpose appear here.',
  cell_pickPart: 'Choose a part on the drawing or in the list.',
  cell_partsList: 'Parts of the microscope', cell_group: 'System: {g}',
  cell_qName: 'What is the highlighted part called?', cell_qFind: 'Find on the drawing:',
  cell_qName3d: 'What is the highlighted organelle called?', cell_qFind3d: 'Find on the model (click it):',
  cell_correctIs: 'Correct answer: {name}', cell_youPicked: 'You chose: {name}',
  cell_repeat: 'Repeating mistakes — {n} left', cell_errorsNext: 'Mistakes: {n}. Let us repeat them.',
  cell_done: 'Done!', cell_doneTxt: 'Correct at the first attempt: {ok} of {n}.', cell_doneFix: 'Mistakes were corrected on repetition.',
  cell_orderH: 'How to work with the microscope',
  cell_orderTask: 'Put the steps in order: drag by ⠿ or move them with the ▲ ▼ buttons.',
  cell_up: 'Up', cell_down: 'Down', cell_drag: 'Drag',
  cell_orderOk: 'The order is correct!', cell_orderBad: 'In the right place: {k} of {n}. Steps marked red are misplaced.',
  cell_showOrder: 'Show the correct order', cell_shuffle: 'Shuffle',
  cell_svgTitle: 'Light biological microscope, side view',
  cell_cellType: 'Cell', cell_animal: 'Animal', cell_plant: 'Plant',
  cell_cut: 'Cutaway: remove the front quarter', cell_resetView: 'Reset view',
  cell_hint3d: 'Rotate with the mouse or a finger; wheel or two fingers to zoom. Click an organelle.',
  cell_orgList: 'Organelles', cell_loading: 'Loading the 3D model…',
  cell_noGL: 'Could not start 3D (WebGL is not available in this browser).',
  cell_pickOrg: 'Click an organelle on the model or choose it in the list.',
  cell_cmpTask: 'Tick the cells that have the feature (several are possible). Then press “Check”.',
  cell_statement: 'Feature', cell_cmpScore: 'Rows without mistakes: {k} of {n}',
  cell_legend: 'green — correct, red — extra tick, dashed — missed, grey — not graded',
  cell_cmpAllOk: 'All correct!', cell_cmpSome: 'There are mistakes — see the notes under the rows.',
  cell_euk: 'Eukaryotes',
});

const otherName = (o) => (lang === 'en' ? o.ru : o.en);
const laHtml = (o) => (o.la ? `<i class="la">${esc(o.la)}</i>` : '');

// Карточка части / органоида
function cardHtml(o, extra = '') {
  return `<div class="card cell-card">
    <div class="cell-card-name">${esc(tr(o))}</div>
    ${o.la ? `<div class="cell-card-la">${laHtml(o)}</div>` : ''}
    <div class="cell-card-alt muted">${esc(otherName(o))}</div>
    ${extra}
    <p class="cell-card-fn">${esc(tr(o, 'fn'))}</p>
  </div>`;
}

// ---------- Тренажёр «Назови / Найди» (общий для микроскопа и клетки) ----------
// view: { clear(), mark(id, kind) } — kind: 'hl' (выделено), 'ok', 'bad'
function makeDrill(host, { pool, mode, view, qName, qFind }) {
  const st = { queue: shuffle(pool.slice()), i: 0, ok: 0, done: 0, total: pool.length, errors: [], round: 1, ans: null, opts: [], end: false, roundMsg: '' };
  const cur = () => st.queue[st.i];
  function prepare() {
    view.clear(); st.ans = null;
    const it = cur(); if (!it) return;
    if (mode === 'name') {
      st.opts = shuffle([it, ...shuffle(pool.filter((x) => x !== it)).slice(0, 3)]);
      view.mark(it.id, 'hl');
    }
  }
  function answer(id) {
    if (st.ans || st.end) return;
    const it = cur(); const good = id === it.id;
    st.ans = { id, good };
    if (st.round === 1) { st.done++; if (good) st.ok++; }
    if (!good && !st.errors.includes(it)) st.errors.push(it);
    view.clear();
    view.mark(it.id, good ? 'ok' : 'show');
    if (!good && mode === 'find') view.mark(id, 'bad');
    render();
  }
  function next() {
    st.i++; st.roundMsg = '';
    if (st.i >= st.queue.length) {
      if (st.errors.length) { st.roundMsg = t('cell_errorsNext', { n: st.errors.length }); st.queue = shuffle(st.errors); st.errors = []; st.i = 0; st.round++; }
      else { st.end = true; view.clear(); render(); return; }
    }
    prepare(); render();
  }
  function render() {
    const score = `<div class="q-score">${scoreText(st.ok, st.done)}${st.round > 1 && !st.end ? ` · <span class="cell-rep">${t('cell_repeat', { n: st.queue.length - st.i })}</span>` : ''}</div>`;
    if (st.end) {
      host.innerHTML = `${score}<div class="result ok"><h3>${t('cell_done')}</h3><p>${t('cell_doneTxt', { ok: st.ok, n: st.total })}${st.round > 1 ? ' ' + t('cell_doneFix') : ''}</p>
        <button class="primary" data-act="again">${t('again')}</button></div>`;
      host.querySelector('[data-act=again]').onclick = () => { Object.assign(st, { queue: shuffle(pool.slice()), i: 0, ok: 0, done: 0, errors: [], round: 1, end: false }); prepare(); render(); };
      return;
    }
    const it = cur();
    host.dataset.cur = it.id; // для автотеста
    let body = st.roundMsg ? `<p class="cell-round">${esc(st.roundMsg)}</p>` : '';
    if (mode === 'name') {
      body += `<p class="task cell-q">${esc(qName())}</p><div class="opts">${st.opts.map((o) => {
        let cls = '';
        if (st.ans) { if (o === it) cls = 'right'; else if (o.id === st.ans.id) cls = 'wrong'; }
        return `<button data-id="${o.id}" class="${cls}" ${st.ans ? 'disabled' : ''}>${esc(tr(o))}${o.la ? ` <span class="cell-opt-la">${laHtml(o)}</span>` : ''}</button>`;
      }).join('')}</div>`;
    } else {
      body += `<p class="task cell-q">${esc(qFind())}</p><div class="cell-target">${esc(tr(it))} ${laHtml(it)}</div>`;
    }
    if (st.ans) {
      const picked = pool.find((x) => x.id === st.ans.id);
      body += `<div class="result ${st.ans.good ? 'ok' : 'bad'}"><h3>${st.ans.good ? t('right') : t('wrong')}</h3>
        ${!st.ans.good && picked && mode === 'find' ? `<p class="muted">${esc(t('cell_youPicked', { name: tr(picked) }))}</p>` : ''}
        ${!st.ans.good ? `<p><b>${esc(t('cell_correctIs', { name: tr(it) }))}</b></p>` : ''}
        <p class="cell-card-fn">${esc(tr(it, 'fn'))}</p>
        <button class="primary" data-act="next">${t('next')}</button></div>`;
    }
    host.innerHTML = score + body;
    host.querySelectorAll('.opts button').forEach((b) => { b.onclick = () => answer(b.dataset.id); });
    const nb = host.querySelector('[data-act=next]'); if (nb) { nb.onclick = next; }
  }
  prepare(); render();
  return { render, pick(id) { if (mode === 'find') answer(id); }, get mode() { return mode; } };
}

// Переключатель режимов (Атлас / Назови / Найди)
function modeChips(name, cur) {
  return `<fieldset class="chips cell-modes"><legend>${t('cell_mode')}</legend>
    ${['atlas', 'name', 'find'].map((m) => `<label><input type="radio" name="${name}" value="${m}" ${m === cur ? 'checked' : ''}>${t('cell_' + m)}</label>`).join('')}</fieldset>`;
}

// =====================================================================
// 1. Устройство микроскопа
// =====================================================================
// Схема: ось тубуса x=170 (в координатах группы), штатив справа.
const SCOPE_SVG = `
<svg viewBox="0 0 560 540" class="cell-scope-svg" role="img">
<title></title>
<defs>
  <linearGradient id="cgBody" x1="0" x2="1"><stop offset="0" stop-color="#E4ECE7"/><stop offset=".55" stop-color="#C3D2CA"/><stop offset="1" stop-color="#8FA69B"/></linearGradient>
  <linearGradient id="cgBodyV" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E4ECE7"/><stop offset="1" stop-color="#9AB0A5"/></linearGradient>
  <linearGradient id="cgChrome" x1="0" x2="1"><stop offset="0" stop-color="#F4F7F7"/><stop offset=".45" stop-color="#9AA7A5"/><stop offset=".7" stop-color="#E8EEEE"/><stop offset="1" stop-color="#8C9997"/></linearGradient>
  <linearGradient id="cgBlack" x1="0" x2="1"><stop offset="0" stop-color="#5A6461"/><stop offset=".4" stop-color="#2A3230"/><stop offset="1" stop-color="#171C1B"/></linearGradient>
  <radialGradient id="cgKnob"><stop offset="0" stop-color="#5A6461"/><stop offset="1" stop-color="#1B2120"/></radialGradient>
  <linearGradient id="cgRay" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#F7E3A1" stop-opacity=".0"/><stop offset=".3" stop-color="#F7E3A1" stop-opacity=".55"/><stop offset="1" stop-color="#F7E3A1" stop-opacity=".15"/></linearGradient>
</defs>
<g transform="translate(110,6)">
  <ellipse cx="190" cy="522" rx="150" ry="7" fill="#000" opacity=".35"/>
  <path d="M166 300 L174 300 L176 446 L164 446 Z" fill="url(#cgRay)"/>

  <g class="mpart" data-part="base">
    <path d="M50 518 L322 518 L312 490 Q308 482 296 482 L76 482 Q66 482 62 490 Z" fill="url(#cgBodyV)" stroke="#0B1512" stroke-width="1.5"/>
    <path d="M62 494 L312 494" stroke="#fff" stroke-opacity=".35"/>
  </g>

  <g class="mpart" data-part="arm">
    <path d="M254 484 L302 484 L302 352 C314 302 320 232 302 178 C290 142 252 120 192 118 L192 170 C228 172 254 188 260 218 C266 252 262 300 254 352 Z" fill="url(#cgBody)" stroke="#0B1512" stroke-width="1.5"/>
    <path d="M296 350 C306 300 312 236 296 186" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>
  </g>
  <!-- кронштейны (не подписываются) -->
  <rect x="186" y="356" width="72" height="7" fill="url(#cgBodyV)" stroke="#0B1512"/>
  <path d="M256 428 H210 Q200 428 200 438 V444" fill="none" stroke="#B9C9C1" stroke-width="5"/>
  <path d="M256 428 H210 Q200 428 200 438 V444" fill="none" stroke="#0B1512" stroke-width="1" opacity=".6"/>

  <g class="mpart" data-part="tube">
    <rect x="150" y="62" width="40" height="156" fill="url(#cgBody)" stroke="#0B1512" stroke-width="1.5"/>
    <rect x="148" y="62" width="44" height="8" fill="url(#cgChrome)" stroke="#0B1512"/>
    <rect x="148" y="208" width="44" height="10" fill="url(#cgChrome)" stroke="#0B1512"/>
  </g>
  <g class="mpart" data-part="ocular">
    <rect x="156" y="30" width="28" height="34" fill="url(#cgBlack)" stroke="#0B1512"/>
    <rect x="152" y="20" width="36" height="12" rx="2" fill="url(#cgBlack)" stroke="#0B1512"/>
    <ellipse cx="170" cy="20" rx="13" ry="2.5" fill="#9FD3E0"/>
    <text x="170" y="52" text-anchor="middle" class="cell-svg-engr">10×</text>
  </g>
  <g class="mpart" data-part="revolver">
    <path d="M140 218 L200 218 L208 231 Q170 252 132 231 Z" fill="url(#cgChrome)" stroke="#0B1512" stroke-width="1.5"/>
  </g>
  <g class="mpart" data-part="objective">
    <g transform="rotate(34 170 232)"><path d="M161 238 L179 238 L177 278 L173 288 L167 288 L163 278 Z" fill="url(#cgChrome)" stroke="#0B1512"/><rect x="161" y="258" width="18" height="4" fill="#E2C044"/></g>
    <g transform="rotate(-34 170 232)"><path d="M161 238 L179 238 L177 284 L173 296 L167 296 L163 284 Z" fill="url(#cgChrome)" stroke="#0B1512"/><rect x="161" y="262" width="18" height="4" fill="#3F7FC4"/></g>
    <path d="M160 238 L180 238 L178 286 L174 302 L166 302 L162 286 Z" fill="url(#cgChrome)" stroke="#0B1512" stroke-width="1.2"/>
    <rect x="160" y="262" width="20" height="4" fill="#C8463A"/>
  </g>
  <!-- препарат (не подписывается) -->
  <rect x="104" y="324" width="132" height="5" fill="#CFE9F2" opacity=".9" stroke="#7FA9B8" stroke-width=".8"/>
  <ellipse cx="170" cy="324" rx="11" ry="1.6" fill="#D27FA0"/>
  <g class="mpart" data-part="stage">
    <rect x="76" y="329" width="228" height="15" rx="2" fill="url(#cgBlack)" stroke="#0B1512"/>
    <path d="M78 331 H300" stroke="#fff" stroke-opacity=".25"/>
  </g>
  <g class="mpart" data-part="clips">
    <rect class="hit" x="82" y="312" width="66" height="18"/><rect class="hit" x="192" y="312" width="66" height="18"/>
    <path d="M92 324 L144 321 L144 324 L92 328 Z" fill="url(#cgChrome)" stroke="#0B1512" stroke-width=".8"/>
    <circle cx="94" cy="324" r="5" fill="url(#cgChrome)" stroke="#0B1512"/>
    <path d="M248 324 L196 321 L196 324 L248 328 Z" fill="url(#cgChrome)" stroke="#0B1512" stroke-width=".8"/>
    <circle cx="246" cy="324" r="5" fill="url(#cgChrome)" stroke="#0B1512"/>
  </g>
  <g class="mpart" data-part="condenser">
    <path d="M152 346 L188 346 L186 380 L154 380 Z" fill="url(#cgBlack)" stroke="#0B1512"/>
    <ellipse cx="170" cy="346.5" rx="16" ry="2" fill="#9FD3E0"/>
  </g>
  <g class="mpart" data-part="iris">
    <rect class="hit" x="100" y="376" width="104" height="24"/>
    <rect x="140" y="381" width="60" height="7" rx="2" fill="url(#cgChrome)" stroke="#0B1512"/>
    <path d="M141 385 L116 393" stroke="#C8D1CF" stroke-width="3" stroke-linecap="round"/>
    <circle cx="113" cy="394" r="5" fill="url(#cgKnob)" stroke="#0B1512"/>
  </g>
  <g class="mpart" data-part="mirror">
    <g transform="rotate(-12 170 448)">
      <ellipse cx="170" cy="448" rx="33" ry="11" fill="url(#cgChrome)" stroke="#0B1512" stroke-width="1.5"/>
      <ellipse cx="170" cy="446" rx="27" ry="7" fill="#D8ECF2"/>
      <path d="M150 444 Q165 440 182 442" stroke="#fff" stroke-width="2" fill="none"/>
    </g>
  </g>
  <g class="mpart" data-part="macro">
    <circle cx="296" cy="262" r="22" fill="url(#cgKnob)" stroke="#0B1512" stroke-width="1.5"/>
    <circle cx="296" cy="262" r="20" fill="none" stroke="#8E9B98" stroke-width="3" stroke-dasharray="2 3"/>
    <circle cx="296" cy="262" r="12" fill="url(#cgChrome)" stroke="#0B1512"/>
    <circle cx="296" cy="262" r="3" fill="#2A3230"/>
  </g>
  <g class="mpart" data-part="micro">
    <circle cx="280" cy="410" r="13" fill="url(#cgKnob)" stroke="#0B1512" stroke-width="1.5"/>
    <circle cx="280" cy="410" r="11" fill="none" stroke="#8E9B98" stroke-width="2" stroke-dasharray="1.5 2"/>
    <circle cx="280" cy="410" r="6" fill="url(#cgChrome)" stroke="#0B1512"/>
  </g>
</g>
<g class="cell-svg-label" hidden><line/><rect rx="6"/><text/></g>
</svg>`;

// точки выносок (в координатах svg, с учётом translate(110,6)) и сторона подписи
const SCOPE_ANCHORS = {
  ocular: [266, 32, 'l'], tube: [260, 140, 'l'], revolver: [246, 234, 'l'], objective: [264, 280, 'l'], clips: [204, 330, 'l'],
  condenser: [266, 370, 'l'], iris: [222, 400, 'l'], mirror: [250, 452, 'l'], base: [176, 506, 'l'],
  arm: [414, 190, 'r'], macro: [428, 268, 'r'], stage: [404, 342, 'r'], micro: [403, 416, 'r'],
};

function initScope(root) {
  const wrap = h(`<div class="layout-3 cell-scope">
    <aside class="panel cell-left"></aside>
    <section class="bench">
      <div class="stage cell-scope-stage">${SCOPE_SVG}</div>
      <p class="muted cell-schem" data-i18n="schematic"></p>
    </section>
    <aside class="panel cell-order"></aside>
  </div>`);
  root.append(wrap);
  const left = wrap.querySelector('.cell-left');
  const svg = wrap.querySelector('svg');
  const label = svg.querySelector('.cell-svg-label');
  const parts = new Map([...svg.querySelectorAll('.mpart')].map((g) => [g.dataset.part, g]));
  let mode = 'atlas', sel = null, drill = null;

  let lastLabel = null;
  function showLabel(id) {
    lastLabel = id;
    const a = SCOPE_ANCHORS[id]; const p = SCOPE_PARTS.find((x) => x.id === id);
    if (!a || !p) { label.toggleAttribute('hidden', true); return; }
    label.toggleAttribute('hidden', false);
    const [x, y, side] = a;
    const tx = side === 'l' ? 8 : 552;
    const text = label.querySelector('text'); text.textContent = tr(p);
    text.setAttribute('x', side === 'l' ? tx + 8 : tx - 8); text.setAttribute('y', y + 5);
    text.setAttribute('text-anchor', side === 'l' ? 'start' : 'end');
    const w = text.getComputedTextLength ? text.getComputedTextLength() + 16 : 120;
    const r = label.querySelector('rect');
    r.setAttribute('x', side === 'l' ? tx : tx - w); r.setAttribute('y', y - 12); r.setAttribute('width', w); r.setAttribute('height', 24);
    const l = label.querySelector('line');
    l.setAttribute('x1', side === 'l' ? tx + w : tx - w); l.setAttribute('y1', y); l.setAttribute('x2', x); l.setAttribute('y2', y);
  }
  const view = {
    clear() { parts.forEach((g) => g.classList.remove('hl', 'ok', 'bad', 'show')); label.toggleAttribute('hidden', true); },
    mark(id, kind) { parts.get(id)?.classList.add(kind); if (kind === 'ok' || kind === 'show') showLabel(id); },
  };
  function select(id) {
    sel = id; view.clear(); if (id) { view.mark(id, 'hl'); showLabel(id); }
    renderLeft();
  }
  parts.forEach((g, id) => {
    g.addEventListener('pointerenter', (e) => { if (mode === 'atlas' && e.pointerType === 'mouse') select(id); });
    g.addEventListener('click', () => { if (mode === 'atlas') select(id); else drill?.pick(id); });
  });

  left.innerHTML = '<div class="cell-modebox"></div><div class="cell-content"></div>';
  const modeBox = left.querySelector('.cell-modebox'), content = left.querySelector('.cell-content');
  function renderModes() {
    modeBox.innerHTML = modeChips('scopeMode', mode);
    modeBox.querySelectorAll('input').forEach((r) => {
      r.onchange = () => { mode = r.value; drill = null; sel = null; view.clear(); renderLeft(true); };
    });
  }
  function renderLeft(fresh = false) {
    svg.querySelector('title').textContent = t('cell_svgTitle');
    if (mode !== 'atlas') {
      if (fresh || !drill) drill = makeDrill(content, { pool: SCOPE_PARTS, mode, view, qName: () => t('cell_qName'), qFind: () => t('cell_qFind') });
      else drill.render();
      return;
    }
    const p = SCOPE_PARTS.find((x) => x.id === sel);
    content.innerHTML = (p ? cardHtml(p, `<div class="cell-group muted">${esc(t('cell_group', { g: tr(SCOPE_GROUPS[p.group]) }))}</div>`) : `<p class="muted">${t('cell_scopeHint')}</p>`) +
      `<div class="h">${t('cell_partsList')}</div><div class="cell-list">${SCOPE_PARTS.map((x) =>
        `<button class="ghost-btn ${x.id === sel ? 'on' : ''}" data-id="${x.id}">${esc(tr(x))}</button>`).join('')}</div>`;
    content.querySelectorAll('.cell-list button').forEach((b) => { b.onclick = () => select(b.dataset.id); });
  }
  renderModes(); renderLeft();
  initOrder(wrap.querySelector('.cell-order'));
  onLang(() => {
    renderModes(); renderLeft();
    if (!label.hasAttribute('hidden') && lastLabel) showLabel(lastLabel);
  });
}

// Порядок работы с микроскопом
function initOrder(host) {
  let order = [];
  let checked = false;
  function reset() { do { order = shuffle(SCOPE_STEPS.map((_, i) => i)); } while (order.every((v, i) => v === i)); checked = false; }
  reset();
  function render() {
    host.innerHTML = `<div class="h">${t('cell_orderH')}</div><p class="muted">${t('cell_orderTask')}</p>
      <ol class="cell-steps">${order.map((s, pos) => {
        const cls = checked ? (s === pos ? 'right' : 'wrong') : '';
        return `<li class="${cls}" data-pos="${pos}"><span class="cell-grip" title="${t('cell_drag')}" aria-hidden="true">⠿</span>
          <span class="cell-step-n num">${pos + 1}</span><span class="cell-step-t">${esc(tr(SCOPE_STEPS[s]))}</span>
          <span class="cell-step-btns"><button class="ghost-btn" data-mv="-1" aria-label="${t('cell_up')}" ${pos === 0 ? 'disabled' : ''}>▲</button>
          <button class="ghost-btn" data-mv="1" aria-label="${t('cell_down')}" ${pos === order.length - 1 ? 'disabled' : ''}>▼</button></span></li>`;
      }).join('')}</ol>
      <div class="row"><button class="primary" data-act="check">${t('check')}</button><button class="ghost-btn" data-act="shuffle">${t('cell_shuffle')}</button></div>
      <div class="cell-order-res"></div>`;
    if (checked) {
      const k = order.filter((s, i) => s === i).length;
      host.querySelector('.cell-order-res').innerHTML = k === order.length
        ? `<div class="result ok"><h3>${t('cell_orderOk')}</h3></div>`
        : `<div class="result bad"><h3>${t('wrong')}</h3><p>${t('cell_orderBad', { k, n: order.length })}</p>
           <button class="ghost-btn" data-act="show">${t('cell_showOrder')}</button></div>`;
    }
    host.querySelectorAll('[data-mv]').forEach((b) => {
      b.onclick = () => { const pos = +b.closest('li').dataset.pos; const to = pos + +b.dataset.mv; [order[pos], order[to]] = [order[to], order[pos]]; checked = false; render();
        host.querySelector(`li[data-pos="${to}"] [data-mv="${b.dataset.mv}"]`)?.focus(); };
    });
    host.querySelector('[data-act=check]').onclick = () => { checked = true; render(); };
    host.querySelector('[data-act=shuffle]').onclick = () => { reset(); render(); };
    const sb = host.querySelector('[data-act=show]'); if (sb) sb.onclick = () => { order = SCOPE_STEPS.map((_, i) => i); checked = true; render(); };
    host.querySelectorAll('.cell-grip').forEach((g) => g.addEventListener('pointerdown', startDrag));
  }
  // перетаскивание пальцем или мышью за «⠿»
  function startDrag(e) {
    e.preventDefault();
    const li = e.target.closest('li'); const list = li.parentElement;
    const from = +li.dataset.pos; let to = from;
    li.classList.add('drag'); list.classList.add('dragging');
    const y0 = e.clientY;
    const items = [...list.children];
    const mids = items.map((x) => { const r = x.getBoundingClientRect(); return r.top + r.height / 2; });
    const move = (ev) => {
      const dy = ev.clientY - y0; li.style.transform = `translateY(${dy}px)`;
      const y = mids[from] + dy;
      to = 0; for (let i = 0; i < mids.length; i++) if (i !== from && y > mids[i]) to = i < from ? i + 1 : i;
      if (y > mids[from] && to < from) to = from;
      items.forEach((x, i) => { x.classList.toggle('drop-before', i === to && to < from); x.classList.toggle('drop-after', i === to && to > from); });
    };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      if (to !== from) { const [v] = order.splice(from, 1); order.splice(to, 0, v); checked = false; }
      render();
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }
  render();
  onLang(render);
}

// =====================================================================
// 2. Строение клетки 3D (three.js, модель из примитивов)
// =====================================================================
const SHELLS = new Set(['membrane', 'wall', 'vacuole']);
const HL = { hl: 0xffc94d, ok: 0x3fd07a, show: 0x3fd07a, bad: 0xff4a2a };

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

async function createCellView(stage, { onPick }) {
  const THREE = await import('three');
  const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
  const { Vector3: V3 } = THREE;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.localClippingEnabled = true;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.domElement.className = 'cell-gl';
  stage.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.12;
  controls.minDistance = 4; controls.maxDistance = 40;
  scene.add(new THREE.HemisphereLight(0xf4fff8, 0x2a3a34, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 2.4); sun.position.set(6, 12, 9); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xbfe0ff, 0.8); fill.position.set(-8, -3, -6); scene.add(fill);
  camera.add(new THREE.PointLight(0xffffff, 18, 0, 1.6)); scene.add(camera);

  // разрез: убрать четверть x>0, z>0 (обе плоскости сразу — clipIntersection)
  const cutPlanes = [new THREE.Plane(new V3(-1, 0, 0), 0), new THREE.Plane(new V3(0, 0, -1), 0)];
  const inQuad = (p, m = 0) => p.x > m && p.z > m;

  const cells = {};
  let cur = null, cut = true;
  const marks = new Map();

  function build(kind) {
    const R = rng(kind === 'animal' ? 7 : 11);
    const group = new THREE.Group();
    const reg = new Map(); const pickables = []; const clipMats = []; const discrete = []; const cutOnly = [];
    const regOf = (id) => { if (!reg.has(id)) reg.set(id, { mats: new Set() }); return reg.get(id); };
    function M(id, color, o = {}, clip = false) {
      const { basic, ...rest } = o;
      const m = basic ? new THREE.LineBasicMaterial({ color, ...rest }) : new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...rest });
      m.userData.base = m.color.clone(); m.userData.org = id;
      regOf(id).mats.add(m);
      if (clip) { clipMats.push(m); m.userData.clip = true; }
      return m;
    }
    function add(obj, id, parent = group) { obj.userData.org = id; obj.traverse((c) => { c.userData.org = id; }); parent.add(obj); pickables.push(obj); return obj; }
    const disc = (obj) => { discrete.push(obj); return obj; };
    const sph = (r, w = 20, hh = 14) => new THREE.SphereGeometry(r, w, hh);
    // кромка разреза эллипсоида (центр c, полуоси a)
    function rim(c, a, mat, id, rad = 0.045) {
      const g = new THREE.Group();
      for (const ax of ['x', 'z']) {
        const k = 1 - (c[ax] / a[ax]) ** 2; if (k <= 0) continue;
        const pts = []; const runs = [];
        for (let i = 0; i < 160; i++) {
          const tt = (i / 160) * Math.PI * 2; let p;
          if (ax === 'x') p = new V3(0, c.y + a.y * Math.sqrt(k) * Math.cos(tt), c.z + a.z * Math.sqrt(k) * Math.sin(tt));
          else p = new V3(c.x + a.x * Math.sqrt(k) * Math.sin(tt), c.y + a.y * Math.sqrt(k) * Math.cos(tt), 0);
          const ok = ax === 'x' ? p.z >= 0 : p.x >= 0;
          if (ok) pts.push(p); else if (pts.length) { runs.push(pts.splice(0)); }
        }
        if (pts.length) runs.push(pts);
        if (runs.length === 2) runs[0] = runs[1].concat(runs[0]), runs.pop();
        for (const r of runs) if (r.length > 2) g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(r), r.length, rad, 6), mat));
      }
      add(g, id); cutOnly.push(g); return g;
    }
    // точка внутри эллипсоида / коробки с отбраковкой
    const occ = [];
    function place(test, rad, tries = 600) {
      for (let i = 0; i < tries; i++) {
        const p = test.sample();
        if (!test.ok(p, rad)) continue;
        if (occ.some((o) => o.p.distanceTo(p) < o.r + rad)) continue;
        occ.push({ p, r: rad }); return p;
      }
      return null;
    }
    const randDir = () => new V3(R() * 2 - 1, R() * 2 - 1, R() * 2 - 1).normalize();

    let N, NR, space, shape;
    if (kind === 'animal') {
      const A = new V3(6, 5.1, 6);
      shape = { A };
      // плазмолемма
      const memMat = M('membrane', '#E9A6A0', { transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, roughness: 0.3 }, true);
      const mem = new THREE.Mesh(sph(1, 64, 44), memMat); mem.scale.copy(A); add(mem, 'membrane');
      const memEdge = new THREE.Mesh(sph(1, 64, 44), M('membrane', '#F4C7C1', { transparent: true, opacity: 0.12, side: THREE.BackSide, depthWrite: false }, true));
      memEdge.scale.copy(A).multiplyScalar(0.985); add(memEdge, 'membrane');
      rim(new V3(0, 0, 0), A, M('membrane', '#E58F88', { roughness: 0.4 }), 'membrane', 0.07);
      N = new V3(-0.4, 0.2, -0.4); NR = 1.75;
      space = {
        sample: () => new V3((R() * 2 - 1) * A.x, (R() * 2 - 1) * A.y, (R() * 2 - 1) * A.z),
        ok: (p, r) => {
          const e = (p.x / (A.x - r - 0.35)) ** 2 + (p.y / (A.y - r - 0.35)) ** 2 + (p.z / (A.z - r - 0.35)) ** 2;
          return e < 1 && p.distanceTo(N) > NR + 0.35 + r;
        },
      };
    } else {
      const W = new V3(5.8, 3.7, 3.7), T = 0.34; // наружные полуразмеры стенки и толщина
      shape = { W };
      const wallMat = M('wall', '#C9E08E', { transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, roughness: 0.8 }, true);
      const slabs = [
        [new V3(T, 2 * W.y, 2 * W.z), new V3(W.x - T / 2, 0, 0)], [new V3(T, 2 * W.y, 2 * W.z), new V3(-W.x + T / 2, 0, 0)],
        [new V3(2 * W.x, T, 2 * W.z), new V3(0, W.y - T / 2, 0)], [new V3(2 * W.x, T, 2 * W.z), new V3(0, -W.y + T / 2, 0)],
        [new V3(2 * W.x, 2 * W.y, T), new V3(0, 0, W.z - T / 2)], [new V3(2 * W.x, 2 * W.y, T), new V3(0, 0, -W.z + T / 2)],
      ];
      for (const [s, p] of slabs) { const m = new THREE.Mesh(new THREE.BoxGeometry(s.x, s.y, s.z), wallMat); m.position.copy(p); add(m, 'wall'); }
      // срез стенки — сплошные П-образные грани
      const cutMat = M('wall', '#8FAE55', { side: THREE.DoubleSide, roughness: 0.9 });
      const uShape = (L) => { const s = new THREE.Shape(); s.moveTo(0, -W.y); s.lineTo(L, -W.y); s.lineTo(L, W.y); s.lineTo(0, W.y); s.lineTo(0, W.y - T); s.lineTo(L - T, W.y - T); s.lineTo(L - T, -W.y + T); s.lineTo(0, -W.y + T); s.closePath(); return new THREE.ShapeGeometry(s); };
      const fx = new THREE.Mesh(uShape(W.z), cutMat); fx.rotation.y = -Math.PI / 2; fx.position.x = 0.001; // плоскость x=0, вдоль +z
      const fz = new THREE.Mesh(uShape(W.x), cutMat); fz.position.z = 0.001;
      add(fx, 'wall'); add(fz, 'wall'); cutOnly.push(fx, fz);
      // плазмолемма — прилегает к стенке
      const P = new V3(W.x - T - 0.07, W.y - T - 0.07, W.z - T - 0.07);
      const memMat = M('membrane', '#E9A6A0', { transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false }, true);
      const mem = new THREE.Mesh(new THREE.BoxGeometry(2 * P.x, 2 * P.y, 2 * P.z), memMat); add(mem, 'membrane');
      const lineMat = M('membrane', '#E58F88', { roughness: 0.4 });
      const seg = (a, b) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 1, 0.05, 6), lineMat);
      const rimG = new THREE.Group();
      rimG.add(seg(new V3(0, -P.y, 0), new V3(0, -P.y, P.z)), seg(new V3(0, -P.y, P.z), new V3(0, P.y, P.z)), seg(new V3(0, P.y, P.z), new V3(0, P.y, 0)));
      rimG.add(seg(new V3(0, -P.y, 0), new V3(P.x, -P.y, 0)), seg(new V3(P.x, -P.y, 0), new V3(P.x, P.y, 0)), seg(new V3(P.x, P.y, 0), new V3(0, P.y, 0)));
      add(rimG, 'membrane'); cutOnly.push(rimG);
      // центральная вакуоль
      const VC = new V3(0.7, -0.05, -0.15), VA = new V3(3.75, 2.35, 2.35);
      const vacMat = M('vacuole', '#8EC6E8', { transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, roughness: 0.15 }, true);
      const vac = new THREE.Mesh(sph(1, 48, 32), vacMat); vac.scale.copy(VA); vac.position.copy(VC); add(vac, 'vacuole');
      rim(VC, VA, M('vacuole', '#4F98C8', { roughness: 0.3 }), 'vacuole', 0.05);
      // плазмодесмы — группы каналов в стенке
      const pdMat = M('plasmod', '#C98B4B', { roughness: 0.5 });
      const pdGeo = new THREE.CylinderGeometry(0.06, 0.06, T + 0.3, 8);
      const fields = [[new V3(-W.x + T / 2, 1.2, -1.0), 'x'], [new V3(-W.x + T / 2, -1.6, 1.4), 'x'], [new V3(1.5, W.y - T / 2, -1.8), 'y'], [new V3(-1.5, -W.y + T / 2, -1.2), 'y'], [new V3(-2.5, 0.4, -W.z + T / 2), 'z'], [new V3(2.6, -1.0, -W.z + T / 2), 'z'], [new V3(3.2, W.y - T / 2, 1.6), 'y']];
      for (const [c, ax] of fields) {
        const g = new THREE.Group(); g.position.copy(c);
        for (let i = 0; i < 6; i++) {
          const m = new THREE.Mesh(pdGeo, pdMat);
          const u = (i % 3 - 1) * 0.26, v = (Math.floor(i / 3) - 0.5) * 0.3;
          if (ax === 'x') { m.rotation.z = Math.PI / 2; m.position.set(0, u, v); }
          else if (ax === 'z') { m.rotation.x = Math.PI / 2; m.position.set(u, v, 0); }
          else m.position.set(u, 0, v);
          g.add(m);
        }
        add(disc(g), 'plasmod');
      }
      N = new V3(-3.85, 0.85, 1.55); NR = 1.2;
      const vOut = (p, r) => ((p.x - VC.x) / (VA.x + r + 0.25)) ** 2 + ((p.y - VC.y) / (VA.y + r + 0.25)) ** 2 + ((p.z - VC.z) / (VA.z + r + 0.25)) ** 2 > 1;
      space = {
        sample: () => new V3((R() * 2 - 1) * P.x, (R() * 2 - 1) * P.y, (R() * 2 - 1) * P.z),
        ok: (p, r) => Math.abs(p.x) < P.x - r - 0.12 && Math.abs(p.y) < P.y - r - 0.12 && Math.abs(p.z) < P.z - r - 0.12 && vOut(p, r) && p.distanceTo(N) > NR + 0.3 + r,
      };
    }
    occ.push({ p: N.clone(), r: NR + 0.1 });

    // ---- ядро ----
    const nucOut = M('nucleus', '#8E6CC0', { side: THREE.FrontSide, roughness: 0.6 }, true);
    const nucIn = M('nucleus', '#D9CBEE', { side: THREE.BackSide, roughness: 0.9 }, true);
    const nuc = new THREE.Group(); nuc.position.copy(N);
    nuc.add(new THREE.Mesh(sph(NR, 48, 32), nucOut), new THREE.Mesh(sph(NR * 0.96, 48, 32), nucIn));
    // поры: кольца на поверхности
    const poreGeo = new THREE.TorusGeometry(0.085 * NR / 1.75, 0.032, 6, 14);
    const poreMat = M('nucleus', '#5B3E8C', { roughness: 0.5 }, true);
    const nP = Math.round(70 * (NR / 1.75) ** 2);
    const pores = new THREE.InstancedMesh(poreGeo, poreMat, nP);
    const q = new THREE.Quaternion(), mtx = new THREE.Matrix4(), one = new V3(1, 1, 1);
    for (let i = 0; i < nP; i++) {
      const y = 1 - (2 * (i + 0.5)) / nP, r = Math.sqrt(1 - y * y), th = i * 2.39996;
      const d = new V3(Math.cos(th) * r, y, Math.sin(th) * r);
      q.setFromUnitVectors(new V3(0, 0, 1), d);
      mtx.compose(d.clone().multiplyScalar(NR * 1.002), q, one); pores.setMatrixAt(i, mtx);
    }
    nuc.add(pores);
    add(nuc, 'nucleus');
    rim(N, new V3(NR, NR, NR), M('nucleus', '#6A4A9E'), 'nucleus', 0.05);
    // ядрышко — в открытой части ядра
    const nl = new THREE.Mesh(sph(NR * 0.33, 24, 18), M('nucleolus', '#4A2C73', { roughness: 0.7 }));
    nl.position.copy(N).add(new V3(NR * 0.22, NR * 0.1, NR * 0.22)); add(nl, 'nucleolus');
    // хроматин — извитые нити
    const chrMat = M('chromatin', '#C35C9B', { roughness: 0.6 }, true);
    for (let k = 0; k < 7; k++) {
      let p = N.clone().add(randDir().multiplyScalar(NR * 0.5 * R())); const pts = [p.clone()];
      for (let i = 0; i < 9; i++) {
        p = p.clone().add(randDir().multiplyScalar(NR * 0.28));
        if (p.distanceTo(N) > NR * 0.85) p.sub(N).setLength(NR * 0.8).add(N);
        pts.push(p);
      }
      add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, NR * 0.025, 5), chrMat), 'chromatin');
    }

    // ---- шероховатая ЭПС: изогнутые цистерны вокруг ядра + рибосомы ----
    const rerMat = M('rer', '#5B90CE', { side: THREE.DoubleSide, roughness: 0.5 }, true);
    const riboRerMat = M('rer', '#1F3270', { roughness: 0.6 }, true);
    const rerDir = kind === 'animal' ? new V3(-1, 0.15, 1).normalize() : new V3(0.1, -1, 0.15).normalize();
    const phi0 = Math.atan2(rerDir.z, -rerDir.x); // как в SphereGeometry
    const theta0 = Math.acos(rerDir.y);
    const rerPts = [];
    const nSheets = 4;
    for (let s = 0; s < nSheets; s++) {
      const r = NR + 0.4 + s * 0.3 * (NR / 1.75);
      const pl = (kind === 'animal' ? 1.7 : 1.2) - s * 0.12, tl = (kind === 'animal' ? 1.5 : 1.1) - s * 0.08;
      const geo = new THREE.SphereGeometry(r, 40, 24, phi0 - pl / 2 + (R() - 0.5) * 0.15, pl, theta0 - tl / 2, tl);
      const pos = geo.attributes.position; const v = new V3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const d = 1 + 0.035 * Math.sin(v.x * 3.1 + s) * Math.cos(v.y * 2.7); v.multiplyScalar(d); pos.setXYZ(i, v.x, v.y, v.z); }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, rerMat); m.position.copy(N); add(m, 'rer');
      for (let i = 0; i < 150; i++) {
        const ph = phi0 - pl / 2 + R() * pl, th = theta0 - tl / 2 + R() * tl;
        const side = i % 2 ? 1.035 : 0.965;
        const d = new V3(-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th));
        rerPts.push(N.clone().add(d.multiplyScalar(r * side * (1 + 0.035 * Math.sin(d.x * r * 3.1 + s) * Math.cos(d.y * r * 2.7)))));
      }
      occ.push({ p: N.clone().add(rerDir.clone().multiplyScalar(r)), r: 0.9 });
    }
    const riboGeo = new THREE.IcosahedronGeometry(0.05, 0);
    const rr = new THREE.InstancedMesh(riboGeo, riboRerMat, rerPts.length);
    rerPts.forEach((p, i) => { mtx.makeTranslation(p.x, p.y, p.z); rr.setMatrixAt(i, mtx); });
    add(rr, 'rer');

    // ---- гладкая ЭПС: сеть трубочек ----
    const serC = kind === 'animal' ? new V3(-2.2, -2.4, 2.6) : new V3(-1.6, -2.55, 2.4);
    const serR = kind === 'animal' ? 1.1 : 0.65;
    occ.push({ p: serC.clone(), r: serR });
    const serMat = M('ser', '#3FAE9B', { roughness: 0.45 }, true);
    for (let k = 0; k < 7; k++) {
      let p = serC.clone().add(randDir().multiplyScalar(serR * 0.45)); const pts = [p.clone()];
      for (let i = 0; i < 6; i++) { p = p.clone().add(randDir().multiplyScalar(serR * 0.42)); p.sub(serC).clampLength(0, serR).add(serC); pts.push(p); }
      add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 50, 0.075, 6), serMat), 'ser');
    }

    // ---- аппарат Гольджи: стопка изогнутых цистерн + пузырьки ----
    function golgi(G, axis, sc) {
      const g = new THREE.Group(); g.position.copy(G);
      g.quaternion.setFromUnitVectors(new V3(0, 1, 0), axis);
      const gm = M('golgi', '#E8B23A', { roughness: 0.45, side: THREE.DoubleSide });
      for (let i = 0; i < 5; i++) {
        const rad = (1.05 - Math.abs(i - 2) * 0.08) * sc, y = (i - 2) * 0.2 * sc;
        const bend = (geo) => { const pos = geo.attributes.position; for (let j = 0; j < pos.count; j++) { const x = pos.getX(j), z = pos.getZ(j); pos.setY(j, pos.getY(j) - 0.32 / sc * (x * x + z * z)); } geo.computeVertexNormals(); return geo; };
        const disk = bend(new THREE.CylinderGeometry(rad, rad, 0.07 * sc, 28, 1).translate(0, y, 0));
        g.add(new THREE.Mesh(disk, gm));
        const tor = new THREE.TorusGeometry(rad, 0.065 * sc, 6, 28).rotateX(Math.PI / 2).translate(0, y, 0);
        g.add(new THREE.Mesh(bend(tor), gm));
      }
      const vm = M('golgi', '#F0C85A', { roughness: 0.4 });
      for (let i = 0; i < 9; i++) {
        const a = R() * Math.PI * 2, rr2 = (1.05 + R() * 0.3) * sc, y = (R() * 0.9 - 0.45) * sc;
        const s = new THREE.Mesh(sph(0.09 * sc, 10, 8), vm);
        s.position.set(Math.cos(a) * rr2, y - 0.32 / sc * rr2 * rr2, Math.sin(a) * rr2); g.add(s);
      }
      add(disc(g), 'golgi');
      occ.push({ p: G.clone(), r: 1.25 * sc });
      return g;
    }
    let G, GA;
    if (kind === 'animal') { G = new V3(2.6, 0.5, -1.7); GA = G.clone().sub(N).normalize(); golgi(G, GA, 1); }
    else { G = new V3(-1.4, 2.6, 2.2); GA = new V3(0.2, 1, 0.3).normalize(); golgi(G, GA, 0.6); golgi(new V3(-3.9, -2.2, -1.9), new V3(-0.3, -1, 0.4).normalize(), 0.55); }

    // ---- клеточный центр (только животная) ----
    let C = null;
    if (kind === 'animal') {
      C = new V3(1.15, 2.1, -1.25);
      occ.push({ p: C.clone(), r: 0.6 });
      const cm = M('centro', '#2E9A55', { roughness: 0.45 });
      const tubGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.62, 6);
      const inst = new THREE.InstancedMesh(tubGeo, cm, 54);
      let n = 0;
      const cg = new THREE.Group(); cg.position.copy(C);
      const orient = [new THREE.Quaternion(), new THREE.Quaternion().setFromAxisAngle(new V3(1, 0, 0), Math.PI / 2)];
      const offs = [new V3(0, 0, 0), new V3(0, 0.52, 0.3)];
      for (let c = 0; c < 2; c++) {
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2;
          for (let j = 0; j < 3; j++) {
            const rr2 = 0.17 + j * 0.035;
            const aa = a + j * 0.2;
            const p = new V3(Math.cos(aa) * rr2, 0, Math.sin(aa) * rr2).applyQuaternion(orient[c]).add(offs[c]);
            mtx.compose(p, orient[c], one); inst.setMatrixAt(n++, mtx);
          }
        }
      }
      cg.add(inst);
      add(disc(cg), 'centro');
    }

    // ---- цитоскелет ----
    const csPts = [];
    if (kind === 'animal') {
      const A = shape.A;
      for (let i = 0; i < 46; i++) {
        const d = randDir(); const end = new V3(d.x * A.x, d.y * A.y, d.z * A.z).multiplyScalar(0.94);
        // не через ядро
        const seg = end.clone().sub(C); const tt = Math.max(0, Math.min(1, N.clone().sub(C).dot(seg) / seg.lengthSq()));
        if (C.clone().add(seg.clone().multiplyScalar(tt)).distanceTo(N) < NR + 0.15) continue;
        const mid = C.clone().lerp(end, 0.5).add(randDir().multiplyScalar(0.35));
        const curve = new THREE.QuadraticBezierCurve3(C.clone(), mid, end).getPoints(12);
        for (let k = 0; k < curve.length - 1; k++) csPts.push(curve[k], curve[k + 1]);
      }
    } else {
      // кортикальные микротрубочки — параллельно под плазмолеммой
      const W = shape.W, P = new V3(W.x - 0.5, W.y - 0.5, W.z - 0.5);
      for (let i = 0; i < 14; i++) {
        const y = -P.y + (i / 13) * 2 * P.y;
        for (const z of [-P.z, P.z]) csPts.push(new V3(-P.x, y, z), new V3(P.x, y, z));
      }
    }
    const csGeo = new THREE.BufferGeometry().setFromPoints(csPts);
    add(new THREE.LineSegments(csGeo, M('cyto', '#A9DCE8', { basic: true, transparent: true, opacity: kind === 'animal' ? 0.55 : 0.4 }, true)), 'cyto');

    // ---- митохондрии ----
    const mitoMat = M('mito', '#D9593D', { roughness: 0.5 });
    const mitoGeo = new THREE.CapsuleGeometry(0.3, 0.85, 6, 14);
    const nMito = kind === 'animal' ? 16 : 9;
    for (let i = 0; i < nMito; i++) {
      const p = place(space, 0.75); if (!p) continue;
      const m = new THREE.Mesh(mitoGeo, mitoMat); m.position.copy(p);
      m.quaternion.setFromUnitVectors(new V3(0, 1, 0), randDir()); m.scale.setScalar(0.85 + R() * 0.3);
      add(disc(m), 'mito');
    }
    // одна митохондрия вскрыта: видны кристы
    {
      const cp = kind === 'animal' ? new V3(-0.6, -2.75, 3.3) : new V3(2.5, -2.75, -2.6);
      occ.push({ p: cp.clone(), r: 1.1 });
      const axis = kind === 'animal' ? new V3(0, 0.25, 1).normalize() : new V3(1, 0.1, 0).normalize();
      const sc = kind === 'animal' ? 1.25 : 0.95;
      const g = new THREE.Group(); g.position.copy(cp);
      g.quaternion.setFromUnitVectors(new V3(0, 1, 0), axis);
      g.updateMatrixWorld(true);
      // плоскость через ось, обращённая к исходной камере
      const toCam = new V3(1, 0.65, 1.3).normalize();
      const nrm = toCam.clone().sub(axis.clone().multiplyScalar(toCam.dot(axis))).normalize().negate();
      const plane = new THREE.Plane(nrm, -nrm.dot(cp) - 0.02);
      const mk = (color, o = {}) => { const m = M('mito', color, { clippingPlanes: [plane], ...o }); m.userData.ownPlane = plane; return m; };
      const outer = new THREE.Mesh(new THREE.CapsuleGeometry(0.42 * sc, 1.3 * sc, 8, 24), mk('#D9593D', { side: THREE.DoubleSide }));
      const innerM = mk('#F2A27E', { side: THREE.DoubleSide, roughness: 0.7 });
      const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.36 * sc, 1.3 * sc, 8, 24), innerM);
      g.add(outer, inner);
      const crM = mk('#E07A55', { side: THREE.DoubleSide });
      for (let i = 0; i < 7; i++) {
        const y = (-0.75 + i * 0.25) * sc;
        const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.3 * sc, 0.3 * sc, 0.045 * sc, 18, 1, false, 0, Math.PI * 1.15), crM);
        cr.position.y = y; cr.rotation.y = i % 2 ? Math.PI : 0; cr.position.x = (i % 2 ? 1 : -1) * 0.05 * sc; g.add(cr);
      }
      add(g, 'mito');
    }

    // ---- лизосомы (только животная), пероксисомы, пузырьки ----
    if (kind === 'animal') {
      const lm = M('lyso', '#7D4E8A', { roughness: 0.55 });
      const dot = M('lyso', '#4A2A55', { roughness: 0.6 });
      for (let i = 0; i < 9; i++) {
        const r = 0.22 + R() * 0.12; const p = place(space, r); if (!p) continue;
        const g = new THREE.Group(); g.position.copy(p);
        g.add(new THREE.Mesh(sph(r, 16, 12), lm));
        for (let k = 0; k < 3; k++) { const d = new THREE.Mesh(sph(r * 0.22, 6, 5), dot); d.position.copy(randDir().multiplyScalar(r * 0.92)); g.add(d); }
        add(disc(g), 'lyso');
      }
    }
    const pm = M('perox', '#B7D45A', { transparent: true, opacity: 0.55, roughness: 0.4, depthWrite: false });
    const pc = M('perox', '#5E7A1E', { roughness: 0.5 });
    for (let i = 0; i < (kind === 'animal' ? 7 : 6); i++) {
      const r = 0.26; const p = place(space, r); if (!p) continue;
      const g = new THREE.Group(); g.position.copy(p);
      const core = new THREE.Mesh(new THREE.BoxGeometry(r * 0.75, r * 0.75, r * 0.75), pc); core.rotation.set(R() * 3, R() * 3, 0);
      g.add(core, new THREE.Mesh(sph(r, 16, 12), pm));
      add(disc(g), 'perox');
    }
    const vm = M('vesicle', '#F2D27A', { roughness: 0.35 });
    const nVes = kind === 'animal' ? 10 : 6;
    for (let i = 0; i < nVes; i++) {
      // по пути от транс-стороны Гольджи к плазмолемме
      const tt = 0.15 + (i / nVes) * 0.85;
      const end = kind === 'animal' ? GA.clone().multiplyScalar(5.6).add(new V3(0, 0, 0)) : G.clone().add(GA.clone().multiplyScalar(1.2));
      const p = G.clone().add(GA.clone().multiplyScalar(0.5)).lerp(end, tt).add(randDir().multiplyScalar(0.45));
      const r = 0.13 + R() * 0.08;
      const s = new THREE.Mesh(sph(r, 12, 10), vm); s.position.copy(p);
      add(disc(s), 'vesicle');
    }

    // ---- хлоропласты (растительная) ----
    if (kind === 'plant') {
      const env = M('chloro', '#58B455', { transparent: true, opacity: 0.42, roughness: 0.35, depthWrite: false });
      const gr = M('chloro', '#1E5E22', { roughness: 0.6 });
      const lam = M('chloro', '#2F7F2E', { roughness: 0.6 });
      const envGeo = sph(1, 24, 16);
      const disk = new THREE.CylinderGeometry(0.13, 0.13, 0.04, 12);
      for (let i = 0; i < 16; i++) {
        const p = place(space, 0.68); if (!p) continue;
        const g = new THREE.Group(); g.position.copy(p);
        // плоской стороной к ближайшей стенке
        const W = shape.W; const dists = [W.x - Math.abs(p.x), W.y - Math.abs(p.y), W.z - Math.abs(p.z)];
        const ax = dists.indexOf(Math.min(...dists)); const nrm = new V3(); nrm.setComponent(ax, Math.sign(p.getComponent(ax)) || 1);
        g.quaternion.setFromUnitVectors(new V3(0, 1, 0), nrm); g.rotateY(R() * Math.PI);
        const e = new THREE.Mesh(envGeo, env); e.scale.set(0.78, 0.3, 0.46); g.add(e);
        const nG = 5; const inst = new THREE.InstancedMesh(disk, gr, nG * 4);
        let n = 0;
        for (let k = 0; k < nG; k++) {
          const x = -0.5 + k * 0.25, z = (k % 2 ? 0.12 : -0.12);
          for (let j = 0; j < 4; j++) { mtx.makeTranslation(x, -0.08 + j * 0.055, z); inst.setMatrixAt(n++, mtx); }
        }
        g.add(inst);
        const l = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.015, 0.1), lam); g.add(l);
        add(disc(g), 'chloro');
      }
    }

    // ---- свободные рибосомы ----
    const fr = [];
    for (let i = 0; i < 420 && fr.length < 340; i++) {
      const p = space.sample();
      if (!space.ok(p, 0.02)) continue;
      if (occ.some((o) => o.p.distanceTo(p) < o.r * 0.9)) continue;
      fr.push(p);
      if (i % 9 === 0) { const d = randDir().multiplyScalar(0.13); for (let k = 1; k < 5; k++) fr.push(p.clone().add(d.clone().multiplyScalar(k))); }
    }
    const frm = new THREE.InstancedMesh(riboGeo, M('ribo', '#2B3F7A', { roughness: 0.6 }, true), fr.length);
    fr.forEach((p, i) => { mtx.makeTranslation(p.x, p.y, p.z); frm.setMatrixAt(i, mtx); });
    add(frm, 'ribo');

    group.visible = false;
    scene.add(group);
    group.updateMatrixWorld(true);
    return { group, reg, pickables, clipMats, discrete, cutOnly, kind, cam: kind === 'animal' ? new V3(12.6, 8.6, 17) : new V3(12.5, 9.5, 17.5) };
  }

  function applyCut() {
    if (!cur) return;
    for (const m of cur.clipMats) { m.clippingPlanes = cut ? cutPlanes : []; m.clipIntersection = true; m.needsUpdate = true; }
    const wp = new V3();
    for (const o of cur.discrete) { o.getWorldPosition(wp); o.visible = !(cut && inQuad(wp, 0.15)); }
    for (const o of cur.cutOnly) o.visible = cut;
    request();
  }
  function applyMarks() {
    if (!cur) return;
    const dim = marks.size > 0;
    for (const [id, r] of cur.reg) {
      const k = marks.get(id);
      for (const m of r.mats) {
        m.color.copy(m.userData.base);
        if (k) {
          if (m.emissive) { m.emissive.setHex(HL[k]); m.emissiveIntensity = 0.75; } else m.color.setHex(HL[k]);
        } else {
          if (m.emissive) m.emissive.setHex(0x000000);
          if (dim && !SHELLS.has(id)) m.color.lerp(new THREE.Color(0x6f7c78), 0.6);
        }
      }
    }
    request();
  }

  // ---- рендер по запросу ----
  let raf = 0, active = true;
  function request() { if (!raf && active) raf = requestAnimationFrame(frame); }
  const tagEl = stage.querySelector('.cell-tag');
  let tag = null; // {pos: V3, text}
  function frame() {
    raf = 0;
    const w = stage.clientWidth, hh = stage.clientHeight;
    if (!w || !hh || !active) return;
    const c = renderer.domElement;
    if (c.width !== Math.round(w * renderer.getPixelRatio()) || c.height !== Math.round(hh * renderer.getPixelRatio())) {
      renderer.setSize(w, hh, false); camera.aspect = w / hh; camera.updateProjectionMatrix();
    }
    const moving = controls.update();
    renderer.render(scene, camera);
    if (tag && tagEl) {
      const p = tag.pos.clone().project(camera);
      const vis = p.z < 1 && Math.abs(p.x) < 1.05 && Math.abs(p.y) < 1.05;
      tagEl.hidden = !vis;
      if (vis) { tagEl.style.left = `${(p.x * 0.5 + 0.5) * w}px`; tagEl.style.top = `${(-p.y * 0.5 + 0.5) * hh}px`; }
    } else if (tagEl) tagEl.hidden = true;
    if (moving) request();
  }
  controls.addEventListener('change', request);
  new ResizeObserver(request).observe(stage);

  // ---- выбор щелчком ----
  const ray = new THREE.Raycaster(); ray.params.Line.threshold = 0.06;
  let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6 || !cur) { down = null; return; }
    down = null;
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const hits = ray.intersectObjects(cur.pickables, true).filter((hh) => {
      let o = hh.object; while (o) { if (!o.visible) return false; o = o.parent; }
      const m = Array.isArray(hh.object.material) ? hh.object.material[0] : hh.object.material;
      if (m.userData.clip && cut && inQuad(hh.point)) return false;
      if (m.userData.ownPlane && m.userData.ownPlane.distanceToPoint(hh.point) < 0) return false;
      return true;
    });
    if (!hits.length) return;
    const hit = hits.find((x) => !SHELLS.has(x.object.userData.org)) ?? hits[0];
    onPick(hit.object.userData.org, hit.point.clone());
  });

  return {
    setCell(kind, resetCam = true) {
      if (!cells[kind]) cells[kind] = build(kind);
      if (cur) cur.group.visible = false;
      cur = cells[kind]; cur.group.visible = true;
      if (resetCam) this.resetView();
      applyCut(); applyMarks();
    },
    resetView() { camera.position.copy(cur.cam); controls.target.set(0, 0, 0); controls.update(); request(); },
    setCut(on) { cut = on; applyCut(); },
    clear() { marks.clear(); tag = null; applyMarks(); },
    mark(id, kind) { marks.set(id, kind); applyMarks(); },
    setTag(pos, text) { tag = pos ? { pos } : null; if (tagEl) tagEl.textContent = text || ''; request(); },
    setActive(on) { active = on; if (on) request(); },
    request,
    // для автотеста: экранные координаты видимого объекта органоида
    screenOf(id) {
      const r = renderer.domElement.getBoundingClientRect(); const wp = new V3(); const box = new THREE.Box3();
      for (const o of cur.pickables) {
        if (o.userData.org !== id || !o.visible) continue;
        box.setFromObject(o); box.getCenter(wp);
        if (cut && inQuad(wp)) continue;
        const p = wp.clone().project(camera);
        return { x: r.left + (p.x * 0.5 + 0.5) * r.width, y: r.top + (-p.y * 0.5 + 0.5) * r.height };
      }
      return null;
    },
  };
}

function initCell3D(root) {
  const wrap = h(`<div class="layout-2 cell-3d">
    <section class="bench">
      <div class="stage cell-stage3d"><div class="cell-tag" hidden></div><div class="cell-loading">${t('cell_loading')}</div></div>
      <p class="muted cell-hint3d"><span data-k="hint"></span> <span data-i18n="schematic"></span></p>
    </section>
    <aside class="panel cell-3dpanel">
      <div class="cell-3dctl"></div>
      <div class="cell-3dbody"></div>
    </aside>
  </div>`);
  root.append(wrap);
  const stage = wrap.querySelector('.stage');
  const ctl = wrap.querySelector('.cell-3dctl');
  const body = wrap.querySelector('.cell-3dbody');
  let kind = 'animal', mode = 'atlas', cut = true, sel = null, drill = null, cv = null;
  const pool = () => ORGANELLES.filter((o) => o.cells.includes(kind === 'animal' ? 'a' : 'p'));
  const nullView = { clear() {}, mark() {} };
  const view = { clear() { cv?.clear(); }, mark(id, k) { cv?.mark(id, k); } };

  function renderCtl() {
    wrap.querySelector('[data-k=hint]').textContent = t('cell_hint3d');
    ctl.innerHTML = `<fieldset class="chips"><legend>${t('cell_cellType')}</legend>
        <label><input type="radio" name="cellKind" value="animal" ${kind === 'animal' ? 'checked' : ''}>${t('cell_animal')}</label>
        <label><input type="radio" name="cellKind" value="plant" ${kind === 'plant' ? 'checked' : ''}>${t('cell_plant')}</label></fieldset>
      ${modeChips('cellMode', mode)}
      <div class="row cell-3drow"><label class="cell-check"><input type="checkbox" ${cut ? 'checked' : ''} data-k="cut"> ${t('cell_cut')}</label>
      <button class="ghost-btn" data-k="reset">${t('cell_resetView')}</button></div>`;
    ctl.querySelectorAll('input[name=cellKind]').forEach((r) => { r.onchange = () => { kind = r.value; sel = null; drill = null; cv?.clear(); cv?.setCell(kind); renderBody(true); }; });
    ctl.querySelectorAll('input[name=cellMode]').forEach((r) => { r.onchange = () => { mode = r.value; sel = null; drill = null; cv?.clear(); renderBody(true); }; });
    ctl.querySelector('[data-k=cut]').onchange = (e) => { cut = e.target.checked; cv?.setCut(cut); };
    ctl.querySelector('[data-k=reset]').onclick = () => cv?.resetView();
  }
  function select(id, point) {
    sel = id; cv?.clear();
    if (id) { cv?.mark(id, 'hl'); const o = ORGANELLES.find((x) => x.id === id); cv?.setTag(point || null, o ? tr(o) : ''); }
    renderBody();
  }
  function renderBody(fresh = false) {
    if (mode !== 'atlas') {
      if (fresh || !drill) {
        body.innerHTML = '<div class="cell-drill"></div>';
        drill = makeDrill(body.querySelector('.cell-drill'), { pool: pool(), mode, view: cv ? view : nullView, qName: () => t('cell_qName3d'), qFind: () => t('cell_qFind3d') });
      } else drill.render();
      return;
    }
    const o = ORGANELLES.find((x) => x.id === sel);
    body.innerHTML = (o ? cardHtml(o) : `<p class="muted">${t('cell_pickOrg')}</p>`) +
      `<div class="h">${t('cell_orgList')}</div><div class="cell-list">${pool().map((x) =>
        `<button class="ghost-btn ${x.id === sel ? 'on' : ''}" data-id="${x.id}"><span class="cell-dot" style="background:${x.color}"></span>${esc(tr(x))}</button>`).join('')}</div>`;
    body.querySelectorAll('.cell-list button').forEach((b) => { b.onclick = () => select(b.dataset.id); });
  }
  renderCtl(); renderBody();
  onLang(() => { renderCtl(); renderBody(); wrap.querySelector('.cell-loading') && (wrap.querySelector('.cell-loading').textContent = t('cell_loading')); });

  createCellView(stage, {
    onPick(id, point) {
      if (mode === 'atlas') select(id, point);
      else drill?.pick(id);
    },
  }).then((v) => {
    cv = v; stage.querySelector('.cell-loading')?.remove();
    cv.setCell(kind); cv.setCut(cut);
    if (mode !== 'atlas') renderBody(true);
    api.cv = cv;
  }).catch((e) => {
    console.warn(e);
    const l = stage.querySelector('.cell-loading'); if (l) l.textContent = t('cell_noGL');
  });
  const api = { setActive(on) { cv?.setActive(on); }, cv: null };
  return api;
}

// =====================================================================
// 3. Сравнение клеток
// =====================================================================
function initCompare(root) {
  const wrap = h('<div class="layout-1"><div class="sheet cell-cmp"></div></div>');
  root.append(wrap);
  const host = wrap.firstElementChild;
  const ticks = COMPARE_ROWS.map(() => new Set());
  let checked = false;
  function cellState(r, c) {
    const row = COMPARE_ROWS[r]; const on = ticks[r].has(c);
    if (row.opt?.includes(c)) return 'opt';
    const yes = row.yes.includes(c);
    if (on && yes) return 'right'; if (on && !yes) return 'wrong'; if (!on && yes) return 'miss'; return '';
  }
  const rowOk = (r) => COMPARE_COLS.every((c) => !['wrong', 'miss'].includes(cellState(r, c.id)));
  function render() {
    const k = COMPARE_ROWS.filter((_, r) => rowOk(r)).length;
    host.innerHTML = `<p class="task">${t('cell_cmpTask')}</p>
      <div class="cell-cmp-grid" role="table">
        <div class="cell-cmp-head cell-cmp-super" aria-hidden="true"><div></div><div></div><div class="euk">${t('cell_euk')}</div></div>
        <div class="cell-cmp-head" role="row"><div role="columnheader">${t('cell_statement')}</div>
          ${COMPARE_COLS.map((c, i) => `<div role="columnheader" class="${i ? 'euk' : ''}">${esc(tr(c))}</div>`).join('')}</div>
        ${COMPARE_ROWS.map((row, r) => `<div class="cell-cmp-row ${checked ? (rowOk(r) ? 'ok' : 'bad') : ''}" role="row">
          <div class="cell-cmp-st" role="cell"><span class="num">${r + 1}.</span> ${esc(tr(row))}</div>
          ${COMPARE_COLS.map((c) => {
            const st = checked ? cellState(r, c.id) : '';
            return `<div role="cell"><button class="cell-tick ${st}" data-r="${r}" data-c="${c.id}" aria-pressed="${ticks[r].has(c.id)}" aria-label="${esc(tr(c))}" ${checked ? 'disabled' : ''}>
              <span class="cell-tick-box">${ticks[r].has(c.id) ? '✓' : ''}</span><span class="cell-tick-l">${esc(lang === 'en' ? c.shortEn : c.short)}</span></button></div>`;
          }).join('')}
          ${checked ? `<div class="cell-cmp-note">${esc(tr(row, 'note'))}</div>` : ''}
        </div>`).join('')}
      </div>
      <div class="row cell-cmp-act">${checked ? `<button class="primary" data-act="again">${t('again')}</button>` : `<button class="primary" data-act="check">${t('check')}</button>`}</div>
      ${checked ? `<div class="result ${k === COMPARE_ROWS.length ? 'ok' : 'bad'}"><h3>${k === COMPARE_ROWS.length ? t('cell_cmpAllOk') : t('cell_cmpSome')}</h3>
        <p>${t('cell_cmpScore', { k: `<b class="num">${k}</b>`, n: COMPARE_ROWS.length })}</p><p class="muted">${t('cell_legend')}</p></div>` : ''}`;
    host.querySelectorAll('.cell-tick').forEach((b) => {
      b.onclick = () => { const s = ticks[+b.dataset.r]; s.has(b.dataset.c) ? s.delete(b.dataset.c) : s.add(b.dataset.c); render(); };
    });
    const c = host.querySelector('[data-act=check]'); if (c) c.onclick = () => { checked = true; render(); };
    const a = host.querySelector('[data-act=again]'); if (a) a.onclick = () => { checked = false; ticks.forEach((s) => s.clear()); render(); };
  }
  render();
  onLang(render);
}

// =====================================================================
export default {
  id: 'cell',
  init(root) {
    const panes = {};
    let c3d = null;
    const tabs = subTabs(root, 'cell', [
      { id: 'scope', key: 'cell_sub_scope' }, { id: 'cell3d', key: 'cell_sub_3d' }, { id: 'compare', key: 'cell_sub_cmp' },
    ], (id) => {
      for (const [k, p] of Object.entries(panes)) p.hidden = k !== id;
      if (!panes[id]) {
        const p = document.createElement('div'); p.className = 'cell-pane'; root.append(p); panes[id] = p;
        if (id === 'scope') initScope(p);
        else if (id === 'cell3d') c3d = initCell3D(p);
        else initCompare(p);
        p.querySelectorAll('[data-i18n="schematic"]').forEach((el) => { el.textContent = t('schematic'); });
      }
      c3d?.setActive(id === 'cell3d');
    });
    onLang(() => root.querySelectorAll('[data-i18n="schematic"]').forEach((el) => { el.textContent = t('schematic'); }));
    this._tabs = tabs;
    this._c3d = () => c3d;
    window.__cell = this; // для автотеста
  },
  show(sub) {
    this._tabs.select(sub || this._tabs.current || 'scope');
    if (this._tabs.current === 'cell3d') this._c3d()?.setActive(true);
  },
};
