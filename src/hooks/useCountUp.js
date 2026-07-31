// ============================================================
// useCountUp — Animated number counter hook
// Usage: const count = useCountUp(target, { duration, start })
// ============================================================
import { useState, useEffect, useRef } from 'react';

const useCountUp = (target, options = {}) => {
  const {
    duration = 2000,      // ms
    start = 0,
    easing = 'easeOut',
    triggerOnMount = false, // if false, trigger via returned startCount()
  } = options;

  const [count, setCount] = useState(start);
  const [hasStarted, setHasStarted] = useState(triggerOnMount);
  const frameRef = useRef(null);

  const easings = {
    linear:  (t) => t,
    easeOut: (t) => 1 - Math.pow(1 - t, 3),
    easeIn:  (t) => t * t * t,
  };

  useEffect(() => {
    if (!hasStarted || target === null || target === undefined) return;

    const easeFn = easings[easing] || easings.easeOut;
    const startTime = performance.now();
    const range = target - start;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeFn(progress);
      setCount(Math.round(start + eased * range));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      }
    };

    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [hasStarted, target, duration, start, easing]);

  const startCount = () => setHasStarted(true);

  return { count, startCount };
};

export default useCountUp;
