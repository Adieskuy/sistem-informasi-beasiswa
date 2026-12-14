function initSeleksi() {
  const el = document.getElementById("seleksi-content");
  el.innerHTML = `
    <p class="info" id="info-seleksi"></p>
    <button id="btn-seleksi">Jalankan Seleksi</button>
    <table>
      <thead><tr><th>Peringkat</th><th>Nama</th><th>NIM</th><th>Skor</th><th>Status</th></tr></thead>
      <tbody id="tbody-seleksi"></tbody>
    </table>`;
  document.getElementById("btn-seleksi").addEventListener("click", jalankanSeleksi);
  document.getElementById("info-seleksi").textContent =
    `Ambang lulus: ${APP_CONFIG.ambangLulus} | Kuota: ${APP_CONFIG.kuotaBeasiswa} penerima`;
}

function jalankanSeleksi() {
  const hasil = DB.pendaftar
    .filter(p => DB.nilai[p.id])
    .map(p => ({ ...p, skor: hitungSkor(DB.nilai[p.id]) }))
    .sort((a, b) => b.skor - a.skor);

  if (hasil.length === 0) {
    alert("Belum ada nilai kriteria yang diinput.");
    return;
  }

  let diterima = 0;
  hasil.forEach((h, i) => {
    h.peringkat = i + 1;
    if (h.skor >= APP_CONFIG.ambangLulus && diterima < APP_CONFIG.kuotaBeasiswa) {
      h.status = "DITERIMA";
      diterima++;
    } else if (h.skor >= APP_CONFIG.ambangLulus) {
      h.status = "CADANGAN";
    } else {
      h.status = "TIDAK LULUS";
    }
  });
  log("Hasil seleksi:", hasil);
  renderSeleksi(hasil);
}

function renderSeleksi(hasil) {
  document.getElementById("tbody-seleksi").innerHTML = hasil.map(h => {
    const kelas = h.status === "DITERIMA" ? "lulus" : (h.status === "TIDAK LULUS" ? "tidak-lulus" : "");
    return `<tr><td>${h.peringkat}</td><td>${h.nama}</td><td>${h.nim}</td><td>${h.skor.toFixed(2)}</td><td class="${kelas}">${h.status}</td></tr>`;
  }).join("");
}