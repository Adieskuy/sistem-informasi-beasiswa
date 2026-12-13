function initPendaftar() {
  const el = document.getElementById("pendaftar-content");
  el.innerHTML = `
    <form id="form-pendaftar">
      <input id="p-nama" placeholder="Nama lengkap" required>
      <input id="p-nim" placeholder="NIM" required>
      <input id="p-prodi" placeholder="Program studi" required>
      <button type="submit">Tambah Pendaftar</button>
    </form>
    <table>
      <thead><tr><th>No</th><th>Nama</th><th>NIM</th><th>Prodi</th></tr></thead>
      <tbody id="tbody-pendaftar"></tbody>
    </table>`;
  document.getElementById("form-pendaftar").addEventListener("submit", tambahPendaftar);
  renderPendaftar();
}

function renderPendaftar() {
  const tbody = document.getElementById("tbody-pendaftar");
  tbody.innerHTML = DB.pendaftar.map((p, i) =>
    `<tr><td>${i + 1}</td><td>${p.nama}</td><td>${p.nim}</td><td>${p.prodi}</td></tr>`
  ).join("");
}

function tambahPendaftar(e) {
  e.preventDefault();
  const nama = document.getElementById("p-nama").value.trim();
  const nim = document.getElementById("p-nim").value.trim();
  const prodi = document.getElementById("p-prodi").value.trim();

  if (!/^\d{8,12}$/.test(nim)) {
    alert("NIM harus berupa angka 8-12 digit.");
    return;
  }
  if (DB.pendaftar.some(p => p.nim === nim)) {
    alert("NIM sudah terdaftar.");
    return;
  }

  DB.pendaftar.push({ id: Date.now(), nama, nim, prodi });
  document.dispatchEvent(new Event("data-berubah"));
  renderPendaftar();
  e.target.reset();
}