// Conjugation engine: regular patterns + per-verb overrides from verbs.js.
// Persons are indexed 0–5: yo, tú, él/ella/usted, nosotros, vosotros, ellos/ellas/ustedes.

export const TENSES = [
  { id: 'presente',    label: 'Presente',    color: '#2dd4bf', engLabel: 'present' },
  { id: 'preterito',   label: 'Pretérito',   color: '#fb923c', engLabel: 'simple past' },
  { id: 'imperfecto',  label: 'Imperfecto',  color: '#a78bfa', engLabel: 'ongoing past' },
  { id: 'futuro',      label: 'Futuro',      color: '#38bdf8', engLabel: 'future' },
  { id: 'condicional', label: 'Condicional', color: '#f472b6', engLabel: 'conditional' },
  { id: 'perfecto',    label: 'Perfecto',    color: '#4ade80', engLabel: 'present perfect' },
];

export const PERSON_LABELS = [
  ['yo'], ['tú'], ['él', 'ella', 'usted'], ['nosotros'], ['vosotros'], ['ellos', 'ellas', 'ustedes'],
];

const ENDINGS = {
  presente: {
    ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
    er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
    ir: ['o', 'es', 'e', 'imos', 'ís', 'en'],
  },
  preterito: {
    ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
    er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
  },
  imperfecto: {
    ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
    er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
  },
  futuro:      ['é', 'ás', 'á', 'emos', 'éis', 'án'],
  condicional: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
};

const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];

export function participle(verb) {
  if (verb.irr?.participle) return verb.irr.participle;
  const stem = verb.inf.slice(0, -2);
  return verb.inf.endsWith('ar') ? stem + 'ado' : stem + 'ido';
}

export function conjugate(verb, tense, person) {
  const irr = verb.irr || {};
  if (tense === 'perfecto') return HABER[person] + ' ' + participle(verb);
  if (irr[tense]) return irr[tense][person];
  if (tense === 'futuro' || tense === 'condicional') {
    return (irr.futStem || verb.inf) + ENDINGS[tense][person];
  }
  const type = verb.inf.slice(-2);
  return verb.inf.slice(0, -2) + ENDINGS[tense][type][person];
}

export function isRegularFor(verb, tense) {
  const irr = verb.irr || {};
  if (tense === 'perfecto') return !irr.participle;
  if (tense === 'futuro' || tense === 'condicional') return !irr.futStem;
  return !irr[tense];
}

// English meaning hint, e.g. ('hablar', preterito, 'you') → "you spoke"
export function engHint(verb, tense, subj) {
  const e = verb.eng;
  const third = subj === 'he' || subj === 'she';
  const isBe = e.base === 'be';

  if (verb.engOverride?.[tense]) return subj + ' ' + verb.engOverride[tense];

  let form;
  switch (tense) {
    case 'presente':
      if (isBe) form = subj === 'I' ? 'am' : third ? 'is' : 'are';
      else form = third ? e.third : e.base;
      break;
    case 'preterito':
      form = isBe ? (subj === 'I' || third ? 'was' : 'were') : e.past;
      break;
    case 'imperfecto':
      form = 'used to ' + e.base;
      break;
    case 'futuro':
      form = 'will ' + e.base;
      break;
    case 'condicional':
      form = 'would ' + e.base;
      break;
    case 'perfecto':
      form = (third ? 'has ' : 'have ') + e.part;
      break;
  }
  return subj + ' ' + form;
}
