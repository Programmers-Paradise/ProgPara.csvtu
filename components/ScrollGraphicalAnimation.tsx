"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  char: string;
  color: string;
  rotation: number;
  rotSpeed: number;
}

const CODE_CHARS = ["</>", "{ }", "0101", "O(1)", "AI", "GIT", "⚡", "01", "PPTS", "λ"];
const COLORS = ["#06B6D4", "#8B5CF6", "#10B981", "#F59E0B", "#EC4899", "#A78BFA"];

export function ScrollGraphicalAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollYProgress } = useScroll();

  // Dynamic transforms derived from scroll position (smoothed natively by Lenis)
  const circuitPathOffset = useTransform(scrollYProgress, [0, 1], [1000, 0]);
  const orbRotation = useTransform(scrollYProgress, [0, 1], [0, 540]);
  const nodeScale = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0.85, 1.15, 0.95, 1.1, 1]);
  const nodeOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.35, 0.75, 0.75, 0.4]);

  // Ultra-Lightweight 60fps HTML5 Canvas Code Stream (Zero shadowBlur overhead)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let lastScrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let scrollVelocity = 0;

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    // Lightweight particle count (18 max for smooth performance on all GPUs)
    const particleCount = Math.min(18, Math.floor(width / 60));
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 10 + 11,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.6 - 0.2,
      opacity: Math.random() * 0.45 + 0.2,
      char: CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
    }));

    const render = () => {
      // Calculate scroll velocity passively without triggering layout reads
      const deltaScroll = targetScrollY - lastScrollY;
      scrollVelocity = scrollVelocity * 0.85 + deltaScroll * 0.15;
      lastScrollY = targetScrollY;

      ctx.clearRect(0, 0, width, height);

      const isFastScroll = Math.abs(scrollVelocity) > 3;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.y -= p.speedY + scrollVelocity * 0.06;
        p.x += p.speedX;
        p.rotation += p.rotSpeed;

        if (p.y < -30) p.y = height + 30;
        if (p.y > height + 30) p.y = -30;
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        ctx.font = `bold ${p.size}px monospace`;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;

        ctx.fillText(p.char, 0, 0);

        // Fast scroll motion streak using simple low-cost alpha offset
        if (isFastScroll) {
          ctx.globalAlpha = p.opacity * 0.35;
          ctx.fillText(p.char, 0, scrollVelocity * 0.6);
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <aside
      aria-label="Scroll graphical visualizer background"
      className="fixed inset-0 w-full h-full z-[1] pointer-events-none overflow-hidden transform-gpu"
    >
      {/* 1. Optimized 60fps HTML5 Canvas Particle Stream Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-50 mix-blend-screen pointer-events-none transform-gpu"
      />

      {/* 2. Left Side SVG Neon Circuit Trace Line */}
      <svg
        className="absolute left-2 sm:left-6 top-0 h-full w-20 hidden md:block opacity-35 transform-gpu"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M 50 0 V 150 L 80 200 V 400 L 20 450 V 700 L 60 750 V 1000"
          stroke="#7C3AED"
          strokeWidth="2.5"
          strokeDasharray="1000"
          style={{ strokeDashoffset: circuitPathOffset }}
        />
      </svg>

      {/* 3. Right Side SVG Neon Circuit Trace Line */}
      <svg
        className="absolute right-2 sm:right-6 top-0 h-full w-20 hidden md:block opacity-35 transform-gpu"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M 50 0 V 220 L 20 270 V 550 L 75 600 V 850 L 30 900 V 1000"
          stroke="#EC4899"
          strokeWidth="2.5"
          strokeDasharray="1000"
          style={{ strokeDashoffset: circuitPathOffset }}
        />
      </svg>

      {/* 4. Lightweight Margin Tech Widgets */}
      <motion.div
        className="absolute top-[20%] left-[2%] hidden xl:flex flex-col items-center pointer-events-none transform-gpu"
        style={{ scale: nodeScale, opacity: nodeOpacity, rotate: orbRotation }}
      >
        <div className="w-14 h-14 rounded-full border-2 border-dashed border-[#06B6D4] flex items-center justify-center bg-[#09121D]/60 backdrop-blur-xs">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#06B6D4] to-[#8B5CF6]" />
        </div>
      </motion.div>

      <motion.div
        className="absolute top-[80%] right-[1.5%] hidden xl:flex flex-col items-center pointer-events-none transform-gpu z-20"
        style={{ scale: nodeScale, opacity: nodeOpacity }}
      >
        <div className="w-14 h-14 rounded-2xl border-2 border-[#10B981]/80 flex items-center justify-center bg-[#091D17]/80 backdrop-blur-xs rotate-45 shadow-[0_0_20px_rgba(16,185,129,0.5)]">
          <motion.div style={{ rotate: orbRotation }} className="-rotate-45">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
              <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </aside>
  );
}
