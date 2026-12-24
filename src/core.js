/* Korean Ladder core: helpers, storage, speech, words, lessons, progress and flashcards.
   Text for the reader is written {{Indonesian||English}}; build.js makes one file per language. */
'use strict';
const LANG = '{{id||en}}';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const uniqBy = (a, f) => { const s = new Set(); return a.filter(x => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };
const num = n => n.toLocaleString('{{id-ID||en-GB}}');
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
    if (!this.ok) { toast('{{Browser ini tidak bisa memutar suara. Coba Chrome, Edge atau Safari terbaru.||This browser cannot play speech. Try a current Chrome, Edge or Safari.}}'); return false; }
    if (!this.voices.length) toast('{{Suara Korea belum terpasang di perangkat ini, jadi mungkin tidak terdengar. Petunjuknya ada di tombol speaker di atas.||No Korean voice is installed on this device, so you may hear nothing. The speaker button at the top explains how to add one.}}', 5200);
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
const POS = { n: '{{kata benda||noun}}', v: '{{kata kerja||verb}}', a: '{{kata sifat||adjective}}', ad: '{{kata keterangan||adverb}}', d: '{{kata penentu||determiner}}', dn: '{{satuan / kata terikat||counter, bound noun}}', nu: '{{bilangan||numeral}}', pr: '{{kata ganti||pronoun}}', i: '{{kata seru||interjection}}', x: '{{imbuhan||affix}}', p: '{{partikel||particle}}' };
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
const sayBtn = (h, cls = '') => `<button class="ico ${cls}" type="button" data-say="${esc(plain(h))}" aria-label="{{Dengarkan||Listen to}} ${esc(plain(h))}" title="{{Dengarkan||Listen}}">${SPK}</button>`;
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
