# Collage design

Gaya scrapbook pastel untuk carousel @yanaqila.fitdiary (1080x1350, 7 slide).

- Tajuk: keratan perkataan/huruf campur font (Abril Fatface, Bowlby One, Playfair italic, Special Elite, Chewy); nota tulisan tangan Gaegu.
- Warna: pink, baby blue, butter, cream, coklat gelap (lihat `P` dalam `build.js`).
- Elemen: gingham, polka dot, kertas grid, kertas koyak, washi tape, sticker bunga/star/heart/bow, nombor bulat.
- Gambar: cutout dengan border putih, polaroid, atau bulat. Cerahkan sahaja; muka dan badan tidak diubah.

## Cara guna
1. `npm i @fontsource/{abril-fatface,bowlby-one,special-elite,playfair-display,gaegu,chewy}`
2. Python: `pip install onnxruntime pillow numpy scipy pymatting`, dan model `BiRefNet-portrait-epoch_150.onnx` dari release rembg v0.0.0 (simpan sebagai `birefnet-portrait.onnx`).
3. Cutout: `1-cutout.py foto mask.png model` > `2-cerah.py foto mask.png subjek.png semak.png` > `3-sticker.py subjek.png gambar/gambar-N.png x0,y0,x1,y1`
4. Polaroid/bulat: `crop-cerah.py foto gambar/gambar-N.jpg x0,y0,x1,y1 gamma warna` (crop dalam pecahan 0-1)
5. Tukar teks dalam `S` di `build.js`, kemudian `node build.js <node_modules>`; hasil dalam `hasil/`.

`gambar/` dan `hasil/` tidak di-commit kerana ada gambar peribadi.
