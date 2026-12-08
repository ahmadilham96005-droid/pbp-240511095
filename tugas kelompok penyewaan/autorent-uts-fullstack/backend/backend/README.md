# AutoRent Pro Max — Proyek Web Full-Stack (UTS Pertemuan 8)

Aplikasi web full-stack manajemen armada penyewaan kendaraan berbasis **MERN Stack (MongoDB, Express.js, React, Node.js)**.

## Fitur Utama (CRUD)
- **Create**: Menambahkan data armada kendaraan baru (Mobil/Motor) ke MongoDB.
- **Read**: Menampilkan seluruh daftar armada secara real-time, lengkap dengan filter jenis dan pencarian Nopol/Merk.
- **Update**: Mengedit detail kendaraan serta mengubah status ketersediaan (`Tersedia`, `Tersewa`, `Perawatan`).
- **Delete**: Menghapus unit armada dari database.

## Struktur Proyek
- `backend/` — REST API menggunakan Express.js dan Mongoose (MongoDB).
- `frontend/` — Antarmuka pengguna responsif menggunakan React (Vite) dan Tailwind CSS dengan 4 komponen modular (`App`, `Navbar`, `KendaraanForm`, `KendaraanTable`).

## Cara Install & Menjalankan

### Prasyarat
- Node.js versi 18 ke atas
- MongoDB (berjalan lokal di `mongodb://127.0.0.1:27017` atau menggunakan MongoDB Atlas)

### Langkah 1: Jalankan Back-End
```bash
cd backend
npm install
npm start