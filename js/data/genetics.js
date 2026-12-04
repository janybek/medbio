// ============================================================================
//  ПРОВЕРИТЬ ПРЕПОДАВАТЕЛЮ.
//  Данные раздела «Генетика»: признаки для задач с решёткой Пеннета, шаблоны условий,
//  типы наследования для родословных, хромосомы и кариотипы.
//  Все тексты составлены Claude (ИИ) и требуют проверки. Поправить можно прямо здесь.
// ============================================================================

// Обозначение аллеля I(0): I<sup>0</sup>, как в отечественных задачниках;
// международная запись — 'i'.
export const AB0_O_HTML = 'I<sup>0</sup>';

// ---------------------------------------------------------------------------
// 1. Признаки для задач с решёткой Пеннета.
//    kind: AR — аутосомно-рецессивный, AD — аутосомно-доминантный,
//          RH — резус-фактор (Rh доминирует над rh), ID — неполное доминирование (HbA/HbS),
//          AB0 — группы крови (множественные аллели, I^A и I^B кодоминантны), XR — сцепленный с X рецессивный.
//    ins  — творительный падеж для «страдает …»; gen — родительный для «без …», «гена …».
//    dom/rec — что означают аллели (для строки «Обозначения»).
//    levels — в каких уровнях сложности используется признак.
// ---------------------------------------------------------------------------
export const TRAITS = {
  pku: {
    kind: 'AR', levels: ['mono', 'di'],
    name: { ru: 'Фенилкетонурия', en: 'Phenylketonuria' },
    short: { ru: 'ФКУ', en: 'PKU' },
    ins: { ru: 'фенилкетонурией', en: 'phenylketonuria' },
    gen: { ru: 'фенилкетонурии', en: 'phenylketonuria' },
    intro: { ru: 'Фенилкетонурия (нарушение обмена фенилаланина) наследуется по аутосомно-рецессивному типу.',
      en: 'Phenylketonuria (a disorder of phenylalanine metabolism) is inherited as an autosomal recessive trait.' },
    dom: { ru: 'нормальный обмен фенилаланина', en: 'normal phenylalanine metabolism' },
    rec: { ru: 'фенилкетонурия', en: 'phenylketonuria' },
  },
  albinism: {
    kind: 'AR', levels: ['mono', 'di'],
    name: { ru: 'Альбинизм', en: 'Albinism' },
    short: { ru: 'альбинизм', en: 'albinism' },
    ins: { ru: 'альбинизмом', en: 'albinism' },
    gen: { ru: 'альбинизма', en: 'albinism' },
    intro: { ru: 'Альбинизм (отсутствие пигмента меланина) наследуется по аутосомно-рецессивному типу.',
      en: 'Albinism (absence of melanin pigment) is inherited as an autosomal recessive trait.' },
    dom: { ru: 'нормальная пигментация', en: 'normal pigmentation' },
    rec: { ru: 'альбинизм', en: 'albinism' },
  },
  cf: {
    kind: 'AR', levels: ['mono'],
    name: { ru: 'Муковисцидоз', en: 'Cystic fibrosis' },
    short: { ru: 'муковисцидоз', en: 'CF' },
    ins: { ru: 'муковисцидозом', en: 'cystic fibrosis' },
    gen: { ru: 'муковисцидоза', en: 'cystic fibrosis' },
    intro: { ru: 'Муковисцидоз (кистозный фиброз) наследуется по аутосомно-рецессивному типу.',
      en: 'Cystic fibrosis is inherited as an autosomal recessive trait.' },
    dom: { ru: 'норма', en: 'normal' },
    rec: { ru: 'муковисцидоз', en: 'cystic fibrosis' },
  },
  polydactyly: {
    kind: 'AD', levels: ['mono', 'di'],
    name: { ru: 'Полидактилия', en: 'Polydactyly' },
    short: { ru: 'полидактилия', en: 'polydactyly' },
    ins: { ru: 'полидактилией', en: 'polydactyly' },
    gen: { ru: 'полидактилии', en: 'polydactyly' },
    intro: { ru: 'Полидактилия (шестипалость) наследуется как аутосомно-доминантный признак.',
      en: 'Polydactyly (six fingers) is inherited as an autosomal dominant trait.' },
    dom: { ru: 'полидактилия', en: 'polydactyly' },
    rec: { ru: 'нормальное число пальцев', en: 'normal number of fingers' },
  },
  brachydactyly: {
    kind: 'AD', levels: ['mono', 'di'],
    name: { ru: 'Брахидактилия', en: 'Brachydactyly' },
    short: { ru: 'брахидактилия', en: 'brachydactyly' },
    ins: { ru: 'брахидактилией', en: 'brachydactyly' },
    gen: { ru: 'брахидактилии', en: 'brachydactyly' },
    intro: { ru: 'Брахидактилия (короткопалость) наследуется как аутосомно-доминантный признак.',
      en: 'Brachydactyly (short fingers) is inherited as an autosomal dominant trait.' },
    dom: { ru: 'брахидактилия', en: 'brachydactyly' },
    rec: { ru: 'нормальная длина пальцев', en: 'normal finger length' },
  },
  rh: {
    kind: 'RH', levels: ['mono', 'di'],
    name: { ru: 'Резус-фактор', en: 'Rh factor' },
    intro: { ru: 'Резус-положительность (Rh+) доминирует над резус-отрицательностью (Rh−).',
      en: 'Rh-positive (Rh+) is dominant over Rh-negative (Rh−).' },
    dom: { ru: 'резус-положительность (Rh+)', en: 'Rh-positive (Rh+)' },
    rec: { ru: 'резус-отрицательность (Rh−)', en: 'Rh-negative (Rh−)' },
  },
  sickle: {
    kind: 'ID', levels: ['mono'],
    name: { ru: 'Серповидноклеточная анемия', en: 'Sickle cell anemia' },
    intro: { ru: 'Серповидноклеточная анемия наследуется по типу неполного доминирования: у гомозигот Hb<sup>S</sup>Hb<sup>S</sup> — тяжёлая анемия, у гетерозигот Hb<sup>A</sup>Hb<sup>S</sup> — серповидноклеточный признак (лёгкая форма, в крови оба гемоглобина).',
      en: 'Sickle cell anemia shows incomplete dominance: Hb<sup>S</sup>Hb<sup>S</sup> homozygotes have severe anemia, Hb<sup>A</sup>Hb<sup>S</sup> heterozygotes have sickle cell trait (mild form, both hemoglobins in the blood).' },
    dom: { ru: 'нормальный гемоглобин A', en: 'normal hemoglobin A' },
    rec: { ru: 'гемоглобин S', en: 'hemoglobin S' },
  },
  ab0: {
    kind: 'AB0', levels: ['blood'],
    name: { ru: 'Группы крови системы AB0', en: 'AB0 blood groups' },
    intro: { ru: 'Группы крови AB0 определяются серией множественных аллелей: I<sup>A</sup> и I<sup>B</sup> кодоминантны и доминируют над i.',
      en: 'AB0 blood groups are determined by multiple alleles: I<sup>A</sup> and I<sup>B</sup> are codominant and both dominant over i.' },
  },
  hemophilia: {
    kind: 'XR', levels: ['sex'], letter: 'H',
    name: { ru: 'Гемофилия', en: 'Hemophilia' },
    short: { ru: 'гемофилия', en: 'hemophilia' },
    ins: { ru: 'гемофилией', en: 'hemophilia' },
    gen: { ru: 'гемофилии', en: 'hemophilia' },
    intro: { ru: 'Гемофилия наследуется как рецессивный признак, сцепленный с X-хромосомой.',
      en: 'Hemophilia is inherited as an X-linked recessive trait.' },
    dom: { ru: 'нормальная свёртываемость крови', en: 'normal blood clotting' },
    rec: { ru: 'гемофилия', en: 'hemophilia' },
  },
  daltonism: {
    kind: 'XR', levels: ['sex'], letter: 'D',
    name: { ru: 'Дальтонизм', en: 'Color blindness' },
    short: { ru: 'дальтонизм', en: 'color blindness' },
    ins: { ru: 'дальтонизмом', en: 'color blindness' },
    gen: { ru: 'дальтонизма', en: 'color blindness' },
    intro: { ru: 'Дальтонизм (красно-зелёная цветовая слепота) наследуется как рецессивный признак, сцепленный с X-хромосомой.',
      en: 'Red–green color blindness is inherited as an X-linked recessive trait.' },
    dom: { ru: 'нормальное цветовое зрение', en: 'normal color vision' },
    rec: { ru: 'дальтонизм', en: 'color blindness' },
  },
};

// Фенотипы (подписи в решётке и обороты для вопросов).
// Для AR/AD/XR: norm/aff; RH: pos/neg; ID: norm/trait/anemia; AB0: I/II/III/IV.
export const PHEN = {
  RH: {
    pos: { label: { ru: 'Rh+', en: 'Rh+' }, child: { ru: 'с резус-положительной кровью', en: 'with Rh-positive blood' } },
    neg: { label: { ru: 'Rh−', en: 'Rh−' }, child: { ru: 'с резус-отрицательной кровью', en: 'with Rh-negative blood' } },
  },
  ID: {
    norm: { label: { ru: 'норма', en: 'normal' }, child: { ru: 'только с нормальным гемоглобином (Hb<sup>A</sup>Hb<sup>A</sup>)', en: 'with normal hemoglobin only (Hb<sup>A</sup>Hb<sup>A</sup>)' } },
    trait: { label: { ru: 'признак HbS', en: 'HbS trait' }, child: { ru: 'с серповидноклеточным признаком (Hb<sup>A</sup>Hb<sup>S</sup>)', en: 'with sickle cell trait (Hb<sup>A</sup>Hb<sup>S</sup>)' } },
    anemia: { label: { ru: 'анемия', en: 'anemia' }, child: { ru: 'с серповидноклеточной анемией', en: 'with sickle cell anemia' } },
  },
  AB0: {
    I: { label: { ru: 'I (0)', en: 'O (I)' }, child: { ru: 'с I (0) группой крови', en: 'with blood group O (I)' } },
    II: { label: { ru: 'II (A)', en: 'A (II)' }, child: { ru: 'со II (A) группой крови', en: 'with blood group A (II)' } },
    III: { label: { ru: 'III (B)', en: 'B (III)' }, child: { ru: 'с III (B) группой крови', en: 'with blood group B (III)' } },
    IV: { label: { ru: 'IV (AB)', en: 'AB (IV)' }, child: { ru: 'с IV (AB) группой крови', en: 'with blood group AB (IV)' } },
  },
};

// Шаблоны описания родителя по генотипу. Ключ генотипа — внутренние аллели:
//   D — доминантный (норма для AR/XR, болезнь для AD, Rh для RH), r — рецессивный; Y — Y-хромосома;
//   ID: A — HbA, S — HbS; AB0: A, B, O.
// f — о женщине, m — о мужчине. {ins}, {gen} — из признака; {D}, {r}, {DD}, {Dr}, {rr} — запись аллелей/генотипов.
// why — почему генотип именно такой (показывается после проверки шага 1).
const f = (ru, en, why, whyEn) => ({ ru, en, why, whyEn });
export const CLUES = {
  AR: {
    DD: { f: [f('здорова, гомозиготна по нормальному аллелю', 'healthy, homozygous for the normal allele', 'Сказано прямо: гомозигота по норме → {DD}.', 'Stated directly: homozygous normal → {DD}.')],
      m: [f('здоров, гомозиготен по нормальному аллелю', 'healthy, homozygous for the normal allele', 'Сказано прямо: гомозигота по норме → {DD}.', 'Stated directly: homozygous normal → {DD}.')] },
    Dr: { f: [f('здорова, но её отец страдал {ins}', 'healthy, but her father had {ins}', 'Здорова → есть аллель {D}; больной отец ({rr}) мог передать ей только {r} → {Dr}.', 'Healthy → carries {D}; her affected father ({rr}) could only pass on {r} → {Dr}.'),
      f('здорова, но её мать страдала {ins}', 'healthy, but her mother had {ins}', 'Здорова → есть аллель {D}; больная мать ({rr}) могла передать только {r} → {Dr}.', 'Healthy → carries {D}; her affected mother ({rr}) could only pass on {r} → {Dr}.'),
      f('здорова, гетерозиготна (носительница)', 'healthy, heterozygous (a carrier)', 'Сказано прямо: гетерозигота → {Dr}.', 'Stated directly: heterozygous → {Dr}.')],
      m: [f('здоров, но его мать страдала {ins}', 'healthy, but his mother had {ins}', 'Здоров → есть аллель {D}; больная мать ({rr}) могла передать только {r} → {Dr}.', 'Healthy → carries {D}; his affected mother ({rr}) could only pass on {r} → {Dr}.'),
        f('здоров, но его отец страдал {ins}', 'healthy, but his father had {ins}', 'Здоров → есть аллель {D}; больной отец ({rr}) мог передать только {r} → {Dr}.', 'Healthy → carries {D}; his affected father ({rr}) could only pass on {r} → {Dr}.'),
        f('здоров, гетерозиготен (носитель)', 'healthy, heterozygous (a carrier)', 'Сказано прямо: гетерозигота → {Dr}.', 'Stated directly: heterozygous → {Dr}.')] },
    rr: { f: [f('страдает {ins}', 'has {ins}', 'Рецессивный признак проявляется только у гомозиготы → {rr}.', 'A recessive trait shows only in a homozygote → {rr}.')],
      m: [f('страдает {ins}', 'has {ins}', 'Рецессивный признак проявляется только у гомозиготы → {rr}.', 'A recessive trait shows only in a homozygote → {rr}.')] },
  },
  AD: {
    DD: { f: [f('страдает {ins}, гомозиготна', 'has {ins}, homozygous', 'Сказано: больна и гомозиготна → {DD}.', 'Affected and homozygous → {DD}.')],
      m: [f('страдает {ins}, гомозиготен', 'has {ins}, homozygous', 'Сказано: болен и гомозиготен → {DD}.', 'Affected and homozygous → {DD}.')] },
    Dr: { f: [f('страдает {ins}, а её мать была здорова', 'has {ins}, but her mother was unaffected', 'Больна → есть {D}; здоровая мать ({rr}) передала ей {r} → {Dr}.', 'Affected → carries {D}; her unaffected mother ({rr}) passed on {r} → {Dr}.'),
      f('страдает {ins}, а её отец был здоров', 'has {ins}, but her father was unaffected', 'Больна → есть {D}; здоровый отец ({rr}) передал ей {r} → {Dr}.', 'Affected → carries {D}; her unaffected father ({rr}) passed on {r} → {Dr}.'),
      f('страдает {ins}, гетерозиготна', 'has {ins}, heterozygous', 'Сказано прямо: гетерозигота → {Dr}.', 'Stated directly: heterozygous → {Dr}.')],
      m: [f('страдает {ins}, а его мать была здорова', 'has {ins}, but his mother was unaffected', 'Болен → есть {D}; здоровая мать ({rr}) передала ему {r} → {Dr}.', 'Affected → carries {D}; his unaffected mother ({rr}) passed on {r} → {Dr}.'),
        f('страдает {ins}, а его отец был здоров', 'has {ins}, but his father was unaffected', 'Болен → есть {D}; здоровый отец ({rr}) передал ему {r} → {Dr}.', 'Affected → carries {D}; his unaffected father ({rr}) passed on {r} → {Dr}.'),
        f('страдает {ins}, гетерозиготен', 'has {ins}, heterozygous', 'Сказано прямо: гетерозигота → {Dr}.', 'Stated directly: heterozygous → {Dr}.')] },
    rr: { f: [f('здорова', 'unaffected', 'Доминантный признак не проявился → гомозигота по рецессивному аллелю {rr}.', 'The dominant trait is absent → homozygous recessive {rr}.')],
      m: [f('здоров', 'unaffected', 'Доминантный признак не проявился → гомозигота по рецессивному аллелю {rr}.', 'The dominant trait is absent → homozygous recessive {rr}.')] },
  },
  RH: {
    DD: { f: [f('резус-положительна, гомозиготна', 'Rh-positive, homozygous', 'Сказано: Rh+ и гомозигота → {DD}.', 'Rh+ and homozygous → {DD}.')],
      m: [f('резус-положителен, гомозиготен', 'Rh-positive, homozygous', 'Сказано: Rh+ и гомозигота → {DD}.', 'Rh+ and homozygous → {DD}.')] },
    Dr: { f: [f('резус-положительна, а её мать резус-отрицательна', 'Rh-positive, but her mother is Rh-negative', 'Rh+ → есть {D}; резус-отрицательная мать ({rr}) передала {r} → {Dr}.', 'Rh+ → carries {D}; her Rh-negative mother ({rr}) passed on {r} → {Dr}.'),
      f('резус-положительна, а её отец резус-отрицателен', 'Rh-positive, but her father is Rh-negative', 'Rh+ → есть {D}; резус-отрицательный отец ({rr}) передал {r} → {Dr}.', 'Rh+ → carries {D}; her Rh-negative father ({rr}) passed on {r} → {Dr}.'),
      f('резус-положительна, гетерозиготна', 'Rh-positive, heterozygous', 'Сказано прямо: гетерозигота → {Dr}.', 'Stated directly: heterozygous → {Dr}.')],
      m: [f('резус-положителен, а его мать резус-отрицательна', 'Rh-positive, but his mother is Rh-negative', 'Rh+ → есть {D}; резус-отрицательная мать ({rr}) передала {r} → {Dr}.', 'Rh+ → carries {D}; his Rh-negative mother ({rr}) passed on {r} → {Dr}.'),
        f('резус-положителен, а его отец резус-отрицателен', 'Rh-positive, but his father is Rh-negative', 'Rh+ → есть {D}; резус-отрицательный отец ({rr}) передал {r} → {Dr}.', 'Rh+ → carries {D}; his Rh-negative father ({rr}) passed on {r} → {Dr}.'),
        f('резус-положителен, гетерозиготен', 'Rh-positive, heterozygous', 'Сказано прямо: гетерозигота → {Dr}.', 'Stated directly: heterozygous → {Dr}.')] },
    rr: { f: [f('резус-отрицательна', 'Rh-negative', 'Рецессивный признак (Rh−) проявляется только у гомозиготы → {rr}.', 'Rh− is recessive, so only a homozygote shows it → {rr}.')],
      m: [f('резус-отрицателен', 'Rh-negative', 'Рецессивный признак (Rh−) проявляется только у гомозиготы → {rr}.', 'Rh− is recessive, so only a homozygote shows it → {rr}.')] },
  },
  ID: {
    AA: { f: [f('здорова, в крови только нормальный гемоглобин A', 'healthy, has only normal hemoglobin A', 'Только HbA → гомозигота {AA}.', 'Only HbA → homozygote {AA}.')],
      m: [f('здоров, в крови только нормальный гемоглобин A', 'healthy, has only normal hemoglobin A', 'Только HbA → гомозигота {AA}.', 'Only HbA → homozygote {AA}.')] },
    AS: { f: [f('имеет серповидноклеточный признак (в крови HbA и HbS)', 'has sickle cell trait (both HbA and HbS in the blood)', 'При неполном доминировании у гетерозиготы промежуточный фенотип: оба гемоглобина → {AS}.', 'With incomplete dominance the heterozygote is intermediate: both hemoglobins → {AS}.')],
      m: [f('имеет серповидноклеточный признак (в крови HbA и HbS)', 'has sickle cell trait (both HbA and HbS in the blood)', 'При неполном доминировании у гетерозиготы промежуточный фенотип: оба гемоглобина → {AS}.', 'With incomplete dominance the heterozygote is intermediate: both hemoglobins → {AS}.')] },
  },
  AB0: {
    OO: { f: [f('имеет I (0) группу крови', 'has blood group O (I)', 'I (0) группа — только у гомозиготы {OO}.', 'Group O (I) occurs only in the homozygote {OO}.')],
      m: [f('имеет I (0) группу крови', 'has blood group O (I)', 'I (0) группа — только у гомозиготы {OO}.', 'Group O (I) occurs only in the homozygote {OO}.')] },
    AA: { f: [f('имеет II (A) группу крови, гомозиготна', 'has blood group A (II), homozygous', 'Сказано: II группа и гомозигота → {AA}.', 'Group A and homozygous → {AA}.')],
      m: [f('имеет II (A) группу крови, гомозиготен', 'has blood group A (II), homozygous', 'Сказано: II группа и гомозигота → {AA}.', 'Group A and homozygous → {AA}.')] },
    AO: { f: [f('имеет II (A) группу крови, а её мать — I (0)', 'has blood group A (II); her mother has group O (I)', 'II группа → есть {A}; мать с I группой ({OO}) передала {O} → {AO}.', 'Group A → carries {A}; her group-O mother ({OO}) passed on {O} → {AO}.'),
      f('имеет II (A) группу крови, а её отец — I (0)', 'has blood group A (II); her father has group O (I)', 'II группа → есть {A}; отец с I группой ({OO}) передал {O} → {AO}.', 'Group A → carries {A}; her group-O father ({OO}) passed on {O} → {AO}.'),
      f('имеет II (A) группу крови, гетерозиготна', 'has blood group A (II), heterozygous', 'Сказано прямо: гетерозигота → {AO}.', 'Stated directly: heterozygous → {AO}.')],
      m: [f('имеет II (A) группу крови, а его мать — I (0)', 'has blood group A (II); his mother has group O (I)', 'II группа → есть {A}; мать с I группой ({OO}) передала {O} → {AO}.', 'Group A → carries {A}; his group-O mother ({OO}) passed on {O} → {AO}.'),
        f('имеет II (A) группу крови, а его отец — I (0)', 'has blood group A (II); his father has group O (I)', 'II группа → есть {A}; отец с I группой ({OO}) передал {O} → {AO}.', 'Group A → carries {A}; his group-O father ({OO}) passed on {O} → {AO}.'),
        f('имеет II (A) группу крови, гетерозиготен', 'has blood group A (II), heterozygous', 'Сказано прямо: гетерозигота → {AO}.', 'Stated directly: heterozygous → {AO}.')] },
    BB: { f: [f('имеет III (B) группу крови, гомозиготна', 'has blood group B (III), homozygous', 'Сказано: III группа и гомозигота → {BB}.', 'Group B and homozygous → {BB}.')],
      m: [f('имеет III (B) группу крови, гомозиготен', 'has blood group B (III), homozygous', 'Сказано: III группа и гомозигота → {BB}.', 'Group B and homozygous → {BB}.')] },
    BO: { f: [f('имеет III (B) группу крови, а её мать — I (0)', 'has blood group B (III); her mother has group O (I)', 'III группа → есть {B}; мать с I группой ({OO}) передала {O} → {BO}.', 'Group B → carries {B}; her group-O mother ({OO}) passed on {O} → {BO}.'),
      f('имеет III (B) группу крови, а её отец — I (0)', 'has blood group B (III); her father has group O (I)', 'III группа → есть {B}; отец с I группой ({OO}) передал {O} → {BO}.', 'Group B → carries {B}; her group-O father ({OO}) passed on {O} → {BO}.'),
      f('имеет III (B) группу крови, гетерозиготна', 'has blood group B (III), heterozygous', 'Сказано прямо: гетерозигота → {BO}.', 'Stated directly: heterozygous → {BO}.')],
      m: [f('имеет III (B) группу крови, а его мать — I (0)', 'has blood group B (III); his mother has group O (I)', 'III группа → есть {B}; мать с I группой ({OO}) передала {O} → {BO}.', 'Group B → carries {B}; his group-O mother ({OO}) passed on {O} → {BO}.'),
        f('имеет III (B) группу крови, а его отец — I (0)', 'has blood group B (III); his father has group O (I)', 'III группа → есть {B}; отец с I группой ({OO}) передал {O} → {BO}.', 'Group B → carries {B}; his group-O father ({OO}) passed on {O} → {BO}.'),
        f('имеет III (B) группу крови, гетерозиготен', 'has blood group B (III), heterozygous', 'Сказано прямо: гетерозигота → {BO}.', 'Stated directly: heterozygous → {BO}.')] },
    AB: { f: [f('имеет IV (AB) группу крови', 'has blood group AB (IV)', 'IV группа — оба кодоминантных аллеля → {AB}.', 'Group AB — both codominant alleles → {AB}.')],
      m: [f('имеет IV (AB) группу крови', 'has blood group AB (IV)', 'IV группа — оба кодоминантных аллеля → {AB}.', 'Group AB — both codominant alleles → {AB}.')] },
  },
  XR: {
    DD: { f: [f('здорова, гомозиготна по нормальному аллелю (не носительница)', 'healthy, homozygous for the normal allele (not a carrier)', 'Сказано прямо: не носительница → {DD}.', 'Stated directly: not a carrier → {DD}.')] },
    Dr: { f: [f('здорова, но её отец страдал {ins}', 'healthy, but her father had {ins}', 'Дочь всегда получает X-хромосому отца. Отец болел ({rY}) → она получила {r}; она здорова → вторая X несёт {D}: {Dr}.', 'A daughter always receives her father\'s X. Her father was affected ({rY}) → she got {r}; she is healthy → her other X carries {D}: {Dr}.'),
      f('здорова, носительница гена {gen}', 'healthy, a carrier of the {gen} gene', 'Носительница — гетерозигота → {Dr}.', 'A carrier is heterozygous → {Dr}.')] },
    rr: { f: [f('страдает {ins}', 'has {ins}', 'Рецессивный X-сцепленный признак у женщины проявляется только у гомозиготы → {rr}.', 'An X-linked recessive trait shows in a woman only if she is homozygous → {rr}.')] },
    DY: { m: [f('здоров', 'healthy', 'У мужчины одна X-хромосома: здоров → {DY}.', 'A man has one X: healthy → {DY}.')] },
    rY: { m: [f('страдает {ins}', 'has {ins}', 'У мужчины одна X-хромосома (гемизигота): болен → {rY}.', 'A man has one X (hemizygous): affected → {rY}.')] },
  },
};

// ---------------------------------------------------------------------------
// 2. Типы наследования для анализа родословных.
// ---------------------------------------------------------------------------
export const MODES = {
  AD: {
    name: { ru: 'Аутосомно-доминантный', en: 'Autosomal dominant' },
    features: {
      ru: ['Признак проявляется в каждом поколении (передача «по вертикали»).', 'У больного ребёнка хотя бы один из родителей болен; у здоровых родителей дети здоровы.',
        'Мужчины и женщины болеют одинаково часто.', 'Больной гетерозиготный родитель и здоровый супруг: болеет около 50 % детей.', 'Возможна передача от отца к сыну.'],
      en: ['The trait appears in every generation (vertical transmission).', 'An affected child has at least one affected parent; unaffected parents have unaffected children.',
        'Males and females are affected equally often.', 'Affected heterozygous parent × unaffected spouse: about 50 % of children are affected.', 'Father-to-son transmission occurs.'],
    },
    examples: { ru: 'полидактилия, брахидактилия, ахондроплазия, синдром Марфана, хорея Гентингтона', en: 'polydactyly, brachydactyly, achondroplasia, Marfan syndrome, Huntington disease' },
  },
  AR: {
    name: { ru: 'Аутосомно-рецессивный', en: 'Autosomal recessive' },
    features: {
      ru: ['Признак может пропускать поколения: больные дети рождаются у здоровых родителей-гетерозигот.', 'Мужчины и женщины болеют одинаково часто.',
        'Если оба родителя гетерозиготны — риск для ребёнка 25 %.', 'Чаще проявляется в близкородственных браках.', 'У двух больных родителей все дети больны.'],
      en: ['The trait may skip generations: affected children are born to unaffected heterozygous parents.', 'Males and females are affected equally often.',
        'If both parents are heterozygous the risk for a child is 25 %.', 'More frequent in consanguineous marriages.', 'Two affected parents have only affected children.'],
    },
    examples: { ru: 'фенилкетонурия, альбинизм, муковисцидоз, серповидноклеточная анемия', en: 'phenylketonuria, albinism, cystic fibrosis, sickle cell anemia' },
  },
  XR: {
    name: { ru: 'Рецессивный, сцепленный с X-хромосомой', en: 'X-linked recessive' },
    features: {
      ru: ['Болеют преимущественно мужчины.', 'Больные мужчины рождаются у здоровых матерей-носительниц.',
        'Больной мужчина не передаёт признак сыновьям, но все его дочери — носительницы.', 'Признак передаётся от деда к внуку через здоровую дочь («через поколение»).',
        'Женщина больна, только если болен её отец, а мать — носительница или больна.'],
      en: ['Mostly males are affected.', 'Affected males are born to unaffected carrier mothers.',
        'An affected man never passes the trait to his sons, but all his daughters are carriers.', 'The trait passes from grandfather to grandson through an unaffected daughter.',
        'A woman is affected only if her father is affected and her mother is a carrier or affected.'],
    },
    examples: { ru: 'гемофилия A и B, дальтонизм, миодистрофия Дюшенна', en: 'hemophilia A and B, color blindness, Duchenne muscular dystrophy' },
  },
  XD: {
    name: { ru: 'Доминантный, сцепленный с X-хромосомой', en: 'X-linked dominant' },
    features: {
      ru: ['Признак проявляется в каждом поколении.', 'Больной отец передаёт признак всем дочерям и ни одному сыну.',
        'Больная гетерозиготная мать передаёт признак половине сыновей и половине дочерей.', 'Больных женщин примерно вдвое больше, чем больных мужчин.'],
      en: ['The trait appears in every generation.', 'An affected father passes the trait to all of his daughters and none of his sons.',
        'An affected heterozygous mother passes it to half of her sons and half of her daughters.', 'Affected females are about twice as common as affected males.'],
    },
    examples: { ru: 'гипофосфатемический (витамин D-резистентный) рахит, гипоплазия эмали зубов (коричневая эмаль)', en: 'hypophosphatemic (vitamin D–resistant) rickets, enamel hypoplasia (brown teeth)' },
  },
  Y: {
    name: { ru: 'Голандрический (сцепленный с Y-хромосомой)', en: 'Holandric (Y-linked)' },
    features: {
      ru: ['Болеют только мужчины.', 'От больного отца признак получают все сыновья.', 'Дочери больного мужчины здоровы и признак не передают.', 'Передача строго по мужской линии.'],
      en: ['Only males are affected.', 'All sons of an affected father are affected.', 'Daughters of an affected man are unaffected and do not transmit the trait.', 'Transmission strictly through the male line.'],
    },
    examples: { ru: 'в учебниках приводят гипертрихоз ушных раковин и перепончатость пальцев ног (Y-сцепленность этих признаков сейчас оспаривается)',
      en: 'textbooks cite hairy ear rims and webbed toes (their Y-linkage is now disputed)' },
  },
};

// Доказательства, которые программа ищет в родословной. excludes — какие типы такая находка исключает
// (при полной пенетрантности и без новых мутаций).
export const EVIDENCE = {
  skip: { excludes: ['AD', 'XD'], ru: 'У здоровых родителей {p} родился больной ребёнок {c} → признак рецессивный.', en: 'Unaffected parents {p} have an affected child {c} → the trait is recessive.' },
  maleToMale: { excludes: ['XR', 'XD'], ru: 'Больной отец {p} передал признак сыну {c}: отец передаёт сыну Y-хромосому, а не X → признак не X-сцепленный.', en: 'Affected father {p} passed the trait to his son {c}: a father gives his son a Y, not an X → not X-linked.' },
  affFatherHealthyDaughter: { excludes: ['XD'], ru: 'У больного отца {p} здоровая дочь {c} → не X-сцепленный доминантный (дочь получает X отца).', en: 'Affected father {p} has an unaffected daughter {c} → not X-linked dominant (a daughter receives her father\'s X).' },
  affMotherHealthySon: { excludes: ['XR'], ru: 'У больной матери {p} здоровый сын {c} → не X-сцепленный рецессивный (больная мать — гомозигота, все сыновья были бы больны).', en: 'Affected mother {p} has an unaffected son {c} → not X-linked recessive (an affected mother is homozygous, all sons would be affected).' },
  healthyFatherAffDaughter: { excludes: ['XR'], ru: 'У здорового отца {p} больная дочь {c} → не X-сцепленный рецессивный (больная дочь должна получить мутантную X от отца).', en: 'Unaffected father {p} has an affected daughter {c} → not X-linked recessive (she would need a mutant X from her father).' },
  affFemale: { excludes: ['Y'], ru: 'Болеет женщина {c} → не голандрический тип.', en: 'A woman {c} is affected → not Y-linked.' },
  affFatherHealthySon: { excludes: ['Y'], ru: 'У больного отца {p} здоровый сын {c} → не голандрический тип.', en: 'Affected father {p} has an unaffected son {c} → not Y-linked.' },
  affSonHealthyFather: { excludes: ['Y'], ru: 'Больной сын {c} у здорового отца {p} → не голандрический тип.', en: 'Affected son {c} of an unaffected father {p} → not Y-linked.' },
  // характерные картины (ничего не исключают; показываются, если совпадают с правильным типом)
  xdFather: { excludes: [], typical: 'XD', ru: 'У больного отца {p} больны все дочери и здоровы все сыновья ({c}) — так передаётся X-сцепленный доминантный признак.', en: 'Affected father {p}: all daughters affected, all sons unaffected ({c}) — the X-linked dominant pattern.' },
  yFather: { excludes: [], typical: 'Y', ru: 'У больного отца {p} больны все сыновья и здоровы все дочери ({c}) — передача по мужской линии.', en: 'Affected father {p}: all sons affected, all daughters unaffected ({c}) — male-line transmission.' },
  xrGrand: { excludes: [], typical: 'XR', ru: 'Больной дед {p} → здоровая дочь-носительница → больной внук {c}: передача «через поколение» по женской линии.', en: 'Affected grandfather {p} → unaffected carrier daughter → affected grandson {c}: transmission through the female line.' },
  bothAffHealthyChild: { excludes: ['AR'], ru: 'У двух больных родителей {p} здоровый ребёнок {c} → не аутосомно-рецессивный (оба родителя были бы aa).', en: 'Two affected parents {p} have an unaffected child {c} → not autosomal recessive (both parents would be aa).' },
};

// ---------------------------------------------------------------------------
// 3. Хромосомы человека (для схемы кариотипа).
//    len — длина в млн п. н. (GRCh38, округлено) — используется как относительная длина;
//    ci — центромерный индекс (доля короткого плеча p) — приблизительно, по классическим таблицам;
//    group — группа по Денверской классификации; sat — спутники на p-плече (акроцентрические 13–15, 21, 22).
// ---------------------------------------------------------------------------
export const CHROMS = [
  { id: '1', len: 248, ci: 0.48, group: 'A' }, { id: '2', len: 242, ci: 0.39, group: 'A' }, { id: '3', len: 198, ci: 0.47, group: 'A' },
  { id: '4', len: 190, ci: 0.29, group: 'B' }, { id: '5', len: 181, ci: 0.29, group: 'B' },
  { id: '6', len: 171, ci: 0.39, group: 'C' }, { id: '7', len: 159, ci: 0.36, group: 'C' }, { id: '8', len: 145, ci: 0.34, group: 'C' },
  { id: '9', len: 138, ci: 0.35, group: 'C' }, { id: '10', len: 134, ci: 0.32, group: 'C' }, { id: '11', len: 135, ci: 0.40, group: 'C' },
  { id: '12', len: 133, ci: 0.27, group: 'C' },
  { id: '13', len: 114, ci: 0.17, group: 'D', sat: true }, { id: '14', len: 107, ci: 0.18, group: 'D', sat: true }, { id: '15', len: 102, ci: 0.19, group: 'D', sat: true },
  { id: '16', len: 90, ci: 0.43, group: 'E' }, { id: '17', len: 83, ci: 0.33, group: 'E' }, { id: '18', len: 80, ci: 0.27, group: 'E' },
  { id: '19', len: 59, ci: 0.46, group: 'F' }, { id: '20', len: 64, ci: 0.45, group: 'F' },
  { id: '21', len: 47, ci: 0.25, group: 'G', sat: true }, { id: '22', len: 51, ci: 0.27, group: 'G', sat: true },
  { id: 'X', len: 156, ci: 0.40, group: 'C' }, { id: 'Y', len: 57, ci: 0.27, group: 'G' },
];

export const GROUPS = {
  A: { ru: 'A (1–3): крупные метацентрические и субметацентрические', en: 'A (1–3): large metacentric and submetacentric' },
  B: { ru: 'B (4–5): крупные субметацентрические', en: 'B (4–5): large submetacentric' },
  C: { ru: 'C (6–12, X): средние субметацентрические', en: 'C (6–12, X): medium submetacentric' },
  D: { ru: 'D (13–15): средние акроцентрические со спутниками', en: 'D (13–15): medium acrocentric with satellites' },
  E: { ru: 'E (16–18): мелкие метацентрические и субметацентрические', en: 'E (16–18): small metacentric and submetacentric' },
  F: { ru: 'F (19–20): мелкие метацентрические', en: 'F (19–20): small metacentric' },
  G: { ru: 'G (21–22, Y): мелкие акроцентрические (у Y спутников нет)', en: 'G (21–22, Y): small acrocentric (Y has no satellites)' },
};

// Кариотипы: chroms — набор хромосом (сверх 22 пар аутосом): extra — лишняя аутосома; sex — половые хромосомы.
export const KARYOTYPES = [
  { id: 'nXX', formula: '46,XX', sex: ['X', 'X'], syn: 'normal', note: { ru: 'Нормальный женский кариотип: 22 пары аутосом и две X-хромосомы.', en: 'Normal female karyotype: 22 pairs of autosomes and two X chromosomes.' } },
  { id: 'nXY', formula: '46,XY', sex: ['X', 'Y'], syn: 'normal', note: { ru: 'Нормальный мужской кариотип: 22 пары аутосом, X и Y.', en: 'Normal male karyotype: 22 pairs of autosomes, X and Y.' } },
  { id: 'd21f', formula: '47,XX,+21', sex: ['X', 'X'], extra: '21', syn: 'down' },
  { id: 'd21m', formula: '47,XY,+21', sex: ['X', 'Y'], extra: '21', syn: 'down' },
  { id: 'p13f', formula: '47,XX,+13', sex: ['X', 'X'], extra: '13', syn: 'patau' },
  { id: 'p13m', formula: '47,XY,+13', sex: ['X', 'Y'], extra: '13', syn: 'patau' },
  { id: 'e18f', formula: '47,XX,+18', sex: ['X', 'X'], extra: '18', syn: 'edwards' },
  { id: 'e18m', formula: '47,XY,+18', sex: ['X', 'Y'], extra: '18', syn: 'edwards' },
  { id: 't45', formula: '45,X', sex: ['X'], syn: 'turner' },
  { id: 'k47', formula: '47,XXY', sex: ['X', 'X', 'Y'], syn: 'klinefelter' },
  { id: 'x47', formula: '47,XXX', sex: ['X', 'X', 'X'], syn: 'triplex' },
  { id: 'y47', formula: '47,XYY', sex: ['X', 'Y', 'Y'], syn: 'xyy' },
];

export const SYNDROMES = {
  normal: { ru: 'Норма', en: 'Normal karyotype', text: { ru: 'Хромосомных аномалий нет.', en: 'No chromosomal abnormality.' } },
  down: { ru: 'Синдром Дауна', en: 'Down syndrome',
    text: { ru: 'Трисомия 21. Частота около 1 : 700–800 новорождённых, риск растёт с возрастом матери. Умственная отсталость, плоское лицо, монголоидный разрез глаз, эпикант, поперечная ладонная складка, пороки сердца. Около 95 % случаев — простая трисомия (нерасхождение хромосом), реже транслокационная и мозаичная формы.',
      en: 'Trisomy 21. About 1 in 700–800 newborns; risk increases with maternal age. Intellectual disability, flat face, upslanting palpebral fissures, epicanthus, single transverse palmar crease, heart defects. About 95 % are free trisomy (nondisjunction); translocation and mosaic forms are rarer.' } },
  patau: { ru: 'Синдром Патау', en: 'Patau syndrome',
    text: { ru: 'Трисомия 13. Частота около 1 : 6000–10 000. Микроцефалия, расщелина губы и нёба, полидактилия, микрофтальмия, пороки сердца и почек. Большинство детей умирает на первом году жизни.',
      en: 'Trisomy 13. About 1 in 6,000–10,000. Microcephaly, cleft lip and palate, polydactyly, microphthalmia, heart and kidney defects. Most children die within the first year.' } },
  edwards: { ru: 'Синдром Эдвардса', en: 'Edwards syndrome',
    text: { ru: 'Трисомия 18. Частота около 1 : 5000–7000, чаще у девочек. Долихоцефалия, микрогнатия, низко посаженные деформированные ушные раковины, характерное положение пальцев (II и V перекрывают III и IV), стопа-«качалка», пороки сердца. Продолжительность жизни обычно мала.',
      en: 'Trisomy 18. About 1 in 5,000–7,000, more often in girls. Dolichocephaly, micrognathia, low-set malformed ears, clenched fists with overlapping fingers (II and V over III and IV), rocker-bottom feet, heart defects. Life expectancy is usually short.' } },
  turner: { ru: 'Синдром Шерешевского–Тёрнера', en: 'Turner syndrome',
    text: { ru: 'Моносомия X (в отечественной литературе также записывают 45,X0). Около 1 : 2500 девочек. Низкий рост, крыловидные складки на шее, лимфатические отёки кистей и стоп у новорождённых, недоразвитие яичников, первичная аменорея, бесплодие. Интеллект обычно нормальный. Тельце Барра отсутствует.',
      en: 'Monosomy X (also written 45,X0). About 1 in 2,500 girls. Short stature, webbed neck, lymphedema of hands and feet in newborns, gonadal dysgenesis, primary amenorrhea, infertility. Intelligence usually normal. No Barr body.' } },
  klinefelter: { ru: 'Синдром Клайнфельтера', en: 'Klinefelter syndrome',
    text: { ru: 'Лишняя X у мужчины. Около 1 : 500–1000 мальчиков. Высокий рост, евнухоидное телосложение, гинекомастия, гипогонадизм, бесплодие (азооспермия). В клетках одно тельце Барра.',
      en: 'An extra X in a male. About 1 in 500–1,000 boys. Tall stature, eunuchoid body build, gynecomastia, hypogonadism, infertility (azoospermia). One Barr body per cell.' } },
  triplex: { ru: 'Синдром трисомии X', en: 'Triple X syndrome',
    text: { ru: 'Около 1 : 1000 девочек. Часто без выраженных признаков; возможны высокий рост, задержка речи, трудности обучения. Два тельца Барра.',
      en: 'About 1 in 1,000 girls. Often no obvious features; tall stature, speech delay or learning difficulties are possible. Two Barr bodies.' } },
  xyy: { ru: 'Синдром дисомии по Y (47,XYY)', en: 'XYY syndrome',
    text: { ru: 'Около 1 : 1000 мальчиков. Высокий рост, обычно нормальная фертильность; возможны трудности обучения. Часто не диагностируется.',
      en: 'About 1 in 1,000 boys. Tall stature, usually normal fertility; learning difficulties are possible. Often undiagnosed.' } },
};
