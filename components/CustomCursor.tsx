"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

interface Spark {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  char: string;
}

const SPARK_CHARS = ["+", "×", "⚡", "•"];

export function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth GPU-accelerated spring followers
  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 50, mass: 0.1 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 50, mass: 0.1 });

  const ringX = useSpring(mouseX, { stiffness: 400, damping: 30, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 400, damping: 30, mass: 0.4 });

  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // Active Click Ripples & Sparks
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const [sparks, setSparks] = useState<Spark[]>([]);

  const handlePointerDown = useCallback((e: MouseEvent) => {
    setIsClicked(true);
    const id = Date.now() + Math.random();
    const x = e.clientX;
    const y = e.clientY;

    // Spawn expanding shockwave ring
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);

    // Spawn radial cyber sparks
    const newSparks: Spark[] = Array.from({ length: 4 }, (_, i) => ({
      id: id + i,
      x,
      y,
      angle: (i * Math.PI) / 2 + (Math.random() - 0.5) * 0.4,
      distance: Math.random() * 25 + 20,
      char: SPARK_CHARS[i % SPARK_CHARS.length],
    }));

    setSparks((prev) => [...prev.slice(-8), ...newSparks]);
  }, []);

  const handlePointerUp = useCallback(() => {
    setIsClicked(false);
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isTouch || isSmallScreen);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const buttonOrLink =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.getAttribute("role") === "button" ||
        target.classList.contains("cursor-pointer");

      if (buttonOrLink) {
        setIsHovered(true);
        if (target.closest("#gallery")) {
          setCursorText("VIEW");
        } else if (target.closest("#projects")) {
          setCursorText("OPEN");
        } else if (target.closest("#clubs")) {
          setCursorText("BUILD");
        } else {
          setCursorText("");
        }
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [mouseX, mouseY, handlePointerDown, handlePointerUp]);

  // Clean up finished ripples after animation finishes
  const removeRipple = (id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  };

  const removeSpark = (id: number) => {
    setSparks((prev) => prev.filter((s) => s.id !== id));
  };

  if (isMobile) return null;

  return (
    <div className="hidden md:block">
      {/* 1. Precision Cursor Center Dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-[#A78BFA] rounded-full pointer-events-none z-[9999] transform-gpu will-change-transform shadow-[0_0_10px_#A78BFA]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicked ? 0.6 : isHovered ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 600, damping: 25 }}
      />

      {/* 2. Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 border-2 border-[#7C3AED] rounded-2xl pointer-events-none z-[9998] flex items-center justify-center bg-[#1A1729]/30 backdrop-blur-xs shadow-[2px_2px_0px_#7C3AED] transform-gpu will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 48 : 36,
          height: isHovered ? 48 : 36,
          scale: isClicked ? 0.75 : isHovered ? 1.15 : 1,
          borderColor: isClicked ? "#06B6D4" : isHovered ? "#A78BFA" : "#7C3AED",
        }}
        transition={{ type: "spring", stiffness: 450, damping: 22 }}
      >
        {isHovered && cursorText && (
          <span className="font-mono text-[9px] font-black text-[#F5F3FF] tracking-wider uppercase select-none">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* 3. Interactive Click Shockwave Rings Layer */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.9, scale: 0.2 }}
            animate={{ opacity: 0, scale: 2.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            onAnimationComplete={() => removeRipple(ripple.id)}
            className="fixed w-10 h-10 rounded-full border-2 border-[#A78BFA] bg-[#06B6D4]/10 shadow-[0_0_15px_#06B6D4] pointer-events-none z-[9997]"
            style={{
              left: ripple.x - 20,
              top: ripple.y - 20,
            }}
          />
        ))}
      </AnimatePresence>

      {/* 4. Radial Cyber Spark Particle Burst Layer */}
      <AnimatePresence>
        {sparks.map((spark) => {
          const targetX = Math.cos(spark.angle) * spark.distance;
          const targetY = Math.sin(spark.angle) * spark.distance;

          return (
            <motion.span
              key={spark.id}
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.8 }}
              animate={{ opacity: 0, x: targetX, y: targetY, scale: 1.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              onAnimationComplete={() => removeSpark(spark.id)}
              className="fixed font-mono text-[10px] font-extrabold text-[#06B6D4] pointer-events-none z-[9997] select-none shadow-[0_0_8px_#06B6D4]"
              style={{
                left: spark.x,
                top: spark.y,
              }}
            >
              {spark.char}
            </motion.span>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
