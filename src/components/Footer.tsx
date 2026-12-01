import { Logo } from './Logo';
import { OWNER, WA_NUMBER, WA_NUMBER_DISPLAY, MAPS_LINK } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-10 border-b border-black/10 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[36ch] text-[13.5px] leading-relaxed text-steel">
              Thrift sepatu original ber-grade dari Depok. Satu unit satu model, dinilai apa adanya,
              dikirim ke seluruh Indonesia.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-black/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/75 transition-colors duration-150 hover:border-blue hover:text-paper"
              >
                WhatsApp {WA_NUMBER_DISPLAY}
              </a>
              <a
                href={OWNER.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-black/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/75 transition-colors duration-150 hover:border-blue hover:text-paper"
              >
                IG @{OWNER.instagram}
              </a>
            </div>
          </div>

          <nav aria-label="Katalog">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">
              Katalog
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-steel">
              {['Nike', 'adidas', 'New Balance', 'Puma', 'Asics', 'Converse'].map((b) => (
                <li key={b}>
                  <a href="#koleksi" className="transition-colors duration-150 hover:text-paper">
                    {b}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Bantuan">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">
              Bantuan
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-steel">
              <li>
                <a href="#support" className="transition-colors duration-150 hover:text-paper">
                  Cara cek kondisi
                </a>
              </li>
              <li>
                <a href="#support" className="transition-colors duration-150 hover:text-paper">
                  Retur & penukaran
                </a>
              </li>
              <li>
                <a href="#lokasi" className="transition-colors duration-150 hover:text-paper">
                  Lokasi & jam buka
                </a>
              </li>
              <li>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-paper"
                >
                  Google Maps
                </a>
              </li>
              <li>
                <a href="#kontak" className="transition-colors duration-150 hover:text-paper">
                  Kontak
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* wordmark */}
        <div className="pointer-events-none select-none py-8">
          <span className="display-xl block whitespace-nowrap text-[clamp(3.4rem,15.5vw,13rem)] leading-[0.8] text-paper/[0.055]">
            Alex/Shoes
          </span>
        </div>

        <div className="flex flex-col gap-3 border-t border-black/10 py-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/30">
            © {new Date().getFullYear()} AlexShoes · {OWNER.city}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/30">
            Dikelola oleh {OWNER.name} · {OWNER.className}
          </p>
        </div>
      </div>
    </footer>
  );
}
