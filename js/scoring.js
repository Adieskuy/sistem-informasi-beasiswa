// Bobot kriteria seleksi (total harus 1.0)
const BOBOT = { ipk: 0.5, ekonomi: 0.2, prestasi: 0.3 };

// Menghitung skor seleksi dari nilai kriteria (skala 0-100)
function hitungSkor(nilai) {
  // Versi perubahan bobot: IPK lebih dominan, nilai dibatasi 0-100
  const batas = v => Math.min(100, Math.max(0, v));
  return batas(nilai.ipk) * BOBOT.ipk + batas(nilai.ekonomi) * BOBOT.ekonomi + batas(nilai.prestasi) * BOBOT.prestasi;
}