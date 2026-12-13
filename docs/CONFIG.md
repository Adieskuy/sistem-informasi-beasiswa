# Dokumentasi Konfigurasi

| Parameter       | Development | Testing | Production |
|-----------------|-------------|---------|------------|
| debug           | true        | true    | false      |
| dataSource      | pendaftar-sample.json | pendaftar-sintetis.json | pendaftar-sample.json |
| ambangLulus     | 70          | 70      | 75         |
| kuotaBeasiswa   | 5           | 3       | 10         |

## Cara berpindah environment
Ubah nilai `ENV` pada file `config/index.js`.

## Catatan Keamanan
Tidak ada password, API key, atau kredensial asli di repository.
File rahasia dicegah masuk repo melalui `.gitignore`.

## Riwayat Perubahan Konfigurasi
| Tanggal | Perubahan | Alasan |
|---------|-----------|--------|
| 13-12-2026 | Konfigurasi awal 3 environment dibuat | Memisahkan pengaturan dev/test/prod |