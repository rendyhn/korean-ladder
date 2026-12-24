/* Korean Ladder widgets: jamo chart with stroke order, syllable builder, tracing pad, Hangeul keyboard, numbers, manuscript paper, recorder. */
const WIDGETS = {};
function mountWidgets(root) { $$('[data-w]', root).forEach(el => { if (!el.dataset.on) { el.dataset.on = 1; WIDGETS[el.dataset.w](el); } }); }
const W = (name, attrs = '') => `<div data-w="${name}" ${attrs}></div>`;

/* ---------------- jamo: name, sound, strokes in a 100 x 100 box, in writing order ---------------- */
const JAMO = {
  'ㄱ': ['기역', 'g / k', '{{seperti g, di awal kata mendekati k||like g, closer to k at the start of a word}}', 'M20 24H76Q76 60 62 84'],
  'ㄴ': ['니은', 'n', '{{seperti n||like n}}', 'M26 18V74H80'],
  'ㄷ': ['디귿', 'd / t', '{{seperti d, di awal kata mendekati t||like d, closer to t at the start of a word}}', 'M24 22H78|M24 22V76H80'],
  'ㄹ': ['리을', 'r / l', '{{antara r dan l||between r and l}}', 'M24 18H76V48|M24 48H76|M24 48V80H80'],
  'ㅁ': ['미음', 'm', '{{seperti m||like m}}', 'M24 22V78|M24 22H76V78|M24 78H76'],
  'ㅂ': ['비읍', 'b / p', '{{seperti b, di awal kata mendekati p||like b, closer to p at the start of a word}}', 'M26 16V80|M74 16V80|M26 46H74|M26 80H74'],
  'ㅅ': ['시옷', 's', '{{seperti s; di depan ㅣ mendekati sy||like s; before ㅣ closer to sh}}', 'M50 18Q46 56 18 82|M49 46Q58 68 82 82'],
  'ㅇ': ['이응', '– / ng', '{{tanpa suara di awal, ng di akhir||silent at the start, ng at the end}}', 'M50 20A30 30 0 1 0 50.1 20'],
  'ㅈ': ['지읒', 'j', '{{seperti j||like j}}', 'M20 24H80|M52 24Q48 58 18 82|M50 50Q60 70 82 82'],
  'ㅊ': ['치읓', 'ch', '{{seperti c + embusan napas||like ch with a puff of air}}', 'M42 10H60|M20 30H80|M51 30Q48 60 18 84|M50 54Q60 74 82 84'],
  'ㅋ': ['키읔', 'k', '{{k + embusan napas||k with a puff of air}}', 'M22 22H76Q76 60 62 84|M22 50H73'],
  'ㅌ': ['티읕', 't', '{{t + embusan napas||t with a puff of air}}', 'M24 20H78|M24 48H76|M24 20V78H80'],
  'ㅍ': ['피읖', 'p', '{{p + embusan napas||p with a puff of air}}', 'M20 22H80|M38 22V76|M62 22V76|M18 78H82'],
  'ㅎ': ['히읗', 'h', '{{seperti h||like h}}', 'M42 10H60|M20 28H80|M50 40A21 21 0 1 0 50.1 40'],
  'ㅏ': ['아', 'a', '{{a pada “apa”||a in “father”}}', 'M42 12V88|M42 50H72'],
  'ㅑ': ['야', 'ya', '{{ya||ya in “yard”}}', 'M42 12V88|M42 38H72|M42 62H72'],
  'ㅓ': ['어', 'eo', '{{o terbuka, seperti o pada “pohon”||like aw in “law”, shorter}}', 'M28 50H60|M60 12V88'],
  'ㅕ': ['여', 'yeo', '{{y + ㅓ||y + ㅓ}}', 'M28 38H60|M28 62H60|M60 12V88'],
  'ㅗ': ['오', 'o', '{{o pada “toko”, bibir bulat||o in “go”, lips rounded}}', 'M50 28V62|M12 62H88'],
  'ㅛ': ['요', 'yo', '{{yo||yo}}', 'M36 28V62|M64 28V62|M12 62H88'],
  'ㅜ': ['우', 'u', '{{u pada “buku”||oo in “moon”}}', 'M12 38H88|M50 38V78'],
  'ㅠ': ['유', 'yu', '{{yu||you}}', 'M12 38H88|M36 38V78|M64 38V78'],
  'ㅡ': ['으', 'eu', '{{e pada “emas” dengan bibir melebar||say “oo” with the lips spread}}', 'M12 50H88'],
  'ㅣ': ['이', 'i', '{{i pada “ibu”||ee in “see”}}', 'M50 12V88']
};
const DOUBLES = { 'ㄲ': ['쌍기역', 'kk'], 'ㄸ': ['쌍디귿', 'tt'], 'ㅃ': ['쌍비읍', 'pp'], 'ㅆ': ['쌍시옷', 'ss'], 'ㅉ': ['쌍지읒', 'jj'] };
const MIXED = { 'ㅐ': ['애', 'ae', 'ㅏ+ㅣ'], 'ㅔ': ['에', 'e', 'ㅓ+ㅣ'], 'ㅒ': ['얘', 'yae', 'ㅑ+ㅣ'], 'ㅖ': ['예', 'ye', 'ㅕ+ㅣ'], 'ㅘ': ['와', 'wa', 'ㅗ+ㅏ'], 'ㅙ': ['왜', 'wae', 'ㅗ+ㅐ'], 'ㅚ': ['외', 'oe', 'ㅗ+ㅣ'], 'ㅝ': ['워', 'wo', 'ㅜ+ㅓ'], 'ㅞ': ['웨', 'we', 'ㅜ+ㅔ'], 'ㅟ': ['위', 'wi', 'ㅜ+ㅣ'], 'ㅢ': ['의', 'ui', 'ㅡ+ㅣ'] };
const jamoSay = j => JAMO[j] ? (/[ㅏ-ㅣ]/.test(j) ? JAMO[j][0] : com(j, 'ㅏ', '')) : MIXED[j] ? MIXED[j][0] : com(j, 'ㅏ', '');
const strokeSVG = (j, cls = '') => `<svg viewBox="0 0 100 100" class="js ${cls}" aria-hidden="true">${JAMO[j][3].split('|').map((d, i) => { const m = d.match(/M([\d.]+) ([\d.]+)/); return `<path d="${d}" pathLength="100" style="--i:${i}"/><text x="${Math.max(6, +m[1] - 9)}" y="${Math.max(11, +m[2] - 3)}">${i + 1}</text>`; }).join('')}</svg>`;
WIDGETS.jamo = el => {   // data-set: letters to show
  const set = [...(el.dataset.set || Object.keys(JAMO).join(''))];
  el.innerHTML = `<div class="jamo-grid">${set.map(j => { const x = JAMO[j] || DOUBLES[j] || MIXED[j]; return `<button class="jamo" type="button" data-j="${j}">${JAMO[j] ? strokeSVG(j) : `<span class="jamo-big" lang="ko">${j}</span>`}<b>${esc(x[1])}</b><small lang="ko">${esc(x[0])}</small></button>`; }).join('')}</div><p class="jamo-info" aria-live="polite">{{Ketuk huruf untuk melihat urutan goresan dan mendengar bunyinya.||Tap a letter to see its stroke order and hear its sound.}}</p>`;
  el.onclick = e => {
    const b = e.target.closest('[data-j]'); if (!b) return; const j = b.dataset.j, x = JAMO[j];
    Speech.say(jamoSay(j)); const s = $('.js', b); if (s) { s.classList.remove('go'); void s.getBoundingClientRect(); s.classList.add('go'); }
    $('.jamo-info', el).innerHTML = `<b lang="ko">${j}</b> ${x ? `${esc(x[2])} · {{contoh||example}} <span lang="ko">${jamoSay(j)}</span> (${esc(roman(jamoSay(j)))})` : MIXED[j] ? `${MIXED[j][2]} · ${esc(MIXED[j][1])}` : `{{bunyi tegang, tanpa embusan napas||a tense sound without a puff of air}} · <span lang="ko">${jamoSay(j)}</span> (${esc(roman(jamoSay(j)))})`}`;
  };
};
/* ---------------- syllable builder ---------------- */
WIDGETS.builder = el => {
  let c = 'ㅎ', v = 'ㅏ', t = 'ㄴ';
  const C = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], V = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'], T = ['', ...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'];
  const row = (k, l, cur, name) => `<p class="bl">${name}</p><div class="keys" data-k="${k}">${l.map(x => `<button type="button" class="key" lang="ko" data-v="${x}" aria-pressed="${x === cur}">${x || '–'}</button>`).join('')}</div>`;
  const draw = () => {
    const s = com(c, v, t), p = soundRun(s);
    el.innerHTML = `<div class="wdg"><p class="wdg-title">{{Pembangun suku kata||Syllable builder}}</p><div class="build"><button type="button" class="build-out" lang="ko" data-say="${s}">${s}</button><div><p style="margin:0;font-size:1.3rem"><b>${esc(roman(s))}</b>${p !== s ? ` <span class="muted">[${p}]</span>` : ''}</p><p class="muted" style="margin:0">${c} + ${v}${t ? ' + ' + t : ''}</p>${sayBtn(s)}</div></div>${row('c', C, c, '{{Konsonan awal||First consonant}}')}${row('v', V, v, '{{Vokal||Vowel}}')}${row('t', T, t, '{{Konsonan akhir (batchim)||Final consonant (batchim)}}')}</div>`;
  };
  el.onclick = e => { const b = e.target.closest('.key'); if (!b) return; const k = b.parentNode.dataset.k, x = b.dataset.v; if (k === 'c') c = x; else if (k === 'v') v = x; else t = x; draw(); Speech.say(com(c, v, t)); };
  draw();
};
/* ---------------- tracing pad ---------------- */
WIDGETS.trace = el => {
  const list = [...(el.dataset.set || '가나다라마바사아자차카타파하')]; let i = 0;
  el.innerHTML = `<div class="wdg"><p class="wdg-title">{{Tulis di atas bayangan huruf||Write over the letter}}</p><div class="trace"><canvas width="520" height="520" aria-label="{{Bidang menulis||Writing pad}}"></canvas><div><p class="trace-h" lang="ko"></p><div class="btn-row"><button class="btn btn-small" type="button" data-a="clear">{{Hapus||Clear}}</button><button class="btn btn-small" type="button" data-a="ghost">{{Bayangan||Shadow}}</button><button class="btn btn-small btn-primary" type="button" data-a="next">{{Berikutnya||Next}}</button></div></div></div></div>`;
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
  const draw = () => { kb.innerHTML = rows.map((r, i) => `<div class="kr">${i === 2 ? `<button type="button" class="key kx" data-x="shift" aria-pressed="${shift}" aria-label="Shift">⇧</button>` : ''}${[...r].map(k => { const c = shift && up[k] || k; return `<button type="button" class="key" lang="ko" data-c="${c}">${c}</button>`; }).join('')}${i === 2 ? '<button type="button" class="key kx" data-x="del" aria-label="{{Hapus||Delete}}">⌫</button>' : ''}</div>`).join('') + '<div class="kr"><button type="button" class="key ksp" data-x="space">{{spasi||space}}</button></div>'; };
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
  el.innerHTML = `<div class="wdg"><p class="wdg-title">{{Latihan mengetik hangeul||Hangeul typing practice}}</p><p style="margin:0">{{Ketik||Type}}: <b class="tgt" lang="ko" style="font-size:1.8rem"></b> <span class="py"></span></p><input class="txt-in" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="{{Ketik di sini||Type here}}"><p class="muted" style="margin:6px 0">{{Keyboard biasa juga bisa: huruf Latin langsung menjadi huruf Korea sesuai letak tombol standar.||A normal keyboard works too: Latin keys turn into the Korean letters of the standard layout.}}</p></div>`;
  const show = () => { $('.tgt', el).textContent = list[i]; $('.py', el).textContent = roman(list[i]); };
  const kb = keyboard($('.wdg', el), v => { if (v === list[i]) { Speech.say(list[i]); toast('{{Benar!||Correct!}} ' + list[i]); i = (i + 1) % list.length; setTimeout(() => { kb.clear(); $('.txt-in', el).value = ''; show(); }, 400); } });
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
  el.innerHTML = `<div class="wdg"><p class="wdg-title">{{Pembaca angka||Number reader}}</p><label>{{Tulis angka (0 – 99.999.999)||Write a number (0 – 99,999,999)}} <input class="txt-in" inputmode="numeric" value="25" style="max-width:220px"></label><div class="num-out"></div></div>`;
  const inp = $('input', el), out = $('.num-out', el);
  const draw = () => {
    const n = Math.min(99999999, +inp.value.replace(/\D/g, '') || 0), s = sino(n), rows = [['{{Sino-Korea||Sino-Korean}}', s, '{{uang, tanggal, menit, lantai, telepon||money, dates, minutes, floors, phone numbers}}']];
    if (n > 0 && n < 100) rows.push(['{{Korea asli||Native Korean}}', native(n), '{{jumlah benda, jam, umur||counting things, hours, age}}'], ['+ 살, 개, 명', native(n, true) + ' 살', '{{di depan satuan||before a counter}}']);
    if (n > 0) rows.push(['₩', s + ' 원', '{{harga||price}}']);
    out.innerHTML = TBL(null, rows.map(([a, b, c]) => [a, `${Z(b)} <span class="py">${esc(roman(b))}</span>`, `<span class="muted">${c}</span>`]));
  };
  inp.oninput = draw; draw();
};
WIDGETS.clock = el => {
  let h = 3, m = 30;
  const draw = () => {
    const a = (h % 12) * 30 + m / 2, b = m * 6, t = clockKo(h, m);
    el.innerHTML = `<div class="wdg"><p class="wdg-title">{{Jam||Clock}}</p><div class="build"><svg viewBox="0 0 120 120" width="130" height="130" class="clock" aria-hidden="true"><circle cx="60" cy="60" r="54"/>${[...Array(12)].map((_, i) => `<text x="${60 + 43 * Math.sin((i + 1) * Math.PI / 6)}" y="${64 - 43 * Math.cos((i + 1) * Math.PI / 6)}">${i + 1}</text>`).join('')}<path d="M60 60V34" transform="rotate(${a} 60 60)" class="hh"/><path d="M60 60V20" transform="rotate(${b} 60 60)"/></svg><div><p style="font-size:1.4rem;margin:0">${Z(t)}</p><p class="py" style="margin:0">${esc(roman(t))}</p><div class="btn-row" style="margin-top:8px"><button class="btn btn-small" type="button" data-a="h">+1 {{jam||hour}}</button><button class="btn btn-small" type="button" data-a="m">+5 {{menit||minutes}}</button><button class="btn btn-small" type="button" data-a="r">{{Acak||Random}}</button></div></div></div></div>`;
  };
  el.onclick = e => { const a = e.target.dataset.a; if (!a) return; if (a === 'h') h = h % 12 + 1; if (a === 'm') m = (m + 5) % 60; if (a === 'r') { h = 1 + Math.floor(Math.random() * 12); m = 5 * Math.floor(Math.random() * 12); } draw(); };
  draw();
};
/* ---------------- how a word is really pronounced ---------------- */
WIDGETS.sound = el => {
  el.innerHTML = `<div class="wdg"><p class="wdg-title">{{Pemeriksa pelafalan||Pronunciation checker}}</p><input class="txt-in" lang="ko" value="${esc(el.dataset.set || '한국말을 좋아해요')}" aria-label="{{Tulis kalimat Korea||Write a Korean sentence}}"><div class="snd"></div></div>`;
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
  el.innerHTML = `<div class="wdg"><p class="wdg-title">{{Kertas naskah||Manuscript paper}} 원고지${min ? ` · ${min}–${max} {{karakter||characters}}` : ''}</p><textarea class="txt-in" lang="ko" rows="6" placeholder="{{Tulis jawabanmu dalam bahasa Korea…||Write your answer in Korean…}}">${esc(store.get(key, ''))}</textarea><p class="ms-n"></p><div class="ms-wrap"></div></div>`;
  const ta = $('textarea', el), draw = () => { const n = [...ta.value.replace(/\n/g, '')].length; store.set(key, ta.value); $('.ms-n', el).innerHTML = `<b>${n}</b> {{karakter, termasuk spasi||characters, spaces included}}${min ? (n < min ? ` · {{kurang||too short by}} ${min - n}` : n > max ? ` · {{lebih||too long by}} ${n - max}` : ' · {{panjangnya pas||the length is right}} ✓') : ''}`; $('.ms-wrap', el).innerHTML = msHTML(ta.value, min ? Math.min(12, Math.ceil(min / 20)) : 5); };
  ta.oninput = draw; draw();
};
/* ---------------- recorder with speech recognition ---------------- */
const Rec = {
  stream: null, mr: null, chunks: [], ok: !!(navigator.mediaDevices && window.MediaRecorder), SR: window.SpeechRecognition || window.webkitSpeechRecognition,
  async toggle(btn) {
    if (this.mr && this.mr.state === 'recording') { this.mr.stop(); return; }
    if (!this.ok) { toast('{{Perekaman suara tidak didukung di browser ini.||This browser cannot record sound.}}'); return; }
    const box = btn.closest('.rec'), target = btn.dataset.rec || '';
    try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('{{Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser untuk berlatih.||Microphone access was refused. Allow it in the browser settings to practise.}}'); return; }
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
      if (out) out.innerHTML = `{{Terdengar||Heard}}: <span lang="ko">${esc(said)}</span> · {{kecocokan||match}} ${pct}%${pct >= 85 ? ' <b style="color:var(--good)">{{Bagus!||Good!}}</b>' : pct >= 60 ? ' · {{hampir, coba lagi||almost, try again}}' : ' · {{coba lebih pelan dan jelas||try more slowly and clearly}}'}`;
    };
    r.onerror = () => { if (out) out.textContent = '{{Pengenalan suara tidak tersedia; bandingkan sendiri rekamanmu dengan contoh.||Speech recognition is not available; compare your recording with the model yourself.}}'; };
    r.onend = () => { if (this.mr && this.mr.state === 'recording') this.mr.stop(); };
    try { r.start(); } catch (e) { /* already running */ }
  }
};
const recHTML = (target, check = true) => `<div class="rec">${target ? sayBtn(target) : ''}<button class="ico rec-btn" type="button" data-rec="${check ? esc(plain(target)) : ''}" title="{{Rekam||Record}}" aria-label="{{Rekam suaramu||Record your voice}}">${MIC}</button><span class="rec-out muted"></span></div>`;
