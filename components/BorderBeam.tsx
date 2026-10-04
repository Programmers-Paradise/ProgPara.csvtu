"use client";

import React from "react";

interface BorderBeamProps {
  size?: number;
  duration?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  className?: string;
}

export function BorderBeam({
  size = 200,
  duration = 6,
  borderWidth = 2,
  colorFrom = "#06B6D4",
  colorTo = "#8B5CF6",
  className = "",
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0 rounded-[inherit]"
        style={{
          border: `${borderWidth}px solid transparent`,
          WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      >
        <div
          className="absolute aspect-square animate-border-beam"
          style={{
            width: `${size}px`,
            offsetPath: `rect(0 100% 100% 0 round 1.5rem)`,
            background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
            animationDuration: `${duration}s`,
          }}
        />
      </div>

      <style jsx global>{`
        @keyframes border-beam {
          0% {
            offset-distance: 0%;
          }
          100% {
            offset-distance: 100%;
          }
        }
        .animate-border-beam {
          animation: border-beam 6s linear infinite;
        }
      `}</style>
    </div>
  );
}
