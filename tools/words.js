/* the word lists of the lessons (content/words1.txt … words6.txt) joined with the dictionary data.
   A list entry is  headword[number][+number][emoji][=Indonesian~English] ; a headword with ! is not in the dictionary list. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
function loadDict() {
  const byH = new Map(), all = [];
  for (const l of fs.readFileSync(path.join(root, 'content/dict.tsv'), 'utf8').split('\n')) {
    if (!l || l[0] === '#') continue;
    const [h, hn, pos, band, or, irr, pron, der, id, en, pat, ex] = l.split('\t');
    const e = { h, hn, pos, band: +band, or, irr, pron, der, id, en, pat, ex, key: h + hn };
    all.push(e); (byH.get(h) || byH.set(h, []).get(h)).push(e);
  }
  const x = path.join(root, 'content/extra.tsv');
  if (fs.existsSync(x)) for (const l of fs.readFileSync(x, 'utf8').split('\n')) {
    if (!l || l[0] === '#') continue;
    const [h, pos, or, id, en, irr, der] = l.split('\t'), old = byH.get(h) || [];
    if (old.some(e => e.extra)) continue;
    const hn = old.length ? 'x' : '', e = { h, hn, pos, band: 3, or: or || '', irr: irr || '', pron: '', der: der || '', id, en, pat: '', ex: '', key: h + hn, extra: true };
    all.push(e); (byH.get(h) || byH.set(h, []).get(h)).push(e);
  }
  return { all, byH };
}
const toks = s => new Set((s || '').toLowerCase().split(/[;,]/).map(x => x.trim()).filter(Boolean));
const share = (a, b) => ['id', 'en'].some(k => { const t = toks(b[k]); return [...toks(a[k])].some(x => t.has(x)); });
function loadWords(warn = console.log) {
  const D = loadDict(), used = new Map(), lessons = new Map(), words = [];
  const named = new Set();
  for (let n = 1; n <= 6; n++) { const f = path.join(root, `content/words${n}.txt`); if (fs.existsSync(f)) for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?:^|;\s*)(-?[가-힣]+-?)(\d+(?:\+\d+)*)/gm)) m[2].split('+').forEach(k => named.add(m[1] + k)); }
  for (let n = 1; n <= 6; n++) {
    const f = path.join(root, `content/words${n}.txt`); if (!fs.existsSync(f)) continue;
    let cur = null;
    for (const raw of fs.readFileSync(f, 'utf8').split('\n')) {
      const line = raw.trim(); if (!line || line[0] === '#') continue;
      if (line[0] === '@') { cur = line.slice(1).trim(); lessons.set(cur, []); continue; }
      for (const part of line.split(/;\s*(?=-?[가-힣])/)) {
        const s = part.trim(); if (!s) continue;
        const m = s.match(/^(-?[가-힣][가-힣 ]*?-?)(\d*(?:\+\d+)*)(!?)((?:[^=가-힣\w\s])*)(?:=(.*))?$/u);
        if (!m) { warn(`! ${cur}: cannot read "${s}"`); continue; }
        const [, h, nums, own, emo, gl] = m, [id, en] = (gl || '').split('~').map(x => (x || '').trim());
        if (own) { const w = { h, pos: h === '싶다' ? 'a' : /다$/.test(h) ? 'v' : 'n', lv: n, ref: cur, id, en, e: emo, own: true, src: [] }; if (!id) warn(`! ${cur}: ${h} has no gloss`); lessons.get(cur).push(w); words.push(w); continue; }
        const list = (D.byH.get(h) || []), want = nums ? nums.split('+') : [''];
        let pick = nums ? list.filter(x => want.includes(x.hn)) : list.filter(x => !x.hn);
        if (!nums && !pick.length && list.length === 1) pick = list;
        if (!pick.length) { warn(`! ${cur}: ${h}${nums} is not in the dictionary list${list.length ? ' (' + list.map(x => x.key + ' ' + x.pos + ' ' + x.id).join(' | ') + ')' : ''}`); continue; }
        // the same word listed under a second part of speech (오늘 noun and adverb) comes along
        if (!/\+/.test(nums)) for (const x of list) if (!pick.includes(x) && !named.has(x.key) && x.band === pick[0].band && pick[0].pos !== x.pos && share(pick[0], x) && !(/[va]/.test(pick[0].pos) && !/[va]/.test(x.pos))) pick.push(x);
        const w = { h, pos: pick[0].pos, lv: n, ref: cur, id: id || pick[0].id, en: en || pick[0].en, e: emo, or: pick[0].or, irr: pick[0].irr, pron: pick[0].pron, der: pick.map(x => x.der).find(Boolean) || '', pat: pick[0].pat, ex: pick[0].ex, src: pick, hn: pick[0].hn, own: false };
        for (const x of pick) { if (used.has(x)) warn(`! ${cur}: ${x.key} is already in ${used.get(x)}`); used.set(x, cur); }
        if (!w.id || !w.en) warn(`! ${cur}: ${h}${nums} has no ${w.id ? 'English' : 'Indonesian'} gloss`);
        lessons.get(cur).push(w); words.push(w);
      }
    }
  }
  return { D, used, lessons, words };
}
module.exports = { loadDict, loadWords };
if (require.main === module) {
  const { D, used, lessons, words } = loadWords(), band = +process.argv[2] || 1, left = D.all.filter(x => x.band === band && !used.has(x));
  console.log([...lessons].map(([k, v]) => k + ':' + v.length).join(' '), '| total', words.length);
  console.log(`band ${band}: left ${left.length}`);
  if (process.argv[3]) console.log(left.map(x => process.argv[3] === 'g' ? `${x.key} ${x.pos}|${x.id}|${x.en}` : x.key).join(process.argv[3] === 'g' ? '\n' : ' '));
}
