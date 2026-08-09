"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ReturnToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={scrollToTop}
          aria-label="Return to top"
          title="Return to Top"
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 flex items-center gap-2 bg-[#12111A]/95 text-[#C4B5FD] hover:text-white px-3.5 py-3.5 sm:px-4 sm:py-3.5 rounded-2xl border-2 border-[#7C3AED]/50 hover:border-[#A78BFA] shadow-[0_0_25px_rgba(124,58,237,0.45)] hover:shadow-[0_0_35px_rgba(167,139,250,0.7)] hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md group cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 text-[#A78BFA] group-hover:text-white group-hover:-translate-y-1 transition-transform duration-300" />
          <span className="hidden sm:inline font-mono text-xs font-bold uppercase tracking-wider text-[#C4B5FD] group-hover:text-white transition-colors">
            TOP
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
