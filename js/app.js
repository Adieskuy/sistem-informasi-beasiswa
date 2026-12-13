// Penyimpanan data sementara (di memori browser)
const DB = { pendaftar: [], nilai: {} };

function log(...args) {
  if (APP_CONFIG.debug) console.log("[DEBUG]", ...args);
}

async function muatData() {
  try {
    const res = await fetch(APP_CONFIG.dataSource);
    DB.pendaftar = await res.json();
    log("Data dimuat dari", APP_CONFIG.dataSource, DB.pendaftar.length, "pendaftar");
  } catch (err) {
    console.error("Gagal memuat data:", err);
  }
}

async function mulai() {
  document.getElementById("judul-aplikasi").textContent = APP_CONFIG.appName;
  document.getElementById("badge-env").textContent = APP_CONFIG.env.toUpperCase();
  await muatData();
  initPendaftar();
  initKriteria();
  initSeleksi();
}

document.addEventListener("DOMContentLoaded", mulai);