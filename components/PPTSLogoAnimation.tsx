"use client";

import { motion } from "framer-motion";
import { EASE, FILL_EASE, TIMELINE } from "@/lib/timeline";

const VIEW_W = 1000;
const VIEW_H = 320;

/**
 * Large typographic loading element "PPTS".
 *
 * The letters render as hollow/outlined geometry and progressively fill
 * from left to right. The filled portion is painted with a repeating
 * pattern of the full society name, so the block letters visually appear
 * to be occupied by PROGRAMMERS PARADISE TECHNICAL SOCIETY.
 *
 * `mode`:
 *  - "loader" — runs the full entrance + fill timeline.
 *  - "static" — renders fully filled, no entrance animation (main site).
 */
export function PPTSLogoAnimation({
  mode = "loader",
  className = "",
}: {
  mode?: "loader" | "static";
  className?: string;
}) {
  const revealClip =
    mode === "loader"
      ? {
          initial: { clipPath: "inset(0 100% 0 0)" },
          animate: { clipPath: "inset(0 0% 0 0)" },
          transition: {
            delay: TIMELINE.fillStart,
            duration: TIMELINE.fillDuration,
            ease: FILL_EASE,
          },
        }
      : { initial: { clipPath: "inset(0 0% 0 0)" } };

  return (
    <motion.svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className={`ppts-glow select-none ${className}`}
      initial={mode === "loader" ? { opacity: 0, scale: 0.94 } : { opacity: 1 }}
      animate={
        mode === "loader" ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }
      }
      transition={{
        opacity: {
          delay: mode === "loader" ? TIMELINE.logoStart : 0,
          duration: mode === "loader" ? TIMELINE.logoDuration : 0.8,
          ease: EASE,
        },
        scale: {
          delay: mode === "loader" ? TIMELINE.logoStart : 0,
          duration: mode === "loader" ? TIMELINE.logoDuration : 0.8,
          ease: EASE,
        },
      }}
      role="img"
      aria-label="PPTS"
    >
      <defs>
        <linearGradient
          id="ppts-grad"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2={VIEW_W}
          y2="0"
        >
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="28%" stopColor="#c4b5fd" />
          <stop offset="52%" stopColor="#8fb4ff" />
          <stop offset="76%" stopColor="#60b6ff" />
          <stop offset="100%" stopColor="#38d7f0" />
        </linearGradient>

        {/* Full society name, tiled to fill the block letters */}
        <pattern
          id="ppts-fill"
          patternUnits="userSpaceOnUse"
          width={VIEW_W}
          height="56"
          x="0"
          y="0"
        >
          <text
            x="12"
            y="40"
            fontSize="23"
            fontWeight="600"
            letterSpacing="1.5"
            fill="#f2edff"
            opacity="0.92"
          >
            PROGRAMMERS PARADISE TECHNICAL SOCIETY
          </text>
        </pattern>
      </defs>

      {/* Entrance glow that accompanies the fill */}
      {mode === "loader" && (
        <motion.rect
          className="ppts-aura"
          x="0"
          y="-40"
          width={VIEW_W}
          height={VIEW_H + 80}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: TIMELINE.fillStart,
            duration: TIMELINE.fillDuration * 0.7,
            ease: EASE,
          }}
        />
      )}

      {/* Filled letters — progressively revealed left -> right */}
      <motion.g {...revealClip}>
        <text
          className="ppts-letters"
          x={VIEW_W / 2}
          y="262"
          fontSize="230"
          fill="url(#ppts-grad)"
        >
          PPTS
        </text>
        <text
          className="ppts-letters"
          x={VIEW_W / 2}
          y="262"
          fontSize="230"
          fill="url(#ppts-fill)"
        >
          PPTS
        </text>
      </motion.g>

      {/* Crisp outline maintained on top of the fill */}
      <text
        className="ppts-letters"
        x={VIEW_W / 2}
        y="262"
        fontSize="230"
        fill="none"
        stroke="url(#ppts-grad)"
        strokeWidth="3"
        strokeLinejoin="round"
      >
        PPTS
      </text>

      <text
        x="980"
        y="312"
        fill="#a78bfa"
        opacity="0.18"
        fontSize="12"
        fontFamily="monospace"
        fontWeight="bold"
        textAnchor="end"
      >
        AK
      </text>
    </motion.svg>
  );
}
