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
if (typeof module !== 'undefined') module.exports = { JL, JV, JT, dec, com, isSyl, lastT, hasBatchim, soundRun, setPron, PRON, soundWord, sound, untense, roman, stems, conjugate, jamo, lexAdd, lexClear, analyse, analyseIn, LEX, PSET, addT, withT };
