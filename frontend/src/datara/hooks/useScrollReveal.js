import { useEffect } from 'react';

/**
 * Observes `[data-reveal]` elements inside `containerRef` and adds `.in`
 * when they enter the viewport. Immediately reveals all elements if
 * `prefers-reduced-motion` is enabled or `IntersectionObserver` is unavailable.
 */
export default function useScrollReveal(containerRef) {
  useEffect(() => {
    const root = containerRef?.current || document;
    const targets = Array.from(root.querySelectorAll('[data-reveal]'));
    if (targets.length === 0) return undefined;

    const reduceMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [containerRef]);
}
