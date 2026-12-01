import { WHY } from '@/lib/data';
import { Reveal } from './Reveal';

export default function Why() {
  return (
    <section id="kenapa" className="relative scroll-mt-24 overflow-hidden border-b border-black/10 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Kenapa AlexShoes</span>
            <h2 className="display-xl mt-4 text-[clamp(2.2rem,5vw,4rem)] text-paper">
              Empat hal yang
              <br />
              <span className="text-steel">kami tidak kompromi.</span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14px] leading-relaxed text-paper/50">
            Thrift bukan berarti asal-asalan. Justru karena barangnya bekas, standar pengecekan
            harus lebih ketat daripada toko baru.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* big card */}
          <Reveal className="md:col-span-7">
            <article className="lift group relative h-full overflow-hidden border border-black/10 bg-graphite p-7 md:p-9">
              <div className="pointer-events-none absolute -right-10 -top-14 font-display text-[9rem] font-extrabold leading-none text-paper/[0.04] transition-colors duration-300 group-hover:text-blue/10">
                {WHY[0].kicker}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue">
                Prinsip
              </span>
              <h3 className="mt-5 max-w-[26ch] font-display text-3xl font-bold leading-[1.05] tracking-tight text-paper md:text-4xl">
                {WHY[0].title}
              </h3>
              <p className="mt-4 max-w-[52ch] text-[14px] leading-relaxed text-steel">
                {WHY[0].body}
              </p>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
                <li>· sol & tapak</li>
                <li>· jahitan</li>
                <li>· upper</li>
                <li>· insole</li>
                <li>· stikcode</li>
              </ul>
            </article>
          </Reveal>

          {/* stacked pair */}
          <div className="grid gap-4 md:col-span-5">
            {WHY.slice(1, 3).map((w) => (
              <Reveal key={w.kicker}>
                <article className="lift h-full border border-black/10 bg-graphite p-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-xl font-bold tracking-tight text-paper">
                      {w.title}
                    </h3>
                    <span className="font-mono text-[10px] text-steel">{w.kicker}</span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-paper/50">{w.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* wide bottom card */}
          <Reveal className="md:col-span-12" delay={80}>
            <article className="flex flex-col justify-between gap-6 border border-black/10 bg-graphite p-6 md:flex-row md:items-center md:p-7">
              <div className="flex items-start gap-5">
                <span className="mt-1 font-mono text-[10px] text-steel">{WHY[3].kicker}</span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-paper">
                    {WHY[3].title}
                  </h3>
                  <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-paper/50">
                    {WHY[3].body}
                  </p>
                </div>
              </div>
              <a
                href="#lokasi"
                className="btn btn-ghost shrink-0 px-5 py-3 text-[10px]"
              >
                Lihat lokasi
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
