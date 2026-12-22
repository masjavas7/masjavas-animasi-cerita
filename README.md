# MasJavas Animasi Cerita

Animasi cerita vertikal (9:16) yang dibuat pakai mesin sendiri.
Gayanya motion-comic / stop-motion sederhana — bukan video AI
profesional, dan memang tidak mengaku begitu. Ini animasi biasa
yang bercerita, digenerate lokal tanpa bergantung AI video eksternal.

## Isi repo

- `skill/masjavas-signal-short/SKILL.md` — skill pipeline lengkapnya.
- `skill/masjavas-signal-short/THE-ATTENTION-WAR-MASTER-EDITION.md` —
  lapisan strategi perhatian (hook, retensi, distribusi, etika).
- `contoh/scene-modern.html` + `contoh/scene-modern.js` — contoh scene
  animasi canvas lokal dari pilot "Dompet Ratusan Juta Rupiah".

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

## Atribusi

Metode awal diadopsi dari kit Version 6 `garrett-signal-short`
("Episode 8 - Claude + Gemini Free version"), lalu dibangun ulang
jadi pipeline mandiri di mesin sendiri: tanpa Claude.ai, tanpa
Gemini, tanpa CDN, tanpa layanan voice eksternal.
