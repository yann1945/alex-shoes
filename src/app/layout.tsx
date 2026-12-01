import type { Metadata, Viewport } from 'next';
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/CartProvider';
import { WA_NUMBER, MAPS_LINK, OWNER } from '@/lib/data';

const display = Archivo({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});
const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE = 'https://alexshoes.id';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'AlexShoes — Sepatu Thrift Original Nike, adidas, New Balance | Depok',
    template: '%s | AlexShoes',
  },
  description:
    'AlexShoes menjual sepatu second original bergrade: Nike Air Max Plus TN, adidas Samba, New Balance 990, Asics Gel-Kayano. Dikurasi satu per satu di Depok, dikirim ke seluruh Indonesia.',
  keywords: [
    'sepatu thrift original',
    'sepatu second Depok',
    'jual Nike Air Max Plus TN',
    'thrift sneaker Indonesia',
    'New Balance 990 second',
    'adidas Samba original second',
    'AlexShoes',
  ],
  authors: [{ name: OWNER.name }],
  creator: OWNER.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE,
    siteName: 'AlexShoes',
    title: 'AlexShoes — Sepatu thrift bergrade, dikurasi di Depok',
    description:
      'Satu unit, satu foto. Nike TN, Samba, 990, Kayano — dicuci, diservis, dan dinilai jujur sebelum dijual.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'AlexShoes' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AlexShoes — Sepatu thrift bergrade di Depok',
    description: 'Satu unit, satu foto. Grade jujur untuk sepatu second original.',
    images: ['/og.jpg'],
  },
  robots: { index: true, follow: true },
  category: 'shopping',
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ShoeStore',
  name: 'AlexShoes',
  description:
    'Toko sepatu thrift original bergrade di Depok. Nike, adidas, New Balance, Puma, Asics, Converse.',
  url: SITE,
  image: `${SITE}/og.jpg`,
  telephone: `+${WA_NUMBER}`,
  priceRange: 'Rp590.000 - Rp1.650.000',
  currenciesAccepted: 'IDR',
  paymentAccepted: 'Tunai, Transfer Bank, QRIS, COD',
  founder: { '@type': 'Person', name: OWNER.name },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Margonda Raya, Gang Haji Saih RT01/RW018',
    addressLocality: 'Depok',
    addressRegion: 'Jawa Barat',
    addressCountry: 'ID',
  },
  hasMap: MAPS_LINK,
  sameAs: [OWNER.instagramUrl],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '20:00',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-white text-paper antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
