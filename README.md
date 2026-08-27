# Toko Online Kadal

Toko online sederhana dengan fitur autentikasi JWT, manajemen produk/kategori,
keranjang belanja, dan checkout order. Dibangun dengan arsitektur terpisah
backend (REST API) dan frontend (SPA).

## Fitur Utama
- **Autentikasi & Otorisasi:** Register/login dengan JWT, role `ADMIN` & `USER`
- **Katalog:** Produk & kategori (CRUD oleh admin, read public)
- **Keranjang:** Tambah/ubah/hapus item cart (user terautentikasi)
- **Order:** Checkout dari cart, lacak status order
- **Admin:** Update status order (`PENDING` → `PROCESSING` → `SHIPPED` → `COMPLETED`/`CANCELLED`)
- **Dokumentasi API:** Swagger UI interaktif

## Tech Stack
- **Backend:** Java Spring Boot 3.3 + Spring Security + JWT
- **Frontend:** Angular 17 (standalone components)
- **Database:** PostgreSQL 16 (dijalankan via Docker)
- **Dokumentasi API:** Swagger / OpenAPI (`/swagger-ui.html`)

## Struktur Folder
```
.
├── docker-compose.yml      # PostgreSQL + backend container
├── db/init.sql             # schema awal (opsional, Hibernate juga auto-update)
├── backend/                # Spring Boot
└── frontend/               # Angular
```

## Cara Menjalankan

### 1. Database (PostgreSQL di Docker)
Pastikan Docker Desktop berjalan, lalu:
```bash
docker compose up -d postgres
```
Postgres akan berjalan di `localhost:5432` (db: `tokoonline`, user/pass: `postgres`).

### 2. Backend
```bash
cd backend
mvn spring-boot:run
```
Akses:
- API: `http://localhost:7777/api`
- Swagger UI: `http://localhost:7777/swagger-ui.html`

> User admin default sudah otomatis dibuat: `admin` / `admin123`

### 3. Frontend
```bash
cd frontend
npm install
npx ng serve
```
Buka `http://localhost:4200`.

### Menjalankan semua dengan Docker
Backend (Spring Boot) dan frontend (Angular + nginx) sudah di-containerize.
Cukup jalankan:
```bash
docker compose up -d --build
```
Layanan yang berjalan:
- **PostgreSQL** : `localhost:5432`
- **Backend API** : `localhost:7777` (Swagger UI: `http://localhost:7777/swagger-ui.html`)
- **Frontend**    : `http://localhost:4200`

> Build backend dilakukan di dalam image Docker (multi-stage), sehingga tidak
> perlu `mvn package` manual. Frontend di-build dengan Node lalu di-serve via
> nginx. URL API frontend di-injeksi saat container frontend start melalui
> environment `API_URL` (default `http://localhost:7777/api`).

Untuk menghentikan:
```bash
docker compose down
```

Pengembangan lokal (di luar Docker) tetap bisa dilakukan: backend dengan
`mvn spring-boot:run` dan frontend dengan `npm install && npx ng serve`.

## Akun Default
| Role    | Username | Password  |
|---------|----------|-----------|
| ADMIN   | admin    | admin123  |

## Endpoint Utama
| Method | Endpoint | Akses |
|--------|----------|-------|
| POST   | /api/auth/register | Public |
| POST   | /api/auth/login | Public |
| GET    | /api/products | Public |
| GET/POST/PUT/DELETE | /api/products | ADMIN (write) |
| GET/POST/PUT/DELETE | /api/categories | ADMIN (write) |
| GET/POST/PUT/DELETE | /api/cart | Authenticated |
| POST   | /api/orders (checkout) | Authenticated |
| GET    | /api/orders | Authenticated |
| GET/PUT | /api/admin/orders | ADMIN |

## Status Order
`PENDING` → `PROCESSING` → `SHIPPED` → `COMPLETED` / `CANCELLED`
