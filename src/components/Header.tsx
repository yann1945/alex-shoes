'use client';

import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { useCart } from './CartProvider';
import { WA_NUMBER, WA_NUMBER_DISPLAY } from '@/lib/data';

const NAV = [
  { label: 'Koleksi', href: '#koleksi' },
  { label: 'Kenapa', href: '#kenapa' },
  { label: 'Cerita', href: '#cerita' },
  { label: 'Support', href: '#support' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'Kontak', href: '#kontak' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, setDrawerOpen } = useCart();

  useEffect(() => {
    const sentinel = document.getElementById('nav-sentinel');
    if (!sentinel) {
      const onScroll = () => setScrolled(window.scrollY > 8);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener('scroll', onScroll);
    }
    const io = new IntersectionObserver(
      ([e]) => setScrolled(!e.isIntersecting),
      { threshold: 0 },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled || open
          ? 'border-b border-black/10 bg-white/72 backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-12 max-w-[1024px] items-center justify-between px-5">
        <a href="#atas" className="shrink-0" aria-label="AlexShoes">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-md px-2.5 py-2 text-[12px] leading-none text-ink/85 transition-colors duration-150 hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={`https://wa.me/${WA_NUMBER}`}
            className="hidden rounded-md px-2.5 py-2 text-[12px] text-ink/85 transition-colors hover:text-ink sm:inline-flex"
          >
            {WA_NUMBER_DISPLAY}
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] text-ink/85 transition-colors hover:text-ink"
            aria-label={`Buka keranjang, ${count} item`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M6 7h12l-1 13H7L6 7zM9 7V5a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="hidden sm:inline">Tas</span>
            <span
              className={`flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] ${
                count > 0 ? 'bg-blue text-white' : 'bg-black/[0.06] text-ink/60'
              }`}
            >
              {count}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-md text-ink/85 md:hidden"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
              {open ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 5h12M2 11h12" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-black/10 bg-white px-5 pb-8 pt-2 md:hidden">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block border-b border-black/[0.06] py-3.5 text-[17px] text-ink ${
                i === 0 ? '' : ''
              }`}
            >
              {n.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${WA_NUMBER}`}
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-blue px-4 py-3 text-[15px] text-white"
          >
            Chat WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
