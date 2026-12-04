// Раздел «Генетика»: задачи с решёткой Пеннета, анализ родословных, кариотип.
// Всё содержание (признаки, шаблоны условий, типы наследования, хромосомы) — в js/data/genetics.js.
import { t, tr, addStrings, onLang, shuffle, lang } from '../i18n.js';
import { subTabs, h, scoreText } from '../ui.js';
import { TRAITS, PHEN, CLUES, AB0_O_HTML, MODES, EVIDENCE, CHROMS, GROUPS, KARYOTYPES, SYNDROMES } from '../data/genetics.js';

addStrings({
  gen_tabPun: 'Задачи с решёткой Пеннета', gen_tabPed: 'Анализ родословных', gen_tabKar: 'Кариотип',
  gen_lvl: 'Тип задачи', gen_lvl_mono: 'Моногибридное', gen_lvl_sex: 'Сцепленное с полом', gen_lvl_di: 'Дигибридное', gen_lvl_blood: 'Группы крови',
  gen_newProblem: 'Новая задача', gen_cond: 'Условие', gen_legend: 'Обозначения', gen_mother: 'Мать', gen_father: 'Отец', gen_question: 'Вопрос',
  gen_scoreNote: 'шагов решено верно с первой попытки',
  gen_step1: 'Шаг 1. Генотипы родителей', gen_step1hint: 'Выберите генотип каждого родителя по условию.',
  gen_step2: 'Шаг 2. Гаметы', gen_step2hint: 'Отметьте все типы гамет, которые образует каждый родитель.',
  gen_step2rule: 'Гамета несёт по одному аллелю каждого гена (закон чистоты гамет). Гомозигота даёт один тип гамет, гетерозигота — два; дигетерозигота — четыре (независимое комбинирование).',
  gen_gametesOf: '{who} {gt} → гаметы: {list}',
  gen_step3: 'Шаг 3. Решётка Пеннета', gen_step3hint: 'Выберите генотип на палитре и нажимайте на клетки. Строки — гаметы матери ♀, столбцы — гаметы отца ♂.',
  gen_filled: 'Заполнено: {n} из {total}', gen_autofill: 'Заполнить за меня (без балла)',
  gen_step3ok: 'Все {total} клеток заполнены верно. Генотип потомка = гамета матери + гамета отца; все клетки равновероятны.',
  gen_step3bad: 'Ошибок: {n} из {total}. Показаны верные генотипы, ошибки отмечены красным. Генотип потомка = гамета матери + гамета отца.',
  gen_step4: 'Шаг 4. Ответ на вопрос',
  gen_probQ: 'Какова вероятность рождения ребёнка {phr}?', gen_and: ' и ',
  gen_ratioQ: 'Каким будет расщепление потомства по фенотипу?',
  gen_groupsQ: 'Какие группы крови возможны у детей? Отметьте все.',
  gen_xr_all: 'Какова вероятность, что ребёнок в этой семье будет страдать {ins}?',
  gen_xr_sons: 'Какова вероятность, что сын в этой семье будет страдать {ins}? (считать среди сыновей)',
  gen_xr_daughters: 'Какова вероятность, что дочь в этой семье будет страдать {ins}? (считать среди дочерей)',
  gen_xr_carrier: 'Какова вероятность, что дочь в этой семье будет здоровой носительницей гена {gen}? (считать среди дочерей)',
  gen_xr_boys: 'Какова вероятность рождения сына, страдающего {ins}? (считать от всех детей)',
  gen_ex_all: 'В решётке {n} равновероятных клеток, из них подходят {k} → {frac} = {pct}.',
  gen_ex_sons: 'Сыновья — клетки с Y-хромосомой: их {n}, из них подходят {k} → {frac} = {pct}.',
  gen_ex_daughters: 'Дочери — клетки с двумя X-хромосомами: их {n}, из них подходят {k} → {frac} = {pct}.',
  gen_ex_ratio: 'Фенотипические классы: {list} → {ratio}.',
  gen_ex_groups: 'Генотипы детей: {gts} → возможные группы: {groups}.',
  gen_noSplit: 'расщепления нет — все дети одинаковы',
  gen_healthy: 'норма', gen_carrierF: 'носительница',
  gen_correctIs: 'Правильный ответ: {x}', gen_ok: 'Верно', gen_bad: 'Неверно',
  gen_s1why: 'Как определить генотипы',
  // родословные
  gen_pedTask: 'Определите тип наследования признака по родословной.',
  gen_pedNew: 'Новая родословная', gen_pedLegend: 'Условные обозначения',
  gen_lg_male: 'мужчина', gen_lg_female: 'женщина', gen_lg_aff: 'признак есть (болен)', gen_lg_marriage: 'брак', gen_lg_sibs: 'дети одной пары (сибсы)',
  gen_lg_carrierAR: 'гетерозиготный носитель', gen_lg_carrierX: 'носительница X-сцепленного гена', gen_lg_gen: 'I, II, III — поколения; 1, 2, 3 — номер в поколении',
  gen_showCarriers: 'Показать обязательных носителей',
  gen_features: 'Признаки этого типа наследования', gen_inThis: 'Что видно в этой родословной', gen_examples: 'Примеры: {x}.',
  gen_pedCorrect: 'Тип наследования: {mode}', gen_youChose: 'Вы выбрали: {mode}',
  gen_whyNotChosen: 'Почему не {mode}', gen_whyNotOthers: 'Почему не другие типы',
  gen_lrNote: '{mode}: строго не исключён, но объясняет эту родословную примерно в {n} раз хуже (расчёт при частоте мутантного аллеля 1 % и полной пенетрантности).',
  gen_lrBig: 'более чем 1000',
  gen_extraHead: 'Дополнительный вопрос',
  gen_extraQ_f: 'Женщина {id} выходит замуж за здорового мужчину, не несущего мутантного аллеля. Какова вероятность, что их ребёнок будет болен?',
  gen_extraQ_m: 'Мужчина {id} женится на здоровой женщине, не несущей мутантного аллеля. Какова вероятность, что их ребёнок будет болен?',
  gen_extraGt: 'Генотип {id}: {gt} — {why} Супруг(а): {sp}.',
  gen_extraX: 'Сыновья будут больны с вероятностью {sons}, дочери — {daus}; в среднем для любого ребёнка — {all}.',
  gen_extraA: 'Вероятность болезни ребёнка — {all}.',
  gen_why_aff_rec: 'рецессивный признак проявляется только у гомозиготы.',
  gen_why_male: 'у мужчины одна X-хромосома, генотип виден по фенотипу.',
  gen_why_het_dom: 'признак есть, но один из родителей здоров — от него получен нормальный аллель.',
  gen_why_carrier: 'здоров(а), но один из родителей болен — от него получен мутантный аллель.',
  gen_why_norm_dom: 'при доминантном признаке здоровый человек не несёт мутантного аллеля.',
  gen_why_y: 'Y-хромосома передаётся только от отца к сыну.',
  gen_why_gen: 'следует из фенотипов родственников.',
  // кариотип
  gen_karTask: 'Разложите хромосомы метафазной пластинки по парам: нажмите на хромосому, затем на её номер (или перетащите в ячейку кариограммы).',
  gen_karModeArr: 'Разложить самому', gen_karModeId: 'Только определить (готовая кариограмма)',
  gen_spread: 'Метафазная пластинка', gen_karyogram: 'Кариограмма', gen_sexChr: 'Половые',
  gen_pickWhere: 'Куда положить хромосому?', gen_backToSpread: 'Вернуть на пластинку', gen_cancel: 'Отмена',
  gen_checkArr: 'Проверить раскладку', gen_autoArr: 'Разложить автоматически',
  gen_arrRes: 'Верно: {ok} из {n}. Ошибочно: {bad}. Не разложено: {left}.', gen_arrDone: 'Кариограмма собрана. Теперь определите кариотип.',
  gen_onSpread: 'На пластинке: {n}',
  gen_identify: 'Определите кариотип', gen_formula: 'Формула кариотипа', gen_syndrome: 'Диагноз', gen_karNext: 'Следующий кариотип',
  gen_karIdLocked: 'Сначала соберите кариограмму (после первой проверки можно разложить автоматически).',
  gen_groupsHelp: 'Группы хромосом (Денверская классификация)', gen_barr: 'Телец Барра в клетке: {n}.',
  gen_karSchem: 'Хромосомы и их исчерченность (G-окраска) нарисованы схематично; длины и положение центромер — приблизительные.',
}, {
  gen_tabPun: 'Punnett square problems', gen_tabPed: 'Pedigree analysis', gen_tabKar: 'Karyotype',
  gen_lvl: 'Problem type', gen_lvl_mono: 'Monohybrid', gen_lvl_sex: 'Sex-linked', gen_lvl_di: 'Dihybrid', gen_lvl_blood: 'Blood groups',
  gen_newProblem: 'New problem', gen_cond: 'Problem', gen_legend: 'Notation', gen_mother: 'Mother', gen_father: 'Father', gen_question: 'Question',
  gen_scoreNote: 'steps solved correctly at the first attempt',
  gen_step1: 'Step 1. Parents\' genotypes', gen_step1hint: 'Choose each parent\'s genotype from the problem statement.',
  gen_step2: 'Step 2. Gametes', gen_step2hint: 'Mark every type of gamete each parent produces.',
  gen_step2rule: 'A gamete carries one allele of each gene (law of segregation). A homozygote produces one type of gamete, a heterozygote two; a double heterozygote four (independent assortment).',
  gen_gametesOf: '{who} {gt} → gametes: {list}',
  gen_step3: 'Step 3. Punnett square', gen_step3hint: 'Pick a genotype in the palette and tap the cells. Rows are the mother\'s ♀ gametes, columns the father\'s ♂.',
  gen_filled: 'Filled: {n} of {total}', gen_autofill: 'Fill it for me (no point)',
  gen_step3ok: 'All {total} cells are correct. Offspring genotype = mother\'s gamete + father\'s gamete; all cells are equally likely.',
  gen_step3bad: 'Mistakes: {n} of {total}. The correct genotypes are shown, mistakes are marked red. Offspring genotype = mother\'s gamete + father\'s gamete.',
  gen_step4: 'Step 4. Answer the question',
  gen_probQ: 'What is the probability of having a child {phr}?', gen_and: ' and ',
  gen_ratioQ: 'What will be the phenotypic ratio among the offspring?',
  gen_groupsQ: 'Which blood groups are possible in the children? Mark all.',
  gen_xr_all: 'What is the probability that a child of this couple will have {ins}?',
  gen_xr_sons: 'What is the probability that a son of this couple will have {ins}? (count among sons)',
  gen_xr_daughters: 'What is the probability that a daughter of this couple will have {ins}? (count among daughters)',
  gen_xr_carrier: 'What is the probability that a daughter of this couple will be a healthy carrier of the {gen} gene? (count among daughters)',
  gen_xr_boys: 'What is the probability of having a son with {ins}? (count among all children)',
  gen_ex_all: 'The square has {n} equally likely cells, {k} of them fit → {frac} = {pct}.',
  gen_ex_sons: 'Sons are the cells with a Y chromosome: {n} of them, {k} fit → {frac} = {pct}.',
  gen_ex_daughters: 'Daughters are the cells with two X chromosomes: {n} of them, {k} fit → {frac} = {pct}.',
  gen_ex_ratio: 'Phenotypic classes: {list} → {ratio}.',
  gen_ex_groups: 'Children\'s genotypes: {gts} → possible groups: {groups}.',
  gen_noSplit: 'no segregation — all children are alike',
  gen_healthy: 'normal', gen_carrierF: 'carrier',
  gen_correctIs: 'Correct answer: {x}', gen_ok: 'Correct', gen_bad: 'Wrong',
  gen_s1why: 'How to work out the genotypes',
  gen_pedTask: 'Determine the mode of inheritance from the pedigree.',
  gen_pedNew: 'New pedigree', gen_pedLegend: 'Symbols',
  gen_lg_male: 'male', gen_lg_female: 'female', gen_lg_aff: 'affected', gen_lg_marriage: 'mating', gen_lg_sibs: 'children of one couple (sibship)',
  gen_lg_carrierAR: 'heterozygous carrier', gen_lg_carrierX: 'carrier of an X-linked gene', gen_lg_gen: 'I, II, III — generations; 1, 2, 3 — number within a generation',
  gen_showCarriers: 'Show obligate carriers',
  gen_features: 'Features of this mode', gen_inThis: 'What this pedigree shows', gen_examples: 'Examples: {x}.',
  gen_pedCorrect: 'Mode of inheritance: {mode}', gen_youChose: 'You chose: {mode}',
  gen_whyNotChosen: 'Why not {mode}', gen_whyNotOthers: 'Why not the other modes',
  gen_lrNote: '{mode}: not strictly excluded, but explains this pedigree about {n} times worse (assuming a mutant allele frequency of 1 % and full penetrance).',
  gen_lrBig: 'more than 1000',
  gen_extraHead: 'Extra question',
  gen_extraQ_f: 'Woman {id} marries a healthy man who carries no mutant allele. What is the probability that their child will be affected?',
  gen_extraQ_m: 'Man {id} marries a healthy woman who carries no mutant allele. What is the probability that their child will be affected?',
  gen_extraGt: 'Genotype of {id}: {gt} — {why} Spouse: {sp}.',
  gen_extraX: 'Sons will be affected with probability {sons}, daughters {daus}; on average for any child {all}.',
  gen_extraA: 'The probability that a child is affected is {all}.',
  gen_why_aff_rec: 'a recessive trait shows only in a homozygote.',
  gen_why_male: 'a male has one X chromosome, so his genotype follows from his phenotype.',
  gen_why_het_dom: 'affected, but one parent is unaffected and passed on a normal allele.',
  gen_why_carrier: 'unaffected, but one parent is affected and passed on the mutant allele.',
  gen_why_norm_dom: 'with a dominant trait an unaffected person carries no mutant allele.',
  gen_why_y: 'the Y chromosome passes only from father to son.',
  gen_why_gen: 'follows from the relatives\' phenotypes.',
  gen_karTask: 'Sort the chromosomes of the metaphase spread into pairs: tap a chromosome, then its number (or drag it into a karyogram slot).',
  gen_karModeArr: 'Sort it myself', gen_karModeId: 'Identify only (ready karyogram)',
  gen_spread: 'Metaphase spread', gen_karyogram: 'Karyogram', gen_sexChr: 'Sex',
  gen_pickWhere: 'Where does this chromosome go?', gen_backToSpread: 'Back to the spread', gen_cancel: 'Cancel',
  gen_checkArr: 'Check the arrangement', gen_autoArr: 'Arrange automatically',
  gen_arrRes: 'Correct: {ok} of {n}. Misplaced: {bad}. Not placed: {left}.', gen_arrDone: 'The karyogram is complete. Now identify the karyotype.',
  gen_onSpread: 'On the spread: {n}',
  gen_identify: 'Identify the karyotype', gen_formula: 'Karyotype formula', gen_syndrome: 'Diagnosis', gen_karNext: 'Next karyotype',
  gen_karIdLocked: 'First complete the karyogram (after the first check you can arrange it automatically).',
  gen_groupsHelp: 'Chromosome groups (Denver classification)', gen_barr: 'Barr bodies per cell: {n}.',
  gen_karSchem: 'Chromosomes and their banding (G-banding) are schematic; lengths and centromere positions are approximate.',
});

// ---------- мелочи ----------
const rnd = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rnd(a.length)];
const wpick = (w) => { let s = 0; for (const k in w) s += w[k]; let r = Math.random() * s; for (const k in w) { r -= w[k]; if (r < 0) return k; } return Object.keys(w)[0]; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const fracStr = (n, d) => { if (n === 0) return '0'; if (n === d) return '1'; const g = gcd(n, d); return `${n / g}/${d / g}`; };
const pctStr = (v) => `${(Math.round(v * 10000) / 100).toString().replace('.', lang === 'ru' ? ',' : '.')} %`;
const fmtP = (v) => { const n = Math.round(v * 16); return n === 0 || n === 16 ? pctStr(v) : `${pctStr(v)} <span class="gen-frac">(${fracStr(n, 16)})</span>`; };
const sym = { f: '♀', m: '♂' };
const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

// =====================================================================================
//  1. Решётка Пеннета
// =====================================================================================
const ORDER = { AR: ['D', 'r'], AD: ['D', 'r'], RH: ['D', 'r'], ID: ['A', 'S'], AB0: ['A', 'B', 'O'], XR: ['D', 'r', 'Y'] };
const PARENT_W = {
  AR: { DD: 1, Dr: 3, rr: 1.2 }, AD: { DD: 0.6, Dr: 3, rr: 2 }, RH: { DD: 1, Dr: 3, rr: 2 }, ID: { AA: 1, AS: 3 },
  AB0: { OO: 2, AA: 1, AO: 3, BB: 1, BO: 3, AB: 2 }, XRf: { DD: 1, Dr: 4, rr: 1 }, XRm: { DY: 3, rY: 2 },
};

function alleleHtml(g, a) {
  switch (g.kind) {
    case 'AR': case 'AD': return a === 'D' ? g.letter : g.letter.toLowerCase();
    case 'RH': return a === 'D' ? 'Rh' : 'rh';
    case 'ID': return `Hb<sup>${a}</sup>`;
    case 'AB0': return a === 'O' ? AB0_O_HTML : `I<sup>${a}</sup>`;
    case 'XR': return a === 'Y' ? 'Y' : `X<sup>${a === 'D' ? g.letter : g.letter.toLowerCase()}</sup>`;
    default: return a;
  }
}
const sortAl = (g, arr) => [...arr].sort((x, y) => ORDER[g.kind].indexOf(x) - ORDER[g.kind].indexOf(y));
const gtHtml = (g, gt) => sortAl(g, gt).map((a) => alleleHtml(g, a)).join(g.kind === 'RH' ? ' ' : '');
const spaced = (genes) => genes.some((g) => g.kind === 'RH' || g.kind === 'AB0');
const fullGtHtml = (genes, gts) => genes.map((g, i) => gtHtml(g, gts[i])).join(spaced(genes) ? ' ' : '');
const gameteHtml = (genes, gam) => genes.map((g, i) => alleleHtml(g, gam[i])).join(spaced(genes) ? ' ' : '');
const gtKey = (gts) => gts.map((x) => x.join('')).join('|');

function phenKey(g, gt) {
  const has = (a) => gt.includes(a);
  switch (g.kind) {
    case 'AR': return gt.every((a) => a === 'r') ? 'aff' : 'norm';
    case 'AD': return has('D') ? 'aff' : 'norm';
    case 'RH': return has('D') ? 'pos' : 'neg';
    case 'ID': return has('A') ? (has('S') ? 'trait' : 'norm') : 'anemia';
    case 'AB0': if (has('A') && has('B')) return 'IV'; if (has('A')) return 'II'; if (has('B')) return 'III'; return 'I';
    case 'XR': return gt.filter((a) => a !== 'Y').every((a) => a === 'r') ? 'aff' : 'norm';
    default: return '';
  }
}
function phenLabel(g, gt) {
  const k = phenKey(g, gt), tt = TRAITS[g.trait];
  if (['AR', 'AD', 'XR'].includes(g.kind)) {
    if (k === 'aff') return tr(tt.short);
    if (g.kind === 'XR' && !gt.includes('Y') && gt.includes('r')) return t('gen_carrierF');
    return '';
  }
  return tr(PHEN[g.kind][k].label);
}
function phenChild(g, k) {
  const tt = TRAITS[g.trait];
  if (['AR', 'AD', 'XR'].includes(g.kind)) {
    if (k === 'aff') return lang === 'en' ? `with ${tt.ins.en}` : `с ${tt.ins.ru}`;
    return lang === 'en' ? `without ${tt.gen.en}` : `без ${tt.gen.ru}`;
  }
  return tr(PHEN[g.kind][k].child);
}
function allPhenKeys(g) {
  return { AR: ['norm', 'aff'], AD: ['aff', 'norm'], XR: ['norm', 'aff'], RH: ['pos', 'neg'], ID: ['norm', 'trait', 'anemia'], AB0: ['I', 'II', 'III', 'IV'] }[g.kind];
}
// все генотипы для пола (варианты на шаге 1)
function genotypeOptions(g, sex) {
  if (g.kind === 'XR') return sex === 'f' ? [['D', 'D'], ['D', 'r'], ['r', 'r']] : [['D', 'Y'], ['r', 'Y']];
  const al = ORDER[g.kind]; const res = [];
  for (let i = 0; i < al.length; i++) for (let j = i; j < al.length; j++) res.push([al[i], al[j]]);
  return res;
}
// подстановки {D}, {r}, {Dr}, {rY} … для шаблонов
function noteVars(g) {
  const v = {}; const al = ORDER[g.kind];
  for (const a of al) v[a] = alleleHtml(g, a);
  for (const a of al) for (const b of al) v[a + b] = gtHtml(g, [a, b]);
  const tt = TRAITS[g.trait];
  if (tt.ins) { v.ins = tr(tt.ins); v.gen = tr(tt.gen); }
  return v;
}
function gametesOf(genes, gts) {
  let res = [[]];
  genes.forEach((g, i) => { const al = sortAl(g, [...new Set(gts[i])]); res = res.flatMap((r) => al.map((a) => [...r, a])); });
  return res;
}
function gameteCandidates(genes, sex) {
  let res = [[]];
  genes.forEach((g) => {
    let al = ORDER[g.kind].filter((a) => a !== 'Y');
    if (g.kind === 'XR') al = ['D', 'r', 'Y'];
    res = res.flatMap((r) => al.map((a) => [...r, a]));
  });
  return res;
}

function genProblem(level) {
  const byLevel = (lv) => Object.keys(TRAITS).filter((k) => TRAITS[k].levels.includes(lv));
  for (let tries = 0; tries < 300; tries++) {
    let traits;
    if (level === 'mono') traits = [pick(byLevel('mono'))];
    else if (level === 'sex') traits = [pick(byLevel('sex'))];
    else if (level === 'blood') traits = Math.random() < 0.55 ? ['ab0'] : ['ab0', 'rh'];
    else { const pool = shuffle(byLevel('di')); traits = [pool[0], pool[1]]; }
    let li = 0;
    const genes = traits.map((id) => {
      const tt = TRAITS[id]; const g = { trait: id, kind: tt.kind, letter: tt.letter };
      if (tt.kind === 'AR' || tt.kind === 'AD') g.letter = 'AB'[li++];
      return g;
    });
    const w = (g, sex) => (g.kind === 'XR' ? PARENT_W[`XR${sex}`] : PARENT_W[g.kind]);
    const mother = genes.map((g) => wpick(w(g, 'f')).split(''));
    const father = genes.map((g) => wpick(w(g, 'm')).split(''));
    const het = (gt) => gt[0] !== gt[1] && !gt.includes('Y');
    if (level !== 'blood' && !genes.some((g, i) => het(mother[i]) || het(father[i]))) continue;
    if (level === 'sex' && mother[0].join('') === 'DD' && father[0].join('') === 'DY' && Math.random() < 0.8) continue;
    const gm = gametesOf(genes, mother), gf = gametesOf(genes, father);
    const cells = gm.map((a) => gf.map((b) => {
      const gt = genes.map((g, i) => sortAl(g, [a[i], b[i]]));
      const sex = genes.some((g) => g.kind === 'XR') ? (b[genes.findIndex((g) => g.kind === 'XR')] === 'Y' ? 'm' : 'f') : null;
      return { gt, sex, key: gtKey(gt) };
    }));
    const n = gm.length * gf.length;
    if (level === 'di' && n < 4) continue;
    if (level !== 'di' && n < 2 && Math.random() < 0.85) continue;
    const pclues = (gts, sex) => genes.map((g, i) => {
      const key = gts[i].join('');
      const arr = CLUES[g.kind][key][sex];
      return rnd(arr.length);
    });
    const P = { level, genes, mother, father, gm, gf, cells, clueM: pclues(mother, 'f'), clueF: pclues(father, 'm') };
    P.q = genQuestion(P);
    if (!P.q) continue;
    return P;
  }
  return null;
}

function cellMatches(P, q, c) {
  if (q.carrier) return c.sex === 'f' && c.gt[0].includes('D') && c.gt[0].includes('r');
  if (q.sex && c.sex !== q.sex) return false;
  return q.target.every((k, i) => k == null || phenKey(P.genes[i], c.gt[i]) === k);
}
function probOf(P, q) {
  const all = P.cells.flat();
  const den = all.filter((c) => (q.among === 'sons' ? c.sex === 'm' : q.among === 'daughters' ? c.sex === 'f' : true));
  const k = den.filter((c) => cellMatches(P, q, c)).length;
  return { k, n: den.length, v: den.length ? k / den.length : 0 };
}
function phenClasses(P) {
  const m = new Map();
  for (const c of P.cells.flat()) {
    const key = P.genes.map((g, i) => phenKey(g, c.gt[i])).join('|');
    if (!m.has(key)) m.set(key, { key, n: 0, cell: c });
    m.get(key).n++;
  }
  return [...m.values()].sort((a, b) => b.n - a.n);
}
function ratioStr(nums) { if (nums.length === 1) return '1'; const g = nums.reduce(gcd); return nums.map((x) => x / g).join(' : '); }

function genQuestion(P) {
  const { genes, level } = P;
  const kind0 = genes[0].kind;
  let q;
  if (kind0 === 'XR') {
    const type = pick(['all', 'sons', 'daughters', 'carrier', 'boys']);
    q = { type: 'prob', xr: type, target: ['aff'], among: 'all' };
    if (type === 'sons') q.among = 'sons';
    if (type === 'daughters') q.among = 'daughters';
    if (type === 'carrier') { q.among = 'daughters'; q.carrier = true; }
    if (type === 'boys') q.sex = 'm';
  } else if (level === 'blood' && genes.length === 1 && Math.random() < 0.5) {
    q = { type: 'groups' };
  } else if ((level === 'mono' && kind0 !== 'ID' && Math.random() < 0.3) || (level === 'di' && Math.random() < 0.35)) {
    q = { type: 'ratio' };
  } else {
    // вероятность фенотипа: чаще берём фенотип, который встречается в решётке
    const present = phenClasses(P).map((c) => c.key.split('|'));
    let target;
    if (Math.random() < 0.85) target = pick(present);
    else target = genes.map((g) => pick(allPhenKeys(g)));
    q = { type: 'prob', target, among: 'all' };
  }
  // варианты ответа
  if (q.type === 'prob') {
    const r = probOf(P, q);
    q.k = r.k; q.n = r.n; q.v = r.v;
    const big = P.cells.flat().length > 4 || q.n > 4;
    const pool = big ? [0, 1, 2, 3, 4, 6, 8, 9, 12, 16] : [0, 4, 8, 12, 16];
    const ans = Math.round(q.v * 16);
    if (Math.abs(ans - q.v * 16) > 1e-9) return null;
    let opts = pool.filter((x) => x !== ans);
    opts = shuffle(opts).slice(0, big ? 4 : 4);
    q.opts = [...opts, ans].sort((a, b) => a - b);
    q.ans = ans;
  } else if (q.type === 'ratio') {
    const cls = phenClasses(P);
    q.ans = ratioStr(cls.map((c) => c.n));
    const pool = level === 'di' ? ['1', '1 : 1', '3 : 1', '1 : 1 : 1 : 1', '3 : 3 : 1 : 1', '9 : 3 : 3 : 1'] : ['1', '1 : 1', '3 : 1', '9 : 3 : 3 : 1'];
    q.opts = [q.ans, ...shuffle(pool.filter((x) => x !== q.ans)).slice(0, 3)];
    q.opts.sort((a, b) => a.length - b.length || a.localeCompare(b));
  } else if (q.type === 'groups') {
    q.ans = [...new Set(P.cells.flat().map((c) => phenKey(genes[0], c.gt[0])))].sort();
  }
  return q;
}

function questionText(P) {
  const q = P.q, g0 = P.genes[0];
  if (q.type === 'ratio') return t('gen_ratioQ');
  if (q.type === 'groups') return t('gen_groupsQ');
  if (q.xr) {
    const tt = TRAITS[g0.trait];
    return t(`gen_xr_${q.xr}`, { ins: tr(tt.ins), gen: tr(tt.gen) });
  }
  const phr = q.target.map((k, i) => (k == null ? null : phenChild(P.genes[i], k))).filter(Boolean).join(t('gen_and'));
  return t('gen_probQ', { phr });
}
const ratioLabel = (s) => (s === '1' ? t('gen_noSplit') : s);

const PUN = { level: 'mono', P: null, st: null, score: { ok: 0, n: 0 } };
let punRoot = null;

function newPunnett() {
  PUN.P = genProblem(PUN.level);
  const P = PUN.P;
  PUN.st = {
    step: 1,
    s1: { f: P.genes.map(() => null), m: P.genes.map(() => null), checked: false, ok: false },
    s2: { f: new Set(), m: new Set(), checked: false, ok: false },
    s3: { grid: P.cells.map((r) => r.map(() => null)), brush: null, checked: false, ok: false, auto: false },
    s4: { ans: null, multi: new Set(), checked: false, ok: false },
  };
  renderPunnett();
}

function markScore(ok) { PUN.score.n++; if (ok) PUN.score.ok++; }

function renderPunnett() {
  if (!punRoot) return;
  const P = PUN.P, st = PUN.st;
  const sheet = punRoot.querySelector('.sheet');
  const scrollY = window.scrollY;
  const levels = ['mono', 'sex', 'di', 'blood'];
  let html = `<div class="gen-toprow">
    <fieldset class="chips gen-levels"><legend>${t('gen_lvl')}</legend>
      ${levels.map((l) => `<label><input type="radio" name="genlvl" value="${l}" ${PUN.level === l ? 'checked' : ''}>${t(`gen_lvl_${l}`)}</label>`).join('')}
    </fieldset>
    <div class="gen-topright"><div class="q-score">${scoreText(PUN.score.ok, PUN.score.n)} <span class="muted">${t('gen_scoreNote')}</span></div>
    <button class="ghost-btn" data-act="new">${t('gen_newProblem')}</button></div>
  </div>`;
  html += condHtml(P);
  html += step1Html(P, st);
  if (st.step >= 2) html += step2Html(P, st);
  if (st.step >= 3) html += step3Html(P, st);
  if (st.step >= 4) html += step4Html(P, st);
  sheet.innerHTML = html;
  window.scrollTo(0, scrollY);
}

function condHtml(P) {
  const { genes } = P;
  const intro = genes.map((g) => tr(TRAITS[g.trait].intro)).join(' ');
  const legend = genes.map((g) => {
    const tt = TRAITS[g.trait];
    if (g.kind === 'AB0') return `${alleleHtml(g, 'A')}, ${alleleHtml(g, 'B')} — ${lang === 'en' ? 'codominant alleles' : 'кодоминантные аллели'}; ${alleleHtml(g, 'O')} — ${lang === 'en' ? 'recessive allele' : 'рецессивный аллель'}`;
    if (g.kind === 'XR') return `${alleleHtml(g, 'D')} — ${tr(tt.dom)}; ${alleleHtml(g, 'r')} — ${tr(tt.rec)}`;
    if (g.kind === 'ID') return `${alleleHtml(g, 'A')} — ${tr(tt.dom)}; ${alleleHtml(g, 'S')} — ${tr(tt.rec)}`;
    return `${alleleHtml(g, 'D')} — ${tr(tt.dom)}; ${alleleHtml(g, 'r')} — ${tr(tt.rec)}`;
  }).join('<br>');
  const parent = (sex) => {
    const gts = sex === 'f' ? P.mother : P.father, idx = sex === 'f' ? P.clueM : P.clueF;
    const parts = genes.map((g, i) => {
      const c = CLUES[g.kind][gts[i].join('')][sex][idx[i]];
      const txt = fill(tr(c), noteVars(g));
      return genes.length > 1 ? `<span class="gen-trn">${tr(TRAITS[g.trait].name)}:</span> ${txt}` : txt;
    });
    return `<li><span class="gen-sx gen-sx-${sex}">${sym[sex]}</span> <b>${t(sex === 'f' ? 'gen_mother' : 'gen_father')}</b>: ${parts.join('; ')}.</li>`;
  };
  return `<section class="card gen-cond">
    <div class="h">${t('gen_cond')}</div>
    <p class="gen-intro">${intro}</p>
    <p class="gen-legend"><span class="muted">${t('gen_legend')}:</span><br><span class="gen-al">${legend}</span></p>
    <ul class="gen-parents">${parent('f')}${parent('m')}</ul>
    <p class="gen-q"><b>${t('gen_question')}:</b> ${questionText(P)}</p>
  </section>`;
}

function stepHead(n, key, st, s) {
  const mark = s.checked ? `<span class="gen-badge ${s.ok ? 'ok' : 'bad'}">${s.ok ? t('gen_ok') : t('gen_bad')}</span>` : '';
  return `<div class="gen-stephead"><h3>${t(key)}</h3>${mark}</div>`;
}

function step1Html(P, st) {
  const s = st.s1;
  const block = (sex) => {
    const truth = sex === 'f' ? P.mother : P.father;
    const rows = P.genes.map((g, i) => {
      const opts = genotypeOptions(g, sex);
      return `<fieldset class="chips gen-gtchips" ${s.checked ? 'disabled' : ''}>
        ${P.genes.length > 1 ? `<legend>${tr(TRAITS[g.trait].name)}</legend>` : ''}
        ${opts.map((o) => {
          const k = o.join(''); const sel = s[sex][i] === k; const right = truth[i].join('') === k;
          const cls = s.checked ? (right ? 'right' : sel ? 'wrong' : '') : '';
          return `<label class="${cls}"><input type="radio" name="g1${sex}${i}" value="${k}" data-s1="${sex}" data-i="${i}" ${sel ? 'checked' : ''}><span class="gen-gt">${gtHtml(g, o)}</span></label>`;
        }).join('')}
      </fieldset>`;
    }).join('');
    return `<div class="gen-parent"><div class="gen-ptitle"><span class="gen-sx gen-sx-${sex}">${sym[sex]}</span> ${t(sex === 'f' ? 'gen_mother' : 'gen_father')}</div>${rows}</div>`;
  };
  let res = '';
  if (s.checked) {
    const why = ['f', 'm'].flatMap((sex) => P.genes.map((g, i) => {
      const gts = sex === 'f' ? P.mother : P.father, idx = sex === 'f' ? P.clueM : P.clueF;
      const c = CLUES[g.kind][gts[i].join('')][sex][idx[i]];
      return `<li><span class="gen-sx gen-sx-${sex}">${sym[sex]}</span> ${fill(tr(c, 'why'), noteVars(g))}</li>`;
    })).join('');
    res = `<div class="result ${s.ok ? 'ok' : 'bad'}"><h3>${s.ok ? t('right') : t('wrong')}</h3>
      <div>${sym.f} <b class="gen-gt">${fullGtHtml(P.genes, P.mother)}</b> &nbsp;×&nbsp; ${sym.m} <b class="gen-gt">${fullGtHtml(P.genes, P.father)}</b></div>
      <ul>${why}</ul></div>`;
  }
  const filled = ['f', 'm'].every((sex) => s[sex].every(Boolean));
  const btn = s.checked ? (st.step === 1 ? `<button class="primary" data-act="next1">${t('next')} →</button>` : '')
    : `<button class="primary" data-act="check1" ${filled ? '' : 'disabled'}>${t('check')}</button>`;
  return `<section class="card gen-step">${stepHead(1, 'gen_step1', st, s)}
    ${s.checked ? '' : `<p class="muted">${t('gen_step1hint')}</p>`}
    <div class="gen-two">${block('f')}${block('m')}</div>${res}<div class="row gen-btns">${btn}</div></section>`;
}

function step2Html(P, st) {
  const s = st.s2;
  const block = (sex) => {
    const gts = sex === 'f' ? P.mother : P.father;
    const truth = new Set(gametesOf(P.genes, gts).map((x) => x.join('')));
    let cands = gameteCandidates(P.genes, sex).map((x) => ({ k: x.join(''), html: gameteHtml(P.genes, x) }));
    if (P.genes.length === 1) cands.push({ k: 'dip', html: fullGtHtml(P.genes, gts) });
    const chips = cands.map((c) => {
      const sel = s[sex].has(c.k), right = truth.has(c.k);
      const cls = s.checked ? (right ? 'right' : sel ? 'wrong' : '') : '';
      return `<label class="${cls}"><input type="checkbox" data-s2="${sex}" value="${c.k}" ${sel ? 'checked' : ''}><span class="gen-gt gen-gam">${c.html}</span></label>`;
    }).join('');
    return `<div class="gen-parent"><div class="gen-ptitle"><span class="gen-sx gen-sx-${sex}">${sym[sex]}</span> ${t(sex === 'f' ? 'gen_mother' : 'gen_father')} <span class="gen-gt">${fullGtHtml(P.genes, gts)}</span></div>
      <fieldset class="chips" ${s.checked ? 'disabled' : ''}>${chips}</fieldset></div>`;
  };
  let res = '';
  if (s.checked) {
    const line = (sex) => {
      const gts = sex === 'f' ? P.mother : P.father;
      const list = gametesOf(P.genes, gts).map((x) => `<span class="gen-gt gen-gam">${gameteHtml(P.genes, x)}</span>`).join(', ');
      return `<li>${t('gen_gametesOf', { who: sym[sex], gt: `<span class="gen-gt">${fullGtHtml(P.genes, gts)}</span>`, list })}</li>`;
    };
    res = `<div class="result ${s.ok ? 'ok' : 'bad'}"><h3>${s.ok ? t('right') : t('wrong')}</h3><p>${t('gen_step2rule')}</p><ul>${line('f')}${line('m')}</ul></div>`;
  }
  const any = s.f.size && s.m.size;
  const btn = s.checked ? (st.step === 2 ? `<button class="primary" data-act="next2">${t('next')} →</button>` : '')
    : `<button class="primary" data-act="check2" ${any ? '' : 'disabled'}>${t('check')}</button>`;
  return `<section class="card gen-step">${stepHead(2, 'gen_step2', st, s)}
    ${s.checked ? '' : `<p class="muted">${t('gen_step2hint')}</p>`}
    <div class="gen-two">${block('f')}${block('m')}</div>${res}<div class="row gen-btns">${btn}</div></section>`;
}

function paletteKeys(P) {
  const correct = [...new Set(P.cells.flat().map((c) => c.key))];
  // все генотипы из тех же аллелей — для «ловушек»
  let universe = [[]];
  P.genes.forEach((g) => {
    let opts = genotypeOptions(g, 'f');
    if (g.kind === 'XR') opts = [...genotypeOptions(g, 'f'), ...genotypeOptions(g, 'm')];
    universe = universe.flatMap((u) => opts.map((o) => [...u, o]));
  });
  const uniKeys = universe.map((u) => ({ key: gtKey(u), gt: u }));
  const extra = shuffle(uniKeys.filter((u) => !correct.includes(u.key))).slice(0, correct.length >= 9 ? 1 : 2).map((u) => u.key);
  const keep = new Set([...correct, ...extra]);
  return uniKeys.filter((u) => keep.has(u.key));
}

function step3Html(P, st) {
  const s = st.s3;
  if (!s.palette) s.palette = paletteKeys(P);
  const total = P.cells.flat().length;
  const filledN = s.grid.flat().filter(Boolean).length;
  const gtOf = (key) => s.palette.find((p) => p.key === key)?.gt;
  const showPhen = s.checked;
  const hit = st.s4.checked ? P.q : null;
  const head = `<tr><th class="gen-corner">${sym.f} \\ ${sym.m}</th>${P.gf.map((g) => `<th><span class="gen-gt gen-gam">${gameteHtml(P.genes, g)}</span></th>`).join('')}</tr>`;
  const rows = P.gm.map((gm, r) => `<tr><th><span class="gen-gt gen-gam">${gameteHtml(P.genes, gm)}</span></th>${P.gf.map((_, c) => {
    const cell = P.cells[r][c]; const user = s.grid[r][c];
    let inner, cls = '';
    if (s.checked) {
      const wrong = user !== cell.key;
      cls = wrong ? 'wrong' : 'right';
      const lab = P.genes.map((g, i) => phenLabel(g, cell.gt[i])).filter(Boolean).join(', ') || t('gen_healthy');
      inner = `<span class="gen-gt">${fullGtHtml(P.genes, cell.gt)}</span>${wrong && user && !s.auto ? `<s class="gen-was">${fullGtHtml(P.genes, gtOf(user))}</s>` : ''}
        <span class="gen-ph">${cell.sex ? `${sym[cell.sex]} ` : ''}${lab}</span>`;
      if (hit && hit.type === 'prob' && cellMatches(P, hit, cell) && (hit.among === 'all' || (hit.among === 'sons' ? cell.sex === 'm' : cell.sex === 'f'))) cls += ' hit';
    } else {
      inner = user ? `<span class="gen-gt">${fullGtHtml(P.genes, gtOf(user))}</span>` : '<span class="gen-empty">?</span>';
      if (user) cls = 'set';
    }
    return `<td><button class="gen-cell ${cls}" data-cell="${r},${c}" ${s.checked ? 'disabled' : ''}>${inner}</button></td>`;
  }).join('')}</tr>`).join('');
  const palette = s.checked ? '' : `<div class="gen-palette" role="group">${s.palette.map((p) =>
    `<button class="gen-pal ${s.brush === p.key ? 'on' : ''}" data-brush="${p.key}" aria-pressed="${s.brush === p.key}"><span class="gen-gt">${fullGtHtml(P.genes, p.gt)}</span></button>`).join('')}</div>`;
  let res = '';
  if (s.checked) {
    const bad = P.cells.flat().filter((c, i) => s.grid.flat()[i] !== c.key).length;
    res = `<div class="result ${s.ok ? 'ok' : 'bad'}"><h3>${s.ok ? t('right') : t('wrong')}</h3><p>${s.ok ? t('gen_step3ok', { total }) : t('gen_step3bad', { n: s.auto ? total : bad, total })}</p></div>`;
  }
  const btns = s.checked ? (st.step === 3 ? `<button class="primary" data-act="next3">${t('next')} →</button>` : '')
    : `<button class="primary" data-act="check3" ${filledN === total ? '' : 'disabled'}>${t('check')}</button>
       <span class="muted num">${t('gen_filled', { n: filledN, total })}</span>
       ${total >= 8 ? `<button class="ghost-btn" data-act="auto3">${t('gen_autofill')}</button>` : ''}`;
  return `<section class="card gen-step">${stepHead(3, 'gen_step3', st, s)}
    ${s.checked ? '' : `<p class="muted">${t('gen_step3hint')}</p>`}
    ${palette}
    <div class="gen-gridwrap"><table class="gen-grid">${head}${rows}</table></div>${res}<div class="row gen-btns">${btns}</div></section>`;
}

function step4Html(P, st) {
  const s = st.s4, q = P.q;
  let body = `<p class="gen-q">${questionText(P)}</p>`;
  if (q.type === 'groups') {
    const g = P.genes[0];
    body += `<fieldset class="chips" ${s.checked ? 'disabled' : ''}>${allPhenKeys(g).map((k) => {
      const sel = s.multi.has(k), right = q.ans.includes(k);
      const cls = s.checked ? (right ? 'right' : sel ? 'wrong' : '') : '';
      return `<label class="${cls}"><input type="checkbox" data-s4m value="${k}" ${sel ? 'checked' : ''}>${tr(PHEN.AB0[k].label)}</label>`;
    }).join('')}</fieldset>`;
    if (!s.checked) body += `<div class="row gen-btns"><button class="primary" data-act="check4m" ${s.multi.size ? '' : 'disabled'}>${t('check')}</button></div>`;
  } else {
    const opts = q.opts;
    body += `<div class="opts gen-opts">${opts.map((o) => {
      const lab = q.type === 'prob' ? fmtP(o / 16) : ratioLabel(o);
      const cls = s.checked ? (o === q.ans ? 'right' : o === s.ans ? 'wrong' : '') : '';
      return `<button class="${cls}" data-s4="${o}" ${s.checked ? 'disabled' : ''}>${lab}</button>`;
    }).join('')}</div>`;
  }
  if (s.checked) {
    let ex = '';
    if (q.type === 'prob') {
      const key = q.among === 'sons' ? 'gen_ex_sons' : q.among === 'daughters' ? 'gen_ex_daughters' : 'gen_ex_all';
      ex = t(key, { n: q.n, k: q.k, frac: fracStr(q.k, q.n), pct: pctStr(q.v) });
    } else if (q.type === 'ratio') {
      const list = phenClasses(P).map((c) => {
        const lab = P.genes.map((g, i) => phenLabel(g, c.cell.gt[i])).filter(Boolean).join(', ') || t('gen_healthy');
        return `${lab} — <span class="num">${c.n}</span>`;
      }).join('; ');
      ex = t('gen_ex_ratio', { list, ratio: ratioLabel(q.ans) });
    } else {
      const g = P.genes[0];
      const gts = [...new Set(P.cells.flat().map((c) => c.key))].map((k) => P.cells.flat().find((c) => c.key === k)).map((c) => `<span class="gen-gt">${gtHtml(g, c.gt[0])}</span>`).join(', ');
      ex = t('gen_ex_groups', { gts, groups: q.ans.map((k) => tr(PHEN.AB0[k].label)).join(', ') });
    }
    const corr = q.type === 'prob' ? fmtP(q.ans / 16) : q.type === 'ratio' ? ratioLabel(q.ans) : q.ans.map((k) => tr(PHEN.AB0[k].label)).join(', ');
    body += `<div class="result ${s.ok ? 'ok' : 'bad'}"><h3>${s.ok ? t('right') : t('wrong')}</h3>
      ${s.ok ? '' : `<p>${t('gen_correctIs', { x: corr })}</p>`}<p>${ex}</p></div>
      <div class="row gen-btns"><button class="primary" data-act="new">${t('gen_newProblem')} →</button></div>`;
  }
  return `<section class="card gen-step">${stepHead(4, 'gen_step4', st, s)}${body}</section>`;
}

function punnettEvents(root) {
  root.addEventListener('change', (e) => {
    const el = e.target; const st = PUN.st;
    if (el.name === 'genlvl') { PUN.level = el.value; newPunnett(); return; }
    if (el.dataset.s1) { st.s1[el.dataset.s1][+el.dataset.i] = el.value; renderPunnett(); return; }
    if (el.dataset.s2) { const set = st.s2[el.dataset.s2]; if (el.checked) set.add(el.value); else set.delete(el.value); renderPunnett(); return; }
    if ('s4m' in el.dataset) { if (el.checked) st.s4.multi.add(el.value); else st.s4.multi.delete(el.value); renderPunnett(); }
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const P = PUN.P, st = PUN.st;
    const act = b.dataset.act;
    if (act === 'new') { newPunnett(); return; }
    if (act === 'check1') {
      st.s1.ok = ['f', 'm'].every((sex) => P.genes.every((g, i) => st.s1[sex][i] === (sex === 'f' ? P.mother : P.father)[i].join('')));
      st.s1.checked = true; markScore(st.s1.ok);
    } else if (act === 'next1') st.step = 2;
    else if (act === 'check2') {
      const eq = (set, gts) => { const tr2 = new Set(gametesOf(P.genes, gts).map((x) => x.join(''))); return set.size === tr2.size && [...set].every((x) => tr2.has(x)); };
      st.s2.ok = eq(st.s2.f, P.mother) && eq(st.s2.m, P.father);
      st.s2.checked = true; markScore(st.s2.ok);
    } else if (act === 'next2') st.step = 3;
    else if (b.dataset.brush) { st.s3.brush = st.s3.brush === b.dataset.brush ? null : b.dataset.brush; }
    else if (b.dataset.cell) {
      const [r, c] = b.dataset.cell.split(',').map(Number);
      if (!st.s3.brush) { st.s3.grid[r][c] = null; } else st.s3.grid[r][c] = st.s3.grid[r][c] === st.s3.brush ? null : st.s3.brush;
    } else if (act === 'check3') {
      st.s3.ok = P.cells.every((row, r) => row.every((c, j) => st.s3.grid[r][j] === c.key));
      st.s3.checked = true; markScore(st.s3.ok);
    } else if (act === 'auto3') {
      st.s3.grid = P.cells.map((row) => row.map((c) => c.key));
      st.s3.checked = true; st.s3.ok = false; st.s3.auto = true; markScore(false);
    } else if (act === 'next3') st.step = 4;
    else if (b.dataset.s4 != null) {
      const v = P.q.type === 'prob' ? +b.dataset.s4 : b.dataset.s4;
      st.s4.ans = v; st.s4.ok = v === P.q.ans; st.s4.checked = true; markScore(st.s4.ok);
    } else if (act === 'check4m') {
      const a = [...st.s4.multi].sort();
      st.s4.ok = a.join() === P.q.ans.join(); st.s4.checked = true; markScore(st.s4.ok);
    } else return;
    renderPunnett();
    if (act && act.startsWith('next')) {
      const steps = root.querySelectorAll('.gen-step');
      steps[steps.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// =====================================================================================
//  2. Родословные
// =====================================================================================
const MODE_IDS = ['AD', 'AR', 'XR', 'XD', 'Y'];
const QF = 0.01; // частота мутантного аллеля для расчёта правдоподобия

function pStates(mode, sex) { if (mode === 'Y') return sex === 'm' ? [0, 1] : [0]; if ((mode === 'XR' || mode === 'XD') && sex === 'm') return [0, 1]; return [0, 1, 2]; }
function pPrior(mode, sex, g) {
  if (mode === 'Y') return sex === 'f' ? 1 : (g ? QF : 1 - QF);
  if ((mode === 'XR' || mode === 'XD') && sex === 'm') return g ? QF : 1 - QF;
  return [(1 - QF) ** 2, 2 * QF * (1 - QF), QF * QF][g];
}
function pAff(mode, sex, g) {
  switch (mode) {
    case 'AD': return g >= 1; case 'AR': return g === 2;
    case 'XR': return sex === 'm' ? g === 1 : g === 2; case 'XD': return g >= 1;
    case 'Y': return sex === 'm' && g === 1; default: return false;
  }
}
function pTrans(mode, gm, gf, sex) {
  if (mode === 'Y') return sex === 'm' ? [[gf, 1]] : [[0, 1]];
  const pm = gm / 2;
  if (mode === 'XR' || mode === 'XD') {
    if (sex === 'm') return [[0, 1 - pm], [1, pm]];
    return [[gf, 1 - pm], [gf + 1, pm]];
  }
  const pf = gf / 2;
  return [[0, (1 - pm) * (1 - pf)], [1, pm * (1 - pf) + (1 - pm) * pf], [2, pm * pf]];
}
function pedLik(ped, mode, forced = null) {
  const Pp = ped.persons;
  const ok = (p, g) => pAff(mode, p.sex, g) === p.aff && (!forced || forced.id !== p.id || forced.g === g);
  const memo = new Map();
  function Lind(p, g) {
    const mk = p.id * 3 + g;
    if (memo.has(mk)) return memo.get(mk);
    const v = Lind0(p, g); memo.set(mk, v); return v;
  }
  function Lind0(p, g) {
    if (!ok(p, g)) return 0;
    if (p.spouse == null) return 1;
    const s = Pp[p.spouse]; let tot = 0;
    for (const gs of pStates(mode, s.sex)) {
      if (!ok(s, gs)) continue;
      let pr = pPrior(mode, s.sex, gs);
      const gm = p.sex === 'f' ? g : gs, gf = p.sex === 'm' ? g : gs;
      for (const kid of p.kids) {
        let sk = 0;
        for (const [gk, pk] of pTrans(mode, gm, gf, Pp[kid].sex)) if (pk > 0) sk += pk * Lind(Pp[kid], gk);
        pr *= sk; if (pr === 0) break;
      }
      tot += pr;
    }
    return tot;
  }
  const root = Pp[0]; let L = 0;
  for (const g of pStates(mode, root.sex)) L += pPrior(mode, root.sex, g) * Lind(root, g);
  return L;
}

function buildPedStructure() {
  const P = [];
  const add = (sex, gen, father, mother, marriedIn) => { const p = { id: P.length, sex, gen, father, mother, marriedIn, spouse: null, kids: [] }; P.push(p); return p; };
  const nGen = Math.random() < 0.5 ? 3 : 4;
  const a = add('m', 0, null, null, true), b = add('f', 0, null, null, true); a.spouse = b.id; b.spouse = a.id;
  const kids = (x, y, gen, n) => {
    const fa = x.sex === 'm' ? x : y, mo = x.sex === 'm' ? y : x;
    for (let i = 0; i < n; i++) { const k = add(rnd(2) ? 'm' : 'f', gen, fa.id, mo.id, false); fa.kids.push(k.id); mo.kids.push(k.id); }
  };
  kids(a, b, 1, 3 + rnd(3));
  for (let gen = 1; gen <= nGen - 2; gen++) {
    const blood = P.filter((p) => p.gen === gen && !p.marriedIn);
    for (const p of blood) {
      if (Math.random() < (gen === 1 ? 0.8 : 0.5)) {
        const s = add(p.sex === 'm' ? 'f' : 'm', gen, null, null, true); s.spouse = p.id; p.spouse = s.id;
        kids(p, s, gen + 1, 1 + rnd(gen === 1 ? 4 : 3));
      }
    }
  }
  return { persons: P, nGen };
}
function simulatePed(ped, mode) {
  const P = ped.persons;
  const [a, b] = [P[0], P[1]];
  const founderG = (p) => {
    if (p.id > 1) { // супруги со стороны
      if (mode === 'AR') return Math.random() < 0.45 ? 1 : 0;
      if (mode === 'XR' && p.sex === 'f') return Math.random() < 0.06 ? 1 : 0;
      return 0;
    }
    return null;
  };
  const g = new Array(P.length).fill(0);
  if (mode === 'AD') { const w = rnd(2); g[w] = 1; g[1 - w] = 0; }
  if (mode === 'AR') { const o = rnd(3); if (o === 0) { g[0] = 1; g[1] = 1; } else if (o === 1) { const w = rnd(2); g[w] = 2; g[1 - w] = 1; } else { const w = rnd(2); g[w] = 2; g[1 - w] = 0; } }
  if (mode === 'XR') { if (Math.random() < 0.6) { g[1] = 1; g[0] = 0; } else { g[0] = 1; g[1] = 0; } }
  if (mode === 'XD') { if (Math.random() < 0.5) g[0] = 1; else g[1] = 1; }
  if (mode === 'Y') g[0] = 1;
  void a; void b;
  for (const p of P) {
    if (p.id <= 1) continue;
    if (p.father == null) { g[p.id] = founderG(p); continue; }
  }
  // по поколениям, чтобы родители были уже известны
  const order = [...P].sort((x, y) => x.gen - y.gen || x.id - y.id);
  for (const p of order) {
    if (p.father == null) continue;
    const dist = pTrans(mode, g[p.mother], g[p.father], p.sex);
    let r = Math.random(); let val = dist[dist.length - 1][0];
    for (const [gk, pk] of dist) { r -= pk; if (r < 0) { val = gk; break; } }
    g[p.id] = val;
  }
  P.forEach((p) => { p.g = g[p.id]; p.aff = pAff(mode, p.sex, p.g); });
}

function genPedigree(mode) {
  let best = null;
  for (let attempt = 0; attempt < 1500; attempt++) {
    const ped = buildPedStructure();
    const n = ped.persons.length;
    if (n < 10 || n > 20) continue;
    simulatePed(ped, mode);
    const aff = ped.persons.filter((p) => p.aff);
    if (aff.length < 3 || aff.length > n * 0.6) continue;
    if (new Set(aff.map((p) => p.gen)).size < 2) continue;
    const L = {}; for (const m of MODE_IDS) L[m] = pedLik(ped, m);
    if (!(L[mode] > 0)) continue;
    const other = Math.max(...MODE_IDS.filter((m) => m !== mode).map((m) => L[m]));
    const ratio = other > 0 ? L[mode] / other : Infinity;
    ped.L = L; ped.mode = mode;
    if (ratio >= 200) { layoutPed(ped); return ped; }
    if (!best || ratio > best.ratio) best = { ped, ratio };
  }
  layoutPed(best.ped); return best.ped;
}

function layoutPed(ped) {
  const P = ped.persons;
  const width = (p) => { const own = p.spouse != null ? 2 : 1; const kw = p.kids.reduce((s, k) => s + width(P[k]), 0); return Math.max(own, kw); };
  const place = (p, left) => {
    const w = width(p); const kids = p.kids.map((k) => P[k]);
    const kw = kids.reduce((s, k) => s + width(k), 0);
    let x = left + (w - kw) / 2;
    for (const k of kids) { place(k, x); x += width(k); }
    const center = kids.length ? (kids[0].x + kids[kids.length - 1].x) / 2 : left + w / 2;
    if (p.spouse != null) {
      const s = P[p.spouse];
      // мужчина слева, женщина справа
      const [l, r] = p.sex === 'm' ? [p, s] : [s, p];
      l.x = center - 0.5; r.x = center + 0.5;
    } else p.x = center;
  };
  place(P[0], 0);
  ped.W = width(P[0]);
  // номера в поколениях
  for (let gen = 0; gen < 5; gen++) {
    P.filter((p) => p.gen === gen).sort((a, b) => a.x - b.x).forEach((p, i) => { p.label = `${ROMAN[gen]}-${i + 1}`; });
  }
}

function pedEvidence(ped) {
  const P = ped.persons; const found = {};
  const addE = (key, p, c) => { if (!found[key]) found[key] = { key, p, c }; };
  for (const c of P) {
    if (c.father == null) continue;
    const F = P[c.father], M = P[c.mother];
    const pp = `${F.label} × ${M.label}`;
    if (c.aff && !F.aff && !M.aff) addE('skip', pp, c.label);
    if (F.aff && c.sex === 'm' && c.aff) addE('maleToMale', F.label, c.label);
    if (F.aff && c.sex === 'f' && !c.aff) addE('affFatherHealthyDaughter', F.label, c.label);
    if (M.aff && c.sex === 'm' && !c.aff) addE('affMotherHealthySon', M.label, c.label);
    if (!F.aff && c.sex === 'f' && c.aff) addE('healthyFatherAffDaughter', F.label, c.label);
    if (F.aff && c.sex === 'm' && !c.aff) addE('affFatherHealthySon', F.label, c.label);
    if (!F.aff && c.sex === 'm' && c.aff) addE('affSonHealthyFather', F.label, c.label);
    if (F.aff && M.aff && !c.aff) addE('bothAffHealthyChild', pp, c.label);
  }
  const af = P.find((p) => p.aff && p.sex === 'f'); if (af) addE('affFemale', '', af.label);
  // характерные (не исключающие) картины
  for (const F of P) {
    if (F.sex !== 'm' || !F.aff || F.kids.length < 2) continue;
    const kids = F.kids.map((k) => P[k]);
    const d = kids.filter((k) => k.sex === 'f'), sn = kids.filter((k) => k.sex === 'm');
    if (d.length && d.every((k) => k.aff) && sn.every((k) => !k.aff)) addE('xdFather', F.label, kids.map((k) => k.label).join(', '));
    if (sn.length && sn.every((k) => k.aff) && d.every((k) => !k.aff)) addE('yFather', F.label, kids.map((k) => k.label).join(', '));
  }
  for (const c of P) {
    if (c.father == null || c.sex !== 'm' || !c.aff) continue;
    const F = P[c.father], M = P[c.mother];
    if (!F.aff && !M.aff && M.father != null && P[M.father].aff) addE('xrGrand', P[M.father].label, c.label);
  }
  return Object.values(found);
}

function pedGtHtml(mode, sex, g) {
  const X = (a) => `X<sup>${a}</sup>`;
  switch (mode) {
    case 'AD': return ['aa', 'Aa', 'AA'][g];
    case 'AR': return ['AA', 'Aa', 'aa'][g];
    case 'XR': return sex === 'm' ? [`${X('A')}Y`, `${X('a')}Y`][g] : [X('A') + X('A'), X('A') + X('a'), X('a') + X('a')][g];
    case 'XD': return sex === 'm' ? [`${X('a')}Y`, `${X('A')}Y`][g] : [X('a') + X('a'), X('A') + X('a'), X('A') + X('A')][g];
    case 'Y': return sex === 'm' ? ['XY', 'XY<sup>*</sup>'][g] : 'XX';
    default: return '';
  }
}
function posterior(ped, mode, p) {
  const L = ped.L[mode];
  return pStates(mode, p.sex).map((g) => ({ g, p: pedLik(ped, mode, { id: p.id, g }) / L }));
}
function childRisk(mode, sex, g) {
  const spouseSex = sex === 'm' ? 'f' : 'm';
  const res = {};
  for (const cs of ['m', 'f']) {
    const gm = sex === 'f' ? g : 0, gf = sex === 'm' ? g : 0;
    res[cs] = pTrans(mode, gm, gf, cs).reduce((s, [gk, pk]) => s + (pAff(mode, cs, gk) ? pk : 0), 0);
  }
  void spouseSex;
  return { m: res.m, f: res.f, all: (res.m + res.f) / 2 };
}
function genExtra(ped) {
  const mode = ped.mode, P = ped.persons;
  const cands = [];
  for (const p of P) {
    if (p.gen < 2 || p.kids.length || p.spouse != null) continue;
    const post = posterior(ped, mode, p);
    const best = post.reduce((a, b) => (b.p > a.p ? b : a));
    if (best.p < 0.985) continue;
    const risk = childRisk(mode, p.sex, best.g);
    cands.push({ id: p.id, g: best.g, risk, w: risk.all > 0 ? 4 : 1 });
  }
  if (!cands.length) return null;
  const w = {}; cands.forEach((c, i) => { w[i] = c.w; });
  const c = cands[+wpick(w)];
  c.ans = Math.round(c.risk.all * 4); // в четвертях
  return c;
}
function extraWhy(ped, c) {
  const mode = ped.mode, p = ped.persons[c.id];
  const F = p.father != null ? ped.persons[p.father] : null, M = p.mother != null ? ped.persons[p.mother] : null;
  if (mode === 'Y') return t('gen_why_y');
  if ((mode === 'XR' || mode === 'XD') && p.sex === 'm') return t('gen_why_male');
  if (mode === 'AR' && p.aff) return t('gen_why_aff_rec');
  if (mode === 'XR' && p.aff) return t('gen_why_aff_rec');
  if ((mode === 'AD' || mode === 'XD') && !p.aff) return t('gen_why_norm_dom');
  if ((mode === 'AD' || mode === 'XD') && p.aff && F && M && (!F.aff || !M.aff)) return t('gen_why_het_dom');
  if ((mode === 'AR' || mode === 'XR') && !p.aff && F && M && (F.aff || M.aff)) return t('gen_why_carrier');
  return t('gen_why_gen');
}

const PED = { ped: null, answer: null, extra: null, extraAns: null, carriers: false, last: null, score: { ok: 0, n: 0 } };
let pedRoot = null;

function newPedigree() {
  const modes = MODE_IDS.filter((m) => m !== PED.last);
  const mode = pick(modes); PED.last = mode;
  PED.ped = genPedigree(mode);
  PED.extra = genExtra(PED.ped);
  PED.answer = null; PED.extraAns = null; PED.carriers = false;
  renderPedigree();
}

function pedSvg(ped, opts) {
  const P = ped.persons;
  const S = 26, DX = 58, DY = 96, LM = 50, TM = 26;
  const X = (p) => LM + p.x * DX, Y = (p) => TM + p.gen * DY + S / 2;
  const nGen = Math.max(...P.map((p) => p.gen)) + 1;
  const W = LM + ped.W * DX + 14, H = TM + (nGen - 1) * DY + S + 34;
  const showC = opts.carriers;
  let carriers = new Set();
  if (showC) {
    for (const p of P) {
      if (p.aff) continue;
      if (!(ped.mode === 'AR' || (ped.mode === 'XR' && p.sex === 'f'))) continue;
      const post = posterior(ped, ped.mode, p);
      const het = post.find((x) => x.g === 1);
      if (het && het.p > 0.98) carriers.add(p.id);
    }
  }
  let s = `<svg class="gen-pedsvg" viewBox="0 0 ${W} ${H}" style="min-width:${Math.round(W * 0.8)}px" role="img" aria-label="${t('gen_tabPed')}">`;
  for (let gen = 0; gen < nGen; gen++) s += `<text class="gen-roman" x="14" y="${TM + gen * DY + S / 2 + 6}">${ROMAN[gen]}</text>`;
  // линии
  for (const p of P) {
    if (p.spouse == null || p.sex !== 'm') continue;
    const sp = P[p.spouse];
    const [l, r] = p.x < sp.x ? [p, sp] : [sp, p];
    const y = Y(p);
    s += `<line class="gen-ln" x1="${X(l) + S / 2}" y1="${y}" x2="${X(r) - S / 2}" y2="${y}"/>`;
    if (p.kids.length) {
      const mx = (X(l) + X(r)) / 2, sy = y + DY / 2;
      const kids = p.kids.map((k) => P[k]);
      const xs = kids.map(X);
      s += `<line class="gen-ln" x1="${mx}" y1="${y}" x2="${mx}" y2="${sy}"/>`;
      s += `<line class="gen-ln" x1="${Math.min(mx, ...xs)}" y1="${sy}" x2="${Math.max(mx, ...xs)}" y2="${sy}"/>`;
      for (const k of kids) s += `<line class="gen-ln" x1="${X(k)}" y1="${sy}" x2="${X(k)}" y2="${Y(k) - S / 2}"/>`;
    }
  }
  // символы
  for (const p of P) {
    const cx = X(p), cy = Y(p);
    const cls = `gen-ind ${p.aff ? 'aff' : ''}`;
    if (opts.mark === p.id) s += `<circle class="gen-mark" cx="${cx}" cy="${cy}" r="${S * 0.95}"/>`;
    if (p.sex === 'm') s += `<rect class="${cls}" x="${cx - S / 2}" y="${cy - S / 2}" width="${S}" height="${S}"/>`;
    else s += `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${S / 2}"/>`;
    if (carriers.has(p.id)) {
      if (ped.mode === 'XR') s += `<circle class="gen-dot" cx="${cx}" cy="${cy}" r="4.5"/>`;
      else if (p.sex === 'm') s += `<rect class="gen-half" x="${cx - S / 2}" y="${cy - S / 2}" width="${S / 2}" height="${S}"/>`;
      else s += `<path class="gen-half" d="M${cx} ${cy - S / 2} A${S / 2} ${S / 2} 0 0 0 ${cx} ${cy + S / 2} Z"/>`;
    }
    const num = p.label.split('-')[1];
    s += `<text class="gen-num" x="${cx}" y="${cy + S / 2 + 15}">${num}</text>`;
  }
  return `${s}</svg>`;
}

function pedLegendHtml() {
  const it = (svg, key) => `<span class="gen-lgi"><svg viewBox="0 0 30 22" width="30" height="22">${svg}</svg>${t(key)}</span>`;
  return `<div class="gen-pedlegend"><div class="h">${t('gen_pedLegend')}</div>
    ${it('<rect class="gen-ind" x="6" y="2" width="18" height="18"/>', 'gen_lg_male')}
    ${it('<circle class="gen-ind" cx="15" cy="11" r="9"/>', 'gen_lg_female')}
    ${it('<rect class="gen-ind aff" x="1" y="2" width="12" height="12"/><circle class="gen-ind aff" cx="22" cy="8" r="6"/>', 'gen_lg_aff')}
    ${it('<rect class="gen-ind" x="1" y="5" width="10" height="10"/><line class="gen-ln" x1="11" y1="10" x2="19" y2="10"/><circle class="gen-ind" cx="24" cy="10" r="5"/>', 'gen_lg_marriage')}
    ${it('<line class="gen-ln" x1="15" y1="0" x2="15" y2="7"/><line class="gen-ln" x1="5" y1="7" x2="25" y2="7"/><line class="gen-ln" x1="5" y1="7" x2="5" y2="13"/><line class="gen-ln" x1="25" y1="7" x2="25" y2="13"/><rect class="gen-ind" x="1" y="13" width="8" height="8"/><circle class="gen-ind" cx="25" cy="17" r="4"/>', 'gen_lg_sibs')}
    ${it('<circle class="gen-ind" cx="15" cy="11" r="9"/><circle class="gen-dot" cx="15" cy="11" r="3"/>', 'gen_lg_carrierX')}
    ${it('<rect class="gen-ind" x="6" y="2" width="18" height="18"/><rect class="gen-half" x="6" y="2" width="9" height="18"/>', 'gen_lg_carrierAR')}
    <span class="gen-lgi gen-lgtext">${t('gen_lg_gen')}</span></div>`;
}

function renderPedigree() {
  if (!pedRoot) return;
  const ped = PED.ped, ans = PED.answer;
  const stage = pedRoot.querySelector('.gen-pedstage');
  const panel = pedRoot.querySelector('.panel');
  const ex = PED.extra;
  stage.innerHTML = `<div class="card gen-pedcard"><div class="gen-pedscroll">${pedSvg(ped, { carriers: PED.carriers, mark: ans && ex ? ex.id : null })}</div>
    <p class="muted gen-schem">${t('schematic')}</p></div>${pedLegendHtml()}`;
  let html = `<div class="q-score">${scoreText(PED.score.ok, PED.score.n)}</div>
    <p class="task"><b>${t('gen_pedTask')}</b></p>
    <div class="opts gen-modeopts">${MODE_IDS.map((m) => {
      const cls = ans ? (m === ped.mode ? 'right' : m === ans ? 'wrong' : '') : '';
      return `<button class="${cls}" data-mode="${m}" ${ans ? 'disabled' : ''}>${tr(MODES[m].name)}</button>`;
    }).join('')}</div>`;
  if (ans) {
    const ok = ans === ped.mode; const M = MODES[ped.mode];
    const ev = pedEvidence(ped);
    const evIn = ev.filter((e) => EVIDENCE[e.key].excludes.some((m) => m !== ped.mode) || (EVIDENCE[e.key].typical === ped.mode));
    const evLine = (e) => `<li>${fill(tr(EVIDENCE[e.key]), { p: `<b>${e.p}</b>`, c: `<b>${e.c}</b>` })}</li>`;
    const lrN = (m) => { const r = ped.L[ped.mode] / ped.L[m]; return r > 1000 ? t('gen_lrBig') : String(Math.round(r)); };
    const whyNot = (m) => {
      const ex2 = ev.filter((e) => EVIDENCE[e.key].excludes.includes(m));
      if (ex2.length) return ex2.map(evLine).join('');
      return `<li>${t('gen_lrNote', { mode: `<b>${tr(MODES[m].name)}</b>`, n: lrN(m) })}</li>`;
    };
    html += `<div class="result ${ok ? 'ok' : 'bad'}"><h3>${ok ? t('right') : t('wrong')}</h3>
      <p>${t('gen_pedCorrect', { mode: `<b>${tr(M.name)}</b>` })}</p>
      ${ok ? '' : `<p class="gen-whynot"><b>${t('gen_whyNotChosen', { mode: tr(MODES[ans].name).toLowerCase() })}:</b></p><ul>${whyNot(ans)}</ul>`}
      <p class="gen-sub">${t('gen_features')}:</p><ul>${tr(M.features).map((x) => `<li>${x}</li>`).join('')}</ul>
      <p class="muted">${t('gen_examples', { x: tr(M.examples) })}</p>
      ${evIn.length ? `<p class="gen-sub">${t('gen_inThis')}:</p><ul>${evIn.map(evLine).join('')}</ul>` : ''}
      <details class="method"><summary>${t('gen_whyNotOthers')}</summary><ul>${MODE_IDS.filter((m) => m !== ped.mode).map((m) => `<li><b>${tr(MODES[m].name)}</b><ul>${whyNot(m)}</ul></li>`).join('')}</ul></details>
    </div>
    ${ped.mode === 'AR' || ped.mode === 'XR' ? `<label class="gen-check"><input type="checkbox" data-carriers ${PED.carriers ? 'checked' : ''}> ${t('gen_showCarriers')}</label>` : ''}`;
    if (ex) {
      const p = ped.persons[ex.id];
      html += `<div class="card gen-extra"><div class="h">${t('gen_extraHead')}</div>
        <p>${t(p.sex === 'f' ? 'gen_extraQ_f' : 'gen_extraQ_m', { id: `<b>${p.label}</b>` })}</p>
        <div class="opts gen-opts gen-opts5">${[0, 1, 2, 3, 4].map((v) => {
          const cls = PED.extraAns != null ? (v === ex.ans ? 'right' : v === PED.extraAns ? 'wrong' : '') : '';
          return `<button class="${cls}" data-extra="${v}" ${PED.extraAns != null ? 'disabled' : ''}>${pctStr(v / 4)}</button>`;
        }).join('')}</div>`;
      if (PED.extraAns != null) {
        const okx = PED.extraAns === ex.ans;
        const spSex = p.sex === 'm' ? 'f' : 'm';
        const gtl = t('gen_extraGt', { id: p.label, gt: `<b class="gen-gt">${pedGtHtml(ped.mode, p.sex, ex.g)}</b>`, why: extraWhy(ped, ex), sp: `<b class="gen-gt">${pedGtHtml(ped.mode, spSex, 0)}</b>` });
        const isX = ['XR', 'XD', 'Y'].includes(ped.mode);
        const rl = isX ? t('gen_extraX', { sons: pctStr(ex.risk.m), daus: pctStr(ex.risk.f), all: pctStr(ex.risk.all) }) : t('gen_extraA', { all: pctStr(ex.risk.all) });
        html += `<div class="result ${okx ? 'ok' : 'bad'}"><h3>${okx ? t('right') : t('wrong')}</h3><p>${gtl}</p><p>${rl}</p></div>`;
      }
      html += '</div>';
    }
  }
  html += `<div class="row gen-btns"><button class="${ans ? 'primary' : 'ghost-btn'}" data-act="newped">${t('gen_pedNew')}${ans ? ' →' : ''}</button></div>`;
  panel.innerHTML = html;
}

function pedigreeEvents(root) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.mode) { PED.answer = b.dataset.mode; PED.score.n++; if (PED.answer === PED.ped.mode) PED.score.ok++; renderPedigree(); }
    else if (b.dataset.extra != null) { PED.extraAns = +b.dataset.extra; PED.score.n++; if (PED.extraAns === PED.extra.ans) PED.score.ok++; renderPedigree(); }
    else if (b.dataset.act === 'newped') newPedigree();
  });
  root.addEventListener('change', (e) => { if ('carriers' in e.target.dataset) { PED.carriers = e.target.checked; renderPedigree(); } });
}

// =====================================================================================
//  3. Кариотип
// =====================================================================================
const CH = Object.fromEntries(CHROMS.map((c) => [c.id, c]));
const KROWS = [
  [['A', ['1', '2', '3']], ['B', ['4', '5']]],
  [['C', ['6', '7', '8', '9', '10', '11', '12']]],
  [['D', ['13', '14', '15']], ['E', ['16', '17', '18']]],
  [['F', ['19', '20']], ['G', ['21', '22']], ['XY', ['X', 'Y']]],
];
const SLOT_IDS = KROWS.flat().flatMap((g) => g[1]);

function seeded(str) { let h2 = 2166136261; for (const ch of str) h2 = Math.imul(h2 ^ ch.charCodeAt(0), 16777619); return () => { h2 = Math.imul(h2 ^ (h2 >>> 15), 2246822507); h2 = Math.imul(h2 ^ (h2 >>> 13), 3266489909); return ((h2 ^= h2 >>> 16) >>> 0) / 4294967296; }; }
const BANDS = {};
function bandsOf(c) {
  if (BANDS[c.id]) return BANDS[c.id];
  const r = seeded(`chr${c.id}`);
  const arm = (lenMb) => {
    const n = Math.max(2, Math.round(lenMb / 11));
    const res = []; let pos = 0.08;
    for (let i = 0; i < n && pos < 0.9; i++) {
      const w = (0.35 + r() * 0.8) / n;
      if (i % 2 === 0) res.push([pos, Math.min(pos + w, 0.92), 0.55 + r() * 0.45]);
      pos += w * (1.4 + r() * 0.6);
    }
    return res;
  };
  const acro = !!c.sat || c.id === 'Y';
  const p = acro ? [] : arm(c.len * c.ci);
  const q = arm(c.len * (1 - c.ci));
  // гетерохроматин у центромеры 1q, 16q, дистальная часть Yq — тёмные блоки (схематично)
  if (c.id === '1' || c.id === '16') q.unshift([0.02, 0.1, 0.95]);
  if (c.id === '9') q.splice(0, 1);
  if (c.id === 'Y') { q.length = 0; q.push([0.2, 0.3, 0.7], [0.55, 0.98, 0.95]); }
  return (BANDS[c.id] = { p, q });
}

// Хромосома, вертикально, p-плечо вверх. Возвращает { svg, w, h, cen }.
// Две сестринские хроматиды показаны одним телом с тонкой продольной линией; центромера — перетяжка.
function chromShape(id, k) {
  const c = CH[id];
  const L = c.len * k, W = Math.max(6, k * 28);
  let pLen = L * c.ci; const qLen = L - pLen;
  const neck = Math.max(1.2, L * 0.012);
  const b = bandsOf(c);
  let s = '';
  let satH = 0;
  if (c.sat) { satH = pLen * 0.55; pLen *= 0.45; }
  const H = satH + pLen + qLen;
  const cen = satH + pLen;
  const rx = W * 0.42;
  if (c.sat) {
    const sr = Math.min(W * 0.3, satH * 0.26);
    for (const x of [W * 0.3, W * 0.7]) {
      s += `<line x1="${x}" y1="${sr * 2}" x2="${x}" y2="${satH}" class="kstalk"/><circle cx="${x}" cy="${sr}" r="${sr}" class="ksat"/>`;
    }
  }
  const arm = (y0, len, bands) => {
    const r = Math.min(rx, len / 2);
    let a = `<rect x="0" y="${y0}" width="${W}" height="${len}" rx="${r}" class="karm"/>`;
    for (const [s0, s1, d] of bands) {
      const y1 = y0 + Math.max(r * 0.5, s0 * len), y2 = y0 + Math.min(len - r * 0.5, s1 * len);
      if (y2 - y1 > 0.4) a += `<rect x="0.6" y="${y1.toFixed(2)}" width="${W - 1.2}" height="${(y2 - y1).toFixed(2)}" class="kband" fill-opacity="${d.toFixed(2)}"/>`;
    }
    a += `<line x1="${W / 2}" y1="${y0 + r * 0.6}" x2="${W / 2}" y2="${y0 + len - r * 0.6}" class="ksis"/>`;
    return a;
  };
  // p-плечо: полосы считаются от центромеры к теломере — разворачиваем
  s += arm(satH, pLen - neck, b.p.map(([a0, a1, d]) => [1 - a1, 1 - a0, d]));
  s += arm(cen + neck, qLen - neck, b.q);
  s += `<rect x="${W * 0.22}" y="${cen - neck - 0.5}" width="${W * 0.56}" height="${neck * 2 + 1}" rx="${neck * 0.8}" class="kcen"/>`;
  return { svg: s, w: W, h: H, cen };
}

const KAR = { mode: 'arr', kt: null, inst: [], sel: null, checked: false, firstCheck: false, arranged: false, fAns: null, sAns: null, idChecked: false, score: { ok: 0, n: 0 } };
let karRoot = null;
const kSmall = () => window.innerWidth < 760;

function newKaryotype() {
  const kt = pick(KARYOTYPES);
  KAR.kt = kt;
  const ids = [];
  for (let i = 1; i <= 22; i++) { ids.push(String(i), String(i)); }
  if (kt.extra) ids.push(kt.extra);
  ids.push(...kt.sex);
  const cells = shuffle([...Array(49).keys()]);
  KAR.inst = ids.map((id, i) => {
    const cell = cells[i];
    const c = CH[id]; const L = c.len * 0.27;
    let a = rnd(180);
    if (L > 52) a = (Math.random() < 0.5 ? 45 : 135) + rnd(30) - 15;
    const j = Math.max(0, 66 - Math.max(L, 20) * 0.9) / 2;
    return { i, id, slot: null, cx: (cell % 7) * 68 + 37 + (Math.random() * 2 - 1) * j * 0.7, cy: Math.floor(cell / 7) * 68 + 37 + (Math.random() * 2 - 1) * j * 0.7, a, state: null };
  });
  KAR.sel = null; KAR.checked = false; KAR.firstCheck = false; KAR.arranged = false;
  KAR.fAns = null; KAR.sAns = null; KAR.idChecked = false;
  KAR.formulaOpts = buildFormulaOpts(kt);
  if (KAR.mode === 'id') autoArrange(false);
  renderKaryotype();
}
function buildFormulaOpts(kt) {
  const all = [...new Set(KARYOTYPES.map((k) => k.formula))];
  const opts = new Set([kt.formula]);
  for (const f of shuffle(all)) { if (opts.size >= 7) break; opts.add(f); }
  return [...opts].sort((a, b) => all.indexOf(a) - all.indexOf(b));
}
function autoArrange(score = true) {
  KAR.inst.forEach((x) => { x.slot = x.id; x.state = null; });
  KAR.arranged = true; KAR.sel = null; KAR.checked = false;
  void score;
}

function renderKaryotype() {
  if (!karRoot) return;
  renderKarTool(); renderSpread(); renderKaryogram(); renderKarPanel(); renderPicker();
}

function renderSpread() {
  const box = karRoot.querySelector('.gen-spread');
  const left = KAR.inst.filter((x) => !x.slot);
  karRoot.querySelector('.gen-karwork').classList.toggle('idmode', KAR.mode === 'id');
  if (KAR.mode === 'id') { box.hidden = true; return; }
  box.hidden = false;
  const k = 0.27;
  let s = `<svg viewBox="0 0 480 480" class="gen-spreadsvg" role="img" aria-label="${t('gen_spread')}"><circle cx="240" cy="240" r="236" class="gen-field"/>`;
  for (const x of left) {
    const sh = chromShape(x.id, k);
    const sel = KAR.sel === x.i;
    s += `<g class="kc ${sel ? 'sel' : ''}" data-k="${x.i}" transform="translate(${x.cx.toFixed(1)} ${x.cy.toFixed(1)}) rotate(${x.a})">
      <rect class="khit" x="${-sh.w / 2 - 9}" y="${-sh.h / 2 - 9}" width="${sh.w + 18}" height="${sh.h + 18}" rx="8"/>
      <g transform="translate(${-sh.w / 2} ${-sh.h / 2})">${sh.svg}</g></g>`;
  }
  s += '</svg>';
  box.innerHTML = `<div class="gen-kh"><span class="h">${t('gen_spread')}</span><span class="muted num">${t('gen_onSpread', { n: left.length })}</span></div>${s}`;
}

function chromMini(x, k, maxP) {
  const sh = chromShape(x.id, k);
  const cls = `kmini ${KAR.sel === x.i ? 'sel' : ''} ${x.state || ''}`;
  return `<button class="${cls}" data-k="${x.i}" style="margin-top:${(maxP - sh.cen).toFixed(1)}px" aria-label="${x.id}">
    <svg width="${(sh.w + 2).toFixed(1)}" height="${(sh.h + 2).toFixed(1)}" viewBox="-1 -1 ${sh.w + 2} ${sh.h + 2}">${sh.svg}</svg></button>`;
}

function renderKaryogram() {
  const box = karRoot.querySelector('.gen-kgram');
  const k = kSmall() ? 0.22 : 0.32;
  let html = `<div class="gen-kh"><span class="h">${t('gen_karyogram')}</span></div>`;
  for (const row of KROWS) {
    const ids = row.flatMap((g) => g[1]);
    let maxP = 0, maxQ = 0;
    for (const id of ids) { const sh = chromShape(id, k); maxP = Math.max(maxP, sh.cen); maxQ = Math.max(maxQ, sh.h - sh.cen); }
    html += `<div class="krow">${row.map(([g, sids]) => `<div class="kgrp"><div class="kgl">${g === 'XY' ? t('gen_sexChr') : g}</div><div class="kslots">${sids.map((sid) => {
      const here = KAR.inst.filter((x) => x.slot === sid);
      return `<div class="kslot ${KAR.sel != null ? 'armed' : ''}" data-slot="${sid}" role="button" tabindex="0" aria-label="${sid}">
        <div class="kslot-ch" style="min-height:${(maxP + maxQ + 4).toFixed(0)}px">${here.map((x) => chromMini(x, k, maxP)).join('')}</div>
        <div class="kslot-n num">${sid}</div></div>`;
    }).join('')}</div></div>`).join('')}</div>`;
  }
  html += `<p class="muted gen-schem">${t('schematic')} ${t('gen_karSchem')}</p>`;
  box.innerHTML = html;
}

function renderPicker() {
  const box = karRoot.querySelector('.gen-picker');
  if (KAR.sel == null) { box.hidden = true; box.innerHTML = ''; return; }
  const x = KAR.inst[KAR.sel];
  const sh = chromShape(x.id, 0.42);
  box.hidden = false;
  box.innerHTML = `<div class="kp-prev"><svg width="${sh.w + 4}" height="${sh.h + 4}" viewBox="-2 -2 ${sh.w + 4} ${sh.h + 4}">${sh.svg}</svg></div>
    <div class="kp-main"><div class="kp-t">${t('gen_pickWhere')}</div>
    <div class="kp-nums">${SLOT_IDS.map((sid) => `<button data-put="${sid}" class="num">${sid}</button>`).join('')}</div>
    <div class="row">${x.slot ? `<button class="ghost-btn" data-act="back">${t('gen_backToSpread')}</button>` : ''}<button class="ghost-btn" data-act="cancel">${t('gen_cancel')}</button></div></div>`;
}

function renderKarTool() {
  const box = karRoot.querySelector('.gen-kartool');
  const n = KAR.inst.length;
  let html = `<fieldset class="chips gen-kmode"><label><input type="radio" name="kmode" value="arr" ${KAR.mode === 'arr' ? 'checked' : ''}>${t('gen_karModeArr')}</label>
    <label><input type="radio" name="kmode" value="id" ${KAR.mode === 'id' ? 'checked' : ''}>${t('gen_karModeId')}</label></fieldset>`;
  if (KAR.mode === 'arr' && !KAR.arranged) {
    html += `<p class="task">${t('gen_karTask')}</p><div class="row"><button class="primary" data-act="checkArr">${t('gen_checkArr')}</button>
      ${KAR.firstCheck ? `<button class="ghost-btn" data-act="autoArr">${t('gen_autoArr')}</button>` : ''}`;
    if (KAR.checked) {
      const ok = KAR.inst.filter((x) => x.slot && x.slot === x.id).length;
      const bad = KAR.inst.filter((x) => x.slot && x.slot !== x.id).length;
      const leftN = KAR.inst.filter((x) => !x.slot).length;
      html += `<span class="gen-arrres ${bad || leftN ? 'bad' : 'ok'}">${t('gen_arrRes', { ok, n, bad, left: leftN })}</span>`;
    }
    html += '</div>';
  } else if (KAR.mode === 'arr') html += `<p class="task gen-done">${t('gen_arrDone')}</p>`;
  box.innerHTML = html;
}

function renderKarPanel() {
  const panel = karRoot.querySelector('.gen-karpanel');
  const kt = KAR.kt;
  let html = `<div class="q-score">${scoreText(KAR.score.ok, KAR.score.n)}</div>`;
  html += `<details class="method gen-groups"><summary>${t('gen_groupsHelp')}</summary><ul>${Object.values(GROUPS).map((g) => `<li>${tr(g)}</li>`).join('')}</ul></details>`;
  // определение кариотипа
  html += `<div class="card gen-ident ${KAR.arranged ? '' : 'locked'}"><div class="h">${t('gen_identify')}</div>`;
  if (!KAR.arranged) html += `<p class="muted">${t('gen_karIdLocked')}</p>`;
  else {
    const dis = KAR.idChecked ? 'disabled' : '';
    html += `<fieldset class="chips" ${dis}><legend>${t('gen_formula')}</legend>${KAR.formulaOpts.map((f2) => {
      const cls = KAR.idChecked ? (f2 === kt.formula ? 'right' : f2 === KAR.fAns ? 'wrong' : '') : '';
      return `<label class="${cls} num"><input type="radio" name="kform" value="${f2}" ${KAR.fAns === f2 ? 'checked' : ''}>${f2}</label>`;
    }).join('')}</fieldset>
    <fieldset class="chips" ${dis}><legend>${t('gen_syndrome')}</legend>${Object.keys(SYNDROMES).map((s) => {
      const cls = KAR.idChecked ? (s === kt.syn ? 'right' : s === KAR.sAns ? 'wrong' : '') : '';
      return `<label class="${cls}"><input type="radio" name="ksyn" value="${s}" ${KAR.sAns === s ? 'checked' : ''}>${tr(SYNDROMES[s])}</label>`;
    }).join('')}</fieldset>`;
    if (!KAR.idChecked) html += `<button class="primary" data-act="checkId" ${KAR.fAns && KAR.sAns ? '' : 'disabled'}>${t('check')}</button>`;
    else {
      const ok = KAR.fAns === kt.formula && KAR.sAns === kt.syn;
      const nX = kt.sex.filter((x) => x === 'X').length;
      const txt = kt.note ? tr(kt.note) : tr(SYNDROMES[kt.syn].text);
      html += `<div class="result ${ok ? 'ok' : 'bad'}"><h3>${ok ? t('right') : t('wrong')}</h3>
        <p><b class="num">${kt.formula}</b> — ${tr(SYNDROMES[kt.syn])}</p><p>${txt}</p><p class="muted">${t('gen_barr', { n: nX - 1 })}</p></div>`;
    }
  }
  html += '</div>';
  html += `<div class="row gen-btns"><button class="${KAR.idChecked ? 'primary' : 'ghost-btn'}" data-act="newKar">${t('gen_karNext')}${KAR.idChecked ? ' →' : ''}</button></div>`;
  panel.innerHTML = html;
}

function karPlace(i, slot) {
  const x = KAR.inst[i]; x.slot = slot; x.state = null;
  KAR.sel = null;
  renderKaryotype();
}

function karyotypeEvents(root) {
  root.addEventListener('change', (e) => {
    const el = e.target;
    if (el.name === 'kmode') { KAR.mode = el.value; newKaryotype(); }
    if (el.name === 'kform') { KAR.fAns = el.value; renderKarPanel(); }
    if (el.name === 'ksyn') { KAR.sAns = el.value; renderKarPanel(); }
  });
  root.addEventListener('click', (e) => {
    if (drag.moved) { drag.moved = false; return; }
    const b = e.target.closest('button,[data-slot],.kc');
    const act = b?.dataset?.act;
    if (act === 'checkArr') {
      KAR.checked = true; KAR.firstCheck = true;
      KAR.inst.forEach((x) => { x.state = x.slot ? (x.slot === x.id ? 'right' : 'wrong') : null; });
      if (KAR.inst.every((x) => x.slot === x.id)) { KAR.arranged = true; KAR.score.n++; KAR.score.ok++; }
      renderKaryotype(); return;
    }
    if (act === 'autoArr') { autoArrange(); renderKaryotype(); return; }
    if (act === 'newKar') { newKaryotype(); return; }
    if (act === 'checkId') {
      KAR.idChecked = true; KAR.score.n++;
      if (KAR.fAns === KAR.kt.formula && KAR.sAns === KAR.kt.syn) KAR.score.ok++;
      renderKarPanel(); return;
    }
    if (act === 'cancel') { KAR.sel = null; renderKaryotype(); return; }
    if (act === 'back') { karPlace(KAR.sel, null); return; }
    if (b?.dataset?.put) { if (KAR.sel != null) karPlace(KAR.sel, b.dataset.put); return; }
    if (b?.dataset?.k != null && !KAR.arranged) {
      const i = +b.dataset.k; KAR.sel = KAR.sel === i ? null : i; renderKaryotype(); return;
    }
    if (b?.dataset?.slot && KAR.sel != null && !KAR.arranged) { karPlace(KAR.sel, b.dataset.slot); }
  });
  root.addEventListener('keydown', (e) => {
    const s = e.target.closest?.('[data-slot]');
    if (s && (e.key === 'Enter' || e.key === ' ') && KAR.sel != null) { e.preventDefault(); karPlace(KAR.sel, s.dataset.slot); }
  });
  // перетаскивание
  root.addEventListener('pointerdown', (e) => {
    if (KAR.arranged) return;
    const g = e.target.closest('.kc, .kmini'); if (!g) return;
    drag.i = +g.dataset.k; drag.x0 = e.clientX; drag.y0 = e.clientY; drag.on = true; drag.moved = false; drag.ghost = null;
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag.on) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 7) return;
    if (!drag.moved) {
      drag.moved = true;
      const x = KAR.inst[drag.i]; const sh = chromShape(x.id, 0.3);
      drag.ghost = h(`<div class="kghost"><svg width="${sh.w + 2}" height="${sh.h + 2}" viewBox="-1 -1 ${sh.w + 2} ${sh.h + 2}">${sh.svg}</svg></div>`);
      document.body.append(drag.ghost);
    }
    drag.ghost.style.left = `${e.clientX}px`; drag.ghost.style.top = `${e.clientY}px`;
    document.querySelectorAll('.kslot.over').forEach((n) => n.classList.remove('over'));
    document.elementFromPoint(e.clientX, e.clientY)?.closest('.kslot')?.classList.add('over');
  });
  window.addEventListener('pointerup', (e) => {
    if (!drag.on) return;
    drag.on = false;
    if (!drag.moved) return;
    drag.ghost?.remove();
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const slot = el?.closest('.kslot');
    if (slot) karPlace(drag.i, slot.dataset.slot);
    else if (el?.closest('.gen-spread')) karPlace(drag.i, null);
    setTimeout(() => { drag.moved = false; }, 0);
  });
}
const drag = { on: false, moved: false, i: -1, x0: 0, y0: 0, ghost: null };

// =====================================================================================
//  Модуль раздела
// =====================================================================================
let tabs; const views = {};
function showSub(id) {
  for (const k in views) views[k].hidden = k !== id;
  if (views[id]) return;
  const root = tabs.root;
  if (id === 'punnett') {
    views[id] = h('<div class="layout-1 gen-pun"><div class="sheet"></div></div>');
    root.append(views[id]); punRoot = views[id]; punnettEvents(punRoot); newPunnett();
  } else if (id === 'pedigree') {
    views[id] = h('<div class="layout-2 gen-ped"><div class="bench light gen-pedstage"></div><aside class="panel"></aside></div>');
    root.append(views[id]); pedRoot = views[id]; pedigreeEvents(pedRoot); newPedigree();
  } else if (id === 'karyotype') {
    views[id] = h(`<div class="layout-2 gen-kar"><div class="bench light gen-karbench">
      <div class="gen-kartool"></div>
      <div class="gen-karwork"><div class="card gen-spread"></div><div class="card gen-kgram"></div></div>
      <div class="gen-picker" hidden></div></div><aside class="panel gen-karpanel"></aside></div>`);
    root.append(views[id]); karRoot = views[id]; karyotypeEvents(karRoot); newKaryotype();
  }
}

let lastW = 0;
export default {
  id: 'genetics',
  init(root) {
    tabs = subTabs(root, 'genetics', [{ id: 'punnett', key: 'gen_tabPun' }, { id: 'pedigree', key: 'gen_tabPed' }, { id: 'karyotype', key: 'gen_tabKar' }], showSub);
    tabs.root = root;
    onLang(() => { renderPunnett(); renderPedigree(); renderKaryotype(); });
    lastW = window.innerWidth;
    window.addEventListener('resize', () => {
      const small = window.innerWidth < 760;
      if (small !== (lastW < 760) && karRoot) renderKaryogram();
      lastW = window.innerWidth;
    });
  },
  show(sub) { tabs.select(sub); },
};

// для автотеста
window.__gen = { PUN, PED, KAR, genPedigree, pedLik, MODE_IDS, genProblem, probOf };
