# Changelog

## 2026-12-27 — Adopsi yt-* + skill masjavas-viral-short

- Menambahkan `skill/masjavas-viral-short/` — orkestrator adopsi yt-*
  dikombinasikan dengan `masjavas-signal-short` untuk Short vertikal
  faktual 30–45 detik: yt-viral → yt-script → yt-shorts →
  signal-short → yt-package (lint judul saja; aturan thumbnail 3 kata
  kalah dari formula v2.1 MASJAVAS) → yt-seo, dengan override MASJAVAS
  (hook jujur, fakta terverifikasi, tanpa watermark, voice.md yt-*
  tidak dipakai, tanpa publish otomatis).
- Menambahkan 11 skill upstream `skill/yt-*/` utuh dari
  Jakeschincariol/youtube-agent-skill (MIT, commit a2feb21); atribusi
  dan teks lisensi upstream di `NOTICE`.
- Menambahkan contoh pilot `contoh/petrov-1983/` (paket pilot, naskah,
  frame gabungan, render.py deterministik seed 19830926). Pilot:
  Stanislav Petrov, 35,80 detik, 1080×1920, judul
  "Satu Orang Menolak Perang Nuklir 1983" lint 100/100. Video hasil
  render tidak masuk repo (lihat .gitignore).
- Menambahkan `ONBOARDING.md` (clone → install → verifikasi → tugas
  uji wajib; membaca saja tidak cukup) dan `install.sh` (menyalin
  13 folder skill, idempotent).
- Menambahkan `LICENSE` (MIT) dan `NOTICE`.
- README: bagian baru "Viral Short (adopsi yt-*)".
