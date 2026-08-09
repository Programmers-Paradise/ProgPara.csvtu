"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE, TIMELINE } from "@/lib/timeline";
import { PPTSLogoAnimation } from "./PPTSLogoAnimation";

/**
 * Minimal main website surface revealed once the loading sequence ends.
 * Uses the same brand language so the transition feels continuous.
 */
export function MainStage({ active }: { active: boolean }) {
  const reduced = useReducedMotion();

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_38%,rgba(124,58,237,0.1),transparent_70%)]" />

      <motion.div
        className="flex max-w-5xl flex-col items-center gap-6 sm:gap-7"
        initial={{ opacity: 0, y: 24 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{
          duration: reduced ? 0.4 : 1,
          delay: active ? TIMELINE.contentDelay : 0,
          ease: EASE,
        }}
      >
        <PPTSLogoAnimation mode="static" className="w-[min(56vw,360px)]" />

        <motion.h1
          className="text-brand-gradient font-extrabold uppercase text-[clamp(1.4rem,4vw,2.4rem)] leading-[1.16] tracking-[0.14em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: active ? 0.3 : 0, ease: EASE }}
        >
          PROGRAMMERS PARADISE TECHNICAL SOCIETY
        </motion.h1>

        <motion.p
          className="muted-blue-purple text-[10px] font-extralight uppercase tracking-[0.7em] sm:text-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: active ? 0.5 : 0, ease: EASE }}
        >
          CSVTU UTD
        </motion.p>

        <motion.button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 rounded-full border border-white/10 bg-white/[0.02] px-6 py-2 text-[10px] font-light uppercase tracking-[0.35em] text-[#cbbfff] transition-colors duration-300 hover:border-[#8fb4ff]/50 hover:bg-[#8fb4ff]/10 hover:text-white sm:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: reduced ? 0.3 : 0.8, delay: 0.8, ease: EASE }}
        >
          Replay Intro
        </motion.button>
      </motion.div>
    </main>
  );
}