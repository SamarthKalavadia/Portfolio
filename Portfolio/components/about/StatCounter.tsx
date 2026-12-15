"use client";

import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number | string;
  suffix?: string;
  label: string;
  duration?: number;
}

export default function StatCounter({
  value,
  suffix = "",
  label,
  duration = 1800,
}: StatCounterProps) {
  const [currentCount, setCurrentCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  const numericValue = typeof value === "number" ? value : parseInt(value, 10);
  const isNumeric = !isNaN(numericValue);

  useEffect(() => {
    const el = elementRef.current;
    if (!el || !isNumeric) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let startTime: number | null = null;

          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeProgress * numericValue);
            setCurrentCount(current);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCurrentCount(numericValue);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [numericValue, duration, hasAnimated, isNumeric]);

  return (
    <div ref={elementRef} className="flex flex-col">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-mono">
          {isNumeric ? (hasAnimated ? currentCount : 0) : value}
        </span>
        {suffix && (
          <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-accent-cyan font-mono">
            {suffix}
          </span>
        )}
      </div>
      <span className="text-xs sm:text-sm font-mono tracking-wider text-primary-muted uppercase mt-2">
        {label}
      </span>
    </div>
  );
}
