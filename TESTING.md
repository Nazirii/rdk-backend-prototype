# Testing & Seeding Guide

## 1. Seed Dummy Data

Menambahkan 7 artikel dummy ke database:

```bash
npm run seed:articles
```

## 2. Menjalankan Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## 3. Test Semua API Endpoints

Setelah server jalan, buka terminal baru dan jalankan:

```bash
npm run test:api
```

Atau langsung:

```bash
powershell -ExecutionPolicy Bypass -File scripts/test-api.ps1
```

## Hasil Test

Script akan menampilkan:
- ✅ Request yang sukses (hijau)
- ❌ Request yang error (merah) beserta pesan errornya
- 📊 Summary total success/failed

## Manual Testing dengan cURL

### GET All Articles
```bash
curl "http://localhost:3000/api/admin/articles?page=1&limit=10"
```

### GET Article by ID
```bash
curl "http://localhost:3000/api/admin/articles/art_xxxxx"
```

### POST Create Article
```bash
curl -X POST "http://localhost:3000/api/admin/articles" ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Artikel Baru\",\"content\":\"<p>Konten</p>\",\"category\":\"test\",\"week\":1,\"authorName\":\"Admin\"}"
```

### PUT Update Article
```bash
curl -X PUT "http://localhost:3000/api/admin/articles/art_xxxxx" ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Artikel Updated\",\"status\":\"published\"}"
```

### DELETE Article
```bash
curl -X DELETE "http://localhost:3000/api/admin/articles/art_xxxxx"
```

## Filter & Search

```bash
# Filter by category
curl "http://localhost:3000/api/admin/articles?category=renungan"

# Filter by status
curl "http://localhost:3000/api/admin/articles?status=published"

# Search
curl "http://localhost:3000/api/admin/articles?search=ramadhan"

# Kombinasi
curl "http://localhost:3000/api/admin/articles?category=samudra&status=published&page=1&limit=5"
```
