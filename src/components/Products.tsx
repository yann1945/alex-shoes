'use client';

import { useMemo, useState, type MouseEvent } from 'react';
import { BRANDS, PRODUCTS, type Brand, type Product } from '@/lib/data';
import { useCart } from './CartProvider';

const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

function Card({ p, onOpen }: { p: Product; onOpen: (p: Product) => void }) {
  const { add, startCheckout } = useCart();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 5, y: px * 7 });
  };

  return (
    <article
      className="tilt-card lift group relative border border-black/10 bg-graphite"
      style={{ transform: `perspective(1100px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)` }}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <button
        type="button"
        onClick={() => onOpen(p)}
        className="block w-full text-left"
        aria-label={`Lihat detail ${p.name}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-coal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.image}
            alt={`${p.name} ${p.colorway} ukuran ${p.size}`}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:translate-y-[-6px]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <span
                key={t}
                className={`px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                  t === 'Rare' ? 'bg-blue text-white' : 'bg-black/45 text-white ring-1 ring-black/15'
                }`}
              >
                {t}
              </span>
            ))}
          </div>

          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">
              {p.brand}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
              {p.size} EU
            </span>
          </div>
        </div>

        <div className="px-4 pb-1 pt-4">
          <h3 className="font-display text-[17px] font-semibold leading-tight tracking-tight text-paper">
            {p.name}
          </h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
            {p.colorway} · grade {p.grade}
          </p>
        </div>
      </button>

      <div className="card-foot">
        <span className="card-price font-display font-bold tracking-tight text-paper">
          {rupiah(p.price)}
        </span>
        <div className="card-actions">
          <button
            type="button"
            onClick={() => add(p)}
            className="btn btn-ghost btn-card"
            aria-label={`Masukkan ${p.name} ke keranjang`}
          >
            + Tas
          </button>
          <button
            type="button"
            onClick={() =>
              startCheckout([
                { id: p.id, name: p.name, brand: p.brand, price: p.price, size: p.size, image: p.image, qty: 1 },
              ])
            }
            className="btn btn-primary btn-card"
          >
            Beli
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const [brand, setBrand] = useState<'Semua' | Brand>('Semua');
  const { setQuickView } = useCart();

  const list = useMemo(
    () => (brand === 'Semua' ? PRODUCTS : PRODUCTS.filter((p) => p.brand === brand)),
    [brand],
  );

  return (
    <section id="koleksi" className="relative scroll-mt-24 border-b border-black/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Koleksi</span>
            <h2 className="display-xl mt-4 text-[clamp(2.2rem,5vw,4rem)] text-paper">
              Stok minggu ini.
            </h2>
          </div>
          <div className="max-w-[38ch]">
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-steel">
              {list.length} unit tersedia · semua original · harga sudah termasuk deep clean
            </p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/25">
              Foto ilustrasi. Unit asli difoto per barang sebelum dikirim.
            </p>
          </div>
        </div>

        {/* filter */}
        <div className="mt-9 flex flex-wrap items-center gap-2 border-y border-black/10 py-3">
          {(['Semua', ...BRANDS] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrand(b)}
              aria-pressed={brand === b}
              className={`px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-150 ${
                brand === b
                  ? 'bg-ink text-white'
                  : 'border border-black/15 text-steel hover:border-black/40 hover:text-paper'
              }`}
            >
              {b}
            </button>
          ))}
          <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.16em] text-steel sm:block">
            klik kartu untuk detail & ukuran insole
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <Card key={p.id} p={p} onOpen={setQuickView} />
          ))}
        </div>

        {list.length === 0 && (
          <p className="mt-10 text-center font-mono text-xs uppercase tracking-[0.2em] text-steel">
            Belum ada stok untuk brand ini.
          </p>
        )}
      </div>
    </section>
  );
}
