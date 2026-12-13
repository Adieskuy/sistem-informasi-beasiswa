// Menghitung skor seleksi dari nilai kriteria (skala 0-100)
function hitungSkor(nilai) {
  // Versi awal: rata-rata sederhana
  return (nilai.ipk + nilai.ekonomi + nilai.prestasi) / 3;
}