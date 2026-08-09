"use client";

import { motion } from "framer-motion";
import { EASE, TIMELINE } from "@/lib/timeline";

/**
 * University abbreviation, kept understated beneath the society name.
 */
export function UniversityText() {
  return (
    <motion.p
      className="muted-blue-purple text-center text-[10px] font-extralight uppercase leading-none tracking-[0.55em] sm:text-xs sm:tracking-[0.7em]"
      initial={{ opacity: 0, y: 16, letterSpacing: "0.55em" }}
      animate={{ opacity: 1, y: 0, letterSpacing: ["0.55em", "0.55em", "0.7em"] }}
      transition={{
        duration: TIMELINE.universityDuration,
        delay: TIMELINE.universityStart,
        ease: EASE,
      }}
    >
      CSVTU UTD
    </motion.p>
  );
}