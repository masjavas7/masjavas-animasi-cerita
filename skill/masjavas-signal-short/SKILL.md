---
name: masjavas-signal-short
description: MASJAVAS SIGNAL SHORT — short animasi vertikal 9:16 gaya Ricks Clips (karakter 2D tinta di dunia 3D toon Three.js) yang digenerate penuh oleh mesin Muse sendiri, tanpa Claude.ai/Gemini/AI lain. Pipeline mandiri riset -> naskah -> storyboard -> scene HTML lokal -> render headless -> voice TTS Muse -> caption kata-per-kata -> rakit ffmpeg.
---

# MASJAVAS SIGNAL SHORT — pipeline mandiri Muse

Adopsi metode kit Version 6 (`garrett-signal-short`, "The yellow light",
Garrett Morgan) yang diinstall owner 22 Des 2026 dari Drive publik
"Episode 8 - Claude + Gemini Free version". Kit asli membagi kerja:
Claude.ai membangun fondasi, Gemini membangun film per scene. Skill ini
mengadopsi metodenya tetapi **semua tahap dikerjakan mesin Muse sendiri**
di VM: tidak bergantung Claude.ai, Gemini, ElevenLabs, atau CDN.

## Pipeline mandiri (urutan wajib)

1. **Riset cerita** — fakta terverifikasi; nyatakan tingkat kepastian.
   Untuk tokoh agama/sejarah: hormat, akurat umum, jangan mengarang
   detail, jangan menggambarkan Nabi/Rasulullah secara visual.
2. **Naskah 30–45 detik** — hook kalimat pertama, satu belokan, penutup
   mengejutkan/menyentuh. Di bawah tiap kalimat tulis gambar yang
   MENUNJUKKANNYA (semua yang dikatakan voice harus terlihat).
3. **Storyboard shot** — 4–6 scene, tiap scene tempat/sudut/tinggi kamera
   berbeda (LESSONS kit #1), kamera tidak diam >1 detik (#6), karakter
   datar hanya profil kamera rendah (#4), tidak ada yang menembus/
   bertabrakan dari sudut kamera (#3, #5), wajah/tanda tidak keluar
   frame (#8), gambar cocok kata terakhir (#11).
4. **Scene HTML Three.js lokal** — satu file per short (atau per scene),
   Three.js dari salinan lokal
   `~/workspace/repos/masjavas-kantor-3d-universal/vendor/three.module.min.js`
   di-inline (IIFE, tanpa CDN, tanpa internet). Karakter 2D tinta
   digambar di canvas texture (outline `#1c1511`, kepala bulat besar),
   plane billboard di dunia 3D toon (bangunan kotak, kubah, pohon,
   gunung), satu matahari hangat, fog tipis. Waktu deterministik:
   `window.__draw(t)` me-render detik `t` dan mengembalikan JPEG.
5. **Render frame headless** — Playwright (venv
   `~/workspace/engineering/landing/build-landing/.venv-qa`, chromium di
   `~/.cache/ms-playwright`) memanggil `__draw(t)` per frame
   (540×960 @20fps cukup; naikkan bila perlu), simpan JPEG berurutan.
   Periksa frame bukti visual SEBELUM render penuh.
6. **Voice TTS mesin sendiri** — `/opt/hatch/bin/tts speak --language id`
   (skill spoken_audio), satu panggilan untuk seluruh naskah. Durasi
   voice menentukan durasi final; timing scene diskalakan ke durasi itu.
   Wajib mengikuti **Standar voice narasi owner** di bawah.
7. **Caption kata-per-kata** — file ASS mengikuti **Standar subtitle
   owner** di bawah (CAPSLOCK, blok kecil). Timing kata proporsional
   dari durasi voice (atau align bila tersedia).
8. **Rakit ffmpeg** — frame + voice + caption burn-in
   (`subtitles=...:fontsdir=...`), 1080×1920 (upscale lanczos dari
   540×960) atau 540×960, H.264, loudnorm sekitar −14 LUFS.
9. **QA sebelum serah** — ffprobe durasi/resolusi/fps; ekstrak ≥3 frame,
   periksa sendiri: karakter terlihat, caption terbaca, tidak kosong,
   tidak ada yang keluar frame. Jelek = perbaiki, jangan laporkan selesai.

## Standar voice narasi owner (22 Des 2026, koreksi pilot Uwais v1)

Owner: suara narasi harus **storytelling misterius dan berwibawa** —
menunjukkan cerita yang berwibawa seperti pendongeng sejarah — dengan
intonasi **cepat dan padat**, **tanpa jeda panjang**, dan **tanpa napas
ditahan**/dramatis berlebihan. Aturan tetap semua short berikutnya:

- **Penulisan naskah untuk telinga cepat-padat**: kalimat pendek yang
  mengalir; gabungkan potongan pendek dengan koma (bukan titik) agar TTS
  tidak berhenti lama; tanpa elipsis, tanpa baris kosong, tanpa tanda
  baca dramatis. Satu napas ide per kalimat, hook langsung jalan.
- **Tempo TTS**: `--speed 110–115` (pilot v2 memakai 112). TTS Muse
  tidak menerima arahan gaya/emosi teks, jadi karakter misterius-
  berwibawa dibangun dari naskah + tempo + pemrosesan, bukan prompt gaya.
- **Silence-trim wajib**: deteksi hening (RMS/silencedetect −35 dB),
  potong setiap jeda antar kalimat/frasa menjadi **maks ±0,18 detik**
  (batas terima 0,15–0,25), kepala ≤0,08 dtk, ekor ≤0,15 dtk. QA:
  `silencedetect=noise=-35dB:d=0.25` pada voice final harus **0 jeda**.
  Pilot v1 gagal standar ini: 14 jeda 0,35–0,64 dtk; v2 nol jeda ≥0,25.
- **Bobot berwibawa ringan** (jangan merusak kejelasan): pitch turun
  ±2% (`asetrate=0.98×, atempo=1/0.98`), bass shelf +3 dB @110 Hz,
  treble −1,5 dB @6 kHz, kompresor lembut 2,5:1, loudnorm −14 LUFS.
- **Ukuran padat**: laporkan durasi voice vs versi sebelumnya dan kata
  per menit; target narasi sejarah ±145–160 kata/menit termasuk jeda.
  Pilot: v1 38,37 dtk → v2 30,28 dtk untuk naskah setara.
- **Caption mengikuti voice final**: timing kata diikat ke batas kalimat
  nyata dari deteksi hening audio mentah yang dipetakan melewati
  pemotongan jeda, bukan proporsional buta dari total durasi.
- Batasan jujur: tanpa arahan gaya di TTS, "misterius" tercapai sebagian
  lewat tempo, kepadatan, dan bobot suara; intonasi naik-turun tetap
  bawaan voice. Bila owner menilai masih kurang, naikkan speed/trim
  dulu sebelum mengganti voice.

## Standar subtitle owner (22 Des 2026, koreksi pilot Uwais v2)

Owner: subtitle **CAPSLOCK** (huruf kapital semua) dan **jangan sampai
memenuhi layar** sehingga tidak terbaca. Aturan tetap semua short:

- **Teks semua kapital**, font Archivo Black (dari kit, OFL), putih
  outline hitam tebal + shadow, kata aktif/sudah diucapkan kuning
  `#FFE500` (karaoke `\k`), kata berikutnya tetap putih.
- **Blok kecil**: pada PlayRes 1080×1920 font ±54 (blok 2 baris
  ±6–8% tinggi layar, jauh di bawah batas maks ±20%); lebar teks
  maks ±80% lebar layar, margin aman kiri-kanan ≥110 px, tidak ada
  teks menyentuh tepi.
- **Frasa pendek 3–5 kata** per tampilan, maks **2 baris**, tiap baris
  maks ±24 karakter kapital; potong di batas tanda baca bila bisa.
  Jangan satu baris panjang memenuhi lebar layar (kesalahan v2:
  font 44 di PlayRes 540×960 = ±88 px efektif, frasa selebar ±95%).
- **Posisi** sepertiga bawah (MarginV ±300/1920), tidak menutupi
  subjek utama.
- **QA frame wajib sebelum kirim**: ekstrak ≥3 frame, periksa sendiri
  subtitle kapital, kecil, terbaca, tidak terpotong tepi, tidak
  menutupi subjek. Jelek = perbaiki dulu.
- Pilot: v2 subtitle campuran kapital-kecil selebar layar → v3
  CAPSLOCK font 54/1080, blok ±6% tinggi, lebar maks ±65%.

## Perbedaan dari kit asli

| Kit Version 6 | MASJAVAS Signal Short |
|---|---|
| Claude.ai fondasi + Gemini per scene | Semua tahap oleh Muse di VM |
| Three.js r128 dari CDN cdnjs | Three.js lokal di-inline, offline |
| Voice ElevenLabs kreator | TTS Muse (`/opt/hatch/bin/tts`) |
| Musik YouTube Audio Library | Opsional; pilot tanpa musik |
| Dunia jalanan Cleveland 1923 | Dunia menyesuaikan cerita (mis. desa Yaman) |
| Render 2× 1080×1920 30fps | 540×960 @20fps lalu upscale; naikkan sesuai kebutuhan |

Atribusi: metode, lessons, gaya visual, dan font caption berasal dari kit
Version 6 `garrett-signal-short` (lihat CATATAN_INSTALL.md di skill itu).
Kode scene, naskah, dan render pilot adalah buatan Muse sendiri.

## Pilot terbukti

22 Des 2026: "Uwais Al-Qarni" — 38,4 detik, 5 scene, voice Indonesia TTS
Muse, caption karaoke kata-per-kata, hasil di
`~/workspace/your_files/masjavas-signal-short-pilot/`.
V2 (koreksi voice owner, hari yang sama): `uwais-al-qarni-pilot-v2.mp4`
30,27 detik, 1080×1920 — naskah mengalir koma, speed 112, jeda dipotong
maks 0,18 dtk, bobot suara berwibawa ringan; scene sama diskalakan ke
durasi baru, caption diikat batas kalimat nyata.
V3 (koreksi subtitle owner, hari yang sama):
`uwais-al-qarni-pilot-v3.mp4` — subtitle CAPSLOCK kecil (font 54 di
1080×1920, frasa 3–5 kata maks 2 baris), voice v2 dan scene sama
persis (scene dirender ulang bersih agar subtitle v2 tidak ikut).

## Lapisan strategi: THE ATTENTION WAR (mandat owner 22 Des 2026)

File `THE-ATTENTION-WAR-MASTER-EDITION.md` di folder skill ini adalah
panduan strategi perhatian yang mengikat setiap short yang dibuat dengan
skill ini. Baca bab terkait sebelum menulis naskah; ringkasan pengikat:

- Empat tahap perhatian (Bab 2): Stop (hentikan scroll di detik awal) →
  Curiosity (rasa ingin tahu) → Retention (pertahankan) → Reward
  (kepuasan/penutup yang membayar janji hook). Hook memakai perpustakaan
  dan rumus hook Bab 2, lolos checklist hook sebelum render.
- Anatomi viral (Bab 4) dan struktur video pendeknya jadi kerangka
  naskah; ide lolos tes kelayakan ide Bab 4 sebelum diproduksi.
- Loop A-F-S-D (Bab 7): Attention → Friction → Social Spread →
  Distribution; sesudah publish, ukur dan optimasi per loop, bukan
  hanya views (Bab 1: perhatian bukan satu metrik).
- Friction dirancang dari perbedaan perspektif yang autentik (Bab 3, 6);
  dilarang konflik palsu, engagement bait, dan clickbait kosong — batas
  etika Bab 3 dan tanggung jawab emosi Bab 5 mengikat, apalagi untuk
  topik agama/sejarah: hook boleh misterius, isi wajib jujur.
- Peran Source, Amplifier, Banter (Bab 8) untuk memikirkan siapa
  menyebarkan dan memperdebatkan konten; distribusi multi-platform
  satu ide kemasan berbeda (Bab 9).
- Pertanyaan penutup mengundang komentar bermutu (Bab 5), bukan
  "komen kata X".

## Standar visual HIDUP-MODERN (22 Des 2026, koreksi owner: "sangat kaku")

Owner menilai visual pilot/micro-drama pertama sangat kaku dan meminta
referensi visual yang lebih hidup, lebih modern, benar-benar kekinian,
yang tetap bisa dibuat mesin Muse sendiri. Standar ini MENGGANTIKAN gaya
visual lama (karakter primitif statis di jalan 3D datar yang sama).
Diagnosis kekakuan lama: karakter stick/primitif tanpa ekspresi berubah,
pose diam, kamera nyaris diam, satu latar jalan dipakai semua scene,
sepertiga bawah frame kosong gelap, warna datar tanpa gradasi/cahaya,
tidak ada foreground/parallax/partikel, transisi potong keras tanpa
ritme. Referensi prinsip (bukan menyalin karya): motion comic/dynamic
comic vertikal 2025-2026 (ilustrasi berlapis + pan/zoom kamera + voice),
2.5D parallax (foreground/mid/background bergerak beda kecepatan),
prinsip animasi klasik (squash-stretch, anticipation, follow-through,
easing), dan bahasa sinematik short-form (push-in, whip transition,
kinetic typography, color grading, grain, vignette, depth of field
foreground blur). Catatan referensi + link:
`your_files/masjavas-signal-short-pilot/dompet-ratusan-juta/visual-modern/CATATAN-REFERENSI.md`.

Aturan visual tetap, semua offline/lokal (canvas 2D/Three.js lokal,
headless Chromium, ffmpeg; tanpa CDN, tanpa AI video eksternal):

1. **Karakter hidup** — proporsi modern rounded (bukan stick), gradasi
   kulit/pakaian, outline lembut, ekspresi berubah per beat (kaget,
   senyum, teriak, khawatir, takjub: mata membesar, alis, mulut),
   kedip berkala, idle napas (badan naik-turun halus + squash 1-3%),
   kepala miring mengikuti gerak, rambut/topi/pakaian follow-through.
2. **Gerak ber-easing, bukan linear** — cubic ease-in-out untuk kamera,
   ease-out-back/spring untuk pop-in teks & objek penting, anticipation
   sebelum gerak besar, overshoot/settle sesudahnya, squash-stretch
   saat jalan/lompat/benda jatuh (bounce memudar), tremor kecil untuk
   gemetar. Gerakan linear konstan = kaku, dilarang untuk subjek utama.
3. **Parallax 2.5D berlapis** — minimal 3 lapis latar (skyline jauh,
   tengah, dekat) + foreground blur (daun/bokeh/siluet) yang bergerak
   beda kecepatan; komposisi 9:16 diisi penuh, tidak ada sepertiga
   kosong; subjek besar di frame (close/medium), bukan kecil di tengah
   jalan kosong.
4. **Kamera selalu bergerak bermakna** — push-in saat tegang/hook,
   pull-back reveal, tracking mengikuti jalan, pan/tilt halus, handheld
   micro-sway sangat tipis; ganti sudut/ukuran shot tiap scene (close-up
   benda penting, medium karakter, wide lingkungan, interior). Kamera
   diam >1 detik hanya untuk beat emosi yang disengaja.
5. **Lingkungan hidup** — awan melayang, burung, daun jatuh, pohon
   bergoyang, lampu berkedip halus + glow, jendela menyala, kendaraan
   lewat dengan motion streak + roda berputar, partikel debu/cahaya
   melayang, napas selimut/orang sakit, tirai bergoyang. Tiap scene
   minimal 3 elemen hidup.
6. **Cahaya & warna sinematik** — gradasi langit golden-hour/teal-orange
   atau palet per emosi scene, matahari/lampu dengan radial glow,
   bayangan kontak lembut, rim/highlight, vignette, gradasi gelap zona
   subtitle, color grade ffmpeg (saturasi/kontras) + grain film tipis.
   Warna flat satu nada untuk bidang besar = kaku.
7. **Tipografi kinetik seperlunya** — kata kunci hook/beat muncul pop
   spring (mis. "Rp300 JUTA!") maks 1 per scene, tidak menutupi subjek
   dan tidak bersaing dengan subtitle CAPSLOCK kecil yang tetap wajib.
8. **Transisi & ritme mengikuti voice** — whip/flash cut singkat di
   batas kalimat, match pada objek penting, speed lines/burst saat
   reveal, sound-wave visual saat teriak; cut pada kata terakhir
   kalimat (LESSONS #11). Durasi shot 3-5 detik, hook visual 3 detik
   pertama harus sudah menunjukkan konflik (Attention War: Stop).
9. **QA visual sebelum serah** — frame bukti tiap scene + perbandingan
   bila remake; cek: ekspresi terbaca, subjek besar, foreground ada,
   tidak ada bidang kosong >20% frame, subtitle tidak tertutup.
   Bukti pertama: remake 26,12 detik awal Dompet Ratusan Juta di
   `visual-modern/` (canvas 2D deterministik `draw(t)`, render
   Playwright 540x960@20fps, upscale + grain/vignette ffmpeg).
