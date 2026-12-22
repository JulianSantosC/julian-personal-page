'use client';

import { useEffect } from 'react';

export function Motion() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>('.hero');
    const sections = document.querySelectorAll<HTMLElement>('[data-reveal]');
    let frame = 0;

    const paint = () => {
      const range = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--reading', String(range > 0 ? window.scrollY / range : 0));
      if (hero && !motion.matches) {
        const progress = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
        hero.style.setProperty('--hero-shift', `${progress * 62}px`);
        hero.style.setProperty('--hero-turn', `${progress * 22}deg`);
      }
      frame = 0;
    };
    const queue = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    // Keep content visible until the first observer result.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        element.dataset.visible = String(entry.isIntersecting || entry.boundingClientRect.top < 0);
      }
    }, { threshold: 0, rootMargin: '0px 0px -28px 0px' });

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    paint();

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return <div className="reading-progress" aria-hidden="true" />;
}
