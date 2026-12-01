'use client';

import { useState } from 'react';
import ShoeCanvas from './ShoeCanvas';
import { COLORWAYS, PRODUCTS } from '@/lib/data';
import { useCart } from './CartProvider';

const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [spin, setSpin] = useState(0);
  const cw = COLORWAYS[idx];
  const { startCheckout } = useCart();
  const heroProduct = PRODUCTS[0];

  const pick = (i: number) => {
    setIdx(i);
    setSpin((t) => t + 1);
  };

  const buy = () =>
    startCheckout([
      {
        id: `${heroProduct.id}-${cw.id}`,
        name: `${heroProduct.name} — ${cw.name}`,
        brand: heroProduct.brand,
        price: cw.price,
        size: heroProduct.size,
        image: heroProduct.image,
        qty: 1,
      },
    ]);

  return (
    <section id="atas" className="relative overflow-hidden bg-white pt-12">
      <div id="nav-sentinel" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-1 w-1" />

      <div className="mx-auto max-w-[980px] px-5 pt-10 text-center md:pt-16">
        <p className="eyebrow">Thrift terkurasi · Depok</p>

        <h1 className="display-xl mx-auto mt-3 max-w-[15ch] text-[clamp(44px,7vw,96px)] text-ink">
          Sepatu bagus tidak harus baru.
        </h1>

        <p className="mx-auto mt-5 max-w-[600px] text-[clamp(17px,2.2vw,24px)] leading-snug text-ink/70">
          Satu unit, satu foto, dinilai apa adanya sebelum dikirim.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button type="button" onClick={buy} className="btn btn-primary">
            Beli · {rupiah(cw.price)}
          </button>
          <a href="#koleksi" className="link-chevron">
            Lihat koleksi <span aria-hidden="true">›</span>
          </a>
        </div>

        <p className="mt-4 text-[12px] text-steel">
          Nike Air Max Plus TN · {cw.name} · 42 EU · grade 8,5/10 · 1 unit
        </p>
      </div>

      {/* product stage */}
      <div className="relative mx-auto mt-2 max-w-[1120px] px-4">
        <ShoeCanvas
          palette={{ upper: cw.upper, upper2: cw.upper2, sole: cw.sole, accent: cw.accent }}
          spinToken={spin}
          className="h-[300px] w-full sm:h-[420px] lg:h-[520px]"
        />

        <div className="mb-10 mt-2 flex flex-wrap items-center justify-center gap-2">
          {COLORWAYS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => pick(i)}
              aria-pressed={i === idx}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] transition-colors duration-200 ${
                i === idx
                  ? 'border-ink/30 bg-black/[0.04] text-ink'
                  : 'border-transparent text-steel hover:border-ink/15 hover:text-ink'
              }`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
                style={{ background: c.swatch }}
              />
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* thin spec rail */}
      <div className="border-y border-black/[0.08] bg-[#f5f5f7]">
        <div className="mx-auto grid max-w-[980px] grid-cols-2 divide-x divide-black/[0.08] md:grid-cols-4">
          {[
            ['Satu unit', 'per model'],
            ['12 titik', 'checklist kondisi'],
            ['2×24 jam', 'retur bila tak sesuai'],
            ['Nasional', 'kirim dari Depok'],
          ].map(([big, small]) => (
            <div key={big} className="px-5 py-4 text-center">
              <p className="text-[13px] font-semibold text-ink">{big}</p>
              <p className="text-[12px] text-steel">{small}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
