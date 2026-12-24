const ROOT = '', VERSION = 'b0cb5d7dd6';
/* the Ladder sites, for the subject menu in the top bar */
const SUBJECTS = [
  { id: 'math', url: 'https://rendyhn.github.io/math-ladder/', name: 'Math Ladder', sub: 'Matematika', logo: "<svg class=\"subj-logo\" viewBox='0 0 64 64' aria-hidden=\"true\"><rect x='1' y='1' width='62' height='62' rx='14' fill='#141B2B' stroke='#FFFFFF' stroke-opacity='0.14' stroke-width='2'/><path d='M21 12.5V29.5M12.5 21H29.5' stroke='#FB8B52' stroke-width='4.4' stroke-linecap='round'/><path d='M34.5 21H51.5' stroke='#34CDB8' stroke-width='4.4' stroke-linecap='round'/><path d='M15 37L27 49M27 37L15 49' stroke='#A9B2FF' stroke-width='4.4' stroke-linecap='round'/><path d='M34.5 43H51.5' stroke='#F58BB0' stroke-width='4.4' stroke-linecap='round'/><circle cx='43' cy='35.5' r='2.7' fill='#F58BB0'/><circle cx='43' cy='50.5' r='2.7' fill='#F58BB0'/></svg>" },
  { id: 'physics', url: 'https://rendyhn.github.io/physics-ladder/', name: 'Physics Ladder', sub: 'Fisika', logo: "<svg class=\"subj-logo\" viewBox='0 0 64 64' aria-hidden=\"true\"><rect x='1' y='1' width='62' height='62' rx='14' fill='#141B2B' stroke='#FFFFFF' stroke-opacity='0.14' stroke-width='2'/><ellipse cx='32' cy='32' rx='23' ry='8.6' fill='none' stroke='#34CDB8' stroke-width='3'/><ellipse cx='32' cy='32' rx='23' ry='8.6' fill='none' stroke='#A9B2FF' stroke-width='3' transform='rotate(60 32 32)'/><ellipse cx='32' cy='32' rx='23' ry='8.6' fill='none' stroke='#F58BB0' stroke-width='3' transform='rotate(-60 32 32)'/><circle cx='32' cy='32' r='5.6' fill='#FB8B52'/><circle cx='55' cy='32' r='3.2' fill='#FFFFFF'/></svg>" },
  { id: 'chem', url: 'https://rendyhn.github.io/chem-ladder/', name: 'Chem Ladder', sub: 'Kimia', logo: "<svg class=\"subj-logo\" viewBox=\"0 0 64 64\" aria-hidden=\"true\"><rect x=\"1\" y=\"1\" width=\"62\" height=\"62\" rx=\"14\" fill=\"#141B2B\" stroke=\"#FFFFFF\" stroke-opacity=\"0.14\" stroke-width=\"2\"/><defs><clipPath id=\"fl-h-s\"><path d=\"M28 12H36V26L49 47Q51 51 46 51H18Q13 51 15 47L28 26Z\"/></clipPath></defs><g clip-path=\"url(#fl-h-s)\"><rect x=\"10\" y=\"34\" width=\"44\" height=\"4.5\" fill=\"#F58BB0\"/><rect x=\"10\" y=\"38.5\" width=\"44\" height=\"4.5\" fill=\"#A9B2FF\"/><rect x=\"10\" y=\"43\" width=\"44\" height=\"4.5\" fill=\"#34CDB8\"/><rect x=\"10\" y=\"47.5\" width=\"44\" height=\"5\" fill=\"#FB8B52\"/></g><circle cx=\"31\" cy=\"29.5\" r=\"1.9\" fill=\"#FFFFFF\"/><circle cx=\"33.4\" cy=\"23.5\" r=\"1.4\" fill=\"#FFFFFF\" fill-opacity=\"0.8\"/><circle cx=\"30.6\" cy=\"18.5\" r=\"1.1\" fill=\"#FFFFFF\" fill-opacity=\"0.6\"/><path d=\"M28 12H36V26L49 47Q51 51 46 51H18Q13 51 15 47L28 26Z\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M25 12H39\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>" },
  { id: 'geo', url: 'https://rendyhn.github.io/geography-ladder/', name: 'Geography Ladder', sub: 'Geografi', logo: "<svg class=\"subj-logo\" viewBox='0 0 64 64' aria-hidden=\"true\"><rect x='1' y='1' width='62' height='62' rx='14' fill='#141B2B' stroke='#FFFFFF' stroke-opacity='0.14' stroke-width='2'/><defs><clipPath id='gl-h'><circle cx='32' cy='32' r='21'/></clipPath></defs><circle cx='32' cy='32' r='21' fill='#2C6DB0'/><g clip-path='url(#gl-h)'><path d='M13 17C18 13 25 13 27 17C29 21 24 24 25 29C26 34 22 38 18 36C14 34 16 28 12 25Z' fill='#6CC070'/><path d='M36 22C40 19 47 20 50 25C53 30 50 34 46 33C42 32 43 37 45 41C47 46 42 50 38 47C34 44 37 38 35 34C33 30 33 25 36 22Z' fill='#6CC070'/><g stroke-width='2' stroke-linecap='round'><path d='M8 18.5H56' stroke='#F58BB0'/><path d='M8 27.5H56' stroke='#A9B2FF'/><path d='M8 36.5H56' stroke='#34CDB8'/><path d='M8 45.5H56' stroke='#FB8B52'/></g><ellipse cx='32' cy='32' rx='9.5' ry='21' fill='none' stroke='#FFFFFF' stroke-opacity='0.7' stroke-width='1.6'/></g><circle cx='32' cy='32' r='21' fill='none' stroke='#FFFFFF' stroke-width='3'/></svg>" },
  { id: 'mandarin', url: 'https://rendyhn.github.io/mandarin-ladder/', name: 'Mandarin Ladder', sub: 'Bahasa Mandarin', logo: "<svg class=\"subj-logo\" viewBox='0 0 64 64' aria-hidden=\"true\"><rect x='1' y='1' width='62' height='62' rx='14' fill='#141B2B' stroke='#FFFFFF' stroke-opacity='0.14' stroke-width='2'/><g fill='none' stroke-width='4.4' stroke-linecap='round' stroke-linejoin='round'><path d='M16 22V42' stroke='#34CDB8'/><path d='M16 22H48V42' stroke='#A9B2FF'/><path d='M16 42H48' stroke='#F58BB0'/><path d='M32 10V54' stroke='#FB8B52'/></g></svg>" },
  { id: 'korean', url: 'https://rendyhn.github.io/korean-ladder/', name: 'Korean Ladder', sub: 'Bahasa Korea', logo: "<svg class=\"subj-logo\" viewBox='0 0 64 64' aria-hidden=\"true\"><rect x='1' y='1' width='62' height='62' rx='14' fill='#141B2B' stroke='#FFFFFF' stroke-opacity='0.14' stroke-width='2'/><g fill='none' stroke-width='4.4' stroke-linecap='round' stroke-linejoin='round'><path d='M20 12.5H29' stroke='#FB8B52'/><path d='M13 20.5H36' stroke='#FB8B52'/><circle cx='24.5' cy='31' r='6.2' stroke='#34CDB8'/><path d='M45 11V41M45 25.5H53' stroke='#A9B2FF'/><path d='M18 44V53H48' stroke='#F58BB0'/></g></svg>" }
];
const SUBJECT = 'korean';

/* Korean Ladder: the language engine. Hangeul composition, standard pronunciation (표준 발음법), Revised Romanization,
   verb and adjective conjugation, and an analyser that finds the dictionary words behind an inflected form.
   Used by the site and by the content checks (node build.js --check). No DOM in here. */
'use strict';
const JL = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], JV = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'], JT = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const isSyl = c => c >= '가' && c <= '힣';
const dec = c => { const n = c.charCodeAt(0) - 0xAC00; return [JL[Math.floor(n / 588)], JV[Math.floor(n % 588 / 28)], JT[n % 28]]; };
const com = (l, v, t = '') => String.fromCharCode(0xAC00 + JL.indexOf(l) * 588 + JV.indexOf(v) * 28 + JT.indexOf(t));
const lastT = s => { const c = s[s.length - 1]; return c && isSyl(c) ? dec(c)[2] : null; };
/* the number of syllables of a digit string etc. is not our business: only Hangeul counts */
const hasBatchim = s => { const t = lastT(s); return t === null ? /[013678lmnLMNR]$/.test(s) : t !== ''; };
const withT = (c, t) => { const [l, v] = dec(c); return com(l, v, t); };

/* ---------------- pronunciation ---------------- */
const NEU = { 'ㄱ': 'ㄱ', 'ㄲ': 'ㄱ', 'ㅋ': 'ㄱ', 'ㄳ': 'ㄱ', 'ㄺ': 'ㄱ', 'ㄴ': 'ㄴ', 'ㄵ': 'ㄴ', 'ㄶ': 'ㄴ', 'ㄷ': 'ㄷ', 'ㅌ': 'ㄷ', 'ㅅ': 'ㄷ', 'ㅆ': 'ㄷ', 'ㅈ': 'ㄷ', 'ㅊ': 'ㄷ', 'ㅎ': 'ㄷ', 'ㄹ': 'ㄹ', 'ㄼ': 'ㄹ', 'ㄽ': 'ㄹ', 'ㄾ': 'ㄹ', 'ㅀ': 'ㄹ', 'ㅁ': 'ㅁ', 'ㄻ': 'ㅁ', 'ㅂ': 'ㅂ', 'ㅍ': 'ㅂ', 'ㅄ': 'ㅂ', 'ㄿ': 'ㅂ', 'ㅇ': 'ㅇ' };
const SPLIT = { 'ㄳ': ['ㄱ', 'ㅆ'], 'ㄵ': ['ㄴ', 'ㅈ'], 'ㄶ': ['', 'ㄴ'], 'ㄺ': ['ㄹ', 'ㄱ'], 'ㄻ': ['ㄹ', 'ㅁ'], 'ㄼ': ['ㄹ', 'ㅂ'], 'ㄽ': ['ㄹ', 'ㅆ'], 'ㄾ': ['ㄹ', 'ㅌ'], 'ㄿ': ['ㄹ', 'ㅍ'], 'ㅀ': ['', 'ㄹ'], 'ㅄ': ['ㅂ', 'ㅆ'] };
const TENSE = { 'ㄱ': 'ㄲ', 'ㄷ': 'ㄸ', 'ㅂ': 'ㅃ', 'ㅅ': 'ㅆ', 'ㅈ': 'ㅉ' }, ASP = { 'ㄱ': 'ㅋ', 'ㄷ': 'ㅌ', 'ㅂ': 'ㅍ', 'ㅈ': 'ㅊ' }, NAS = { 'ㄱ': 'ㅇ', 'ㄷ': 'ㄴ', 'ㅂ': 'ㅁ' };
/* sound of one run of syllables without spaces. o.stem: how many first syllables are a verb/adjective stem (신다 → [신따]);
   o.tense === false leaves out the tensing (Revised Romanization does not write it) */
function soundRun(run, o = {}) {
  const a = [...run].map(dec), tense = o.tense !== false;
  for (let i = 0; i < a.length; i++) {
    let [l, v, t] = a[i];
    if (v === 'ㅢ' && l !== 'ㅇ') v = 'ㅣ';
    if (/[ㅈㅉㅊ]/.test(l) && v === 'ㅕ') v = 'ㅓ';
    const n = a[i + 1];
    if (!n) { t = t && NEU[t]; a[i] = [l, v, t]; continue; }
    const nl = n[0], nv = n[1], stem = o.stem === i + 1;
    if (nl === 'ㅇ') {
      if ((t === 'ㄷ' || t === 'ㅌ' || t === 'ㄾ') && (nv === 'ㅣ' || nv === 'ㅕ' && t !== 'ㄷ')) { n[0] = t === 'ㄷ' ? 'ㅈ' : 'ㅊ'; t = t === 'ㄾ' ? 'ㄹ' : ''; }
      else if (t === 'ㅎ') t = '';
      else if (SPLIT[t]) [t, n[0]] = SPLIT[t];
      else if (t && t !== 'ㅇ') { n[0] = t; t = ''; }
      if (/[ㅈㅉㅊ]/.test(n[0]) && nv === 'ㅕ') n[1] = 'ㅓ';
    } else if (nl === 'ㅎ' && t && !/[ㄴㄹㅁㅇㅀㄶㅎㄻ]/.test(t)) {
      if (t === 'ㄷ' && nv === 'ㅣ' || t === 'ㄷ' && nv === 'ㅕ') { n[0] = 'ㅊ'; t = ''; }
      else if (t === 'ㄺ') { t = 'ㄹ'; n[0] = 'ㅋ'; } else if (t === 'ㄼ') { t = 'ㄹ'; n[0] = 'ㅍ'; } else if (t === 'ㄵ') { t = 'ㄴ'; n[0] = 'ㅊ'; } else if (t === 'ㅈ') { t = ''; n[0] = 'ㅊ'; }
      else { n[0] = ASP[NEU[t]]; t = ''; }
      if (n[0] === 'ㅊ' && nv === 'ㅕ') n[1] = 'ㅓ';
    } else if (/[ㅎㄶㅀ]/.test(t) && t) {
      const rest = t === 'ㄶ' ? 'ㄴ' : t === 'ㅀ' ? 'ㄹ' : '';
      if (ASP[nl] && nl !== 'ㅂ') { n[0] = ASP[nl]; t = rest; }
      else if (nl === 'ㅅ') { n[0] = 'ㅆ'; t = rest; }
      else if (nl === 'ㄴ') { t = t === 'ㅀ' ? 'ㄹ' : 'ㄴ'; if (t === 'ㄹ') n[0] = 'ㄹ'; }
      else t = NEU[t];
    } else if (t) {
      const obs = /[ㄱㄷㅂ]/;
      let r = NEU[t];
      if (t === 'ㄺ' && nl === 'ㄱ' && (stem || o.stem == null && /[게고기거]/.test(run[i + 1]))) r = 'ㄹ';
      if (t === 'ㄼ' && run[i] === '밟') r = 'ㅂ';
      const hard = obs.test(r) || /[ㄺㄼㄾ]/.test(t) || stem && /[ㄴㄵㅁㄻ]/.test(t) && nl !== 'ㅂ';
      if (hard && TENSE[nl] && tense) n[0] = TENSE[nl];
      if (obs.test(r) && /[ㄴㅁ]/.test(nl)) r = NAS[r];
      else if (nl === 'ㄹ') {
        if (r === 'ㄴ' || r === 'ㄹ') r = 'ㄹ'; else { n[0] = 'ㄴ'; if (NAS[r]) r = NAS[r]; }
      } else if (nl === 'ㄴ' && r === 'ㄹ') n[0] = 'ㄹ';
      t = r;
    }
    a[i] = [l, v, t];
  }
  return a.map(x => com(...x)).join('');
}
/* PRON: word → its dictionary pronunciation, only where the rules above give something else (꽃잎 → 꼰닙, 발전 → 발쩐) */
const PRON = new Map();
let maxPron = 0;
function setPron(h, p) { PRON.set(h, p); maxPron = Math.max(maxPron, h.length); }
function soundWord(w, o = {}) {
  for (let n = Math.min(maxPron, w.length); n > 1; n--) {
    const h = w.slice(0, n), p = PRON.get(h);
    if (!p || o.tense === false && untense(p) === untense(soundRun(h))) continue;
    // keep the written final consonant, so that a particle links to it: 꽃잎이 → 꼰니피
    const tail = w.slice(n); if (!tail) return p;
    const t = lastT(h);
    return soundRun(p.slice(0, -1) + withT(p[p.length - 1], t) + tail, o);
  }
  return soundRun(w, o);
}
const untense = s => [...s].map(c => { if (!isSyl(c)) return c; const [l, v, t] = dec(c), i = Object.values(TENSE).indexOf(l); return com(i < 0 ? l : Object.keys(TENSE)[i], v, t); }).join('');
/* verb stems that end in ㄴ or ㅁ tense the ending after them: 신고 [신꼬], 앉지 [안찌], but not a noun such as 감기 or 신고 (report) */
function nasalStem(m) {
  const k = [...m].findIndex((c, i) => i < m.length - 1 && /[ㄴㄵㅁㄻ]/.test(dec(c)[2] || '-') && /^(고|지|게|다|던|습|거|든)/.test(m.slice(i + 1)));
  if (k < 0) return 0;
  const es = LEX.byStem.get(jamo(m.slice(0, k + 1)));
  if (!es || !es.some(e => e.kind === 's') || LEX.nouns.has(m.slice(0, k + 2)) || LEX.nouns.has(m)) return 0;
  return k + 1;
}
/* a whole sentence, word by word; 할 거예요 / 갈 수 → tensed after the -(으)ㄹ ending */
function sound(text, o = {}) {
  let prev = '';
  return text.replace(/[가-힣]+|[^가-힣]+/g, m => {
    if (!isSyl(m[0])) { if (!/^ $/.test(m)) prev = ''; return m; }
    let s = m;
    if (prev && lastT(prev) === 'ㄹ' && o.tense !== false && /^(거|것|게|건|걸|겁|수|줄|데|적|바)/.test(m) && !/^(거의|거기|거리|수업|수도|게임|건물|건강|데이|바로|바다|바람|바지|적어|적극)/.test(m)) { const [l, v, t] = dec(m[0]); s = com(TENSE[l] || l, v, t) + m.slice(1); }
    prev = m;
    const st = o.tense === false ? 0 : nasalStem(m);
    return st ? soundRun(s, { ...o, stem: st }) : soundWord(s, o);
  });
}

/* ---------------- Revised Romanization (of the sound, without tensing) ---------------- */
const RL = { 'ㄱ': 'g', 'ㄲ': 'kk', 'ㄴ': 'n', 'ㄷ': 'd', 'ㄸ': 'tt', 'ㄹ': 'r', 'ㅁ': 'm', 'ㅂ': 'b', 'ㅃ': 'pp', 'ㅅ': 's', 'ㅆ': 'ss', 'ㅇ': '', 'ㅈ': 'j', 'ㅉ': 'jj', 'ㅊ': 'ch', 'ㅋ': 'k', 'ㅌ': 't', 'ㅍ': 'p', 'ㅎ': 'h' };
const RV = { 'ㅏ': 'a', 'ㅐ': 'ae', 'ㅑ': 'ya', 'ㅒ': 'yae', 'ㅓ': 'eo', 'ㅔ': 'e', 'ㅕ': 'yeo', 'ㅖ': 'ye', 'ㅗ': 'o', 'ㅘ': 'wa', 'ㅙ': 'wae', 'ㅚ': 'oe', 'ㅛ': 'yo', 'ㅜ': 'u', 'ㅝ': 'wo', 'ㅞ': 'we', 'ㅟ': 'wi', 'ㅠ': 'yu', 'ㅡ': 'eu', 'ㅢ': 'ui', 'ㅣ': 'i' };
const RT = { '': '', 'ㄱ': 'k', 'ㄴ': 'n', 'ㄷ': 't', 'ㄹ': 'l', 'ㅁ': 'm', 'ㅂ': 'p', 'ㅇ': 'ng' };
function roman(text) {
  const src = text.replace(/[가-힣]+/g, m => sound(m, { tense: false }));
  let out = '', pt = '';
  // 희 is written hui although it sounds [히]: read the vowel from the original
  const orig = [...text];
  [...src].forEach((c, i) => {
    if (!isSyl(c)) { out += c; pt = ''; return; }
    const [l, v, t] = dec(c), ov = orig[i] && isSyl(orig[i]) && dec(orig[i])[1] === 'ㅢ' ? 'ㅢ' : v;
    out += (l === 'ㄹ' && pt === 'ㄹ' ? 'l' : RL[l]) + RV[ov] + RT[t]; pt = t;
  });
  return out;
}

/* ---------------- conjugation ---------------- */
/* a predicate is described by its dictionary form and an irregular class: '', 'ㅂ', 'ㄷ', 'ㅅ', 'ㅎ', '르', '러', '우' (ㄹ and ㅡ stems follow from the form) */
const BRIGHT = /[ㅏㅑㅗ]/;
/* stems(d, irr) → { s: 먹, a: 먹어, eu: 먹으 }; the shortest usual contraction (봐, 줘, 해) */
function stems(d, irr = '') {
  const s = d.replace(/다$/, ''), c = s[s.length - 1], head = s.slice(0, -1);
  if (!c || !isSyl(c)) return { s, a: s, eu: s };
  const [l, v, t] = dec(c), pv = head && isSyl(head[head.length - 1]) ? dec(head[head.length - 1])[1] : '';
  if (/^(이|아니)$/.test(s)) return { s, a: s + '어', eu: s, cop: true };
  if (c === '하' && irr !== '-') return { s, a: head + '해', eu: s };
  if (/(^|[^가-힣])(그|이|저|요|고|조)러$/.test(s)) return { s, a: head + '래', eu: s };
  if (/어쩌$/.test(s)) return { s, a: head + '째', eu: s };
  if (/머물$/.test(s)) return { s, a: s + '러', eu: s, l: head + '무' };
  if (irr === 'ㅂ') { const h2 = head + com(l, v), w = (s === '돕' || s === '곱') ? '와' : '워'; return { s, a: h2 + w, eu: h2 + '우' }; }
  if (irr === 'ㄷ') { const h2 = head + com(l, v, 'ㄹ'); return { s, a: h2 + (BRIGHT.test(v) ? '아' : '어'), eu: h2 + '으' }; }
  if (irr === 'ㅅ') { const h2 = head + com(l, v); return { s, a: h2 + (BRIGHT.test(v) ? '아' : '어'), eu: h2 + '으' }; }
  if (irr === 'ㅎ') { const av = v === 'ㅑ' ? 'ㅒ' : v === 'ㅕ' ? 'ㅖ' : v === 'ㅓ' && !/(그|이|저|요|고|조|어떠)렇?$|어떻$/.test(s) ? 'ㅔ' : 'ㅐ'; return { s, a: head + com(l, av), eu: head + com(l, v) }; }
  if (irr === '르') { const p = head[head.length - 1], [pl, pvv] = dec(p); return { s, a: head.slice(0, -1) + com(pl, pvv, 'ㄹ') + (BRIGHT.test(pvv) ? '라' : '러'), eu: s }; }
  if (irr === '러') return { s, a: s + '러', eu: s };
  if (irr === '우') return { s, a: head + com(l, 'ㅓ'), eu: s };
  if (t === 'ㄹ') return { s, a: s + (BRIGHT.test(v) ? '아' : '어'), eu: s, l: head + com(l, v) };
  if (t) return { s, a: s + (BRIGHT.test(v) ? '아' : '어'), eu: s + '으' };
  const C = { 'ㅏ': 'ㅏ', 'ㅓ': 'ㅓ', 'ㅐ': 'ㅐ', 'ㅔ': 'ㅔ', 'ㅕ': 'ㅕ', 'ㅗ': 'ㅘ', 'ㅜ': 'ㅝ', 'ㅣ': 'ㅕ', 'ㅚ': 'ㅙ' };
  if (v === 'ㅡ') return { s, a: head + com(l, BRIGHT.test(pv) && !s.endsWith('뜨') ? 'ㅏ' : 'ㅓ'), eu: s };
  if (C[v]) return { s, a: head + com(l, C[v]), eu: s };
  return { s, a: s + '어', eu: s };   // 쉬다, 띄다, 희다 …
}
/* add a bare final consonant: 가 + ㅂ → 갑; 먹으 + ㄹ → 먹을 */
const addT = (s, t) => s.slice(0, -1) + withT(s[s.length - 1], t);
/* the common forms of a predicate. pos: 'v' action verb, 'a' adjective (있다/없다 behave like verbs before 는) */
function conjugate(d, irr, pos) {
  const x = stems(d, irr), s = x.s, last = s[s.length - 1];
  if (!last || !isSyl(last)) return null;
  const t = lastT(s), drop = x.l || null, eu = x.eu;       // drop: ㄹ stem before ㄴ, ㅂ, ㅅ
  const n0 = drop || s, ha = last === '하';
  const past = x.cop ? null : addT(x.a, 'ㅆ');
  const isIt = /있$|없$/.test(s), adj = pos === 'a' && !isIt;
  const F = {
    yo: x.cop ? (s === '이' ? '이에요/예요' : '아니에요') : x.a + '요',
    ban: x.cop ? s + '야' : x.a,
    da: (t && !drop ? s + '습' : addT(drop || s, 'ㅂ')) + '니다',
    past: x.cop ? (s === '이' ? '이었어요/였어요' : '아니었어요') : past + '어요',
    fut: addT(eu, 'ㄹ') + ' 거예요',
    se: (drop || eu) + '세요',
    go: s + '고', jiman: s + '지만', seo: x.cop ? s + '어서/' + (s === '이' ? '여서' : '아니라서') : x.a + '서',
    myeon: eu + '면', nikka: (drop || eu) + '니까',
    mod: adj || x.cop ? addT(drop || eu, 'ㄴ') : n0 + '는', modp: adj || x.cop ? null : addT(drop || eu, 'ㄴ'), modf: addT(eu, 'ㄹ'),
    neunde: adj || x.cop ? addT(drop || eu, 'ㄴ') + '데' : n0 + '는데',
    plain: adj || isIt || x.cop ? d : (t && !drop ? s + '는' : addT(drop || s, 'ㄴ')) + '다',
    neg: x.cop ? null : s + '지 않아요'
  };
  if (isIt) F.modp = null;
  return F;
}

/* ---------------- analyser: from a word in a sentence to dictionary words ---------------- */
const jamo = s => [...s].map(c => isSyl(c) ? dec(c).join('') : c).join('');
const PARTICLES = ('으로서는 로서는 이 가 은 는 을 를 도 만 에 의 와 과 로 으로 에서 에게 에게서 한테 한테서 께 께서 부터 까지 하고 이나 나 이랑 랑 보다 처럼 만큼 마다 밖에 조차 마저 이라도 라도 이야 야 이든 든 이든지 든지 이란 란 이라는 라는 이라고 라고 대로 뿐 '
  + '에는 에도 에만 에서는 에서도 에서만 에서의 에게는 에게도 한테는 한테도 께서는 께서도 께는 으로는 로는 으로도 로도 으로만 로만 으로서 로서 으로써 로써 으로부터 로부터 까지는 까지도 까지만 부터는 부터가 만은 만이 만을 만의 도의 와는 과는 와도 과도 와의 과의 보다는 보다도 처럼은 마다의 뿐만 뿐이 이며 며 요 이요 아 이여 여 따라 치고 치고는 커녕 은커녕 는커녕 이라면 라면 이라서 라서 이자 이고 고 '
  + '쯤 정도 들 들이 들은 들을 들도 들의 들과 들에게 들에게는 들에게도 들까지 들보다 들처럼 들만 들께 들이나 들로 들로부터 들에게서 들에 들에서 들한테 씩 씩은 에서부터 에서처럼 에서보다 에게까지 에까지 에서까지 에까지도 에서조차 에게만 만으로 만으로도 만으로는 만큼은 만큼이나 만큼도 만에 대로만 까지의 부터의 까지가 까지를 께서만 이라 라 이란다 인 일 이었던 였던 이던 이나마 나마 인들 엔 에선 에게선 한텐 으론 로선 으로선 론 과만 와만 하고는 하고도 끼리 끼리는 끼리만 네 네는 네가 네요 에야 이야말로 야말로 이라곤 라곤 이라고는 라고는 이라도 이라든가 라든가 이라든지 라든지 님 님이 님은 님을 님께 님께서 님도 님의 님과 님께서는 는요 은요 가요 이요 을요 를요 도요 만요 에요 에는요 에서요 부터요 까지요 한테요 에게요 째 째로 째에 째에는 째는 째다 에서나 에나 이면 에만은 뻘 뻘이 뻘인 으로의 로의').split(' ');
const PSET = new Set(PARTICLES);
/* the copula after a noun: 학생이에요, 가수예요, 학생입니다, 의사였어요 … */
const COPULA = /^(이에요|예요|이었[가-힣]*|였[가-힣]*|입니[다까]|인[가-힣]*|이[지다면니고며자네죠든더]?[가-힣]*|일[가-힣]*|임[가-힣]*|야|죠|지[요만]*|지만|다|다고[가-힣]*|라[가-힣]*|네요?|냐[가-힣]*|거든요?|든지|던|던가|세요?|십니까|시[가-힣]*|잖아요?|구나|군요?|니까?|면|며|고|ㄴ|ㄹ|겠[가-힣]*|래[가-힣]*|니만큼[가-힣]*|뻘[가-힣]*)$/;
/* what may follow each kind of stem, on jamo strings */
const E_ANY = 'ㄱㅗ|ㄱㅣ|ㄱㅓㄴ|ㄱㅔ|ㄱㅣ|ㄱㅓㄷ|ㄱㅓㄹ|ㄱㅓㄴ|ㄱㅜ|ㄱㅜㄴ|ㄱㅔㅆ|ㄱㅣㄹ|ㄱㅓ|ㅈㅣ|ㅈㅛ|ㅈㅏ|ㅈㅏㄴㅎ|ㄷㅏ|ㄷㅓ|ㄷㅗ|ㄷㅡ|ㄷㅐ|ㄷㅔ|ㄴㅡ|ㄴㅔ|ㄴㅣ|ㄴㅑ|ㅅㅡㅂㄴㅣ|ㅅㅓ|ㅅㅗ|ㄴㅏ|ㄴㅗ|ㅅㅔㅁ|ㄷㅚ|ㄹㅑ';
const LEX = { byStem: new Map(), nouns: new Map(), n: 0 };
function lexClear() { LEX.byStem.clear(); LEX.nouns.clear(); }
/* w: { h: headword, pos: 'n' | 'v' | 'a' | …, irr } */
function lexAdd(w) {
  const put = (m, k, v) => { const a = m.get(k); if (a) a.push(v); else m.set(k, [v]); };
  if (/^[vax]$/.test(w.pos) && /다$/.test(w.h)) {
    const x = stems(w.h, w.irr), add = (form, kind) => put(LEX.byStem, jamo(form), { w, kind });
    add(x.s, 's'); add(x.a, 'a'); if (x.eu !== x.s) add(x.eu, 'e'); if (x.l) add(x.l, 'l');
    if (x.cop) { add(x.s + '에', 'a'); add(x.s === '아니' ? '아녀' : '여', 'a'); }
    if (x.s.endsWith('하') && x.s.length > 1) { add(x.s.slice(0, -1) + '하여', 'a'); add(x.s.slice(0, -1) + '치', 'a'); }
    if (x.s === '말') add('마', 'a'); if (x.s.length > 1 && x.s.endsWith('시')) add(x.s.slice(0, -1) + '세', 'a'); if (x.s.endsWith('놓')) add(x.s.slice(0, -1) + '놔', 'a');
    const c = x.s[x.s.length - 1], [l, v, t] = isSyl(c) ? dec(c) : ['', '', ''], alt = { 'ㅗ': '아', 'ㅜ': '어', 'ㅣ': '어', 'ㅚ': '어', 'ㅐ': '어', 'ㅔ': '어', 'ㅕ': '어' }[v];
    if (!t && alt && !w.irr) add(x.s + alt, 'a');
  } else if (!/^-/.test(w.h)) put(LEX.nouns, w.h, w);
}
/* endings that start with a bare final consonant, after a vowel stem: ㄴ (간, 간다, 간데), ㄹ (갈, 갈게, 갈수록), ㅁ (감, 감으로써), ㅂ (갑니다, 갑시다) */
const E_N = 'ㄴ($|ㄷ|ㅈㅣ|ㅈㅡㄱ|ㄱㅏ|ㅣ|ㅏㅣ|ㅏ$|ㅇㅑ|ㅡㄴ|ㅔ|ㅑ|ㅗㄹㅏ)', E_L = 'ㄹ($|ㄱ|ㄲ|ㅈ|ㅅㅜㄹㅗㄱ|ㅅㅔㄹㅏ|ㄹㅐ|ㄹㅏㄱ|ㅉㅡㅁ|ㄹㅏㅊ|ㄹㅏㄴ|ㅃ|ㅁㅏㅇ|ㅁㅏㄴ|ㅌㅔ|ㄸㅐ|ㅂㅏ|ㄴㅡㄴㅈㅣ|ㄷㅡㅅ|ㅐ($|ㅇㅛ)|ㅕ($|ㄱㅗ|ㄴ|ㄷ|ㄹ|ㅁㅕㄴ|ㅇㅑ|ㅎ|ㅆ|ㅈㅏ|ㅅㅓ)|ㅓ($|ㄱㅏ|ㅇㅗ|ㄷㅏ)|ㅏ($|ㄱㅗ|ㄴ|ㄷㅗ|ㅁㅕㄴ|ㅅㅓ)|ㅣ($|ㄹㅏ|ㄴㅣ|ㅇㅣㄲㅏ))', E_M = 'ㅁ($|ㅇ|ㄷㅗ|ㄱㅘ|ㄹㅏ|ㅁㅏㄴ|ㅅㅔ|ㅈㅣㄱ|ㅕ|ㅡㄹㅗ|ㅂㅜㅌㅓ|ㅊㅓㄹㅓㅁ)';
const RE_E = new RegExp(`^(${E_N}|${E_L}|${E_M}|ㅅㅣ|ㅅㅔ|ㅅㅕ|ㅅㅣㅂ|ㅂㅅㅣ|ㄴㅏ$|ㅇㅗ$|ㅇㅗㄴㅣ)`), RE_S = new RegExp(`^(${E_ANY}|${E_N}|${E_L}|${E_M}|ㅂㄴㅣ|ㅂㅅㅣ|ㅅㅣ|ㅅㅔ|ㅅㅕ|ㅇㅗ$|ㅇㅛ$|ㅆ)`), RE_L = new RegExp(`^(${E_N}|${E_L}|ㅂㄴㅣ|ㅂㅅㅣ|ㅅㅣ|ㅅㅔ|ㅅㅕ|ㅇㅗ$)`);
const AFTER = {
  s: r => r === '' || RE_S.test(r),
  a: r => r === '' || /^(ㅆ|ㅇㅛ|ㅅㅓ|ㄷㅗ|ㅇㅑ|ㄹㅏ|ㄷㅏ|ㅈㅣ|ㅈㅜ|ㅂㅗ|ㅇㅣㅆ|ㄴㅏㅣㄷ)/.test(r) || /^(ㄷㅡㄹ|ㄴㅐ|ㄱㅏ|ㅇㅗ|ㅂㅓㄹ|ㄴㅗㅎ|ㄷㅜ|ㅎㅏ|ㅎㅐ|ㅈㅕ|ㅈㅣㄴ)/.test(r),
  e: r => RE_E.test(r),
  l: r => RE_L.test(r)
};
const PCOP = /^(까지|부터|에서|만|보다|처럼|한테|께|에게|뿐|때문|밖에|이랑|랑|하고|같이|대로|만큼)(이|예요|이에요|입니다|이었|였|이고|이다|이라|는|도|은|의|만)/;
const CONTR = { 이건: '이거', 그건: '그거', 저건: '저거', 이게: '이거', 그게: '그거', 저게: '저거', 이걸: '이거', 그걸: '그거', 저걸: '저거', 뭘: '뭐', 뭔: '뭐', 뭐가: '뭐', 뭡니까: '뭐', 건: '거', 걸: '거', 게: '거', 누가: '누구', 누굴: '누구', 누군가: '누구', 누군데요: '누구', 누군데: '누구', 제가: '저', 내가: '나', 네가: '너', 전: '저', 난: '나', 넌: '너', 절: '저', 날: '나', 널: '너', 여긴: '여기', 거긴: '거기', 저긴: '저기', 어어딜: '어디', 어디서: '어디', 어디선가: '어디', 어디엔가: '어디', 뭔지: '뭐', 뭔지도: '뭐', 뭔가: '뭐', 뭔데: '뭐', 뭐래요: '뭐', 그겁니다: '그거', 이겁니다: '이거', 텐데요: '텐데', 테니까: '텐데', 테니까요: '텐데', 테니: '텐데', 테지만: '텐데', 뿐만: '뿐', 어떡해: '어떡하다', 할쯤: '하다', 안녕하십니까: '안녕' };
const NATIVE = /^(열|스물|서른|마흔|쉰|예순|일흔|여든|아흔)(하나|한|둘|두|셋|세|넷|네|다섯|여섯|일곱|여덟|아홉)/, SINO = /^[영공일이삼사오육칠팔구십백천만억조여]{2,}/;
/* people of the lessons: not words of the dictionary */
const PEOPLE = /^(지훈|서연|민수|수진|김민수|박수진|리나|마이클|유미|흐엉|미셸|윤동주|유관순|이황|기대승|이덕무|김정희|전형필|전태일|이세돌|이순신)/;
/* all dictionary words that can stand behind one written word; the longest match first */
function analyse(tok) {
  let t = tok.replace(/^[^가-힣A-Za-z0-9]+|[^가-힣A-Za-z0-9]+$/g, ''); const out = [], seen = new Set();
  const quo = t.search(/[.?!…]*[”’"'」』〉》)]/); if (quo > 0) t = t.slice(0, quo); if (PEOPLE.test(t)) return out;   // 싶어”라고요 → 싶어
  if (!t) return out;
  const push = (w, len) => { if (!seen.has(w)) { seen.add(w); out.push({ w, len }); } };
  for (let n = t.length; n > 0; n--) {
    const ws = LEX.nouns.get(t.slice(0, n)); if (!ws) continue;
    let rest = t.slice(n); if (rest.length > 1 && /^[들씩]/.test(rest)) rest = rest.slice(1);
    if (!rest || PSET.has(rest) || COPULA.test(rest) || PCOP.test(rest)) ws.forEach(w => push(w, n + (rest ? 0 : 0.5)));
  }
  const j = jamo(t);
  for (let n = j.length; n > 1; n--) {
    const es = LEX.byStem.get(j.slice(0, n)); if (!es) continue;
    const rest = j.slice(n);
    es.forEach(({ w, kind }) => { if (AFTER[kind](rest)) push(w, n / 2.4); });
  }
  const c = CONTR[t]; if (c) (LEX.nouns.get(c) || []).forEach(w => { if (w.pos !== 'i') push(w, t.length + 0.4); });
  out.sort((a, b) => b.len - a.len);
  /* nothing long enough: a number, or two nouns written together */
  if (!out.length || out[0].len < t.length * 0.55) {
    const m = t.match(NATIVE) || (t.match(SINO) && t.match(/^[영공일이삼사오육칠팔구십백천만억조여]/));
    const all = x => LEX.nouns.get(x) || [], tail = x => { for (let k = x.length; k > 1; k--) { const r = x.slice(k), ws = all(x.slice(0, k)).filter(w => /^(n|dn)$/.test(w.pos)); if (ws.length && (!r || PSET.has(r) || COPULA.test(r) || PCOP.test(r) || /^(하|되|들|적|님)/.test(r))) return ws; } return null; };
    if (m) (m.length > 1 ? [m[1], m[2]] : [t[0]]).forEach(x => all(x).forEach(w => push(w, t.length * 0.6)));
    else for (let i = t.length - 2; i > 1; i--) { const a = all(t.slice(0, i)).filter(w => w.pos === 'n'), b = a.length ? tail(t.slice(i)) : null; if (b) { out.length = 0; seen.clear(); a.concat(b).forEach(w => push(w, t.length * 0.9)); break; } }
  }
  return out;
}
/* rare homonyms that should not come first */
const WEAK = new Set('대1 간1 중1 회1 내6 양6 알2 떡2 분3 한2 한3 등2 위3 거리3 통2 음1 음2 설1 씨1 말6 시1 시2 단5 기1 기3 기4 묻다1 말다1 말다2 그르다1 끼치다1 열리다1 이다1 자1 이4 이3 제2 폐1 점1 벌3 익히다1 시집1 구르다2 어리다1 들리다1 묵다1 세다1 멀다1 선1 해1 해3 일2 일3 때2 고개2 개다3 일다 떠들썩하다1 태우다1 채3 채5 참4 김1 턱3 판3 판4 안3 전6 역1 끼다1 원3 말3 천1 차1 때2 눈4 배3 목2 화2 부르다2 쓰이다1 원래1 세5 치다4 꾸다2 인정1 갈다1 갈다2 무조건1 자x 기x'.split(' '));
/* words that are nearly always something else in a sentence: 가 보다, 볼 수, 듣기만, 삶을 */
const PSEUDO = new Set('가1 볼1 듣기 오기1 삶다 채다3 지면2 보고2 데다 귀가 누다 나르다 망3 면도 하3 기다 하자 절다2 남아 때다 사지1 저하1 차도1 부도1 빗다 미1 노릇 꼬다 내기 본2 가시다 거지 서4 올 적2 그르다1 그르다2 당2 빚다 보기 내려서다 자기2'.split(' '));
/* the same, ordered for one place in a sentence: words up to this level first, then what the neighbours suggest */
function analyseIn(toks, i, st, keys) {
  const clean = x => (x || '').replace(/[^가-힣A-Za-z0-9]/g, ''), t = clean(toks[i]), prev = clean(toks[i - 1]), next = clean(toks[i + 1]), end = /[.?!]["”’']?$/.test(toks[i]) || i === toks.length - 1;
  const seen = new Map();
  for (const a of analyse(toks[i])) {
    const w = a.w.base || a.w, v = /^[va]$/.test(a.w.pos), lv = w.lv || (w.band || 3) * 2; if (seen.has(w)) continue;
    let s = a.len * 1.7 - 1.6 * Math.max(0, lv - Math.max(st, 1)) * (st < 3 ? 1 : 0.35) - lv * 0.08 + Math.min(0.5, Math.log10((w.freq || 0) + 1) * 0.2);
    const key = w.key || w.id; if (keys && keys.has('-' + key)) continue; if (keys && keys.has(key)) s += 2.4; if (WEAK.has(key)) s -= 1.5; if (PSEUDO.has(key) && !(keys && keys.has(key))) s -= 4; if (w.h === '하다' && /^해/.test(t)) s += 1.2; if (w.pos === 'ad' && (t === '안' || t === '못')) s += 2;
    if (v) {
      if (/[가-힣](을|를)$/.test(prev)) s += 1.2; if (end) s += 0.8;
      if (/고$/.test(t) && /^(싶|있|계|나|말)/.test(next)) s += 2.5; if (/지$/.test(t) && /^(않|못|마|말)/.test(next)) s += 2.5; if (/(면서|아서|어서|해서|려고|지만)$/.test(t)) s += 1.5;
      if (a.w.h.length === 2 && t.length === 1 && !/[ㄴㄹ]/.test(isSyl(t) ? dec(t)[2] : '')) s -= 2;
    }
    if (w.pos === 'dn' && /^(수|줄|리|뿐|턱|겸)(는|도|가|이|밖에|만)?$/.test(t) && /ㄹ$/.test(jamo(prev.slice(-1)))) s += 3; if (v && t === '내' && /^(주|드|놓|보|야)/.test(next)) s += 3;
    const num = /(^|[0-9])$|^(한|두|세|네|몇|여러|석|넉|다섯|여섯|일곱|여덟|아홉|열|열한|열두|스무)$|[영공일이삼사오육칠팔구십백천만억조여]$/.test(prev) && prev; if (w.pos === 'dn' && num) s += 1.5; if (w.pos === 'dn' && /기$/.test(prev) && /^마련/.test(t)) s += 3;
    if (w.pos === 'dn') s += /[ㄴㄹ]$/.test(jamo(prev.slice(-1))) || /는$/.test(prev) || /[0-9]$/.test(prev) ? 1 : -0.8;
    seen.set(w, s);
  }
  return [...seen].sort((a, b) => b[1] - a[1]).map(x => x[0]);
}

/* Korean Ladder core: helpers, storage, speech, words, lessons, progress and flashcards.
   Text for the reader is written Indonesian; build.js makes one file per language. */
'use strict';
const LANG = 'id';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const uniqBy = (a, f) => { const s = new Set(); return a.filter(x => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };
const num = n => n.toLocaleString('id-ID');
const store = {
  get(k, d) { try { const v = localStorage.getItem('koreanladder:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('koreanladder:' + k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } }
};
function toast(msg, ms = 3200) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, ms); }

/* ---------------- speech (the browser's own Korean voice) ---------------- */
const Speech = {
  voice: null, voices: [], ok: 'speechSynthesis' in window,
  init() {
    if (!this.ok) return;
    const load = () => {
      this.voices = speechSynthesis.getVoices().filter(v => /^ko\b/i.test(v.lang));
      const want = store.get('voice', '');
      const rank = v => (v.name === want ? 100 : 0) + (/Natural|Online|SunHi|InJoon|Neural/i.test(v.name) ? 20 : 0) + (/Google/i.test(v.name) ? 15 : 0) + (/Yuna|Heami/i.test(v.name) ? 10 : 0) + (v.localService ? 1 : 0);
      this.voice = this.voices.slice().sort((a, b) => rank(b) - rank(a))[0] || null;
      if (typeof onVoices === 'function') onVoices();
    };
    load(); speechSynthesis.addEventListener('voiceschanged', load);
  },
  unit(text, rate, pitch) {
    const u = new SpeechSynthesisUtterance(String(text).replace(/\([^)]*\)|[\[\]_~]+/g, ' ').replace(/\s*[/·]\s*/g, ', '));
    u.lang = 'ko-KR'; if (this.voice) u.voice = this.voice; u.rate = rate || store.get('rate', 0.85); if (pitch) u.pitch = pitch;
    return u;
  },
  check() {
    if (!this.ok) { toast('Browser ini tidak bisa memutar suara. Coba Chrome, Edge atau Safari terbaru.'); return false; }
    if (!this.voices.length) toast('Suara Korea belum terpasang di perangkat ini, jadi mungkin tidak terdengar. Petunjuknya ada di tombol speaker di atas.', 5200);
    return true;
  },
  say(text, rate) { if (!this.check()) return; speechSynthesis.cancel(); speechSynthesis.speak(this.unit(text, rate)); },
  /* a dialogue: each speaker gets an own pitch; onLine marks the line that is being read */
  play(lines, onLine) {
    if (!this.check()) return; speechSynthesis.cancel();
    const who = [...new Set(lines.map(l => l[0]))];
    lines.forEach(([w, t], i) => { const u = this.unit(t, 0, [1.15, 0.8, 1, 0.65][who.indexOf(w) % 4]); if (onLine) { u.onstart = () => onLine(i); if (i === lines.length - 1) u.onend = () => onLine(-1); } speechSynthesis.speak(u); });
  }
};

/* ---------------- words ---------------- */
/* data/words: key, headword, part of speech, level, origin, pronunciation, irregular class, meaning, emoji, lesson, derived forms, pattern */
const WORDS = [], WMAP = new Map(), BYH = new Map();
function KW(src) {
  for (const l of src.split('\n')) {
    const [id, h, pos, lv, or, pron, irr, m, e, ref, der, pat] = l.split('\t'), w = { id, h: h || id, pos, lv: +lv, or, pron, irr, m, e, ref, der, pat };
    WORDS.push(w); WMAP.set(id, w); (BYH.get(w.h) || BYH.set(w.h, []).get(w.h)).push(w);
    if (pron) setPron(w.h, pron);
    lexAdd(w);
    if (der) { if (/[va]/.test(der)) lexAdd({ h: w.h + '하다', pos: /a/.test(der) ? 'a' : 'v', irr: '', base: w }); if (/p/.test(der)) lexAdd({ h: w.h + '되다', pos: 'v', irr: '', base: w }); }
  }
}
const POS = { n: 'kata benda', v: 'kata kerja', a: 'kata sifat', ad: 'kata keterangan', d: 'kata penentu', dn: 'satuan / kata terikat', nu: 'bilangan', pr: 'kata ganti', i: 'kata seru', x: 'imbuhan', p: 'partikel' };
const pronOf = w => { const p = w.pron || soundRun(w.h, w.pos === 'v' || w.pos === 'a' ? { stem: w.h.length - 1 } : {}); return p === w.h ? '' : p; };
const romOf = w => { const p = roman(w.h.replace(/^-|-$/g, '')); return p; };
const isVerb = w => (w.pos === 'v' || w.pos === 'a') && /다$/.test(w.h);

/* ---------------- lessons: the list comes with the page, the contents of a level when needed ---------------- */
const STAGES = [], LESSONS = [], DATA = {}, SENT = [];
function KINDEX(list) { list.forEach(s => { STAGES.push(s); s.lessons = s.lessons.map(([id, ko, t, nw], i) => ({ id, ko, t, nw, stage: s, index: i })); LESSONS.push(...s.lessons); }); }
function KDATA(no, list) {
  list.forEach(d => { DATA[d.id] = d; const L = lessonById(d.id); if (L) Object.assign(L, d); sentsOf(d).forEach(x => SENT.push({ ko: x[0], tr: x[1], l: d.id })); });
}
const plain = s => s.replace(/[\[\]]/g, '');
const sentsOf = d => [...(d.g || []).flatMap(g => g.ex), ...(d.d ? d.d.l.map(x => [x[1], x[2]]) : []), ...(d.r ? d.r.l : [])].map(([k, t]) => [plain(k), t]);
const lessonById = id => LESSONS.find(L => L.id === id), stageById = id => STAGES.find(s => s.id === id);
const loading = {};
const load = file => loading[file] = loading[file] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = ROOT + 'data/' + file + '?v=' + VERSION; s.onload = ok; s.onerror = () => { delete loading[file]; no(new Error(file)); }; document.head.append(s); });
const need = (...st) => Promise.all(st.filter(s => s.lessons.length).map(s => load(`s${s.no}.${LANG}.js`)));
const EXAMPLE = {}; const KEX = src => src.split('\n').forEach(l => { const i = l.indexOf('\t'); EXAMPLE[l.slice(0, i)] = l.slice(i + 1); });
const sentencesWith = (w, n) => {
  const st = isVerb(w) ? stems(w.h, w.irr) : null, hit = s => s.split(/\s+/).some(t => { const a = analyse(t); return a.length && a.some(x => (x.w.base || x.w) === w && x.len >= a[0].len - 0.6); });
  const q = st ? [st.s, st.a, st.eu].map(x => x.slice(0, Math.max(1, x.length - 1))) : [w.h];
  return uniqBy(SENT.filter(s => s.ko.length <= 44 && q.some(x => s.ko.includes(x)) && hit(s.ko)), s => s.ko).slice(0, n);
};

/* ---------------- progress ---------------- */
const Progress = {
  all() { return store.get('progress', {}); }, get(id) { return this.all()[id] || null; },
  mark(id, patch) { const a = this.all(); a[id] = { ...(a[id] || {}), ...patch, t: Date.now() }; store.set('progress', a); },
  score(id, pct) { const p = this.get(id) || {}; this.mark(id, { best: Math.max(p.best || 0, pct), last: pct, done: p.done || pct >= 80 }); },
  state(id) { const p = this.get(id); return !p ? '' : p.done ? 'done' : 'started'; }
};
/* ---------------- flashcards (Leitner boxes) ---------------- */
const SRS = {
  GAPS: [0, 1, 3, 7, 16, 40],
  all() { return store.get('srs', {}); },
  add(words) { const a = this.all(); let n = 0; for (const w of words) if (!a[w.id]) { a[w.id] = { b: 0, d: 0 }; n++; } store.set('srs', a); return n; },
  rate(w, r) { const a = this.all(), c = a[w.id] || { b: 0, d: 0 }; c.b = r === 0 ? 0 : r === 1 ? Math.max(1, c.b) : Math.min(5, c.b + 1); c.d = Date.now() + (r === 0 ? 0 : (r === 1 ? 1 : this.GAPS[c.b]) * 864e5 - 36e5); a[w.id] = c; store.set('srs', a); },
  due() { const a = this.all(), now = Date.now(); return Object.keys(a).filter(k => a[k].d <= now).map(k => WMAP.get(k)).filter(Boolean); },
  boxes() { const a = this.all(), b = [0, 0, 0, 0, 0, 0]; for (const k in a) b[a[k].b]++; return b; }
};

/* ---------------- small HTML builders ---------------- */
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const sayBtn = (h, cls = '') => `<button class="ico ${cls}" type="button" data-say="${esc(plain(h))}" aria-label="Dengarkan ${esc(plain(h))}" title="Dengarkan">${SPK}</button>`;
/* a Korean sentence whose words can be tapped; [ ] marks the pattern of the lesson */
const PARTICLE = /^(은|는|이|가|을|를|에|에서|에게|한테|께|의|도|만|와|과|하고|로|으로|부터|까지|보다|처럼|께서|이랑|랑)$/;
function ko(s) {
  let on = false;
  return s.split(/(\s+)/).map(t => {
    if (!t.trim()) return t;
    let out = '';
    for (const c of t) { if (c === '[') { on = true; out += '<mark>'; } else if (c === ']') { on = false; out += '</mark>'; } else out += esc(c); }
    const o = (out.match(/<mark>/g) || []).length, c = (out.match(/<\/mark>/g) || []).length;
    if (o < c) out = '<mark>' + out; else if (o > c) out += '</mark>'; else if (!o && on) out = `<mark>${out}</mark>`;
    return /[가-힣]/.test(t) ? `<span class="kw" role="button" tabindex="0" data-tok="${esc(plain(t))}">${out}</span>` : out;
  }).join('');
}
const rmHTML = s => esc(roman(plain(s)));
const line = ([k, t], cls = '') => `<div class="h ${cls}" lang="ko">${ko(k)}</div><div class="p">${rmHTML(k)}</div><div class="m">${esc(t)}</div>`;
const exHTML = list => '<ul class="ex">' + list.map(e => `<li>${sayBtn(e[0])}<span class="h" lang="ko">${ko(e[0])}</span><span class="p">${rmHTML(e[0])}</span><span class="m">${esc(e[1])}</span></li>`).join('') + '</ul>';
const Z = (h, p) => `<button class="say" type="button" data-say="${esc(h)}" lang="ko">${esc(h)}</button>${p ? ` <span class="py">${esc(p === true ? roman(h) : p)}</span>` : ''}`;
/* running text: every piece of Korean in it can be tapped to hear it; **bold** and `code` work */
const sayText = k => k.length > 24 && k.includes(', ') ? k.split(', ').map(sayText).join(', ') : `<button class="say" type="button" data-say="${esc(k)}" lang="ko">${esc(k)}</button>`;
const prose = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(<[^>]*>)|((?:-|~)?[(]?[ㄱ-ㆎ가-힣](?:[ㄱ-ㆎ가-힣0-9 ,.!?~/()‘’“”·:-]*[ㄱ-ㆎ가-힣!?)])?)/g, (t, tag, k) => tag || (/^[ㄱ-ㆎ]$/.test(k) ? `<span lang="ko" class="jm">${k}</span>` : sayText(k)));
const BOX = (kind, label, html) => `<div class="box box-${kind}"><p class="box-label">${label}</p>${html}</div>`;
const TBL = (head, rows, cls = '') => `<div class="tbl-wrap"><table class="tbl ${cls}">${head ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/* Korean Ladder widgets: jamo chart with stroke order, syllable builder, tracing pad, Hangeul keyboard, numbers, manuscript paper, recorder. */
const WIDGETS = {};
function mountWidgets(root) { $$('[data-w]', root).forEach(el => { if (!el.dataset.on) { el.dataset.on = 1; WIDGETS[el.dataset.w](el); } }); }
const W = (name, attrs = '') => `<div data-w="${name}" ${attrs}></div>`;

/* ---------------- jamo: name, sound, strokes in a 100 x 100 box, in writing order ---------------- */
const JAMO = {
  'ㄱ': ['기역', 'g / k', 'seperti g, di awal kata mendekati k', 'M20 24H76Q76 60 62 84'],
  'ㄴ': ['니은', 'n', 'seperti n', 'M26 18V74H80'],
  'ㄷ': ['디귿', 'd / t', 'seperti d, di awal kata mendekati t', 'M24 22H78|M24 22V76H80'],
  'ㄹ': ['리을', 'r / l', 'antara r dan l', 'M24 18H76V48|M24 48H76|M24 48V80H80'],
  'ㅁ': ['미음', 'm', 'seperti m', 'M24 22V78|M24 22H76V78|M24 78H76'],
  'ㅂ': ['비읍', 'b / p', 'seperti b, di awal kata mendekati p', 'M26 16V80|M74 16V80|M26 46H74|M26 80H74'],
  'ㅅ': ['시옷', 's', 'seperti s; di depan ㅣ mendekati sy', 'M50 18Q46 56 18 82|M49 46Q58 68 82 82'],
  'ㅇ': ['이응', '– / ng', 'tanpa suara di awal, ng di akhir', 'M50 20A30 30 0 1 0 50.1 20'],
  'ㅈ': ['지읒', 'j', 'seperti j', 'M20 24H80|M52 24Q48 58 18 82|M50 50Q60 70 82 82'],
  'ㅊ': ['치읓', 'ch', 'seperti c + embusan napas', 'M42 10H60|M20 30H80|M51 30Q48 60 18 84|M50 54Q60 74 82 84'],
  'ㅋ': ['키읔', 'k', 'k + embusan napas', 'M22 22H76Q76 60 62 84|M22 50H73'],
  'ㅌ': ['티읕', 't', 't + embusan napas', 'M24 20H78|M24 48H76|M24 20V78H80'],
  'ㅍ': ['피읖', 'p', 'p + embusan napas', 'M20 22H80|M38 22V76|M62 22V76|M18 78H82'],
  'ㅎ': ['히읗', 'h', 'seperti h', 'M42 10H60|M20 28H80|M50 40A21 21 0 1 0 50.1 40'],
  'ㅏ': ['아', 'a', 'a pada “apa”', 'M42 12V88|M42 50H72'],
  'ㅑ': ['야', 'ya', 'ya', 'M42 12V88|M42 38H72|M42 62H72'],
  'ㅓ': ['어', 'eo', 'o terbuka, seperti o pada “pohon”', 'M28 50H60|M60 12V88'],
  'ㅕ': ['여', 'yeo', 'y + ㅓ', 'M28 38H60|M28 62H60|M60 12V88'],
  'ㅗ': ['오', 'o', 'o pada “toko”, bibir bulat', 'M50 28V62|M12 62H88'],
  'ㅛ': ['요', 'yo', 'yo', 'M36 28V62|M64 28V62|M12 62H88'],
  'ㅜ': ['우', 'u', 'u pada “buku”', 'M12 38H88|M50 38V78'],
  'ㅠ': ['유', 'yu', 'yu', 'M12 38H88|M36 38V78|M64 38V78'],
  'ㅡ': ['으', 'eu', 'e pada “emas” dengan bibir melebar', 'M12 50H88'],
  'ㅣ': ['이', 'i', 'i pada “ibu”', 'M50 12V88']
};
const DOUBLES = { 'ㄲ': ['쌍기역', 'kk'], 'ㄸ': ['쌍디귿', 'tt'], 'ㅃ': ['쌍비읍', 'pp'], 'ㅆ': ['쌍시옷', 'ss'], 'ㅉ': ['쌍지읒', 'jj'] };
const MIXED = { 'ㅐ': ['애', 'ae', 'ㅏ+ㅣ'], 'ㅔ': ['에', 'e', 'ㅓ+ㅣ'], 'ㅒ': ['얘', 'yae', 'ㅑ+ㅣ'], 'ㅖ': ['예', 'ye', 'ㅕ+ㅣ'], 'ㅘ': ['와', 'wa', 'ㅗ+ㅏ'], 'ㅙ': ['왜', 'wae', 'ㅗ+ㅐ'], 'ㅚ': ['외', 'oe', 'ㅗ+ㅣ'], 'ㅝ': ['워', 'wo', 'ㅜ+ㅓ'], 'ㅞ': ['웨', 'we', 'ㅜ+ㅔ'], 'ㅟ': ['위', 'wi', 'ㅜ+ㅣ'], 'ㅢ': ['의', 'ui', 'ㅡ+ㅣ'] };
const jamoSay = j => JAMO[j] ? (/[ㅏ-ㅣ]/.test(j) ? JAMO[j][0] : com(j, 'ㅏ', '')) : MIXED[j] ? MIXED[j][0] : com(j, 'ㅏ', '');
const strokeSVG = (j, cls = '') => `<svg viewBox="0 0 100 100" class="js ${cls}" aria-hidden="true">${JAMO[j][3].split('|').map((d, i) => { const m = d.match(/M([\d.]+) ([\d.]+)/); return `<path d="${d}" pathLength="100" style="--i:${i}"/><text x="${Math.max(6, +m[1] - 9)}" y="${Math.max(11, +m[2] - 3)}">${i + 1}</text>`; }).join('')}</svg>`;
WIDGETS.jamo = el => {   // data-set: letters to show
  const set = [...(el.dataset.set || Object.keys(JAMO).join(''))];
  el.innerHTML = `<div class="jamo-grid">${set.map(j => { const x = JAMO[j] || DOUBLES[j] || MIXED[j]; return `<button class="jamo" type="button" data-j="${j}">${JAMO[j] ? strokeSVG(j) : `<span class="jamo-big" lang="ko">${j}</span>`}<b>${esc(x[1])}</b><small lang="ko">${esc(x[0])}</small></button>`; }).join('')}</div><p class="jamo-info" aria-live="polite">Ketuk huruf untuk melihat urutan goresan dan mendengar bunyinya.</p>`;
  el.onclick = e => {
    const b = e.target.closest('[data-j]'); if (!b) return; const j = b.dataset.j, x = JAMO[j];
    Speech.say(jamoSay(j)); const s = $('.js', b); if (s) { s.classList.remove('go'); void s.getBoundingClientRect(); s.classList.add('go'); }
    $('.jamo-info', el).innerHTML = `<b lang="ko">${j}</b> ${x ? `${esc(x[2])} · contoh <span lang="ko">${jamoSay(j)}</span> (${esc(roman(jamoSay(j)))})` : MIXED[j] ? `${MIXED[j][2]} · ${esc(MIXED[j][1])}` : `bunyi tegang, tanpa embusan napas · <span lang="ko">${jamoSay(j)}</span> (${esc(roman(jamoSay(j)))})`}`;
  };
};
/* ---------------- syllable builder ---------------- */
WIDGETS.builder = el => {
  let c = 'ㅎ', v = 'ㅏ', t = 'ㄴ';
  const C = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], V = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'], T = ['', ...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'];
  const row = (k, l, cur, name) => `<p class="bl">${name}</p><div class="keys" data-k="${k}">${l.map(x => `<button type="button" class="key" lang="ko" data-v="${x}" aria-pressed="${x === cur}">${x || '–'}</button>`).join('')}</div>`;
  const draw = () => {
    const s = com(c, v, t), p = soundRun(s);
    el.innerHTML = `<div class="wdg"><p class="wdg-title">Pembangun suku kata</p><div class="build"><button type="button" class="build-out" lang="ko" data-say="${s}">${s}</button><div><p style="margin:0;font-size:1.3rem"><b>${esc(roman(s))}</b>${p !== s ? ` <span class="muted">[${p}]</span>` : ''}</p><p class="muted" style="margin:0">${c} + ${v}${t ? ' + ' + t : ''}</p>${sayBtn(s)}</div></div>${row('c', C, c, 'Konsonan awal')}${row('v', V, v, 'Vokal')}${row('t', T, t, 'Konsonan akhir (batchim)')}</div>`;
  };
  el.onclick = e => { const b = e.target.closest('.key'); if (!b) return; const k = b.parentNode.dataset.k, x = b.dataset.v; if (k === 'c') c = x; else if (k === 'v') v = x; else t = x; draw(); Speech.say(com(c, v, t)); };
  draw();
};
/* ---------------- tracing pad ---------------- */
WIDGETS.trace = el => {
  const list = [...(el.dataset.set || '가나다라마바사아자차카타파하')]; let i = 0;
  el.innerHTML = `<div class="wdg"><p class="wdg-title">Tulis di atas bayangan huruf</p><div class="trace"><canvas width="520" height="520" aria-label="Bidang menulis"></canvas><div><p class="trace-h" lang="ko"></p><div class="btn-row"><button class="btn btn-small" type="button" data-a="clear">Hapus</button><button class="btn btn-small" type="button" data-a="ghost">Bayangan</button><button class="btn btn-small btn-primary" type="button" data-a="next">Berikutnya</button></div></div></div></div>`;
  const cv = $('canvas', el), g = cv.getContext('2d'); let down = false, ghost = true;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const paint = () => {
    g.clearRect(0, 0, 520, 520); g.strokeStyle = css('--rule'); g.lineWidth = 2; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(260, 0); g.lineTo(260, 520); g.moveTo(0, 260); g.lineTo(520, 260); g.stroke(); g.setLineDash([]);
    if (ghost) { g.fillStyle = css('--rule'); g.font = '400 390px "Noto Sans KR", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(list[i], 260, 285); }
    $('.trace-h', el).innerHTML = `<b style="font-size:2rem">${list[i]}</b> ${esc(/[ㄱ-ㅣ]/.test(list[i]) ? '' : roman(list[i]))} ${sayBtn(/[ㄱ-ㅣ]/.test(list[i]) ? jamoSay(list[i]) : list[i])}`;
  };
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 520 / r.width, (e.clientY - r.top) * 520 / r.height]; };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); g.strokeStyle = css('--accent'); g.lineWidth = 22; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...at(e)); };
  cv.onpointermove = e => { if (down) { g.lineTo(...at(e)); g.stroke(); } };
  cv.onpointerup = cv.onpointercancel = () => { down = false; };
  el.addEventListener('click', e => { const a = e.target.dataset.a; if (a === 'next') i = (i + 1) % list.length; if (a === 'ghost') ghost = !ghost; if (a) paint(); });
  paint(); if (document.fonts) document.fonts.ready.then(paint);
};
/* ---------------- Hangeul keyboard (2-beolsik), also for a physical keyboard without Korean input ---------------- */
const QW = { q: 'ㅂ', w: 'ㅈ', e: 'ㄷ', r: 'ㄱ', t: 'ㅅ', y: 'ㅛ', u: 'ㅕ', i: 'ㅑ', o: 'ㅐ', p: 'ㅔ', a: 'ㅁ', s: 'ㄴ', d: 'ㅇ', f: 'ㄹ', g: 'ㅎ', h: 'ㅗ', j: 'ㅓ', k: 'ㅏ', l: 'ㅣ', z: 'ㅋ', x: 'ㅌ', c: 'ㅊ', v: 'ㅍ', b: 'ㅠ', n: 'ㅜ', m: 'ㅡ', Q: 'ㅃ', W: 'ㅉ', E: 'ㄸ', R: 'ㄲ', T: 'ㅆ', O: 'ㅒ', P: 'ㅖ' };
const VMIX = { 'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ', 'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ', 'ㅡㅣ': 'ㅢ' }, TMIX = { 'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ', 'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ', 'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ' };
const isV = c => /[ㅏ-ㅣ]/.test(c), isC = c => /[ㄱ-ㅎ]/.test(c);
/* loose letters → syllables: ㅎㅏㄴㄱㅡㄹ → 한글 */
function assemble(keys) {
  let out = '', i = 0; const a = [...keys];
  while (i < a.length) {
    if (!(isC(a[i]) && i + 1 < a.length && isV(a[i + 1]))) { out += a[i++]; continue; }
    const c = a[i]; let v = a[i + 1]; i += 2;
    if (VMIX[v + a[i]]) v = VMIX[v + a[i++]];
    let t = '';
    if (i < a.length && isC(a[i]) && JT.includes(a[i]) && !(i + 1 < a.length && isV(a[i + 1]))) {
      t = a[i++]; const m = TMIX[t + (a[i] || '')];
      if (m && !(i + 1 < a.length && isV(a[i + 1]))) { t = m; i++; }
    }
    out += com(c, v, t);
  }
  return out;
}
function keyboard(box, onChange) {   // box has an .txt-in; returns { value }
  const keys = []; const inp = $('.txt-in', box);
  const rows = ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'], up = { 'ㅂ': 'ㅃ', 'ㅈ': 'ㅉ', 'ㄷ': 'ㄸ', 'ㄱ': 'ㄲ', 'ㅅ': 'ㅆ', 'ㅐ': 'ㅒ', 'ㅔ': 'ㅖ' }; let shift = false;
  const kb = document.createElement('div'); kb.className = 'kbd';
  const draw = () => { kb.innerHTML = rows.map((r, i) => `<div class="kr">${i === 2 ? `<button type="button" class="key kx" data-x="shift" aria-pressed="${shift}" aria-label="Shift">⇧</button>` : ''}${[...r].map(k => { const c = shift && up[k] || k; return `<button type="button" class="key" lang="ko" data-c="${c}">${c}</button>`; }).join('')}${i === 2 ? '<button type="button" class="key kx" data-x="del" aria-label="Hapus">⌫</button>' : ''}</div>`).join('') + '<div class="kr"><button type="button" class="key ksp" data-x="space">spasi</button></div>'; };
  const sync = () => { inp.value = assemble(keys); if (onChange) onChange(inp.value); };
  const press = x => { if (x === 'del') keys.pop(); else if (x === 'space') keys.push(' '); else keys.push(x); sync(); };
  kb.onclick = e => { const b = e.target.closest('.key'); if (!b) return; if (b.dataset.x === 'shift') { shift = !shift; draw(); } else { press(b.dataset.x || b.dataset.c); if (shift) { shift = false; draw(); } } };
  inp.addEventListener('keydown', e => {
    if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = QW[e.key] || QW[e.key.toLowerCase()];
    if (k && /^[a-zA-Z]$/.test(e.key)) { e.preventDefault(); if (inp.value !== assemble(keys)) { keys.length = 0; keys.push(...inp.value); } press(k); }
    else if (e.key === 'Backspace' && keys.length && inp.value === assemble(keys)) { e.preventDefault(); press('del'); }
    else if (e.key === ' ' && inp.value === assemble(keys)) { e.preventDefault(); press('space'); }
  });
  inp.addEventListener('input', () => { if (onChange) onChange(inp.value); });
  draw(); box.append(kb);
  return { clear() { keys.length = 0; sync(); } };
}
WIDGETS.typing = el => {
  const list = (el.dataset.set || '안녕,감사,한국,사랑,친구,학교,음식,여행').split(','); let i = 0;
  el.innerHTML = `<div class="wdg"><p class="wdg-title">Latihan mengetik hangeul</p><p style="margin:0">Ketik: <b class="tgt" lang="ko" style="font-size:1.8rem"></b> <span class="py"></span></p><input class="txt-in" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ketik di sini"><p class="muted" style="margin:6px 0">Keyboard biasa juga bisa: huruf Latin langsung menjadi huruf Korea sesuai letak tombol standar.</p></div>`;
  const show = () => { $('.tgt', el).textContent = list[i]; $('.py', el).textContent = roman(list[i]); };
  const kb = keyboard($('.wdg', el), v => { if (v === list[i]) { Speech.say(list[i]); toast('Benar! ' + list[i]); i = (i + 1) % list.length; setTimeout(() => { kb.clear(); $('.txt-in', el).value = ''; show(); }, 400); } });
  show();
};
/* ---------------- numbers ---------------- */
const SD = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
function sino(n) {
  if (n === 0) return '영';
  const four = x => ['천', '백', '십', ''].map((u, i) => { const d = Math.floor(x / 10 ** (3 - i)) % 10; return d ? (d === 1 && u ? '' : SD[d]) + u : ''; }).join('');
  const man = Math.floor(n / 1e4) % 1e4, eok = Math.floor(n / 1e8), r = n % 1e4;
  return [eok ? four(eok) + '억' : '', man ? (man === 1 && !eok ? '' : four(man)) + '만' : '', r ? four(r) : ''].filter(Boolean).join(' ');
}
const NT = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'], NO = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'], NC = { '하나': '한', '둘': '두', '셋': '세', '넷': '네' };
const native = (n, counter) => { const t = Math.floor(n / 10), o = n % 10; if (counter && n === 20) return '스무'; return NT[t] + (counter && NC[NO[o]] || NO[o]); };
const clockKo = (h, m) => `${native(h, true)} 시${m ? ' ' + sino(m) + ' 분' : ''}`;
WIDGETS.numbers = el => {
  el.innerHTML = `<div class="wdg"><p class="wdg-title">Pembaca angka</p><label>Tulis angka (0 – 99.999.999) <input class="txt-in" inputmode="numeric" value="25" style="max-width:220px"></label><div class="num-out"></div></div>`;
  const inp = $('input', el), out = $('.num-out', el);
  const draw = () => {
    const n = Math.min(99999999, +inp.value.replace(/\D/g, '') || 0), s = sino(n), rows = [['Sino-Korea', s, 'uang, tanggal, menit, lantai, telepon']];
    if (n > 0 && n < 100) rows.push(['Korea asli', native(n), 'jumlah benda, jam, umur'], ['+ 살, 개, 명', native(n, true) + ' 살', 'di depan satuan']);
    if (n > 0) rows.push(['₩', s + ' 원', 'harga']);
    out.innerHTML = TBL(null, rows.map(([a, b, c]) => [a, `${Z(b)} <span class="py">${esc(roman(b))}</span>`, `<span class="muted">${c}</span>`]));
  };
  inp.oninput = draw; draw();
};
WIDGETS.clock = el => {
  let h = 3, m = 30;
  const draw = () => {
    const a = (h % 12) * 30 + m / 2, b = m * 6, t = clockKo(h, m);
    el.innerHTML = `<div class="wdg"><p class="wdg-title">Jam</p><div class="build"><svg viewBox="0 0 120 120" width="130" height="130" class="clock" aria-hidden="true"><circle cx="60" cy="60" r="54"/>${[...Array(12)].map((_, i) => `<text x="${60 + 43 * Math.sin((i + 1) * Math.PI / 6)}" y="${64 - 43 * Math.cos((i + 1) * Math.PI / 6)}">${i + 1}</text>`).join('')}<path d="M60 60V34" transform="rotate(${a} 60 60)" class="hh"/><path d="M60 60V20" transform="rotate(${b} 60 60)"/></svg><div><p style="font-size:1.4rem;margin:0">${Z(t)}</p><p class="py" style="margin:0">${esc(roman(t))}</p><div class="btn-row" style="margin-top:8px"><button class="btn btn-small" type="button" data-a="h">+1 jam</button><button class="btn btn-small" type="button" data-a="m">+5 menit</button><button class="btn btn-small" type="button" data-a="r">Acak</button></div></div></div></div>`;
  };
  el.onclick = e => { const a = e.target.dataset.a; if (!a) return; if (a === 'h') h = h % 12 + 1; if (a === 'm') m = (m + 5) % 60; if (a === 'r') { h = 1 + Math.floor(Math.random() * 12); m = 5 * Math.floor(Math.random() * 12); } draw(); };
  draw();
};
/* ---------------- how a word is really pronounced ---------------- */
WIDGETS.sound = el => {
  el.innerHTML = `<div class="wdg"><p class="wdg-title">Pemeriksa pelafalan</p><input class="txt-in" lang="ko" value="${esc(el.dataset.set || '한국말을 좋아해요')}" aria-label="Tulis kalimat Korea"><div class="snd"></div></div>`;
  const inp = $('input', el), draw = () => { const t = inp.value.trim(); $('.snd', el).innerHTML = t ? `<p style="font-size:1.35rem;margin:10px 0 0">[${esc(sound(t))}] ${sayBtn(t)}</p><p class="py" style="margin:0">${esc(roman(t))}</p>` : ''; };
  inp.oninput = draw; draw();
};
/* ---------------- manuscript paper (원고지) ---------------- */
function manuscript(text, cols = 20) {
  const rows = []; let row = [];
  const push = c => { row.push(c); if (row.length === cols) { rows.push(row); row = []; } };
  text.split('\n').forEach((par, i) => {
    if (i) { while (row.length) push(''); }
    if (!par.trim()) return; push('');
    const cells = par.trim().match(/[0-9]{1,2}|[a-z]{1,2}|[.,](?=["'”’])["'”’]|./gu) || [];
    cells.forEach((c, k) => {
      if (c === ' ') { if (row.length === 0) return; if (/[.,]/.test(cells[k - 1] || '')) return; push(''); return; }
      if (/^[.,?!"'”’)]+$/.test(c) && row.length === 0 && rows.length) { rows[rows.length - 1][cols - 1] += c; return; }
      push(c);
    });
  });
  if (row.length) { while (row.length < cols) row.push(''); rows.push(row); }
  return rows;
}
const msHTML = (text, min = 4, cols = 20) => { const r = manuscript(text, cols); while (r.length < min) r.push(Array(cols).fill('')); let n = 0; return `<div class="ms" lang="ko" style="--cols:${cols}">${r.map((x, i) => x.map(c => `<span>${esc(c)}</span>`).join('') + (((n = (i + 1) * cols) % 100 === 0) ? `<i style="--r:${i}">${n}</i>` : '')).join('')}</div>`; };
WIDGETS.manuscript = el => {
  const min = +el.dataset.min || 0, max = +el.dataset.max || 0, key = 'ms:' + (el.dataset.key || 'x');
  el.innerHTML = `<div class="wdg"><p class="wdg-title">Kertas naskah 원고지${min ? ` · ${min}–${max} karakter` : ''}</p><textarea class="txt-in" lang="ko" rows="6" placeholder="Tulis jawabanmu dalam bahasa Korea…">${esc(store.get(key, ''))}</textarea><p class="ms-n"></p><div class="ms-wrap"></div></div>`;
  const ta = $('textarea', el), draw = () => { const n = [...ta.value.replace(/\n/g, '')].length; store.set(key, ta.value); $('.ms-n', el).innerHTML = `<b>${n}</b> karakter, termasuk spasi${min ? (n < min ? ` · kurang ${min - n}` : n > max ? ` · lebih ${n - max}` : ' · panjangnya pas ✓') : ''}`; $('.ms-wrap', el).innerHTML = msHTML(ta.value, min ? Math.min(12, Math.ceil(min / 20)) : 5); };
  ta.oninput = draw; draw();
};
/* ---------------- recorder with speech recognition ---------------- */
const Rec = {
  stream: null, mr: null, chunks: [], ok: !!(navigator.mediaDevices && window.MediaRecorder), SR: window.SpeechRecognition || window.webkitSpeechRecognition,
  async toggle(btn) {
    if (this.mr && this.mr.state === 'recording') { this.mr.stop(); return; }
    if (!this.ok) { toast('Perekaman suara tidak didukung di browser ini.'); return; }
    const box = btn.closest('.rec'), target = btn.dataset.rec || '';
    try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser untuk berlatih.'); return; }
    this.chunks = []; this.mr = new MediaRecorder(this.stream);
    this.mr.ondataavailable = e => this.chunks.push(e.data);
    this.mr.onstop = () => {
      btn.classList.remove('on'); const url = URL.createObjectURL(new Blob(this.chunks, { type: this.mr.mimeType || 'audio/webm' }));
      let a = $('audio', box); if (!a) { a = document.createElement('audio'); a.controls = true; btn.after(a); } a.src = url;
      this.stream.getTracks().forEach(t => t.stop());
    };
    this.mr.start(); btn.classList.add('on'); if (this.SR && target) this.listen(box, target);
  },
  listen(box, target) {
    const r = new this.SR(), out = $('.rec-out', box); r.lang = 'ko-KR'; r.interimResults = false;
    r.onresult = e => {
      const said = e.results[0][0].transcript, cl = s => s.replace(/[^가-힣0-9]/g, ''), a = [...jamo(cl(target))], b = [...jamo(cl(said))];
      let prev = Array(b.length + 1).fill(0); for (const x of a) { const cur = [0]; b.forEach((y, j) => cur.push(x === y ? prev[j] + 1 : Math.max(prev[j + 1], cur[j]))); prev = cur; }
      const pct = a.length ? Math.round(200 * prev[b.length] / (a.length + b.length)) : 0;
      if (out) out.innerHTML = `Terdengar: <span lang="ko">${esc(said)}</span> · kecocokan ${pct}%${pct >= 85 ? ' <b style="color:var(--good)">Bagus!</b>' : pct >= 60 ? ' · hampir, coba lagi' : ' · coba lebih pelan dan jelas'}`;
    };
    r.onerror = () => { if (out) out.textContent = 'Pengenalan suara tidak tersedia; bandingkan sendiri rekamanmu dengan contoh.'; };
    r.onend = () => { if (this.mr && this.mr.state === 'recording') this.mr.stop(); };
    try { r.start(); } catch (e) { /* already running */ }
  }
};
const recHTML = (target, check = true) => `<div class="rec">${target ? sayBtn(target) : ''}<button class="ico rec-btn" type="button" data-rec="${check ? esc(plain(target)) : ''}" title="Rekam" aria-label="Rekam suaramu">${MIC}</button><span class="rec-out muted"></span></div>`;

/* Korean Ladder app: navigation, word popup, exercises and pages */
const main = $('#main');
const lvStyle = s => `style="--lv:${s.lv}"`;
const crumbs = list => `<nav class="crumbs" aria-label="Lokasi">${list.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('<span aria-hidden="true">/</span>')}</nav>`;
const HOME = ['Beranda', '#'];
const stageLabel = s => s.no ? `TOPIK ${s.no}` : s.name;
const lessonHref = L => `#/l/${L.id}`;
const lvChip = w => `<span class="chip chip-h">TOPIK ${w.lv}</span>`;
const KO = t => `<span class="zh" lang="ko">${t}</span>`;

/* ---------------- view: romanization and translation on or off ---------------- */
const View = {
  stage: 0,
  get py() { const v = store.get('rm', 'auto'); return v === 'auto' ? this.stage <= 1 : v; },
  get id() { return store.get('tr', true); },
  toggle(k) { if (k === 'py') store.set('rm', !this.py); else store.set('tr', !this.id); this.apply(); },
  apply() {
    document.body.classList.toggle('hide-py', !this.py); document.body.classList.toggle('hide-id', !this.id);
    $$('[data-tog]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tog === 'py' ? this.py : this.id)));
    $$('[data-set]').forEach(b => { b.checked = b.dataset.set === 'py' ? this.py : this.id; });
  }
};
const togHTML = () => `<div class="view-tog" role="group" aria-label="Tampilan"><button type="button" data-tog="py" aria-pressed="${View.py}">Romanisasi</button><button type="button" data-tog="id" aria-pressed="${View.id}">Arti</button></div>`;

/* ---------------- navigation ---------------- */
function buildNav() {
  $('#nav-levels').innerHTML = STAGES.map(s => `<div class="nav-level" data-stage="${s.id}"><a class="nav-level-title" href="#/tahap/${s.id}"><span class="rung" ${lvStyle(s)}>${s.no || 'ㄱ'}</span><span>${esc(s.name)}<small>${esc(s.sub)}</small></span></a><ul class="nav-topics">${s.lessons.map(L => `<li><a href="${lessonHref(L)}" data-id="${L.id}"><span class="num">${L.id}</span><span>${esc(L.t)}</span></a></li>`).join('')}</ul></div>`).join('');
}
function markNav() {
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  $$('.quick a').forEach(x => x.toggleAttribute('aria-current', false)); $$('.quick a').forEach(x => { if (x.dataset.q === a) x.setAttribute('aria-current', 'page'); });
  $$('.nav-topics a').forEach(x => { const st = Progress.state(x.dataset.id); x.className = st ? 'pg-' + st : ''; if (a === 'l' && x.dataset.id === b) { x.setAttribute('aria-current', 'page'); } else x.removeAttribute('aria-current'); });
  const st = a === 'l' ? b.split('-')[0] : a === 'tahap' ? (stageById(b) || {}).no : null;
  $$('.nav-level').forEach(x => x.classList.toggle('open', st != null && String((stageById(x.dataset.stage) || {}).no) === String(st)));
  const cur = $('.nav-topics a[aria-current]'); if (cur && !document.body.classList.contains('nav-open')) { const sb = $('#sidebar'), r = cur.getBoundingClientRect(), q = sb.getBoundingClientRect(); if (r.top < q.top || r.bottom > q.bottom) sb.scrollTop += r.top - q.top - 160; }
  const d = SRS.due().length, bd = $('#due-badge'); bd.hidden = !d; bd.textContent = d > 99 ? '99+' : d;
}
const setNav = open => { document.body.classList.toggle('nav-open', open); $('#menu-btn').setAttribute('aria-expanded', String(open)); };
$('#menu-btn').addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
$('#scrim').addEventListener('click', () => setNav(false));
$('#topic-search').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase(); document.body.classList.toggle('searching', !!q);
  $$('.nav-level').forEach(l => { let any = false; $$('li', l).forEach(li => { const L = lessonById($('a', li).dataset.id), hit = !q || (L.id + ' ' + L.t + ' ' + L.ko).toLowerCase().includes(q); li.hidden = !hit; any = any || hit; }); l.hidden = !any; });
});
const darkMq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : !!(darkMq && darkMq.matches); };
function updateThemeBtn() { $('#theme-btn').setAttribute('aria-label', isDark() ? 'Ganti ke mode siang' : 'Ganti ke mode malam'); }
$('#theme-btn').addEventListener('click', () => { const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('mathladder:theme', JSON.stringify(t)); } catch (e) { /* blocked */ } updateThemeBtn(); });
$('#subj-menu').innerHTML = `<p class="subj-head">Situs Ladder lainnya</p>` + SUBJECTS.map(s => `<a class="subj-item" href="${s.url}"${s.id === SUBJECT ? ' aria-current="true"' : ''}>${s.logo}<span><b>${s.name}</b>${s.sub}</span></a>`).join('');
function menuToggle(btnId, menuId, open) { $(btnId).setAttribute('aria-expanded', String(open)); $(menuId).hidden = !open; }
$('#subj-btn').addEventListener('click', e => { e.stopPropagation(); menuToggle('#set-btn', '#set-menu', false); menuToggle('#subj-btn', '#subj-menu', $('#subj-menu').hidden); });
$('#set-btn').addEventListener('click', e => { e.stopPropagation(); menuToggle('#subj-btn', '#subj-menu', false); if ($('#set-menu').hidden) renderSettings(); menuToggle('#set-btn', '#set-menu', $('#set-menu').hidden); });
document.addEventListener('click', e => { if (!e.target.closest('#subj')) menuToggle('#subj-btn', '#subj-menu', false); if (!e.target.closest('#set')) menuToggle('#set-btn', '#set-menu', false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { menuToggle('#subj-btn', '#subj-menu', false); menuToggle('#set-btn', '#set-menu', false); closeModal(); setNav(false); } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.kw')) { e.preventDefault(); showToken(e.target); } });
$('#subj-menu').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.getAttribute('aria-current')) { e.preventDefault(); menuToggle('#subj-btn', '#subj-menu', false); location.hash = ''; } });
function renderSettings() {
  const rate = store.get('rate', 0.85), vs = Speech.voices;
  $('#set-menu').innerHTML = `<p class="subj-head">Suara dan tampilan</p>
<div class="set-row"><span>Kecepatan suara: <b data-rate-val>${rate.toFixed(2)}×</b></span><input type="range" min="0.5" max="1.2" step="0.05" value="${rate}" data-rate aria-label="Kecepatan suara"></div>
<div class="set-row"><span>Suara Korea</span>${vs.length ? `<select data-voice aria-label="Pilih suara">${vs.map(v => `<option value="${esc(v.name)}"${Speech.voice && v.name === Speech.voice.name ? ' selected' : ''}>${esc(v.name)}</option>`).join('')}</select>` : '<p class="set-note">Belum ada suara Korea di perangkat ini.</p>'}<button class="btn btn-small" type="button" data-say="안녕하세요? 한국어 공부를 시작합시다!">${SPK} Coba suara</button></div>
<div class="set-row"><label><input type="checkbox" data-set="py"${View.py ? ' checked' : ''}> Tampilkan romanisasi</label><label><input type="checkbox" data-set="id"${View.id ? ' checked' : ''}> Tampilkan arti</label></div>
<p class="set-note">Suara memakai mesin suara perangkatmu. Jika tidak ada suara Korea: Windows → Pengaturan → Waktu &amp; bahasa → Ucapan → tambah “Korean”; Android → Google Text-to-speech → pasang bahasa Korea; iPhone, iPad dan Mac biasanya sudah punya.</p>`;
}
$('#set-menu').addEventListener('input', e => {
  if (e.target.matches('[data-rate]')) { const v = +e.target.value; store.set('rate', v); $('[data-rate-val]').textContent = v.toFixed(2) + '×'; }
  if (e.target.matches('[data-voice]')) { store.set('voice', e.target.value); Speech.voice = Speech.voices.find(v => v.name === e.target.value) || Speech.voice; Speech.say('안녕하세요'); }
  if (e.target.matches('[data-set]')) View.toggle(e.target.dataset.set);
});
document.addEventListener('click', e => { const a = e.target.closest('#lang-btn, [data-lang]'); if (!a) return; store.set('lang', LANG === 'en' ? 'id' : 'en'); if (!e.ctrlKey && !e.metaKey) { e.preventDefault(); location.href = a.getAttribute('href') + location.hash; } });
const langHint = () => store.get('lang', '') || /^(id|ms|jv|su)\b/.test(navigator.language) === (LANG === 'id') ? '' : `<p class="lang-hint">This course is also available in English: <a href="en/" lang="en" data-lang>open the English version</a>.</p>`;
window.onVoices = () => { if (!$('#set-menu').hidden) renderSettings(); };

/* ---------------- word popup ---------------- */
function openModal(title, html) { $('#modal-body').innerHTML = `<h2 id="modal-title" style="margin:0 40px 14px 0">${title}</h2>${html}`; $('#modal').hidden = false; $('#modal-x').focus(); }
function closeModal() { $('#modal').hidden = true; }
$('#modal-x').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) Speech.say(s.dataset.say);
  const r = e.target.closest('[data-rec]'); if (r) Rec.toggle(r);
  const t = e.target.closest('[data-tog]'); if (t) View.toggle(t.dataset.tog);
  const k = e.target.closest('.kw'); if (k && !k.closest('button')) showToken(k);
  const w = e.target.closest('[data-word]'); if (w) showWord(WMAP.get(w.dataset.word));
  const p = e.target.closest('[data-play]'); if (p) { const box = p.closest('[data-dlg]'), rows = $$('.dlg-line, .rd', box); Speech.play(rows.map(x => [(($('.dlg-who', x) || {}).textContent || ''), $('.h', x).textContent]), i => rows.forEach((x, j) => x.classList.toggle('playing', i === j))); }
  const add = e.target.closest('[data-srs]');
  if (add) {
    const n = SRS.add(add.dataset.srs.split(',').map(id => WMAP.get(id)).filter(Boolean));
    toast(n ? `${n} kata ditambahkan ke kartu hafalan.` : 'Semua kata ini sudah ada di kartu hafalan.'); markNav();
  }
});
const FORMS = [['yo', 'Sekarang (sopan)', '-아요/어요'], ['da', 'Sekarang (formal)', '-습니다/ㅂ니다'], ['past', 'Lampau', '-았/었어요'], ['fut', 'Akan, mungkin', '-(으)ㄹ 거예요'], ['se', 'Hormat, permintaan', '-(으)세요'], ['neg', 'Tidak …', '-지 않아요'], ['go', '… dan …', '-고'], ['jiman', '… tetapi …', '-지만'], ['seo', 'karena …, lalu', '-아서/어서'], ['nikka', 'karena …', '-(으)니까'], ['myeon', 'kalau …', '-(으)면'], ['neunde', '… tapi, latar', '-는데/(으)ㄴ데'], ['mod', 'di depan kata benda', '-는 / -(으)ㄴ'], ['modp', 'yang sudah …', '-(으)ㄴ'], ['modf', 'yang akan …', '-(으)ㄹ'], ['ban', 'Santai (banmal)', '-아/어'], ['plain', 'Tulisan (haera-che)', '-(느)ㄴ다/다']];
const conjTable = w => { const c = conjugate(w.h, w.irr, w.pos); return TBL(null, FORMS.filter(f => c[f[0]]).map(([k, n, p]) => [`${n}<br><small class="muted" lang="ko">${p}</small>`, `${Z(c[k])}<br><small class="py">${esc(roman(c[k].split('/')[0]))}</small>`]), 'conj'); };
function wordCard(w, der) {
  const v = isVerb(w), p = pronOf(w), L = lessonById(w.ref), ex = sentencesWith(w, 3);
  return `<div class="wcard"><p class="wc-h"><span lang="ko">${esc(w.h)}</span>${w.e ? ` <span class="wc-e">${w.e}</span>` : ''} ${sayBtn(w.h)}</p>
<p class="wc-s"><span class="py">${esc(romOf(w))}</span>${p ? ` <span lang="ko">[${esc(p)}]</span>` : ''}${w.or ? ` · <span lang="ko">${esc(w.or)}</span>` : ''}</p>
<p class="wc-m">${esc(w.m)}</p><div class="chips"><span class="chip">${POS[w.pos] || ''}</span>${lvChip(w)}${w.irr ? `<span class="chip chip-y">tak beraturan ${w.irr}</span>` : ''}</div>
${w.der ? `<p class="muted" style="margin:8px 0 0">${/[va]/.test(w.der) ? Z(w.h + '하다') + ' ' : ''}${/p/.test(w.der) ? Z(w.h + '되다') : ''}</p>` : ''}${w.pat ? `<p class="muted" style="margin:6px 0 0" lang="ko">${esc(w.pat)}</p>` : ''}
${ex.length ? `<h3>Contoh dari pelajaran</h3>${exHTML(ex.map(x => [x.ko, x.tr]))}` : ''}<div data-kex="${esc(w.id)}"></div>
${v ? `<details${der ? '' : ''}><summary>Tabel bentuk kata</summary>${conjTable(w)}</details>` : ''}
<div class="btn-row" style="margin-top:14px">${L ? `<a class="btn btn-small" href="${lessonHref(L)}">Pelajaran ${L.id}</a>` : ''}<button class="btn btn-small btn-primary" type="button" data-srs="${esc(w.id)}">+ Kartu hafalan</button></div></div>`;
}
function fillEx(root) { load('ex.js').then(() => $$('[data-kex]', root).forEach(el => { const t = EXAMPLE[el.dataset.kex]; if (t) el.innerHTML = `<h3>Contoh dari kamus resmi</h3><p class="kex" lang="ko">${sayBtn(t, 'sm')} ${ko(t)}</p>`; })).catch(() => { /* offline */ }); }
function showWord(w) { if (!w) return; openModal(`Kata`, wordCard(w)); fillEx($('#modal-body')); }
function showToken(el) {
  const t = el.dataset.tok, bare = t.replace(/[^가-힣]/g, ''), L = DATA[(location.hash.match(/^#\/l\/([\d-]+)/) || [])[1]];
  const line = [...(el.parentElement ? el.parentElement.querySelectorAll('[data-tok]') : [el])], list = analyseIn(line.map(x => x.dataset.tok), Math.max(0, line.indexOf(el)), L ? lessonById(L.id).stage.no : 3, new Set(L ? [...(L.w || []), ...(L.k || [])] : [])).slice(0, 3);
  Speech.say(bare);
  const s = sound(t), head = `<p class="tok-h" lang="ko">${esc(t)} ${sayBtn(bare)}</p><p style="margin:0 0 10px"><span class="py">${esc(roman(t))}</span>${s !== t ? ` <span lang="ko">[${esc(s)}]</span>` : ''}</p>`;
  openModal('Di kalimat ini', head + (list.length ? list.map(w => wordCard(w)).join('') : '<p class="muted">Kata ini tidak ada di daftar kata (mungkin nama orang atau tempat).</p>')); fillEx($('#modal-body'));
}

/* ---------------- question builders ---------------- */
function choiceQ(base, right, wrongs, why) { const opts = shuffle([right, ...uniqBy(wrongs.filter(w => w !== right), x => x).slice(0, 3)]); return { ...base, type: 'choice', opts, a: opts.indexOf(right), why }; }
const kOpt = h => `<span class="zhc" lang="ko">${esc(h)}</span>`;
const glosses = w => w.gl || (w.gl = new Set(w.m.toLowerCase().replace(/\([^)]*\)/g, '').split(/[;,]/).map(t => t.trim().replace(/^(to|a|an|the) /, '')).filter(Boolean)));
const clash = (a, b) => a.h === b.h || [...glosses(a)].some(g => glosses(b).has(g));
function rivals(w, pool, n = 3, key) {
  const ok = uniqBy(shuffle(pool.filter(x => x !== w && x.pos === w.pos && !clash(x, w))), key), more = ok.length < n ? uniqBy(shuffle(pool.filter(x => x !== w && !clash(x, w) && !ok.includes(x))), key) : [];
  return [...ok, ...more].slice(0, n);
}
const wWhy = w => `<span lang="ko">${esc(w.h)}</span> = ${esc(w.m)}`, sWhy = ([k, t]) => `<span lang="ko">${esc(plain(k))}</span> = ${esc(t)}`;
const Q = {
  meaning: (w, pool) => choiceQ({ q: 'Apa artinya?', show: `<p class="qbig" lang="ko">${esc(w.h)}</p>`, say: w.h }, esc(w.m), rivals(w, pool, 3, x => x.m).map(x => esc(x.m)), wWhy(w)),
  reverse: (w, pool) => choiceQ({ q: 'Mana kata Koreanya?', show: `<p class="qsent">${esc(w.m)} ${w.e || ''}</p>` }, kOpt(w.h), rivals(w, pool, 3, x => x.h).map(x => kOpt(x.h)), wWhy(w)),
  listen: (w, pool) => choiceQ({ q: 'Dengarkan. Kata mana yang kamu dengar?', say: w.h, listen: true }, kOpt(w.h), rivals(w, pool.filter(x => Math.abs(x.h.length - w.h.length) < 2), 3, x => x.h).map(x => kOpt(x.h)), wWhy(w)),
  picture(w, pool) { const o = rivals(w, pool.filter(x => x.e), 3, x => x.e); return w.e && o.length === 3 ? choiceQ({ q: 'Pilih gambar yang cocok.', show: `<p class="qbig" lang="ko">${esc(w.h)}</p>`, say: w.h }, `<span class="emo">${w.e}</span>`, o.map(x => `<span class="emo">${x.e}</span>`), wWhy(w)) : null; },
  order(s) { const t = plain(s[0]).split(/\s+/); return t.length > 2 && t.length < 11 ? { type: 'order', q: 'Susun menjadi kalimat.', show: `<p class="qsent">${esc(s[1])}</p>`, tokens: shuffle(t.map((x, i) => ({ t: x, i }))), answer: t.join(' '), why: sWhy(s) } : null; },
  fill(s, w, pool) {   // blank the word w in the sentence
    const toks = plain(s[0]).split(/\s+/), i = toks.findIndex(t => { const a = analyse(t); return a.length && a[0].w === w; }); if (i < 0 || toks.length < 3) return null;
    const t = toks[i], tail = (t.match(/[.,?!]+$/) || [''])[0], core = t.slice(0, t.length - tail.length); let right, wrong, gap;
    if (isVerb(w)) { const c = conjugate(w.h, w.irr, w.pos), k = Object.keys(c).find(k => c[k] === core); if (!k) return null; right = core; wrong = rivals(w, pool.filter(isVerb), 8, x => x.h).filter(x => x.pos === w.pos).map(x => conjugate(x.h, x.irr, x.pos)[k]).filter(x => x && !x.includes('/')); gap = '(&emsp;&emsp;)'; }
    else { if (!core.startsWith(w.h)) return null; const rest = core.slice(w.h.length), bt = hasBatchim(w.h), rieul = lastT(w.h) === 'ㄹ'; right = w.h; wrong = rivals(w, pool.filter(x => x.pos === w.pos && !/^-|-$/.test(x.h) && (!/^(은|는|이|가|을|를|과|와|으로|로|이에요|예요|이라|이나|이랑)/.test(rest) || (hasBatchim(x.h) === bt && (lastT(x.h) === 'ㄹ') === rieul))), 3, x => x.h).map(x => x.h); gap = '(&emsp;&emsp;)' + esc(rest); }
    if (uniqBy(wrong, x => x).length < 2) return null;
    return choiceQ({ q: 'Isi bagian yang kosong.', show: `<p class="qsent" lang="ko">${toks.map((x, j) => j === i ? gap + esc(tail) : esc(x)).join(' ')}</p><p class="muted qtr">${esc(s[1])}</p>` }, kOpt(right), wrong.map(kOpt), sWhy(s));
  },
  particle(s) {
    const sets = [['은', '는'], ['이', '가'], ['을', '를'], ['에'], ['에서'], ['으로', '로'], ['과', '와'], ['에게'], ['부터'], ['까지'], ['보다']], toks = plain(s[0]).split(/\s+/);
    const at = shuffle(toks.map((t, i) => { const a = analyse(t)[0]; if (!a || isVerb(a.w)) return null; const core = t.replace(/[.,?!]+$/, ''), p = core.slice(a.w.h.length), k = sets.findIndex(x => x.includes(p)); return core.startsWith(a.w.h) && k >= 0 && a.w.pos !== 'x' ? { i, n: a.w.h, p, k, t } : null; }).filter(Boolean))[0];
    if (!at) return null; const { i, n, p, k, t } = at, near = { 0: [1], 1: [0], 3: [4, 5], 4: [3], 5: [3] }[k] || [];
    const other = sets[k].find(x => x !== p), wrong = [...(other ? [other] : []), ...shuffle(sets.filter((x, j) => j !== k && !near.includes(j) && j < 9)).map(x => x.length === 1 ? x[0] : x[+!(hasBatchim(n) && !(x[1] === '로' && lastT(n) === 'ㄹ'))])].filter(x => x !== p);
    return choiceQ({ q: 'Partikel mana yang tepat?', show: `<p class="qsent" lang="ko">${toks.map((x, j) => j === i ? esc(n) + '(&emsp;)' + esc(t.slice(n.length + p.length)) : esc(x)).join(' ')}</p><p class="muted qtr">${esc(s[1])}</p>` }, kOpt(p), wrong.map(kOpt), sWhy(s) + (other ? ` <br>Bentuknya bergantung pada huruf terakhir: ${n} ${hasBatchim(n) ? '(ada batchim)' : '(tanpa batchim)'} → ${p}` : ''));
  },
  pron(w) {
    const p = pronOf(w); if (!p || w.h.length < 2 || w.h.length > 5) return null; const wrong = new Set([w.h]), sy = [...p];
    for (let g = 0; g < 40 && wrong.size < 4; g++) { const i = Math.floor(Math.random() * sy.length), [c, v, t] = dec(sy[i]), x = sy.slice(); x[i] = Math.random() < 0.5 && t ? com(c, v, rnd(['ㄱ', 'ㄴ', 'ㅁ', 'ㅇ', 'ㄹ', 'ㅂ', ''].filter(y => y !== t))) : com(rnd([...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅈㅉㅊㅋㅌㅍㅎ'].filter(y => y !== c)), v, t); const s = x.join(''); if (s !== p) wrong.add(s); }
    return choiceQ({ q: 'Bagaimana kata ini diucapkan?', show: `<p class="qbig" lang="ko">${esc(w.h)}</p><p class="muted qtr">${esc(w.m)}</p>` }, kOpt(`[${p}]`), [...wrong].map(x => kOpt(`[${x}]`)), `<span lang="ko">${esc(w.h)} → [${p}]</span> ${esc(roman(w.h))} ${sayBtn(w.h, 'sm')}`);
  },
  conj(w, st) {
    const ks = st <= 1 ? ['yo', 'da', 'past'] : st === 2 ? ['yo', 'past', 'fut', 'seo', 'myeon', 'nikka', 'mod', 'se'] : ['seo', 'nikka', 'myeon', 'mod', 'modp', 'neunde', 'plain', 'fut'];
    const c = conjugate(w.h, w.irr, w.pos), k = rnd(ks.filter(x => c[x] && !c[x].includes('/'))); if (!k) return null; const f = FORMS.find(x => x[0] === k), s = w.h.slice(0, -1), bad = new Set();
    for (const i of ['', 'ㅂ', 'ㄷ', 'ㅅ', 'ㅎ', '르']) { if (i === w.irr || i === '르' && !/르$/.test(s) || 'ㅂㄷㅅㅎ'.includes(i) && i && lastT(s) !== i) continue; try { const y = conjugate(w.h, i, w.pos)[k]; if (y && y !== c[k]) bad.add(y); } catch (e) { /* not possible */ } }
    const tail = c[k].slice(-1), end = { yo: ['아요', '어요', '해요', '여요'], da: ['습니다', '입니다', '니다'], past: ['았어요', '었어요', '했어요', '였어요'], fut: ['을 거예요', '일 거예요', '거예요'], se: ['으세요', '세요', '이세요'], seo: ['아서', '어서', '해서', '여서'], nikka: ['으니까', '니까', '이니까'], myeon: ['으면', '면', '이면'], mod: ['는', '은', '인'], modp: ['은', '는', '인'], neunde: ['는데', '은데', '인데'], plain: ['는다', '다', '은다'] }[k];
    for (const e of shuffle(end)) if (s + e !== c[k]) bad.add(s + e);
    return choiceQ({ q: `Pilih bentuk yang benar: ${f[1]}`, show: `<p class="qbig" lang="ko">${esc(w.h)}</p><p class="muted qtr">${esc(w.m)} · <span lang="ko">${f[2]}</span></p>` }, kOpt(c[k]), [...bad].map(kOpt), `<span lang="ko">${esc(w.h)} → ${esc(c[k])}</span>${w.irr ? ` · tak beraturan ${w.irr}` : ''}`);
  },
  dict: t => ({ type: 'type', q: 'Dengarkan, lalu tulis dalam hangeul.', say: t.h, listen: true, answer: t.h, hint: t.m, why: `<span lang="ko">${esc(t.h)}</span> = ${esc(t.m)}` }),
  read: ([q, right, ...o], ctx, ref) => choiceQ({ q: '', show: `${ctx}<p class="qsent" lang="ko">${ko(q)}</p>` }, kOpt(right), o.map(kOpt), ref ? sWhy(ref) : `<span lang="ko">${esc(right)}</span>`)
};
/* reading and dialogue questions of a lesson: [question, right, wrong, wrong, wrong, number of the line that holds the answer] */
const splitQ = q => ({ body: q.slice(0, 5), n: +q[5] });
const readQs = (L, ctx) => (L.r ? L.r.qs : []).map(q => { const { body, n } = splitQ(q); return Q.read(body, ctx ? `<div class="qread" lang="ko">${L.r.l.map(x => esc(plain(x[0]))).join(' ')}</div>` : '', n && L.r.l[n - 1]); });
const dlgQs = L => (L.d && L.d.qs || []).map(q => { const { body, n } = splitQ(q), x = L.d.l[n - 1]; return { ...Q.read(body, '', x && [x[1], x[2]]), q: 'Dengarkan percakapannya, lalu jawab.', play: L.d.l.map(l => [l[0], plain(l[1])]) }; });
const wordsOf = L => (L.w || []).map(id => WMAP.get(id)).filter(Boolean);
function lessonQuiz(L) {
  const st = L.stage.no, ws = wordsOf(L); if (st && ws.length < 16 && L.x) ws.push(...shuffle(L.x).slice(0, 16 - ws.length).map(id => WMAP.get(id)).filter(Boolean)); const pool = uniqBy(L.stage.lessons.filter(x => Math.abs(x.index - L.index) < 6 && DATA[x.id]).flatMap(wordsOf), w => w.id), sents = sentsOf(L), qs = [];
  if (L.quiz) qs.push(...L.quiz.map(q => choiceQ({ q: q[0], say: /^[가-힣]+$/.test(q[6] || '') ? q[6] : '' }, /[ㄱ-ㆎ가-힣]/.test(q[1]) ? kOpt(q[1]) : esc(q[1]), q.slice(2, 5).map(x => /[ㄱ-ㆎ가-힣]/.test(x) ? kOpt(x) : esc(x)), esc(q[5]))));
  const take = shuffle(ws), next = () => take.pop(), add = q => { if (q && (q.type !== 'choice' || q.opts.length > 2)) qs.push(q); return !!q; };
  if (ws.length > 7) {
    for (let i = 0; i < 2; i++) add(Q.meaning(next(), pool)); add(Q.reverse(next(), pool)); add(Q.listen(next(), pool));
    const em = shuffle(ws.filter(w => w.e))[0]; if (em && st < 3) add(Q.picture(em, pool)); else add(Q.reverse(next(), pool));
    let f = 0; for (const s of shuffle(sents)) { const w = s[0].split(/\s+/).map(t => analyse(plain(t))[0]).filter(a => a && ws.includes(a.w)).map(a => a.w)[0]; if (w && f < (st > 2 ? 4 : 2) && add(Q.fill(s, w, pool))) f++; }
    let p = 0; for (const s of shuffle(sents)) if (p < (st < 4 ? 2 : 1) && add(Q.particle(s))) p++;
    let o = 0; for (const s of shuffle(sents)) if (o < 2 && add(Q.order(s))) o++;
    const vs = shuffle(ws.filter(w => isVerb(w) && w.h !== '이다')); for (const w of vs.slice(0, st > 0 ? 2 : 0)) add(Q.conj(w, st));
    add(shuffle(ws).map(Q.pron).find(Boolean));
    const d = ws.filter(w => /^[가-힣]+$/.test(w.h) && w.h.length < 5); if (d.length) add(Q.dict(rnd(d)));
  }
  qs.push(...pick(dlgQs(L), 2), ...readQs(L, true));
  return qs;
}
/* ---------------- quiz runner ---------------- */
function qBody(q) { return (q.listen || q.play ? `<p style="margin:6px 0 14px"><button class="btn btn-primary" type="button" data-listen>${SPK} Putar</button></p>` : '') + (q.show || ''); }
function runQuiz(el, qs, { title = 'Latihan', onDone } = {}) {
  qs = qs.filter(Boolean); let i = 0, right = 0; const wrong = [];
  const next = () => {
    if (i >= qs.length) {
      const pct = qs.length ? Math.round(100 * right / qs.length) : 0;
      el.innerHTML = `<div class="qcard result"><p class="qtype">${esc(title)}: selesai</p><p class="score-big">${pct}%</p><p>${right} dari ${qs.length} benar. ${pct >= 80 ? 'Hebat! Kamu siap lanjut.' : pct >= 60 ? 'Lumayan. Ulangi sekali lagi supaya lebih mantap.' : 'Baca lagi materinya, lalu coba lagi. Tidak apa-apa, ini bagian dari belajar.'}</p>
${wrong.length ? `<h3>Yang perlu diulang</h3><ul class="review-list">${wrong.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}<div class="btn-row" style="justify-content:center;margin-top:18px"><button class="btn" type="button" data-again>Ulangi</button></div><div data-after></div></div>`;
      $('[data-again]', el).onclick = () => runQuiz(el, qs.map(q => q.type === 'choice' ? { ...choiceQ(q, q.opts[q.a], q.opts.filter((_, k) => k !== q.a), q.why) } : q.type === 'order' ? { ...q, tokens: shuffle(q.tokens) } : q), { title, onDone });
      if (onDone) onDone(pct, $('[data-after]', el)); return;
    }
    const q = qs[i], sound = () => q.play ? Speech.play(q.play) : Speech.say(q.say);
    el.innerHTML = `<div class="quiz"><div class="qbar"><div class="pg-track"><span style="width:${100 * i / qs.length}%"></span></div><span>${i + 1}/${qs.length}</span></div><div class="qcard"><p class="qtype">${esc(title)}</p>${q.q ? `<p class="qprompt">${esc(q.q)}</p>` : ''}${qBody(q)}
${q.type === 'choice' ? `<div class="choices${q.opts.every(o => o.includes('class="emo"')) ? ' emoji-choices' : ''}">${q.opts.map((o, k) => `<button class="choice" type="button" data-k="${k}"><span class="letter">${'①②③④'[k]}</span>${o}</button>`).join('')}</div>`
    : q.type === 'order' ? `<div class="tokens answer" data-ans aria-label="Jawabanmu"></div><div class="tokens" data-pool>${q.tokens.map((t, k) => `<button class="tok" type="button" lang="ko" data-t="${k}">${esc(t.t)}</button>`).join('')}</div><div class="btn-row" style="margin-top:12px"><button class="btn btn-small" type="button" data-reset>Ulang susun</button><button class="btn btn-small btn-primary" type="button" data-check>Periksa</button></div>`
      : `<div data-kb><input class="txt-in" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Jawabanmu"></div><div class="btn-row" style="margin-top:12px"><button class="btn btn-small btn-primary" type="button" data-check>Periksa</button><span class="muted">${esc(q.hint || '')}</span></div>`}<div data-fb></div></div></div>`;
    if (q.say || q.play) setTimeout(sound, 250);
    const ls = $('[data-listen]', el); if (ls) ls.onclick = sound;
    const done = ok => {
      if (ok) right++; else wrong.push(q.why || esc(q.q));
      $('[data-fb]', el).innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><b class="tag">${ok ? 'Benar' : 'Belum tepat'}</b> ${q.why || ''}</div><div class="qnext"><button class="btn btn-primary" type="button" data-next>${i + 1 < qs.length ? 'Lanjut' : 'Lihat hasil'} ${ARROW}</button></div>`;
      $('[data-next]', el).onclick = () => { i++; next(); }; $('[data-next]', el).focus();
    };
    if (q.type === 'choice') $$('.choice', el).forEach(b => b.onclick = () => { const k = +b.dataset.k; $$('.choice', el).forEach(c => { c.disabled = true; }); b.classList.add(k === q.a ? 'right' : 'wrong'); $$('.choice', el)[q.a].classList.add('right'); done(k === q.a); });
    else if (q.type === 'type') {
      const inp = $('.txt-in', el); keyboard($('[data-kb]', el)); inp.focus({ preventScroll: true });
      const chk = $('[data-check]', el); chk.onclick = () => { if (!inp.value.trim()) return; chk.disabled = true; done(inp.value.replace(/\s/g, '') === q.answer.replace(/\s/g, '')); };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && !chk.disabled) { e.preventDefault(); chk.click(); } });
    } else {
      const ans = $('[data-ans]', el), pool = $('[data-pool]', el), picked = [];
      const draw = () => { ans.innerHTML = picked.map((k, j) => `<button class="tok" type="button" lang="ko" data-back="${j}">${esc(q.tokens[k].t)}</button>`).join(''); $$('.tok', pool).forEach(b => b.classList.toggle('used', picked.includes(+b.dataset.t))); };
      pool.onclick = e => { const b = e.target.closest('[data-t]'); if (b && !picked.includes(+b.dataset.t)) { picked.push(+b.dataset.t); draw(); } };
      ans.onclick = e => { const b = e.target.closest('[data-back]'); if (b) { picked.splice(+b.dataset.back, 1); draw(); } };
      $('[data-reset]', el).onclick = () => { picked.length = 0; draw(); };
      $('[data-check]', el).onclick = () => { if (picked.length < q.tokens.length) { toast('Pakai semua potongan kata dulu.'); return; } $('[data-check]', el).disabled = $('[data-reset]', el).disabled = true; pool.onclick = ans.onclick = null; const got = picked.map(k => q.tokens[k].t).join(' '); done(sameOrder(got, q.answer)); };
    }
  };
  next();
}
/* Korean word order is free before the verb: accept the answer when the last word is right, every modifier still stands
   before the same word, and the particles make the roles clear */
function sameOrder(a, b) {
  if (a === b) return true; const x = a.split(' '), y = b.split(' '); if (x[x.length - 1] !== y[y.length - 1]) return false;
  const free = t => /[가-힣](은|는|이|가|을|를|에|에서|에게|한테|도|까지|부터)$/.test(t) || /^(오늘|내일|어제|지금|매일|보통|자주|가끔|항상)$/.test(t), chunk = s => { const out = []; let c = []; for (const t of s) { c.push(t); if (free(t)) { out.push(c.join(' ')); c = []; } } if (c.length) out.push(c.join(' ')); return out; };
  if (/[,]/.test(b)) return false; const p = chunk(x).sort().join('|'), q = chunk(y).sort().join('|'); return p === q && chunk(x).slice(-1)[0] === chunk(y).slice(-1)[0];
}

/* ---------------- pages ---------------- */
const VIEWS = {};
let turn = 0;
async function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent), [a, b, c] = parts, my = ++turn;
  setNav(false); closeModal(); if (Speech.ok) speechSynthesis.cancel();
  const wait = setTimeout(() => { if (my === turn) main.innerHTML = '<p class="muted" style="padding:40px 0">Memuat…</p>'; }, 200);
  let title = ''; View.stage = 0;
  try {
    const L = a === 'l' && lessonById(b);
    if (L) { View.stage = L.stage.no; await need(L.stage); if (my !== turn) return; title = VIEWS.lesson(L, c); }
    else if (a === 'tahap' && stageById(b)) { const s = stageById(b); View.stage = s.no; await need(s); if (my !== turn) return; title = VIEWS.stage(s, c); }
    else if (a && a !== 'l' && a !== 'tahap' && a !== 'home' && VIEWS[a]) { title = await VIEWS[a](b, c, my); if (my !== turn) return; }
    else title = VIEWS.home();
  } catch (e) { if (my !== turn) return; console.error(e); main.innerHTML = '<div class="page"><h1>Belum bisa dimuat</h1><p>Periksa koneksi internet, lalu coba lagi. Bagian yang pernah dibuka tetap bisa dipakai tanpa internet.</p><p><a class="btn" href="#">Beranda</a></p></div>'; }
  clearTimeout(wait);
  document.title = title ? `${title} · Korean Ladder` : 'Korean Ladder · Belajar bahasa Korea dari nol sampai TOPIK 6';
  mountWidgets(main); View.apply(); markNav(); window.scrollTo(0, 0); main.focus({ preventScroll: true });
}
main.tabIndex = -1; window.addEventListener('hashchange', route);
const stagePg = s => { const total = s.lessons.length, done = s.lessons.filter(L => Progress.state(L.id) === 'done').length; return { total, done, pct: total ? Math.round(100 * done / total) : 0 }; };
const wordsAt = s => WORDS.filter(w => w.lv === s.no);

VIEWS.home = () => {
  const day = Math.floor(Date.now() / 864e5), pool = WORDS.filter(w => w.lv <= 2 && w.e && w.ref), w = pool[day * 37 % pool.length], last = lessonById(store.get('last', '')) || LESSONS[0], started = Object.keys(Progress.all()).length > 0, due = SRS.due().length;
  main.innerHTML = `<section class="hero"><div><div class="hero-logo">${$('.brand-logo').outerHTML}</div><h1>Belajar bahasa Korea dari nol sampai TOPIK 6 ${KO('한국어 공부, 여기서부터')}</h1>
<p class="lede">Mulai dari huruf pertama, naik setangkai demi setangkai: hangeul, kosakata, tata bahasa, percakapan, bacaan dan latihan, sampai simulasi ujian TOPIK. Gratis, tanpa akun.</p>
<div class="hero-cta">${started ? `<a class="btn btn-primary" href="${lessonHref(last)}">Lanjutkan ${last.id} · ${esc(last.t)} ${ARROW}</a>` : `<a class="btn btn-primary" href="#/l/0-1">Mulai dari nol ${ARROW}</a>`}<a class="btn" href="#/mulai">Panduan belajar</a>${due ? `<a class="btn" href="#/kartu">${due} kartu menunggu</a>` : ''}</div>${langHint()}</div>
<div class="hero-side"><div class="card"><p class="card-label">Kata hari ini · <span lang="ko">오늘의 단어</span></p><div class="wotd"><button class="wotd-h hz" type="button" data-word="${esc(w.id)}" lang="ko">${esc(w.h)}</button><span class="wotd-p">${esc(romOf(w))} ${w.e}</span><span class="wotd-m">${esc(w.m)}</span>${sayBtn(w.h)}</div></div><div class="card" id="saying"></div></div></section>
<div class="section-title"><h2>Tangga belajar</h2><p>Kerjakan dari bawah ke atas. Satu pelajaran sekitar 30–45 menit.</p></div>
<div class="ladder">${STAGES.map(s => { const g = stagePg(s); return `<a class="rungrow" href="#/tahap/${s.id}" ${lvStyle(s)}><span class="rung rung-lg">${s.no || 'ㄱ'}</span><div><h3>${esc(s.name)} ${KO(esc(s.ko))}</h3><p>${esc(s.blurb)}</p></div><div class="pg"><div class="pg-track"><span style="width:${g.pct}%"></span></div><span class="pg-text">${g.done}/${g.total} pelajaran${s.no ? ` · ${num(wordsAt(s).length)} kata` : ''}</span></div></a>`; }).join('')}</div>
<div class="section-title"><h2>Ujian</h2><p>Format, tips dan simulasi.</p></div>
<div class="grid3">${EXAMS.map(x => `<a class="tile" href="#/ujian/${x.id}" style="--lv:${x.lv}"><h3>${x.name}</h3><p>${x.short}</p></a>`).join('')}</div>
<div class="section-title"><h2>Alat belajar</h2></div>
<div class="grid3">${[['hangeul', 'Alat hangeul', 'Tabel huruf dengan urutan goresan, pembangun suku kata, papan tulis, keyboard dan pemeriksa pelafalan.'], ['kartu', 'Kartu hafalan', 'Pengulangan berjarak: kata yang sulit muncul lebih sering.'], ['kamus', 'Kamus kata', `${num(WORDS.length)} kata dengan pelafalan, arti, tabel bentuk kata dan contoh kalimat resmi.`], ['bicara', 'Latihan berbicara', 'Rekam suaramu dan bandingkan; ada soal gaya TOPIK Speaking.'], ['menulis', 'Latihan menulis', 'Soal 51–54 TOPIK II dengan kertas naskah 원고지, penghitung karakter dan contoh jawaban.'], ['hanja', 'Keluarga hanja', 'Satu suku kata hanja membuka puluhan kata. Kunci menebak kosakata TOPIK II.'], ['peribahasa', 'Peribahasa & idiom', '속담 dan 관용구 dari kamus resmi, dengan arti dan kuis.'], ['progres', 'Progres saya', 'Lihat kemajuanmu dan simpan cadangan.']].map(([h, t, d]) => `<a class="tile" href="#/${h}"><h3>${t}</h3><p>${d}</p></a>`).join('')}</div>`;
  load(`idiom.${LANG}.js`).then(() => { const el = $('#saying'), l = IDIOMS.filter(x => x.t === 's' && x.k.length < 26); if (el && l.length) { const x = l[day * 13 % l.length]; el.innerHTML = `<p class="card-label">Peribahasa hari ini · <span lang="ko">오늘의 속담</span></p><p class="saying" lang="ko">${ko(x.k)} ${sayBtn(x.k, 'sm')}</p><p class="muted" style="margin:0">${esc(x.m)}</p>`; } }).catch(() => { const el = $('#saying'); if (el) el.remove(); });
  return '';
};

/* ----- lesson ----- */
const wordTable = list => `<div class="tbl-wrap"><table class="wt"><tbody>${list.map(w => { const p = pronOf(w); return `<tr><td class="a-col">${sayBtn(w.h, 'sm')}</td><td class="h-col"><button class="hz" type="button" data-word="${esc(w.id)}" lang="ko" title="Lihat detail">${esc(w.h)}</button>${p ? `<small class="pr" lang="ko">[${esc(p)}]</small>` : ''}<small class="p-col">${esc(romOf(w))}</small></td><td class="m-col">${esc(w.m)}${w.or && /[一-龥]/.test(w.or) ? ` <small class="hj" lang="ko">${esc(w.or.replace(/[가-힣\s]+$/, ''))}</small>` : ''}</td><td class="e-col">${w.e || ''}</td></tr>`; }).join('')}</tbody></table></div>`;
const dlgHTML = d => `<div data-dlg><p class="dlg-title"><span lang="ko">${esc(d.ko)}</span> <span class="muted">${esc(d.t)}</span> <button class="btn btn-small" type="button" data-play>${SPK} Putar semua</button></p><div class="dlg">${d.l.map(x => `<div class="dlg-line"><span class="dlg-who" lang="ko">${esc(x[0])}</span><div class="dlg-bub">${line([x[1], x[2]])}</div>${sayBtn(x[1], 'sm')}</div>`).join('')}</div></div>`;
const readHTML = r => `<div class="reading" data-dlg><p class="dlg-title"><span lang="ko">${esc(r.ko)}</span> <span class="muted">${esc(r.t)}</span> <button class="btn btn-small" type="button" data-play>${SPK} Putar semua</button></p>${r.l.map(x => `<div class="rd">${line(x)}</div>`).join('')}</div>`;
VIEWS.lesson = (L, tab) => {
  store.set('last', L.id); if (!Progress.get(L.id)) Progress.mark(L.id, { seen: true });
  const S = L.stage, i = LESSONS.indexOf(L), prev = LESSONS[i - 1], next = LESSONS[i + 1], isQ = tab === 'latihan', ws = wordsOf(L), more = (L.x || []).map(id => WMAP.get(id)).filter(Boolean);
  main.innerHTML = `<div class="page" ${lvStyle(S)}>${crumbs([HOME, [stageLabel(S), '#/tahap/' + S.id], [L.id]])}<header class="page-head"><p class="eyebrow"><span class="rung">${S.no || 'ㄱ'}</span> Pelajaran ${L.id} · ${esc(S.name)}</p><h1>${esc(L.t)} ${KO(esc(L.ko))}</h1></header>
<nav class="tabs" aria-label="Bagian pelajaran"><a href="${lessonHref(L)}"${isQ ? '' : ' aria-current="page"'}>Pelajaran</a><a href="${lessonHref(L)}/latihan"${isQ ? ' aria-current="page"' : ''}>Latihan</a></nav><div id="panel"></div>
<nav class="pager" aria-label="Pelajaran lain">${prev ? `<a href="${lessonHref(prev)}"><small>Sebelumnya</small>${prev.id} · ${esc(prev.t)}</a>` : '<span></span>'}${next ? `<a class="pager-next" href="${lessonHref(next)}"><small>Berikutnya</small>${next.id} · ${esc(next.t)}</a>` : `<a class="pager-next" href="#/ujian"><small>Berikutnya</small>Simulasi ujian</a>`}</nav></div>`;
  const panel = $('#panel'), srs = list => list.map(w => w.id).join(',');
  if (isQ) {
    runQuiz(panel, lessonQuiz(L), { title: `Latihan ${L.id}`, onDone: (pct, after) => { Progress.score(L.id, pct); markNav(); after.innerHTML = `<div class="btn-row" style="justify-content:center;margin-top:12px">${pct >= 80 && next ? `<a class="btn btn-primary" href="${lessonHref(next)}">Lanjut ke ${next.id} ${ARROW}</a>` : `<a class="btn" href="${lessonHref(L)}">Baca lagi pelajarannya</a>`}<button class="btn" type="button" data-fresh>Soal baru</button>${ws.length ? `<button class="btn" type="button" data-srs="${srs(ws)}">+ Kosakata ke kartu</button>` : ''}</div>`; $('[data-fresh]', after).onclick = () => route(); } });
    return `Latihan ${L.id}`;
  }
  let n = 0; const h2 = t => `<h2 class="sec">${++n}. ${t}</h2>`;
  let html = L.o ? `<div class="goals"><p>Setelah pelajaran ini kamu bisa</p><ul>${L.o.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>` : '';
  if (L.html) html += `<div class="prose">${prose(L.html)}</div>`;
  if (ws.length) html += h2(`Kosakata <span class="muted cnt">${ws.length} kata</span>`) + togHTML() + `<div style="margin-top:10px">${wordTable(ws)}</div><p class="muted small">Ketuk kata untuk melihat bentuk-bentuknya dan contoh. Tanda [ ] menunjukkan pelafalan yang berbeda dari tulisannya.</p>`;
  if (L.g) html += h2('Tata bahasa') + L.g.map(g => `<section class="gram"><h3><span class="gp" lang="ko">${esc(g.p)}</span> ${esc(g.t)}</h3><p>${prose(g.x)}</p>${g.tb ? TBL(null, g.tb.map(r => r.map(prose))) : ''}${exHTML(g.ex)}</section>`).join('');
  if (L.d) html += h2('Percakapan') + togHTML() + dlgHTML(L.d) + (L.d.qs && L.d.qs.length ? '<div id="dlg-q"></div>' : '');
  if (L.r) html += h2('Bacaan') + `<p class="muted">Coba baca dulu tanpa arti, lalu jawab pertanyaannya seperti di ujian.</p>${togHTML()}<div style="margin-top:10px">${readHTML(L.r)}</div><div id="read-q" style="margin-top:1.2em"></div>`;
  if (L.n) html += h2('Budaya dan tips') + BOX('id', 'Tahukah kamu?', `<p>${prose(L.n)}</p>`);
  if (more.length) html += h2(`Kosakata tambahan <span class="muted cnt">${more.length} kata</span>`) + `<p class="muted">Kata setema yang juga masuk daftar level ini. Pelajari sedikit demi sedikit; semuanya punya contoh kalimat resmi.</p><details class="more"><summary>Buka daftar</summary>${wordTable(more)}<div class="btn-row"><button class="btn btn-small" type="button" data-srs="${srs(more)}">+ Semua ke kartu hafalan</button></div></details>`;
  panel.innerHTML = html + `<div class="btn-row" style="margin-top:2em"><a class="btn btn-primary" href="${lessonHref(L)}/latihan">Kerjakan latihan ${ARROW}</a>${ws.length ? `<button class="btn" type="button" data-srs="${srs(ws)}">+ Kosakata ke kartu hafalan</button>` : ''}</div>`;
  if ($('#dlg-q')) runQuiz($('#dlg-q'), dlgQs(L).map(q => ({ ...q, play: null, q: '' })), { title: 'Pertanyaan' });
  if (L.r) runQuiz($('#read-q'), readQs(L), { title: 'Pertanyaan bacaan' });
  return `${L.id} ${L.t}`;
};
/* ----- level ----- */
VIEWS.stage = (S, tab) => {
  const ws = S.no ? wordsAt(S) : [], tabs = [['', 'Pelajaran']]; if (S.no) tabs.push(['kosakata', 'Kosakata'], ['tatabahasa', 'Tata bahasa']);
  main.innerHTML = `<div class="page" ${lvStyle(S)}>${crumbs([HOME, [stageLabel(S)]])}<header class="page-head"><p class="eyebrow"><span class="rung">${S.no || 'ㄱ'}</span> ${esc(S.sub)}</p><h1>${esc(S.name)} ${KO(esc(S.ko))}</h1><p class="lede">${esc(S.long || S.blurb)}</p></header>
<nav class="tabs">${tabs.map(([k, t]) => `<a href="#/tahap/${S.id}${k ? '/' + k : ''}"${(tab || '') === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><div id="panel"></div></div>`;
  const p = $('#panel');
  if (tab === 'kosakata') {
    p.innerHTML = `<p>${num(ws.length)} kata. Pilih pelajaran atau kerjakan kuis acak.</p><div class="btn-row"><button class="btn btn-primary" type="button" id="wq">Kuis 15 kata acak</button></div><div id="wqz"></div>${S.lessons.map(L => { const a = [...wordsOf(L), ...(L.x || []).map(id => WMAP.get(id)).filter(Boolean)]; return a.length ? `<details class="more"><summary>${L.id} · ${esc(L.t)} <span class="muted">${a.length}</span></summary>${wordTable(a)}</details>` : ''; }).join('')}`;
    $('#wq').onclick = () => runQuiz($('#wqz'), pick(ws, 15).map((w, i) => i % 3 === 0 ? Q.listen(w, ws) : i % 3 === 1 ? Q.meaning(w, ws) : Q.reverse(w, ws)), { title: 'Kuis kosakata' });
  } else if (tab === 'tatabahasa') {
    p.innerHTML = `<p>Semua pola tata bahasa level ini. Ketuk untuk melihat penjelasan.</p>${S.lessons.flatMap(L => (L.g || []).map(g => `<details class="more"><summary><span class="gp" lang="ko">${esc(g.p)}</span> ${esc(g.t)} <a class="muted" href="${lessonHref(L)}">${L.id}</a></summary><p>${prose(g.x)}</p>${exHTML(g.ex)}</details>`)).join('')}`;
  } else p.innerHTML = `<div class="llist">${S.lessons.map(L => { const st = Progress.get(L.id) || {}; return `<a class="lrow" href="${lessonHref(L)}"><span class="num">${L.id}</span><span><b>${esc(L.t)}</b> <span class="muted" lang="ko">${esc(L.ko)}</span></span><span class="pg-text">${st.done ? '✓ ' + st.best + '%' : st.best ? st.best + '%' : L.nw ? L.nw + ' kata' : ''}</span></a>`; }).join('')}</div>`;
  return S.name;
};
/* ----- flashcards ----- */
VIEWS.kartu = async () => {
  const due = shuffle(SRS.due()), boxes = SRS.boxes(), total = boxes.reduce((a, b) => a + b, 0), mode = store.get('fcMode', 'ko');
  main.innerHTML = `<div class="page">${crumbs([HOME, ['Kartu hafalan']])}<header class="page-head"><p class="eyebrow">Pengulangan berjarak</p><h1>Kartu hafalan ${KO('단어 카드')}</h1><p class="lede">Kartu yang kamu ingat muncul lagi setelah 1, 3, 7, 16, lalu 40 hari. Yang masih ragu diulang besok; yang lupa kembali ke kotak 0.</p></header>
<div class="boxes" style="margin-top:20px">${boxes.map((b, i) => `<span><b>${b}</b>kotak ${i}</span>`).join('')}</div><div class="btn-row" style="margin:10px 0 0"><span class="muted">Sisi depan:</span><div class="view-tog">${[['ko', 'Korea → arti'], ['tr', 'Arti → Korea'], ['au', 'Dengar → arti']].map(([k, t]) => `<button type="button" data-mode="${k}" aria-pressed="${mode === k}">${t}</button>`).join('')}</div></div><div class="fc-wrap" id="fc"></div>
<h2 style="margin-top:36px">Tambah kartu</h2><p>Paling baik: tambahkan kosakata dari pelajaran yang baru selesai. Atau tambahkan 20 kata baru dari satu level:</p><div class="btn-row">${STAGES.filter(s => s.no).map(s => `<button class="btn btn-small" type="button" data-add20="${s.no}">+20 ${stageLabel(s)}</button>`).join('')}</div><p class="muted small">Total: ${total}. Data tersimpan di browser ini saja.</p></div>`;
  $$('[data-mode]').forEach(b => b.onclick = () => { store.set('fcMode', b.dataset.mode); route(); });
  $$('[data-add20]').forEach(b => b.onclick = () => { const a = SRS.all(), order = new Map(LESSONS.map((L, i) => [L.id, i])), l = WORDS.filter(w => w.lv === +b.dataset.add20 && !a[w.id]).sort((x, y) => (order.get(x.ref) ?? 999) - (order.get(y.ref) ?? 999)).slice(0, 20); toast(`${SRS.add(l)} kata ditambahkan.`); route(); });
  const fc = $('#fc'); let i = 0;
  const show = () => {
    if (i >= due.length) { SRS.boxes().forEach((n, k) => { $$('.boxes b')[k].textContent = n; }); fc.innerHTML = `<div class="qcard result" style="margin-top:18px"><p class="score-big">${due.length ? '✓' : '🎉'}</p><p>${due.length ? 'Selesai! Semua kartu hari ini sudah diulang.' : total ? 'Tidak ada kartu yang jatuh tempo sekarang. Kembali lagi besok!' : 'Belum ada kartu. Tambahkan kosakata dari pelajaran atau tombol di bawah.'}</p></div>`; markNav(); return; }
    const w = due[i], p = pronOf(w), front = mode === 'tr' ? `<div class="m" style="font-size:1.6rem;color:var(--ink)">${esc(w.m)}</div>${w.e ? `<div style="font-size:2.4rem">${w.e}</div>` : ''}` : mode === 'au' ? `<button class="btn btn-primary" type="button" data-say="${esc(w.h)}">${SPK} Putar lagi</button>` : `<div class="big-zh" lang="ko">${esc(w.h)}</div>`;
    fc.innerHTML = `<p class="muted" style="text-align:center;margin:18px 0 0">${i + 1} / ${due.length}</p><div class="fc" tabindex="0" role="button" aria-label="Balik kartu"><div class="fc-in"><div class="fc-face">${front}<span class="hint">ketuk untuk membalik</span></div><div class="fc-face fc-back"><div class="big-zh" lang="ko" style="font-size:2.6rem">${esc(w.h)}</div><div class="p">${esc(romOf(w))}${p ? ` [${esc(p)}]` : ''}</div><div class="m">${esc(w.m)} ${w.e || ''}</div>${sayBtn(w.h)}</div></div></div>
<div class="fc-rate" hidden><button class="btn btn-bad" type="button" data-r="0">Lupa<small>ulang hari ini</small></button><button class="btn" type="button" data-r="1">Ragu<small>besok</small></button><button class="btn btn-good" type="button" data-r="2">Ingat<small>${SRS.GAPS[Math.min(5, ((SRS.all()[w.id] || {}).b || 0) + 1)]} hari</small></button></div>`;
    if (mode === 'au') setTimeout(() => Speech.say(w.h), 200);
    const card = $('.fc', fc), flip = () => { card.classList.add('flip'); $('.fc-rate', fc).hidden = false; if (mode !== 'au') Speech.say(w.h); };
    card.onclick = e => { if (!e.target.closest('[data-say]')) flip(); }; card.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    $$('[data-r]', fc).forEach(b => b.onclick = () => { const r = +b.dataset.r; SRS.rate(w, r); if (r === 0) due.push(w); i++; show(); });
  };
  show(); return 'Kartu hafalan';
};
/* ----- dictionary ----- */
VIEWS.kamus = async q0 => {
  main.innerHTML = `<div class="page">${crumbs([HOME, ['Kamus']])}<header class="page-head"><h1>Kamus kata ${KO('낱말 사전')}</h1><p class="lede">Cari dengan hangeul, romanisasi, hanja, atau arti. Bentuk kata kerja juga dikenali: coba <button class="say" type="button" data-q="도와줬어요" lang="ko">도와줬어요</button>.</p></header>
<div class="dict-ctrl" style="margin-top:20px"><input type="search" id="dq" lang="ko" placeholder="한국어, hanguk, belajar…" aria-label="Cari kata" autocomplete="off"><select id="dl" aria-label="Level"><option value="0">Semua level</option>${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}">TOPIK ${n}</option>`).join('')}</select></div><p class="dict-count" id="dc"></p><div id="dr"></div></div>`;
  const inp = $('#dq'), sel = $('#dl'), key = s => s.toLowerCase().replace(/[^a-z]/g, '');
  const draw = () => {
    const q = inp.value.trim().toLowerCase(), lv = +sel.value; let l = WORDS.filter(w => !lv || w.lv === lv);
    if (q) {
      if (/[가-힣]/.test(q)) { const an = uniqBy(q.split(' ').flatMap(t => analyse(t)).map(a => a.w.base || a.w), w => w.id), hit = l.filter(w => w.h.includes(q)).sort((a, b) => (b.h === q) - (a.h === q) || (b.h.startsWith(q)) - (a.h.startsWith(q)) || a.h.length - b.h.length || a.lv - b.lv); l = uniqBy([...hit.filter(w => w.h === q), ...an.filter(w => !lv || w.lv === lv), ...hit], w => w.id); }
      else if (/[一-龥]/.test(q)) l = l.filter(w => w.or && w.or.includes(q)).sort((a, b) => a.or.length - b.or.length || a.lv - b.lv);
      else { const rx = new RegExp('(^|[^a-z])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), k = key(q); l = l.map(w => [w, glosses(w).has(q) ? 0 : k.length > 1 && key(romOf(w)) === k ? 1 : rx.test(w.m.toLowerCase()) ? 2 : k.length > 2 && key(romOf(w)).startsWith(k) ? 3 : 9]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0].lv - b[0].lv).map(x => x[0]); }
    }
    $('#dc').textContent = `${num(l.length)} kata${l.length > 80 ? ' · ditampilkan 80 pertama' : ''}`; $('#dr').innerHTML = l.length ? wordTable(l.slice(0, 80)) : '<p class="muted">Tidak ditemukan.</p>'; View.apply();
  };
  let t; inp.oninput = () => { clearTimeout(t); t = setTimeout(draw, 120); }; sel.onchange = draw; $('[data-q]').onclick = e => { inp.value = e.target.dataset.q; draw(); };
  if (q0) inp.value = q0; draw(); return 'Kamus';
};
/* ----- Hangeul tools ----- */
VIEWS.hangeul = async () => {
  main.innerHTML = `<div class="page">${crumbs([HOME, ['Alat hangeul']])}<header class="page-head"><h1>Alat hangeul ${KO('한글 연습장')}</h1><p class="lede">Semua alat untuk huruf Korea di satu halaman. Belum bisa membaca? Mulai dari <a href="#/l/0-1">pelajaran 0-1</a>.</p></header><div class="prose">
<h2>Konsonan dasar</h2>${W('jamo', 'data-set="ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"')}<h2>Vokal dasar</h2>${W('jamo', 'data-set="ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ"')}<h2>Konsonan ganda dan vokal gabungan</h2>${W('jamo', 'data-set="ㄲㄸㅃㅆㅉㅐㅔㅒㅖㅘㅙㅚㅝㅞㅟㅢ"')}
<h2>Susun suku kata</h2>${W('builder')}<h2>Tulis tangan</h2>${W('trace')}<h2>Mengetik</h2>${W('typing')}<h2>Pelafalan</h2><p>Tulis kata atau kalimat; alat ini menunjukkan bunyi sebenarnya menurut kaidah pelafalan baku.</p>${W('sound')}<h2>Angka dan jam</h2>${W('numbers')}${W('clock')}</div></div>`;
  return 'Alat hangeul';
};
/* ----- hanja families ----- */
VIEWS.hanja = async c => {
  const fam = new Map(); for (const w of WORDS) if (/^[一-龥]+$/.test(w.or || '') && w.or.length === w.h.length) [...w.or].forEach((x, i) => { const k = x + w.h[i]; (fam.get(k) || fam.set(k, []).get(k)).push(w); });
  const top = [...fam].filter(([, l]) => l.length >= 8).sort((a, b) => b[1].length - a[1].length), f = c && fam.get(c);
  const mean = k => HANJA[k[0]] || '';
  if (f) {
    main.innerHTML = `<div class="page">${crumbs([HOME, ['Keluarga hanja', '#/hanja'], [c]])}<header class="page-head"><h1><span lang="ko" style="font-size:3.4rem">${esc(c[0])}</span> <span lang="ko">${esc(c[1])}</span></h1><p class="lede">${mean(c) ? `<b>${esc(mean(c))}</b> · ` : ''}${f.length} kata dalam daftar TOPIK memakai suku kata ini.</p></header>${wordTable(uniqBy(f, w => w.id).sort((a, b) => a.lv - b.lv))}<div class="btn-row" style="margin-top:16px"><button class="btn btn-primary" type="button" data-srs="${f.map(w => w.id).join(',')}">+ Semua ke kartu hafalan</button><a class="btn" href="#/hanja">Semua keluarga</a></div></div>`;
    return c;
  }
  main.innerHTML = `<div class="page">${crumbs([HOME, ['Keluarga hanja']])}<header class="page-head"><h1>Keluarga hanja ${KO('한자어 가족')}</h1><p class="lede">Lebih dari separuh kosakata Korea berasal dari aksara Tionghoa (hanja). Kamu tidak perlu bisa menulisnya; cukup kenali satu suku kata dan maknanya, lalu tebak kata-kata baru.</p></header>
${BOX('ex', 'Contoh', `<p>${prose('學 학 = belajar: 학생 (pelajar), 학교 (sekolah), 대학 (universitas), 유학 (belajar di luar negeri), 과학 (ilmu pengetahuan).')}</p>`)}<div class="hj-grid">${top.map(([k, l]) => `<a class="hj-cell" href="#/hanja/${encodeURIComponent(k)}"><b lang="ko">${k[0]}</b><span lang="ko">${k[1]}</span><small>${esc(mean(k))}</small><i>${l.length}</i></a>`).join('')}</div></div>`;
  return 'Keluarga hanja';
};
/* ----- proverbs and idioms ----- */
const IDIOMS = []; const KID = src => src.split('\n').forEach(l => { const [t, lv, k, m] = l.split('\t'); IDIOMS.push({ t, lv: +lv, k, m }); });
VIEWS.peribahasa = async (tab, _, my) => {
  await load(`idiom.${LANG}.js`); if (my !== turn) return ''; const t = tab === 'idiom' ? 'i' : 's', all = IDIOMS.filter(x => x.t === t);
  main.innerHTML = `<div class="page">${crumbs([HOME, ['Peribahasa & idiom']])}<header class="page-head"><h1>Peribahasa & idiom ${KO('속담과 관용구')}</h1><p class="lede">Di TOPIK II, peribahasa dan idiom muncul di soal bacaan dan menyimak. Pelajari yang sering dipakai dulu.</p></header>
<nav class="tabs"><a href="#/peribahasa"${t === 's' ? ' aria-current="page"' : ''}>Peribahasa 속담</a><a href="#/peribahasa/idiom"${t === 'i' ? ' aria-current="page"' : ''}>Idiom 관용구</a></nav><div class="btn-row" style="margin:16px 0"><button class="btn btn-primary" type="button" id="iq">Kuis 10 soal</button></div><div id="iqz"></div><div class="dict-ctrl"><input type="search" id="is" lang="ko" placeholder="Cari…" aria-label="Cari"></div><p class="dict-count" id="ic"></p><div id="il"></div></div>`;
  const draw = () => { const q = $('#is').value.trim().toLowerCase(), l = all.filter(x => !q || (x.k + ' ' + x.m).toLowerCase().includes(q)); $('#ic').textContent = `${num(l.length)}${l.length > 60 ? ' · ditampilkan 60' : ''}`; $('#il').innerHTML = `<ul class="ex idl">${l.slice(0, 60).map(x => `<li>${sayBtn(x.k)}<span class="h" lang="ko">${ko(x.k)}</span><span class="p">${rmHTML(x.k)}</span><span class="m">${esc(x.m)}</span></li>`).join('')}</ul>`; };
  $('#is').oninput = draw; draw(); $('#iq').onclick = () => { const p = all.filter(x => x.k.length < 30 && x.m.length < 130); runQuiz($('#iqz'), pick(p, 10).map(x => choiceQ({ q: 'Apa maknanya?', show: `<p class="qsent" lang="ko">${esc(x.k)}</p>` }, esc(x.m), pick(p.filter(y => y.m !== x.m), 3).map(y => esc(y.m)), `<span lang="ko">${esc(x.k)}</span> = ${esc(x.m)}`)), { title: t === 's' ? '속담' : '관용구' }); };
  return 'Peribahasa & idiom';
};
/* ----- progress ----- */
VIEWS.progres = async () => {
  const all = Progress.all(), boxes = SRS.boxes(), ex = EXAMS.filter(x => all['exam:' + x.id]);
  main.innerHTML = `<div class="page">${crumbs([HOME, ['Progres']])}<header class="page-head"><h1>Progres saya ${KO('학습 기록')}</h1><p class="lede">Semua data tersimpan di browser ini (tidak ada akun). Simpan cadangan jika ingin pindah perangkat.</p></header>
<h2 class="sec">Pelajaran</h2>${TBL(null, STAGES.map(s => { const g = stagePg(s); return [`<a href="#/tahap/${s.id}">${esc(s.name)}</a>`, `${g.done}/${g.total}`, `<div class="pg-track" ${lvStyle(s)}><span style="width:${g.pct}%"></span></div>`]; }))}
<h2 class="sec">Simulasi ujian</h2>${ex.length ? TBL(['Ujian', 'Terbaik', 'Terakhir'], ex.map(x => [`<a href="#/ujian/${x.id}">${x.name}</a>`, all['exam:' + x.id].best + '%', all['exam:' + x.id].last + '%'])) : '<p class="muted">Belum ada simulasi yang dikerjakan.</p>'}
<h2 class="sec">Kartu hafalan</h2><div class="boxes">${boxes.map((b, i) => `<span><b>${b}</b>kotak ${i}</span>`).join('')}</div>
<h2 class="sec">Cadangan</h2><div class="btn-row"><button class="btn" type="button" id="pexp">Unduh cadangan (.json)</button><label class="btn">Pulihkan dari file<input type="file" accept="application/json" id="pimp" hidden></label><button class="btn btn-bad" type="button" id="preset">Hapus semua progres</button></div></div>`;
  $('#pexp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ v: 1, progress: Progress.all(), srs: SRS.all(), last: store.get('last', '') })], { type: 'application/json' })); a.download = 'korean-ladder.json'; a.click(); };
  $('#pimp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { const d = JSON.parse(t); if (d.progress) store.set('progress', d.progress); if (d.srs) store.set('srs', d.srs); if (d.last) store.set('last', d.last); toast('Progres dipulihkan.'); route(); }).catch(() => toast('File tidak bisa dibaca.')); };
  $('#preset').onclick = () => { if (confirm('Hapus semua progres dan kartu hafalan di browser ini? Ini tidak bisa dibatalkan.')) { store.set('progress', {}); store.set('srs', {}); toast('Progres dihapus.'); route(); } };
  return 'Progres';
};

/* Korean Ladder pages with longer texts: study guide, exams, mock tests, speaking, writing */
const EXAMS = [
  { id: 'topik1', name: 'TOPIK I', lv: 'var(--lv1)', levels: [1, 2], short: 'Level 1–2. Menyimak 30 soal dan membaca 40 soal, total 200 poin.' },
  { id: 'topik2', name: 'TOPIK II', lv: 'var(--lv4)', levels: [3, 4, 5, 6], short: 'Level 3–6. Menyimak 50 soal, menulis 4 soal, membaca 50 soal, total 300 poin.' },
  { id: 'speaking', name: 'TOPIK Speaking', lv: 'var(--lv5)', short: 'Tes berbicara terpisah: 6 tugas, 200 poin, level 1–6.' },
  { id: 'eps', name: 'EPS-TOPIK', lv: 'var(--lv3)', short: 'Tes bahasa untuk calon pekerja program EPS di Korea.' }
];
/* ----- study guide ----- */
VIEWS.mulai = async () => {
  main.innerHTML = `<div class="page">${crumbs([HOME, ['Panduan belajar']])}<header class="page-head"><p class="eyebrow">Untuk pemula</p><h1>Cara belajar dengan Korean Ladder ${KO('시작이 반이다')}</h1><p class="lede">“Memulai itu sudah setengah jalan”, kata peribahasa Korea. Halaman ini membantu langkah pertamamu sampai kamu siap ujian.</p></header><div class="prose" style="margin-top:24px">
<h2>1. Mulai dari hangeul, bukan dari romanisasi</h2><p>${prose('Hangeul punya 14 konsonan dasar dan 10 vokal dasar, dan dirancang supaya mudah dipelajari. Dengan delapan pelajaran Fondasi, kebanyakan orang bisa membaca pelan dalam satu sampai dua minggu. Romanisasi hanya roda bantu: ia tampil otomatis di Fondasi dan TOPIK 1, lalu disembunyikan. Tombolnya ada di setiap pelajaran.')}</p>
<h2>2. Tentukan arahmu</h2>${TBL(['Tujuan', 'Jalur', 'Ujian'], [['Wisata, drama, K-pop', 'Fondasi → TOPIK 1–2', 'TOPIK I'], ['Bekerja lewat program EPS', 'Fondasi → TOPIK 1–2 + kosakata kerja', 'EPS-TOPIK'], ['Kuliah di Korea', 'Fondasi → TOPIK 1–4', 'TOPIK II; banyak kampus meminta level 3 atau 4 (cek syarat kampusmu)'], ['Karier, terjemahan, pascasarjana', 'Semua tahap', 'TOPIK II level 5–6']])}
<h2>3. Mengerjakan satu pelajaran</h2><ol><li><b>Dengar dan tirukan.</b> Ketuk ikon speaker di setiap kata dan kalimat, lalu ucapkan keras-keras.</li><li><b>Ketuk kata di kalimat.</b> Setiap kata bisa diketuk: muncul bentuk kamus, pelafalan, arti, tabel bentuk, dan contoh.</li><li><b>Pahami polanya.</b> Bagian yang disorot di contoh adalah pola yang sedang dipelajari.</li><li><b>Baca dua kali.</b> Kali kedua, matikan arti dan romanisasi.</li><li><b>Kerjakan latihan sampai 80%.</b> Pelajaran lalu ditandai selesai.</li><li><b>Masukkan kosakata ke kartu hafalan</b> dan ulangi setiap hari.</li></ol>
<h2>4. Rutinitas harian</h2>${TBL(null, [['5–10 menit', 'Kartu hafalan yang jatuh tempo'], ['20–25 menit', 'Satu bagian pelajaran baru'], ['5–10 menit', 'Berbicara: rekam 3–5 kalimat, bandingkan dengan contoh']])}
<h2>5. Isi setiap tahap</h2>${TBL(['Tahap', 'Pelajaran', 'Kata', 'Kamu bisa…'], STAGES.map(s => [`<a href="#/tahap/${s.id}">${esc(s.name)}</a>`, s.lessons.length, s.no ? num(wordsAt(s).length) : '–', esc(s.can)]))}
<h2>6. Belajar di luar situs ini</h2><ul><li>${prose('**한국어기초사전** (Basic Korean Dictionary) dari Institut Nasional Bahasa Korea punya versi Indonesia dan Inggris. Daftar kata situs ini berasal dari sana.')} <a href="https://krdict.korean.go.kr/ind">krdict.korean.go.kr</a></li><li>Soal asli dan jadwal ujian ada di situs resmi <a href="https://www.topik.go.kr">topik.go.kr</a>.</li><li>Tonton drama dengan teks Korea, bukan hanya teks terjemahan; catat satu ungkapan per episode.</li></ul>
<p><a class="btn btn-primary" href="#/l/0-1">Mulai pelajaran 0-1 ${ARROW}</a></p></div></div>`;
  return 'Panduan belajar';
};
/* ----- exams ----- */
const REFORM = BOX('tip', 'Kabar terbaru (cek lagi sebelum mendaftar)', '<p>Untuk 2026 diumumkan 6 putaran ujian kertas (PBT), 6 putaran ujian komputer (IBT) dan 3 putaran tes berbicara. Pada 29 September 2026 pemerintah Korea mengumumkan rencana perombakan TOPIK: rancangan baru selesai pertengahan 2027, uji coba 2028, dan berlaku mulai 2029. Sampai saat itu format di halaman ini tetap dipakai. <a href="https://www.topik.go.kr">topik.go.kr</a></p>');
const EXPAGE = {
  topik1: () => `<h2>Format ujian kertas (PBT)</h2>${TBL(['Bagian', 'Soal', 'Waktu', 'Poin'], [['Menyimak 듣기', '30', '40 menit', '100'], ['Membaca 읽기', '40', '60 menit', '100'], ['<b>Total</b>', '<b>70</b>', '<b>100 menit</b>', '<b>200</b>']])}
<p>Lulus level 1: minimal <b>80</b> poin. Lulus level 2: minimal <b>140</b> poin. Tidak ada nilai minimum per bagian; yang dihitung jumlahnya.</p>
<h2>Jenis soal menyimak</h2><ul>${['Memilih jawaban yang tepat untuk satu pertanyaan (네/아니요 …).', 'Memilih lanjutan percakapan (salam, terima kasih, telepon).', 'Menebak tempat dan topik percakapan.', 'Memilih gambar yang cocok.', 'Menentukan isi yang sama dengan percakapan, dan gagasan utama pembicara.'].map(x => `<li>${x}</li>`).join('')}</ul>
<h2>Jenis soal membaca</h2><ul>${['Dua kalimat pendek: tentang apa ini? (keluarga, cuaca, pekerjaan …)', 'Mengisi bagian kosong dengan kata atau partikel yang tepat.', 'Membaca pengumuman, tiket, pesan: mana yang tidak sesuai?', 'Mengurutkan empat kalimat.', 'Teks pendek dengan satu atau dua pertanyaan.'].map(x => `<li>${x}</li>`).join('')}</ul>
<h2>Ujian komputer (IBT)</h2><p>Menurut informasi yang beredar, TOPIK I versi IBT berisi 26 soal menyimak dan 26 soal membaca, sekitar 70 menit, dengan total 400 poin (level 1 mulai 121, level 2 mulai 236). Skala poinnya berbeda dari ujian kertas; pastikan di situs resmi.</p>
${BOX('key', 'Strategi', '<ul><li>Baca pilihan jawaban sebelum audio diputar.</li><li>Soal awal mudah tapi poinnya hampir sama; jangan terburu-buru dan salah di sana.</li><li>Untuk membaca: baca pertanyaannya dulu, lalu cari kata kuncinya di teks.</li><li>Tidak ada pengurangan nilai untuk jawaban salah, jadi jangan kosongkan jawaban.</li></ul>')}`,
  topik2: () => `<h2>Format ujian kertas (PBT)</h2>${TBL(['Sesi', 'Bagian', 'Soal', 'Waktu', 'Poin'], [['1', 'Menyimak 듣기', '50', '60 menit', '100'], ['1', 'Menulis 쓰기', '4', '50 menit', '100'], ['2', 'Membaca 읽기', '50', '70 menit', '100'], ['', '<b>Total</b>', '<b>104</b>', '<b>180 menit</b>', '<b>300</b>']])}
<h2>Nilai lulus</h2>${TBL(['Level', 'Minimal', 'Kira-kira artinya'], [['3', '120', 'lancar untuk kehidupan sehari-hari dan bisa memakai layanan umum'], ['4', '150', 'bisa bekerja sederhana, memahami berita umum'], ['5', '190', 'bisa memakai bahasa Korea di bidang studi atau kerja'], ['6', '230', 'lancar dan tepat di bidang profesional']])}
<h2>Menulis: soal 51–54</h2>${TBL(['Soal', 'Tugas', 'Poin'], [['51', 'Melengkapi pesan atau pengumuman (㉠, ㉡)', '10'], ['52', 'Melengkapi paragraf penjelasan (㉠, ㉡)', '10'], ['53', 'Menjelaskan data atau grafik, 200–300 karakter', '30'], ['54', 'Esai argumentatif, 600–700 karakter', '50']])}<p><a class="btn" href="#/menulis">Latihan menulis ${ARROW}</a></p>
<h2>Jenis soal membaca</h2><ul>${['Tata bahasa: mengisi bagian kosong, mencari ungkapan yang mirip.', 'Iklan dan pengumuman: tentang apa?', 'Grafik dan artikel: mana yang sesuai isi?', 'Mengurutkan kalimat.', 'Judul berita, gagasan utama, sikap penulis, letak kalimat yang hilang.'].map(x => `<li>${x}</li>`).join('')}</ul>
<h2>Ujian komputer (IBT)</h2><p>Menurut panduan yang beredar: 30 soal menyimak, 30 membaca, 3 menulis; sekitar 125 menit; total 600 poin (level 3 mulai 191, level 4 mulai 291, level 5 mulai 361, level 6 mulai 431). Rinciannya bisa berubah; pastikan di situs resmi.</p>
${BOX('key', 'Strategi', '<ul><li>Bagian membaca panjang: jatah rata-rata 1 menit 24 detik per soal. Lewati yang macet, kembali nanti.</li><li>Di menulis, kerjakan 51–53 maksimal 20 menit supaya 54 punya 30 menit.</li><li>Gunakan gaya tulis -(느)ㄴ다/다 di soal 53 dan 54, bukan -아요/어요.</li></ul>')}`,
  speaking: () => `<p>TOPIK Speaking (말하기 평가) dimulai November 2022. Tes ini terpisah dari TOPIK I dan II, memakai komputer dan mikrofon, berisi 6 tugas dalam sekitar 30 menit, dan bernilai 200 poin. Nilai 0–19 berarti tidak lulus; mulai 20 poin kamu mendapat level 1–6. Sampai 2026 tes ini baru diadakan di Korea.</p>
${TBL(['#', 'Tugas', 'Persiapan', 'Menjawab'], [['1', 'Menjawab pertanyaan 질문에 대답하기', '20 detik', '30 detik'], ['2', 'Bermain peran dengan gambar 그림 보고 역할 수행하기', '30 detik', '40 detik'], ['3', 'Bercerita dari gambar 그림 보고 이야기하기', '40 detik', '60 detik'], ['4', 'Melengkapi percakapan 대화 완성하기', '40 detik', '60 detik'], ['5', 'Menjelaskan data 자료 해석하기', '70 detik', '80 detik'], ['6', 'Menyampaikan pendapat 의견 제시하기', '70 detik', '80 detik']])}<p class="muted small">Waktu menurut panduan tahun 2022; cek pedoman terbaru.</p><p><a class="btn btn-primary" href="#/bicara">Latihan berbicara ${ARROW}</a></p>`,
  eps: () => `<p>EPS-TOPIK adalah tes bahasa untuk calon pekerja dalam program izin kerja EPS (Employment Permit System) pemerintah Korea. Indonesia termasuk negara pengirim. Ini ujian yang berbeda dari TOPIK I/II dan diselenggarakan HRD Korea; di Indonesia pendaftarannya lewat BP2MI/KP2MI.</p>
${TBL(null, [['Soal', '40: 20 membaca + 20 menyimak'], ['Waktu', '50 menit'], ['Nilai', '100; batas lulus berbeda menurut sektor dan putaran'], ['Cara', 'komputer atau tablet, pilihan ganda']])}
<h2>Persiapan di situs ini</h2><ol><li>Selesaikan Fondasi dan TOPIK 1–2: tata bahasanya hampir sama.</li><li>Pelajari kata-kata tempat kerja dan keselamatan di bawah ini.</li><li>Baca buku teks standar EPS-TOPIK yang disediakan gratis oleh HRD Korea.</li></ol>
<h2>Kata tempat kerja dan keselamatan</h2>${TBL(null, [['안전모', 'helm pengaman'], ['안전화', 'sepatu pengaman'], ['보호 장갑', 'sarung tangan pelindung'], ['출입 금지', 'dilarang masuk'], ['위험', 'bahaya'], ['고압 전기', 'listrik tegangan tinggi'], ['화기 엄금', 'dilarang menyalakan api'], ['비상구', 'pintu darurat'], ['소화기', 'alat pemadam api'], ['작업복', 'baju kerja'], ['기계를 멈추다', 'menghentikan mesin'], ['야근', 'kerja malam, lembur'], ['월급 명세서', 'slip gaji'], ['근로 계약서', 'kontrak kerja'], ['산업 재해', 'kecelakaan kerja'], ['숙소', 'tempat tinggal'], ['망치', 'palu'], ['나사', 'sekrup'], ['용접', 'pengelasan'], ['포장하다', 'mengemas']].map(([k, m]) => [Z(k), `<span class="py">${esc(roman(k))}</span>`, m]))}`
};
VIEWS.ujian = async (id, sub, my) => {
  const X = EXAMS.find(x => x.id === id);
  if (!X) {
    main.innerHTML = `<div class="page">${crumbs([HOME, ['Ujian']])}<header class="page-head"><h1>Ujian bahasa Korea ${KO('한국어능력시험')}</h1><p class="lede">TOPIK (Test of Proficiency in Korean) adalah ujian resmi bahasa Korea untuk kuliah, kerja dan visa. Sertifikatnya berlaku dua tahun.</p></header><div class="grid3" style="margin-top:24px">${EXAMS.map(x => `<a class="tile" href="#/ujian/${x.id}" style="--lv:${x.lv}"><h3>${x.name}</h3><p>${x.short}</p></a>`).join('')}</div><div style="margin-top:24px">${REFORM}</div></div>`;
    return 'Ujian';
  }
  if (sub === 'simulasi' && X.levels) return mock(X, my);
  main.innerHTML = `<div class="page" style="--lv:${X.lv}">${crumbs([HOME, ['Ujian', '#/ujian'], [X.name]])}<header class="page-head"><h1>${X.name}</h1><p class="lede">${X.short}</p></header>${X.levels ? `<div class="btn-row" style="margin:18px 0"><a class="btn btn-primary" href="#/ujian/${X.id}/simulasi">Kerjakan simulasi ${ARROW}</a>${X.levels.map(n => `<a class="btn" href="#/tahap/t${n}">Pelajaran TOPIK ${n}</a>`).join('')}</div>` : ''}<div class="prose">${EXPAGE[X.id]()}${REFORM}</div></div>`;
  return X.name;
};
/* ----- mock tests: hand-written items (content/bank.txt) plus the reading and dialogue questions of the lessons ----- */
const BANK = []; const KBANK = src => src.split('\n').forEach(l => { const [t, k, q, ...o] = l.split('|'); BANK.push({ t, k, q, o }); });
const PLAN = {   // [section, kind, heading, short, full]
  topik1: [['L', 'answer', 'Pilih jawaban yang tepat. 맞는 대답을 고르십시오.', 3, 4], ['L', 'reply', 'Apa lanjutannya? 이어지는 말을 고르십시오.', 1, 2], ['L', 'place', 'Di mana ini? 여기는 어디입니까?', 2, 4], ['L', 'topic', 'Tentang apa? 무엇에 대해 말하고 있습니까?', 2, 4], ['L', 'dlg', 'Dengarkan percakapan, lalu jawab. 다음을 듣고 물음에 답하십시오.', 7, 16], ['R', 'about', 'Tentang apa ini? 무엇에 대한 이야기입니까?', 2, 3], ['R', 'fill1', 'Isi bagian yang kosong. (&nbsp;)에 들어갈 말을 고르십시오.', 4, 6], ['R', 'sort1', 'Urutan yang benar? 순서대로 맞게 배열한 것을 고르십시오.', 2, 3], ['R', 'read', 'Baca dan jawab. 다음을 읽고 물음에 답하십시오.', 7, 28]],
  topik2: [['L', 'dlg', 'Dengarkan, lalu jawab. 다음을 듣고 물음에 답하십시오.', 15, 50], ['R', 'gram', 'Bentuk yang paling tepat? (&nbsp;)에 들어갈 말로 가장 알맞은 것을 고르십시오.', 3, 4], ['R', 'same', 'Ungkapan yang mirip? 밑줄 친 부분과 의미가 가장 비슷한 것을 고르십시오.', 2, 4], ['R', 'ad', 'Tentang apa ini? 무엇에 대한 글인지 고르십시오.', 2, 4], ['R', 'sort2', 'Urutan yang benar? 순서대로 맞게 배열한 것을 고르십시오.', 2, 3], ['R', 'head', 'Arti judul berita ini? 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.', 1, 3], ['R', 'read', 'Baca dan jawab. 다음을 읽고 물음에 답하십시오.', 10, 32]]
};
async function mock(X, my) {
  const sts = X.levels.map(n => stageById('t' + n)); await Promise.all([need(...sts), load('bank.js')]); if (my !== turn) return '';
  const two = X.id === 'topik2', best = Progress.get('exam:' + X.id);
  main.innerHTML = `<div class="page" style="--lv:${X.lv}">${crumbs([HOME, ['Ujian', '#/ujian'], [X.name, '#/ujian/' + X.id], ['Simulasi']])}<header class="page-head"><h1>Simulasi ${X.name} ${KO('모의고사')}</h1><p class="lede">Soal diambil acak dari bank soal dan bacaan setiap pelajaran, jadi setiap simulasi berbeda. Bentuknya mengikuti ujian, tetapi ini bukan soal resmi.</p></header><div id="mk"><div class="btn-row" style="margin-top:20px"><button class="btn btn-primary" type="button" data-len="0">Versi ringkas · ${two ? '35 soal, 45' : '30 soal, 40'} menit</button><button class="btn" type="button" data-len="1">Versi penuh · ${two ? '100 soal, 130' : '70 soal, 100'} menit</button></div>${two ? '<p class="muted">Bagian menulis dilatih terpisah di halaman Latihan menulis.</p>' : ''}${best ? `<p class="muted">Hasil terbaikmu: ${best.best}%</p>` : ''}</div></div>`;
  $$('[data-len]').forEach(b => b.onclick = () => runMock(X, sts, +b.dataset.len));
  return `Simulasi ${X.name}`;
}
const fromBank = x => { const alt = x.o.slice(0, 4), sort = x.t.startsWith('sort'); const text = x.q.split('/').map(s => s.trim()); return { ...choiceQ({ show: x.k === 'L' ? '' : `<div class="qread" lang="ko">${sort ? text.map((s, i) => `<p>(${'가나다라'[i]}) ${esc(s)}</p>`).join('') : text.map(s => `<p>${esc(s).replace(/_([^_]+)_/g, '<u>$1</u>').replace(/\( *\)/g, '(&emsp;&emsp;)')}</p>`).join('')}</div>`, play: x.k === 'L' ? text.map((s, i) => [i % 2 ? '나' : '가', s]) : null, script: x.k === 'L' ? text : null }, kOpt(alt[0]), alt.slice(1).map(kOpt), '') }; };
function runMock(X, sts, full) {
  const Ls = sts.flatMap(s => s.lessons).filter(L => DATA[L.id]), secs = PLAN[X.id].map(([sec, kind, head, a, b]) => {
    const n = full ? b : a; let qs;
    if (kind === 'dlg' || kind === 'read') { qs = []; const want = {}, l = shuffle(Ls); sts.forEach(s => { want[s.no] = Math.ceil(n / sts.length); }); const src = kind === 'dlg' ? dlgQs : L => readQs(L, true); for (const s of sts) { const g = l.filter(L => L.stage === s).flatMap(L => { const q = src(L); return kind === 'read' && full ? q : pick(q, 1); }); qs.push(...g.slice(0, want[s.no])); } qs = qs.slice(0, n).map(q => ({ ...q, script: q.play && q.play.map(x => x.join(': ')) })); }
    else qs = pick(BANK.filter(x => x.t === kind), n).map(fromBank);
    return { sec, head, qs };
  });
  let k = 0; const all = secs.flatMap(s => s.qs), two = X.id === 'topik2', mins = two ? (full ? 130 : 45) : (full ? 100 : 40), end = Date.now() + mins * 6e4, given = all.map(() => null);
  $('#mk').innerHTML = `<div class="timer" id="tm" role="timer"></div>${secs.map((s, i) => `${!i || secs[i - 1].sec !== s.sec ? `<h2 class="sec">${s.sec === 'L' ? 'Menyimak 듣기' : 'Membaca 읽기'}</h2>` : ''}<div class="part-h"><b>${s.head}</b></div>${s.qs.map(q => { const n = k++; return `<div class="sq" data-n="${n}"><span class="sq-n">${n + 1}</span><div>${q.play ? `<button class="btn btn-small" type="button" data-pl="${n}">${SPK} Putar</button>` : ''}${q.show || ''}<div class="choices">${q.opts.map((o, j) => `<button class="choice" type="button" data-j="${j}"><span class="letter">${'①②③④'[j]}</span>${o}</button>`).join('')}</div><div class="sq-fb"></div></div></div>`; }).join('')}`).join('')}<div class="btn-row" style="margin-top:24px"><button class="btn btn-primary" type="button" id="fin">Selesai dan lihat nilai</button></div><div id="mres"></div>`;
  const mk = $('#mk'), tm = $('#tm'); let over = false;
  const tick = setInterval(() => { if (!document.body.contains(tm)) { clearInterval(tick); return; } const r = Math.max(0, end - Date.now()); tm.innerHTML = `Sisa waktu <b>${Math.floor(r / 6e4)}:${String(Math.floor(r / 1e3) % 60).padStart(2, '0')}</b>`; if (!r && !over) finish(); }, 1000);
  mk.onclick = e => {
    const p = e.target.closest('[data-pl]'); if (p) { Speech.play(all[+p.dataset.pl].play); return; }
    const c = e.target.closest('.choice'); if (!c || over) return; const n = +c.closest('.sq').dataset.n; given[n] = +c.dataset.j; $$('.choice', c.closest('.sq')).forEach(x => x.classList.toggle('sel', x === c));
  };
  function finish() {
    over = true; clearInterval(tick); if (Speech.ok) speechSynthesis.cancel(); let right = 0; const by = { L: [0, 0], R: [0, 0] }; let i = 0;
    secs.forEach(s => s.qs.forEach(q => { const n = i++, ok = given[n] === q.a, el = $(`.sq[data-n="${n}"]`); right += ok; by[s.sec][0] += ok; by[s.sec][1]++; el.classList.add(ok ? 'ok' : 'no'); $$('.choice', el).forEach((c, j) => { c.disabled = true; c.classList.toggle('right', j === q.a); c.classList.toggle('wrong', j === given[n] && !ok); }); $('.sq-fb', el).innerHTML = (q.script ? `<p class="muted" lang="ko">${q.script.map(s => ko(s)).join('<br>')}</p>` : '') + (q.why ? `<p>${q.why}</p>` : ''); }));
    const pct = Math.round(100 * right / all.length), lvl = two ? (pct >= 77 ? 6 : pct >= 64 ? 5 : pct >= 50 ? 4 : pct >= 40 ? 3 : 0) : (pct >= 70 ? 2 : pct >= 40 ? 1 : 0); Progress.score('exam:' + X.id, pct); $('#fin').remove(); tm.remove();
    $('#mres').innerHTML = `<div class="score-box"><h3>Hasil: ${pct}%</h3><p>Menyimak ${by.L.join('/')} · Membaca ${by.R.join('/')}</p><p>${lvl ? `Dengan persentase ini, perkiraan kasarnya <b>TOPIK ${lvl}</b>${two ? ' (tanpa bagian menulis)' : ''}.` : 'Belum mencapai batas level terendah. Ulangi pelajaran yang soalnya salah.'}</p><div class="btn-row"><button class="btn btn-primary" type="button" id="mag">Simulasi baru</button></div></div>`;
    $('#mag').onclick = () => route(); $('#mres').scrollIntoView({ behavior: 'smooth' });
  }
  $('#fin').onclick = () => { const left = given.filter(x => x === null).length; if (left && !confirm(`${left} soal belum dijawab. Selesai sekarang?`)) return; finish(); };
}
/* ----- speaking ----- */
const SPEAK = []; const KSPEAK = l => SPEAK.push(...l);
VIEWS.bicara = async (n, _, my) => {
  View.stage = n ? +n[1] : 0;
  await load(`talk.${LANG}.js`); const done = STAGES.filter(s => s.no); if (n && n[0] === 'u') await need(stageById('t' + n[1])); if (my !== turn) return '';
  const T = SPEAK.find(x => x.id === n), head = (t, k, p, up) => `<div class="page">${crumbs([HOME, ['Latihan berbicara', up ? '#/bicara' : ''], ...(up ? [[t]] : [])])}<header class="page-head"><h1>${t} ${KO(k)}</h1><p class="lede">${p}</p></header>`;
  if (n && n[0] === 'u') {
    const s = stageById('t' + n[1]), l = pick(uniqBy(s.lessons.filter(L => DATA[L.id]).flatMap(sentsOf), x => x[0]).filter(x => x[0].length > 6 && x[0].length < (s.no < 3 ? 26 : 45)), 10);
    main.innerHTML = head(`Dengar dan tirukan · TOPIK ${s.no}`, '듣고 따라 하기', 'Dengarkan, tirukan, rekam, bandingkan. Di Chrome dan Edge ucapanmu juga dikenali otomatis.', true) + togHTML() + l.map(x => `<div class="speak-item">${line(x)}${recHTML(x[0])}</div>`).join('') + `<div class="btn-row"><button class="btn btn-primary" type="button" id="more">10 kalimat lain</button></div></div>`; $('#more').onclick = () => route(); return 'Dengar dan tirukan';
  }
  if (T) {
    main.innerHTML = head(T.t, esc(T.ko), esc(T.x), true) + togHTML() + T.items.map((x, i) => `<div class="speak-item"><p class="qtype">${i + 1}</p>${x.pic ? `<p class="qemoji">${x.pic}</p>` : ''}${x.data ? TBL(null, x.data.map(r => r.map(esc))) : ''}<div class="sq-row">${sayBtn(x.q[0])}<div>${line(x.q)}</div></div><div class="btn-row" style="margin:8px 0"><button class="btn btn-small" type="button" data-cd="${T.prep},${T.ans}">Mulai waktu: ${T.prep} + ${T.ans} detik</button><b class="cd"></b></div>${recHTML('', false)}<details><summary>Contoh jawaban</summary>${exHTML(x.a)}</details></div>`).join('') + '</div>';
    $$('[data-cd]').forEach(b => b.onclick = () => { const out = b.nextElementSibling, [p, a] = b.dataset.cd.split(',').map(Number), t0 = Date.now(); clearInterval(b._t); b._t = setInterval(() => { const s = (Date.now() - t0) / 1000; if (!document.body.contains(b)) { clearInterval(b._t); return; } if (s < p) out.textContent = `Persiapan ${Math.ceil(p - s)}`; else if (s < p + a) out.textContent = `Bicara! ${Math.ceil(p + a - s)}`; else { out.textContent = 'Selesai ✓'; clearInterval(b._t); } }, 200); });
    return T.t;
  }
  main.innerHTML = head('Latihan berbicara', '말하기 연습', 'Mulai dengan menirukan kalimat, lalu kerjakan tugas gaya TOPIK Speaking dengan hitungan waktunya.') + `<h2 class="sec">Dengar dan tirukan</h2><div class="btn-row">${done.map(s => `<a class="btn" href="#/bicara/u${s.no}">TOPIK ${s.no}</a>`).join('')}</div><h2 class="sec">TOPIK Speaking</h2><div class="grid3">${SPEAK.map(x => `<a class="tile" href="#/bicara/${x.id}" style="--lv:var(--lv${x.id.slice(1)})"><h3>${x.id.slice(1)}. ${esc(x.t)}</h3><p lang="ko">${esc(x.ko)}</p><p>${esc(x.x)}</p></a>`).join('')}</div>${BOX('tip', 'Tips', '<ul><li>Jawab dengan kalimat lengkap dan akhiran yang konsisten (-아요/어요 atau -습니다).</li><li>Pakai waktu persiapan untuk kata kunci, bukan kalimat penuh.</li><li>Untuk tugas 5 dan 6 pakai kerangka: inti → alasan → contoh → penutup.</li></ul>')}</div>`;
  return 'Latihan berbicara';
};
/* ----- writing ----- */
const WRITE = []; const KWRITE = l => WRITE.push(...l);
VIEWS.menulis = async (n, _, my) => {
  View.stage = 3;
  await load(`talk.${LANG}.js`); if (my !== turn) return ''; const T = WRITE.find(x => x.id === n);
  if (T) {
    main.innerHTML = `<div class="page">${crumbs([HOME, ['Latihan menulis', '#/menulis'], [T.id]])}<header class="page-head"><h1>Soal ${T.id} · ${esc(T.t)}</h1><p class="lede">${esc(T.x)}</p></header><div class="prose">${T.tips ? BOX('key', 'Kunci nilai', `<ul>${T.tips.map(x => `<li>${prose(x)}</li>`).join('')}</ul>`) : ''}${T.items.map((x, i) => `<h2 class="sec">Soal ${i + 1}</h2><div class="qread" lang="ko">${x.q.map(p => `<p>${esc(p)}</p>`).join('')}</div>${x.data ? TBL(null, x.data.map(r => r.map(c => `<span lang="ko">${esc(c)}</span>`))) : ''}${W('manuscript', `data-key="${T.id}-${i}" ${T.min ? `data-min="${T.min}" data-max="${T.max}"` : ''}`)}<details class="more"><summary>Contoh jawaban</summary>${x.a.length > 3 || T.min ? msHTML(x.a.map(y => y[0]).join(' ').replace(/ ¶ /g, '\n')) : ''}${exHTML(x.a.map(y => [y[0].replace(/¶/g, '').trim(), y[1]]))}</details>`).join('')}</div></div>`;
    return `Menulis ${T.id}`;
  }
  main.innerHTML = `<div class="page">${crumbs([HOME, ['Latihan menulis']])}<header class="page-head"><h1>Latihan menulis ${KO('쓰기 연습')}</h1><p class="lede">Empat soal menulis TOPIK II bernilai 100 poin. Tulis jawabanmu di kertas naskah digital, hitung karakternya, lalu bandingkan dengan contoh jawaban.</p></header><div class="grid3" style="margin-top:24px">${WRITE.map((x, i) => `<a class="tile" href="#/menulis/${x.id}" style="--lv:var(--lv${i + 2})"><h3>${x.id} · ${esc(x.t)}</h3><p>${esc(x.x)}</p></a>`).join('')}</div>
<div class="prose"><h2>Aturan kertas naskah (원고지)</h2><ul><li>Satu suku kata = satu kotak. Kotak pertama setiap paragraf dikosongkan.</li><li>Spasi memakai satu kotak, tetapi tidak setelah titik dan koma, dan tidak di awal baris.</li><li>Angka ditulis dua digit per kotak: 2026 = dua kotak.</li><li>Tanda baca di akhir baris masuk ke kotak terakhir bersama hurufnya.</li></ul>${msHTML('한국어를 배운 지 2년이 되었다. 처음에는 글자도 못 읽었지만, 이제는 짧은 글을 쓸 수 있다.', 3)}<h2>Coba bebas</h2>${W('manuscript', 'data-key="free"')}</div></div>`;
  return 'Latihan menulis';
};
/* meanings of common hanja */
const HANJA = {};
'學belajar,生hidup; lahir; murid,人orang,國negara,語bahasa,大besar,小kecil,中tengah; di dalam,年tahun,日hari; matahari,月bulan,時waktu,間antara,會pertemuan,社perusahaan; masyarakat,長panjang; kepala,場tempat,所tempat,家rumah; keluarga; ahli,電listrik,話perkataan,車kendaraan,書tulisan; buku,食makan,物benda,店toko,室ruangan,校sekolah,院lembaga,員anggota; petugas,力tenaga,動bergerak,事perkara,業usaha; pekerjaan,金uang; logam,費biaya,品barang,女perempuan,男laki-laki,子anak,父ayah,母ibu,友teman,愛cinta,心hati,情perasaan,感merasa,性sifat,體tubuh,病penyakit,藥obat,水air,火api,風angin,地tanah,天langit,山gunung,海laut,花bunga,食makan,飮minum,料bahan; biaya,理alasan; aturan,文tulisan; kalimat,化berubah,美indah,音bunyi,樂musik,歌lagu,畵gambar,映pantulan,演pertunjukan,新baru,古kuno,最paling,高tinggi,上atas,下bawah,前depan; sebelum,後belakang; sesudah,內dalam,外luar,左kiri,右kanan,東timur,西barat,南selatan,北utara,出keluar,入masuk,開membuka,閉menutup,始mulai,終akhir,行pergi; melakukan,來datang,通lewat,交saling; bertukar,道jalan; cara,路jalan,發berangkat; muncul,着tiba,明terang; jelas,安tenang,全seluruh,正benar,不tidak,無tanpa,有ada,非bukan,可bisa,能mampu,意maksud,見melihat,思berpikir,知tahu,記mencatat,問bertanya,答menjawab,題judul; soal,試mencoba,驗menguji,合menyatu; cocok,格aturan; taraf,成menjadi,功jasa,敗kalah,失kehilangan,得memperoleh,利untung,用memakai,便nyaman,重berat; penting,要penting,主utama; tuan,民rakyat,市kota; pasar,政pemerintahan,法hukum,治memerintah,經mengatur; melewati,濟menolong,産menghasilkan,消habis,價harga,分membagi,部bagian,個satuan,數angka,量jumlah,度derajat,第urutan,一satu,三tiga,百seratus,公umum,共bersama,同sama,別berbeda; berpisah,特khusus,世dunia; generasi,界batas; dunia,自sendiri,然demikian,由sebab,他lain,者orang yang,手tangan,工kerja,作membuat,作membuat,用memakai,結mengikat,果hasil; buah,原asal,因sebab,實nyata,現sekarang; muncul,在ada di,代ganti; zaman,表permukaan; menyatakan,示menunjukkan,告memberitahu,廣luas,報melapor,信percaya; pesan,言perkataan,說menjelaskan,論membahas,議berunding,定menetapkan,決memutuskan,選memilih,擧mengangkat,加menambah,減mengurangi,增bertambah,進maju,退mundur,步langkah,運bergerak; nasib,轉berputar,變berubah,保menjaga,護melindungi,健sehat,康sehat,生hidup,活hidup,命nyawa; perintah,死mati,老tua,少sedikit; muda,强kuat,弱lemah,平datar; damai,和damai; selaras,戰perang,爭berebut,軍tentara,警waspada,察mengamati,調menyelaraskan; menyelidiki,査memeriksa,硏mengkaji,究meneliti,科bidang ilmu,技keterampilan,術teknik; seni,機mesin; kesempatan,械alat,建mendirikan,設memasang,計menghitung; rencana,劃menggambar garis,資modal,本asal; dasar,基dasar,初awal,末akhir,期masa,休istirahat,約janji; kira-kira,束mengikat,關berhubungan,係ikatan,相saling,對berhadapan,反berlawanan,向arah,方arah; cara,面muka; sisi,線garis,點titik,形bentuk,式bentuk; cara,樣rupa,色warna,紙kertas,服baju,衣baju,夫suami,婦istri,親dekat; orang tua,族suku; keluarga,兄kakak laki-laki,弟adik laki-laki,姓marga,名nama,客tamu,席tempat duduk,位kedudukan,級tingkat,上atas,傳menyampaikan,統menyatukan,制aturan,度derajat,責tanggung jawab,任tugas,權kuasa,律hukum,犯melanggar,罪dosa,害kerugian,危bahaya,險berbahaya,急mendesak,速cepat,快senang,樂senang,苦pahit; menderita,難sulit,易mudah,過melewati; berlebih,程jalan; taraf,標tanda,準patokan,目mata; tujuan,的sasaran; bersifat,接menyambung,連menyambung,續melanjutkan,送mengirim,受menerima,授memberi,給memberi,提mengajukan,供menyediakan,支menopang; membayar,持memegang,收mengumpulkan,集berkumpul,團kelompok,體tubuh,組menyusun,織menenun'.split(',').forEach(x => { const c = [...x][0]; if (/[一-龥]/.test(c)) HANJA[c] = x.slice(c.length); });

KINDEX([{"id":"fondasi","no":0,"ko":"한글","lv":"var(--lv0)","name":"Fondasi: Hangeul","sub":"Membaca dan mengucapkan","blurb":"Huruf Korea dari nol: vokal, konsonan, batchim, dan cara kata benar-benar diucapkan.","long":"Delapan pelajaran untuk bisa membaca, menulis dan mengetik hangeul, lalu memahami perubahan bunyi yang membuat tulisan dan ucapan berbeda.","can":"membaca hangeul dengan suara keras","lessons":[["0-1","아 어 오 우","Vokal dasar dan cara kerja hangeul",0],["0-2","가 나 다","Konsonan dasar",0],["0-3","야 여 요 유","Vokal dengan y dan ㅐ ㅔ",0],["0-4","카 까","Bunyi berembus dan bunyi tegang",0],["0-5","와 워 위","Vokal gabungan",0],["0-6","받침","Batchim: konsonan akhir",0],["0-7","소리의 변화","Tulisan dan ucapan: perubahan bunyi",0],["0-8","첫인사","Salam, urutan kalimat, dan mengetik",0]]},{"id":"t1","no":1,"ko":"1급","lv":"var(--lv1)","name":"TOPIK 1 · Pemula","sub":"Kalimat pertama","blurb":"Perkenalan, angka, waktu, makanan, belanja, transportasi: kalimat pendek untuk bertahan sehari-hari.","long":"26 pelajaran dengan pola dasar bahasa Korea: partikel, bentuk -아요/어요 dan -습니다, lampau, akan, ingin, bisa, harus.","can":"memperkenalkan diri, memesan, berbelanja, bertanya jalan","lessons":[["1-1","안녕하세요?","Halo, saya Rina",26],["1-2","어느 나라 사람이에요?","Asal negara dan pekerjaan",32],["1-3","이게 뭐예요?","Benda: ini, itu, dan milik siapa",33],["1-4","어디에 있어요?","Ada di mana?",33],["1-5","전화번호가 몇 번이에요?","Angka, telepon, dan harga",32],["1-6","가족이 몇 명이에요?","Keluarga dan angka asli Korea",40],["1-7","매일 뭐 해요?","Kegiatan sehari-hari",38],["1-8","어디에 가요?","Pergi ke mana?",36],["1-9","몇 시예요?","Jam dan jadwal",35],["1-10","생일이 언제예요?","Tanggal, hari, dan janji",44],["1-11","뭘 좋아해요?","Makanan dan kesukaan",47],["1-12","비빔밥 하나 주세요","Memesan di rumah makan",45],["1-13","이 바지 얼마예요?","Belanja pakaian",41],["1-14","무슨 색을 좋아해요?","Warna dan penampilan",42],["1-15","날씨가 어때요?","Cuaca dan musim",38],["1-16","주말에 뭐 했어요?","Bercerita tentang akhir pekan",38],["1-17","취미가 뭐예요?","Hobi dan kemampuan",38],["1-18","지하철로 가요","Naik kendaraan umum",37],["1-19","길 좀 가르쳐 주세요","Menanyakan jalan",46],["1-20","머리가 아파요","Tubuh dan sakit",40],["1-21","우리 집을 소개할게요","Rumah dan perabot",41],["1-22","여보세요?","Telepon dan membuat janji",39],["1-23","선물을 드렸어요","Hadiah dan bahasa hormat",46],["1-24","한국어 공부가 어때요?","Belajar bahasa Korea",46],["1-25","귀여운 고양이","Orang dan hewan",45],["1-26","방학에 뭐 할 거예요?","Rencana dan perjalanan",37]]},{"id":"t2","no":2,"ko":"2급","lv":"var(--lv2)","name":"TOPIK 2 · Pemula lanjut","sub":"Bercerita tentang sehari-hari","blurb":"Menghubungkan kalimat: alasan, syarat, pengalaman, rencana, dugaan, dan bahasa hormat.","long":"21 pelajaran untuk kebutuhan sehari-hari dan fasilitas umum: bank, kantor pos, rumah sakit, pindah rumah, hari raya, pekerjaan.","can":"mengurus keperluan sehari-hari dan bercerita tentang pengalaman","lessons":[["2-1","오랜만이에요","Perkenalan dan hubungan",36],["2-2","둘째 딸이에요","Keluarga besar",39],["2-3","성격이 어때요?","Sifat dan penampilan",40],["2-4","기분이 어때요?","Perasaan",41],["2-5","비가 올 것 같아요","Cuaca dan alam",38],["2-6","제주도에 가 봤어요?","Wisata dan pemesanan",42],["2-7","길이 막히니까 지하철을 타세요","Lalu lintas dan letak",46],["2-8","김치볶음밥을 만들어요","Memasak",47],["2-9","뭐 먹을래요?","Aneka makanan dan memilih",51],["2-10","교환할 수 있어요?","Pakaian, mode, dan penukaran barang",42],["2-11","통장을 만들고 싶어요","Bank dan uang",42],["2-12","이사했어요","Pindah rumah",46],["2-13","빨리 나으세요","Rumah sakit dan perawatan",38],["2-14","건강을 지키려면","Kebiasaan sehat",43],["2-15","학교생활","Kehidupan kampus",40],["2-16","어떻게 생각해요?","Pendapat dan alasan",47],["2-17","직장 생활","Dunia kerja",49],["2-18","택배를 보내려고 하는데요","Internet, kiriman, dan benda",36],["2-19","경기를 보러 가자!","Budaya dan olahraga",31],["2-20","새해 복 많이 받으세요","Hari raya dan pernikahan",31],["2-21","제가 사는 도시","Kota dan masyarakat",39]]},{"id":"t3","no":3,"ko":"3급","lv":"var(--lv3)","name":"TOPIK 3 · Menengah","sub":"Mandiri dalam kehidupan sosial","blurb":"Topik sosial yang akrab, kutipan tidak langsung, sebab-akibat, dan gaya bahasa tulis.","long":"Teks lebih panjang tentang kehidupan, hubungan, kesehatan, konsumsi dan budaya. Mulai level ini setiap pelajaran punya kosakata inti dari teks dan kosakata tambahan setema.","can":"bergaul, memakai layanan umum, membaca artikel ringan","lessons":[["3-1","첫인상과 인간관계","Kesan pertama dan pergaulan",16],["3-2","집을 구하고 있어요","Mencari tempat tinggal",21],["3-3","먹을 만한 음식","Makanan yang patut dicoba",23],["3-4","날씨가 변덕스러워요","Cuaca yang berubah-ubah",36],["3-5","실수를 했어요","Cerita tentang kesalahan",16],["3-6","건강이 최고예요","Kesehatan",21],["3-7","감정을 표현해요","Mengungkapkan emosi",15],["3-8","제 성격의 장단점","Kelebihan dan kekurangan sifat",24],["3-9","현명한 소비","Belanja yang bijak",20],["3-10","길에서 생긴 일","Di perjalanan",13],["3-11","잊지 못할 여행","Perjalanan tak terlupakan",18],["3-12","공부하는 방법","Cara belajar",22],["3-13","회사 생활 이야기","Kehidupan kantor",24],["3-14","옷차림과 외모","Penampilan",30],["3-15","취미 생활","Hobi dan waktu luang",25],["3-16","관공서 이용하기","Mengurus keperluan di kantor pemerintah",26],["3-17","공연을 봤어요","Pertunjukan dan film",26],["3-18","뉴스와 인터넷","Berita dan internet",20],["3-19","사건과 사고","Peristiwa dan kecelakaan",23],["3-20","사랑과 결혼","Cinta dan pernikahan",20],["3-21","집안일은 누가 해요?","Pekerjaan rumah tangga",14],["3-22","지구를 지켜요","Menjaga lingkungan",20],["3-23","문화의 차이","Perbedaan budaya",14],["3-24","말의 힘","Kekuatan kata-kata",16]]},{"id":"t4","no":4,"ko":"4급","lv":"var(--lv4)","name":"TOPIK 4 · Menengah lanjut","sub":"Kerja, berita, budaya","blurb":"Berita, dunia kerja, data dan pendapat; ungkapan yang membedakan tulisan dari obrolan.","long":"Pelajaran untuk memahami berita umum dan menulis paragraf yang runtut, bekal soal 51–53.","can":"bekerja sederhana dalam bahasa Korea dan memahami berita","lessons":[["4-1","달라지는 가족","Keluarga yang berubah",30],["4-2","취업과 진로","Karier dan pekerjaan",23],["4-3","물가와 생활","Harga dan biaya hidup",23],["4-4","교육을 말하다","Bicara tentang pendidikan",13],["4-5","기술이 바꾼 일상","Teknologi yang mengubah keseharian",20],["4-6","몸을 돌보는 습관","Kebiasaan merawat tubuh",21],["4-7","마음의 건강","Kesehatan mental",11],["4-8","기후 위기","Krisis iklim",25],["4-9","역사를 만나다","Bertemu sejarah",33],["4-10","소리와 그림","Seni suara dan rupa",23],["4-11","한류와 대중문화","Hallyu dan budaya populer",26],["4-12","법과 약속","Hukum dan aturan",17],["4-13","도시와 농촌","Kota dan desa",13],["4-14","인구의 변화","Perubahan penduduk",20],["4-15","말이 통하는 사이","Nyambung bicara",8],["4-16","땀 흘리는 즐거움","Olahraga",10],["4-17","나눔과 봉사","Berbagi dan sukarela",22],["4-18","제주도에서","Di Pulau Jeju",21],["4-19","음식에 담긴 이야기","Cerita di balik makanan",25],["4-20","숫자로 말하기","Bicara dengan angka",16],["4-21","표준어와 사투리","Bahasa baku dan dialek",20],["4-22","글 읽는 저녁","Malam membaca",12],["4-23","직업의 미래","Masa depan pekerjaan",13],["4-24","토론합시다","Mari berdebat",15]]},{"id":"t5","no":5,"ko":"5급","lv":"var(--lv5)","name":"TOPIK 5 · Mahir","sub":"Studi dan profesi","blurb":"Ekonomi, lingkungan, sains, hukum, sejarah: bahasa formal untuk kuliah dan pekerjaan.","long":"Teks akademik dan opini, dengan tata bahasa formal yang sering keluar di TOPIK II.","can":"mengikuti kuliah, menulis laporan, berdebat","lessons":[["5-1","세대와 세대 사이","Antargenerasi",17],["5-2","함께 사는 사회","Masyarakat yang hidup bersama",18],["5-3","창업의 꿈","Mimpi berwirausaha",18],["5-4","광고의 기술","Teknik iklan",19],["5-5","정치와 시민","Politik dan warga",27],["5-6","언론을 읽는 눈","Membaca media dengan kritis",21],["5-7","과학이 풀어 준 궁금증","Rasa ingin tahu yang dijawab sains",24],["5-8","생명과 윤리","Kehidupan dan etika",15],["5-9","에너지와 선택","Energi dan pilihan",27],["5-10","이순신과 바다","Yi Sun-sin dan laut",25],["5-11","집의 지혜","Kearifan rumah tradisional",18],["5-12","그림 속 사람들","Orang-orang dalam lukisan",25],["5-13","이야기를 읽다","Membaca cerita",23],["5-14","작심삼일","Tekad tiga hari",14],["5-15","행복이란 무엇인가","Apa itu bahagia?",22],["5-16","존댓말의 세계","Dunia bahasa hormat",17],["5-17","일과 삶의 균형","Keseimbangan kerja dan hidup",12],["5-18","경기장의 규칙","Aturan di arena",12],["5-19","규정을 읽다","Membaca peraturan",19],["5-20","학교 밖의 배움","Belajar di luar sekolah",11],["5-21","세계가 지키는 유산","Warisan yang dijaga dunia",22],["5-22","보내는 마음","Melepas kepergian",21],["5-23","식탁 위의 세계","Dunia di meja makan",15],["5-24","논리를 세우다","Membangun logika",9]]},{"id":"t6","no":6,"ko":"6급","lv":"var(--lv6)","name":"TOPIK 6 · Sangat mahir","sub":"Nuansa dan ketepatan","blurb":"Sastra, filsafat, politik, bahasa itu sendiri: nuansa halus dan gaya yang tepat.","long":"Puncak tangga: esai, kritik, sastra dan pidato, dengan ungkapan yang membuat tulisanmu terdengar matang.","can":"memakai bahasa Korea dengan tepat di hampir semua situasi","lessons":[["6-1","기계가 판단하는 시대","Zaman ketika mesin menilai",14],["6-2","나이 듦을 배우다","Belajar menua",9],["6-3","부의 그늘","Bayang-bayang kekayaan",12],["6-4","갈라진 땅","Tanah yang terbelah",9],["6-5","기적의 이면","Sisi lain keajaiban",7],["6-6","만세 소리","Seruan kemerdekaan",14],["6-7","별을 노래하는 마음","Hati yang menyanyikan bintang",10],["6-8","옛글에서 길을 찾다","Mencari jalan dalam tulisan kuno",19],["6-9","편지로 싸운 두 학자","Dua sarjana yang berdebat lewat surat",7],["6-10","글자에 담긴 과학","Ilmu di balik huruf",11],["6-11","옮길 수 없는 말","Kata yang tak terterjemahkan",11],["6-12","뇌의 풍경","Lanskap otak",6],["6-13","우주를 향하여","Menuju antariksa",9],["6-14","유전자를 자르는 가위","Gunting gen",11],["6-15","국경을 넘는 물건들","Barang lintas batas",13],["6-16","뜨는 동네의 그림자","Bayangan kampung yang naik daun",13],["6-17","영화를 해부하다","Membedah film",3],["6-18","아리랑 고개","Bukit Arirang",12],["6-19","비어 있어 아름다운","Indah karena kosong",3],["6-20","죄와 벌","Kejahatan dan hukuman",14],["6-21","펜의 무게","Bobot sebuah pena",7],["6-22","철조망 너머의 숲","Hutan di balik kawat berduri",18],["6-23","사설을 읽다","Membaca tajuk rencana",6],["6-24","길 위에서","Di atas perjalanan",1]]}]);
buildNav(); updateThemeBtn(); Speech.init();
load('w.id.js').then(route, route);
if ('serviceWorker' in navigator && /^http/.test(location.protocol)) navigator.serviceWorker.register(ROOT + 'sw.js').catch(() => { /* not available */ });
