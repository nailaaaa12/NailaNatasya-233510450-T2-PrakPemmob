# Jadwal Kuliah App (React Native - Expo)

Project tugas praktikum "Handling Lists & Data Rendering" — Pemrograman Mobile.

## Struktur Project

```
JadwalKuliahApp/
├── App.js
├── package.json
├── data/
│   └── data.js              # semua data statis (hardcode)
├── navigation/
│   └── AppNavigator.js      # bottom tab navigator antar 3 halaman
└── screens/
    ├── RingkasanScreen.js   # A. .map() -> ringkasan mata kuliah
    ├── PertemuanScreen.js   # B. FlatList -> daftar pertemuan (10+ item)
    └── JadwalScreen.js      # C. SectionList -> jadwal per hari
```

## Mapping ke Requirement Tugas

| Requirement | File | Keterangan |
|---|---|---|
| Halaman ringkasan matkul, `.map()`, key unik | `screens/RingkasanScreen.js` | render `mataKuliahList.map(...)`, key = `mk.id` |
| Halaman daftar pertemuan, FlatList, min. 10 item | `screens/PertemuanScreen.js` | data `pertemuanList` berisi 12 item |
| `keyExtractor` | `PertemuanScreen.js` | `keyExtractor={(item) => item.id}` |
| `ItemSeparatorComponent` | `PertemuanScreen.js` | garis pemisah antar item |
| `ListHeaderComponent` | `PertemuanScreen.js` | judul + total pertemuan |
| `ListEmptyComponent` | `PertemuanScreen.js` | teks "Belum ada data pertemuan" jika data `[]` |
| Halaman jadwal per hari, SectionList, header beda gaya | `screens/JadwalScreen.js` | `jadwalPerHari` dikelompokkan per hari, `renderSectionHeader` punya background & font berbeda |
| Data dari array statis (hardcode) | `data/data.js` | semua 3 halaman import dari sini, tidak ada fetch API |

## Langkah-Langkah Menjalankan Project

### 1. Pastikan sudah terinstall
- Node.js (LTS, misal v18/20)
- Expo CLI (tidak perlu install global, cukup pakai `npx`)
- Aplikasi **Expo Go** di HP (Android/iOS) untuk preview, ATAU emulator Android Studio / simulator iOS

### 2. Buat project Expo baru (kalau mulai dari kosong)
```bash
npx create-expo-app JadwalKuliahApp
cd JadwalKuliahApp
```

### 3. Salin semua file dari folder ini
Timpa/copy isi `App.js`, lalu tambahkan folder `data/`, `navigation/`, `screens/` sesuai struktur di atas ke dalam project Expo kamu.

### 4. Install dependency navigasi
```bash
npx expo install @react-navigation/native @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
```
(Dependency lain seperti `expo`, `react`, `react-native` sudah otomatis ada dari `create-expo-app`.)

### 5. Jalankan project
```bash
npx expo start
```
Lalu scan QR code dengan aplikasi **Expo Go**, atau tekan `a` untuk membuka di emulator Android, `i` untuk simulator iOS.

### 6. Testing tiap fitur
- Tab **"Jadwal Kuliah"** → cek ringkasan mata kuliah (hasil `.map()`)
- Tab **"Daftar Pertemuan"** → scroll list, perhatikan header di atas (`ListHeaderComponent`) dan separator antar item
  - Untuk mengetes `ListEmptyComponent`, sementara ubah di `PertemuanScreen.js`:
    ```js
    const DATA = []; // ganti dari pertemuanList ke array kosong
    ```
- Tab **"Jadwal Mingguan"** → cek header hari (Senin, Selasa, Rabu) yang stylenya beda (background abu-abu, bold, uppercase) dibanding card jadwal biasa

### 7. Push ke GitHub (untuk pengumpulan)
```bash
git init
git add .
git commit -m "Tugas Praktikum: Handling Lists & Data Rendering"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```
Lalu submit link repository sesuai ketentuan pengumpulan.

## Catatan
- Semua data 100% statis/hardcode di `data/data.js`, sesuai ketentuan IV.4 — tidak ada pemanggilan API.
- Tampilan dibuat simpel/netral (mirip mockup di soal) agar fokus penilaian ke logika rendering list, bukan ke styling. Kamu bebas mempercantik tampilan (warna, font, ikon) sesuai selera asal fungsi-fungsi wajib tetap jalan.
