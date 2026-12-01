'use client';

import { useEffect } from 'react';
import { useCart } from './CartProvider';

const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

export default function QuickView() {
  const { quickView: p, setQuickView, add, startCheckout } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickView(null);
    };
    if (p) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [p, setQuickView]);

  if (!p) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/45 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={() => setQuickView(null)}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Detail ${p.name}`}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-auto border border-black/15 bg-graphite"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickView(null)}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-black/40 text-white ring-1 ring-black/15 transition-colors hover:bg-blue hover:text-white"
          aria-label="Tutup detail"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>

        <div className="grid sm:grid-cols-2">
          <div className="relative aspect-square bg-coal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={`${p.name} ${p.colorway}`} className="h-full w-full object-cover" />
            <div className="absolute left-3 top-3 flex gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="bg-blue px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue/90">
              {p.brand}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-paper">
              {p.name}
            </h3>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-steel">
              {p.colorway}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-px border border-black/10 bg-black/10">
              {[
                ['Ukuran', `${p.size} EU`],
                ['Grade', p.grade],
                ['Stok', `${p.stock} unit`],
              ].map(([k, v]) => (
                <div key={k} className="bg-graphite px-3 py-2.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper/30">{k}</p>
                  <p className="mt-0.5 text-[13px] text-paper">{v}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[13px] leading-relaxed text-steel">{p.note}</p>

            <div className="mt-auto pt-6">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-2xl font-bold tracking-tight text-paper">
                  {rupiah(p.price)}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/30">
                  belum termasuk ongkir
                </span>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    add(p);
                    setQuickView(null);
                  }}
                  className="btn btn-ghost flex-1 px-4 py-3 text-[10px] tracking-[0.16em]"
                >
                  + Keranjang
                </button>
                <button
                  type="button"
                  onClick={() => {
                    startCheckout([
                      { id: p.id, name: p.name, brand: p.brand, price: p.price, size: p.size, image: p.image, qty: 1 },
                    ]);
                    setQuickView(null);
                  }}
                  className="btn btn-primary flex-1 px-4 py-3 text-[10px] tracking-[0.16em]"
                >
                  Beli langsung
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
