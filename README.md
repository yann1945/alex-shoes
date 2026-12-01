# AlexShoes — landing page

Situs katalog sepatu second original (Nike, Adidas, New Balance, Vans, Asics, Converse, Puma, Jordan).
Next.js 14 App Router + Tailwind, statis penuh, tanpa backend — order masuk lewat WhatsApp.

## Stack

| Bagian | Detail |
| --- | --- |
| Framework | Next.js 14 (App Router, `output: 'export'`-ready, `trailingSlash`) |
| Styling | Tailwind CSS 3.4 + CSS custom di `src/app/globals.css` |
| Konten | `src/lib/data.ts` — 14 produk, brand, harga, ukuran, tag |
| Order | Cart drawer + checkout modal → link `wa.me/6288219758490` |
| Aset | Foto produk di `public/products`, gambar owner di `public/img` |

## Menjalankan lokal

```bash
npm install
npm run dev          # http://localhost:3000
```

Produksi:

```bash
npm run build
npx next start -p 5300
```

## Struktur

```text
src/
├─ app/
│  ├─ layout.tsx        metadata, font, JSON-LD LocalBusiness
│  ├─ page.tsx          urutan section
│  ├─ globals.css       design token, .btn, .card-foot, reveal/marquee
│  └─ sitemap.ts, robots.ts, icon.svg
├─ components/          Header, Hero, Products, QuickView, CartDrawer, CheckoutModal, ...
└─ lib/
   ├─ data.ts           produk + brand + kontak
   └─ cart.ts           tipe cart
public/
├─ products/            foto produk (4:5)
└─ img/                 foto owner, og image
```

## Catatan teknis

- **Nomor WhatsApp** tunggal di `src/lib/data.ts` (`WHATSAPP`) — format internasional tanpa `+`, tanpa `0` depan: `6288219758490`. Semua CTA turunan membaca konstanta ini.
- **`Products.tsx` footer kartu** memakai `.card-foot` / `.card-actions` / `.btn-card` dari `globals.css`. Di bawah 640 px bar jadi kolom: harga selebar kartu, dua tombol grid `1fr 1fr` 36 px. Jangan kembalikan ke utility `text-[10px] px-2.5 py-1.5` — `.btn` global (`font-size:17px`, `padding:12px 22px`) membuat tombol melebar keluar kartu 168 px di mobile.
- **Foto owner** di-crop dengan head-ratio 52% dan gap 9% supaya ada ruang ~8% di atas kepala.
- Tidak ada dependency server. Semua state keranjang di client (`CartProvider`), render statis.

## Kontak

WhatsApp: [wa.me/6288219758490](https://wa.me/6288219758490)
