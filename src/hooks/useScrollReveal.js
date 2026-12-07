import { useEffect, useRef, useState } from 'react';

/**
 * Observes an element and sets `isVisible` to true once it enters the viewport.
 */
export function useScrollReveal(options = { threshold: 0.14 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
  }, [options.threshold]);

  return [ref, isVisible];
}
