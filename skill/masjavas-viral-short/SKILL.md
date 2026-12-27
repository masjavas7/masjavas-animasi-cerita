---
name: masjavas-viral-short
description: MASJAVAS VIRAL SHORT — adopsi yt-* (yt-viral, yt-script, yt-shorts, yt-package, yt-seo) dikombinasikan dengan masjavas-signal-short untuk membuat Short vertikal faktual 30-45 detik yang hook-nya terukur, diproduksi lokal offline, tanpa publish otomatis.
---

# MASJAVAS VIRAL SHORT — orkestrasi yt-* + signal-short

Dibuat 27 Des 2026 atas mandat owner: adopsi skill `yt-*`
(Jakeschincariol/youtube-agent-skill, MIT, ada di
`skill/yt-*` repo ini) untuk membuat video Short viral,
dikombinasikan dengan skill MASJAVAS yang sudah ada. Skill ini adalah
orkestrator; aturan produksi tetap milik `masjavas-signal-short`.

## Premis & provenance (wajib sebelum produksi)

Ikuti `pilot_input_provenance`: nyatakan premis 1 kalimat, aturan
pengikat, dan provenance tiap input (file/sumber) sebelum generate.
Input stand-in wajib dilabeli; kesimpulan dari input tak terverifikasi
dianggap belum terbukti.

## Pipeline (urutan wajib)

1. **yt-viral — pilih ide dari outlier, bukan views mentah.**
   Kumpulkan ≥4 video per channel kompetitor, rank dengan
   `skill/yt-viral/swipe.py` berdasarkan kelipatan terhadap median channel-nya
   sendiri, sebut formula judulnya (penilaian judul, bukan bukti sebab
   viral). Baca listing publik saja, jangan login/scrape akun.
   **Bila data kompetitor riil tidak tersedia, nyatakan jujur di paket**
   dan pakai formula hook saja — jangan karang angka outlier.
2. **yt-script — 5 hook, skor, ambil 2 teratas.**
   Tulis 5 hook dari 21 formula (`skill/yt-script/hooks.json`), jalankan
   `skill/yt-script/hookscore.py`, tampilkan 2 teratas + skor panelnya. Catatan:
   hookscore berbahasa Inggris dan bisa mis-skor hook Indonesia
   (spesifisitas alamat/stakes/curiosity terbaca rendah); skor adalah
   pembanding antar-kandidat, bukan vonis. Jangan karang angka/sumber.
3. **yt-shorts — kemasan Short.**
   First line baru yang berdiri sendiri tanpa konteks video panjang,
   teks layar 2 detik pertama dengan kata BERBEDA dari ucapan, dan
   loop point: kalimat terakhir menyiapkan kalimat pertama sebagai
   jawabannya. Ada belokan (klaim → komplikasi/bukti) dan penutup
   berupa baris tegas, bukan trail-off.
4. **masjavas-signal-short — produksi (aturan penuh di skill itu).**
   Naskah 30–45 detik; voice misterius berwibawa cepat padat
   (TTS lokal bahasa Indonesia, speed 110–115,
   silence-trim maks 0,18 dtk, QA silencedetect 0 jeda ≥0,25 dtk,
   bobot berwibawa ringan, loudnorm −14 LUFS); subtitle CAPLOCK kecil
   maks 2 baris frasa 3–5 kata (font ±54 di 1080×1920, margin ≥110 px,
   karaoke kuning kata aktif); visual HIDUP-MODERN deterministik seed
   tercatat (karakter hidup berekspresi + kedip + idle, parallax ≥3
   lapis + foreground, kamera bergerak bermakna, ≥3 elemen hidup per
   scene, cahaya sinematik, bukan slideshow/Ken Burns/kaku); render
   lokal offline tanpa CDN/Claude/Gemini; Attention War
   Stop→Curiosity→Retention→Reward.
5. **yt-package — lint judul SAJA.**
   Tulis kandidat judul, jalankan `skill/yt-package/title.py`, target
   ≤60 karakter dan subjek selamat dari potongan mobile ~40 karakter.
   **Aturan thumbnail 3 kata yt-package KALAH dari formula v2.1
   MASJAVAS** (judul raksasa keyword + =2027= + tracklist 15+15 untuk
   channel musik); untuk Short, teks layar 2 detik pertama mengikuti
   langkah 3, bukan aturan thumbnail yt-package. Nyatakan ini eksplisit
   di setiap paket.
6. **yt-seo — deskripsi + tag + query.**
   Deskripsi 2 baris pertama memuat kata yang dicari penonton, maks
   15 tag untuk disambiguasi (bukan stuffing), dan 3 query pencarian
   yang harus dimenangkan; cek judul + 2 baris pertama memuat kata
   query itu.

## Override MASJAVAS (mengalahkan yt-* bila bertabrakan)

- Hook jujur: tanpa clickbait kosong, engagement bait, konflik palsu,
  atau "komen kata X". Misterius boleh, isi wajib membayar janji hook.
- Fakta terverifikasi dari sumber yang dibaca; sebut sumber di paket;
  jangan karang angka, hasil, atau kutipan.
- Tokoh agama dihormati; Nabi/Rasulullah hanya disebut, tidak
  digambarkan secara visual.
- Tanpa watermark/kredit MASJAVAS di dalam video.
- `voice.md` yt-* TIDAK dipakai: armada faceless, tidak ada suara
  on-camera; standar voice adalah standar signal-short.
- Tidak publish/upload otomatis. Output berakhir sebagai paket siap
  salin + pertanyaan: kirim, atau ubah?

## QA sebelum serah

ffprobe durasi/resolusi/fps/audio; ekstrak ≥3 frame dan periksa
sendiri (subjek besar terlihat, subtitle CAPLOCK kecil terbaca tidak
terpotong, tidak ada bidang kosong besar, ekspresi terbaca);
silencedetect voice final 0 jeda ≥0,25 dtk; paket teks lengkap
(2 hook + skor, judul + skor lint, teks layar 2 detik, loop point,
deskripsi + tag + 3 query, sumber fakta, seed visual).
Viralitas nyata hanya terbukti sesudah publish + metrik retensi;
sebelum itu klaimnya adalah "siap uji", bukan "viral".
