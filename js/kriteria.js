function initKriteria() {
  const el = document.getElementById("kriteria-content");
  el.innerHTML = `
    <p class="info">Bobot: IPK ${BOBOT.ipk * 100}%, Ekonomi ${BOBOT.ekonomi * 100}%, Prestasi ${BOBOT.prestasi * 100}%</p>
    <form id="form-kriteria">
      <select id="k-pendaftar" required></select>
      <input id="k-ipk" type="number" min="0" max="100" step="0.01" placeholder="Skor IPK (0-100)" required>
      <input id="k-ekonomi" type="number" min="0" max="100" step="0.01" placeholder="Skor Ekonomi (0-100)" required>
      <input id="k-prestasi" type="number" min="0" max="100" step="0.01" placeholder="Skor Prestasi (0-100)" required>
      <button type="submit">Simpan Nilai</button>
    </form>
    <table>
      <thead><tr><th>Nama</th><th>IPK</th><th>Ekonomi</th><th>Prestasi</th><th>Skor Akhir</th></tr></thead>
      <tbody id="tbody-kriteria"></tbody>
    </table>`;
  document.getElementById("form-kriteria").addEventListener("submit", simpanNilai);
  document.addEventListener("data-berubah", renderKriteria);
  renderKriteria();
}

function renderKriteria() {
  const select = document.getElementById("k-pendaftar");
  select.innerHTML = DB.pendaftar.map(p => `<option value="${p.id}">${p.nama}</option>`).join("");

  const tbody = document.getElementById("tbody-kriteria");
  tbody.innerHTML = DB.pendaftar
    .filter(p => DB.nilai[p.id])
    .map(p => {
      const n = DB.nilai[p.id];
      return `<tr><td>${p.nama}</td><td>${n.ipk}</td><td>${n.ekonomi}</td><td>${n.prestasi}</td><td>${hitungSkor(n).toFixed(2)}</td></tr>`;
    }).join("");
}

function simpanNilai(e) {
  e.preventDefault();
  const id = document.getElementById("k-pendaftar").value;
  DB.nilai[id] = {
    ipk: parseFloat(document.getElementById("k-ipk").value),
    ekonomi: parseFloat(document.getElementById("k-ekonomi").value),
    prestasi: parseFloat(document.getElementById("k-prestasi").value)
  };
  log("Nilai disimpan untuk id", id, DB.nilai[id]);
  renderKriteria();
  e.target.reset();
}