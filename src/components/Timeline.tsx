'use client';

import { useEffect, useRef, useState } from 'react';
import { TIMELINE, OWNER } from '@/lib/data';

export default function Timeline() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - rect.top) / Math.max(1, total)));
      setProgress(p);
      setActive(Math.min(TIMELINE.length - 1, Math.floor(p * TIMELINE.length + 0.001)));
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="cerita" className="relative scroll-mt-24 border-b border-black/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Awal perjalanan</span>
            <h2 className="display-xl mt-4 text-[clamp(2.2rem,5vw,4rem)] text-paper">
              Dari satu rak
              <br />
              <span className="text-steel">di kamar.</span>
            </h2>
          </div>
          <div className="max-w-[34ch]">
            <p className="text-[14px] leading-relaxed text-paper/50">
              Lima tahun, satu prinsip yang tidak berubah: jangan pernah menjual sepatu yang kamu
              sendiri tidak mau pakai.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-steel">
              {OWNER.name} · {OWNER.role}
            </p>
          </div>
        </div>

        <div ref={wrapRef} className="mt-14 grid gap-10 md:grid-cols-[180px_1fr] md:gap-14">
          {/* sticky year */}
          <div className="md:sticky md:top-[110px] md:self-start">
            <div className="font-display text-[clamp(3.4rem,8vw,5.6rem)] font-extrabold leading-none tracking-tightest text-paper">
              {TIMELINE[active].year}
            </div>
            <div className="mt-5 h-[3px] w-full bg-black/10">
              <div
                className="h-full bg-blue transition-[width] duration-150 ease-out"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/30">
              {String(active + 1).padStart(2, '0')} / 0{TIMELINE.length}
            </p>
          </div>

          {/* entries */}
          <ol className="relative border-l border-black/10 pl-6 md:pl-10">
            {TIMELINE.map((t, i) => {
              const isActive = i === active;
              const done = i < active;
              return (
                <li key={t.year} className="relative pb-10 last:pb-0">
                  <span
                    className={`absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border transition-colors duration-300 md:-left-[45px] ${
                      isActive
                        ? 'border-blue bg-blue'
                        : done
                          ? 'border-blue/60 bg-blue/60'
                          : 'border-black/20 bg-white'
                    }`}
                  />
                  <div
                    className={`transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-45'
                    }`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-blue/80">
                      {t.year}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-paper md:text-2xl">
                      {t.title}
                    </h3>
                    <p className="mt-2 max-w-[58ch] text-[14px] leading-relaxed text-steel">
                      {t.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
