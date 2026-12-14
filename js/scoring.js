// Bobot kriteria seleksi (total harus 1.0)
const BOBOT = { ipk: 0.9, ekonomi: 0.2, prestasi: 0.3 };

// Membatasi nilai ke rentang 0-100
function batasiNilai(v) {
  return Math.min(100, Math.max(0, v));
}

// Memeriksa apakah total bobot sama dengan 1 (dengan toleransi pembulatan desimal)
function validasiBobot(bobot) {
  const total = bobot.ipk + bobot.ekonomi + bobot.prestasi;
  return Math.abs(total - 1) < 1e-9;
}

// Menghitung skor seleksi (skala 0-100), dibulatkan 2 desimal
function hitungSkor(nilai, bobot = BOBOT) {
  const skor = batasiNilai(nilai.ipk) * bobot.ipk
             + batasiNilai(nilai.ekonomi) * bobot.ekonomi
             + batasiNilai(nilai.prestasi) * bobot.prestasi;
  return Math.round(skor * 100) / 100;
}

// Rincian perhitungan per kriteria (untuk penelusuran)
function hitungSkorDetail(nilai, bobot = BOBOT) {
  const rincian = ["ipk", "ekonomi", "prestasi"].map(k => ({
    kriteria: k,
    nilai: batasiNilai(nilai[k]),
    bobot: bobot[k],
    kontribusi: batasiNilai(nilai[k]) * bobot[k]
  }));
  const total = Math.round(rincian.reduce((s, r) => s + r.kontribusi, 0) * 100) / 100;
  return { rincian, total };
}