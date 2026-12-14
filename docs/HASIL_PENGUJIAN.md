# Hasil Pengujian

## Lingkungan Pengujian
- Konfigurasi: testing (`config/testing.js`)
- Data: `data/pendaftar-sintetis.json` dan `data/nilai-sintetis.json` (data fiktif)
- Cara menjalankan: buka `tests/test.html` dengan Live Server

## Rumus Skor
Skor = IPK x bobot IPK + Ekonomi x bobot Ekonomi + Prestasi x bobot Prestasi
(nilai dibatasi 0-100, hasil dibulatkan 2 desimal). Bobot default: 0.5 / 0.2 / 0.3.

## Hasil Pengujian
| No | Pengujian | Fungsi | Sebelum perbaikan | Sesudah perbaikan |
|----|-----------|--------|-------------------|-------------------|
| T1 | Skor data sintetis (82 / 75 / 63) | hitungSkor | Lulus | Lulus |
| T2 | Nilai di luar 0-100 dibatasi (80) | hitungSkor | Lulus | Lulus |
| T3 | Bobot default total 1 | validasiBobot | Lulus | Lulus |
| T4 | Bobot 0.2/0.7/0.1 total 1 | validasiBobot | **Gagal** | Lulus |
| T5 | Bobot total 1.5 ditolak | validasiBobot | Lulus | Lulus |
| T6 | Perubahan bobot konsisten (81 vs 82) | hitungSkor | Lulus | Lulus |
| T7 | Rincian dapat ditelusuri | hitungSkorDetail | Lulus | Lulus |

## Bug yang Ditemukan
- **Tes:** T4
- **Gejala:** `validasiBobot` menolak bobot 0.2 / 0.7 / 0.1 padahal totalnya 1.
- **Penyebab:** penjumlahan desimal di komputer menghasilkan 0.9999999999999999,
  sedangkan kode membandingkan dengan `=== 1`.
- **Perbaikan:** perbandingan memakai toleransi `Math.abs(total - 1) < 1e-9`.

## Bukti Konsistensi Perubahan Bobot
Data uji: Mahasiswa 101 (IPK 90, Ekonomi 80, Prestasi 70)

| Bobot (IPK/Ekonomi/Prestasi) | Perhitungan | Skor |
|------------------------------|-------------|------|
| 0.4 / 0.3 / 0.3 (lama) | 36 + 24 + 21 | 81.00 |
| 0.5 / 0.2 / 0.3 (baru) | 45 + 16 + 21 | 82.00 |

Perubahan bobot menghasilkan skor yang berbeda secara terukur, dan setiap angka
dapat ditelusuri melalui `hitungSkorDetail()`.
# Hasil Pengujian

## Lingkungan Pengujian
- Konfigurasi: testing (`config/testing.js`)
- Data: `data/pendaftar-sintetis.json` dan `data/nilai-sintetis.json` (data fiktif)
- Cara menjalankan: buka `tests/test.html` dengan Live Server

## Rumus Skor
Skor = IPK x bobot IPK + Ekonomi x bobot Ekonomi + Prestasi x bobot Prestasi
(nilai dibatasi 0-100, hasil dibulatkan 2 desimal). Bobot default: 0.5 / 0.2 / 0.3.

## Hasil Pengujian
| No | Pengujian | Fungsi | Sebelum perbaikan | Sesudah perbaikan |
|----|-----------|--------|-------------------|-------------------|
| T1 | Skor data sintetis (82 / 75 / 63) | hitungSkor | Lulus | Lulus |
| T2 | Nilai di luar 0-100 dibatasi (80) | hitungSkor | Lulus | Lulus |
| T3 | Bobot default total 1 | validasiBobot | Lulus | Lulus |
| T4 | Bobot 0.2/0.7/0.1 total 1 | validasiBobot | **Gagal** | Lulus |
| T5 | Bobot total 1.5 ditolak | validasiBobot | Lulus | Lulus |
| T6 | Perubahan bobot konsisten (81 vs 82) | hitungSkor | Lulus | Lulus |
| T7 | Rincian dapat ditelusuri | hitungSkorDetail | Lulus | Lulus |

## Bug yang Ditemukan
- **Tes:** T4
- **Gejala:** `validasiBobot` menolak bobot 0.2 / 0.7 / 0.1 padahal totalnya 1.
- **Penyebab:** penjumlahan desimal di komputer menghasilkan 0.9999999999999999,
  sedangkan kode membandingkan dengan `=== 1`.
- **Perbaikan:** perbandingan memakai toleransi `Math.abs(total - 1) < 1e-9`.

## Bukti Konsistensi Perubahan Bobot
Data uji: Mahasiswa 101 (IPK 90, Ekonomi 80, Prestasi 70)

| Bobot (IPK/Ekonomi/Prestasi) | Perhitungan | Skor |
|------------------------------|-------------|------|
| 0.4 / 0.3 / 0.3 (lama) | 36 + 24 + 21 | 81.00 |
| 0.5 / 0.2 / 0.3 (baru) | 45 + 16 + 21 | 82.00 |

Perubahan bobot menghasilkan skor yang berbeda secara terukur, dan setiap angka
dapat ditelusuri melalui `hitungSkorDetail()`.