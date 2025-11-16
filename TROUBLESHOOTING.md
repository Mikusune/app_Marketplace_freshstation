# Troubleshooting Guide - Fresh Station Marketplace

## 🖼️ Gambar Produk Tidak Tampil

### Penyebab Umum:

1. **API Server Tidak Berjalan**
   - Pastikan server CI4 berjalan di `http://localhost:8080`
   - Check status: `http://localhost:8080/api/products`

2. **URL Banner Salah**
   - Banner menggunakan IP lokal: `http://192.168.1.3:8080`
   - Ubah sesuai IP network Anda di `components/banner-carousel.tsx`
   - Untuk localhost: ganti dengan `http://localhost:8080`

3. **Asset Belum Terupload**
   - Pastikan folder `/assets/uploads/` ada di server
   - Pastikan folder `/assets/assets_dashboard/images/` ada di server
   - Check file permissions (chmod 755)

### Solusi:

#### Untuk Gambar Produk:
```typescript
// File: constants/offers-data.ts
// Pastikan URL gambar sudah benar dari API CI4
image: 'http://localhost:8080/assets/uploads/1743730319_f81201622943133ff00c.jpg'
```

#### Untuk Banner:
```typescript
// File: components/banner-carousel.tsx
const banners: Banner[] = [
  {
    id: '1',
    // Ganti IP sesuai jaringan Anda
    image: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-1.png',
  },
];
```

#### Untuk Logo:
```typescript
// File: components/shop-header.tsx
<Image
  source={{ uri: 'http://localhost:8080/assets/assets_dashboard/images/logo.svg' }}
  // ...
/>
```

---

## 🔗 Network Configuration

### Testing di Localhost:
```javascript
// Gunakan http://localhost:8080 untuk device yang sama
const API_URL = 'http://localhost:8080';
```

### Testing di Physical Device/Emulator:
```javascript
// Gunakan IP address machine Anda
// Cari IP: ipconfig (Windows) atau ifconfig (Mac/Linux)
const API_URL = 'http://192.168.1.3:8080'; // Ganti dengan IP Anda

// Di banner-carousel.tsx
image: 'http://192.168.1.3:8080/assets/assets_dashboard/images/banner-1.png'
```

---

## 🐛 Debug Mode

### Enable Console Logs:
```typescript
// File: constants/config.ts
export const CONFIG = {
  DEBUG: true, // Set ke true untuk debug
  // ...
};
```

### Check Network Tab:
- Di Expo DevTools, buka Network tab
- Monitor HTTP requests ke API
- Check response status dan headers

### Verify URLs:
```bash
# Test endpoint di browser/curl
curl http://localhost:8080/api/products
curl http://localhost:8080/assets/assets_dashboard/images/logo.svg

# Test di device:
# Ganti localhost dengan IP address Anda
curl http://192.168.1.3:8080/api/products
```

---

## 📱 Platform-Specific Issues

### iOS:
- Info.plist might need NSBonjourServices configuration
- Check App Transport Security settings

### Android:
- Ensure cleartext traffic is allowed in network security config
- Add to `android:usesCleartextTraffic="true"` if using HTTP

---

## 🔧 Quick Fixes

### Fix 1: Fallback Placeholder
Gambar akan otomatis menampilkan placeholder jika gagal:
```typescript
// Di offer-card.tsx
<View style={styles.placeholderImage}>
  <Ionicons name="image-outline" size={40} color="#9CA3AF" />
</View>
```

### Fix 2: Reset Config
Buka file config dan update:
```typescript
// constants/config.ts
export const CONFIG = {
  API_BASE_URL: 'http://192.168.1.3:8080/api', // Update IP
  DASHBOARD_ASSETS_URL: 'http://192.168.1.3:8080/assets/assets_dashboard/images',
  // ...
};
```

### Fix 3: Test Image URL Directly
```typescript
// Di browser atau Postman
GET http://192.168.1.3:8080/assets/uploads/1743730319_f81201622943133ff00c.jpg
```

---

## 📝 Checklist

- [ ] API server CI4 berjalan
- [ ] Folder `/assets/uploads/` ada dan berisi gambar produk
- [ ] Folder `/assets/assets_dashboard/images/` ada dan berisi banner + logo
- [ ] Banner URL menggunakan IP lokal yang benar
- [ ] Gambar produk URL benar dari API
- [ ] Network permissions OK di Android/iOS
- [ ] Console tidak menampilkan error

---

## 💡 Tips

1. **Gunakan Static URLs untuk Testing:**
   ```typescript
   // Contoh URL yang valid
   image: 'http://192.168.1.3:8080/assets/uploads/product.jpg'
   ```

2. **Test Endpoint Dulu:**
   - Buka di browser dulu sebelum masukkan ke app
   - Pastikan bisa diakses dari device

3. **Check File Size:**
   - Pastikan gambar tidak terlalu besar
   - Rekomendasi: < 500KB per gambar

4. **Use Consistent URLs:**
   - Jangan mix localhost dan IP address
   - Pilih salah satu dan consistent

---

## 📞 Contact & Support

Jika masih ada masalah:
1. Check console error messages
2. Verify network connectivity
3. Check API response status
4. Verify file paths dan permissions
