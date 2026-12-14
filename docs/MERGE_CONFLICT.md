# Dokumentasi Merge Conflict

## Lokasi Konflik
- File: `js/scoring.js`
- Fungsi: `hitungSkor()`

## Penyebab
Dua branch mengubah baris yang sama dari commit induk yang sama.

| Branch | Perubahan |
|--------|-----------|
| feature-seleksi | Hasil skor dibulatkan 2 desimal |
| fix-bobot-skor | Bobot menjadi IPK 0.5 / Ekonomi 0.2 / Prestasi 0.3 dan nilai dibatasi 0-100 |

## Penyelesaian
Kedua perubahan digabung karena tidak saling bertentangan secara tujuan:
bobot baru dan pembatasan nilai dari `fix-bobot-skor`, ditambah pembulatan
dari `feature-seleksi`.

## Dampak pada Hasil
| Data uji | Skor bobot lama | Skor setelah penyelesaian |
|----------|-----------------|---------------------------|
| IPK 80, Ekonomi 70, Prestasi 90 | 80.00 | 81.00 |

## Pencegahan
- Ubah bobot hanya lewat satu branch dan satu Pull Request.
- Tarik (`git pull`) `main` terbaru sebelum membuat branch baru.