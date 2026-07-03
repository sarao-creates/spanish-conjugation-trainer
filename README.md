# 🎙️ Conjuga — Spanish conjugation speaking trainer

Drill Spanish verb conjugations **out loud, under time pressure**, the way you need them in a real
conversation. The app shows a verb + pronoun + tense (with an English meaning hint), you say the
conjugated form into your microphone, and it grades you instantly.

## Run it

Any static file server works. From this folder:

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

**Use Chrome, Edge, or Safari** — speaking mode relies on the browser's built-in speech
recognition (Web Speech API), which Firefox doesn't support. It must run on `localhost` or
HTTPS for the microphone to work. Writing mode works in any browser.

## How it works

- **Tenses** — multi-select: presente, pretérito, imperfecto, futuro, condicional, perfecto.
  Pretérito + imperfecto + futuro are pre-selected.
- **Two styles**:
  - **🎯 Drill** — rapid-fire verb + pronoun + tense, you produce the conjugated form.
  - **💬 Conversation** — the app asks you a real question out loud ("¿Qué hiciste el fin de
    semana pasado?") and listens to your **whole response**: it keeps the mic open while you
    talk, waits ~2s after you stop (or press Enter when done), then grades the full sentence.
    A bare verb isn't enough — you're nudged to say a complete sentence (3+ words) containing
    the target conjugation. The English translation is hidden behind a "Show translation"
    click (or press T). 72 questions across all six tenses; press 🔊 to replay the question.
- **Voice picker** — choose any Spanish TTS voice installed in your browser/OS (Setup →
  Voice & accent), with a 🔊 test button. "Auto" prefers natural/neural voices when available.
- **Speaking mode** — the mic listens automatically. Say the conjugated form (a full short
  sentence like "yo hablé" also counts). Correct answers auto-advance; misses show the full
  conjugation table and pronounce the correct answer out loud.
- **Accent-aware grading** — saying *hablo* when the answer is *habló* is flagged "casi — cuidado
  con el acento" and you get to retry until the timer runs out. Stress placement is exactly what
  distinguishes present from preterite, so it's graded strictly.
- **Timer** — off / 15s / 10s / 5s per question. This is the "real-time conversation" pressure;
  start at 15s and work down to 5s.
- **Verbs** — ~40 high-frequency verbs; filter to regular-only or irregular-only. Irregulars
  include boot verbs (pienso, pido, duermo), irregular preterites (tuve, hice, fui…), future
  stems (tendré, podré…), and irregular participles (hecho, visto, escrito…).
- **Writing mode** — type instead of speak, with accent buttons (á é í ó ú ñ). Accent-less
  answers count as "almost".
- **Session summary** — accuracy per tense, best streak, and average answer speed.

Keyboard: **Enter** next/submit · **M** mic on/off · **Esc** end session.

## Files

- `verbs.js` — verb database (add verbs here; regular verbs need only `inf` + `eng`)
- `conjugator.js` — conjugation engine + English hint builder
- `prompts.js` — conversation question bank (add questions here; each targets one verb/tense/person)
- `matching.js` — answer grading (accent-aware)
- `app.js` — UI, speech recognition, timer, stats
