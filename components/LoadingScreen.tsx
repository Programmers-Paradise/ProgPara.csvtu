"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE, FILL, TIMELINE } from "@/lib/timeline";
import { UniversityText } from "./UniversityText";

const PHRASE = "PROGRAMMERS PARADISE TECHNICAL SOCIETY";

const WORDS = PHRASE.split(" ");

const FILL_EASE_FILL: [number, number, number, number] = [0.65, 0, 0.35, 1];

function fillDelayFor(index: number, reduced: boolean | null) {
  if (reduced) return 0;
  return FILL.fillStart + index * FILL.fillStagger;
}

/**
 * Per-glyph outline->solid fill.
 *
 * Each glyph is rendered twice:
 *  - an outlined (hollow) copy that is always present, and
 *  - a gradient copy layered immediately on top, clipped to the glyph's
 *    own bounding box and animated with an inset clip-path that rises from
 *    the bottom.
 *
 * Because the clip-path is applied per-glyph (and per-box), the letters
 * fill individually from the inside-out rather than sweeping in as one
 * rectangle across the sentence.
 */
function FillingGlyph({
  char,
  index,
  reduced,
}: {
  char: string;
  index: number;
  reduced: boolean | null;
}) {
  const delay = fillDelayFor(index, reduced);
  const duration = reduced ? 0.001 : FILL.fillGlyphDuration;

  return (
    <span className="relative inline-block" aria-hidden>
      {/* hollow outline, always present so the phrase stays legible */}
      <span className="block hollow-glyph">{char}</span>

      {/* gradient fill clipped as it rises from the glyph's bottom */}
      <motion.span
        className="fill-glyph absolute inset-0 block"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration, delay, ease: FILL_EASE_FILL }}
      >
        {char}
      </motion.span>
    </span>
  );
}

/**
 * Full-screen loading overlay.
 *
 * Sequence:
 *  0.00  black screen
 *  0.12  outlined letters fade in
 *  0.65  each glyph fills from its bottom, staggered left -> right
 *  ~2.9  phrase fully solid; held briefly
 *  ~3.0  loader blurs/fades away, revealing the existing homepage
 */
export function LoadingScreen({ visible }: { visible: boolean }) {
  const reduced = useReducedMotion();

  const wordStarts = WORDS.reduce<number[]>((acc, word) => {
    const previous = acc.length > 0 ? acc[acc.length - 1] : 0;
    acc.push(previous + word.length);
    return acc;
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ppts-loader"
          className="fixed inset-0 z-50 flex select-none flex-col items-center justify-center overflow-hidden bg-[#0A0A0F] px-4 sm:px-8"
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(10px)",
          }}
          transition={{
            duration: reduced ? 0.3 : TIMELINE.exitDuration,
            ease: EASE,
          }}
        >
          <div className="flex w-full max-w-[92rem] flex-col items-center gap-8 text-center sm:gap-10">
            <motion.div
              className="flex flex-wrap items-center justify-center gap-x-[0.34em] gap-y-[0.24em] uppercase phrasal-word"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: reduced ? 0.1 : FILL.outlineDuration,
                delay: FILL.outlineStart,
                ease: EASE,
              }}
            >
              {WORDS.map((word, wordIndex) => {
                const start = wordIndex === 0 ? 0 : wordStarts[wordIndex - 1];
                const length = word.length;

                return (
                  <span
                    key={wordIndex}
                    className="inline-flex whitespace-nowrap phrasal-word"
                  >
                    {Array.from({ length }).map((_, letterIndex) => (
                      <FillingGlyph
                        key={letterIndex}
                        char={word[letterIndex]}
                        index={start + letterIndex}
                        reduced={reduced}
                      />
                    ))}
                  </span>
                );
              })}
            </motion.div>

            <UniversityText />
          </div>

          {/* Subtle Hidden Watermark */}
          <span
            className="absolute bottom-4 right-6 font-mono font-black text-[#A78BFA]/[0.18] text-[10px] pointer-events-none select-none tracking-widest z-10"
            aria-hidden="true"
          >
            AK
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}