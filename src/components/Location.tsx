import { MAPS_EMBED, MAPS_LINK, OWNER, WA_NUMBER, WA_NUMBER_DISPLAY } from '@/lib/data';
import { Reveal } from './Reveal';

export default function Location() {
  return (
    <section id="lokasi" className="relative scroll-mt-24 border-b border-black/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Lokasi</span>
            <h2 className="display-xl mt-4 text-[clamp(2.2rem,5vw,3.9rem)] text-paper">
              Margonda,
              <br />
              <span className="text-steel">Depok.</span>
            </h2>
          </div>
          <p className="max-w-[34ch] text-[14px] leading-relaxed text-paper/50">
            Datang langsung untuk cek ukuran dan kondisi. Rumah, bukan ruko — jadi chat dulu
            sebelum ke lokasi.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <div className="relative h-[340px] overflow-hidden border border-black/10 bg-graphite md:h-[440px]">
              <iframe
                title="Lokasi AlexShoes di Google Maps"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[0.85] contrast-[1.05] invert-[0.92] hue-rotate-180"
                style={{ border: 0 }}
                allowFullScreen
              />
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost absolute bottom-3 left-3 bg-white/85 px-3.5 py-2 text-[10px] tracking-[0.18em]"
              >
                Buka di Google Maps
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M4 10L10 4M5 4h5v5" />
                </svg>
              </a>
            </div>
          </Reveal>

          <div className="lift flex flex-col justify-between gap-4 border border-black/10 bg-graphite p-6 md:p-7">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">
                Alamat
              </span>
              <p className="mt-3 font-display text-[17px] font-medium leading-snug tracking-tight text-paper">
                {OWNER.address}
              </p>

              <dl className="mt-6 space-y-3 border-t border-black/10 pt-5 text-[13px]">
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                    Jam buka
                  </dt>
                  <dd className="text-paper">10.00 — 20.00</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                    Hari
                  </dt>
                  <dd className="text-paper">Senin — Sabtu</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                    WhatsApp
                  </dt>
                  <dd className="text-paper">{WA_NUMBER_DISPLAY}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                    COD area
                  </dt>
                  <dd className="text-paper">Depok & sekitarnya</dd>
                </div>
              </dl>
            </div>

            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                'Halo AlexShoes, saya mau janjian untuk cek sepatu langsung di lokasi.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-5 py-3.5 text-[10px]"
            >
              Janjian via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
