/**
 * Shared timeline values for the loading sequence.
 * All durations are in seconds.
 *
 * `LOADER_TOTAL_MS` is the moment the loader finishes its hold and the
 * exit (fade/blur) animation begins, revealing the existing homepage.
 */
export const TIMELINE = {
  /** Society title/wrap horizontal reveal */
  titleStart: 0.2,
  titleDuration: 1.6,

  /** CSVTU UTD fade/slide-in (used by UniversityText) */
  universityStart: 2.05,
  universityDuration: 0.7,

  /* Legacy values referenced by PPTSLogoAnimation / MainStage */
  logoStart: 2.35,
  logoDuration: 0.7,
  fillStart: 3.1,
  fillDuration: 3.0,

  /** Loader exit / transition overlay */
  exitDuration: 1.15,

  /** Reveal of the main content after the loader fades */
  contentDelay: 0.2,
} as const;

/* Per-glyph outline->solid fill sequence for the loading phrase */
export const FILL = {
  /* outlined letters fade in */
  outlineStart: 0.12,
  outlineDuration: 0.55,

  /* each glyph starts filling from the bottom */
  fillStart: 0.65,
  fillStagger: 0.03,
  fillGlyphDuration: 0.6,

  /* hold after 100% before the loader fades away */
  holdDuration: 0.55,
} as const;

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FILL_EASE: [number, number, number, number] = [0.77, 0, 0.175, 1];

/**
 * Number of letters to stagger through. "PROGRAMMERS PARADISE TECHNICAL
 * SOCIETY" has 35 glyphs (spaces are decorative gaps, not filled).
 */
const LETTER_COUNT = 35;

const fillEnd =
  FILL.fillStart +
  (LETTER_COUNT - 1) * FILL.fillStagger +
  FILL.fillGlyphDuration +
  FILL.holdDuration;

/** Total time (ms) the loading screen stays visible before its exit. */
export const LOADER_TOTAL_MS = Math.round(fillEnd * 1000);