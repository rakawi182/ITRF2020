# ITRF2020-u2025 Velocity & Coordinate Drift Estimator

Jolotundo Research Observatory · Geodesy

Aplikasi satu berkas HTML (±2,2 MB, tanpa server, tanpa permintaan jaringan) untuk dua hal:

1. **Kecepatan lokal** di sebuah titik (E, N, U dalam mm/th) dari interpolasi stasiun GNSS ITRF2020-u2025.
2. **Drift koordinat linear** antara dua epoch (cm), termasuk selisih kerangka ITRF2008 → ITRF2020.

Selain itu ada pembanding model lempeng, geometri lempeng PB2002, peta lempeng interaktif, dan peta kecepatan Asia Tenggara bergaya jurnal. Semua data tertanam di dalam berkas, sehingga aplikasi berjalan penuh offline setelah dibuka sekali.

Alamat: `https://rakawi182.github.io/ITRF2020/`

---

## Cara pakai

**Input**
- Latitude (°, N+), Longitude (°, E+). Bawaan: -7.616, 112.620.
- Start epoch dan End epoch (tahun desimal). Bawaan: 2012.0 dan tanggal hari ini.
- Plate model and plate: *Auto-detect from coordinates (PB2002)*, atau pilih manual (lihat tabel model di bawah).
- Opsi: *Include BIG INA-CORS (SRGI2013)* dan *Add ORB to PMM*.
- Tombol: **Compute**, **Penanggungan** (mengisi koordinat -7.616, 112.620), **Use my location** (geolokasi perangkat), dan klik/ketuk peta untuk menaruh probe lalu **Use this location**.

**Output**
- Interpolated velocity: East, North, Up, dan Horizontal (+ azimut).
- Drift: ΔEast, ΔNorth, Total horizontal (cm), azimut, dan *Indicative spread (1σ)*; plus selisih ITRF2008 − ITRF2020 (mm).
- Kartu PMM: kecepatan model lempeng di titik, dan residual stasiun − PMM (tabel Obs/PMM/Δ per stasiun).
- Plate geometry (PB2002): lempeng di titik, batas terdekat beserta tipenya, dan jarak ke batas (km), dengan peringatan bila kurang dari 100 km.
- **ITRF2020 coordinates, XYZ (GRS80)**: koordinat Cartesian titik pada epoch awal dan akhir (tinggi elipsoid h dapat diisi; kecepatan interpolasi), beserta φ, λ, h. Untuk stasiun SSC (terdekat atau ID pilihan): X(t) = X(t₀) + V·(t − t₀) + PSD + musiman (CM) pada epoch yang dipilih, tabel stasiun yang dipakai, **Copy XYZ report** dan **Download CSV** (`itrf2020_xyz.csv`). Di layar sempit tabel tampil bertumpuk.
- Plate map: peta kanvas interaktif (geser, zoom, pinch, hover/tap untuk detail).
- Stations considered: tabel stasiun (jarak, vE, vN, vU, bobot, status used/rejected/skipped) dan diagram geometri azimuthal equidistant dengan vektor kecepatan.
- Calculation trace: jejak perhitungan lengkap.
- **Copy report** (teks ke clipboard) dan **Download CSV** (`itrf2020_stations.csv`).
- Southeast Asia velocity map: peta gaya jurnal dengan acuan Sunda (Simons et al. 2007), Sunda NNR-MORVEL56, atau absolut ITRF2020; batas wilayah dapat diatur, ada relief, gempa USGS (M ≥ 5, 2000–2026), zona sesar utama USGS, skala panah; ekspor **SVG** dan **PNG**.

## Metode singkat

| Langkah | Rincian |
|---|---|
| Sumber kecepatan | ITRF2020-u2025 GNSS SSC (1.364 stasiun unik; posisi epoch 2020.0, kecepatan linear). Kecepatan Cartesian diputar ke ENU pada koordinat geodetik GRS80. |
| Pemilihan stasiun | Sampai 5 stasiun terdekat, masing-masing minimal 5 km dari stasiun yang sudah terpilih. |
| Penolakan | Stasiun ditolak bila kecepatan horizontalnya beda lebih dari 10 mm/th dari median himpunan terpilih (kemungkinan lempeng lain). |
| Interpolasi | Rata-rata berbobot 1/d² (d minimal 1 km); bobot wᵢ = 1/max(dᵢ, 1 km)². |
| Drift | Linear murni: kecepatan × Δt. |
| Spread | Simpangan baku kecepatan stasiun berbobot jarak × Δt. Indikator heterogenitas lokal, **bukan** ketidakpastian formal. |
| ITRF2008 → ITRF2020 | Transformasi 14 parameter pada epoch 2015.0 (T = 0,2; 1,0; 3,3 mm; D = −0,29 ppb; laju 0,0; −0,1; 0,1 mm/th; 0,03 ppb/th; rotasi nol). SRGI2013 setara ITRF2008 epoch 2012.0. |
| BIG INA-CORS | 18 stasiun Jawa Timur, SRGI2013 epoch 2021.0 (berbasis ITRF2014/IGb14; realisasi awal epoch 2012.0 berbasis ITRF2008), kecepatan dibulatkan 1 mm/th, dicampur apa adanya. Selisih ITRF2014 − ITRF2020 (±1–3 mm, maks. 0,2 mm/th) lebih kecil dari presisi itu dan tidak dikoreksi. Matikan opsi untuk solusi ITRF2020 murni. |
| Koordinat XYZ | Titik: (φ, λ, h) → XYZ elipsoid GRS80, kecepatan interpolasi ditambahkan hingga epoch akhir; suku PSD dan musiman tidak diinterpolasi. Stasiun: model IERS ITRS Center dengan t₀ = 2020.0 dari berkas SSC ITRF2020-u2025. CORS BIG tidak termasuk ITRF2020 sehingga tidak tersedia di panel ini. |

### Model lempeng (71 pilihan di dropdown)

| Kelompok | Isi |
|---|---|
| Automatic | Deteksi lempeng dari koordinat (poligon PB2002) |
| ITRF2020-PMM (Altamimi et al., 2023) | 13 lempeng rigid, V = ω×X + Ṫ, dengan Origin Rate Bias Ṫ = (0,37; 0,35; 0,74) mm/th untuk menyesuaikan ITRF2020. Hanya komponen horizontal yang bermakna. |
| Literature pole (bukan produk ITRF2020) | SUND, kutub Simons et al. (2007): 49,0°N, 94,2°W, 0,336 °/Ma CCW, ITRF2000, data 1994–2004. ORB tidak diterapkan. |
| NNR-MORVEL56 (Argus et al., 2011), lempeng MORVEL | Tabel 1–2 |
| NNR-MORVEL56, lempeng kecil Bird (2003) | Tabel 1–2 |

## Batasan penting

- Drift hanya linear. Tidak mencakup deformasi pascagempa, sinyal musiman, offset koseismik, atau perilaku kerak non-linear.
- Model lempeng rigid dimaksudkan untuk titik minimal 100 km dari batas lempeng.
- Garis pantai disederhanakan (±1 km, presisi 0,01°): hanya alat bantu visual, jangan dipakai untuk menentukan daratan/lautan atau jarak ke pantai.
- Kutub Simons berbasis ITRF2000 sedangkan kecepatan ITRF2020 tidak, sehingga selisih 1–2 mm/th dari Gambar 6 makalah itu wajar.
- Posisi dan jarak batas PB2002 dibulatkan ke 0,01° (±1 km). Tipe batas adalah kelas PB2002 pada segmen batas terdekat dan bisa berubah di sepanjang batas.

## Sumber data dan atribusi

- ITRF2020-PMM, Tabel 1–2: Altamimi et al. (2023), *GRL* 50, e2023GL106373
- NNR-MORVEL56, Tabel 1–2: Argus, Gordon & DeMets (2011)
- ITRF2020-u2025 GNSS SSC (1.364 stasiun unik)
- BIG INA-CORS Jawa Timur, SRGI2013 epoch 2021.0 (18 stasiun)
- Posisi, PSD, dan suku musiman XYZ: ITRF2020-u2025 (IERS ITRS Center, IGN)
- Poligon dan batas lempeng PB2002: Bird (2003), *Geochem. Geophys. Geosyst.* 4(3), 1027; GeoJSON oleh Hugo Ahlenius / Nordpil, Open Data Commons Attribution License v1.0
- Garis pantai: Natural Earth 10m (domain publik)
- Relief: NOAA ETOPO 2022 (60 arc-second)
- Zona sesar utama dan gempa (USGS ComCat, M ≥ 5, 2000–2026): USGS
- Dibangun 2026-12-20

---

## Berkas repo

| Berkas | Fungsi |
|---|---|
| `index.html` | Aplikasi (kode dan seluruh data tertanam) |
| `sw.js` | Service worker, cache offline |
| `manifest.webmanifest` | Nama, warna, ikon PWA |
| `icons/` | Ikon 192, 512, maskable, apple-touch, favicon |

## Pemasangan sebagai PWA

1. Unggah semua berkas di atas ke root repo.
2. Aktifkan GitHub Pages (Settings → Pages → branch utama, folder root).
3. Buka alamat di Chrome Android, lalu menu ⋮ → "Instal aplikasi".
4. Buka sekali saat online; setelah itu bisa dipakai offline. Tombol *Use my location* tetap butuh izin lokasi.

## Cache di domain bersama

Domain `rakawi182.github.io` dipakai banyak PWA yang berbagi cache, localStorage, dan IndexedDB.

- Prefix cache aplikasi ini: **`itrf2020-`**, terdaftar di `PREFIXES.md`.
- `sw.js` hanya membuat, membaca, dan menghapus cache berawalan `itrf2020-`; cache aplikasi lain tidak disentuh.
- Aplikasi ini tidak memakai localStorage maupun IndexedDB. Bila kelak dipakai, gunakan awalan `itrf_` dan catat di `PREFIXES.md`.
- Aturan prefix: huruf kecil, diakhiri `-`, unik, dan tidak menjadi awalan atau diawali prefix lain. Periksa dengan `node cek-prefix.js PREFIXES.md .` dari repo pusat daftar prefix.

## Merilis pembaruan

- Hanya `index.html` yang berubah: cukup unggah. Versi baru diambil di latar belakang dan dipakai pada pembukaan berikutnya.
- Berkas lain berubah: naikkan `VERSION_NUM` di blok KONFIGURASI `sw.js`.
