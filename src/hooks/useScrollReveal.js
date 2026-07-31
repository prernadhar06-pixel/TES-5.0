// ============================================================
// useScrollReveal — IntersectionObserver-based scroll animations
// Usage: const ref = useScrollReveal()
//        <div ref={ref} className="reveal">...</div>
// ============================================================
import { useEffect, useRef } from 'react';

const useScrollReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reveal all .reveal children inside the observed element
            const targets = entry.target.querySelectorAll('.reveal');
            targets.forEach((t) => t.classList.add('visible'));

            // Also reveal the element itself if it has .reveal
            if (entry.target.classList.contains('reveal')) {
              entry.target.classList.add('visible');
            }

            // Stop observing once revealed
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: options.threshold ?? 0.12,
        rootMargin: options.rootMargin ?? '0px 0px -60px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return ref;
};

export default useScrollReveal;
