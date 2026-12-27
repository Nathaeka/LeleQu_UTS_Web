// Assisted-by: Antigravity:gemini-4-argon (2026-12-27)
import React, { useState, useEffect, useRef } from 'react';

const RouletteNumber = ({
  value = 0,
  duration = 1600,
  prefix = '',
  suffix = '',
  suffixClassName = 'text-xs sm:text-sm font-sans font-medium text-[#123F2E]/80',
}) => {
  const numericString = String(value).replace(/[^0-9]/g, '');
  const target = parseInt(numericString, 10) || 0;
  const [displayValue, setDisplayValue] = useState(target);
  const [hasStarted, setHasStarted] = useState(false);
  const spanRef = useRef(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || target === 0) {
      setDisplayValue(target);
      return;
    }

    let startTimestamp = null;
    const getRandomNumber = (num) => {
      const digits = Math.max(1, num.toString().length);
      const min = Math.pow(10, Math.max(0, digits - 1));
      const max = Math.pow(10, digits) - 1;
      return Math.floor(Math.random() * (max - min + 1)) + min;
    };

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = timestamp - startTimestamp;

      if (progress < duration) {
        setDisplayValue(getRandomNumber(target));
        animationId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    let animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [target, duration, hasStarted]);

  const formattedValue = displayValue.toLocaleString('id-ID');

  return (
    <span ref={spanRef} className="inline-flex items-baseline gap-1">
      {prefix && <span className="text-sm font-sans font-semibold">{prefix}</span>}
      <span className="font-mono font-bold tabular-nums">{formattedValue}</span>
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  );
};

export default RouletteNumber;
