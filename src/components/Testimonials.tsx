import { TESTIMONIALS } from '@/lib/data';

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} dari 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill={i < n ? '#0071e3' : 'none'}
          stroke={i < n ? '#0071e3' : 'rgba(0,0,0,0.18)'}
          strokeWidth="1.6"
        >
          <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z" />
        </svg>
      ))}
    </span>
  );
}

export default function Testimonials() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="relative overflow-hidden border-b border-black/10 py-20 md:py-24">
      <div className="mx-auto mb-10 flex max-w-[1400px] flex-wrap items-end justify-between gap-4 px-5 md:px-8">
        <div>
          <span className="eyebrow">Kata pembeli</span>
          <h2 className="display-xl mt-4 text-[clamp(2rem,4.4vw,3.4rem)] text-paper">
            Bukan kami yang bilang.
          </h2>
        </div>
        <p className="max-w-[30ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-paper/30">
          Ulasan dari pembeli yang sudah menerima barang
        </p>
      </div>

      <div className="marquee-mask">
        <div className="flex w-max animate-marquee gap-3.5 px-3 hover:[animation-play-state:paused]">
          {items.map((t, i) => (
            <figure
              key={`${t.name}-${i}`}
              data-sample="true"
              className="w-[300px] shrink-0 border border-black/10 bg-graphite p-5 md:w-[340px]"
            >
              <div className="flex items-center justify-between">
                <Stars n={t.rating} />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-steel">
                  terverifikasi
                </span>
              </div>
              <blockquote className="mt-4 text-[13.5px] leading-relaxed text-paper/75">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-2.5 border-t border-black/10 pt-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue/15 font-mono text-[10px] text-blue-soft">
                  {t.name.charAt(0)}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
                  {t.name} · {t.city}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-[1400px] px-5 font-mono text-[9px] uppercase tracking-[0.16em] text-paper/20 md:px-8">
        Catatan: teks ulasan di atas adalah contoh tampilan. Ganti dengan ulasan asli sebelum
        situs dipakai publik.
      </p>
    </section>
  );
}
