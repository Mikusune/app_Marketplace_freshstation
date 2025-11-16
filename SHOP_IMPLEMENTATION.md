# Fresh Station Marketplace - Shop Screen Implementation

## 📋 Ringkasan Implementasi

Halaman Shop telah diperbarui dengan fitur-fitur berikut:

### 1. **Shop Header dengan Logo** (`components/shop-header.tsx`)
- Menampilkan logo dari: `http://localhost:8080/assets/assets_dashboard/images/logo.svg`
- Menampilkan informasi lokasi dengan icon
- Support dark/light mode

### 2. **Search Bar** (`components/search-bar.tsx`)
- Input untuk mencari produk
- Icon search yang responsif
- Support placeholder custom

### 3. **Banner Carousel** (`components/banner-carousel.tsx`)
- Carousel otomatis dengan 3 banner:
  - `http://192.168.1.3:8080/assets/assets_dashboard/images/banner-1.png`
  - `http://192.168.1.3:8080/assets/assets_dashboard/images/banner-2.png`
  - `http://192.168.1.3:8080/assets/assets_dashboard/images/banner-3.png`
- Indikator dots untuk menunjukkan posisi banner
- Paging enabled untuk smooth scrolling

### 4. **Offer Card** (`components/offer-card.tsx`)
- Menampilkan kartu produk dengan:
  - Gambar produk dengan error handling
  - Nama dan deskripsi produk
  - Harga dengan format Rupiah
  - Tombol "Tambah" dengan icon
- Placeholder image saat gagal loading
- Support dark/light mode

### 5. **Offer Section** (`components/offer-section.tsx`)
- Container untuk menampilkan koleksi produk
- Header dengan judul dan "Lihat Semua"
- Horizontal scrollable list
- Callback untuk event "See All"

### 6. **Robust Image** (`components/robust-image.tsx`)
- Komponen image yang robust dengan:
  - Loading indicator
  - Error handling dengan fallback
  - Support transition animasi
- Menggunakan expo-image untuk performa optimal

## 🔧 URL Configuration

### API Server
```
Base URL: http://localhost:8080
```

### Asset URLs
```
Logo:
http://localhost:8080/assets/assets_dashboard/images/logo.svg

Banners (gunakan IP lokal jika perlu):
http://192.168.1.3:8080/assets/assets_dashboard/images/banner-1.png
http://192.168.1.3:8080/assets/assets_dashboard/images/banner-2.png
http://192.168.1.3:8080/assets/assets_dashboard/images/banner-3.png

Product Images:
http://localhost:8080/assets/uploads/{filename}
```

## 📝 Data Structure

### OfferItem Interface
```typescript
interface OfferItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}
```

### Exclusive Offer & Best Selling Data
Data disimpan di: `constants/offers-data.ts`

## 🎨 Color Scheme

- Primary Green: `#10B981`
- Dark Background: `#1F2937`
- Light Background: `#FFFFFF`
- Border Color: `#DDD`
- Placeholder: `#F3F4F6`

## 🚀 Cara Menggunakan

### 1. Pastikan API Server Berjalan
```bash
# Server CI4 harus berjalan di http://localhost:8080
```

### 2. Update Banner URLs jika Diperlukan
Edit `components/banner-carousel.tsx`:
```typescript
const banners: Banner[] = [
  {
    id: '1',
    image: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-1.png',
  },
  // ... tambahkan banner lainnya
];
```

### 3. Jalankan Aplikasi
```bash
npm start
```

## 🔍 Troubleshooting

### Gambar Tidak Tampil
1. Pastikan API server dapat diakses dari device
2. Check console untuk error messages
3. Gunakan `http://localhost:8080` untuk localhost testing
4. Gunakan IP address untuk device testing (e.g., `http://192.168.1.3:8080`)

### CORS Error
- Pastikan backend CI4 sudah konfigurasi CORS dengan benar
- Tambahkan headers di middleware jika diperlukan

### Logo/Banner Tidak Tampil
- Verifikasi URL asset di CI4
- Check file permissions di folder assets

## 📚 File Structure

```
components/
├── shop-header.tsx          # Header dengan logo
├── search-bar.tsx           # Search input
├── banner-carousel.tsx      # Banner carousel
├── offer-card.tsx           # Kartu produk
├── offer-section.tsx        # Koleksi produk
└── robust-image.tsx         # Image dengan error handling

constants/
└── offers-data.ts           # Data produk

app/(tabs)/
└── shop.tsx                 # Main shop screen
```

## ✨ Features

- ✅ Responsive design
- ✅ Dark/Light mode support
- ✅ Smooth animations
- ✅ Error handling
- ✅ Loading states
- ✅ Pull-to-refresh
- ✅ Horizontal scrollable lists
- ✅ Banner carousel dengan dots indicator

## 🎯 Next Steps

1. Integrasikan dengan real API untuk fetch produk dinamis
2. Tambahkan product detail page
3. Implementasi shopping cart functionality
4. Tambahkan user authentication
5. Implementasi wishlist/favorites
