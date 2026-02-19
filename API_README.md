# RDK 2026 - Backend API Documentation

Base URL: `http://localhost:3000/api/admin`

---

## 1. Health Check

```
GET /health
```

Response:
```json
{ "status": "dl", "timestamp": "2026-02-19T10:00:00.000Z" }
```

---

## 2. Artikel Management

CRUD untuk mengelola artikel.

### 2.1 List Artikel

```
GET /api/admin/articles?category=all&page=1&limit=10&status=all&search=
```

| Parameter  | Type   | Default | Keterangan                                   |
|------------|--------|---------|----------------------------------------------|
| `category` | string | `all`   | Filter kategori                              |
| `page`     | int    | `1`     | Halaman                                      |
| `limit`    | int    | `10`    | Jumlah per halaman                           |
| `status`   | string | `all`   | Opsi: `draft`, `published`, `archived`, `all`|
| `search`   | string | —       | Cari judul/konten                            |

**Response:**
```json
{
  "data": [
    {
      "id": "art_001",
      "title": "Makna Ramadhan di Kampus",
      "slug": "makna-ramadhan-di-kampus",
      "excerpt": "Ramadhan bukan hanya ibadah personal...",
      "thumbnail": "https://cdn.example.com/articles/1.jpg",
      "category": "renungan",
      "status": "published",
      "author_name": "najiri",
      "published_at": "2026-03-01",
      "created_at": "2026-02-28T10:00:00Z",
      "updated_at": "2026-03-01T08:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total_items": 34,
    "total_pages": 4,
    "has_next": true,
    "has_prev": false
  }
}
```

### 2.2 Detail Artikel

```
GET /api/admin/articles/:id
```

**Response:**
```json
{
  "data": {
    "id": "art_001",
    "title": "Makna Ramadhan di Kampus",
    "slug": "makna-ramadhan-di-kampus",
    "content": "<p>Ramadhan bukan hanya ibadah personal...</p>",
    "excerpt": "Ramadhan bukan hanya ibadah personal...",
    "thumbnail": "https://cdn.example.com/articles/1.jpg",
    "category": "renungan",
    "status": "published",
    "author_name": "najiri",
    "week": 1,
    "published_at": "2026-03-01",
    "created_at": "2026-02-28T10:00:00Z",
    "updated_at": "2026-03-01T08:00:00Z"
  }
}
```

### 2.3 Create Artikel

```
POST /api/admin/articles
```

**Request Body:**
```json
{
  "title": "Judul Artikel Baru",
  "content": "<p>Isi artikel...</p>",
  "excerpt": "Ringkasan singkat artikel...",
  "thumbnail": "https://cdn.example.com/image.jpg",
  "category": "renungan",
  "week": 1,
  "status": "draft",
  "authorName": "Admin RDK"
}
```

**Response (201):**
```json
{
  "message": "Artikel berhasil dibuat",
  "data": {
    "id": "art_035",
    "title": "Judul Artikel Baru",
    "slug": "judul-artikel-baru",
    "status": "draft",
    "created_at": "2026-03-05T10:00:00Z"
  }
}
```

### 2.4 Update Artikel

```
PUT /api/admin/articles/:id
```

**Request Body:**
```json
{
  "title": "Judul Artikel Diperbarui",
  "content": "<p>Konten diperbarui...</p>",
  "excerpt": "Ringkasan diperbarui...",
  "thumbnail": "https://cdn.example.com/new.jpg",
  "category": "samudra",
  "week": 1,
  "status": "published"
}
```

**Response:**
```json
{
  "message": "Artikel berhasil diperbarui",
  "data": { "..." }
}
```

### 2.5 Delete Artikel

```
DELETE /api/admin/articles/:id
```

**Response:**
```json
{
  "message": "Artikel berhasil dihapus"
}
```

---

## 3. Gallery Management

CRUD untuk mengelola foto/gambar gallery.

### 3.1 List Gallery

```
GET /api/admin/gallery?category=all&page=1&limit=10&week=1&search=
```

| Parameter  | Type   | Default | Keterangan          |
|------------|--------|---------|---------------------|
| `category` | string | `all`   | Filter kategori     |
| `page`     | int    | `1`     | Halaman             |
| `limit`    | int    | `10`    | Jumlah per halaman  |
| `week`     | int    | —       | Pekan Ramadhan      |
| `search`   | string | —       | Cari judul/caption  |

**Response:**
```json
{
  "data": [
    {
      "id": "gal_001",
      "title": "Iftar Jama'i Pekan Pertama",
      "caption": "Kegiatan buka bersama di Masjid Kampus UGM",
      "image": "https://cdn.example.com/gallery/iftar-1.jpg",
      "thumbnail": "https://cdn.example.com/gallery/thumbs/iftar-1.jpg",
      "category": "iftar",
      "taken_at": "2026-03-05",
      "week": 1,
      "created_at": "2026-03-05T20:00:00Z"
    }
  ],
  "pagination": { "page": 1, "limit": 10, "total_items": 27, "total_pages": 3, "has_next": true, "has_prev": false }
}
```

### 3.2 Detail Gallery

```
GET /api/admin/gallery/:id
```

**Response:** Same as list item + `updated_at`.

### 3.3 Create Gallery

```
POST /api/admin/gallery
```

**Request Body:**
```json
{
  "title": "Judul Foto",
  "caption": "Caption foto...",
  "image": "https://cdn.example.com/photo.jpg",
  "category": "iftar",
  "takenAt": "2026-03-05",
  "week": 1
}
```

**Response (201):**
```json
{
  "message": "Foto berhasil ditambahkan",
  "data": { "id": "gal_028", "title": "Judul Foto", "created_at": "2026-03-06T10:00:00Z" }
}
```

### 3.4 Update Gallery

```
PUT /api/admin/gallery/:id
```

**Response:**
```json
{ "message": "Foto berhasil diperbarui", "data": { "..." } }
```

### 3.5 Delete Gallery

```
DELETE /api/admin/gallery/:id
```

**Response:**
```json
{ "message": "Foto berhasil dihapus" }
```

---

## 4. Testimonial Management

CRUD untuk mengelola testimonial.

### 4.1 List Testimonial

```
GET /api/admin/testimonials?page=1&limit=10
```

**Response:**
```json
{
  "data": [
    {
      "id": "tsm_001",
      "name": "Anies Rasyid Baswedan",
      "title": "Gubernur DKI Jakarta Periode 2019–2024",
      "photo": "https://cdn.example.com/testimonials/anies.jpg",
      "quote": "Saya sangat salut...",
      "order": 1,
      "is_active": true,
      "created_at": "2026-02-20T10:00:00Z"
    }
  ],
  "pagination": { "..." }
}
```

### 4.2 Detail Testimonial

```
GET /api/admin/testimonials/:id
```

**Response:** Same as list item + `updated_at`.

### 4.3 Create Testimonial

```
POST /api/admin/testimonials
```

**Request Body:**
```json
{
  "name": "Nama Tokoh",
  "title": "Jabatan / Keterangan",
  "photo": "https://cdn.example.com/photo.jpg",
  "quote": "Isi testimoni...",
  "order": 3,
  "isActive": true
}
```

**Response (201):**
```json
{
  "message": "Testimonial berhasil ditambahkan",
  "data": { "id": "tsm_009", "name": "Nama Tokoh", "created_at": "2026-03-01T10:00:00Z" }
}
```

### 4.4 Update Testimonial

```
PUT /api/admin/testimonials/:id
```

**Response:**
```json
{ "message": "Testimonial berhasil diperbarui", "data": { "..." } }
```

### 4.5 Delete Testimonial

```
DELETE /api/admin/testimonials/:id
```

**Response:**
```json
{ "message": "Testimonial berhasil dihapus" }
```

---

## 5. Donasi Management

Mengelola informasi donasi (bank, QRIS, logistik, contact person).

### 5.1 Get Donasi Config

```
GET /api/admin/donations/config
```

**Response:**
```json
{
  "data": {
    "money_donation": {
      "banks": [
        {
          "id": "bank_muamalat",
          "bank_name": "Bank Muamalat",
          "account_number": "5350007800",
          "account_name": "Masjid Kampus UGM",
          "logo": "https://cdn.example.com/banks/muamalat.png",
          "is_active": true
        }
      ],
      "qris": {
        "label": "QRIS",
        "image": "https://cdn.example.com/qris/qris.png",
        "description": "Scan untuk donasi langsung"
      }
    },
    "logistic_donation": {
      "drop_point": {
        "name": "Sekretariat Jama'ah Shalahuddin",
        "address": "Masjid Kampus UGM, Bulaksumur, Yogyakarta",
        "maps": {
          "latitude": -7.772065,
          "longitude": 110.377823,
          "google_maps_url": "https://maps.google.com/?q=-7.772065,110.377823"
        }
      },
      "needed_items": ["Bahan makanan", "Peralatan masak"],
      "instructions": ["Hubungi panitia..."]
    },
    "contact_persons": [
      { "id": "cp_001", "role": "Admin", "name": "Ahmad Fauzi", "phone": "+62-812-3456-7890" }
    ]
  }
}
```

### 5.2 Update Donasi Config

```
PUT /api/admin/donations/config
```

**Request Body:**
```json
{
  "money_donation": {
    "qris": { "label": "QRIS", "image": "https://...", "description": "Scan untuk donasi" }
  },
  "logistic_donation": {
    "drop_point": { "name": "Sekretariat", "address": "Jl...", "latitude": -7.77, "longitude": 110.37 },
    "needed_items": ["Bahan makanan", "Peralatan masak"],
    "instructions": ["Hubungi panitia..."]
  },
  "contact_persons": [
    { "role": "Admin", "name": "Ahmad Fauzi", "phone": "+62-812-3456-7890" }
  ]
}
```

**Response:**
```json
{ "message": "Konfigurasi donasi berhasil diperbarui", "data": { "..." } }
```

### 5.3 Bank — CRUD

#### List Bank

```
GET /api/admin/donations/banks
```

#### Create Bank

```
POST /api/admin/donations/banks
```

**Request Body:**
```json
{
  "bankName": "Bank Syariah Indonesia",
  "accountNumber": "7191219494",
  "accountName": "Masjid Kampus UGM",
  "logo": "https://cdn.example.com/logo.png",
  "isActive": true
}
```

**Response (201):**
```json
{ "message": "Bank berhasil ditambahkan", "data": { "id": "bank_xyz", "..." } }
```

#### Update Bank

```
PUT /api/admin/donations/banks/:id
```

**Response:**
```json
{ "message": "Bank berhasil diperbarui", "data": { "..." } }
```

#### Delete Bank

```
DELETE /api/admin/donations/banks/:id
```

**Response:**
```json
{ "message": "Bank berhasil dihapus" }
```

### 5.4 Contact Person — CRUD

#### List Contact Person

```
GET /api/admin/donations/contacts
```

#### Create Contact Person

```
POST /api/admin/donations/contacts
```

**Request Body:**
```json
{ "role": "Sekretaris", "name": "Siti Aminah", "phone": "+62-813-9876-5432" }
```

**Response (201):**
```json
{ "message": "Contact person berhasil ditambahkan", "data": { "id": "cp_002", "..." } }
```

#### Update Contact Person

```
PUT /api/admin/donations/contacts/:id
```

**Response:**
```json
{ "message": "Contact person berhasil diperbarui", "data": { "..." } }
```

#### Delete Contact Person

```
DELETE /api/admin/donations/contacts/:id
```

**Response:**
```json
{ "message": "Contact person berhasil dihapus" }
```

---

## 6. Kajian / Event Management

CRUD untuk mengelola kajian (Mimbar Subuh, Samudra, RPL).

### 6.1 List Event

```
GET /api/admin/events?type=all&week=1&status=all&page=1&limit=10&search=
```

| Parameter | Type   | Default | Keterangan                                                 |
|-----------|--------|---------|-------------------------------------------------------------|
| `type`    | string | `all`   | Opsi: `mimbar_subuh`, `samudra`, `rpl`, `all`               |
| `week`    | int    | —       | Pekan Ramadhan                                               |
| `status`  | string | `all`   | Opsi: `upcoming`, `ongoing`, `completed`, `cancelled`, `all` |
| `page`    | int    | `1`     | Halaman                                                      |
| `limit`   | int    | `10`    | Jumlah per halaman                                           |
| `search`  | string | —       | Cari judul/nama ustadz                                       |

**Response:**
```json
{
  "data": [
    {
      "id": "evt_101",
      "title": "Fiqih Puasa Mahasiswa",
      "type": "mimbar_subuh",
      "type_label": "Mimbar Subuh",
      "speaker": { "name": "Ust. Fulan", "role": "Dosen", "photo": "https://..." },
      "schedule": { "date": "2026-03-12", "day_name": "Senin", "start_time": "05:00", "end_time": "06:00" },
      "location": { "name": "Masjid Kampus UGM", "address": "Jl. Olahraga", "map_url": "https://..." },
      "poster": "https://...",
      "description": "Kajian rutin ba'da subuh...",
      "status": "upcoming",
      "created_at": "2026-03-01T10:00:00Z"
    }
  ],
  "pagination": { "..." }
}
```

### 6.2 Detail Event

```
GET /api/admin/events/:id
```

**Response:** Same as list item + `updated_at`.

### 6.3 Create Event

```
POST /api/admin/events
```

**Request Body:**
```json
{
  "title": "Judul Kajian Baru",
  "type": "mimbar_subuh",
  "speaker": { "name": "Ust. Fulan", "role": "Dosen", "photo": "https://..." },
  "schedule": { "date": "2026-03-15", "start_time": "05:00", "end_time": "06:00" },
  "location": { "name": "Masjid Kampus UGM", "address": "Jl. Olahraga", "map_url": "https://..." },
  "poster": "https://...",
  "description": "Deskripsi kajian...",
  "status": "upcoming"
}
```

**Response (201):**
```json
{
  "message": "Event berhasil dibuat",
  "data": { "id": "evt_150", "title": "Judul Kajian Baru", "type": "mimbar_subuh", "status": "upcoming", "created_at": "2026-03-10T10:00:00Z" }
}
```

### 6.4 Update Event

```
PUT /api/admin/events/:id
```

**Response:**
```json
{ "message": "Event berhasil diperbarui", "data": { "..." } }
```

### 6.5 Delete Event

```
DELETE /api/admin/events/:id
```

**Response:**
```json
{ "message": "Event berhasil dihapus" }
```

---

## 7. Takjil & Sahur (Meal) Management

CRUD untuk mengelola jadwal dan menu takjil (buka puasa) serta sahur.

### 7.1 List Meal

```
GET /api/admin/meals?type=all&date=2026-03-12&week=1&page=1&limit=10
```

| Parameter | Type   | Default | Keterangan                       |
|-----------|--------|---------|----------------------------------|
| `type`    | string | `all`   | Opsi: `takjil`, `sahur`, `all`   |
| `date`    | string | —       | Format: `YYYY-MM-DD`            |
| `week`    | int    | —       | Pekan Ramadhan                   |
| `page`    | int    | `1`     | Halaman                          |
| `limit`   | int    | `10`    | Jumlah per halaman               |

**Response:**
```json
{
  "data": [
    {
      "id": "meal_001",
      "type": "takjil",
      "type_label": "Takjil (Buka Puasa)",
      "date": "2026-03-12",
      "day_name": "Senin",
      "week": 1,
      "menu": [
        { "name": "Nasi Kotak", "quantity": 500, "description": "Nasi + Ayam Goreng + Sayur" },
        { "name": "Kolak Pisang", "quantity": 500, "description": "Kolak pisang ubi" }
      ],
      "total_portions": 500,
      "distribution": { "location": "Masjid Kampus UGM", "start_time": "17:30", "end_time": "18:00" },
      "status": "scheduled",
      "notes": "Disponsori oleh Donatur A",
      "created_at": "2026-03-05T10:00:00Z"
    }
  ],
  "pagination": { "..." }
}
```

### 7.2 Detail Meal

```
GET /api/admin/meals/:id
```

**Response:** Same as list item + `updated_at`.

### 7.3 Create Meal

```
POST /api/admin/meals
```

**Request Body:**
```json
{
  "type": "takjil",
  "date": "2026-03-14",
  "week": 2,
  "menu": [
    { "name": "Nasi Kotak", "quantity": 500, "description": "Nasi + Rendang" },
    { "name": "Es Buah", "quantity": 500, "description": "Es buah segar" }
  ],
  "total_portions": 500,
  "distribution": { "location": "Masjid Kampus UGM", "start_time": "17:30", "end_time": "18:00" },
  "status": "scheduled",
  "notes": "Disponsori oleh Donatur B"
}
```

**Response (201):**
```json
{
  "message": "Jadwal meal berhasil dibuat",
  "data": { "id": "meal_061", "type": "takjil", "date": "2026-03-14", "status": "scheduled", "created_at": "2026-03-10T10:00:00Z" }
}
```

### 7.4 Update Meal

```
PUT /api/admin/meals/:id
```

**Response:**
```json
{ "message": "Jadwal meal berhasil diperbarui", "data": { "..." } }
```

### 7.5 Delete Meal

```
DELETE /api/admin/meals/:id
```

**Response:**
```json
{ "message": "Jadwal meal berhasil dihapus" }
```

---

## 8. Error Response Format

Semua endpoint menggunakan format error yang konsisten.

### 401 Unauthorized

```json
{ "message": "Token tidak valid atau sudah kedaluwarsa" }
```

### 404 Not Found

```json
{ "message": "Resource tidak ditemukan" }
```

### 400 Validation Error

```json
{
  "message": "Validation error",
  "errors": [
    { "field": "title", "message": "Title wajib diisi" },
    { "field": "type", "message": "Type tidak valid" }
  ]
}
```

### 500 Internal Server Error

```json
{ "message": "Internal server error" }
```

---

## Arsitektur Project

```
src/
├── controllers/     # Handle HTTP request/response
├── services/        # Business logic
├── repositories/    # Database queries (Prisma)
├── routes/          # Express route definitions
├── validators/      # Zod request validation schemas
├── types/           # TypeScript interfaces & DTOs
├── middlewares/      # Error handling, validation
├── utils/           # Helpers (pagination, response, slug, id generator)
├── exceptions/      # Custom error classes
└── config/          # App & database config
```

### Alur Request

```
Route → Validator (Zod) → Controller → Service → Repository → Prisma → PostgreSQL
```

---

## Setup & Run

```bash
# 1. Clone & install
npm install

# 2. Setup .env
DATABASE_URL=postgresql://user:password@localhost:5432/rdk_2026

# 3. Migrate database
npx prisma migrate deploy

# 4. Run (development)
npx tsx watch src/server.ts

# 5. Run (Docker)
docker-compose up --build
```

Server berjalan di `http://localhost:3000`.
