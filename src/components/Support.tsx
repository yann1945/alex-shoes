import { SUPPORT, FAQ } from '@/lib/data';
import { Reveal } from './Reveal';

export default function Support() {
  return (
    <section id="support" className="relative scroll-mt-24 border-b border-black/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <span className="eyebrow">Support</span>
            <h2 className="display-xl mt-4 text-[clamp(2.2rem,5vw,3.9rem)] text-paper">
              Sebelum kamu
              <br />
              <span className="text-steel">transfer.</span>
            </h2>
            <p className="mt-6 max-w-[40ch] text-[14px] leading-relaxed text-paper/50">
              Kami lebih suka kamu banyak bertanya dulu. Foto tambahan, ukuran insole, sampai
              video kondisi sol — semua bisa dikirim sebelum bayar.
            </p>

            <div className="mt-9 space-y-3">
              {SUPPORT.map((s, i) => (
                <Reveal key={s.title} delay={i * 70}>
                  <div className="lift flex gap-4 border border-black/10 bg-graphite p-5">
                    <span className="mt-0.5 font-mono text-[10px] text-blue">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-[16px] font-semibold tracking-tight text-paper">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-paper/50">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">
                Pertanyaan yang sering masuk
              </span>
              <span className="font-mono text-[10px] text-steel">{FAQ.length} item</span>
            </div>

            <div className="divide-y divide-black/10">
              {FAQ.map((f, i) => (
                <details key={f.q} className="group py-4" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                    <span className="font-display text-[15px] font-medium tracking-tight text-paper md:text-[17px]">
                      {f.q}
                    </span>
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center border border-black/20 text-steel transition-transform duration-200 group-open:rotate-45">
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M6 1v10M1 6h10" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[58ch] pr-10 text-[13.5px] leading-relaxed text-paper/50">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>

            <a
              href="#kontak"
              className="btn btn-ghost mt-8 px-5 py-3 text-[10px]"
            >
              Masih ada pertanyaan
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M2 7h10M8 3l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
