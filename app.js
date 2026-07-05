import { VERBS } from './verbs.js';
import { TENSES, PERSON_LABELS, conjugate, isRegularFor, engHint } from './conjugator.js';
import { matchAnswer } from './matching.js';
import { PROMPTS } from './prompts.js';

const SUBJ_ENG = {
  yo: 'I', tú: 'you', él: 'he', ella: 'she', usted: 'you',
  nosotros: 'we', vosotros: 'you all', ellos: 'they', ellas: 'they', ustedes: 'you all',
};

const $ = (id) => document.getElementById(id);
const RING_LEN = 2 * Math.PI * 54;

const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

// ---------- Settings ----------
const defaults = {
  tenses: ['preterito', 'imperfecto', 'futuro'],
  style: 'drill',
  mode: SpeechRec ? 'speak' : 'write',
  timer: 10,
  verbSet: 'all',
  lang: 'es-MX',
  voice: '',
  vosotros: false,
};
let settings = { ...defaults, ...JSON.parse(localStorage.getItem('conjuga-settings') || '{}') };
if (!SpeechRec) settings.mode = 'write';

function saveSettings() {
  localStorage.setItem('conjuga-settings', JSON.stringify(settings));
}

// ---------- State ----------
let stats, current, phase, lastKey;
let timerHandle = null, timerEnd = 0;
let recognition = null, recActive = false, micWanted = true;
let usedPrompts = new Set(); // questions already asked this session
let autoNextHandle = null;

function resetStats() {
  stats = { total: 0, correct: 0, streak: 0, best: 0, times: [], perTense: {} };
  for (const t of TENSES) stats.perTense[t.id] = { total: 0, correct: 0 };
}

// ---------- Setup screen ----------
function buildSetup() {
  const chipRow = $('tense-chips');
  chipRow.innerHTML = '';
  for (const t of TENSES) {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = t.label;
    b.style.setProperty('--chip', t.color);
    b.dataset.id = t.id;
    b.classList.toggle('on', settings.tenses.includes(t.id));
    b.onclick = () => {
      b.classList.toggle('on');
      settings.tenses = [...chipRow.querySelectorAll('.chip.on')].map((c) => c.dataset.id);
      $('start-btn').disabled = settings.tenses.length === 0;
      saveSettings();
    };
    chipRow.appendChild(b);
  }

  const segs = [
    ['style-seg', 'style', (v) => v],
    ['mode-seg', 'mode', (v) => v],
    ['timer-seg', 'timer', (v) => Number(v)],
    ['verbset-seg', 'verbSet', (v) => v],
  ];
  for (const [segId, key, parse] of segs) {
    const seg = $(segId);
    for (const b of seg.querySelectorAll('.seg-btn')) {
      b.classList.toggle('on', parse(b.dataset.value) === settings[key]);
      b.onclick = () => {
        seg.querySelectorAll('.seg-btn').forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
        settings[key] = parse(b.dataset.value);
        saveSettings();
      };
    }
  }

  $('lang-select').value = settings.lang;
  $('lang-select').onchange = (e) => { settings.lang = e.target.value; saveSettings(); };
  populateVoices();
  $('voice-select').onchange = (e) => { settings.voice = e.target.value; saveSettings(); };
  $('voice-test').onclick = () => speak('¡Hola! ¿Qué hiciste el fin de semana pasado?');
  $('vosotros-check').checked = settings.vosotros;
  $('vosotros-check').onchange = (e) => { settings.vosotros = e.target.checked; saveSettings(); };
  $('start-btn').disabled = settings.tenses.length === 0;

  if (!SpeechRec) $('support-banner').classList.remove('hidden');
}

// ---------- Question generation ----------
function eligibleVerbs(tense) {
  return VERBS.filter((v) => {
    if (settings.verbSet === 'regular') return isRegularFor(v, tense);
    if (settings.verbSet === 'irregular') return settings.tenses.some((t) => !isRegularFor(v, t));
    return true;
  });
}

function pickDrillQuestion() {
  let q, key, guard = 0;
  do {
    const tense = settings.tenses[Math.floor(Math.random() * settings.tenses.length)];
    const pool = eligibleVerbs(tense);
    const verb = pool[Math.floor(Math.random() * pool.length)];
    const persons = settings.vosotros ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 5];
    const person = persons[Math.floor(Math.random() * persons.length)];
    const labels = PERSON_LABELS[person];
    const pronoun = labels[Math.floor(Math.random() * labels.length)];
    key = `${verb.inf}|${tense}|${person}`;
    q = { verb, tense, person, pronoun, prompt: null, hint: null };
  } while (key === lastKey && guard++ < 10);
  lastKey = key;
  q.hint = engHint(q.verb, q.tense, SUBJ_ENG[q.pronoun]);
  return q;
}

function pickConversationQuestion() {
  const all = PROMPTS.filter((p) => settings.tenses.includes(p.tense));
  // never repeat a question within a session; reshuffle only once every one is used
  let pool = all.filter((p) => !usedPrompts.has(p.q));
  if (!pool.length) {
    for (const p of all) usedPrompts.delete(p.q);
    pool = all;
  }
  let p, key, guard = 0;
  do {
    p = pool[Math.floor(Math.random() * pool.length)];
    key = 'prompt|' + p.q;
  } while (key === lastKey && guard++ < 10 && pool.length > 1);
  lastKey = key;
  usedPrompts.add(p.q);
  const verb = VERBS.find((v) => v.inf === p.verb);
  const pronoun = p.pron || PERSON_LABELS[p.person][0];
  return { verb, tense: p.tense, person: p.person, pronoun, prompt: p, hint: p.eng };
}

function nextQuestion() {
  phase = 'question';
  const conv = settings.style === 'conversation';
  const q = conv ? pickConversationQuestion() : pickDrillQuestion();

  current = {
    ...q,
    answer: conjugate(q.verb, q.tense, q.person),
    shownAt: performance.now(),
    warned: false,
    heardFinal: '',
  };
  sessionFinal = '';

  const tenseMeta = TENSES.find((t) => t.id === q.tense);
  const chip = $('q-tense');
  chip.textContent = tenseMeta.label;
  chip.style.background = tenseMeta.color;
  $('q-question').classList.toggle('hidden', !conv);
  $('q-instruction').classList.toggle('hidden', !conv);
  $('q-verbline').classList.toggle('hidden', conv);
  if (conv) {
    $('q-question-text').textContent = q.prompt.q;
    $('q-instr-verb').textContent = q.verb.inf;
    $('q-instr-pron').textContent = q.pronoun;
  } else {
    $('q-verb').textContent = q.verb.inf;
    $('q-person').textContent = q.pronoun;
  }
  $('q-hint').textContent = `“${q.hint}”`;
  // conversation: translation hidden behind a click; drill: meaning hint always visible
  $('q-hint').classList.toggle('hidden', conv);
  $('hint-toggle').classList.toggle('hidden', !conv);

  $('feedback').classList.add('hidden');
  $('conj-table').innerHTML = '';
  $('skip-btn').classList.remove('hidden');
  $('question-card').classList.remove('flash-good', 'flash-bad', 'flash-warn');

  // show a full ring/bar while the question is being read aloud
  stopTimer();
  $('ring-fg').style.strokeDashoffset = 0;
  $('ring-fg').style.stroke = 'var(--accent)';
  $('timer-bar').style.width = '100%';
  $('timer-bar').style.background = 'var(--accent)';

  const speaking = settings.mode === 'speak';
  $('speak-ui').classList.toggle('hidden', !speaking);
  $('write-ui').classList.toggle('hidden', speaking);
  if (speaking) {
    $('transcript').innerHTML = '&nbsp;';
  } else {
    const inp = $('answer-input');
    inp.value = '';
    inp.disabled = false;
    inp.placeholder = conv ? 'Responde con una frase completa…' : 'Escribe la conjugación…';
    $('write-status').innerHTML = '&nbsp;';
  }

  // In conversation + speaking, the app asks the question out loud first,
  // then the mic and the timer start together.
  const cur = current;
  const begin = () => {
    if (current !== cur || phase !== 'question') return;
    cur.shownAt = performance.now();
    if (speaking) {
      $('speak-status').textContent = micWanted
        ? (conv ? 'Escuchando… responde con una frase completa' : 'Escuchando… di la forma correcta')
        : 'Mic apagado — pulsa 🎙️ o M';
      startRecognition();
    } else {
      $('answer-input').focus();
    }
    startTimer();
  };
  if (conv && speaking) {
    $('speak-status').textContent = '🔊 Escucha la pregunta…';
    speakThen(q.prompt.q, begin);
  } else {
    begin();
  }
}

// ---------- Timer ----------
function startTimer() {
  stopTimer();
  const ring = $('ring-fg'), bar = $('timer-bar');
  if (!settings.timer) {
    ring.style.strokeDashoffset = 0;
    bar.style.width = '100%';
    return;
  }
  timerEnd = performance.now() + settings.timer * 1000;
  const tick = () => {
    const left = timerEnd - performance.now();
    const frac = Math.max(0, left / (settings.timer * 1000));
    ring.style.strokeDashoffset = RING_LEN * (1 - frac);
    bar.style.width = frac * 100 + '%';
    const color = frac < 0.25 ? 'var(--bad)' : frac < 0.5 ? 'var(--warn)' : 'var(--accent)';
    ring.style.stroke = color;
    bar.style.background = color;
    if (left <= 0) {
      stopTimer();
      if (phase === 'question') {
        if (settings.style === 'conversation' && settings.mode === 'speak') finishResponse(true);
        else grade(null, 'timeout');
      }
      return;
    }
    timerHandle = requestAnimationFrame(tick);
  };
  timerHandle = requestAnimationFrame(tick);
}
function stopTimer() {
  if (timerHandle) cancelAnimationFrame(timerHandle);
  timerHandle = null;
}

// ---------- Speech recognition ----------
// In drill style each utterance is graded instantly. In conversation style everything
// said is accumulated (current.heardFinal + sessionFinal) and graded as one full
// response once the speaker goes quiet (RESPONSE_GRACE_MS) or the timer/Enter forces it.
const RESPONSE_GRACE_MS = 2000;
const MIN_RESPONSE_WORDS = 3;
let sessionFinal = '';
let graceHandle = null;

const heardAll = () => ((current?.heardFinal || '') + ' ' + sessionFinal).replace(/\s+/g, ' ').trim();

function clearGrace() {
  if (graceHandle) clearTimeout(graceHandle);
  graceHandle = null;
}

function startRecognition() {
  if (!SpeechRec || !micWanted || settings.mode !== 'speak' || phase !== 'question') return;
  if (recActive) return;
  const conv = settings.style === 'conversation';
  sessionFinal = '';
  recognition = new SpeechRec();
  recognition.lang = settings.lang;
  recognition.interimResults = true;
  recognition.continuous = conv; // keep the mic open through mid-sentence pauses

  recognition.onstart = () => {
    recActive = true;
    $('mic-btn').classList.add('listening');
  };
  recognition.onresult = (e) => {
    let interim = '', final = '';
    for (const res of e.results) (res.isFinal ? (final += res[0].transcript + ' ') : (interim += res[0].transcript + ' '));
    sessionFinal = final;
    $('transcript').textContent = ((current?.heardFinal || '') + ' ' + final + interim).trim() || '…';
    if (phase !== 'question') return;
    if (conv) {
      // still talking → keep waiting; quiet after a final chunk → grade soon
      clearGrace();
      if (!interim.trim() && heardAll()) {
        graceHandle = setTimeout(() => finishResponse(false), RESPONSE_GRACE_MS);
      }
    } else if (final.trim()) {
      handleUtterance(final.trim());
    }
  };
  recognition.onerror = (e) => {
    recActive = false;
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') {
      micWanted = false;
      $('mic-btn').classList.remove('listening');
      $('speak-status').textContent = '🚫 No mic available — allow microphone access, or press ⌨️ for writing mode.';
    }
  };
  recognition.onend = () => {
    recActive = false;
    $('mic-btn').classList.remove('listening');
    if (current) current.heardFinal = heardAll();
    sessionFinal = '';
    if (phase !== 'question' || !micWanted || settings.mode !== 'speak') return;
    if (conv && current?.heardFinal) {
      // the engine decided the speaker is done — grade the full response
      clearGrace();
      finishResponse(false);
    } else {
      setTimeout(() => startRecognition(), 150); // silence/no-speech: keep listening
    }
  };
  try { recognition.start(); } catch { /* already started */ }
}

function stopRecognition() {
  clearGrace();
  if (recognition) {
    recognition.onend = null;
    try { recognition.stop(); } catch {}
  }
  if (current) current.heardFinal = heardAll();
  sessionFinal = '';
  recActive = false;
  $('mic-btn').classList.remove('listening');
}

// Drill style: grade each utterance as it lands.
function handleUtterance(text) {
  const m = matchAnswer(text, current.answer);
  if (m === 'exact') {
    grade(text, 'correct');
  } else if (m === 'accent') {
    // Right letters, wrong stress (e.g. "hablo" vs "habló") — let them retry until the timer runs out.
    current.warned = true;
    $('speak-status').textContent = `⚠️ Casi — cuidado con el acento. Escuché: “${text.trim()}”`;
    flash('warn');
  } else {
    $('speak-status').textContent = `Escuché: “${text.trim()}” — sigue intentando…`;
  }
}

// Conversation style: grade the accumulated full response.
// force=true (timer/Enter) must resolve to a verdict; force=false may nudge and keep listening.
function finishResponse(force) {
  if (phase !== 'question') return;
  const text = heardAll();
  if (!text) {
    if (force) grade(null, 'timeout');
    return;
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  const m = matchAnswer(text, current.answer);

  if (m === 'exact' && words >= MIN_RESPONSE_WORDS) { grade(text, 'correct'); return; }

  if (force) {
    if (m === 'exact') grade(text, 'short');
    else grade(text, m === 'accent' ? 'almost' : 'timeout');
    return;
  }
  if (m === 'exact') {
    $('speak-status').textContent = '✓ Verbo correcto — ahora dilo en una frase completa…';
    flash('warn');
  } else if (m === 'accent') {
    current.warned = true;
    $('speak-status').textContent = `⚠️ Casi — cuidado con el acento. Escuché: “${text}”`;
    flash('warn');
  } else if (words >= MIN_RESPONSE_WORDS) {
    // a full response without the target conjugation — that's the verdict
    grade(text, 'wrong');
    return;
  } else {
    $('speak-status').textContent = `Escuché: “${text}” — sigue…`;
  }
  startRecognition(); // keep listening so they can extend or retry
}

// ---------- Text-to-speech ----------
const spanishVoices = () =>
  (window.speechSynthesis?.getVoices() || [])
    .filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('es'));

// "Natural"-sounding voices first (names vary per OS/browser), then Google's, then the rest.
const voiceRank = (v) =>
  /natural|neural|premium|enhanced|siri/i.test(v.name) ? 0 : /google/i.test(v.name) ? 1 : 2;

function pickVoice() {
  const voices = spanishVoices();
  if (settings.voice) {
    const chosen = voices.find((v) => v.name === settings.voice);
    if (chosen) return chosen;
  }
  const sameAccent = voices.filter((v) => v.lang.replace('_', '-').startsWith(settings.lang));
  return (sameAccent.length ? sameAccent : voices).sort((a, b) => voiceRank(a) - voiceRank(b))[0];
}

function populateVoices() {
  const sel = $('voice-select');
  if (!sel) return;
  const voices = [...spanishVoices()].sort((a, b) => voiceRank(a) - voiceRank(b));
  sel.innerHTML = '<option value="">Auto (best available voice)</option>';
  for (const v of voices) {
    const opt = document.createElement('option');
    opt.value = v.name;
    opt.textContent = `${v.name} (${v.lang.replace('_', '-')})`;
    sel.appendChild(opt);
  }
  sel.value = voices.some((v) => v.name === settings.voice) ? settings.voice : '';
}

function makeUtterance(text) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = settings.lang;
  const voice = pickVoice();
  if (voice) u.voice = voice;
  u.rate = 0.95;
  return u;
}

function speak(text) {
  if (!window.speechSynthesis) return;
  stopRecognition(); // don't let the mic hear the TTS
  speechSynthesis.cancel();
  speechSynthesis.speak(makeUtterance(text));
}

// Speak, then call done() — used to ask a question before opening the mic.
function speakThen(text, done) {
  if (!window.speechSynthesis) { done(); return; }
  stopRecognition();
  let called = false;
  const fin = () => { if (!called) { called = true; setTimeout(done, 200); } };
  const u = makeUtterance(text);
  u.onend = fin;
  u.onerror = fin;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  setTimeout(fin, Math.max(3500, text.length * 130)); // fallback if onend never fires
}

// ---------- Grading & feedback ----------
function flash(kind) {
  const card = $('question-card');
  card.classList.remove('flash-good', 'flash-bad', 'flash-warn');
  void card.offsetWidth;
  card.classList.add('flash-' + kind);
}

function grade(heardText, result) {
  if (phase !== 'question') return;
  phase = 'feedback';
  stopTimer();
  stopRecognition();

  const correct = result === 'correct';
  stats.total++;
  stats.perTense[current.tense].total++;
  if (correct) {
    stats.correct++;
    stats.perTense[current.tense].correct++;
    stats.streak++;
    stats.best = Math.max(stats.best, stats.streak);
    stats.times.push((performance.now() - current.shownAt) / 1000);
  } else {
    stats.streak = 0;
  }
  updateStats();

  const title = $('fb-title');
  if (correct) {
    title.textContent = '✓ ¡Correcto!';
    title.className = 'feedback-title good';
    flash('good');
  } else if (result === 'timeout') {
    title.textContent = current.warned ? '⚠️ Casi — era el acento' : '⏰ Se acabó el tiempo';
    title.className = 'feedback-title ' + (current.warned ? 'warn' : 'bad');
    flash(current.warned ? 'warn' : 'bad');
  } else if (result === 'almost') {
    title.textContent = '⚠️ Casi — cuidado con el acento';
    title.className = 'feedback-title warn';
    flash('warn');
  } else if (result === 'short') {
    title.textContent = '🟡 Verbo correcto — pero responde con una frase completa';
    title.className = 'feedback-title warn';
    flash('warn');
  } else {
    title.textContent = '✗ No exactamente';
    title.className = 'feedback-title bad';
    flash('bad');
  }

  const full = `${current.pronoun} ${current.answer}`;
  $('fb-answer').textContent = full;
  $('fb-heard').textContent = heardText && !correct ? `Escuché: “${heardText}”` : heardText && settings.mode === 'speak' ? `Escuché: “${heardText}”` : '';

  // show the whole paradigm when they missed it
  const table = $('conj-table');
  table.innerHTML = '';
  if (!correct) {
    const short = ['yo', 'tú', 'él/ella/ud.', 'nosotros', 'vosotros', 'ellos/uds.'];
    for (let p = 0; p < 6; p++) {
      if (p === 4 && !settings.vosotros) continue;
      const tr = document.createElement('tr');
      if (p === current.person) tr.className = 'hl';
      tr.innerHTML = `<td>${short[p]}</td><td>${conjugate(current.verb, current.tense, p)}</td>`;
      table.appendChild(tr);
    }
    speak(full);
  }

  // model answer, revealed and spoken on demand
  const sample = current.prompt?.sample;
  $('sample-wrap').classList.toggle('hidden', !sample);
  $('sample-btn').classList.remove('hidden');
  $('sample-text').classList.add('hidden');
  $('sample-text').textContent = sample || '';

  $('speak-ui').classList.add('hidden');
  $('write-ui').classList.add('hidden');
  $('skip-btn').classList.add('hidden');
  $('feedback').classList.remove('hidden');
  $('next-btn').focus();

  // drill keeps its rapid-fire pace; conversation waits so you can hear the example
  if (correct && settings.style !== 'conversation') {
    autoNextHandle = setTimeout(() => { if (phase === 'feedback') nextQuestion(); }, 1300);
  }
}

function submitWritten() {
  const val = $('answer-input').value.trim();
  if (!val || phase !== 'question') return;
  const m = matchAnswer(val, current.answer);
  if (settings.style === 'conversation' && m === 'exact' &&
      val.split(/\s+/).filter(Boolean).length < MIN_RESPONSE_WORDS) {
    $('write-status').textContent = '✓ Verbo correcto — ahora escríbelo en una frase completa…';
    flash('warn');
    return;
  }
  if (m === 'exact') grade(val, 'correct');
  else if (m === 'accent') grade(val, 'almost');
  else grade(val, 'wrong');
}

function updateStats() {
  $('stat-score').textContent = `${stats.correct}/${stats.total}`;
  $('stat-streak').textContent = stats.streak;
  $('stat-acc').textContent = stats.total ? Math.round((stats.correct / stats.total) * 100) + '%' : '–';
}

// ---------- Summary ----------
function showSummary() {
  stopTimer();
  stopRecognition();
  phase = 'summary';
  const avg = stats.times.length ? (stats.times.reduce((a, b) => a + b, 0) / stats.times.length).toFixed(1) + 's' : '–';
  $('summary-top').innerHTML = `
    <div><b>${stats.correct}/${stats.total}</b>correct</div>
    <div><b>${stats.total ? Math.round((stats.correct / stats.total) * 100) + '%' : '–'}</b>accuracy</div>
    <div><b>🔥 ${stats.best}</b>best streak</div>
    <div><b>${avg}</b>avg speed</div>`;
  const wrap = $('summary-tenses');
  wrap.innerHTML = '';
  for (const t of TENSES) {
    const s = stats.perTense[t.id];
    if (!s.total) continue;
    const pct = Math.round((s.correct / s.total) * 100);
    wrap.insertAdjacentHTML('beforeend', `
      <div class="tense-bar-row">
        <div class="tense-bar-label"><span>${t.label}</span><span>${s.correct}/${s.total} · ${pct}%</span></div>
        <div class="tense-bar-bg"><div class="tense-bar-fg" style="width:${pct}%;background:${t.color}"></div></div>
      </div>`);
  }
  $('summary-modal').classList.remove('hidden');
}

// ---------- Screen switching ----------
function startPractice() {
  if (!settings.tenses.length) return;
  resetStats();
  updateStats();
  usedPrompts = new Set();
  micWanted = true;
  $('setup-screen').classList.add('hidden');
  $('practice-screen').classList.remove('hidden');
  $('summary-modal').classList.add('hidden');
  $('mode-toggle').textContent = settings.mode === 'speak' ? '⌨️' : '🎙️';
  nextQuestion();
}

function backToSetup() {
  stopTimer();
  stopRecognition();
  phase = 'setup';
  $('summary-modal').classList.add('hidden');
  $('practice-screen').classList.add('hidden');
  $('setup-screen').classList.remove('hidden');
  buildSetup();
}

// ---------- Wiring ----------
buildSetup();
$('start-btn').onclick = startPractice;
$('back-btn').onclick = backToSetup;
$('end-btn').onclick = showSummary;
$('again-btn').onclick = startPractice;
$('setup-btn').onclick = backToSetup;
$('next-btn').onclick = () => nextQuestion();
$('skip-btn').onclick = () => { if (phase === 'question') grade(null, 'skip'); };
$('say-btn').onclick = () => speak(`${current.pronoun} ${current.answer}`);
$('sample-btn').onclick = () => {
  const sample = current?.prompt?.sample;
  if (!sample) return;
  if (autoNextHandle) clearTimeout(autoNextHandle); // don't advance while the example plays
  $('sample-btn').classList.add('hidden');
  $('sample-text').classList.remove('hidden');
  speak(sample);
};
$('hint-toggle').onclick = () => {
  $('q-hint').classList.remove('hidden');
  $('hint-toggle').classList.add('hidden');
};
$('replay-btn').onclick = () => {
  if (!current?.prompt) return;
  speakThen(current.prompt.q, () => {
    if (phase === 'question' && settings.mode === 'speak' && micWanted) startRecognition();
  });
};
$('submit-btn').onclick = submitWritten;

$('mic-btn').onclick = () => {
  micWanted = !micWanted;
  if (micWanted) {
    $('speak-status').textContent = 'Escuchando… di la forma correcta';
    startRecognition();
  } else {
    stopRecognition();
    $('speak-status').textContent = 'Mic apagado — pulsa 🎙️ o M';
  }
};

$('mode-toggle').onclick = () => {
  if (!SpeechRec && settings.mode === 'write') return;
  settings.mode = settings.mode === 'speak' ? 'write' : 'speak';
  saveSettings();
  $('mode-toggle').textContent = settings.mode === 'speak' ? '⌨️' : '🎙️';
  if (phase === 'question') nextQuestion();
};

for (const b of document.querySelectorAll('.accent-btn')) {
  b.onclick = () => {
    const inp = $('answer-input');
    inp.value += b.textContent;
    inp.focus();
  };
}

$('answer-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { e.preventDefault(); submitWritten(); }
});

document.addEventListener('keydown', (e) => {
  if ($('practice-screen').classList.contains('hidden')) return;
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'Enter' && phase === 'feedback') { e.preventDefault(); nextQuestion(); }
  else if (e.key === 'Enter' && phase === 'question' && settings.mode === 'speak' && settings.style === 'conversation') {
    e.preventDefault();
    stopRecognition(); // fold anything in-flight into heardFinal
    finishResponse(true);
  }
  else if ((e.key === 't' || e.key === 'T') && !$('hint-toggle').classList.contains('hidden')) $('hint-toggle').click();
  else if ((e.key === 'm' || e.key === 'M') && settings.mode === 'speak') $('mic-btn').click();
  else if (e.key === 'Escape') showSummary();
});

// voices load async in Chrome — refresh the picker when they arrive
window.speechSynthesis?.getVoices();
window.speechSynthesis?.addEventListener?.('voiceschanged', populateVoices);
