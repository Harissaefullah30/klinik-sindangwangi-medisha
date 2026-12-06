# Klinik Sindangwangi Medisha — Clinic Management System

Aplikasi manajemen klinik full-stack berbasis **MERN (MongoDB, Express.js, React, Node.js)** untuk **Klinik Sindangwangi Medisha**. Dirancang responsif (mobile-first) untuk membantu tim resepsionis dan pendaftaran mengelola data pasien, jadwal konsultasi dokter, serta pemantauan antrean harian klinik.

---

## Fitur Utama

- **Ringkasan Operasional (`Dashboard`)**
  - Banner sambutan dinamis lengkap dengan ringkasan jadwal dan antrean hari ini.
  - 4 kartu statistik berikon: **Total Pasien**, **Jadwal Hari Ini**, **Menunggu**, dan **Selesai**.
  - Grafik batang **Kunjungan 7 Hari Terakhir** (dibangun dengan SVG/CSS ringan) dan **Distribusi Layanan** berbentuk bar horizontal berwarna.
  - **Antrean Hari Ini** berbentuk timeline vertikal (jam, nomor antrean `#01`, avatar inisial pasien, layanan, dokter, label status berwarna, dan tombol cepat **Tandai selesai**) serta daftar **Jadwal Berikutnya** (3 terdekat).
- **Manajemen Pasien (`PatientList` & `PatientForm`)**
  - Kartu pasien dengan avatar inisial berwarna, usia, jenis kelamin, nomor HP, keluhan, dan total jumlah kunjungan.
  - Pencarian berdasarkan nama atau nomor HP, filter jenis kelamin, serta pengurutan (`Terbaru` / `Nama A–Z`).
  - Panel geser (*slide-over drawer*) untuk tambah dan ubah data pasien dengan validasi per field berbahasa Indonesia.
  - Dialog konfirmasi hapus custom (menghapus pasien otomatis menghapus seluruh jadwal konsultasi miliknya).
- **Manajemen Jadwal Konsultasi (`AppointmentList` & `AppointmentForm`)**
  - Pengelompokan jadwal berdasarkan tanggal (`Hari ini`, `Besok`, dan tanggal lainnya).
  - Filter status berbentuk chip dengan jumlah (**Semua**, **Menunggu**, **Selesai**, **Batal**), ikon per layanan, dan aksi cepat (**Tandai selesai**, **Batalkan**, **Ubah**, **Hapus**).
  - Panel geser untuk buat dan ubah jadwal konsultasi lengkap dengan proteksi ketika data pasien masih kosong.
- **Layanan & Dokter (`ServicesDoctors`)**
  - Katalog statis 6 layanan klinik (**Konsultasi Umum**, **Gigi & Mulut**, **Kandungan**, **Anak**, **Penyakit Dalam**, **Laboratorium**) lengkap dengan deskripsi, jam praktik, daftar dokter praktik, dan pintasan buat jadwal.
- **Profil Klinik (`ClinicProfile`)**
  - Informasi profil klinik, jam praktik (placeholder yang mudah disesuaikan), kontak telepon/WhatsApp, serta embed Google Maps lokasi klinik lengkap dengan tombol arahkan ke Maps, salin alamat, dan fallback otomatis saat offline.

---

## Teknologi yang Digunakan

- **Frontend:** React 18, Vite 6, `lucide-react`, CSS Mobile-first, Google Fonts (`Bricolage Grotesque` & `Figtree`)
- **Backend:** Node.js, Express.js 4, Mongoose 8, CORS, dotenv
- **Database:** MongoDB Atlas

---

## Struktur Folder

```text
clinic-management/
├── backend/
│   ├── models/
│   │   ├── Appointment.js
│   │   └── Patient.js
│   ├── routes/
│   │   ├── appointments.js
│   │   └── patients.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentForm.jsx
│   │   │   ├── AppointmentList.jsx
│   │   │   ├── ClinicLogo.jsx
│   │   │   ├── ClinicProfile.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmptyIllustrations.jsx
│   │   │   ├── PatientAvatar.jsx
│   │   │   ├── PatientForm.jsx
│   │   │   ├── PatientList.jsx
│   │   │   ├── ServiceIcon.jsx
│   │   │   └── ServicesDoctors.jsx
│   │   ├── config/
│   │   │   └── clinic.js
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── utils.js
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Prasyarat

Pastikan perangkat Anda telah memasang:

- **Node.js 18+** dan **npm** (`node -v` untuk memeriksa versi)
- Akun **MongoDB Atlas** (tier gratis M0 sudah mencukupi)

---

## Langkah Setup MongoDB Atlas

1. Masuk ke [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) dan buat **Cluster** baru (pilih tier `M0 Free` dan region terdekat, misalnya Singapore `ap-southeast-1`).
2. Buka menu **Database Access** di sidebar kiri:
   - Klik **Add New Database User**.
   - Pilih metode **Password**, buat username dan password, lalu beri hak akses **Read and write to any database**.
3. Buka menu **Network Access** di sidebar kiri:
   - Klik **Add IP Address**, lalu pilih **Add Current IP Address** (atau `0.0.0.0/0` untuk pengujian sementara).
4. Kembali ke **Database** → klik **Connect** → pilih **Drivers** dan salin connection string placeholder:
   ```text
   mongodb+srv://<username>:<password>@<cluster-url>/klinik_sindangwangi_medisha?retryWrites=true&w=majority
   ```
   Simpan kredensial asli hanya di file `backend/.env` lokal (jangan pernah mengirimkannya ke Git).

---

## Cara Install, Seed Data, & Menjalankan Proyek

### 1. Setup & Seed Backend

Buka terminal pertama dan masuk ke folder `backend`:

```bash
cd clinic-management/backend
npm install
```

Salin file `.env.example` menjadi `.env`:

```bash
# macOS / Linux / Git Bash
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Buka `backend/.env` dan isi `MONGODB_URI` dengan connection string MongoDB Atlas Anda:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/klinik_sindangwangi_medisha?retryWrites=true&w=majority
CORS_ORIGIN=http://localhost:5173
```

*(Opsional tapi disarankan)* Isi data contoh awal (**8 pasien** dan **14 jadwal realistis** dari 7 hari terakhir hingga 3 hari ke depan):

```bash
npm run seed
```

> Catatan: `npm run seed` akan membersihkan koleksi `patients` dan `appointments` terlebih dahulu sebelum mengisi ulang data contoh agar aman dijalankan berulang kali.

Jalankan server backend:

```bash
npm run dev
```

### 2. Menjalankan Frontend

Buka terminal kedua dan masuk ke folder `frontend`:

```bash
cd clinic-management/frontend
npm install
npm run dev
```

Vite mem-proxy seluruh request `/api` ke `http://localhost:5000`. Jika backend berjalan di alamat lain, salin `frontend/.env.example` ke `frontend/.env` lalu atur `VITE_API_URL`.

> Catatan: Anda dapat mengubah informasi klinik (nama, alamat, nomor telepon, WhatsApp, tautan peta, dan jam praktik) di satu tempat pada file `frontend/src/config/clinic.js`.

---

## Konfigurasi Data Klinik (`src/config/clinic.js`)

Seluruh informasi identitas dan lokasi klinik disimpan di `frontend/src/config/clinic.js` dalam objek `CLINIC_INFO` agar mudah diperbarui tanpa menyentuh komponen UI:

- **`name` & `addressShort`:** Nama lengkap klinik dan ringkasan alamat satu baris yang tampil di sidebar serta header Ringkasan.
- **`address`:** Alamat lengkap yang otomatis dipakai untuk menyusun `mapsEmbedSrc` (`https://www.google.com/maps?q=...&output=embed`) dan tombol **Salin alamat**.
- **`phone`, `phoneHref`, & `whatsappHref`:** Nomor telepon tampilan serta tautan aksi `tel:` dan `https://wa.me/...`.
- **`mapsLink`:** Tautan langsung Google Maps untuk tombol **Buka di Google Maps**.
- **`operatingHours` & `hoursNote`:** Jam praktik bersifat placeholder dan dapat langsung diganti sesuai jadwal operasional klinik yang berlaku.

---

## Alamat Akses Lokal

- **Frontend (Aplikasi Web):** `http://localhost:5173`
- **Backend REST API:** `http://localhost:5000/api`
- **Health Check:** `http://localhost:5000/api/health`

---

## Daftar Endpoint REST API

| Method | Endpoint | Deskripsi | Status Code |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Memeriksa status server API dan koneksi database | `200` |
| `GET` | `/api/patients` | Mengambil daftar pasien (mendukung query `?q=` untuk nama/no. HP) | `200` |
| `POST` | `/api/patients` | Mendaftarkan pasien baru | `201`, `400` |
| `PUT` | `/api/patients/:id` | Memperbarui data pasien berdasarkan ID | `200`, `400`, `404` |
| `DELETE` | `/api/patients/:id` | Menghapus pasien dan seluruh jadwal konsultasi miliknya | `200`, `400`, `404` |
| `GET` | `/api/appointments` | Mengambil jadwal konsultasi (populate `name` & `phone` pasien, urut `scheduledAt`, opsional `?status=`) | `200`, `400` |
| `POST` | `/api/appointments` | Membuat jadwal konsultasi baru (validasi keberadaan pasien) | `201`, `400`, `404` |
| `PUT` | `/api/appointments/:id` | Memperbarui jadwal konsultasi atau status (`menunggu`/`selesai`/`batal`) | `200`, `400`, `404` |
| `DELETE` | `/api/appointments/:id` | Menghapus jadwal konsultasi berdasarkan ID | `200`, `400`, `404` |

---

## Catatan Troubleshooting

- **Backend gagal terhubung ke MongoDB (`MongoServerError` / `ENOTFOUND`):**
  - Pastikan IP komputer Anda sudah ditambahkan di **Network Access** MongoDB Atlas.
  - Jika password mengandung karakter spesial (`@`, `:`, `/`, `?`), lakukan URL-encode pada password di dalam `MONGODB_URI`.
- **Frontend menampilkan "Koneksi server bermasalah":**
  - Pastikan terminal backend sudah menjalankan `npm run dev` di port `5000`, lalu tekan tombol **Coba lagi** pada banner.
- **Data belum muncul setelah pertama kali dijalankan:**
  - Jalankan `npm run seed` di folder `backend/` untuk mengisi data pasien dan jadwal contoh, atau tambahkan pasien baru melalui menu **Pasien**.
