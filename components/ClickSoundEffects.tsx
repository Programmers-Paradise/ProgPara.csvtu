"use client";

import { useEffect } from "react";
import { soundFx } from "@/lib/soundEffects";

export function ClickSoundEffects() {
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isButtonOrLink =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.getAttribute("role") === "button" ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer");

      if (isButtonOrLink) {
        const isPrimary =
          target.classList.contains("btn-glow") ||
          target.closest(".btn-glow") ||
          target.classList.contains("cartoon-btn") ||
          target.closest(".cartoon-btn");

        if (isPrimary) {
          soundFx.playActionBeep();
        } else {
          soundFx.playClick();
        }
      }
    };

    // Attach global click event listener (capture phase for zero-delay instant feedback)
    document.addEventListener("pointerdown", handlePointerDown, { capture: true, passive: true });

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, { capture: true } as any);
    };
  }, []);

  return null;
}
