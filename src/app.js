/* Korean Ladder app: navigation, word popup, exercises and pages */
const main = $('#main');
const lvStyle = s => `style="--lv:${s.lv}"`;
const crumbs = list => `<nav class="crumbs" aria-label="{{Lokasi||Location}}">${list.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('<span aria-hidden="true">/</span>')}</nav>`;
const HOME = ['{{Beranda||Home}}', '#'];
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
const togHTML = () => `<div class="view-tog" role="group" aria-label="{{Tampilan||View}}"><button type="button" data-tog="py" aria-pressed="${View.py}">{{Romanisasi||Romanization}}</button><button type="button" data-tog="id" aria-pressed="${View.id}">{{Arti||Translation}}</button></div>`;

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
function updateThemeBtn() { $('#theme-btn').setAttribute('aria-label', isDark() ? '{{Ganti ke mode siang||Switch to light mode}}' : '{{Ganti ke mode malam||Switch to dark mode}}'); }
$('#theme-btn').addEventListener('click', () => { const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('mathladder:theme', JSON.stringify(t)); } catch (e) { /* blocked */ } updateThemeBtn(); });
$('#subj-menu').innerHTML = `<p class="subj-head">{{Situs Ladder lainnya||The other Ladder sites}}</p>` + SUBJECTS.map(s => `<a class="subj-item" href="${s.url}"${s.id === SUBJECT ? ' aria-current="true"' : ''}>${s.logo}<span><b>${s.name}</b>${s.sub}</span></a>`).join('');
function menuToggle(btnId, menuId, open) { $(btnId).setAttribute('aria-expanded', String(open)); $(menuId).hidden = !open; }
$('#subj-btn').addEventListener('click', e => { e.stopPropagation(); menuToggle('#set-btn', '#set-menu', false); menuToggle('#subj-btn', '#subj-menu', $('#subj-menu').hidden); });
$('#set-btn').addEventListener('click', e => { e.stopPropagation(); menuToggle('#subj-btn', '#subj-menu', false); if ($('#set-menu').hidden) renderSettings(); menuToggle('#set-btn', '#set-menu', $('#set-menu').hidden); });
document.addEventListener('click', e => { if (!e.target.closest('#subj')) menuToggle('#subj-btn', '#subj-menu', false); if (!e.target.closest('#set')) menuToggle('#set-btn', '#set-menu', false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { menuToggle('#subj-btn', '#subj-menu', false); menuToggle('#set-btn', '#set-menu', false); closeModal(); setNav(false); } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.kw')) { e.preventDefault(); showToken(e.target); } });
$('#subj-menu').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.getAttribute('aria-current')) { e.preventDefault(); menuToggle('#subj-btn', '#subj-menu', false); location.hash = ''; } });
function renderSettings() {
  const rate = store.get('rate', 0.85), vs = Speech.voices;
  $('#set-menu').innerHTML = `<p class="subj-head">{{Suara dan tampilan||Sound and view}}</p>
<div class="set-row"><span>{{Kecepatan suara||Speech speed}}: <b data-rate-val>${rate.toFixed(2)}×</b></span><input type="range" min="0.5" max="1.2" step="0.05" value="${rate}" data-rate aria-label="{{Kecepatan suara||Speech speed}}"></div>
<div class="set-row"><span>{{Suara Korea||Korean voice}}</span>${vs.length ? `<select data-voice aria-label="{{Pilih suara||Choose a voice}}">${vs.map(v => `<option value="${esc(v.name)}"${Speech.voice && v.name === Speech.voice.name ? ' selected' : ''}>${esc(v.name)}</option>`).join('')}</select>` : '<p class="set-note">{{Belum ada suara Korea di perangkat ini.||There is no Korean voice on this device yet.}}</p>'}<button class="btn btn-small" type="button" data-say="안녕하세요? 한국어 공부를 시작합시다!">${SPK} {{Coba suara||Try the voice}}</button></div>
<div class="set-row"><label><input type="checkbox" data-set="py"${View.py ? ' checked' : ''}> {{Tampilkan romanisasi||Show romanization}}</label><label><input type="checkbox" data-set="id"${View.id ? ' checked' : ''}> {{Tampilkan arti||Show translation}}</label></div>
<p class="set-note">{{Suara memakai mesin suara perangkatmu. Jika tidak ada suara Korea: Windows → Pengaturan → Waktu &amp; bahasa → Ucapan → tambah “Korean”; Android → Google Text-to-speech → pasang bahasa Korea; iPhone, iPad dan Mac biasanya sudah punya.||The site uses the speech engine of your device. If there is no Korean voice: Windows → Settings → Time &amp; language → Speech → add “Korean”; Android → Google Text-to-speech → install Korean; iPhone, iPad and Mac usually have one already.}}</p>`;
}
$('#set-menu').addEventListener('input', e => {
  if (e.target.matches('[data-rate]')) { const v = +e.target.value; store.set('rate', v); $('[data-rate-val]').textContent = v.toFixed(2) + '×'; }
  if (e.target.matches('[data-voice]')) { store.set('voice', e.target.value); Speech.voice = Speech.voices.find(v => v.name === e.target.value) || Speech.voice; Speech.say('안녕하세요'); }
  if (e.target.matches('[data-set]')) View.toggle(e.target.dataset.set);
});
document.addEventListener('click', e => { const a = e.target.closest('#lang-btn, [data-lang]'); if (!a) return; store.set('lang', LANG === 'en' ? 'id' : 'en'); if (!e.ctrlKey && !e.metaKey) { e.preventDefault(); location.href = a.getAttribute('href') + location.hash; } });
const langHint = () => store.get('lang', '') || /^(id|ms|jv|su)\b/.test(navigator.language) === (LANG === 'id') ? '' : `<p class="lang-hint">{{This course is also available in English: <a href="en/" lang="en" data-lang>open the English version</a>.||Situs ini tersedia juga dalam <a href="../" lang="id" data-lang>bahasa Indonesia</a>.}}</p>`;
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
    toast(n ? `${n} {{kata ditambahkan ke kartu hafalan.||words added to your flashcards.}}` : '{{Semua kata ini sudah ada di kartu hafalan.||All of these words are in your flashcards already.}}'); markNav();
  }
});
const FORMS = [['yo', '{{Sekarang (sopan)||Present (polite)}}', '-아요/어요'], ['da', '{{Sekarang (formal)||Present (formal)}}', '-습니다/ㅂ니다'], ['past', '{{Lampau||Past}}', '-았/었어요'], ['fut', '{{Akan, mungkin||Future, guess}}', '-(으)ㄹ 거예요'], ['se', '{{Hormat, permintaan||Honorific, request}}', '-(으)세요'], ['neg', '{{Tidak …||Not …}}', '-지 않아요'], ['go', '… {{dan||and}} …', '-고'], ['jiman', '… {{tetapi||but}} …', '-지만'], ['seo', '{{karena …, lalu||because …, and then}}', '-아서/어서'], ['nikka', '{{karena …||since …}}', '-(으)니까'], ['myeon', '{{kalau …||if, when …}}', '-(으)면'], ['neunde', '… {{tapi, latar||but, background}}', '-는데/(으)ㄴ데'], ['mod', '{{di depan kata benda||before a noun}}', '-는 / -(으)ㄴ'], ['modp', '{{yang sudah …||… that did}}', '-(으)ㄴ'], ['modf', '{{yang akan …||… that will}}', '-(으)ㄹ'], ['ban', '{{Santai (banmal)||Casual (banmal)}}', '-아/어'], ['plain', '{{Tulisan (haera-che)||Written plain style}}', '-(느)ㄴ다/다']];
const conjTable = w => { const c = conjugate(w.h, w.irr, w.pos); return TBL(null, FORMS.filter(f => c[f[0]]).map(([k, n, p]) => [`${n}<br><small class="muted" lang="ko">${p}</small>`, `${Z(c[k])}<br><small class="py">${esc(roman(c[k].split('/')[0]))}</small>`]), 'conj'); };
function wordCard(w, der) {
  const v = isVerb(w), p = pronOf(w), L = lessonById(w.ref), ex = sentencesWith(w, 3);
  return `<div class="wcard"><p class="wc-h"><span lang="ko">${esc(w.h)}</span>${w.e ? ` <span class="wc-e">${w.e}</span>` : ''} ${sayBtn(w.h)}</p>
<p class="wc-s"><span class="py">${esc(romOf(w))}</span>${p ? ` <span lang="ko">[${esc(p)}]</span>` : ''}${w.or ? ` · <span lang="ko">${esc(w.or)}</span>` : ''}</p>
<p class="wc-m">${esc(w.m)}</p><div class="chips"><span class="chip">${POS[w.pos] || ''}</span>${lvChip(w)}${w.irr ? `<span class="chip chip-y">{{tak beraturan||irregular}} ${w.irr}</span>` : ''}</div>
${w.der ? `<p class="muted" style="margin:8px 0 0">${/[va]/.test(w.der) ? Z(w.h + '하다') + ' ' : ''}${/p/.test(w.der) ? Z(w.h + '되다') : ''}</p>` : ''}${w.pat ? `<p class="muted" style="margin:6px 0 0" lang="ko">${esc(w.pat)}</p>` : ''}
${ex.length ? `<h3>{{Contoh dari pelajaran||From the lessons}}</h3>${exHTML(ex.map(x => [x.ko, x.tr]))}` : ''}<div data-kex="${esc(w.id)}"></div>
${v ? `<details${der ? '' : ''}><summary>{{Tabel bentuk kata||Table of forms}}</summary>${conjTable(w)}</details>` : ''}
<div class="btn-row" style="margin-top:14px">${L ? `<a class="btn btn-small" href="${lessonHref(L)}">{{Pelajaran||Lesson}} ${L.id}</a>` : ''}<button class="btn btn-small btn-primary" type="button" data-srs="${esc(w.id)}">+ {{Kartu hafalan||Flashcards}}</button></div></div>`;
}
function fillEx(root) { load('ex.js').then(() => $$('[data-kex]', root).forEach(el => { const t = EXAMPLE[el.dataset.kex]; if (t) el.innerHTML = `<h3>{{Contoh dari kamus resmi||From the official dictionary}}</h3><p class="kex" lang="ko">${sayBtn(t, 'sm')} ${ko(t)}</p>`; })).catch(() => { /* offline */ }); }
function showWord(w) { if (!w) return; openModal(`{{Kata||Word}}`, wordCard(w)); fillEx($('#modal-body')); }
function showToken(el) {
  const t = el.dataset.tok, bare = t.replace(/[^가-힣]/g, ''), L = DATA[(location.hash.match(/^#\/l\/([\d-]+)/) || [])[1]];
  const line = [...(el.parentElement ? el.parentElement.querySelectorAll('[data-tok]') : [el])], list = analyseIn(line.map(x => x.dataset.tok), Math.max(0, line.indexOf(el)), L ? lessonById(L.id).stage.no : 3, new Set(L ? [...(L.w || []), ...(L.k || [])] : [])).slice(0, 3);
  Speech.say(bare);
  const s = sound(t), head = `<p class="tok-h" lang="ko">${esc(t)} ${sayBtn(bare)}</p><p style="margin:0 0 10px"><span class="py">${esc(roman(t))}</span>${s !== t ? ` <span lang="ko">[${esc(s)}]</span>` : ''}</p>`;
  openModal('{{Di kalimat ini||In this sentence}}', head + (list.length ? list.map(w => wordCard(w)).join('') : '<p class="muted">{{Kata ini tidak ada di daftar kata (mungkin nama orang atau tempat).||This word is not in the word list (it may be the name of a person or place).}}</p>')); fillEx($('#modal-body'));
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
  meaning: (w, pool) => choiceQ({ q: '{{Apa artinya?||What does it mean?}}', show: `<p class="qbig" lang="ko">${esc(w.h)}</p>`, say: w.h }, esc(w.m), rivals(w, pool, 3, x => x.m).map(x => esc(x.m)), wWhy(w)),
  reverse: (w, pool) => choiceQ({ q: '{{Mana kata Koreanya?||Which is the Korean word?}}', show: `<p class="qsent">${esc(w.m)} ${w.e || ''}</p>` }, kOpt(w.h), rivals(w, pool, 3, x => x.h).map(x => kOpt(x.h)), wWhy(w)),
  listen: (w, pool) => choiceQ({ q: '{{Dengarkan. Kata mana yang kamu dengar?||Listen. Which word do you hear?}}', say: w.h, listen: true }, kOpt(w.h), rivals(w, pool.filter(x => Math.abs(x.h.length - w.h.length) < 2), 3, x => x.h).map(x => kOpt(x.h)), wWhy(w)),
  picture(w, pool) { const o = rivals(w, pool.filter(x => x.e), 3, x => x.e); return w.e && o.length === 3 ? choiceQ({ q: '{{Pilih gambar yang cocok.||Choose the matching picture.}}', show: `<p class="qbig" lang="ko">${esc(w.h)}</p>`, say: w.h }, `<span class="emo">${w.e}</span>`, o.map(x => `<span class="emo">${x.e}</span>`), wWhy(w)) : null; },
  order(s) { const t = plain(s[0]).split(/\s+/); return t.length > 2 && t.length < 11 ? { type: 'order', q: '{{Susun menjadi kalimat.||Put the words in order.}}', show: `<p class="qsent">${esc(s[1])}</p>`, tokens: shuffle(t.map((x, i) => ({ t: x, i }))), answer: t.join(' '), why: sWhy(s) } : null; },
  fill(s, w, pool) {   // blank the word w in the sentence
    const toks = plain(s[0]).split(/\s+/), i = toks.findIndex(t => { const a = analyse(t); return a.length && a[0].w === w; }); if (i < 0 || toks.length < 3) return null;
    const t = toks[i], tail = (t.match(/[.,?!]+$/) || [''])[0], core = t.slice(0, t.length - tail.length); let right, wrong, gap;
    if (isVerb(w)) { const c = conjugate(w.h, w.irr, w.pos), k = Object.keys(c).find(k => c[k] === core); if (!k) return null; right = core; wrong = rivals(w, pool.filter(isVerb), 8, x => x.h).filter(x => x.pos === w.pos).map(x => conjugate(x.h, x.irr, x.pos)[k]).filter(x => x && !x.includes('/')); gap = '(&emsp;&emsp;)'; }
    else { if (!core.startsWith(w.h)) return null; const rest = core.slice(w.h.length), bt = hasBatchim(w.h), rieul = lastT(w.h) === 'ㄹ'; right = w.h; wrong = rivals(w, pool.filter(x => x.pos === w.pos && !/^-|-$/.test(x.h) && (!/^(은|는|이|가|을|를|과|와|으로|로|이에요|예요|이라|이나|이랑)/.test(rest) || (hasBatchim(x.h) === bt && (lastT(x.h) === 'ㄹ') === rieul))), 3, x => x.h).map(x => x.h); gap = '(&emsp;&emsp;)' + esc(rest); }
    if (uniqBy(wrong, x => x).length < 2) return null;
    return choiceQ({ q: '{{Isi bagian yang kosong.||Fill in the blank.}}', show: `<p class="qsent" lang="ko">${toks.map((x, j) => j === i ? gap + esc(tail) : esc(x)).join(' ')}</p><p class="muted qtr">${esc(s[1])}</p>` }, kOpt(right), wrong.map(kOpt), sWhy(s));
  },
  particle(s) {
    const sets = [['은', '는'], ['이', '가'], ['을', '를'], ['에'], ['에서'], ['으로', '로'], ['과', '와'], ['에게'], ['부터'], ['까지'], ['보다']], toks = plain(s[0]).split(/\s+/);
    const at = shuffle(toks.map((t, i) => { const a = analyse(t)[0]; if (!a || isVerb(a.w)) return null; const core = t.replace(/[.,?!]+$/, ''), p = core.slice(a.w.h.length), k = sets.findIndex(x => x.includes(p)); return core.startsWith(a.w.h) && k >= 0 && a.w.pos !== 'x' ? { i, n: a.w.h, p, k, t } : null; }).filter(Boolean))[0];
    if (!at) return null; const { i, n, p, k, t } = at, near = { 0: [1], 1: [0], 3: [4, 5], 4: [3], 5: [3] }[k] || [];
    const other = sets[k].find(x => x !== p), wrong = [...(other ? [other] : []), ...shuffle(sets.filter((x, j) => j !== k && !near.includes(j) && j < 9)).map(x => x.length === 1 ? x[0] : x[+!(hasBatchim(n) && !(x[1] === '로' && lastT(n) === 'ㄹ'))])].filter(x => x !== p);
    return choiceQ({ q: '{{Partikel mana yang tepat?||Which particle is right?}}', show: `<p class="qsent" lang="ko">${toks.map((x, j) => j === i ? esc(n) + '(&emsp;)' + esc(t.slice(n.length + p.length)) : esc(x)).join(' ')}</p><p class="muted qtr">${esc(s[1])}</p>` }, kOpt(p), wrong.map(kOpt), sWhy(s) + (other ? ` <br>{{Bentuknya bergantung pada huruf terakhir||The form depends on the last letter}}: ${n} ${hasBatchim(n) ? '{{(ada batchim)||(with batchim)}}' : '{{(tanpa batchim)||(no batchim)}}'} → ${p}` : ''));
  },
  pron(w) {
    const p = pronOf(w); if (!p || w.h.length < 2 || w.h.length > 5) return null; const wrong = new Set([w.h]), sy = [...p];
    for (let g = 0; g < 40 && wrong.size < 4; g++) { const i = Math.floor(Math.random() * sy.length), [c, v, t] = dec(sy[i]), x = sy.slice(); x[i] = Math.random() < 0.5 && t ? com(c, v, rnd(['ㄱ', 'ㄴ', 'ㅁ', 'ㅇ', 'ㄹ', 'ㅂ', ''].filter(y => y !== t))) : com(rnd([...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅈㅉㅊㅋㅌㅍㅎ'].filter(y => y !== c)), v, t); const s = x.join(''); if (s !== p) wrong.add(s); }
    return choiceQ({ q: '{{Bagaimana kata ini diucapkan?||How is this word pronounced?}}', show: `<p class="qbig" lang="ko">${esc(w.h)}</p><p class="muted qtr">${esc(w.m)}</p>` }, kOpt(`[${p}]`), [...wrong].map(x => kOpt(`[${x}]`)), `<span lang="ko">${esc(w.h)} → [${p}]</span> ${esc(roman(w.h))} ${sayBtn(w.h, 'sm')}`);
  },
  conj(w, st) {
    const ks = st <= 1 ? ['yo', 'da', 'past'] : st === 2 ? ['yo', 'past', 'fut', 'seo', 'myeon', 'nikka', 'mod', 'se'] : ['seo', 'nikka', 'myeon', 'mod', 'modp', 'neunde', 'plain', 'fut'];
    const c = conjugate(w.h, w.irr, w.pos), k = rnd(ks.filter(x => c[x] && !c[x].includes('/'))); if (!k) return null; const f = FORMS.find(x => x[0] === k), s = w.h.slice(0, -1), bad = new Set();
    for (const i of ['', 'ㅂ', 'ㄷ', 'ㅅ', 'ㅎ', '르']) { if (i === w.irr || i === '르' && !/르$/.test(s) || 'ㅂㄷㅅㅎ'.includes(i) && i && lastT(s) !== i) continue; try { const y = conjugate(w.h, i, w.pos)[k]; if (y && y !== c[k]) bad.add(y); } catch (e) { /* not possible */ } }
    const tail = c[k].slice(-1), end = { yo: ['아요', '어요', '해요', '여요'], da: ['습니다', '입니다', '니다'], past: ['았어요', '었어요', '했어요', '였어요'], fut: ['을 거예요', '일 거예요', '거예요'], se: ['으세요', '세요', '이세요'], seo: ['아서', '어서', '해서', '여서'], nikka: ['으니까', '니까', '이니까'], myeon: ['으면', '면', '이면'], mod: ['는', '은', '인'], modp: ['은', '는', '인'], neunde: ['는데', '은데', '인데'], plain: ['는다', '다', '은다'] }[k];
    for (const e of shuffle(end)) if (s + e !== c[k]) bad.add(s + e);
    return choiceQ({ q: `{{Pilih bentuk yang benar||Choose the correct form}}: ${f[1]}`, show: `<p class="qbig" lang="ko">${esc(w.h)}</p><p class="muted qtr">${esc(w.m)} · <span lang="ko">${f[2]}</span></p>` }, kOpt(c[k]), [...bad].map(kOpt), `<span lang="ko">${esc(w.h)} → ${esc(c[k])}</span>${w.irr ? ` · {{tak beraturan||irregular}} ${w.irr}` : ''}`);
  },
  dict: t => ({ type: 'type', q: '{{Dengarkan, lalu tulis dalam hangeul.||Listen and write it in Hangeul.}}', say: t.h, listen: true, answer: t.h, hint: t.m, why: `<span lang="ko">${esc(t.h)}</span> = ${esc(t.m)}` }),
  read: ([q, right, ...o], ctx, ref) => choiceQ({ q: '', show: `${ctx}<p class="qsent" lang="ko">${ko(q)}</p>` }, kOpt(right), o.map(kOpt), ref ? sWhy(ref) : `<span lang="ko">${esc(right)}</span>`)
};
/* reading and dialogue questions of a lesson: [question, right, wrong, wrong, wrong, number of the line that holds the answer] */
const splitQ = q => ({ body: q.slice(0, 5), n: +q[5] });
const readQs = (L, ctx) => (L.r ? L.r.qs : []).map(q => { const { body, n } = splitQ(q); return Q.read(body, ctx ? `<div class="qread" lang="ko">${L.r.l.map(x => esc(plain(x[0]))).join(' ')}</div>` : '', n && L.r.l[n - 1]); });
const dlgQs = L => (L.d && L.d.qs || []).map(q => { const { body, n } = splitQ(q), x = L.d.l[n - 1]; return { ...Q.read(body, '', x && [x[1], x[2]]), q: '{{Dengarkan percakapannya, lalu jawab.||Listen to the conversation, then answer.}}', play: L.d.l.map(l => [l[0], plain(l[1])]) }; });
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
function qBody(q) { return (q.listen || q.play ? `<p style="margin:6px 0 14px"><button class="btn btn-primary" type="button" data-listen>${SPK} {{Putar||Play}}</button></p>` : '') + (q.show || ''); }
function runQuiz(el, qs, { title = '{{Latihan||Practice}}', onDone } = {}) {
  qs = qs.filter(Boolean); let i = 0, right = 0; const wrong = [];
  const next = () => {
    if (i >= qs.length) {
      const pct = qs.length ? Math.round(100 * right / qs.length) : 0;
      el.innerHTML = `<div class="qcard result"><p class="qtype">${esc(title)}: {{selesai||done}}</p><p class="score-big">${pct}%</p><p>${right} {{dari||of}} ${qs.length} {{benar||correct}}. ${pct >= 80 ? '{{Hebat! Kamu siap lanjut.||Great! You are ready to go on.}}' : pct >= 60 ? '{{Lumayan. Ulangi sekali lagi supaya lebih mantap.||Not bad. Do it once more to make it stick.}}' : '{{Baca lagi materinya, lalu coba lagi. Tidak apa-apa, ini bagian dari belajar.||Read the material again and retry. That is part of learning.}}'}</p>
${wrong.length ? `<h3>{{Yang perlu diulang||To review}}</h3><ul class="review-list">${wrong.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}<div class="btn-row" style="justify-content:center;margin-top:18px"><button class="btn" type="button" data-again>{{Ulangi||Again}}</button></div><div data-after></div></div>`;
      $('[data-again]', el).onclick = () => runQuiz(el, qs.map(q => q.type === 'choice' ? { ...choiceQ(q, q.opts[q.a], q.opts.filter((_, k) => k !== q.a), q.why) } : q.type === 'order' ? { ...q, tokens: shuffle(q.tokens) } : q), { title, onDone });
      if (onDone) onDone(pct, $('[data-after]', el)); return;
    }
    const q = qs[i], sound = () => q.play ? Speech.play(q.play) : Speech.say(q.say);
    el.innerHTML = `<div class="quiz"><div class="qbar"><div class="pg-track"><span style="width:${100 * i / qs.length}%"></span></div><span>${i + 1}/${qs.length}</span></div><div class="qcard"><p class="qtype">${esc(title)}</p>${q.q ? `<p class="qprompt">${esc(q.q)}</p>` : ''}${qBody(q)}
${q.type === 'choice' ? `<div class="choices${q.opts.every(o => o.includes('class="emo"')) ? ' emoji-choices' : ''}">${q.opts.map((o, k) => `<button class="choice" type="button" data-k="${k}"><span class="letter">${'①②③④'[k]}</span>${o}</button>`).join('')}</div>`
    : q.type === 'order' ? `<div class="tokens answer" data-ans aria-label="{{Jawabanmu||Your answer}}"></div><div class="tokens" data-pool>${q.tokens.map((t, k) => `<button class="tok" type="button" lang="ko" data-t="${k}">${esc(t.t)}</button>`).join('')}</div><div class="btn-row" style="margin-top:12px"><button class="btn btn-small" type="button" data-reset>{{Ulang susun||Reset}}</button><button class="btn btn-small btn-primary" type="button" data-check>{{Periksa||Check}}</button></div>`
      : `<div data-kb><input class="txt-in" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="{{Jawabanmu||Your answer}}"></div><div class="btn-row" style="margin-top:12px"><button class="btn btn-small btn-primary" type="button" data-check>{{Periksa||Check}}</button><span class="muted">${esc(q.hint || '')}</span></div>`}<div data-fb></div></div></div>`;
    if (q.say || q.play) setTimeout(sound, 250);
    const ls = $('[data-listen]', el); if (ls) ls.onclick = sound;
    const done = ok => {
      if (ok) right++; else wrong.push(q.why || esc(q.q));
      $('[data-fb]', el).innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><b class="tag">${ok ? '{{Benar||Correct}}' : '{{Belum tepat||Not quite}}'}</b> ${q.why || ''}</div><div class="qnext"><button class="btn btn-primary" type="button" data-next>${i + 1 < qs.length ? '{{Lanjut||Next}}' : '{{Lihat hasil||See the result}}'} ${ARROW}</button></div>`;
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
      $('[data-check]', el).onclick = () => { if (picked.length < q.tokens.length) { toast('{{Pakai semua potongan kata dulu.||Use all the pieces first.}}'); return; } $('[data-check]', el).disabled = $('[data-reset]', el).disabled = true; pool.onclick = ans.onclick = null; const got = picked.map(k => q.tokens[k].t).join(' '); done(sameOrder(got, q.answer)); };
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
  const wait = setTimeout(() => { if (my === turn) main.innerHTML = '<p class="muted" style="padding:40px 0">{{Memuat…||Loading…}}</p>'; }, 200);
  let title = ''; View.stage = 0;
  try {
    const L = a === 'l' && lessonById(b);
    if (L) { View.stage = L.stage.no; await need(L.stage); if (my !== turn) return; title = VIEWS.lesson(L, c); }
    else if (a === 'tahap' && stageById(b)) { const s = stageById(b); View.stage = s.no; await need(s); if (my !== turn) return; title = VIEWS.stage(s, c); }
    else if (a && a !== 'l' && a !== 'tahap' && a !== 'home' && VIEWS[a]) { title = await VIEWS[a](b, c, my); if (my !== turn) return; }
    else title = VIEWS.home();
  } catch (e) { if (my !== turn) return; console.error(e); main.innerHTML = '<div class="page"><h1>{{Belum bisa dimuat||Could not load}}</h1><p>{{Periksa koneksi internet, lalu coba lagi. Bagian yang pernah dibuka tetap bisa dipakai tanpa internet.||Check your internet connection and try again. Parts you have opened before also work offline.}}</p><p><a class="btn" href="#">{{Beranda||Home}}</a></p></div>'; }
  clearTimeout(wait);
  document.title = title ? `${title} · Korean Ladder` : '{{Korean Ladder · Belajar bahasa Korea dari nol sampai TOPIK 6||Korean Ladder · Learn Korean from zero to TOPIK 6}}';
  mountWidgets(main); View.apply(); markNav(); window.scrollTo(0, 0); main.focus({ preventScroll: true });
}
main.tabIndex = -1; window.addEventListener('hashchange', route);
const stagePg = s => { const total = s.lessons.length, done = s.lessons.filter(L => Progress.state(L.id) === 'done').length; return { total, done, pct: total ? Math.round(100 * done / total) : 0 }; };
const wordsAt = s => WORDS.filter(w => w.lv === s.no);

VIEWS.home = () => {
  const day = Math.floor(Date.now() / 864e5), pool = WORDS.filter(w => w.lv <= 2 && w.e && w.ref), w = pool[day * 37 % pool.length], last = lessonById(store.get('last', '')) || LESSONS[0], started = Object.keys(Progress.all()).length > 0, due = SRS.due().length;
  main.innerHTML = `<section class="hero"><div><div class="hero-logo">${$('.brand-logo').outerHTML}</div><h1>{{Belajar bahasa Korea dari nol sampai TOPIK 6||Learn Korean from zero to TOPIK 6}} ${KO('한국어 공부, 여기서부터')}</h1>
<p class="lede">{{Mulai dari huruf pertama, naik setangkai demi setangkai: hangeul, kosakata, tata bahasa, percakapan, bacaan dan latihan, sampai simulasi ujian TOPIK. Gratis, tanpa akun.||Start with the first letter and climb rung by rung: Hangeul, words, grammar, conversations, reading and practice, up to TOPIK mock tests. Free, no account.}}</p>
<div class="hero-cta">${started ? `<a class="btn btn-primary" href="${lessonHref(last)}">{{Lanjutkan||Continue}} ${last.id} · ${esc(last.t)} ${ARROW}</a>` : `<a class="btn btn-primary" href="#/l/0-1">{{Mulai dari nol||Start from zero}} ${ARROW}</a>`}<a class="btn" href="#/mulai">{{Panduan belajar||Study guide}}</a>${due ? `<a class="btn" href="#/kartu">${due} {{kartu menunggu||cards waiting}}</a>` : ''}</div>${langHint()}</div>
<div class="hero-side"><div class="card"><p class="card-label">{{Kata hari ini||Word of the day}} · <span lang="ko">오늘의 단어</span></p><div class="wotd"><button class="wotd-h hz" type="button" data-word="${esc(w.id)}" lang="ko">${esc(w.h)}</button><span class="wotd-p">${esc(romOf(w))} ${w.e}</span><span class="wotd-m">${esc(w.m)}</span>${sayBtn(w.h)}</div></div><div class="card" id="saying"></div></div></section>
<div class="section-title"><h2>{{Tangga belajar||The learning ladder}}</h2><p>{{Kerjakan dari bawah ke atas. Satu pelajaran sekitar 30–45 menit.||Work from the bottom up. One lesson takes about 30–45 minutes.}}</p></div>
<div class="ladder">${STAGES.map(s => { const g = stagePg(s); return `<a class="rungrow" href="#/tahap/${s.id}" ${lvStyle(s)}><span class="rung rung-lg">${s.no || 'ㄱ'}</span><div><h3>${esc(s.name)} ${KO(esc(s.ko))}</h3><p>${esc(s.blurb)}</p></div><div class="pg"><div class="pg-track"><span style="width:${g.pct}%"></span></div><span class="pg-text">${g.done}/${g.total} {{pelajaran||lessons}}${s.no ? ` · ${num(wordsAt(s).length)} {{kata||words}}` : ''}</span></div></a>`; }).join('')}</div>
<div class="section-title"><h2>{{Ujian||Exams}}</h2><p>{{Format, tips dan simulasi.||Format, tips and mock tests.}}</p></div>
<div class="grid3">${EXAMS.map(x => `<a class="tile" href="#/ujian/${x.id}" style="--lv:${x.lv}"><h3>${x.name}</h3><p>${x.short}</p></a>`).join('')}</div>
<div class="section-title"><h2>{{Alat belajar||Study tools}}</h2></div>
<div class="grid3">${[['hangeul', '{{Alat hangeul||Hangeul tools}}', '{{Tabel huruf dengan urutan goresan, pembangun suku kata, papan tulis, keyboard dan pemeriksa pelafalan.||Letter chart with stroke order, syllable builder, writing pad, keyboard and pronunciation checker.}}'], ['kartu', '{{Kartu hafalan||Flashcards}}', '{{Pengulangan berjarak: kata yang sulit muncul lebih sering.||Spaced repetition: difficult words come back more often.}}'], ['kamus', '{{Kamus kata||Dictionary}}', `${num(WORDS.length)} {{kata dengan pelafalan, arti, tabel bentuk kata dan contoh kalimat resmi.||words with pronunciation, meaning, tables of forms and official example sentences.}}`], ['bicara', '{{Latihan berbicara||Speaking practice}}', '{{Rekam suaramu dan bandingkan; ada soal gaya TOPIK Speaking.||Record and compare your voice; with tasks in the style of TOPIK Speaking.}}'], ['menulis', '{{Latihan menulis||Writing practice}}', '{{Soal 51–54 TOPIK II dengan kertas naskah 원고지, penghitung karakter dan contoh jawaban.||TOPIK II tasks 51–54 with 원고지 manuscript paper, a character counter and model answers.}}'], ['hanja', '{{Keluarga hanja||Hanja families}}', '{{Satu suku kata hanja membuka puluhan kata. Kunci menebak kosakata TOPIK II.||One hanja syllable unlocks dozens of words. The key to guessing TOPIK II vocabulary.}}'], ['peribahasa', '{{Peribahasa & idiom||Proverbs & idioms}}', '{{속담 dan 관용구 dari kamus resmi, dengan arti dan kuis.||속담 and 관용구 from the official dictionary, with meanings and a quiz.}}'], ['progres', '{{Progres saya||My progress}}', '{{Lihat kemajuanmu dan simpan cadangan.||See how far you are and save a backup.}}']].map(([h, t, d]) => `<a class="tile" href="#/${h}"><h3>${t}</h3><p>${d}</p></a>`).join('')}</div>`;
  load(`idiom.${LANG}.js`).then(() => { const el = $('#saying'), l = IDIOMS.filter(x => x.t === 's' && x.k.length < 26); if (el && l.length) { const x = l[day * 13 % l.length]; el.innerHTML = `<p class="card-label">{{Peribahasa hari ini||Proverb of the day}} · <span lang="ko">오늘의 속담</span></p><p class="saying" lang="ko">${ko(x.k)} ${sayBtn(x.k, 'sm')}</p><p class="muted" style="margin:0">${esc(x.m)}</p>`; } }).catch(() => { const el = $('#saying'); if (el) el.remove(); });
  return '';
};

/* ----- lesson ----- */
const wordTable = list => `<div class="tbl-wrap"><table class="wt"><tbody>${list.map(w => { const p = pronOf(w); return `<tr><td class="a-col">${sayBtn(w.h, 'sm')}</td><td class="h-col"><button class="hz" type="button" data-word="${esc(w.id)}" lang="ko" title="{{Lihat detail||Details}}">${esc(w.h)}</button>${p ? `<small class="pr" lang="ko">[${esc(p)}]</small>` : ''}<small class="p-col">${esc(romOf(w))}</small></td><td class="m-col">${esc(w.m)}${w.or && /[一-龥]/.test(w.or) ? ` <small class="hj" lang="ko">${esc(w.or.replace(/[가-힣\s]+$/, ''))}</small>` : ''}</td><td class="e-col">${w.e || ''}</td></tr>`; }).join('')}</tbody></table></div>`;
const dlgHTML = d => `<div data-dlg><p class="dlg-title"><span lang="ko">${esc(d.ko)}</span> <span class="muted">${esc(d.t)}</span> <button class="btn btn-small" type="button" data-play>${SPK} {{Putar semua||Play all}}</button></p><div class="dlg">${d.l.map(x => `<div class="dlg-line"><span class="dlg-who" lang="ko">${esc(x[0])}</span><div class="dlg-bub">${line([x[1], x[2]])}</div>${sayBtn(x[1], 'sm')}</div>`).join('')}</div></div>`;
const readHTML = r => `<div class="reading" data-dlg><p class="dlg-title"><span lang="ko">${esc(r.ko)}</span> <span class="muted">${esc(r.t)}</span> <button class="btn btn-small" type="button" data-play>${SPK} {{Putar semua||Play all}}</button></p>${r.l.map(x => `<div class="rd">${line(x)}</div>`).join('')}</div>`;
VIEWS.lesson = (L, tab) => {
  store.set('last', L.id); if (!Progress.get(L.id)) Progress.mark(L.id, { seen: true });
  const S = L.stage, i = LESSONS.indexOf(L), prev = LESSONS[i - 1], next = LESSONS[i + 1], isQ = tab === 'latihan', ws = wordsOf(L), more = (L.x || []).map(id => WMAP.get(id)).filter(Boolean);
  main.innerHTML = `<div class="page" ${lvStyle(S)}>${crumbs([HOME, [stageLabel(S), '#/tahap/' + S.id], [L.id]])}<header class="page-head"><p class="eyebrow"><span class="rung">${S.no || 'ㄱ'}</span> {{Pelajaran||Lesson}} ${L.id} · ${esc(S.name)}</p><h1>${esc(L.t)} ${KO(esc(L.ko))}</h1></header>
<nav class="tabs" aria-label="{{Bagian pelajaran||Parts of the lesson}}"><a href="${lessonHref(L)}"${isQ ? '' : ' aria-current="page"'}>{{Pelajaran||Lesson}}</a><a href="${lessonHref(L)}/latihan"${isQ ? ' aria-current="page"' : ''}>{{Latihan||Practice}}</a></nav><div id="panel"></div>
<nav class="pager" aria-label="{{Pelajaran lain||Other lessons}}">${prev ? `<a href="${lessonHref(prev)}"><small>{{Sebelumnya||Previous}}</small>${prev.id} · ${esc(prev.t)}</a>` : '<span></span>'}${next ? `<a class="pager-next" href="${lessonHref(next)}"><small>{{Berikutnya||Next}}</small>${next.id} · ${esc(next.t)}</a>` : `<a class="pager-next" href="#/ujian"><small>{{Berikutnya||Next}}</small>{{Simulasi ujian||Mock tests}}</a>`}</nav></div>`;
  const panel = $('#panel'), srs = list => list.map(w => w.id).join(',');
  if (isQ) {
    runQuiz(panel, lessonQuiz(L), { title: `{{Latihan||Practice}} ${L.id}`, onDone: (pct, after) => { Progress.score(L.id, pct); markNav(); after.innerHTML = `<div class="btn-row" style="justify-content:center;margin-top:12px">${pct >= 80 && next ? `<a class="btn btn-primary" href="${lessonHref(next)}">{{Lanjut ke||On to}} ${next.id} ${ARROW}</a>` : `<a class="btn" href="${lessonHref(L)}">{{Baca lagi pelajarannya||Read the lesson again}}</a>`}<button class="btn" type="button" data-fresh>{{Soal baru||New questions}}</button>${ws.length ? `<button class="btn" type="button" data-srs="${srs(ws)}">+ {{Kosakata ke kartu||Words to flashcards}}</button>` : ''}</div>`; $('[data-fresh]', after).onclick = () => route(); } });
    return `{{Latihan||Practice}} ${L.id}`;
  }
  let n = 0; const h2 = t => `<h2 class="sec">${++n}. ${t}</h2>`;
  let html = L.o ? `<div class="goals"><p>{{Setelah pelajaran ini kamu bisa||After this lesson you can}}</p><ul>${L.o.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>` : '';
  if (L.html) html += `<div class="prose">${prose(L.html)}</div>`;
  if (ws.length) html += h2(`{{Kosakata||Vocabulary}} <span class="muted cnt">${ws.length} {{kata||words}}</span>`) + togHTML() + `<div style="margin-top:10px">${wordTable(ws)}</div><p class="muted small">{{Ketuk kata untuk melihat bentuk-bentuknya dan contoh. Tanda [ ] menunjukkan pelafalan yang berbeda dari tulisannya.||Tap a word for its forms and examples. [ ] shows the pronunciation where it differs from the spelling.}}</p>`;
  if (L.g) html += h2('{{Tata bahasa||Grammar}}') + L.g.map(g => `<section class="gram"><h3><span class="gp" lang="ko">${esc(g.p)}</span> ${esc(g.t)}</h3><p>${prose(g.x)}</p>${g.tb ? TBL(null, g.tb.map(r => r.map(prose))) : ''}${exHTML(g.ex)}</section>`).join('');
  if (L.d) html += h2('{{Percakapan||Conversation}}') + togHTML() + dlgHTML(L.d) + (L.d.qs && L.d.qs.length ? '<div id="dlg-q"></div>' : '');
  if (L.r) html += h2('{{Bacaan||Reading}}') + `<p class="muted">{{Coba baca dulu tanpa arti, lalu jawab pertanyaannya seperti di ujian.||Try reading without the translation first, then answer the questions as in the exam.}}</p>${togHTML()}<div style="margin-top:10px">${readHTML(L.r)}</div><div id="read-q" style="margin-top:1.2em"></div>`;
  if (L.n) html += h2('{{Budaya dan tips||Culture and tips}}') + BOX('id', '{{Tahukah kamu?||Did you know?}}', `<p>${prose(L.n)}</p>`);
  if (more.length) html += h2(`{{Kosakata tambahan||More vocabulary}} <span class="muted cnt">${more.length} {{kata||words}}</span>`) + `<p class="muted">{{Kata setema yang juga masuk daftar level ini. Pelajari sedikit demi sedikit; semuanya punya contoh kalimat resmi.||Related words that also belong to this level. Learn them little by little; each has an official example sentence.}}</p><details class="more"><summary>{{Buka daftar||Open the list}}</summary>${wordTable(more)}<div class="btn-row"><button class="btn btn-small" type="button" data-srs="${srs(more)}">+ {{Semua ke kartu hafalan||All to flashcards}}</button></div></details>`;
  panel.innerHTML = html + `<div class="btn-row" style="margin-top:2em"><a class="btn btn-primary" href="${lessonHref(L)}/latihan">{{Kerjakan latihan||Do the practice}} ${ARROW}</a>${ws.length ? `<button class="btn" type="button" data-srs="${srs(ws)}">+ {{Kosakata ke kartu hafalan||Words to flashcards}}</button>` : ''}</div>`;
  if ($('#dlg-q')) runQuiz($('#dlg-q'), dlgQs(L).map(q => ({ ...q, play: null, q: '' })), { title: '{{Pertanyaan||Questions}}' });
  if (L.r) runQuiz($('#read-q'), readQs(L), { title: '{{Pertanyaan bacaan||Reading questions}}' });
  return `${L.id} ${L.t}`;
};
/* ----- level ----- */
VIEWS.stage = (S, tab) => {
  const ws = S.no ? wordsAt(S) : [], tabs = [['', '{{Pelajaran||Lessons}}']]; if (S.no) tabs.push(['kosakata', '{{Kosakata||Vocabulary}}'], ['tatabahasa', '{{Tata bahasa||Grammar}}']);
  main.innerHTML = `<div class="page" ${lvStyle(S)}>${crumbs([HOME, [stageLabel(S)]])}<header class="page-head"><p class="eyebrow"><span class="rung">${S.no || 'ㄱ'}</span> ${esc(S.sub)}</p><h1>${esc(S.name)} ${KO(esc(S.ko))}</h1><p class="lede">${esc(S.long || S.blurb)}</p></header>
<nav class="tabs">${tabs.map(([k, t]) => `<a href="#/tahap/${S.id}${k ? '/' + k : ''}"${(tab || '') === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><div id="panel"></div></div>`;
  const p = $('#panel');
  if (tab === 'kosakata') {
    p.innerHTML = `<p>${num(ws.length)} {{kata. Pilih pelajaran atau kerjakan kuis acak.||words. Choose a lesson or do a random quiz.}}</p><div class="btn-row"><button class="btn btn-primary" type="button" id="wq">{{Kuis 15 kata acak||Quiz: 15 random words}}</button></div><div id="wqz"></div>${S.lessons.map(L => { const a = [...wordsOf(L), ...(L.x || []).map(id => WMAP.get(id)).filter(Boolean)]; return a.length ? `<details class="more"><summary>${L.id} · ${esc(L.t)} <span class="muted">${a.length}</span></summary>${wordTable(a)}</details>` : ''; }).join('')}`;
    $('#wq').onclick = () => runQuiz($('#wqz'), pick(ws, 15).map((w, i) => i % 3 === 0 ? Q.listen(w, ws) : i % 3 === 1 ? Q.meaning(w, ws) : Q.reverse(w, ws)), { title: '{{Kuis kosakata||Vocabulary quiz}}' });
  } else if (tab === 'tatabahasa') {
    p.innerHTML = `<p>{{Semua pola tata bahasa level ini. Ketuk untuk melihat penjelasan.||All the grammar patterns of this level. Tap one for its explanation.}}</p>${S.lessons.flatMap(L => (L.g || []).map(g => `<details class="more"><summary><span class="gp" lang="ko">${esc(g.p)}</span> ${esc(g.t)} <a class="muted" href="${lessonHref(L)}">${L.id}</a></summary><p>${prose(g.x)}</p>${exHTML(g.ex)}</details>`)).join('')}`;
  } else p.innerHTML = `<div class="llist">${S.lessons.map(L => { const st = Progress.get(L.id) || {}; return `<a class="lrow" href="${lessonHref(L)}"><span class="num">${L.id}</span><span><b>${esc(L.t)}</b> <span class="muted" lang="ko">${esc(L.ko)}</span></span><span class="pg-text">${st.done ? '✓ ' + st.best + '%' : st.best ? st.best + '%' : L.nw ? L.nw + ' {{kata||words}}' : ''}</span></a>`; }).join('')}</div>`;
  return S.name;
};
/* ----- flashcards ----- */
VIEWS.kartu = async () => {
  const due = shuffle(SRS.due()), boxes = SRS.boxes(), total = boxes.reduce((a, b) => a + b, 0), mode = store.get('fcMode', 'ko');
  main.innerHTML = `<div class="page">${crumbs([HOME, ['{{Kartu hafalan||Flashcards}}']])}<header class="page-head"><p class="eyebrow">{{Pengulangan berjarak||Spaced repetition}}</p><h1>{{Kartu hafalan||Flashcards}} ${KO('단어 카드')}</h1><p class="lede">{{Kartu yang kamu ingat muncul lagi setelah 1, 3, 7, 16, lalu 40 hari. Yang masih ragu diulang besok; yang lupa kembali ke kotak 0.||A card you remember returns after 1, 3, 7, 16 and then 40 days. An unsure one returns tomorrow; a forgotten one goes back to box 0.}}</p></header>
<div class="boxes" style="margin-top:20px">${boxes.map((b, i) => `<span><b>${b}</b>{{kotak||box}} ${i}</span>`).join('')}</div><div class="btn-row" style="margin:10px 0 0"><span class="muted">{{Sisi depan||Front}}:</span><div class="view-tog">${[['ko', '{{Korea → arti||Korean → meaning}}'], ['tr', '{{Arti → Korea||Meaning → Korean}}'], ['au', '{{Dengar → arti||Listen → meaning}}']].map(([k, t]) => `<button type="button" data-mode="${k}" aria-pressed="${mode === k}">${t}</button>`).join('')}</div></div><div class="fc-wrap" id="fc"></div>
<h2 style="margin-top:36px">{{Tambah kartu||Add cards}}</h2><p>{{Paling baik: tambahkan kosakata dari pelajaran yang baru selesai. Atau tambahkan 20 kata baru dari satu level:||Best: add the words of the lesson you have just finished. Or add 20 new words of one level:}}</p><div class="btn-row">${STAGES.filter(s => s.no).map(s => `<button class="btn btn-small" type="button" data-add20="${s.no}">+20 ${stageLabel(s)}</button>`).join('')}</div><p class="muted small">{{Total||Total}}: ${total}. {{Data tersimpan di browser ini saja.||Stored in this browser only.}}</p></div>`;
  $$('[data-mode]').forEach(b => b.onclick = () => { store.set('fcMode', b.dataset.mode); route(); });
  $$('[data-add20]').forEach(b => b.onclick = () => { const a = SRS.all(), order = new Map(LESSONS.map((L, i) => [L.id, i])), l = WORDS.filter(w => w.lv === +b.dataset.add20 && !a[w.id]).sort((x, y) => (order.get(x.ref) ?? 999) - (order.get(y.ref) ?? 999)).slice(0, 20); toast(`${SRS.add(l)} {{kata ditambahkan.||words added.}}`); route(); });
  const fc = $('#fc'); let i = 0;
  const show = () => {
    if (i >= due.length) { SRS.boxes().forEach((n, k) => { $$('.boxes b')[k].textContent = n; }); fc.innerHTML = `<div class="qcard result" style="margin-top:18px"><p class="score-big">${due.length ? '✓' : '🎉'}</p><p>${due.length ? '{{Selesai! Semua kartu hari ini sudah diulang.||Done! You have reviewed all of today’s cards.}}' : total ? '{{Tidak ada kartu yang jatuh tempo sekarang. Kembali lagi besok!||No cards are due now. Come back tomorrow!}}' : '{{Belum ada kartu. Tambahkan kosakata dari pelajaran atau tombol di bawah.||No cards yet. Add words from a lesson or with the buttons below.}}'}</p></div>`; markNav(); return; }
    const w = due[i], p = pronOf(w), front = mode === 'tr' ? `<div class="m" style="font-size:1.6rem;color:var(--ink)">${esc(w.m)}</div>${w.e ? `<div style="font-size:2.4rem">${w.e}</div>` : ''}` : mode === 'au' ? `<button class="btn btn-primary" type="button" data-say="${esc(w.h)}">${SPK} {{Putar lagi||Play again}}</button>` : `<div class="big-zh" lang="ko">${esc(w.h)}</div>`;
    fc.innerHTML = `<p class="muted" style="text-align:center;margin:18px 0 0">${i + 1} / ${due.length}</p><div class="fc" tabindex="0" role="button" aria-label="{{Balik kartu||Turn the card}}"><div class="fc-in"><div class="fc-face">${front}<span class="hint">{{ketuk untuk membalik||tap to turn}}</span></div><div class="fc-face fc-back"><div class="big-zh" lang="ko" style="font-size:2.6rem">${esc(w.h)}</div><div class="p">${esc(romOf(w))}${p ? ` [${esc(p)}]` : ''}</div><div class="m">${esc(w.m)} ${w.e || ''}</div>${sayBtn(w.h)}</div></div></div>
<div class="fc-rate" hidden><button class="btn btn-bad" type="button" data-r="0">{{Lupa||Forgot}}<small>{{ulang hari ini||again today}}</small></button><button class="btn" type="button" data-r="1">{{Ragu||Unsure}}<small>{{besok||tomorrow}}</small></button><button class="btn btn-good" type="button" data-r="2">{{Ingat||Knew it}}<small>${SRS.GAPS[Math.min(5, ((SRS.all()[w.id] || {}).b || 0) + 1)]} {{hari||days}}</small></button></div>`;
    if (mode === 'au') setTimeout(() => Speech.say(w.h), 200);
    const card = $('.fc', fc), flip = () => { card.classList.add('flip'); $('.fc-rate', fc).hidden = false; if (mode !== 'au') Speech.say(w.h); };
    card.onclick = e => { if (!e.target.closest('[data-say]')) flip(); }; card.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    $$('[data-r]', fc).forEach(b => b.onclick = () => { const r = +b.dataset.r; SRS.rate(w, r); if (r === 0) due.push(w); i++; show(); });
  };
  show(); return '{{Kartu hafalan||Flashcards}}';
};
/* ----- dictionary ----- */
VIEWS.kamus = async q0 => {
  main.innerHTML = `<div class="page">${crumbs([HOME, ['{{Kamus||Dictionary}}']])}<header class="page-head"><h1>{{Kamus kata||Dictionary}} ${KO('낱말 사전')}</h1><p class="lede">{{Cari dengan hangeul, romanisasi, hanja, atau arti. Bentuk kata kerja juga dikenali: coba||Search in Hangeul, romanization, hanja or English. Verb forms are recognised too: try}} <button class="say" type="button" data-q="도와줬어요" lang="ko">도와줬어요</button>.</p></header>
<div class="dict-ctrl" style="margin-top:20px"><input type="search" id="dq" lang="ko" placeholder="{{한국어, hanguk, belajar…||한국어, hanguk, study…}}" aria-label="{{Cari kata||Search words}}" autocomplete="off"><select id="dl" aria-label="Level"><option value="0">{{Semua level||All levels}}</option>${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}">TOPIK ${n}</option>`).join('')}</select></div><p class="dict-count" id="dc"></p><div id="dr"></div></div>`;
  const inp = $('#dq'), sel = $('#dl'), key = s => s.toLowerCase().replace(/[^a-z]/g, '');
  const draw = () => {
    const q = inp.value.trim().toLowerCase(), lv = +sel.value; let l = WORDS.filter(w => !lv || w.lv === lv);
    if (q) {
      if (/[가-힣]/.test(q)) { const an = uniqBy(q.split(' ').flatMap(t => analyse(t)).map(a => a.w.base || a.w), w => w.id), hit = l.filter(w => w.h.includes(q)).sort((a, b) => (b.h === q) - (a.h === q) || (b.h.startsWith(q)) - (a.h.startsWith(q)) || a.h.length - b.h.length || a.lv - b.lv); l = uniqBy([...hit.filter(w => w.h === q), ...an.filter(w => !lv || w.lv === lv), ...hit], w => w.id); }
      else if (/[一-龥]/.test(q)) l = l.filter(w => w.or && w.or.includes(q)).sort((a, b) => a.or.length - b.or.length || a.lv - b.lv);
      else { const rx = new RegExp('(^|[^a-z])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), k = key(q); l = l.map(w => [w, glosses(w).has(q) ? 0 : k.length > 1 && key(romOf(w)) === k ? 1 : rx.test(w.m.toLowerCase()) ? 2 : k.length > 2 && key(romOf(w)).startsWith(k) ? 3 : 9]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0].lv - b[0].lv).map(x => x[0]); }
    }
    $('#dc').textContent = `${num(l.length)} {{kata||words}}${l.length > 80 ? ' · {{ditampilkan 80 pertama||the first 80 are shown}}' : ''}`; $('#dr').innerHTML = l.length ? wordTable(l.slice(0, 80)) : '<p class="muted">{{Tidak ditemukan.||Nothing found.}}</p>'; View.apply();
  };
  let t; inp.oninput = () => { clearTimeout(t); t = setTimeout(draw, 120); }; sel.onchange = draw; $('[data-q]').onclick = e => { inp.value = e.target.dataset.q; draw(); };
  if (q0) inp.value = q0; draw(); return '{{Kamus||Dictionary}}';
};
/* ----- Hangeul tools ----- */
VIEWS.hangeul = async () => {
  main.innerHTML = `<div class="page">${crumbs([HOME, ['{{Alat hangeul||Hangeul tools}}']])}<header class="page-head"><h1>{{Alat hangeul||Hangeul tools}} ${KO('한글 연습장')}</h1><p class="lede">{{Semua alat untuk huruf Korea di satu halaman. Belum bisa membaca? Mulai dari||All tools for the Korean letters on one page. Can’t read yet? Start with}} <a href="#/l/0-1">{{pelajaran 0-1||lesson 0-1}}</a>.</p></header><div class="prose">
<h2>{{Konsonan dasar||Basic consonants}}</h2>${W('jamo', 'data-set="ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"')}<h2>{{Vokal dasar||Basic vowels}}</h2>${W('jamo', 'data-set="ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ"')}<h2>{{Konsonan ganda dan vokal gabungan||Double consonants and combined vowels}}</h2>${W('jamo', 'data-set="ㄲㄸㅃㅆㅉㅐㅔㅒㅖㅘㅙㅚㅝㅞㅟㅢ"')}
<h2>{{Susun suku kata||Build syllables}}</h2>${W('builder')}<h2>{{Tulis tangan||Write by hand}}</h2>${W('trace')}<h2>{{Mengetik||Typing}}</h2>${W('typing')}<h2>{{Pelafalan||Pronunciation}}</h2><p>{{Tulis kata atau kalimat; alat ini menunjukkan bunyi sebenarnya menurut kaidah pelafalan baku.||Write a word or sentence; this tool shows the real sound according to the standard pronunciation rules.}}</p>${W('sound')}<h2>{{Angka dan jam||Numbers and time}}</h2>${W('numbers')}${W('clock')}</div></div>`;
  return '{{Alat hangeul||Hangeul tools}}';
};
/* ----- hanja families ----- */
VIEWS.hanja = async c => {
  const fam = new Map(); for (const w of WORDS) if (/^[一-龥]+$/.test(w.or || '') && w.or.length === w.h.length) [...w.or].forEach((x, i) => { const k = x + w.h[i]; (fam.get(k) || fam.set(k, []).get(k)).push(w); });
  const top = [...fam].filter(([, l]) => l.length >= 8).sort((a, b) => b[1].length - a[1].length), f = c && fam.get(c);
  const mean = k => HANJA[k[0]] || '';
  if (f) {
    main.innerHTML = `<div class="page">${crumbs([HOME, ['{{Keluarga hanja||Hanja families}}', '#/hanja'], [c]])}<header class="page-head"><h1><span lang="ko" style="font-size:3.4rem">${esc(c[0])}</span> <span lang="ko">${esc(c[1])}</span></h1><p class="lede">${mean(c) ? `<b>${esc(mean(c))}</b> · ` : ''}${f.length} {{kata dalam daftar TOPIK memakai suku kata ini.||words in the TOPIK lists use this syllable.}}</p></header>${wordTable(uniqBy(f, w => w.id).sort((a, b) => a.lv - b.lv))}<div class="btn-row" style="margin-top:16px"><button class="btn btn-primary" type="button" data-srs="${f.map(w => w.id).join(',')}">+ {{Semua ke kartu hafalan||All to flashcards}}</button><a class="btn" href="#/hanja">{{Semua keluarga||All families}}</a></div></div>`;
    return c;
  }
  main.innerHTML = `<div class="page">${crumbs([HOME, ['{{Keluarga hanja||Hanja families}}']])}<header class="page-head"><h1>{{Keluarga hanja||Hanja families}} ${KO('한자어 가족')}</h1><p class="lede">{{Lebih dari separuh kosakata Korea berasal dari aksara Tionghoa (hanja). Kamu tidak perlu bisa menulisnya; cukup kenali satu suku kata dan maknanya, lalu tebak kata-kata baru.||More than half of Korean vocabulary comes from Chinese characters (hanja). You need not write them; learn one syllable with its meaning and guess new words.}}</p></header>
${BOX('ex', '{{Contoh||Example}}', `<p>${prose('{{學 학 = belajar: 학생 (pelajar), 학교 (sekolah), 대학 (universitas), 유학 (belajar di luar negeri), 과학 (ilmu pengetahuan).||學 학 = learn: 학생 (student), 학교 (school), 대학 (university), 유학 (study abroad), 과학 (science).}}')}</p>`)}<div class="hj-grid">${top.map(([k, l]) => `<a class="hj-cell" href="#/hanja/${encodeURIComponent(k)}"><b lang="ko">${k[0]}</b><span lang="ko">${k[1]}</span><small>${esc(mean(k))}</small><i>${l.length}</i></a>`).join('')}</div></div>`;
  return '{{Keluarga hanja||Hanja families}}';
};
/* ----- proverbs and idioms ----- */
const IDIOMS = []; const KID = src => src.split('\n').forEach(l => { const [t, lv, k, m] = l.split('\t'); IDIOMS.push({ t, lv: +lv, k, m }); });
VIEWS.peribahasa = async (tab, _, my) => {
  await load(`idiom.${LANG}.js`); if (my !== turn) return ''; const t = tab === 'idiom' ? 'i' : 's', all = IDIOMS.filter(x => x.t === t);
  main.innerHTML = `<div class="page">${crumbs([HOME, ['{{Peribahasa & idiom||Proverbs & idioms}}']])}<header class="page-head"><h1>{{Peribahasa & idiom||Proverbs & idioms}} ${KO('속담과 관용구')}</h1><p class="lede">{{Di TOPIK II, peribahasa dan idiom muncul di soal bacaan dan menyimak. Pelajari yang sering dipakai dulu.||In TOPIK II proverbs and idioms turn up in the reading and listening papers. Learn the common ones first.}}</p></header>
<nav class="tabs"><a href="#/peribahasa"${t === 's' ? ' aria-current="page"' : ''}>{{Peribahasa||Proverbs}} 속담</a><a href="#/peribahasa/idiom"${t === 'i' ? ' aria-current="page"' : ''}>{{Idiom||Idioms}} 관용구</a></nav><div class="btn-row" style="margin:16px 0"><button class="btn btn-primary" type="button" id="iq">{{Kuis 10 soal||10-question quiz}}</button></div><div id="iqz"></div><div class="dict-ctrl"><input type="search" id="is" lang="ko" placeholder="{{Cari…||Search…}}" aria-label="{{Cari||Search}}"></div><p class="dict-count" id="ic"></p><div id="il"></div></div>`;
  const draw = () => { const q = $('#is').value.trim().toLowerCase(), l = all.filter(x => !q || (x.k + ' ' + x.m).toLowerCase().includes(q)); $('#ic').textContent = `${num(l.length)}${l.length > 60 ? ' · {{ditampilkan 60||showing 60}}' : ''}`; $('#il').innerHTML = `<ul class="ex idl">${l.slice(0, 60).map(x => `<li>${sayBtn(x.k)}<span class="h" lang="ko">${ko(x.k)}</span><span class="p">${rmHTML(x.k)}</span><span class="m">${esc(x.m)}</span></li>`).join('')}</ul>`; };
  $('#is').oninput = draw; draw(); $('#iq').onclick = () => { const p = all.filter(x => x.k.length < 30 && x.m.length < 130); runQuiz($('#iqz'), pick(p, 10).map(x => choiceQ({ q: '{{Apa maknanya?||What does it mean?}}', show: `<p class="qsent" lang="ko">${esc(x.k)}</p>` }, esc(x.m), pick(p.filter(y => y.m !== x.m), 3).map(y => esc(y.m)), `<span lang="ko">${esc(x.k)}</span> = ${esc(x.m)}`)), { title: t === 's' ? '속담' : '관용구' }); };
  return '{{Peribahasa & idiom||Proverbs & idioms}}';
};
/* ----- progress ----- */
VIEWS.progres = async () => {
  const all = Progress.all(), boxes = SRS.boxes(), ex = EXAMS.filter(x => all['exam:' + x.id]);
  main.innerHTML = `<div class="page">${crumbs([HOME, ['{{Progres||Progress}}']])}<header class="page-head"><h1>{{Progres saya||My progress}} ${KO('학습 기록')}</h1><p class="lede">{{Semua data tersimpan di browser ini (tidak ada akun). Simpan cadangan jika ingin pindah perangkat.||Everything is stored in this browser (there is no account). Save a backup if you want to move to another device.}}</p></header>
<h2 class="sec">{{Pelajaran||Lessons}}</h2>${TBL(null, STAGES.map(s => { const g = stagePg(s); return [`<a href="#/tahap/${s.id}">${esc(s.name)}</a>`, `${g.done}/${g.total}`, `<div class="pg-track" ${lvStyle(s)}><span style="width:${g.pct}%"></span></div>`]; }))}
<h2 class="sec">{{Simulasi ujian||Mock tests}}</h2>${ex.length ? TBL(['{{Ujian||Exam}}', '{{Terbaik||Best}}', '{{Terakhir||Last}}'], ex.map(x => [`<a href="#/ujian/${x.id}">${x.name}</a>`, all['exam:' + x.id].best + '%', all['exam:' + x.id].last + '%'])) : '<p class="muted">{{Belum ada simulasi yang dikerjakan.||No mock test taken yet.}}</p>'}
<h2 class="sec">{{Kartu hafalan||Flashcards}}</h2><div class="boxes">${boxes.map((b, i) => `<span><b>${b}</b>{{kotak||box}} ${i}</span>`).join('')}</div>
<h2 class="sec">{{Cadangan||Backup}}</h2><div class="btn-row"><button class="btn" type="button" id="pexp">{{Unduh cadangan||Download a backup}} (.json)</button><label class="btn">{{Pulihkan dari file||Restore from a file}}<input type="file" accept="application/json" id="pimp" hidden></label><button class="btn btn-bad" type="button" id="preset">{{Hapus semua progres||Delete all progress}}</button></div></div>`;
  $('#pexp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ v: 1, progress: Progress.all(), srs: SRS.all(), last: store.get('last', '') })], { type: 'application/json' })); a.download = 'korean-ladder.json'; a.click(); };
  $('#pimp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { const d = JSON.parse(t); if (d.progress) store.set('progress', d.progress); if (d.srs) store.set('srs', d.srs); if (d.last) store.set('last', d.last); toast('{{Progres dipulihkan.||Progress restored.}}'); route(); }).catch(() => toast('{{File tidak bisa dibaca.||The file cannot be read.}}')); };
  $('#preset').onclick = () => { if (confirm('{{Hapus semua progres dan kartu hafalan di browser ini? Ini tidak bisa dibatalkan.||Delete all progress and flashcards in this browser? This cannot be undone.}}')) { store.set('progress', {}); store.set('srs', {}); toast('{{Progres dihapus.||Progress deleted.}}'); route(); } };
  return '{{Progres||Progress}}';
};
