// Verb database.
// eng: { base, third, past, part } — used to build English meaning hints.
// irr: per-tense overrides (6 forms: yo, tú, él/ella/ud., nosotros, vosotros, ellos/uds.),
//      futStem for irregular futuro/condicional stems, participle for perfecto.
// engOverride: per-tense English phrasing for modal-like verbs (poder).

export const VERBS = [
  // ---- Regular -ar ----
  { inf: 'hablar',   eng: { base: 'speak',  third: 'speaks',  past: 'spoke',   part: 'spoken' } },
  { inf: 'trabajar', eng: { base: 'work',   third: 'works',   past: 'worked',  part: 'worked' } },
  { inf: 'estudiar', eng: { base: 'study',  third: 'studies', past: 'studied', part: 'studied' } },
  { inf: 'cocinar',  eng: { base: 'cook',   third: 'cooks',   past: 'cooked',  part: 'cooked' } },
  { inf: 'viajar',   eng: { base: 'travel', third: 'travels', past: 'traveled', part: 'traveled' } },
  { inf: 'comprar',  eng: { base: 'buy',    third: 'buys',    past: 'bought',  part: 'bought' } },
  { inf: 'escuchar', eng: { base: 'listen', third: 'listens', past: 'listened', part: 'listened' } },
  { inf: 'bailar',   eng: { base: 'dance',  third: 'dances',  past: 'danced',  part: 'danced' } },
  { inf: 'caminar',  eng: { base: 'walk',   third: 'walks',   past: 'walked',  part: 'walked' } },
  { inf: 'llamar',   eng: { base: 'call',   third: 'calls',   past: 'called',  part: 'called' } },

  // ---- Regular -er ----
  { inf: 'comer',    eng: { base: 'eat',    third: 'eats',    past: 'ate',     part: 'eaten' } },
  { inf: 'beber',    eng: { base: 'drink',  third: 'drinks',  past: 'drank',   part: 'drunk' } },
  { inf: 'aprender', eng: { base: 'learn',  third: 'learns',  past: 'learned', part: 'learned' } },
  { inf: 'correr',   eng: { base: 'run',    third: 'runs',    past: 'ran',     part: 'run' } },
  { inf: 'vender',   eng: { base: 'sell',   third: 'sells',   past: 'sold',    part: 'sold' } },

  // ---- Regular -ir ----
  { inf: 'vivir',    eng: { base: 'live',    third: 'lives',    past: 'lived',    part: 'lived' } },
  { inf: 'recibir',  eng: { base: 'receive', third: 'receives', past: 'received', part: 'received' } },
  { inf: 'decidir',  eng: { base: 'decide',  third: 'decides',  past: 'decided',  part: 'decided' } },
  { inf: 'escribir', eng: { base: 'write',   third: 'writes',   past: 'wrote',    part: 'written' },
    irr: { participle: 'escrito' } },
  { inf: 'abrir',    eng: { base: 'open',    third: 'opens',    past: 'opened',   part: 'opened' },
    irr: { participle: 'abierto' } },

  // ---- Core irregulars ----
  { inf: 'ser', eng: { base: 'be', third: 'is', past: 'was', part: 'been' },
    irr: {
      presente:  ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
      preterito: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfecto: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
    } },
  { inf: 'estar', eng: { base: 'be', third: 'is', past: 'was', part: 'been' },
    irr: {
      presente:  ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
      preterito: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
    } },
  { inf: 'ir', eng: { base: 'go', third: 'goes', past: 'went', part: 'gone' },
    irr: {
      presente:  ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
      preterito: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfecto: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    } },
  { inf: 'tener', eng: { base: 'have', third: 'has', past: 'had', part: 'had' },
    irr: {
      presente:  ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
      preterito: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
      futStem: 'tendr',
    } },
  { inf: 'hacer', eng: { base: 'do', third: 'does', past: 'did', part: 'done' },
    irr: {
      presente:  ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
      preterito: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
      futStem: 'har', participle: 'hecho',
    } },
  { inf: 'poder', eng: { base: 'be able to', third: 'is able to', past: 'could', part: 'been able to' },
    engOverride: { presente: 'can', preterito: 'could', imperfecto: 'could',
                   futuro: 'will be able to', condicional: 'would be able to' },
    irr: {
      presente:  ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
      preterito: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
      futStem: 'podr',
    } },
  { inf: 'decir', eng: { base: 'say', third: 'says', past: 'said', part: 'said' },
    irr: {
      presente:  ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
      preterito: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
      futStem: 'dir', participle: 'dicho',
    } },
  { inf: 'venir', eng: { base: 'come', third: 'comes', past: 'came', part: 'come' },
    irr: {
      presente:  ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
      preterito: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
      futStem: 'vendr',
    } },
  { inf: 'querer', eng: { base: 'want', third: 'wants', past: 'wanted', part: 'wanted' },
    irr: {
      presente:  ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
      preterito: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
      futStem: 'querr',
    } },
  { inf: 'saber', eng: { base: 'know', third: 'knows', past: 'knew', part: 'known' },
    irr: {
      presente:  ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
      preterito: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
      futStem: 'sabr',
    } },
  { inf: 'poner', eng: { base: 'put', third: 'puts', past: 'put', part: 'put' },
    irr: {
      presente:  ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
      preterito: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
      futStem: 'pondr', participle: 'puesto',
    } },
  { inf: 'salir', eng: { base: 'go out', third: 'goes out', past: 'went out', part: 'gone out' },
    irr: {
      presente: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
      futStem: 'saldr',
    } },
  { inf: 'ver', eng: { base: 'see', third: 'sees', past: 'saw', part: 'seen' },
    irr: {
      presente:  ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
      preterito: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
      imperfecto: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
      participle: 'visto',
    } },
  { inf: 'dar', eng: { base: 'give', third: 'gives', past: 'gave', part: 'given' },
    irr: {
      presente:  ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
      preterito: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
    } },

  // ---- Stem / spelling changers ----
  { inf: 'jugar', eng: { base: 'play', third: 'plays', past: 'played', part: 'played' },
    irr: {
      presente:  ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
      preterito: ['jugué', 'jugaste', 'jugó', 'jugamos', 'jugasteis', 'jugaron'],
    } },
  { inf: 'pensar', eng: { base: 'think', third: 'thinks', past: 'thought', part: 'thought' },
    irr: { presente: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'] } },
  { inf: 'volver', eng: { base: 'return', third: 'returns', past: 'returned', part: 'returned' },
    irr: {
      presente: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'],
      participle: 'vuelto',
    } },
  { inf: 'pedir', eng: { base: 'ask for', third: 'asks for', past: 'asked for', part: 'asked for' },
    irr: {
      presente:  ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
      preterito: ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron'],
    } },
  { inf: 'dormir', eng: { base: 'sleep', third: 'sleeps', past: 'slept', part: 'slept' },
    irr: {
      presente:  ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
      preterito: ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'],
    } },
  { inf: 'empezar', eng: { base: 'start', third: 'starts', past: 'started', part: 'started' },
    irr: {
      presente:  ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
      preterito: ['empecé', 'empezaste', 'empezó', 'empezamos', 'empezasteis', 'empezaron'],
    } },
  { inf: 'buscar', eng: { base: 'look for', third: 'looks for', past: 'looked for', part: 'looked for' },
    irr: { preterito: ['busqué', 'buscaste', 'buscó', 'buscamos', 'buscasteis', 'buscaron'] } },
  { inf: 'llegar', eng: { base: 'arrive', third: 'arrives', past: 'arrived', part: 'arrived' },
    irr: { preterito: ['llegué', 'llegaste', 'llegó', 'llegamos', 'llegasteis', 'llegaron'] } },
  { inf: 'leer', eng: { base: 'read', third: 'reads', past: 'read', part: 'read' },
    irr: {
      preterito: ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'],
      participle: 'leído',
    } },
];
