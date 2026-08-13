"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isTouch || isSmallScreen);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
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

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <div className="hidden md:block">
      {/* Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-[#A78BFA] rounded-full pointer-events-none z-[9999] shadow-[0_0_10px_rgba(167,139,250,0.8)]"
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
          scale: isHovered ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 50, mass: 0.1 }}
      />

      {/* Doodle Outer Ring with Optional Label */}
      <motion.div
        className="fixed top-0 left-0 border-2 border-[#7C3AED] rounded-2xl pointer-events-none z-[9998] flex items-center justify-center bg-[#1A1729]/40 backdrop-blur-[2px] shadow-[2px_2px_0px_#7C3AED]"
        animate={{
          x: mousePosition.x - (isHovered ? 24 : 18),
          y: mousePosition.y - (isHovered ? 24 : 18),
          width: isHovered ? 48 : 36,
          height: isHovered ? 48 : 36,
          scale: isHovered ? 1.15 : 1,
          borderColor: isHovered ? "#A78BFA" : "#7C3AED",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.5 }}
      >
        {isHovered && cursorText && (
          <span className="font-mono text-[9px] font-black text-[#F5F3FF] tracking-wider uppercase">
            {cursorText}
          </span>
        )}
      </motion.div>
    </div>
  );
}
