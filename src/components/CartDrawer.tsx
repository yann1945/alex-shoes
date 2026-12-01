'use client';

import { useEffect } from 'react';
import { useCart } from './CartProvider';

const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

export default function CartDrawer() {
  const { lines, drawerOpen, setDrawerOpen, remove, setQty, total, startCheckout, count } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setDrawerOpen]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <div
        className={`fixed inset-0 z-[65] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Keranjang"
        className={`fixed inset-y-0 right-0 z-[66] flex w-full max-w-[420px] flex-col border-l border-black/15 bg-coal transition-transform duration-300 ease-out ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight text-paper">Keranjang</h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
              {count} unit · satu model satu pasang
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="flex h-9 w-9 items-center justify-center border border-black/15 text-paper/75 transition-colors hover:border-paper hover:text-paper"
            aria-label="Tutup keranjang"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-auto px-5 py-4 no-bar">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-black/10">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5">
                  <path d="M6 7h12l-1 13H7L6 7zM9 7V5a3 3 0 0 1 6 0v2" />
                </svg>
              </span>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
                Keranjang masih kosong
              </p>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="mt-5 border border-black/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/75 hover:border-paper hover:text-paper"
              >
                Lihat koleksi
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((l) => (
                <li key={l.id} className="flex gap-3 border border-black/10 bg-graphite p-3">
                  <div className="h-20 w-20 shrink-0 overflow-hidden bg-coal">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.image} alt={l.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[13.5px] font-semibold leading-tight text-paper">
                        {l.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => remove(l.id)}
                        className="text-paper/30 transition-colors hover:text-blue"
                        aria-label={`Hapus ${l.name}`}
                      >
                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                          <path d="M3 4h10M6 4V2.5h4V4M5 4l.6 9.5h4.8L11 4" />
                        </svg>
                      </button>
                    </div>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-steel">
                      {l.brand} · {l.size} EU
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center border border-black/15">
                        <button
                          type="button"
                          onClick={() => setQty(l.id, l.qty - 1)}
                          className="px-2 py-0.5 text-steel hover:text-paper"
                          aria-label="Kurangi"
                        >
                          −
                        </button>
                        <span className="px-2 font-mono text-[11px] text-paper">{l.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(l.id, l.qty + 1)}
                          className="px-2 py-0.5 text-steel hover:text-paper"
                          aria-label="Tambah"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-display text-[13px] font-semibold text-paper">
                        {rupiah(l.price * l.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-black/10 px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                Subtotal
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-paper">
                {rupiah(total)}
              </span>
            </div>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-steel">
              ongkir dihitung saat konfirmasi
            </p>
            <button
              type="button"
              onClick={() => startCheckout()}
              className="btn btn-primary mt-4 w-full py-3.5 text-[10px]"
            >
              Lanjut checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
