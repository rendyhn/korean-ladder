/* graded.json + rest.json (from krdict-extract.py) → content/dict.tsv, the word data the site is built from.
   node tools/import-krdict.js <folder with graded.json and rest.json>
   columns: headword, homonym no., part of speech, band (1 초급, 2 중급, 3 고급), origin (hanja or loan word), irregular class,
            pronunciation where the rules in src/hangul.js do not give it, derived 하다/되다 forms, Indonesian, English, patterns, example */
const fs = require('fs'), path = require('path'), H = require('../src/hangul.js');
const dir = process.argv[2], load = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const graded = load('graded.json').filter(w => w.u === '단어'), rest = load('rest.json');
const POS = { '명사': 'n', '동사': 'v', '형용사': 'a', '부사': 'ad', '관형사': 'd', '접사': 'x', '의존 명사': 'dn', '수사': 'nu', '대명사': 'pr', '감탄사': 'i', '조사': 'p', '보조 동사': 'v', '보조 형용사': 'a', '품사 없음': 'x' };
const BAND = { '초급': 1, '중급': 2, '고급': 3 };
const cl = s => (s || '').replace(/ː/g, '').replace(/\s/g, '');
const verbs = new Map();   // every 하다/되다 word of the dictionary, for the derived forms
for (const w of [...graded, ...rest]) if (/(하|되)다$/.test(w.w) && /동사|형용사/.test(w.pos || '')) verbs.set(w.w, w.pos === '형용사' ? 'a' : 'v');
function irregular(w) {
  const f = w.f.filter(x => x[0] === '활용').map(x => x[1]);
  if (!f.length || !/^[가-힣]+다$/.test(w.w)) return '';
  const t = H.lastT(w.w.slice(0, -1));
  for (const i of ['', 'ㅂ', 'ㄷ', 'ㅅ', 'ㅎ', '르', '러', '우']) {
    if ('ㅂㄷㅅㅎ'.includes(i) && i && t !== i || (i === '르' || i === '러') && !/르다$/.test(w.w) || i === '우' && !/푸다$/.test(w.w)) continue;
    const x = H.stems(w.w, i), forms = [x.a], last = x.s.slice(-1), [, v, tt] = H.dec(last);
    if (!tt && !i) { forms.push(x.s + ({ 'ㅏ': '아', 'ㅗ': '아' }[v] || '어')); if (last === '하') forms.push(x.s + '여'); }
    const ni = (x.l || x.eu) + '니';
    if (f.some(q => forms.includes(q)) && (f.includes(ni) || !f.some(q => /니$/.test(q)))) return i;
  }
  return '';
}
const items = s => (s || '').replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').split(/[;,](?![^(]*\))/).map(x => x.trim().replace(/\s+/g, ' ').replace(/^[~-]|\.$/g, '')).filter(Boolean);
function gloss(w, k, max, pos) {
  const verb = k === 'en' && pos === 'v' && w.w !== '있다';
  const fix = x => verb && !/^(to|be|not|no) /.test(x) ? x : verb && /^be /.test(x) ? x : x;
  const out = [], add = (l, n) => { for (const x of l) { if (n <= 0 || out.join(', ').length + x.length > max) break; if (!out.some(y => y.toLowerCase() === x.toLowerCase())) { out.push(x); n--; } } };
  const ss = w.s.filter(s => s[k]);
  if (!ss.length) return '';
  add(items(ss[0][k]).map(fix), 3);
  let t = out.join(', '); const first = out.length;
  if (ss[1]) { const y = items(ss[1][k]).map(fix).find(x => !out.some(o => o.toLowerCase().includes(x.toLowerCase()) || x.toLowerCase().includes(o.toLowerCase()))); if (y && t.length + y.length < max) t += '; ' + y; }
  if (!first && ss[0]) t = items(ss[0][k])[0] || '';
  return verb && t ? 'to ' + t : t;
}
/* the example: a full sentence, not too long, with the word in it if possible */
function example(w) {
  const st = w.w.replace(/다$/, ''), all = w.s.slice(0, 2).flatMap(s => s.x.filter(x => x[0] === '문장').map(x => x[1])).filter(x => x && x.length >= 9 && x.length <= 60);
  const score = x => Math.abs(x.length - 26) + (x.includes(st.slice(0, 1)) ? 0 : 40);
  return (all.sort((a, b) => score(a) - score(b))[0] || (w.s[0].x.find(x => x[0] === '구') || [])[1] || '').replace(/[\t\n]/g, ' ');
}
const rows = [];
for (const w of graded) {
  const pos = POS[w.pos] || 'x', ps = w.f.filter(f => f[0] === '발음' && f[2]).flatMap(f => f[2].split('/')).map(cl).filter(Boolean);
  let pr = '';
  if (ps.length && /^[가-힣]+$/.test(w.w)) {
    const r = H.soundRun(w.w, pos === 'v' || pos === 'a' ? { stem: w.w.length - 1 } : {});
    if (!ps.includes(r) && !ps.includes(w.w) && [...ps[0]].length === [...w.w].length && ps[0].replace(/[가-힣]/g, '') === '') pr = ps[0];
  }
  const der = (verbs.has(w.w + '하다') ? verbs.get(w.w + '하다') : '') + (verbs.has(w.w + '되다') ? 'p' : '');
  const pat = [...new Set(w.s.slice(0, 2).flatMap(s => s.p || []))].slice(0, 2).join(' / ');
  rows.push([w.w, w.hn === '0' ? '' : w.hn, pos, BAND[w.lv], (w.or || '').replace(/^▼/, ''), irregular(w), pr, pos === 'n' || pos === 'ad' ? der : '', gloss(w, 'id', 44, pos), gloss(w, 'en', 48, pos), pat, example(w)]);
}
const seen = new Set(), out = rows.filter(r => { const k = r[0] + r[1] + r[2]; if (seen.has(k)) return false; seen.add(k); return true; });
fs.writeFileSync(path.join(__dirname, '../content/dict.tsv'), '# from 한국어기초사전 (National Institute of Korean Language), CC BY-SA 2.0 KR; made by tools/import-krdict.js\n' + out.map(r => r.join('\t')).join('\n') + '\n');
console.log(rows.length, out.length, 'pron', out.filter(r => r[6]).length, 'irr', out.filter(r => r[5]).length, 'no id', out.filter(r => !r[8]).length, 'no en', out.filter(r => !r[9]).length, 'no ex', out.filter(r => !r[11]).length);
