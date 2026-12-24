# Korean Ladder

Belajar bahasa Korea **dari huruf pertama sampai TOPIK 6**, langkah demi langkah, dalam bahasa Indonesia atau Inggris.
Situs web statis tanpa akun dan tanpa iklan; bisa dipasang sebagai aplikasi (PWA) dan tetap jalan tanpa internet setelah dibuka.

- Bahasa Indonesia: <https://rendyhn.github.io/korean-ladder/>
- **English edition:** <https://rendyhn.github.io/korean-ladder/en/> – the complete course explained in English. Switch with the EN/ID button; progress and flashcards are shared.

## Isi

| Tahap | Pelajaran | Isi |
|---|---|---|
| Fondasi | 8 | Hangeul: vokal, konsonan, batchim, dan aturan pelafalan |
| TOPIK 1 · Pemula | 26 | Perkenalan, angka, waktu, makanan, belanja, transportasi |
| TOPIK 2 · Pemula lanjut | 21 | Alasan, syarat, pengalaman, rencana, dugaan, bahasa hormat |
| TOPIK 3 · Menengah | 24 | Topik sosial, kutipan tidak langsung, sebab-akibat, gaya tulis |
| TOPIK 4 · Menengah lanjut | 24 | Berita, dunia kerja, data, budaya, pendapat |
| TOPIK 5 · Mahir | 24 | Ekonomi, lingkungan, sains, hukum, sejarah |
| TOPIK 6 · Sangat mahir | 24 | Sastra, filsafat, politik, esai, bahasa itu sendiri |

Totalnya 151 pelajaran, 392 pola tata bahasa, 143 percakapan dan 143 bacaan. Kamusnya memuat lebih dari 11.000 kata.
Setiap pelajaran TOPIK berisi tujuan, kosakata, tata bahasa dengan contoh, percakapan, bacaan dengan pertanyaan, catatan budaya, kosakata tambahan, dan latihan yang dibuat acak setiap kali.

Fitur lain:

- **Alat hangeul**: tabel huruf dengan urutan goresan, pembangun suku kata, papan tulis, keyboard Korea, pemeriksa pelafalan, pembaca angka dan jam.
- **Ujian**: format, tips dan simulasi bertimer TOPIK I dan II (versi ringkas dan penuh), serta ringkasan TOPIK Speaking dan EPS-TOPIK.
- **Latihan menulis** soal 51–54 dengan kertas naskah 원고지, penghitung karakter dan contoh jawaban.
- **Latihan berbicara** gaya TOPIK Speaking: rekam, bandingkan, hitungan waktu, contoh jawaban.
- **Kamus** yang mengenali bentuk kata kerja (도와줬어요 → 돕다), romanisasi, hanja dan arti; setiap kata kerja punya tabel bentuknya.
- **Kartu hafalan** dengan pengulangan berjarak (1, 3, 7, 16, 40 hari), **keluarga hanja**, serta **peribahasa dan idiom** (sekitar 2.800).
- Ketuk kata mana pun di dalam kalimat untuk melihat artinya. Mode malam, romanisasi yang bisa disembunyikan, cadangan progres.

## Menjalankan

Hanya perlu Node.js, tanpa paket tambahan.

```bash
node build.js              # tulis index.html, en/, app.*.js, data/, sw.js
node build.js --check      # periksa isi tanpa menulis
node build.js -v           # laporan rinci: kata tak dikenal, kata di atas level
python3 -m http.server     # lalu buka http://localhost:8000
```

- `content/s0.txt` … `s6.txt`: pelajaran. Teks dua bahasa ditulis `Indonesia || English`.
- `content/words1.txt`, `words2.txt`: kosakata level 1–2; `content/stages.js`, `themes.tsv`: susunan level dan tema.
- `content/dict.tsv`, `idioms.tsv`: data dari 한국어기초사전; `gloss.tsv` (arti yang diperbaiki), `extra.tsv` (kata tambahan), `sense.txt` (homonim mana yang dimaksud tiap pelajaran).
- `content/bank.txt`, `talk.js`: bank soal simulasi, soal bicara dan menulis.
- `src/`: kode; `src/hangul.js` memuat aturan pelafalan, romanisasi, perubahan bentuk kata, dan pengurai kalimat.

## Sumber

- **[한국어기초사전](https://krdict.korean.go.kr)** (Basic Korean Dictionary), 국립국어원 / National Institute of Korean Language, CC BY-SA 2.0 KR: kata berlevel, arti, contoh kalimat, peribahasa. Data diambil lewat [korean-dict-nikl-krdict](https://github.com/spellcheck-ko/korean-dict-nikl-krdict).
- **국제 통용 한국어 표준 교육과정** (kurikulum standar 국립국어원) sebagai acuan urutan tata bahasa.
- Format ujian dirangkum dari sumber publik. Selalu cek [topik.go.kr](https://www.topik.go.kr) sebelum mendaftar.

## Catatan

- Kamus sumber membagi kata menjadi tiga tingkat (dasar, menengah, mahir). Pembagian ke level 1–6 dibuat oleh proyek ini, bukan daftar resmi TOPIK.
- Soal simulasi ditulis untuk situs ini dan bukan soal resmi. Perkiraan level di akhir simulasi hanya gambaran kasar.
- Suara memakai mesin suara Korea di perangkat (Web Speech API), jadi mutunya bergantung pada perangkat.
- Isi disusun dengan bantuan AI dan belum ditinjau oleh guru atau penutur asli. Laporkan kesalahan lewat [issue](https://github.com/rendyhn/korean-ladder/issues).

## Lisensi

Kode: MIT (`LICENSE`). Isi pelajaran dan data kata: CC BY-SA 4.0, dengan atribusi kepada 국립국어원 (`LICENSE-CONTENT`).
