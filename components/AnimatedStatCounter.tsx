"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

interface AnimatedStatCounterProps {
  value: string | number;
  duration?: number;
  className?: string;
}

export function AnimatedStatCounter({
  value,
  duration = 1.6,
  className = "",
}: AnimatedStatCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Parse string like "50+", "12+", "99.9%", "5", "#42"
  const stringVal = String(value);
  const match = stringVal.match(/^([^\d]*)([\d.]+)([^\d]*)$/);

  const prefix = match ? match[1] : "";
  const numericTarget = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : "";
  const isDecimal = match ? match[2].includes(".") : false;

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || numericTarget === 0) return;

    const controls = animate(0, numericTarget, {
      duration,
      ease: [0.16, 1, 0.3, 1], // Smooth deceleration curve
      onUpdate: (latest) => {
        setCount(isDecimal ? parseFloat(latest.toFixed(1)) : Math.floor(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, numericTarget, duration, isDecimal]);

  if (!match) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}
