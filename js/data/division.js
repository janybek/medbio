// Раздел «Деление»: тексты, формулы, признаки фаз, задачи.
// ПРОВЕРИТЬ ПРЕПОДАВАТЕЛЮ: всё содержание этого файла составлено Claude (ИИ) и требует проверки.
// Формулы: n — набор хромосом, c — количество ДНК (хроматид) в расчёте на гаплоидный набор.
// Поля: ru / en — название; la — латинское название; *En — английский вариант поля.

/* ---------- 1. Митоз в корешке лука (Allium cepa) ---------- */
// Признаки фаз, как они видны на препарате корешка лука (окраска ацетокармином / железным гематоксилином).
export const ONION_PHASES = [
  {
    id: 'interphase', ru: 'Интерфаза', en: 'Interphase', la: 'interphasis',
    short: 'Ядро с оболочкой, хроматин мелкозернистый, видны 1–3 ядрышка.',
    shortEn: 'Nucleus with an envelope, finely granular chromatin, 1–3 nucleoli visible.',
    feat: 'Ядро округлое, отграничено ядерной оболочкой; хроматин распределён равномерно в виде мелких зёрен; хорошо видны тёмные ядрышки. Отдельные хромосомы не различимы. Это самая многочисленная группа клеток — интерфаза самая длинная часть клеточного цикла.',
    featEn: 'The nucleus is round and bounded by a nuclear envelope; chromatin is evenly distributed as fine granules; dark nucleoli are clearly visible. Individual chromosomes cannot be seen. These are the most numerous cells, because interphase is the longest part of the cell cycle.',
  },
  {
    id: 'prophase', ru: 'Профаза', en: 'Prophase', la: 'prophasis',
    short: 'Ядро крупное, в нём тонкие нити — «клубок» хромосом; ядрышки исчезают.',
    shortEn: 'Large nucleus filled with thin threads (a “skein” of chromosomes); nucleoli disappear.',
    feat: 'Хроматин спирализуется: в ядре видны тонкие извитые нити (стадия «клубка»). Ядро обычно крупнее интерфазного, ядрышки уменьшаются и исчезают, к концу профазы распадается ядерная оболочка.',
    featEn: 'Chromatin condenses: thin coiled threads are seen in the nucleus (the “skein” stage). The nucleus is usually larger than in interphase, the nucleoli shrink and disappear, and at the end of prophase the nuclear envelope breaks down.',
  },
  {
    id: 'metaphase', ru: 'Метафаза', en: 'Metaphase', la: 'metaphasis',
    short: 'Ядра нет; хромосомы выстроены поперёк клетки — тёмная полоса посередине.',
    shortEn: 'No nucleus; chromosomes lined up across the cell as a dark band in the middle.',
    feat: 'Ядерной оболочки нет. Максимально спирализованные хромосомы лежат в экваториальной плоскости, образуя метафазную пластинку; сбоку она видна как тёмная полоса поперёк клетки. Нити веретена деления окрашиваются слабо. У растений нет центриолей — полюса веретена широкие.',
    featEn: 'There is no nuclear envelope. Maximally condensed chromosomes lie in the equatorial plane and form the metaphase plate, seen from the side as a dark band across the cell. Spindle fibres stain weakly. Plants have no centrioles, so the spindle poles are broad.',
  },
  {
    id: 'anaphase', ru: 'Анафаза', en: 'Anaphase', la: 'anaphasis',
    short: 'Две группы V-образных хромосом расходятся к противоположным полюсам.',
    shortEn: 'Two groups of V-shaped chromosomes move to opposite poles.',
    feat: 'Сестринские хроматиды разъединились и стали самостоятельными хромосомами; две равные группы расходятся к полюсам. Хромосомы V-образные: центромера впереди, плечи отстают и направлены к экватору.',
    featEn: 'Sister chromatids have separated and become independent chromosomes; two equal groups move to the poles. The chromosomes are V-shaped: the centromere leads and the arms trail towards the equator.',
  },
  {
    id: 'telophase', ru: 'Телофаза', en: 'Telophase', la: 'telophasis',
    short: 'Два плотных тёмных комка у полюсов, между ними — клеточная пластинка.',
    shortEn: 'Two dense dark masses at the poles with a cell plate forming between them.',
    feat: 'У полюсов — два плотных скопления хромосом, которые деспирализуются; вокруг них восстанавливаются ядерные оболочки и ядрышки. Между дочерними ядрами в плоскости экватора образуется клеточная пластинка (фрагмопласт) — так у растений делится цитоплазма (без перетяжки).',
    featEn: 'Two dense chromosome masses lie at the poles and begin to decondense; nuclear envelopes and nucleoli re-form around them. Between the daughter nuclei a cell plate (phragmoplast) forms in the equatorial plane — this is how plant cells divide the cytoplasm (no cleavage furrow).',
  },
];

// Параметры виртуального препарата (схема, не измерения).
export const ONION = {
  chromosomes2n: 16,                 // у лука репчатого 2n = 16
  // доля делящихся клеток в зоне деления (меристеме) и соотношение фаз среди делящихся (схематично)
  meristemDividing: 0.16,
  phaseShare: { prophase: 0.45, metaphase: 0.18, anaphase: 0.12, telophase: 0.25 },
  field: { 10: 600, 40: 150, 100: 60 },  // радиус поля зрения, мкм
  miTolerance: 2,                    // допустимое расхождение митотического индекса, процентных пунктов
};

/* ---------- 2. Митоз по шагам (животная клетка, 2n = 4) ---------- */
// formula — набор хромосом и ДНК в клетке; qf — правильный ответ в тесте («назови фазу»); quiz — участвует ли в тесте.
export const MITOSIS = [
  { id: 'g1', ru: 'Интерфаза: G1', en: 'Interphase: G1', la: 'interphasis', formula: '2n2c', qf: '2n2c', quiz: true, group: 'interphase',
    note: 'Пресинтетический период', noteEn: 'Pre-synthetic (gap 1) period',
    events: ['Клетка растёт, синтезирует белки и РНК.', 'Каждая хромосома состоит из одной хроматиды (одна молекула ДНК).', 'Хромосомы деспирализованы — в ядре видны тонкие нити хроматина, ядрышко.'],
    eventsEn: ['The cell grows and synthesises proteins and RNA.', 'Each chromosome consists of one chromatid (one DNA molecule).', 'Chromosomes are decondensed: thin chromatin threads and a nucleolus are seen in the nucleus.'] },
  { id: 's', ru: 'Интерфаза: S', en: 'Interphase: S', la: 'interphasis', formula: '2n2c → 2n4c', qf: null, quiz: false, group: 'interphase',
    note: 'Синтетический период', noteEn: 'Synthetic period',
    events: ['Репликация ДНК: каждая хромосома удваивается и теперь состоит из двух сестринских хроматид, соединённых центромерой.', 'Число хромосом не меняется (2n), количество ДНК удваивается (2c → 4c).', 'Удваиваются центриоли.'],
    eventsEn: ['DNA replication: each chromosome is duplicated and now consists of two sister chromatids joined at the centromere.', 'The number of chromosomes stays the same (2n), the amount of DNA doubles (2c → 4c).', 'The centrioles are duplicated.'] },
  { id: 'g2', ru: 'Интерфаза: G2', en: 'Interphase: G2', la: 'interphasis', formula: '2n4c', qf: '2n4c', quiz: true, group: 'interphase',
    note: 'Постсинтетический период', noteEn: 'Post-synthetic (gap 2) period',
    events: ['Подготовка к делению: синтез белков веретена (тубулина), запасание энергии (АТФ).', 'Хромосомы двухроматидные, но ещё деспирализованы.'],
    eventsEn: ['Preparation for division: synthesis of spindle proteins (tubulin), storage of energy (ATP).', 'Chromosomes have two chromatids but are still decondensed.'] },
  { id: 'pro', ru: 'Профаза', en: 'Prophase', la: 'prophasis', formula: '2n4c', qf: '2n4c', quiz: true, group: 'prophase',
    note: '', noteEn: '',
    events: ['Хромосомы спирализуются, становятся видны как двухроматидные нити.', 'Ядрышко исчезает.', 'Центросомы расходятся к полюсам, начинает формироваться веретено деления.'],
    eventsEn: ['Chromosomes condense and become visible as two-chromatid threads.', 'The nucleolus disappears.', 'The centrosomes move to the poles, and the mitotic spindle begins to form.'] },
  { id: 'prometa', ru: 'Прометафаза', en: 'Prometaphase', la: 'prometaphasis', formula: '2n4c', qf: '2n4c', quiz: true, group: 'prophase',
    note: '', noteEn: '',
    events: ['Ядерная оболочка распадается на фрагменты.', 'Микротрубочки веретена прикрепляются к кинетохорам хромосом.', 'Хромосомы движутся к экватору клетки.'],
    eventsEn: ['The nuclear envelope breaks into fragments.', 'Spindle microtubules attach to the kinetochores of the chromosomes.', 'Chromosomes move towards the cell equator.'] },
  { id: 'meta', ru: 'Метафаза', en: 'Metaphase', la: 'metaphasis', formula: '2n4c', qf: '2n4c', quiz: true, group: 'metaphase',
    note: '', noteEn: '',
    events: ['Хромосомы максимально спирализованы и выстроены в экваториальной плоскости — метафазная пластинка.', 'Сестринские хроматиды каждой хромосомы прикреплены к нитям от противоположных полюсов.', 'Лучшая стадия для подсчёта и изучения хромосом (кариотип).'],
    eventsEn: ['Chromosomes are maximally condensed and lined up in the equatorial plane — the metaphase plate.', 'The sister chromatids of each chromosome are attached to fibres from opposite poles.', 'The best stage for counting and studying chromosomes (karyotype).'] },
  { id: 'ana', ru: 'Анафаза', en: 'Anaphase', la: 'anaphasis', formula: '4n4c', qf: '4n4c', quiz: true, group: 'anaphase',
    note: 'у каждого полюса — 2n2c', noteEn: 'each pole receives 2n2c',
    events: ['Центромеры разделяются, сестринские хроматиды становятся самостоятельными однохроматидными хромосомами.', 'Нити веретена укорачиваются, хромосомы расходятся к полюсам (V-образные, центромерой вперёд).', 'В клетке временно 4n4c, к каждому полюсу отходит 2n2c.'],
    eventsEn: ['The centromeres split, and the sister chromatids become independent single-chromatid chromosomes.', 'Spindle fibres shorten and the chromosomes move to the poles (V-shaped, centromere first).', 'The cell temporarily holds 4n4c; each pole receives 2n2c.'] },
  { id: 'telo', ru: 'Телофаза', en: 'Telophase', la: 'telophasis', formula: '2n2c', qf: '2n2c', quiz: true, group: 'telophase',
    note: 'в каждом дочернем ядре', noteEn: 'in each daughter nucleus',
    events: ['Хромосомы у полюсов деспирализуются.', 'Вокруг них образуются ядерные оболочки, появляются ядрышки.', 'Веретено разрушается, начинается перетяжка клетки.'],
    eventsEn: ['The chromosomes at the poles decondense.', 'Nuclear envelopes form around them and nucleoli reappear.', 'The spindle disassembles and the cell begins to constrict.'] },
  { id: 'cyto', ru: 'Цитокинез', en: 'Cytokinesis', la: 'cytokinesis', formula: '2n2c', qf: '2n2c', quiz: true, group: 'telophase',
    note: 'каждая дочерняя клетка', noteEn: 'each daughter cell',
    events: ['Сократимое кольцо (актин и миозин) перешнуровывает клетку — у животных цитоплазма делится перетяжкой.', 'Образуются две дочерние клетки с одинаковым набором хромосом, как у материнской (2n2c).'],
    eventsEn: ['A contractile ring (actin and myosin) pinches the cell in two — in animal cells the cytoplasm divides by a cleavage furrow.', 'Two daughter cells form, each with the same chromosome set as the mother cell (2n2c).'] },
];
// Карточки для задачи «расставь по порядку»
export const MITOSIS_ORDER = ['g2', 'pro', 'meta', 'ana', 'telo', 'cyto'];

/* ---------- 3. Мейоз по шагам (2n = 4) ---------- */
export const MEIOSIS = [
  { id: 'g1', ru: 'Интерфаза: G1', en: 'Interphase: G1', la: 'interphasis', formula: '2n2c', qf: '2n2c', quiz: true,
    note: 'перед мейозом', noteEn: 'before meiosis',
    events: ['Клетка с диплоидным набором однохроматидных хромосом.', 'Красная и синяя — гомологи длинной пары, оранжевая и зелёная — гомологи короткой пары (одна от матери, другая от отца).'],
    eventsEn: ['A cell with a diploid set of single-chromatid chromosomes.', 'Red and blue are the homologues of the long pair, orange and green are the homologues of the short pair (one from the mother, one from the father).'] },
  { id: 'sg2', ru: 'Интерфаза: S и G2', en: 'Interphase: S and G2', la: 'interphasis', formula: '2n4c', qf: '2n4c', quiz: true,
    note: 'ДНК удвоена', noteEn: 'DNA replicated',
    events: ['Репликация ДНК — единственная перед двумя делениями мейоза.', 'Каждая хромосома состоит из двух сестринских хроматид.'],
    eventsEn: ['DNA replication — the only one before the two meiotic divisions.', 'Each chromosome consists of two sister chromatids.'] },
  { id: 'lepto', ru: 'Профаза I: лептотена', en: 'Prophase I: leptotene', la: 'leptotena', formula: '2n4c', qf: '2n4c', quiz: true,
    note: 'стадия тонких нитей', noteEn: 'thin-thread stage',
    events: ['Хромосомы начинают спирализоваться и видны как тонкие длинные нити.'],
    eventsEn: ['Chromosomes start to condense and are seen as long thin threads.'] },
  { id: 'zygo', ru: 'Профаза I: зиготена', en: 'Prophase I: zygotene', la: 'zygotena', formula: '2n4c', qf: '2n4c', quiz: true,
    note: 'конъюгация', noteEn: 'synapsis',
    events: ['Конъюгация: гомологичные хромосомы сближаются и попарно соединяются по всей длине (синаптонемный комплекс).', 'Образуются биваленты (тетрады): 2 хромосомы, 4 хроматиды. Число бивалентов = n = 2.'],
    eventsEn: ['Synapsis (conjugation): homologous chromosomes come together and pair along their whole length (synaptonemal complex).', 'Bivalents (tetrads) form: 2 chromosomes, 4 chromatids. The number of bivalents equals n = 2.'] },
  { id: 'pachy', ru: 'Профаза I: пахитена', en: 'Prophase I: pachytene', la: 'pachytena', formula: '2n4c', qf: '2n4c', quiz: true,
    note: 'кроссинговер', noteEn: 'crossing over',
    events: ['Хромосомы утолщаются.', 'Кроссинговер: обмен участками между несестринскими хроматидами гомологичных хромосом (на рисунке — смена цвета концов внутренних хроматид).'],
    eventsEn: ['The chromosomes thicken.', 'Crossing over: exchange of segments between non-sister chromatids of homologous chromosomes (shown as the colour swap at the ends of the inner chromatids).'] },
  { id: 'diplo', ru: 'Профаза I: диплотена и диакинез', en: 'Prophase I: diplotene and diakinesis', la: 'diplotena, diakinesis', formula: '2n4c', qf: '2n4c', quiz: true,
    note: 'хиазмы', noteEn: 'chiasmata',
    events: ['Гомологи начинают отталкиваться, но остаются связаны в местах перекреста — хиазмах (на рисунке — крестики).', 'Диакинез: максимальная спирализация, ядерная оболочка распадается, формируется веретено.'],
    eventsEn: ['The homologues begin to repel each other but stay joined where they crossed over — at chiasmata (shown as small crosses).', 'Diakinesis: maximal condensation, the nuclear envelope breaks down, the spindle forms.'] },
  { id: 'meta1', ru: 'Метафаза I', en: 'Metaphase I', la: 'metaphasis I', formula: '2n4c', qf: '2n4c', quiz: true,
    note: '', noteEn: '',
    events: ['Биваленты выстраиваются в экваториальной плоскости.', 'Гомологи одного бивалента обращены к разным полюсам; обе хроматиды хромосомы прикреплены к одному полюсу.', 'Ориентация каждого бивалента случайна — основа независимого расхождения хромосом.'],
    eventsEn: ['Bivalents line up in the equatorial plane.', 'The homologues of each bivalent face opposite poles; both chromatids of a chromosome attach to the same pole.', 'Each bivalent is oriented at random — the basis of independent assortment.'] },
  { id: 'ana1', ru: 'Анафаза I', en: 'Anaphase I', la: 'anaphasis I', formula: '2n4c', qf: '2n4c', quiz: true,
    note: 'у каждого полюса — n2c', noteEn: 'each pole receives n2c',
    events: ['К полюсам расходятся целые гомологичные хромосомы (двухроматидные), а не хроматиды.', 'К каждому полюсу — по одной хромосоме из каждой пары (n2c). Это редукция числа хромосом.'],
    eventsEn: ['Whole homologous chromosomes (each with two chromatids) move to the poles, not chromatids.', 'Each pole receives one chromosome of each pair (n2c). This is the reduction of chromosome number.'] },
  { id: 'telo1', ru: 'Телофаза I', en: 'Telophase I', la: 'telophasis I', formula: 'n2c', qf: 'n2c', quiz: true,
    note: 'в каждой клетке', noteEn: 'in each cell',
    events: ['Образуются две клетки с гаплоидным набором двухроматидных хромосом (n2c).', 'Затем короткий интеркинез — без репликации ДНК.'],
    eventsEn: ['Two cells form, each with a haploid set of two-chromatid chromosomes (n2c).', 'Then a short interkinesis follows — without DNA replication.'] },
  { id: 'pro2', ru: 'Профаза II', en: 'Prophase II', la: 'prophasis II', formula: 'n2c', qf: 'n2c', quiz: true,
    note: 'в каждой клетке', noteEn: 'in each cell',
    events: ['Хромосомы снова спирализуются, ядерная оболочка распадается, в каждой клетке формируется веретено.', 'Из-за кроссинговера сестринские хроматиды теперь не одинаковы.'],
    eventsEn: ['The chromosomes condense again, the nuclear envelope breaks down, and a spindle forms in each cell.', 'Because of crossing over, the sister chromatids are no longer identical.'] },
  { id: 'meta2', ru: 'Метафаза II', en: 'Metaphase II', la: 'metaphasis II', formula: 'n2c', qf: 'n2c', quiz: true,
    note: 'в каждой клетке', noteEn: 'in each cell',
    events: ['Хромосомы выстраиваются на экваторе каждой клетки.', 'Сестринские хроматиды прикреплены к нитям от противоположных полюсов — как в митозе.'],
    eventsEn: ['Chromosomes line up at the equator of each cell.', 'Sister chromatids are attached to fibres from opposite poles — as in mitosis.'] },
  { id: 'ana2', ru: 'Анафаза II', en: 'Anaphase II', la: 'anaphasis II', formula: '2n2c', qf: '2n2c', quiz: true,
    note: 'в каждой клетке; у полюса — n1c', noteEn: 'in each cell; each pole receives n1c',
    events: ['Центромеры разделяются, сестринские хроматиды расходятся к полюсам.', 'В каждой клетке временно 2n2c, к каждому полюсу — n1c.'],
    eventsEn: ['The centromeres split and the sister chromatids move to the poles.', 'Each cell temporarily holds 2n2c; each pole receives n1c.'] },
  { id: 'telo2', ru: 'Телофаза II', en: 'Telophase II', la: 'telophasis II', formula: 'n1c', qf: 'n1c', quiz: true,
    note: 'в каждой из 4 клеток', noteEn: 'in each of 4 cells',
    events: ['Образуются четыре гаплоидные клетки с однохроматидными хромосомами (n1c).', 'Все четыре генетически различны: кроссинговер и независимое расхождение хромосом.', 'В сперматогенезе получаются 4 сперматиды; в оогенезе — 1 яйцеклетка и полярные (направительные) тельца.'],
    eventsEn: ['Four haploid cells with single-chromatid chromosomes (n1c) are formed.', 'All four are genetically different: crossing over and independent assortment.', 'In spermatogenesis this gives 4 spermatids; in oogenesis, 1 egg and polar bodies.'] },
];

// Варианты формул в тестах
export const FORMULAS = ['2n2c', '2n4c', '4n4c', 'n2c', 'n1c'];

// «Чем мейоз отличается от митоза»: верно / неверно
export const TF = [
  { ok: true, ru: 'Перед мейозом ДНК удваивается один раз, а деления происходят два раза подряд.', en: 'Before meiosis DNA is replicated once, and two divisions follow in succession.',
    why: 'Да: S-период один, затем мейоз I и мейоз II; между ними интеркинез без синтеза ДНК.', whyEn: 'Yes: there is one S period, then meiosis I and meiosis II; interkinesis between them has no DNA synthesis.' },
  { ok: false, ru: 'Конъюгация гомологичных хромосом происходит в профазе митоза.', en: 'Synapsis of homologous chromosomes takes place in mitotic prophase.',
    why: 'Нет: конъюгация (образование бивалентов) — особенность профазы I мейоза. В митозе гомологи не спариваются.', whyEn: 'No: synapsis (formation of bivalents) is a feature of prophase I of meiosis. Homologues do not pair in mitosis.' },
  { ok: true, ru: 'Кроссинговер — обмен участками между несестринскими хроматидами гомологичных хромосом.', en: 'Crossing over is an exchange of segments between non-sister chromatids of homologous chromosomes.',
    why: 'Да, он происходит в пахитене профазы I.', whyEn: 'Yes, it takes place in the pachytene of prophase I.' },
  { ok: false, ru: 'В анафазе I мейоза к полюсам расходятся сестринские хроматиды.', en: 'In anaphase I of meiosis the sister chromatids move to the poles.',
    why: 'Нет: в анафазе I расходятся целые гомологичные хромосомы (двухроматидные). Сестринские хроматиды расходятся в анафазе II — и в анафазе митоза.', whyEn: 'No: in anaphase I whole homologous chromosomes (with two chromatids) separate. Sister chromatids separate in anaphase II — and in mitotic anaphase.' },
  { ok: true, ru: 'После митоза дочерние клетки в норме генетически идентичны материнской.', en: 'After mitosis the daughter cells are normally genetically identical to the mother cell.',
    why: 'Да: каждая получает по одной копии каждой хромосомы (2n2c).', whyEn: 'Yes: each receives one copy of every chromosome (2n2c).' },
  { ok: true, ru: 'В результате мейоза из одной диплоидной клетки образуются четыре клетки (ядра) с гаплоидным набором.', en: 'Meiosis produces four cells (nuclei) with a haploid set from one diploid cell.',
    why: 'Да (n1c). В оогенезе из них одна яйцеклетка, остальные — полярные тельца.', whyEn: 'Yes (n1c). In oogenesis only one of them is the egg; the others are polar bodies.' },
  { ok: false, ru: 'Перед вторым делением мейоза происходит репликация ДНК.', en: 'DNA replication takes place before the second meiotic division.',
    why: 'Нет: в интеркинезе ДНК не синтезируется, поэтому после мейоза II клетки имеют n1c.', whyEn: 'No: there is no DNA synthesis in interkinesis, which is why cells are n1c after meiosis II.' },
  { ok: true, ru: 'Мейоз — источник комбинативной изменчивости: кроссинговер и независимое расхождение хромосом.', en: 'Meiosis is a source of combinative variation: crossing over and independent assortment of chromosomes.',
    why: 'Да; к ним добавляется случайная встреча гамет при оплодотворении.', whyEn: 'Yes; random fusion of gametes at fertilisation adds to it.' },
  { ok: false, ru: 'В метафазе I, как и в метафазе митоза, на экваторе стоят одиночные хромосомы.', en: 'In metaphase I, as in mitotic metaphase, single chromosomes stand at the equator.',
    why: 'Нет: в метафазе I на экваторе стоят биваленты (пары гомологов), в метафазе митоза — отдельные двухроматидные хромосомы.', whyEn: 'No: in metaphase I bivalents (pairs of homologues) stand at the equator; in mitotic metaphase, single two-chromatid chromosomes.' },
];
