# Format: Video Interview Sharing

Video bercakap (talking head) pastel untuk @yanaqila.fitdiary, diluluskan Januari 2027.
Menegak 1080x1920, 30fps. Contoh pertama: 12 klip, 14 scene, 2:59 minit.

## Rupa
- Pink `#ff7eb6`, baby blue `#6bbdf2` / `#8fd3ff`, outline putih, latar grid pastel.
- Font Poppins (tajuk, sari kata), Caveat (nota tangan), Pacifico (penutup).
- Sari kata: maksimum 4 patah; perkataan disebut jadi pink, kata kunci baby blue, besar dan melantun.
- Tajuk gergasi duduk DI BELAKANG kepala. Kad dan sticker tak boleh tutup mata, mulut atau dagu.
- Gambar dicerahkan sikit sahaja. Muka tak diubah. Zoom maksimum kira-kira 107%.

## Turutan scene
| # | Scene | Guna untuk |
|---|---|---|
| 1 | Cover story (majalah FITDIARY) | Hook |
| 2 | Phone mockup 3D | Bukti / report card |
| 3 | Nombor besar + doodle | Hasil, perasaan |
| 4 | Doodle coret + timeline | Journey |
| 5 | Frame break | Masalah dulu |
| 6 | UI world | Data dan rutin |
| 7-8 | Tip 1 + orbit (HERO) | Senarai makanan |
| 9 | Tip 2 doodle | Tip ringkas |
| 10 | Glass checklist | Boleh / elak |
| 11 | Tip 3 phone world + graf | Rekod dan pattern |
| 12 | Kata besar belakang kepala | Motivasi |
| 13 | Bonus + fakta bersumber | Support system |
| 14 | CTA: bar komen + follow, like, share | Penutup |

Transisi bergilir: zoom-through, glass cut, frame / phone.

## Audio
DeepFilterNet (had 24 dB), samakan suara setiap klip, -15 LUFS. Kesan bunyi perlahan. Tiada muzik; ditambah dalam IG / TikTok.

## Aliran kerja
1. Klip ikut susunan yang diberi. Guna semua klip; buang pause, tersalah cakap dan ulangan.
2. `transkrip.py` -> `ana.py` (cari senyap) -> isi `KEEP` dalam `edl.py`.
3. `edl.py` -> `caps.py` (betulkan perkataan dalam `R`) -> `frames.py` -> `matte.py`.
4. Ubah teks dan masa scene dalam `web/app.js`. Semua masa di situ ialah contoh video pertama.
5. Semak gambar pegun (`shot.js still`), baru render (`shot.js vid`). Jana semula suara selepas setiap perubahan potongan.
6. `board.py` untuk storyboard. Hantar storyboard + preview sebelum final.

Perlu: ffmpeg, Playwright, gsap, faster-whisper (large-v3), mediapipe, OpenCV, binari deep-filter,
model selfie_segmenter, serta fon di `web/a/`. Skrip dijalankan dari folder kerja yang ada `src/`, `dn/`, `dl/` dan `web/`.

## Semakan kandungan
- "Hasil setiap orang berbeza" bila ada angka hasil sendiri.
- Tutup nama coach, logo dan peratus berat pada report card.
- Tiada dakwaan perubatan, harga atau janji hasil. Fakta mesti ada sumber.
- Repo ini public: jangan commit video, gambar muka, transkrip atau angka berat.
