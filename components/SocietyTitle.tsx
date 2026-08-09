"use client";

import { motion } from "framer-motion";
import { EASE, TIMELINE } from "@/lib/timeline";

/**
 * Primary society name. Rendered as solid gradient letters that are
 * progressively revealed from left to right via a clipped wipe.
 */
export function SocietyTitle() {
  return (
    <motion.h1
      className="text-brand-gradient text-center font-extrabold uppercase text-[clamp(1.7rem,5.2vw,3.4rem)] leading-[1.12] tracking-[0.08em] sm:tracking-[0.14em]"
      initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
      animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
      transition={{
        duration: TIMELINE.titleDuration,
        delay: TIMELINE.titleStart,
        ease: EASE,
      }}
    >
      <span className="block">
        PROGRAMMERS PARADISE TECHNICAL SOCIETY
      </span>
    </motion.h1>
  );
}