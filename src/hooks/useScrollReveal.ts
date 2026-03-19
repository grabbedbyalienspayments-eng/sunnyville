import { useEffect, useRef, RefObject } from 'react';

interface ScrollRevealOptions {
  threshold?: number | number[];
  rootMargin?: string;
  root?: Element | null;
  once?: boolean;
}

export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options?: ScrollRevealOptions
): RefObject<T> {
  const ref = useRef<T>(null);
  const once = options?.once ?? true;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets: Element[] = el.hasAttribute('data-reveal')
      ? [el, ...Array.from(el.querySelectorAll('[data-reveal]'))]
      : Array.from(el.querySelectorAll('[data-reveal]'));

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          targets.forEach((t) => t.classList.add('revealed'));
          if (once) observer.unobserve(el);
        } else if (!once) {
          targets.forEach((t) => t.classList.remove('revealed'));
        }
      },
      {
        threshold: options?.threshold ?? 0.08,
        rootMargin: options?.rootMargin ?? '0px 0px -60px 0px',
        root: options?.root ?? null,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return ref as RefObject<T>;
}
