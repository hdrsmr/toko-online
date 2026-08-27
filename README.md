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

### Menjalankan semua dengan Docker (opsional)
Pertama build jar backend:
```bash
cd backend && mvn package -DskipTests && cd ..
docker compose up -d --build
```
Ini akan menjalankan PostgreSQL dan backend (port 7777). Frontend tetap dijalankan
secara lokal dengan `ng serve` untuk kemudahan development.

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
