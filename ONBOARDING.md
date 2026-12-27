# ONBOARDING — untuk agent yang baru clone repo ini

Membaca repo ini saja TIDAK cukup. Skill yang hanya dibaca sebagai teks
tidak terdaftar di sistem skill agent dan tidak akan terpakai saat
bekerja. Clone lalu INSTALL, verifikasi, baru bekerja.

## 1. Clone

```bash
git clone https://github.com/masjavas7/masjavas-animasi-cerita.git
cd masjavas-animasi-cerita
```

## 2. Install semua skill

```bash
./install.sh
```

Secara default `install.sh` menyalin semua folder `skill/*`
(13 skill: `masjavas-signal-short`, `masjavas-viral-short`, dan
11 skill `yt-*`) ke `~/workspace/custom-skills/`. Tujuan lain bisa
diatur lewat argumen atau environment:

```bash
./install.sh /path/ke/folder/skill
SKILL_DEST=/path/ke/folder/skill ./install.sh
```

Script ini idempotent (aman dijalankan berulang) dan tidak menghapus
apa pun di tujuan.

## 3. Verifikasi terinstall

- Pastikan 13 folder skill ada di folder tujuan.
- Pastikan skill muncul di pencarian skill agent (cari
  `masjavas-viral-short`, `yt-package`, `yt-script`).

## 4. Tugas uji wajib (sebelum bekerja)

Agent baru wajib membuktikan skill benar-benar jalan, bukan hanya
terbaca:

1. Skor 1 hook:
   `python3 ~/workspace/custom-skills/yt-script/hookscore.py --hook "satu kalimat hook uji"`
2. Lint 1 judul:
   `python3 ~/workspace/custom-skills/yt-package/title.py --title "Judul Uji 2027" --thumb "TEKS LAYAR"`
3. Sebutkan aturan override MASJAVAS dari
   `skill/masjavas-viral-short/SKILL.md`: hook jujur tanpa clickbait
   kosong/engagement bait, fakta terverifikasi jangan karang angka,
   `yt-package` hanya lint judul (aturan thumbnail 3 kata kalah dari
   formula v2.1 MASJAVAS), `voice.md` yt-* tidak dipakai (faceless),
   tanpa watermark di video, tidak publish otomatis.

Bila salah satu langkah gagal, perbaiki install-nya dulu. Jangan
bekerja dari repo yang hanya dibaca.
