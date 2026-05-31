# SolePath

> **Every step tells a story.**

E-commerce sepatu urban casual hingga semi-formal. Dibangun dengan Astro + Tailwind CSS untuk frontend, dengan data yang dikelola via MariaDB melalui HeidiSQL.

---

## Daftar Isi

1. [Gambaran Umum](#gambaran-umum)
2. [Tech Stack](#tech-stack)
3. [Struktur Folder](#struktur-folder)
4. [Prasyarat](#prasyarat)
5. [Instalasi](#instalasi)
6. [Konfigurasi Environment](#konfigurasi-environment)
7. [Setup Database](#setup-database)
8. [Menjalankan Project](#menjalankan-project)
9. [Fitur Utama](#fitur-utama)
10. [Halaman & Routes](#halaman--routes)
11. [Arsitektur Data](#arsitektur-data)
12. [API & Store](#api--store)
13. [Komponen](#komponen)
14. [Desain & Styling](#desain--styling)
15. [Simulasi Pembayaran](#simulasi-pembayaran)
16. [Order Tracking](#order-tracking)
17. [Build & Deploy](#build--deploy)
18. [Troubleshooting](#troubleshooting)

---

## Gambaran Umum

SolePath adalah platform e-commerce fiktif yang menjual sepatu urban casual hingga semi-formal. Project ini dibuat sebagai demonstrasi full-stack storefront dengan tiga fitur inti:

- **Katalog Produk** — filter berdasarkan kategori, ukuran, dan harga
- **Keranjang & Checkout** — form alamat lengkap dan simulasi pembayaran multi-metode
- **Order Tracking** — timeline status pesanan yang bisa diupdate manual

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Frontend Framework | [Astro](https://astro.build) v4+ |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 + CSS Custom Properties |
| Database | MariaDB (dikelola via [HeidiSQL](https://www.heidisql.com)) |
| State Management | `localStorage` + custom cart store |
| Font | Playfair Display · DM Sans (Google Fonts) |
| Package Manager | npm |
| Runtime | Node.js 18+ |

---

## Struktur Folder

```
solepath/
├── public/
│   └── images/
│       ├── products/
│       │   ├── sneaker-01.jpg
│       │   ├── sneaker-02.jpg
│       │   └── loafer-01.jpg
│       └── logo.svg
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro         # Layout utama: head, font, header, footer
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro         # Navbar sticky + cart badge + mobile menu
│   │   │   └── Footer.astro         # Footer dengan wave divider + links
│   │   ├── product/
│   │   │   ├── ProductCard.astro
│   │   │   ├── ProductGrid.astro
│   │   │   ├── ProductFilter.astro
│   │   │   └── ProductDetail.astro
│   │   ├── cart/
│   │   │   ├── CartItem.astro
│   │   │   └── CartSummary.astro
│   │   ├── checkout/
│   │   │   ├── AddressForm.astro
│   │   │   └── PaymentForm.astro
│   │   └── order/
│   │       ├── OrderCard.astro
│   │       └── OrderTimeline.astro
│   ├── pages/
│   │   ├── index.astro              # Homepage: hero, katalog, editorial, testimoni
│   │   ├── products/
│   │   │   ├── index.astro          # Halaman katalog lengkap
│   │   │   └── [id].astro           # Detail produk
│   │   ├── cart.astro               # Halaman keranjang
│   │   ├── checkout.astro           # Multi-step checkout
│   │   └── orders/
│   │       ├── index.astro          # Daftar semua pesanan
│   │       └── [id].astro           # Detail & tracking pesanan
│   ├── styles/
│   │   └── globals.css              # Tailwind v4 import + CSS variables + base styles
│   ├── api/
│   │   ├── products.ts              # Fungsi query & filter produk
│   │   ├── cart.ts                  # Handler cart API
│   │   ├── orders.ts                # Fungsi query pesanan
│   │   └── checkout.ts              # Handler proses checkout
│   └── lib/
│       ├── data/
│       │   └── products.ts          # Data dummy 3 produk
│       ├── types/
│       │   └── index.ts             # TypeScript interfaces & types
│       ├── stores/
│       │   └── cart.ts              # Cart store: read/write localStorage
│       └── utils/
│           ├── currency.ts          # Format Rupiah
│           └── date.ts              # Format tanggal Indonesia
├── astro.config.mjs
├── tailwind.config.mjs
├── .env
└── solepath.sql                     # Schema + seed data MariaDB
```

---

## Prasyarat

Pastikan sudah terinstall sebelum mulai:

- **Node.js** versi 18 atau lebih baru — cek dengan `node -v`
- **npm** versi 9 atau lebih baru — cek dengan `npm -v`
- **Git Bash** (Windows) atau terminal Unix
- **MariaDB** — bisa via XAMPP, Laragon, atau standalone
- **HeidiSQL** — GUI client untuk mengelola MariaDB

---

## Instalasi

Jalankan perintah berikut secara berurutan di Git Bash:

**1. Clone atau buat folder project**

```bash
mkdir solepath && cd solepath
npm create astro@latest . -- --template minimal --no-install --no-git
```

**2. Install dependencies**

```bash
npm install
npm install tailwindcss @tailwindcss/vite
```

**3. Generate konfigurasi Tailwind**

```bash
npx astro add tailwind --yes
```

**4. Buat seluruh struktur folder**

```bash
mkdir -p public/images/products
mkdir -p src/layouts
mkdir -p src/components/layout
mkdir -p src/components/product
mkdir -p src/components/cart
mkdir -p src/components/checkout
mkdir -p src/components/order
mkdir -p src/pages/products
mkdir -p src/pages/orders
mkdir -p src/styles
mkdir -p src/api
mkdir -p src/lib/data
mkdir -p src/lib/types
mkdir -p src/lib/stores
mkdir -p src/lib/utils
```

**5. Buat semua file kosong**

```bash
touch src/layouts/BaseLayout.astro
touch src/components/layout/Header.astro
touch src/components/layout/Footer.astro
touch src/components/product/ProductCard.astro
touch src/components/product/ProductGrid.astro
touch src/components/product/ProductFilter.astro
touch src/components/product/ProductDetail.astro
touch src/components/cart/CartItem.astro
touch src/components/cart/CartSummary.astro
touch src/components/checkout/AddressForm.astro
touch src/components/checkout/PaymentForm.astro
touch src/components/order/OrderCard.astro
touch src/components/order/OrderTimeline.astro
touch src/pages/products/index.astro
touch src/pages/products/\[id\].astro
touch src/pages/orders/index.astro
touch src/pages/orders/\[id\].astro
touch src/pages/cart.astro
touch src/pages/checkout.astro
touch src/styles/globals.css
touch src/api/products.ts
touch src/api/cart.ts
touch src/api/orders.ts
touch src/api/checkout.ts
touch src/lib/data/products.ts
touch src/lib/types/index.ts
touch src/lib/stores/cart.ts
touch src/lib/utils/currency.ts
touch src/lib/utils/date.ts
touch public/images/logo.svg
touch .env
```

**6. Verifikasi struktur**

```bash
find . -not -path './node_modules/*' | sort
```

---

## Konfigurasi Environment

Salin isi berikut ke file `.env` di root project:

```env
# ================================
# SOLEPATH — ENVIRONMENT VARIABLES
# ================================

# App
PUBLIC_SITE_URL=http://localhost:4321

# Database (MariaDB via HeidiSQL)
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=solepath
DB_USER=root
DB_PASSWORD=
```

> **Catatan:** Ganti `DB_PASSWORD` sesuai password MariaDB lokal kamu. Jika menggunakan XAMPP default, biarkan kosong.

---

## Setup Database

### 1. Pastikan MariaDB berjalan

Jika menggunakan XAMPP: buka XAMPP Control Panel → klik **Start** pada MySQL.

Jika menggunakan Laragon: klik **Start All**.

### 2. Import schema via HeidiSQL

1. Buka **HeidiSQL**
2. Buat koneksi baru: `Host: 127.0.0.1` · `Port: 3306` · `User: root`
3. Klik **Open**
4. Klik menu **File → Run SQL file...**
5. Pilih file `solepath.sql`
6. Klik **Open** → **Execute**

### 3. Atau import via command line

```bash
mysql -u root -p < solepath.sql
```

### Struktur Tabel

```
solepath
+------------------+---------------+-------------------------------+
| Kolom            | Tipe          | Keterangan                    |
+------------------+---------------+-------------------------------+
| id               | INT PK AI     | Primary key                   |
| product_name     | VARCHAR(100)  | Nama sepatu                   |
| product_price    | DECIMAL(10,2) | Harga dalam Rupiah            |
| product_size     | VARCHAR(10)   | Ukuran sepatu (misal: 37)     |
| product_category | VARCHAR(50)   | casual / semi-formal          |
| order_id         | VARCHAR(50)   | ID pesanan (nullable)         |
| order_status     | VARCHAR(20)   | pending / shipped / done      |
| order_quantity   | INT           | Jumlah item                   |
| customer_name    | VARCHAR(100)  | Nama pembeli                  |
| customer_email   | VARCHAR(100)  | Email pembeli                 |
| customer_address | TEXT          | Alamat pengiriman             |
| created_at       | TIMESTAMP     | Waktu dibuat (auto)           |
+------------------+---------------+-------------------------------+
```

### Query Berguna

```sql
-- Lihat semua produk
SELECT * FROM v_products;

-- Lihat semua pesanan
SELECT * FROM v_orders;

-- Filter produk by kategori
SELECT * FROM v_products WHERE product_category = 'casual';

-- Filter produk by ukuran
SELECT * FROM v_products WHERE product_size = '38';

-- Cari pesanan by order_id
SELECT * FROM v_orders WHERE order_id = 'SP-XXXXX-XXXX';

-- Update status pesanan manual
UPDATE solepath SET order_status = 'shipped' WHERE order_id = 'SP-XXXXX-XXXX';

-- Pesanan berdasarkan status
SELECT * FROM v_orders WHERE order_status = 'pending';
```

---

## Menjalankan Project

**Development server:**

```bash
npm run dev
```

Buka browser di `http://localhost:4321`

**Build untuk production:**

```bash
npm run build
```

**Preview build:**

```bash
npm run preview
```

---

## Fitur Utama

### Katalog Produk

- Menampilkan daftar sepatu dari `lib/data/products.ts`
- Filter berdasarkan **kategori** (casual, semi-formal), **ukuran**, dan **rentang harga**
- Kartu produk dengan hover overlay, badge kategori, dan tombol tambah ke keranjang
- Animasi fade-up saat scroll menggunakan `IntersectionObserver`
- Smooth scroll dari hero ke section katalog

### Keranjang Belanja

- Tambah, kurangi, dan hapus item dengan animasi slide-out
- Penghitungan subtotal dan total otomatis
- Kode promo simulasi: `SOLEPATH10` (10%), `STEP20` (20%), `WELCOME15` (15%)
- Rekomendasi produk "Mungkin kamu suka" — tampil produk yang belum di-cart
- Badge count di header tersinkronisasi real-time via `localStorage` event
- Tombol checkout di-disable otomatis kalau keranjang kosong

### Checkout Multi-Step

Proses checkout dibagi 3 langkah dengan step indicator:

**Step 1 — Pengiriman:** nama, email, nomor telepon, alamat lengkap, kota, kode pos, catatan kurir. Validasi inline sebelum lanjut.

**Step 2 — Pembayaran (Simulasi):** pilih metode Transfer Bank, E-Wallet, atau COD. Notice bar menjelaskan ini simulasi.

**Step 3 — Konfirmasi:** review lengkap semua data sebelum submit. Setelah submit, Order ID unik dibuat (format `SP-XXXXX-XXXX`), pesanan disimpan ke `localStorage`, dan cart dikosongkan.

### Order Tracking

- Timeline 4 tahap: **Diterima → Diproses → Dikirim → Selesai**
- Status aktif ditandai dengan pulse ring animasi
- Status selesai ditandai ikon filled dengan shadow
- Estimasi tiba otomatis +3 hari dari `created_at`
- Salin link pesanan ke clipboard
- Not-found state yang graceful kalau Order ID tidak ada

---

## Halaman & Routes

| Route | File | Deskripsi |
|---|---|---|
| `/` | `pages/index.astro` | Homepage: hero, katalog, editorial, testimoni |
| `/products` | `pages/products/index.astro` | Katalog produk lengkap dengan filter |
| `/products/[id]` | `pages/products/[id].astro` | Detail produk |
| `/cart` | `pages/cart.astro` | Keranjang belanja |
| `/checkout` | `pages/checkout.astro` | Multi-step checkout |
| `/orders` | `pages/orders/index.astro` | Daftar semua pesanan |
| `/orders/[id]` | `pages/orders/[id].astro` | Detail & tracking pesanan |

---

## Arsitektur Data

Data produk saat ini bersumber dari `lib/data/products.ts` (dummy data). Untuk integrasi penuh dengan MariaDB, fungsi di `api/products.ts` perlu dimodifikasi untuk query database menggunakan driver `mysql2`.

```
Browser (localStorage)
  │
  ├── cart store (solepath-cart)     ← CartItem[]
  └── orders store (solepath-orders) ← Order[]

src/lib/data/products.ts             ← dummy Product[]
  │
  └── src/api/products.ts            ← getProducts(), getProductById(), dll
        │
        └── pages/*.astro            ← render server-side
```

### localStorage Keys

| Key | Isi | Dipakai di |
|---|---|---|
| `solepath-cart` | `CartItem[]` | cart.ts store, Header badge, cart.astro |
| `solepath-orders` | `Order[]` | checkout.astro (write), orders/[id].astro (read) |

---

## API & Store

### `src/api/products.ts`

| Fungsi | Parameter | Return |
|---|---|---|
| `getProducts(filters?)` | `ProductFilters` (opsional) | `ApiResponse<Product[]>` |
| `getProductById(id)` | `number` | `ApiResponse<Product>` |
| `getCategories()` | — | `ApiResponse<string[]>` |
| `getSizes()` | — | `ApiResponse<string[]>` |
| `getPriceRange()` | — | `ApiResponse<{min, max}>` |

Filter yang tersedia via `ProductFilters`:

```typescript
interface ProductFilters {
  category?: string
  size?: string
  minPrice?: number
  maxPrice?: number
}
```

### `src/lib/stores/cart.ts`

| Fungsi | Deskripsi |
|---|---|
| `getCart()` | Ambil semua item dari localStorage |
| `addToCart(item)` | Tambah item, auto-merge jika id+size sama |
| `updateQuantity(id, size, qty)` | Update jumlah, auto-remove jika qty ≤ 0 |
| `removeFromCart(id, size)` | Hapus satu item spesifik |
| `clearCart()` | Kosongkan keranjang (dipanggil setelah checkout) |
| `getCartCount()` | Total quantity untuk badge |
| `getCartTotal()` | Total harga dalam Rupiah |

Setiap operasi write otomatis dispatch event `cart-updated` — Header badge tersinkronisasi tanpa reload.

### `src/lib/types/index.ts`

```typescript
interface Product          // Data produk dari katalog
interface Order            // Data pesanan + customer
interface OrderItem        // Gabungan Product + Order (join)
interface CartItem         // State item di keranjang
interface CheckoutForm     // Input form checkout
interface ApiResponse<T>   // Wrapper { data, error } untuk semua API
type OrderStatus           // 'pending' | 'shipped' | 'done'
```

---

## Komponen

### `Header.astro`

- Logo italic serif + SVG
- Nav links dengan underline animation hover
- Announcement bar promo di atas navbar
- Cart icon dengan badge count (tersinkronisasi via `cart-updated` event)
- Hamburger menu mobile dengan animasi X
- Drawer mobile slide-down
- Navbar frosted glass (`backdrop-filter: blur`) + shadow saat scroll

### `Footer.astro`

- Wave SVG divider transisi dari body ke footer
- Logo + tagline
- Nav links: Editorial, Terms, Atelier, Contact
- Ikon dekoratif
- Copyright tahun otomatis

---

## Desain & Styling

### Palet Warna

| Variabel CSS | Nilai | Penggunaan |
|---|---|---|
| `--color-rose-blush` | `#f9e4e8` | Background section, card |
| `--color-rose-soft` | `#f2c4ce` | Decorative elements |
| `--color-rose-mid` | `#d4788a` | Label, meta text, border |
| `--color-rose-deep` | `#9b3a52` | CTA button, accent |
| `--color-rose-dark` | `#6b2038` | Footer background, headings |
| `--color-mauve` | `#7a3d52` | Body text |
| `--color-cream` | `#fdf6f0` | Card background |
| `--color-warm-white` | `#fff9f7` | Page background |

### Tipografi

| Variabel CSS | Font | Penggunaan |
|---|---|---|
| `--font-serif` | Playfair Display | Heading, logo, harga, blockquote |
| `--font-sans` | DM Sans | Body, label, button, meta |

### Breakpoints Responsif

| Breakpoint | Behavior |
|---|---|
| `> 1024px` | Layout 2 kolom penuh |
| `≤ 1024px` | Stack vertikal, sidebar ke bawah |
| `≤ 768px` | Hamburger menu, section padding dikurangi |
| `≤ 640px` | Grid produk 1 kolom, form 1 kolom |
| `≤ 480px` | Font lebih kecil, padding compact |

---

## Simulasi Pembayaran

Checkout menggunakan simulasi pembayaran — tidak ada gateway nyata yang terhubung. Tiga metode tersedia:

| Metode | Value |
|---|---|
| Transfer Bank | `transfer` |
| E-Wallet | `ewallet` |
| Bayar di Tempat (COD) | `cod` |

Kode promo yang valid untuk testing:

| Kode | Diskon |
|---|---|
| `SOLEPATH10` | 10% |
| `STEP20` | 20% |
| `WELCOME15` | 15% |

Setelah checkout berhasil, Order ID dibuat dengan format `SP-[timestamp base36]-[random]` (contoh: `SP-M2KX4A-R7PQ`).

---

## Order Tracking

Status pesanan mengikuti urutan linear:

```
pending → processing → shipped → done
```

Status bisa diupdate manual langsung di database via HeidiSQL atau query SQL:

```sql
UPDATE solepath
SET order_status = 'shipped'
WHERE order_id = 'SP-M2KX4A-R7PQ';
```

Lalu refresh halaman `/orders/SP-M2KX4A-R7PQ` untuk melihat perubahan timeline.

Timeline otomatis membaca dari `localStorage` key `solepath-orders` yang diisi saat checkout. Untuk demo tanpa checkout, data bisa diisi manual ke localStorage:

```javascript
// Di browser console
localStorage.setItem('solepath-orders', JSON.stringify([{
  order_id: 'SP-TEST-0001',
  order_status: 'shipped',
  customer_name: 'Nama Kamu',
  customer_email: 'kamu@email.com',
  customer_address: 'Jl. Contoh No. 1, Jakarta',
  items: [],
  total: 450000,
  created_at: new Date().toISOString()
}]))
```

Kemudian buka `/orders/SP-TEST-0001`.

---

## Build & Deploy

### Build Production

```bash
npm run build
```

Output ada di folder `dist/`.

### Deploy ke Netlify

```bash
npm install -g netlify-cli
netlify deploy --dir=dist --prod
```

### Deploy ke Vercel

```bash
npm install -g vercel
vercel --prod
```

> **Catatan:** Untuk SSR (halaman dengan `export const prerender = false`), tambahkan adapter di `astro.config.mjs`:
>
> ```bash
> npx astro add netlify
> # atau
> npx astro add vercel
> ```

---

## Troubleshooting

**`npm run dev` error — port sudah dipakai**

```bash
npm run dev -- --port 4322
```

**Tailwind tidak bekerja**

Pastikan `globals.css` punya baris `@import "tailwindcss";` di baris pertama, dan file diimport di `BaseLayout.astro`.

**Font tidak muncul**

Cek koneksi internet — Google Fonts dimuat dari CDN. Untuk offline, download font dan simpan di `public/fonts/`.

**`localStorage` kosong setelah checkout**

Pastikan browser tidak dalam mode incognito atau private. `localStorage` tidak tersedia di beberapa konfigurasi browser strict.

**Database connection error**

Pastikan MariaDB berjalan dan nilai di `.env` sudah benar. Cek dengan:

```bash
mysql -u root -p -e "SHOW DATABASES;"
```

**HeidiSQL tidak bisa connect**

Pastikan `Host` diisi `127.0.0.1` (bukan `localhost`) dan port `3306`. Jika menggunakan XAMPP, pastikan MySQL sudah di-start.

---

## Lisensi

Project ini dibuat untuk keperluan demo dan pembelajaran. Tidak untuk penggunaan komersial.

---

## Final sql
ini untuk final database untuk buat via query

```sql
-- ================================================
-- SOLEPATH — DATABASE SCHEMA & SEED DATA
-- MariaDB · Dikelola via HeidiSQL
-- ================================================

-- Buat database
CREATE DATABASE IF NOT EXISTS `solepath`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `solepath`;

-- ================================================
-- TABLE: solepath
-- ================================================

CREATE TABLE IF NOT EXISTS `solepath` (
  `id`               INT            NOT NULL AUTO_INCREMENT,
  `product_name`     VARCHAR(100)   NOT NULL,
  `product_price`    DECIMAL(10,2)  NOT NULL,
  `product_size`     VARCHAR(10)    NOT NULL,
  `product_category` VARCHAR(50)    NOT NULL,
  `order_id`         VARCHAR(50)    NULL DEFAULT NULL,
  `order_status`     VARCHAR(20)    NULL DEFAULT NULL
                     CHECK (`order_status` IN ('pending','shipped','done')),
  `order_quantity`   INT            NULL DEFAULT NULL,
  `customer_name`    VARCHAR(100)   NULL DEFAULT NULL,
  `customer_email`   VARCHAR(100)   NULL DEFAULT NULL,
  `customer_address` TEXT           NULL DEFAULT NULL,
  `created_at`       TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  INDEX `idx_order_id`    (`order_id`),
  INDEX `idx_order_status`(`order_status`),
  INDEX `idx_category`    (`product_category`)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- ================================================
-- SEED DATA — Produk (tanpa order)
-- ================================================

INSERT INTO `solepath`
  (`product_name`, `product_price`, `product_size`, `product_category`)
VALUES
  ('Rosé Satin Mules',    450000.00, '37', 'casual'),
  ('Lace Starlet Heels',  620000.00, '38', 'semi-formal'),
  ('Pearl City Sneaker',  380000.00, '39', 'casual');

-- ================================================
-- SEED DATA — Contoh order (simulasi)
-- ================================================

INSERT INTO `solepath`
  ( `product_name`, `product_price`, `product_size`, `product_category`,
    `order_id`, `order_status`, `order_quantity`,
    `customer_name`, `customer_email`, `customer_address`,
    `created_at` )
VALUES
  ( 'Rosé Satin Mules', 450000.00, '37', 'casual',
    'SP-M2KX4A-R7PQ', 'pending', 1,
    'Anisa Rahma', 'anisa@email.com',
    'Jl. Melati No. 12, Kebayoran Baru, Jakarta Selatan 12180',
    '2024-11-01 10:30:00' ),

  ( 'Pearl City Sneaker', 380000.00, '39', 'casual',
    'SP-N3LY5B-K2WS', 'shipped', 2,
    'Dewi Lestari', 'dewi@email.com',
    'Jl. Anggrek Raya No. 45, Tangerang Selatan 15413',
    '2024-11-03 14:15:00' ),

  ( 'Lace Starlet Heels', 620000.00, '38', 'semi-formal',
    'SP-P4MZ6C-J8VT', 'done', 1,
    'Farah Aulia', 'farah@email.com',
    'Jl. Kamboja No. 7, Bandung 40251',
    '2024-10-28 09:00:00' );

-- ================================================
-- VIEWS
-- ================================================

-- View: semua pesanan aktif
CREATE OR REPLACE VIEW `v_orders` AS
SELECT
  `id`,
  `order_id`,
  `order_status`,
  `order_quantity`,
  `product_name`,
  `product_price`,
  `product_size`,
  `product_category`,
  `customer_name`,
  `customer_email`,
  `customer_address`,
  `created_at`
FROM `solepath`
WHERE `order_id` IS NOT NULL
ORDER BY `created_at` DESC;

-- View: katalog produk (tanpa data order)
CREATE OR REPLACE VIEW `v_products` AS
SELECT
  `id`,
  `product_name`,
  `product_price`,
  `product_size`,
  `product_category`
FROM `solepath`
WHERE `order_id` IS NULL;

-- ================================================
-- QUERY CONTOH (referensi)
-- ================================================

-- Ambil semua produk
-- SELECT * FROM v_products;

-- Ambil semua pesanan
-- SELECT * FROM v_orders;

-- Filter produk by kategori
-- SELECT * FROM v_products WHERE product_category = 'casual';

-- Filter produk by ukuran
-- SELECT * FROM v_products WHERE product_size = '38';

-- Cari pesanan by order_id
-- SELECT * FROM v_orders WHERE order_id = 'SP-M2KX4A-R7PQ';

-- Update status pesanan
-- UPDATE solepath SET order_status = 'shipped' WHERE order_id = 'SP-M2KX4A-R7PQ';

-- Pesanan by status
-- SELECT * FROM v_orders WHERE order_status = 'pending';

-- ================================================
-- END
-- ================================================
```
---
