'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useCart } from './CartProvider';
import { WA_NUMBER } from '@/lib/data';

const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID');

const METHODS = [
  { id: 'transfer', label: 'Transfer BCA', note: 'Konfirmasi bukti transfer via WhatsApp' },
  { id: 'qris', label: 'QRIS', note: 'Scan dari semua e-wallet' },
  { id: 'cod', label: 'COD Depok', note: 'Bayar di tempat saat ambil barang' },
  { id: 'kurir', label: 'COD kurir', note: 'Bayar ke kurir saat barang tiba' },
];

export default function CheckoutModal() {
  const { checkoutFor, endCheckout, clear, lines } = useCart();
  const [method, setMethod] = useState('transfer');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') endCheckout();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [endCheckout]);

  useEffect(() => {
    document.body.style.overflow = checkoutFor ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [checkoutFor]);

  if (!checkoutFor) return null;

  const total = checkoutFor.reduce((s, l) => s + l.price * l.qty, 0);
  const ref = 'AS-' + Date.now().toString(36).toUpperCase().slice(-6);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nama = String(fd.get('nama') ?? '').trim();
    const wa = String(fd.get('wa') ?? '').trim();
    const alamat = String(fd.get('alamat') ?? '').trim();
    const catatan = String(fd.get('catatan') ?? '').trim();
    const methodLabel = METHODS.find((m) => m.id === method)?.label ?? method;

    const itemLines = checkoutFor
      .map((l, i) => `${i + 1}. ${l.name} — ${l.size} EU — ${l.qty}x — ${rupiah(l.price * l.qty)}`)
      .join('\n');

    const text = [
      '*PESANAN ALEXSHOES*',
      `Ref: ${ref}`,
      '',
      `Nama: ${nama}`,
      `WhatsApp: ${wa}`,
      `Alamat: ${alamat}`,
      `Metode bayar: ${methodLabel}`,
      catatan ? `Catatan: ${catatan}` : '',
      '',
      '*Item:*',
      itemLines,
      '',
      `*Total: ${rupiah(total)}*`,
      'Ongkir dikonfirmasi oleh admin.',
      '',
      'Mohon konfirmasi ketersediaan stok. Terima kasih.',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setDone(true);
    // cart items that were checked out are removed from the drawer
    const ids = new Set(checkoutFor.map((l) => l.id));
    if (lines.every((l) => ids.has(l.id))) clear();
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end justify-center bg-ink/85 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={endCheckout}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Formulir pesanan"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[94vh] w-full max-w-4xl overflow-auto border border-black/15 bg-graphite"
      >
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight text-paper">Checkout</h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
              Ref {ref} · pesanan dikirim ke WhatsApp
            </p>
          </div>
          <button
            type="button"
            onClick={endCheckout}
            className="flex h-9 w-9 items-center justify-center border border-black/15 text-paper/75 transition-colors hover:border-paper hover:text-paper"
            aria-label="Tutup checkout"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>

        <div className="grid gap-0 md:grid-cols-[1.15fr_0.85fr]">
          {/* form */}
          <form onSubmit={submit} className="order-2 p-5 md:order-1 md:p-6">
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    Nama lengkap
                  </span>
                  <input
                    name="nama"
                    required
                    autoComplete="name"
                    placeholder="Nama penerima"
                    className="mt-2 w-full border-b border-black/20 bg-black/[0.03] px-2.5 pb-2.5 text-[14px] text-paper placeholder:text-steel focus:border-blue focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    Nomor WhatsApp
                  </span>
                  <input
                    name="wa"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="08xx xxxx xxxx"
                    className="mt-2 w-full border-b border-black/20 bg-black/[0.03] px-2.5 pb-2.5 text-[14px] text-paper placeholder:text-steel focus:border-blue focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  Alamat / patokan
                </span>
                <input
                  name="alamat"
                  required
                  autoComplete="street-address"
                  placeholder="Jalan, kelurahan, kota, kode pos"
                  className="mt-2 w-full border-b border-black/20 bg-black/[0.03] px-2.5 pb-2.5 text-[14px] text-paper placeholder:text-steel focus:border-blue focus:outline-none"
                />
              </label>

              <fieldset>
                <legend className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  Metode pembayaran
                </legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {METHODS.map((m) => (
                    <label
                      key={m.id}
                      className={`flex cursor-pointer items-start gap-2.5 border p-3 transition-colors duration-150 ${
                        method === m.id ? 'border-blue bg-blue/10' : 'border-black/15 hover:border-black/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="metode"
                        value={m.id}
                        checked={method === m.id}
                        onChange={() => setMethod(m.id)}
                        className="mt-0.5 h-3.5 w-3.5 accent-[#1B5BFF]"
                      />
                      <span>
                        <span className="block font-display text-[13px] font-semibold text-paper">
                          {m.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.12em] text-steel">
                          {m.note}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                  Catatan (opsional)
                </span>
                <textarea
                  name="catatan"
                  rows={2}
                  placeholder="Minta foto tambahan, ukuran insole, jam COD, dll."
                  className="mt-2 w-full resize-none border-b border-black/20 bg-black/[0.03] px-2.5 pb-2.5 text-[14px] leading-relaxed text-paper placeholder:text-steel focus:border-blue focus:outline-none"
                />
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary mt-6 w-full px-6 py-3.5 text-[10px]"
            >
              {done ? 'Pesanan terkirim — cek WhatsApp' : 'Pesan lewat WhatsApp'}
            </button>
            <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-steel">
              Tombol ini membuka WhatsApp dengan detail pesanan yang sudah terisi.
            </p>
            {done && (
              <p className="mt-3 border border-blue/40 bg-blue/10 px-3 py-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-blue-soft">
                Jika WhatsApp tidak terbuka, chat manual ke nomor yang sama dan kirim ulang ref di atas.
              </p>
            )}
          </form>

          {/* summary */}
          <div className="order-1 border-b border-black/10 bg-coal p-5 md:order-2 md:border-b-0 md:border-l md:p-6">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
              Ringkasan pesanan
            </h3>
            <ul className="mt-4 space-y-3">
              {checkoutFor.map((l) => (
                <li key={l.id} className="flex gap-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden bg-graphite">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.image} alt={l.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[12.5px] font-semibold leading-tight text-paper">
                      {l.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-steel">
                      {l.size} EU · {l.qty}x
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-paper">
                    {rupiah(l.price * l.qty)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2 border-t border-black/10 pt-4">
              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-steel">
                <span>Subtotal</span>
                <span className="text-paper">{rupiah(total)}</span>
              </div>
              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-steel">
                <span>Ongkir</span>
                <span className="text-steel">dikonfirmasi admin</span>
              </div>
              <div className="flex items-baseline justify-between pt-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50">
                  Total
                </span>
                <span className="font-display text-xl font-bold tracking-tight text-paper">
                  {rupiah(total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
