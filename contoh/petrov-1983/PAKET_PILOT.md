# PAKET PILOT — MASJAVAS VIRAL SHORT (27 Des 2026)

**Premis pilot:** membuktikan orkestrasi yt-* + masjavas-signal-short bisa
menghasilkan 1 Short faktual siap uji (hook terukur, judul ter-lint,
produksi lokal) tanpa publish.
**Aturan pengikat:** pilot_input_provenance; yt-viral/yt-script/yt-shorts/
yt-package/yt-seo; masjavas-signal-short (voice misterius berwibawa cepat
padat speed 112 + silence-trim maks 0,18 dtk, subtitle CAPLOCK kecil maks
2 baris, visual HIDUP-MODERN, Attention War, hook jujur tanpa bait,
tanpa watermark, voice.md yt-* tidak dipakai).
**Provenance input:** skill yt-* terinstall dari
Jakeschincariol/youtube-agent-skill commit a2feb21; fakta dari Russia
Matters, NPR via North Country Public Radio, dan HistoryExtra (URL di
bawah); visual orisinal render.py seed 19830926; voice TTS Muse id.
**yt-viral jujur:** data kompetitor riil (≥4 video/channel + median)
TIDAK dikumpulkan di pilot ini, jadi tidak ada klaim outlier; ide dipilih
dari formula hook + kekuatan fakta saja.

## Topik
Stanislav Petrov, 26 September 1983: sistem satelit Soviet melaporkan
5 rudal Amerika; Petrov menilai alarm palsu (serangan nyata tak dimulai
dengan 5 rudal, radar darat kosong); 23 menit kemudian tak ada ledakan;
penyebabnya pantulan sinar matahari di puncak awan yang salah dibaca
satelit.
Sumber:
- https://www.russiamatters.org/blog/nuclear-near-miss-remembering-man-who-saved-world
- https://www.northcountrypublicradio.org/news/npr/551792129/stanislav-petrov-the-man-who-saved-the-world-dies-at-77
- https://www.Historyextra.com/period/cold-war/stanislav-petrov-soviet-soldier-saved-the-world/

## Hook (yt-script, hookscore.py — tool Inggris, hook Indonesia bisa mis-skor)
1. "26 September 1983, dunia mungkin selamat karena satu orang berani ragu." — **42/100 WEAK** (dipakai)
2. "Layar merah bilang lima rudal datang, tapi Petrov tidak mengangkat telepon itu." — **34/100 WEAK**
Skor rendah terutama ADDRESS/STAKES/CURIOSITY yang tak terbaca dari kata
Indonesia; dipakai sebagai pembanding antar-5 kandidat, bukan vonis.

## Kemasan Short (yt-shorts)
- Teks layar 2 detik pertama (beda kata dari ucapan): **ALARM NUKLIR — NYATA ATAU PALSU?**
- Loop point: kalimat terakhir "...berani meragukan mesinnya" menyambung
  ke hook "...satu orang berani ragu" saat video berputar ulang.

## Judul (yt-package lint saja; aturan thumbnail 3 kata KALAH dari formula v2.1 MASJAVAS)
**Satu Orang Menolak Perang Nuklir 1983** — 37 karakter, skor **100/100**.

## Deskripsi + tag + query (yt-seo)
26 September 1983, alarm nuklir berbunyi dan satu orang berani ragu.
Stanislav Petrov menolak meneruskan laporan 5 rudal — dan ternyata alarm itu palsu.
#shorts #sejarah #perangdingin

Tag (12): stanislav petrov, alarm nuklir palsu, perang dingin, sejarah dunia,
rudal nuklir, uni soviet, 1983, fakta sejarah, cerita sejarah, shorts sejarah,
orang yang menyelamatkan dunia, krisis nuklir

3 query target: "stanislav petrov 1983", "alarm nuklir palsu soviet",
"orang yang menolak perang nuklir".

## File & QA
- Video: petrov-satu-orang-berani-ragu.mp4 — 35,80 dtk, 1080×1920, 30fps, AAC.
- Voice: TTS id speed 112, raw 39,26 dtk → trim 35,81 dtk, 93 kata
  (±156 kata/menit), silencedetect −35dB d=0,25 = 0 jeda.
- Frame bukti: frame-1.5/10/18/26/33.jpg + frame-gabungan.jpg — subjek
  besar berekspresi (kaget/mikir/lega), subtitle CAPLOCK kecil terbaca
  tidak terpotong, tidak ada bidang kosong besar.
- Seed visual: 19830926 (render.py deterministik draw(t), 540×960@20fps
  upscale lanczos, grain+vignette ffmpeg).
- TIDAK terbukti: viralitas/retensi nyata (baru sesudah publish + metrik),
  outlier kompetitor, dan penilaian visual owner.
