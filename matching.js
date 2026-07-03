// Answer matching: compares what was said/typed against the target conjugation.

export const norm = (s) =>
  ' ' + s.toLowerCase().replace(/[¿?¡!.,;:'"«»]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';

// Strips written accents from vowels only — ñ is a distinct letter, not an accented n.
const ACCENTS = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' };
export const deaccent = (s) => s.replace(/[áéíóúü]/g, (c) => ACCENTS[c]);

// 'exact'  — the conjugated form (incl. multi-word like "he hablado") appears in the text
// 'accent' — right letters, wrong/missing accent (e.g. "hablo" vs "habló")
// 'none'   — no match
export function matchAnswer(text, answer) {
  const t = norm(text);
  const a = norm(answer).trim();
  if (t.includes(' ' + a + ' ')) return 'exact';
  if (deaccent(t).includes(' ' + deaccent(a) + ' ')) return 'accent';
  return 'none';
}
