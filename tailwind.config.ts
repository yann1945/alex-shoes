import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1d1d1f',
        coal: '#f5f5f7',
        graphite: '#ffffff',
        steel: '#6e6e73',
        paper: '#1d1d1f',
        bone: '#d2d2d7',
        blue: {
          DEFAULT: '#0071e3',
          deep: '#0058b0',
          soft: '#2997ff',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.06em',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(-50%,0,0)' },
        },
        riseIn: {
          '0%': { opacity: '0', transform: 'translate3d(0,24px,0)' },
          '100%': { opacity: '1', transform: 'translate3d(0,0,0)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.55' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        riseIn: 'riseIn .7s cubic-bezier(.22,1,.36,1) both',
        pulseRing: 'pulseRing 2.6s ease-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
