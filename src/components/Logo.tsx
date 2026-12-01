export function Logo({ className = '', showWord = true }: { className?: string; showWord?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        className="h-8 w-8 shrink-0"
        role="img"
        aria-label="AlexShoes"
      >
        <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9" fill="#0A0A0B" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
        {/* speed-chevron monogram: three angled bars forming an A */}
        <path d="M9 29.6 L19.4 10.4 L24.6 10.4 L14.2 29.6 Z" fill="#F4F4F2" />
        <path d="M17.6 29.6 L28 10.4 L33.2 10.4 L22.8 29.6 Z" fill="#1B5BFF" />
        <path d="M13.4 24.2 L26.6 24.2 L25.4 27.1 L14.6 27.1 Z" fill="#F4F4F2" opacity="0.85" />
      </svg>
      {showWord && (
        <span className="hidden font-display text-[15px] font-bold uppercase tracking-[0.24em] text-paper sm:inline">
          Alex<span className="text-blue">/</span>Shoes
        </span>
      )}
    </span>
  );
}
