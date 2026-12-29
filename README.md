# Paratope API — Immunology Knowledge Management System

Backend REST API untuk pengelolaan pengetahuan imunologi (sel imun, antibodi, antigen, mekanisme imun, referensi ilmiah, dan bookmark) yang dibangun untuk Project Akhir mata kuliah **Pengembangan Web Services (PWS)** — Teknologi Informasi, Universitas Muhammadiyah Yogyakarta (2026).

- **Live API (Vercel):** [https://0176-paratope-pws.vercel.app](https://0176-paratope-pws.vercel.app)
- **Swagger UI:** [https://0176-paratope-pws.vercel.app/api-docs](https://0176-paratope-pws.vercel.app/api-docs)
- **OpenAPI JSON:** [https://0176-paratope-pws.vercel.app/api-docs.json](https://0176-paratope-pws.vercel.app/api-docs.json)
- **Repository GitHub:** [https://github.com/restuchan/0176_Paratope_PWS](https://github.com/restuchan/0176_Paratope_PWS)
- **Dokumentasi & Diagram (ERD, Use Case, dll.):** [https://drive.google.com/drive/folders/1oTi_dKcv8KKj78NnaAZa4onpNgNej9mU?usp=drive_link](https://drive.google.com/drive/folders/1oTi_dKcv8KKj78NnaAZa4onpNgNej9mU?usp=drive_link)

---

## Teknologi yang Digunakan

- **Runtime & Framework:** Node.js, Express.js
- **Database & ORM:** PostgreSQL (Supabase Cloud), Sequelize ORM
- **Keamanan & Autentikasi:** JWT (Access Token & Refresh Token), bcrypt, Role-Based Access Control (`admin` & `user`)
- **File Upload:** Multer (penyimpanan gambar di database)
- **Dokumentasi API:** Swagger UI / OpenAPI 3.0
- **Deployment:** Vercel

---

## Progress Pengerjaan

- [x] Inisialisasi Express.js & konfigurasi arsitektur modular (Routes, Controller, Model, Middleware)
- [x] Perancangan database PostgreSQL (12 tabel berelasi) & migrasi Sequelize
- [x] Autentikasi (Register, Login, Refresh Token, Logout, Profil) dengan JWT & bcrypt
- [x] Otorisasi berbasis role (`admin` dan `user`)
- [x] CRUDS lengkap untuk entitas utama (Immune Cells, Antibodies, Antigens, Mechanisms, References)
- [x] Relasi Many-to-Many Antibodi–Antigen & fitur Bookmark per user
- [x] Upload, tampil, dan hapus gambar untuk entitas Immune Cells & Antibodies
- [x] Deployment backend ke Vercel & database cloud ke Supabase (`supabase-almond-helmet`)
- [x] Dokumentasi interaktif Swagger UI di `/api-docs`

---

## Fitur Utama

1. **Autentikasi & Otorisasi (`/api/auth`)** — Register, login, refresh token, logout, dan cek profil user yang sedang login.
2. **Immune Cells (`/api/immune-cells`)** — CRUDS data sel imun serta manajemen gambar (`GET`, `PUT`, `DELETE /:id/image`).
3. **Antibodies (`/api/antibodies`)** — CRUDS data antibodi, pengaturan relasi antigen (`PUT /:id/antigens`), serta manajemen gambar.
4. **Antigens (`/api/antigens`)** — CRUDS data antigen.
5. **Scientific References (`/api/references`)** — CRUDS data referensi ilmiah.
6. **Immune Mechanisms (`/api/mechanisms`)** — CRUDS data mekanisme imun.
7. **Bookmarks (`/api/bookmarks`)** — Tambah, lihat, dan hapus bookmark pribadi milik user yang login.

---

## Struktur Folder

```text
0176_Paratope_PWS/
├── config/          # Konfigurasi database, Sequelize CLI, & Swagger
├── controller/      # Logika bisnis setiap endpoint
├── middleware/      # Auth JWT, role check, upload Multer, validasi ID, error handler
├── migrations/      # Migrasi skema PostgreSQL
├── models/          # Definisi model & relasi Sequelize
├── routes/          # Definisi routing Express
├── seeders/         # Seeder data awal (akun admin)
└── index.js         # Entry point Express.js
```

---

## Cara Instalasi & Menjalankan di Lokal

1. **Clone repository**
   ```bash
   git clone https://github.com/restuchan/0176_Paratope_PWS.git
   cd 0176_Paratope_PWS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment Variables**
   Buat file `.env` di root folder dan sesuaikan nilainya:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=paratope_db
   DB_USER=postgres
   DB_PASS=password_kamu
   DB_DIALECT=postgres

   JWT_SECRET=secret_key_acak_kamu
   JWT_EXPIRES=15m
   JWT_REFRESH_SECRET=refresh_secret_key_acak_kamu
   JWT_REFRESH_EXPIRES=7d
   ```

4. **Jalankan migrasi dan seeder database**
   ```bash
   npx sequelize-cli db:migrate
   npx sequelize-cli db:seed:all
   ```

5. **Jalankan server development**
   ```bash
   npm run dev
   ```
   Server berjalan di `http://localhost:3000` dan Swagger UI dapat diakses di `http://localhost:3000/api-docs`.

---

## Penggunaan API

Seluruh endpoint yang terproteksi menggunakan autentikasi **Bearer Token (JWT)** pada header:
```text
Authorization: Bearer <access_token>
```

| Prefix | Method | Keterangan | Akses |
| :--- | :--- | :--- | :--- |
| `/api/auth` | `POST /register`, `POST /login`, `POST /refresh` | Autentikasi & token | Publik |
| `/api/auth` | `POST /logout`, `GET /profil` | Logout & profil user | Login |
| `/api/immune-cells` | `GET`, `GET /:id`, `GET /:id/image` | Lihat data & gambar sel imun | Login / Publik (gambar) |
| `/api/immune-cells` | `POST`, `PUT /:id`, `DELETE /:id`, `PUT/DELETE /:id/image` | Kelola data & gambar sel imun | Admin |
| `/api/antibodies` | `GET`, `GET /:id`, `GET /:id/image` | Lihat data & gambar antibodi | Login / Publik (gambar) |
| `/api/antibodies` | `POST`, `PUT /:id`, `DELETE /:id`, `PUT /:id/antigens`, `PUT/DELETE /:id/image` | Kelola data, relasi antigen & gambar | Admin |
| `/api/antigens` | `GET`, `GET /:id` / `POST`, `PUT`, `DELETE` | Kelola data antigen | Login / Admin |
| `/api/references` | `GET`, `GET /:id` / `POST`, `PUT`, `DELETE` | Kelola referensi ilmiah | Login / Admin |
| `/api/mechanisms` | `GET`, `GET /:id` / `POST`, `PUT`, `DELETE` | Kelola mekanisme imun | Login / Admin |
| `/api/bookmarks` | `GET`, `POST`, `DELETE /:id` | Kelola bookmark pribadi | Login |

Untuk pengujian interaktif tanpa Postman, langsung buka **[https://0176-paratope-pws.vercel.app/api-docs](https://0176-paratope-pws.vercel.app/api-docs)**, login melalui `POST /api/auth/login`, salin `accessToken`, lalu tempel pada tombol **Authorize**.

### Akun Admin Default (Seeder)
- **Email:** `admin@paratope.com`
- **Password:** `admin123`

## Pengujian melalui Swagger UI

1. Buka https://0176-paratope-pws.vercel.app/api-docs (atau http://localhost:3000/api-docs jika lokal).
2. Jalankan `POST /api/auth/login` dengan email `admin@paratope.com` dan password `admin123`.
3. Salin nilai `token` dari respons.
4. Klik tombol **Authorize**, tempel token, lalu klik Authorize dan Close.
5. Coba endpoint lain lewat **Try it out**, lalu **Execute**.

## Requirement

- Node.js 18 atau lebih baru (dikembangkan dengan Node.js 22)
- npm
- PostgreSQL (lokal atau Supabase)
- Git
- Postman (opsional, untuk pengujian selain Swagger)