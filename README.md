# MasJavas Animasi Cerita

Animasi cerita vertikal (9:16) yang dibuat pakai mesin sendiri.
Gayanya motion-comic / stop-motion sederhana — bukan video AI
profesional, dan memang tidak mengaku begitu. Ini animasi biasa
yang bercerita, digenerate lokal tanpa bergantung AI video eksternal.

## Isi repo

- `skill/masjavas-signal-short/SKILL.md` — skill pipeline lengkapnya.
- `skill/masjavas-signal-short/THE-ATTENTION-WAR-MASTER-EDITION.md` —
  lapisan strategi perhatian (hook, retensi, distribusi, etika).
- `skill/masjavas-viral-short/SKILL.md` — orkestrator adopsi yt-*
  untuk Short viral (lihat bagian "Viral Short" di bawah).
- `skill/yt-*/` — 11 skill upstream youtube-agent-skill (MIT).
- `contoh/scene-modern.html` + `contoh/scene-modern.js` — contoh scene
  animasi canvas lokal dari pilot "Dompet Ratusan Juta Rupiah".
- `contoh/petrov-1983/` — paket pilot viral short Stanislav Petrov.
- `ONBOARDING.md` + `install.sh` — cara agent clone lalu install
  semua skill (membaca saja tidak cukup).

File video hasil render tidak disimpan di repo ini (besar); lihat
`.gitignore`.

## Cara pakai pipeline

1. Riset cerita, lalu tulis naskah pendek (30 detik – 2 menit).
2. Storyboard per scene mengikuti Attention War:
   Stop → Curiosity → Retention → Reward. Hook kuat di 3 detik
   pertama, penutup membayar janji hook.
3. Scene animasi HTML/canvas lokal (offline, tanpa CDN), render
   frame dengan headless Chromium.
4. Voice narasi TTS mesin sendiri, caption kata-per-kata,
   rakit dengan ffmpeg jadi MP4 1080×1920.

## Standar tetap

- **Voice:** storytelling misterius dan berwibawa, tempo cepat padat,
  jeda sangat singkat, tanpa napas ditahan-tahan.
- **Subtitle:** CAPSLOCK, blok kecil, frasa 3–5 kata, maksimal
  2 baris, margin aman — tidak memenuhi layar.
- **Visual hidup-modern:** gerakan ber-easing lentur (bukan linear
  kaku), kamera bergerak halus, parallax berlapis, karakter
  berekspresi dan bernapas, lingkungan hidup, cahaya sinematik,
  grain film tipis, transisi mengikuti voice.
- **Attention War:** hook lolos checklist, friction dari perbedaan
  perspektif yang autentik, tanpa konflik palsu dan tanpa
  engagement bait. Hook boleh misterius, isi wajib jujur.

## Contoh pilot yang sudah jadi

- **Uwais Al-Qarni** — short 30 detik, 5 scene, voice storytelling,
  subtitle CAPSLOCK kecil. Rasulullah disebut dalam narasi,
  tidak digambarkan.
- **Menguji Kejujuran Anak Miskin: Dompet Ratusan Juta Rupiah** —
  micro drama 2 menit 4 detik, 12 scene, cerita fiksi Raka si
  penjual roti. Contoh scene visual modernnya ada di `contoh/`.

## Viral Short (adopsi yt-*)

Sejak 27 Des 2026 repo ini juga memuat adopsi 11 skill `yt-*` dari
[Jakeschincariol/youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill)
(MIT), dikombinasikan dengan pipeline signal-short lewat skill
orkestrator `skill/masjavas-viral-short/SKILL.md`:

**yt-viral** (pilih ide dari outlier terhadap median channel sendiri,
bukan views mentah) → **yt-script** (5 hook dari 21 formula, diskor
`hookscore.py`, ambil 2 teratas) → **yt-shorts** (first line baru,
teks layar 2 detik pertama beda kata dari ucapan, loop point) →
**masjavas-signal-short** (produksi lokal: voice misterius berwibawa
cepat padat, subtitle CAPLOCK kecil, visual hidup-modern) →
**yt-package** (lint judul saja, target ≤60 karakter; aturan
thumbnail 3 kata yt-package kalah dari formula v2.1 MASJAVAS) →
**yt-seo** (deskripsi 2 baris pertama, maks 15 tag, 3 query target).

Override MASJAVAS mengalahkan yt-* bila bertabrakan: hook jujur tanpa
clickbait kosong/engagement bait, fakta terverifikasi jangan karang
angka, tanpa watermark di video, `voice.md` yt-* tidak dipakai
(faceless), dan tidak ada publish otomatis — outputnya paket siap uji.

Pilot pertamanya **Stanislav Petrov, 26 September 1983**: Short
faktual 35,80 detik, 1080×1920, judul "Satu Orang Menolak Perang
Nuklir 1983" dengan lint yt-package 100/100. Paket lengkap, naskah,
frame bukti, dan render deterministiknya ada di
[`contoh/petrov-1983/`](contoh/petrov-1983/PAKET_PILOT.md):

![Frame pilot Petrov 1983](contoh/petrov-1983/frame-gabungan.jpg)

Catatan jujur: data outlier kompetitor yt-viral belum dikumpulkan di
pilot ini (ide dari formula hook + kekuatan fakta), dan viralitas
nyata hanya terbukti sesudah publish + metrik retensi.

### Install

```bash
git clone https://github.com/masjavas7/masjavas-animasi-cerita.git
cd masjavas-animasi-cerita
./install.sh
```

`install.sh` menyalin 13 folder `skill/*` ke
`~/workspace/custom-skills/` (tujuan bisa diatur lewat argumen atau
`SKILL_DEST`). Agent yang baru clone wajib mengikuti
[`ONBOARDING.md`](ONBOARDING.md): install, verifikasi skill muncul di
pencarian skill, dan lulus tugas uji — membaca repo saja tidak cukup.

## Atribusi

Metode awal diadopsi dari kit Version 6 `garrett-signal-short`
("Episode 8 - Claude + Gemini Free version"), lalu dibangun ulang
jadi pipeline mandiri di mesin sendiri: tanpa Claude.ai, tanpa
Gemini, tanpa CDN, tanpa layanan voice eksternal.

Skill `skill/yt-*/` berasal dari
[Jakeschincariol/youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill)
oleh Jake Schincariol, berlisensi MIT (commit `a2feb21`), disalin
utuh apa adanya. Teks lisensi upstream dan atribusi lengkap ada di
[`NOTICE`](NOTICE); lisensi repo ini ada di [`LICENSE`](LICENSE).
