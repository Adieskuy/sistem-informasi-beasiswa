# Release Notes - v1.0.0

Tanggal: 14 Desember 2026

## Fitur
- Data pendaftar beasiswa (tambah, validasi NIM, cegah duplikat)
- Input nilai kriteria dengan skor berbobot
- Hasil seleksi simulasi (peringkat dan status)
- Konfigurasi 3 environment: development, testing, production

## Perbaikan
- validasiBobot tidak lagi gagal akibat pembulatan desimal
- Konflik pada hitungSkor diselesaikan (bobot baru + pembulatan 2 desimal)

## Pengujian
- 7 pengujian otomatis berbasis browser, seluruhnya lulus (lihat `docs/HASIL_PENGUJIAN.md`)

## Catatan
- Aplikasi berupa prototipe; data tidak disimpan permanen.