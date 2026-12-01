'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

/**
 * Smooth scroll (Lenis) + scroll-linked CSS variables.
 *   --sy → raw scrollY in px (parallax layers)
 *   --sp → 0..1 page progress (top progress bar)
 * Fully bypassed when the user prefers reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;

    const publish = (scroll: number) => {
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      root.style.setProperty('--sy', `${scroll.toFixed(2)}px`);
      root.style.setProperty('--sp', Math.min(1, Math.max(0, scroll / max)).toFixed(4));
    };

    if (reduce) {
      const onScroll = () => publish(window.scrollY);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener('scroll', onScroll);
    }

    let cancelled = false;
    let rafId = 0;
    let instance: Lenis | null = null;
    let detachAnchors: (() => void) | null = null;

    void import('lenis').then(({ default: LenisCtor }) => {
      if (cancelled) return;

      const lenis = new LenisCtor({
        lerp: 0.085,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.15,
        smoothWheel: true,
        gestureOrientation: 'vertical',
      });
      instance = lenis;

      const loop = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);

      lenis.on('scroll', ({ scroll }: { scroll: number }) => publish(scroll));
      publish(window.scrollY);

      (window as unknown as Record<string, unknown>).__lenis = lenis;
      root.classList.add('lenis-on');

      const onClick = (ev: MouseEvent) => {
        const el = ev.target as HTMLElement | null;
        const link = el?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
        if (!link) return;
        const hash = link.getAttribute('href');
        if (!hash || hash === '#') return;
        const target = document.querySelector(hash);
        if (!target) return;
        ev.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -78, duration: 1.1 });
      };

      document.addEventListener('click', onClick);
      detachAnchors = () => document.removeEventListener('click', onClick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      detachAnchors?.();
      instance?.destroy();
      root.classList.remove('lenis-on');
      delete (window as unknown as Record<string, unknown>).__lenis;
    };
  }, []);

  return null;
}
