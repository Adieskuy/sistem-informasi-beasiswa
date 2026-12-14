// Bobot kriteria seleksi (total harus 1.0)
const BOBOT = { ipk: 0.5, ekonomi: 0.2, prestasi: 0.3 };

// Menghitung skor seleksi dari nilai kriteria (skala 0-100)
function hitungSkor(nilai) {
  // Versi gabungan: nilai dibatasi 0-100 dan hasil dibulatkan 2 desimal
  const batas = v => Math.min(100, Math.max(0, v));
  const skor = batas(nilai.ipk) * BOBOT.ipk + batas(nilai.ekonomi) * BOBOT.ekonomi + batas(nilai.prestasi) * BOBOT.prestasi;
  return Math.round(skor * 100) / 100;
}