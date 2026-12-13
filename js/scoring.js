// Bobot kriteria seleksi (total harus 1.0)
const BOBOT = { ipk: 0.4, ekonomi: 0.3, prestasi: 0.3 };

// Menghitung skor seleksi dari nilai kriteria (skala 0-100)
function hitungSkor(nilai) {
  // Versi kriteria: rata-rata berbobot
  return nilai.ipk * BOBOT.ipk + nilai.ekonomi * BOBOT.ekonomi + nilai.prestasi * BOBOT.prestasi;
}