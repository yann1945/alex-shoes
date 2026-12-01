export const OWNER = {
  name: 'Syahid Ali Ibrahim',
  role: 'Pendiri & Owner',
  className: 'XI PM 1',
  city: 'Depok, Jawa Barat',
  birth: '31 Agustus 2009',
  birthISO: '2009-08-31',
  email: 'sayhidalii0@gmail.com',
  instagram: 'ddc.allie',
  instagramUrl: 'https://instagram.com/ddc.allie',
  address: 'Jl. Margonda Raya, Gang Haji Saih RT01/RW018, Depok, Jawa Barat',
  bio: 'Mulai dari satu rak kecil di kamar, merawat sepatu second sampai layak pakai, lalu menjualnya dengan grade yang jujur. AlexShoes berdiri karena satu alasan sederhana: sepatu bagus tidak harus selalu baru.',
} as const;

export const WA_NUMBER_DISPLAY = '0882-1975-8490';
export const WA_NUMBER = '6288219758490';

export const MAP_QUERY = encodeURIComponent(
  'Jl. Margonda Raya, Gang Haji Saih RT01/RW018, Depok, Jawa Barat',
);
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
export const MAPS_EMBED = `https://maps.google.com/maps?q=${MAP_QUERY}&z=16&hl=id&output=embed`;

export type Brand = 'Nike' | 'adidas' | 'New Balance' | 'Puma' | 'Asics' | 'Converse';

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  price: number;
  size: number;
  grade: string;
  colorway: string;
  note: string;
  image: string;
  tags: string[];
  stock: number;
}

const img = (id: string) => `/products/${id}.jpg`;

export const PRODUCTS: Product[] = [
  {
    id: 'nike-tn-sunset',
    name: 'Nike Air Max Plus TN',
    brand: 'Nike',
    price: 1250000,
    size: 42,
    grade: '8,5/10',
    colorway: 'Sunset',
    note: 'Upper mesh utuh, air unit keras, sol masih tebal. Insole original.',
    image: img('nike-tn-sunset'),
    tags: ['Rare', 'Best pick'],
    stock: 1,
  },
  {
    id: 'nike-am90-infrared',
    name: 'Nike Air Max 90',
    brand: 'Nike',
    price: 950000,
    size: 41,
    grade: '8/10',
    colorway: 'Infrared',
    note: 'Midsole menguning wajar, tidak ada retak. Lidah masih tebal.',
    image: img('nike-am90-infrared'),
    tags: ['Best pick'],
    stock: 1,
  },
  {
    id: 'nike-dunk-panda',
    name: 'Nike Dunk Low',
    brand: 'Nike',
    price: 1100000,
    size: 43,
    grade: '9/10',
    colorway: 'Panda',
    note: 'Pemakaian ringan, outsole 90%. Box tidak tersedia.',
    image: img('nike-dunk-panda'),
    tags: ['Baru masuk'],
    stock: 1,
  },
  {
    id: 'adidas-samba-og',
    name: 'adidas Samba OG',
    brand: 'adidas',
    price: 1050000,
    size: 40,
    grade: '8,5/10',
    colorway: 'Cloud White',
    note: 'Suede toe cap bersih, gum sole masih kental.',
    image: img('adidas-samba-og'),
    tags: ['Best pick'],
    stock: 1,
  },
  {
    id: 'adidas-gazelle-bold',
    name: 'adidas Gazelle Bold',
    brand: 'adidas',
    price: 780000,
    size: 39,
    grade: '8/10',
    colorway: 'Collegiate Green',
    note: 'Platform utuh, jahitan rapi. Ada noda tipis di sisi dalam.',
    image: img('adidas-gazelle-bold'),
    tags: [],
    stock: 1,
  },
  {
    id: 'adidas-ultraboost-22',
    name: 'adidas Ultraboost 22',
    brand: 'adidas',
    price: 890000,
    size: 42,
    grade: '7,5/10',
    colorway: 'Core Black',
    note: 'Boost masih responsif, upper melar wajar di bagian punggung kaki.',
    image: img('adidas-ultraboost-22'),
    tags: [],
    stock: 1,
  },
  {
    id: 'nb-990v5',
    name: 'New Balance 990v5',
    brand: 'New Balance',
    price: 1450000,
    size: 44,
    grade: '9/10',
    colorway: 'Grey',
    note: 'Made in USA. Encap terasa, tidak ada delaminasi.',
    image: img('nb-990v5'),
    tags: ['Rare'],
    stock: 1,
  },
  {
    id: 'nb-530-silver',
    name: 'New Balance 530',
    brand: 'New Balance',
    price: 720000,
    size: 41,
    grade: '8/10',
    colorway: 'Silver Metallic',
    note: 'Mesh bersih, reflektor masih bagus, tali lengkap.',
    image: img('nb-530-silver'),
    tags: [],
    stock: 1,
  },
  {
    id: 'nb-2002r',
    name: 'New Balance 2002R',
    brand: 'New Balance',
    price: 1650000,
    size: 42,
    grade: '9/10',
    colorway: 'Protection Pack',
    note: 'Suede tebal, N logo utuh, sol abu tidak pudar.',
    image: img('nb-2002r'),
    tags: ['Rare', 'Best pick'],
    stock: 1,
  },
  {
    id: 'puma-suede-classic',
    name: 'Puma Suede Classic',
    brand: 'Puma',
    price: 650000,
    size: 40,
    grade: '8/10',
    colorway: 'Black / White',
    note: 'Suede masih hidup, form sole tidak gepeng.',
    image: img('puma-suede-classic'),
    tags: [],
    stock: 1,
  },
  {
    id: 'puma-rsx',
    name: 'Puma RS-X Reinvention',
    brand: 'Puma',
    price: 700000,
    size: 43,
    grade: '8,5/10',
    colorway: 'Grey / Volt',
    note: 'Chunky silhouette, midsole bersih tanpa crack.',
    image: img('puma-rsx'),
    tags: ['Baru masuk'],
    stock: 1,
  },
  {
    id: 'asics-kayano-14',
    name: 'Asics Gel-Kayano 14',
    brand: 'Asics',
    price: 1350000,
    size: 42,
    grade: '9/10',
    colorway: 'White / Pure Silver',
    note: 'Gel unit empuk, upper breathable, pemakaian sangat ringan.',
    image: img('asics-kayano-14'),
    tags: ['Best pick'],
    stock: 1,
  },
  {
    id: 'asics-gel-1130',
    name: 'Asics Gel-1130',
    brand: 'Asics',
    price: 850000,
    size: 41,
    grade: '8/10',
    colorway: 'Cream / Black',
    note: 'Sol bawah masih rata, jahitan samping aman.',
    image: img('asics-gel-1130'),
    tags: [],
    stock: 1,
  },
  {
    id: 'converse-chuck70',
    name: 'Converse Chuck 70 High',
    brand: 'Converse',
    price: 590000,
    size: 42,
    grade: '8/10',
    colorway: 'Parchment',
    note: 'Canvas tebal, tapak masih jelas, tanpa lubang.',
    image: img('converse-chuck70'),
    tags: [],
    stock: 1,
  },
];

export const BRANDS: Brand[] = ['Nike', 'adidas', 'New Balance', 'Puma', 'Asics', 'Converse'];

export const COLORWAYS = [
  {
    id: 'sunset',
    name: 'Sunset',
    code: 'TN · SUNSET',
    upper: '#FF7A2F',
    upper2: '#D81F2A',
    sole: '#101014',
    accent: '#FFB37A',
    swatch: 'linear-gradient(135deg,#FFB347,#E0242B)',
    price: 1250000,
  },
  {
    id: 'hyper',
    name: 'Hyper Blue',
    code: 'TN · HYPER BLUE',
    upper: '#3D7BFF',
    upper2: '#0B33C7',
    sole: '#0A0A0B',
    accent: '#9FC2FF',
    swatch: 'linear-gradient(135deg,#6E93FF,#0B3BD6)',
    price: 1320000,
  },
  {
    id: 'volt',
    name: 'Volt',
    code: 'TN · VOLT',
    upper: '#CDC22E',
    upper2: '#7F8A16',
    sole: '#151517',
    accent: '#ECFF6E',
    swatch: 'linear-gradient(135deg,#ECFF6E,#8A9410)',
    price: 1180000,
  },
] as const;

export const WHY = [
  {
    kicker: '01',
    title: 'Grade jujur, bukan grade dagang',
    body: 'Setiap unit dinilai manual: sol, jahitan, upper, insole. Kalau ada cacat, tertulis di deskripsi dan tampak di foto.',
  },
  {
    kicker: '02',
    title: 'Dicuci dan diservis dulu',
    body: 'Deep clean, sikat sol, semir suede, ganti tali bila perlu. Barang keluar dalam kondisi layak pakai, bukan apa adanya.',
  },
  {
    kicker: '03',
    title: 'Satu unit, satu foto',
    body: 'Stok thrift tidak pernah dua yang sama. Foto yang kamu lihat adalah barang yang kamu terima.',
  },
  {
    kicker: '04',
    title: 'COD Depok, kirim nasional',
    body: 'Bisa cek langsung di Depok, atau dikirim ke seluruh Indonesia dengan packing kardus dan bubble wrap.',
  },
];

export const TIMELINE = [
  {
    year: '2021',
    title: 'Satu rak di kamar',
    body: 'Syahid mulai mengumpulkan sepatu second dari pasar loak dan teman sekolah, membersihkannya sendiri, lalu menjual ke satu dua orang.',
  },
  {
    year: '2022',
    title: 'Belajar grade',
    body: 'Kesalahan pertama: menjual sepatu tanpa cek sol dalam. Sejak itu setiap unit lewat checklist 12 titik sebelum difoto.',
  },
  {
    year: '2023',
    title: 'Pesanan pertama dari luar kota',
    body: 'Packing diperbaiki, ukuran difoto dengan penggaris, dan komunikasi pindah ke WhatsApp supaya pembeli bisa tanya detail.',
  },
  {
    year: '2024',
    title: 'Koleksi mulai dikurasi',
    body: 'Tidak lagi membeli semua yang murah. Fokus ke silhouette yang dicari: TN, 990, Samba, Kayano.',
  },
  {
    year: '2026',
    title: 'AlexShoes',
    body: 'Nama resmi dipakai, alamat tetap di Gang Haji Saih, Margonda. Katalog digital, tetap dengan prinsip yang sama: jujur soal kondisi.',
  },
];

export const SUPPORT = [
  {
    title: 'Autentikasi & pengecekan',
    body: 'Cek stikcode, jahitan, dan material. Kalau tidak yakin asli, barang tidak masuk katalog.',
  },
  {
    title: 'Retur 2×24 jam',
    body: 'Barang tidak sesuai deskripsi bisa diretur dalam 2 hari setelah diterima, biaya kirim balik ditanggung pembeli.',
  },
  {
    title: 'Packing aman',
    body: 'Kardus rigid, bubble wrap dua lapis, paper fill. Sepatu tidak pernah dikirim hanya dengan plastik.',
  },
];

export const FAQ = [
  {
    q: 'Apakah semua sepatu original?',
    a: 'Ya. Setiap unit dicek stikcode, jahitan, dan material sebelum masuk katalog. Kalau ada keraguan, barang tidak kami jual.',
  },
  {
    q: 'Kenapa stoknya cuma satu?',
    a: 'Karena ini thrift. Setiap model hanya ada satu unit dengan ukuran dan kondisi tertentu. Begitu terjual, hilang.',
  },
  {
    q: 'Bisa COD?',
    a: 'Bisa, di area Depok dan sekitarnya. Untuk luar kota, pengiriman lewat ekspedisi dengan pembayaran transfer atau QRIS.',
  },
  {
    q: 'Ukuran tidak pas, bisa tukar?',
    a: 'Penukaran ukuran hanya jika stok lain tersedia. Karena satu unit satu model, kami sarankan tanya ukuran insole sebelum membeli.',
  },
  {
    q: 'Cara pesan?',
    a: 'Pilih sepatu, masukkan keranjang atau tekan Beli Langsung, isi formulir, lalu pesanan otomatis terkirim ke WhatsApp kami.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Rafi A.',
    city: 'Jakarta Selatan',
    text: 'TN-nya persis kayak di foto. Sol masih keras, dan dia jelasin minusnya sebelum saya bayar.',
    rating: 5,
  },
  {
    name: 'Nadia P.',
    city: 'Depok',
    text: 'COD di Margonda, bisa cek dulu. Sepatunya udah dicuci bersih, wangi, tali baru.',
    rating: 5,
  },
  {
    name: 'Bagas W.',
    city: 'Bandung',
    text: 'Packing paling rapi yang pernah saya terima. Kardus rigid, bubble dua lapis.',
    rating: 5,
  },
  {
    name: 'Yoga S.',
    city: 'Bekasi',
    text: 'Tanya insole dikirim fotonya pakai penggaris. Detail banget, jadi berani beli.',
    rating: 5,
  },
  {
    name: 'Salsa R.',
    city: 'Tangerang',
    text: '990v5-nya masih enak dipakai harian. Harga masuk akal untuk kondisi segitu.',
    rating: 4,
  },
];
