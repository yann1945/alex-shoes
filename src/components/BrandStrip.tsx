import { BRANDS } from '@/lib/data';

export default function BrandStrip() {
  const items = [...BRANDS, ...BRANDS, ...BRANDS];
  return (
    <div className="relative overflow-hidden border-b border-black/10 bg-coal py-4">
      <div className="marquee-mask">
        <div className="flex w-max animate-marquee items-center">
          {items.map((b, i) => (
            <span key={`${b}-${i}`} className="flex items-center">
              <span className="px-7 font-display text-[13px] uppercase tracking-[0.3em] text-steel">
                {b}
              </span>
              <span className="h-1 w-1 rounded-full bg-blue/70" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
