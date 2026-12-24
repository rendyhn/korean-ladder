#!/usr/bin/env node
/* Korean Ladder build: src/ + content/ → index.html, en/index.html, app.<lang>.js, style.css, data/, sw.js
   node build.js           build the site
   node build.js --check   check the lessons only (words that are not in the dictionary, missing fields, bad questions) */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), H = require('./src/hangul.js'), { loadWords } = require('./tools/words.js');
const R = f => fs.readFileSync(path.join(__dirname, f), 'utf8'), has = f => fs.existsSync(path.join(__dirname, f)), W = (f, s) => { fs.mkdirSync(path.dirname(path.join(__dirname, f)), { recursive: true }); fs.writeFileSync(path.join(__dirname, f), s); };
const CHECK = process.argv.includes('--check'), VERBOSE = process.argv.includes('-v'), LANGS = ['id', 'en'];
const problems = [], warn = m => problems.push(m);
const tr = (s, k) => s.replace(/\{\{([\s\S]*?)\|\|([\s\S]*?)\}\}/g, (_, a, b) => k ? b : a);
const js = s => JSON.stringify(s).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, ' ');
const STAGES = require('./content/stages.js');

/* ---------- lessons ---------- */
function parseLessons(no) {
  const f = `content/s${no}.txt`; if (!has(f)) return [];
  const out = []; let L = null, g = null, box = null, n = 0;
  for (const raw of R(f).split('\n')) {
    n++; const l = raw.trim(); if (!l || l.startsWith('//')) continue;
    const c = l[0], rest = l.slice(1).trim(), at = `s${no}:${n}`, two = s => { const p = s.split('||').map(x => x.trim()); if (p.length !== 2 || !p[0] || !p[1]) warn(`${at} needs "id || en": ${s.slice(0, 50)}`); return p; };
    if (c === '@') { const [id, ko, a, b] = rest.split('|'); if (!b) warn(`${at} title`); L = { id, ko, t: [a, b], o: [], g: [], names: [], html: '', quiz: [], extra: [], theme: '' }; out.push(L); g = box = null; }
    else if (c === '>') L.o.push(rest.split('~').map(x => x.trim()));
    else if (c === '#') { const [p, a, b] = rest.split('|'); if (!b) warn(`${at} grammar heading`); g = { p, t: [a, b], x: ['', ''], tb: [], ex: [] }; L.g.push(g); box = g.ex; }
    else if (c === '=') { const t = two(rest); g.x = g.x.map((x, i) => (x ? x + ' ' : '') + t[i]); }
    else if (c === ':') g.tb.push(rest.split('¦').map(x => x.trim()));
    else if (c === '%') { const [ko, a, b] = rest.split('|'); if (!b) warn(`${at} dialogue title`); L.d = { ko, t: [a, b], l: [], qs: [] }; box = L.d; }
    else if (c === '&') { const [ko, a, b] = rest.split('|'); if (!b) warn(`${at} reading title`); L.r = { ko, t: [a, b], l: [], qs: [] }; box = L.r; }
    else if (l.startsWith('??')) { const p = l.slice(2).split(/\|(?![^{}]*\}\})/).map(x => x.trim()); if (p.length < 6) warn(`${at} quiz line`); L.quiz.push(p); }
    else if (c === '?') { const p = rest.split('|').map(x => x.trim()); if (p.length !== 6 || new Set(p.slice(1, 5)).size !== 4 || !box || !box.qs || !(+p[5] >= 1 && +p[5] <= box.l.length)) warn(`${at} question: ${rest}`); box.qs.push([...p.slice(0, 5), +p[5]]); }
    else if (c === '!') L.n = two(rest);
    else if (c === '*') L.names.push(...rest.split(',').map(x => x.trim()));
    else if (c === '+') L.extra.push(...rest.split(',').map(x => x.trim()));
    else if (c === '~') L.theme = rest;
    else if (c === '<') L.html += l + '\n';
    else {
      const p = l.split('|').map(x => x.trim()); if (p.length !== 3 || !p[1] || !p[2]) { warn(`${at} needs 3 parts: ${l.slice(0, 60)}`); continue; }
      if (/[가-힣]/.test(p[1] + p[2])) warn(`${at} Hangeul in a translation: ${l.slice(0, 60)}`);
      if (box === L.d && box) { const m = p[0].match(/^([^:]{1,8}):\s*(.+)$/); if (!m) { warn(`${at} speaker missing`); continue; } box.l.push([m[1], m[2], [p[1], p[2]]]); }
      else if (box === L.r && box) box.l.push([p[0], [p[1], p[2]]]);
      else if (box) box.push([p[0], [p[1], p[2]]]); else warn(`${at} stray line`);
    }
  }
  return out;
}
const S = STAGES.map(s => ({ ...s, lessons: parseLessons(s.no) })), ALL = S.flatMap(s => s.lessons.map(L => Object.assign(L, { st: s.no })));
const sents = L => [...L.g.flatMap(g => g.ex.map(x => x[0])), ...(L.d ? L.d.l.map(x => x[1]) : []), ...(L.r ? L.r.l.map(x => x[0]) : [])].map(s => s.replace(/[\[\]]/g, ''));

/* ---------- words ---------- */
const { D, used, lessons: lists } = loadWords(m => warn(m));
const over = new Map(has('content/gloss.tsv') ? R('content/gloss.tsv').split('\n').filter(l => l && l[0] !== '#').map(l => { const [k, id, en, e] = l.split('\t'); return [k, { id, en, e }]; }) : []);
const words = [], byKey = new Map();
const addWord = w => { words.push(w); byKey.set(w.key, w); (w.keys || []).forEach(k => byKey.set(k, w)); return w; };
for (const [id, list] of lists) for (const w of list) addWord({ key: w.own ? w.h : w.src[0].key, keys: w.src.map(x => x.key), h: w.h, pos: w.pos, lv: w.lv, or: w.or || '', irr: w.irr || '', pron: w.pron || '', der: w.der || '', id: w.id, en: w.en, e: w.e || '', ref: id, pat: w.pat || '', ex: w.ex || '', hn: w.hn || '', own: w.own });
const toks = s => new Set((s || '').toLowerCase().split(/[;,]/).map(x => x.trim()).filter(Boolean)), alike = (a, b) => ['id', 'en'].some(k => { const t = toks(b[k]); return [...toks(a[k])].some(x => t.has(x)); });
const later = new Map();
for (const x of D.all) if (!used.has(x)) {
  const o = over.get(x.key) || {}, id = o.id || x.id, en = o.en || x.en, same = (later.get(x.h) || []).find(y => y.band === x.band && y.pos !== x.pos && alike(y, { id, en }) && !/[va]$/.test(x.pos + y.pos));
  if (same) { same.keys.push(x.key); byKey.set(x.key, same); same.der = same.der || x.der; continue; }
  const w = addWord({ key: x.key, keys: [], h: x.h, pos: x.pos, band: x.band, lv: 0, or: x.or, irr: x.irr, pron: x.pron, der: x.der, id, en, e: o.e || '', ref: '', pat: x.pat, ex: x.ex, hn: x.hn });
  (later.get(x.h) || later.set(x.h, []).get(x.h)).push(w);
}
{ const heads = new Set(words.map(w => w.h)); for (const w of words) if (w.der) { if ((heads.has(w.h + '하다') && w.key !== '일1') || (w.h.length === 1 && !/^(말1|일1|절2|뜻|답|탓|욕|벌4|해3|화1)$/.test(w.key))) w.der = w.der.replace(/[va]/g, ''); if (heads.has(w.h + '되다')) w.der = w.der.replace(/p/g, ''); } }
/* rank: how common a word is, from how often it stands in the examples of the dictionary and in the lessons */
H.lexClear();
for (const w of words) { if (w.pron) H.setPron(w.h, w.pron); H.lexAdd(w); if (w.der) { if (/[va]/.test(w.der)) H.lexAdd({ h: w.h + '하다', pos: /a/.test(w.der) ? 'a' : 'v', irr: '', base: w }); if (/p/.test(w.der)) H.lexAdd({ h: w.h + '되다', pos: 'v', irr: '', base: w }); } }
for (const w of words) for (const t of w.ex.split(/\s+/)) { const a = H.analyse(t)[0]; if (a) { const b = a.w.base || a.w; b.freq = (b.freq || 0) + 1; } }
const NAMES = ['지훈', '서연', '민수야', '경복궁', '반둥', '홍대', '리나', '민수', '수진', '마이클', '유미', '흐엉', '김민수', '박수진', '서울아파트', '초코', '설악산', '혜화역', '홍대입구역', '공항철도', '태안', '의정부', '이순신', '세종', '명량', '유관순', '윤동주', '후쿠오카', '봉화', '정선', '구텐베르크', '직지', '점순', '미셸', '이황', '정조', '강화도', '전태일', '이덕무', '기대승', '김정희', '이상적', '전형필', '한강', '누리호', '이세돌', '마나예요', '무라카미', '김유정', '하루키', '캐번디시'];
/* core words of the lessons of TOPIK 3-6: the words of the dictionary list that the lesson uses for the first time */
const SENSE = new Map(); for (const l of R('content/sense.txt').split('\n')) if (l && l[0] !== '#') { const [id, ...k] = l.trim().split(/\s+/); for (const x of k) if (!byKey.has(x.replace(/^-/, ''))) warn(`sense.txt ${id}: ${x} does not exist`); SENSE.set(id, [...new Set([...(SENSE.get(id) || []), ...k])]); }
const unknown = new Map(), above = new Map(), usedIn = new Set();
for (const L of ALL) {
  const st = L.st, names = [...NAMES, ...L.names]; L.words = st <= 2 ? (lists.get(L.id) || []).map(w => w.own ? w.h : w.src[0].key) : []; L.sense = SENSE.get(L.id) || []; L.keys = new Set([...L.words, ...L.extra, ...L.sense]);
  for (const k of L.extra) { const w = byKey.get(k); if (!w) { warn(`${L.id}: extra word ${k} does not exist`); continue; } if (st > 2 && !w.ref) { w.ref = L.id; w.lv = st; L.words.push(w.key); } }
  for (const s of sents(L)) for (const [i, raw] of s.split(/\s+/).entries()) {
    const t = raw.replace(/^[^가-힣A-Za-z0-9]+|[^가-힣A-Za-z0-9]+$/g, ''); if (!/[가-힣]/.test(t) || /[ㄱ-ㅎㅏ-ㅣㆍ]/.test(raw)) continue;
    if (names.some(n => t.startsWith(n))) continue;
    const w = H.analyseIn(s.split(/\s+/), i, st, L.keys)[0];
    if (!w) { if (!/^[0-9]/.test(t)) (unknown.get(t) || unknown.set(t, []).get(t)).push(L.id); continue; }
    usedIn.add(w.key);
    if (st > 2 && !w.ref && w.band && w.band * 2 >= st - 1) { w.ref = L.id; w.lv = st; L.words.push(w.key); }
    else if (st > 0 && (w.lv || w.band * 2 - 1) > st) (above.get(w.h) || above.set(w.h, new Set()).get(w.h)).add(L.id);
  }
}
/* the other words of the band: to the lesson whose theme fits best */
const CAT = new Map(); if (has('content/themes.tsv')) for (const l of R('content/themes.tsv').split('\n')) { const [k, c] = l.split('\t'); if (k) CAT.set(k, c); }
for (const band of [2, 3]) {
  const Ls = ALL.filter(L => L.st === band * 2 - 1 || L.st === band * 2), left = words.filter(w => w.band === band && !w.ref); if (!left.length) continue;
  if (!Ls.length) { left.forEach(w => { w.lv = band * 2; }); continue; }
  left.sort((a, b) => (b.freq || 0) - (a.freq || 0)); const room = new Map(Ls.map(L => [L, Math.ceil(left.length / Ls.length * 1.25)])), re = new Map(Ls.map(L => [L, L.theme ? new RegExp(L.theme) : null]));
  left.forEach((w, i) => {
    const want = i < left.length * 0.5 ? band * 2 - 1 : band * 2, c = CAT.get(w.key) || '';
    const sc = L => (re.get(L) && re.get(L).test(c) ? 10 : 0) + (L.st === want ? 3 : 0) + room.get(L) / 40;
    const L = Ls.filter(x => room.get(x) > 0).reduce((a, b) => sc(b) > sc(a) ? b : a); room.set(L, room.get(L) - 1); w.ref = L.id; w.lv = L.st; (L.more = L.more || []).push(w.key);
  });
}
for (const w of words) { if (!w.lv) w.lv = (w.band || 1) * 2; if (!w.id || !w.en) warn(`word ${w.key} has no ${w.id ? 'English' : 'Indonesian'} meaning`); }

/* ---------- report ---------- */
const listWords = words.filter(w => w.ref && w.lv <= 2), notUsed = listWords.filter(w => !usedIn.has(w.key) && ALL.some(L => L.id === w.ref));
console.log(`${ALL.length} lessons, ${words.length} words, ${ALL.reduce((n, L) => n + sents(L).length, 0)} sentences`);
if (unknown.size) console.log(`unknown words (${unknown.size}): ` + [...unknown].map(([k, v]) => `${k} (${v[0]})`).join(', '));
if (VERBOSE) { console.log(`words above the level of the lesson: ` + [...above].map(([k, v]) => `${k} ${[...v].slice(0, 2)}`).join(', ')); console.log(`list words without a sentence (${notUsed.length}): ` + notUsed.map(w => w.key + ' ' + w.ref).join(', ')); for (const s of S.filter(x => x.no > 2 && x.lessons.length)) console.log(`TOPIK ${s.no}: ` + s.lessons.map(L => `${L.id}:${L.words.length}+${(L.more || []).length}`).join(' ')); }
for (const L of ALL) { if (L.st && (!L.d || !L.r || !L.n || !L.g.length)) warn(`${L.id}: a part is missing`); if (L.r && L.r.qs.length < 2) warn(`${L.id}: too few reading questions`); }
if (problems.length) console.log(`PROBLEMS (${problems.length})\n` + problems.slice(0, 60).join('\n'));
if (CHECK) process.exit(problems.length ? 1 : 0);

/* ---------- output ---------- */
const pick = (o, k) => o[k], LOGO = R('icons/logo.svg').replace("<svg ", '<svg class="brand-logo" aria-hidden="true" ').replace(" xmlns='http://www.w3.org/2000/svg'", '');
fs.rmSync(path.join(__dirname, 'data'), { recursive: true, force: true });
const order = new Map(ALL.map((L, i) => [L.id, i])); words.sort((a, b) => a.lv - b.lv || (order.get(a.ref) ?? 999) - (order.get(b.ref) ?? 999));
const files = {};
LANGS.forEach((lang, k) => {
  const t = x => x[k], cl = s => String(s || '').replace(/[\t\n]/g, ' ').replace(/`/g, '’').replace(/\\/g, '').replace(/\$\{/g, '{');
  files[`data/w.${lang}.js`] = 'KW(`' + words.map(w => [w.key, w.h === w.key ? '' : w.h, w.pos, w.lv, w.or, w.pron, w.irr, k ? w.en : w.id, w.e, w.ref, w.der, w.pat].map(cl).join('\t').replace(/\t+$/, '')).join('\n') + '`);\n';
  for (const s of S) if (s.lessons.length) files[`data/s${s.no}.${lang}.js`] = `KDATA(${s.no},${js(s.lessons.map(L => {
    const o = { id: L.id }; if (L.o.length) o.o = L.o.map(t); if (L.words.length) o.w = L.words; if (L.more) o.x = L.more; if (L.sense.length) o.k = L.sense; if (L.html) o.html = tr(L.html, k); if (L.quiz.length) o.quiz = L.quiz.map(q => q.map(x => tr(x, k)));
    if (L.g.length) o.g = L.g.map(g => ({ p: g.p, t: t(g.t), x: t(g.x), ...(g.tb.length ? { tb: g.tb.map(r => r.map(c => tr(c, k))) } : {}), ex: g.ex.map(x => [x[0], t(x[1])]) }));
    if (L.d) o.d = { ko: L.d.ko, t: t(L.d.t), l: L.d.l.map(x => [x[0], x[1], t(x[2])]), qs: L.d.qs }; if (L.r) o.r = { ko: L.r.ko, t: t(L.r.t), l: L.r.l.map(x => [x[0], t(x[1])]), qs: L.r.qs }; if (L.n) o.n = t(L.n); return o;
  }))});\n`;
  if (has('content/idioms.tsv')) files[`data/idiom.${lang}.js`] = 'KID(`' + R('content/idioms.tsv').trim().split('\n').filter(l => l[0] !== '#').map(l => { const [ty, lv, ko, id, en] = l.split('\t'); return [ty, lv, ko, k ? en : id].map(cl).join('\t'); }).join('\n') + '`);\n';
  if (has('content/talk.js')) files[`data/talk.${lang}.js`] = tr(R('content/talk.js'), k);
  const index = S.map(s => ({ id: s.id, no: s.no, ko: s.ko, lv: s.lv, name: t(s.name), sub: t(s.sub), blurb: t(s.blurb), long: t(s.long), can: t(s.can), lessons: s.lessons.map(L => [L.id, L.ko, t(L.t), L.words.length]) }));
  const code = ['subjects', 'hangul', 'core', 'widgets', 'app', 'pages'].map(f => R(`src/${f}.js`).replace(/if \(typeof module[^\n]*\n?/, '')).join('\n');
  files[`app.${lang}.js`] = `const ROOT = '${k ? '../' : ''}', VERSION = '/*V*/';\n` + tr(code, k) + `\nKINDEX(${js(index)});\nbuildNav(); updateThemeBtn(); Speech.init();\nload('w.${lang}.js').then(route, route);\nif ('serviceWorker' in navigator && /^http/.test(location.protocol)) navigator.serviceWorker.register(ROOT + 'sw.js').catch(() => { /* not available */ });\n`;
});
files['data/ex.js'] = 'KEX(`' + words.filter(w => w.ex).map(w => w.key + '\t' + w.ex.replace(/`/g, '’').replace(/\\/g, '')).join('\n') + '`);\n';
if (has('content/bank.txt')) files['data/bank.js'] = 'KBANK(`' + R('content/bank.txt').split('\n').filter(l => l && l[0] !== '#').join('\n') + '`);\n';
files['style.css'] = R('src/style.css');
const V = crypto.createHash('sha1').update(Object.values(files).join('') + R('src/body.html') + R('src/head.html') + R('src/sw.js')).digest('hex').slice(0, 10);
for (const [f, s] of Object.entries(files)) W(f, s.replace('/*V*/', V));
LANGS.forEach((lang, k) => {
  const root = k ? '../' : '.';
  W(k ? 'en/index.html' : 'index.html', `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Korean Ladder</title>
${tr(R('src/head.html'), k).replace(/\/\*ROOT\*\/\//g, k ? '../' : '')}<script>try { ${k ? '' : "if (JSON.parse(localStorage.getItem('koreanladder:lang')) === 'en') location.replace('en/' + location.hash); "}var t = JSON.parse(localStorage.getItem('mathladder:theme')); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; } catch (e) { /* storage unavailable */ }</script>
<link rel="stylesheet" href="${k ? '../' : ''}style.css?v=${V}">
</head>
<body>
${tr(R('src/body.html'), k).replace('/*LOGO*/', LOGO)}<noscript><p style="padding:24px">${k ? 'Korean Ladder needs JavaScript.' : 'Korean Ladder memerlukan JavaScript.'}</p></noscript>
<script src="${k ? '../' : ''}app.${lang}.js?v=${V}"></script>
</body>
</html>
`);
});
W('manifest.webmanifest', JSON.stringify({ name: 'Korean Ladder', short_name: 'Korean Ladder', description: 'Belajar bahasa Korea dari nol sampai TOPIK 6', start_url: './', scope: './', display: 'standalone', background_color: '#F6F2EA', theme_color: '#0E6B5E', icons: [192, 512].map(n => ({ src: `icons/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })).concat({ src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }) }, null, 2) + '\n');
W('sw.js', R('src/sw.js').replace('__VERSION__', V).replace('__FILES__', js(Object.keys(files).filter(f => !/^data\/(s[1-6]|ex|idiom|bank|talk)/.test(f)))).replace('__LATER__', js(Object.keys(files).filter(f => /^data\/(s[1-6]|ex|idiom|bank|talk)/.test(f)))));
console.log(`built ${V}: ` + Object.entries(files).map(([f, s]) => `${f} ${Math.round(Buffer.byteLength(s) / 1024)}K`).join(', '));
