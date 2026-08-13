"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function ZoomBackground() {
  const { scrollYProgress } = useScroll();

  // Spring physics smoothing for 60fps butter-smooth scroll inertia
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 26,
    restDelta: 0.0001,
  });

  // Hardware-accelerated scale, opacity, and parallax Y transforms
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.75]);
  const opacity = useTransform(smoothProgress, [0, 0.5, 1], [0.45, 0.65, 0.8]);
  const y = useTransform(smoothProgress, [0, 1], ["0%", "8%"]);

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden bg-[#0A0A0F] transform-gpu">
      {/* Desktop Hardware-Accelerated Smooth Topography Image Layer */}
      <motion.div
        className="w-full h-full bg-center bg-cover bg-no-repeat transform-gpu hidden md:block"
        style={{
          backgroundImage: "url('/topography_neon.jpg')",
          scale,
          opacity,
          y,
          willChange: "transform, opacity",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      />

      {/* Mobile Hardware-Accelerated Smooth Topography Image Layer */}
      <motion.div
        className="w-full h-full bg-center bg-cover bg-no-repeat transform-gpu md:hidden"
        style={{
          backgroundImage: "url('/topography-mobile.png')",
          scale,
          opacity,
          y,
          willChange: "transform, opacity",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      />

      {/* Ambient static lighting glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[300px] sm:w-[550px] h-[300px] sm:h-[550px] bg-[#7C53F6]/15 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none transform-gpu" />
      <div className="absolute bottom-10 right-10 w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] bg-[#A78BFA]/15 rounded-full blur-[90px] sm:blur-[130px] pointer-events-none transform-gpu" />
    </div>
  );
}
