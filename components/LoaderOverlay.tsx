"use client";

import { useEffect, useRef, useState } from "react";
import { WrenchIcon, CodeBracketsIcon } from "@/components/Icons";
import Image from "next/image";

interface LoaderOverlayProps {
  onEnter?: () => void;
}

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  color: string;
}

interface BlastParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
}

export function LoaderOverlay({ onEnter }: LoaderOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [isExploding, setIsExploding] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const blastParticlesRef = useRef<BlastParticle[]>([]);
  const shockwaveRadiusRef = useRef(0);

  // Progress counter timer
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsLoaded(true);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  // Canvas particle animation (Circular orbiting particles + Click blast)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Orbiting Ring Particles around middle center
    const colors = ["#7C3AED", "#8B5CF6", "#A78BFA", "#C4B5FD"];
    const rings = [
      { radius: 140, count: 18, speed: 0.008 },
      { radius: 240, count: 26, speed: -0.005 },
      { radius: 360, count: 34, speed: 0.003 },
    ];

    const orbitParticles: { ringIdx: number; angle: number; size: number; color: string }[] = [];
    rings.forEach((ring, rIdx) => {
      for (let i = 0; i < ring.count; i++) {
        orbitParticles.push({
          ringIdx: rIdx,
          angle: (i / ring.count) * Math.PI * 2,
          size: Math.random() * 2.5 + 1.5,
          color: colors[i % colors.length],
        });
      }
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw Orbiting Particles & Ring Lines
      if (!isExploding) {
        // Draw subtle ring orbits
        rings.forEach((ring) => {
          ctx.beginPath();
          ctx.arc(centerX, centerY, ring.radius, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(124, 58, 237, 0.18)";
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        // Compute particle screen positions
        const particlePositions: { x: number; y: number; color: string }[] = [];

        orbitParticles.forEach((p) => {
          const ring = rings[p.ringIdx];
          p.angle += ring.speed;

          const px = centerX + Math.cos(p.angle) * ring.radius;
          const py = centerY + Math.sin(p.angle) * ring.radius;
          particlePositions.push({ x: px, y: py, color: p.color });

          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        });

        // Draw connections between nearby particles
        for (let i = 0; i < particlePositions.length; i++) {
          for (let j = i + 1; j < particlePositions.length; j++) {
            const dx = particlePositions[i].x - particlePositions[j].x;
            const dy = particlePositions[i].y - particlePositions[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 90) {
              ctx.beginPath();
              ctx.moveTo(particlePositions[i].x, particlePositions[i].y);
              ctx.lineTo(particlePositions[j].x, particlePositions[j].y);
              ctx.strokeStyle = `rgba(167, 139, 250, ${0.3 * (1 - dist / 90)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }

      // Draw Explosive Particle Blast on click
      if (isExploding) {
        // Expanding Shockwave Ring
        shockwaveRadiusRef.current += 24;
        ctx.beginPath();
        ctx.arc(centerX, centerY, shockwaveRadiusRef.current, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 139, 250, ${Math.max(0, 1 - shockwaveRadiusRef.current / (width * 0.8))})`;
        ctx.lineWidth = 4;
        ctx.stroke();

        // Update and draw blast particles
        blastParticlesRef.current.forEach((bp, idx) => {
          bp.x += bp.vx;
          bp.y += bp.vy;
          bp.alpha -= bp.decay;

          if (bp.alpha > 0) {
            ctx.beginPath();
            ctx.arc(bp.x, bp.y, bp.size, 0, Math.PI * 2);
            ctx.fillStyle = bp.color;
            ctx.globalAlpha = Math.max(0, bp.alpha);
            ctx.fill();
            ctx.globalAlpha = 1.0;
          }
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isExploding]);

  const handleEnterClick = () => {
    if (isExploding) return;

    setIsExploding(true);
    const canvas = canvasRef.current;
    const centerX = (canvas?.width || window.innerWidth) / 2;
    const centerY = (canvas?.height || window.innerHeight) / 2;

    // Generate 140 radial blast particles
    const blastColors = ["#7C3AED", "#8B5CF6", "#A78BFA", "#C4B5FD", "#6D28D9", "#F5F3FF"];
    const particles: BlastParticle[] = [];

    for (let i = 0; i < 140; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 18 + 6;
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 6 + 2,
        color: blastColors[Math.floor(Math.random() * blastColors.length)],
        alpha: 1.0,
        decay: Math.random() * 0.02 + 0.015,
      });
    }

    blastParticlesRef.current = particles;
    shockwaveRadiusRef.current = 10;

    // Fade out and dismiss after blast animation finishes
    setTimeout(() => {
      setDismissed(true);
      window.scrollTo(0, 0);
      if (onEnter) onEnter();
    }, 650);
  };

  if (dismissed) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0F] transition-opacity duration-500 ${
        isExploding ? "opacity-0 transition-opacity duration-700 delay-300 pointer-events-none" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Ambient Radial Gradient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1A102F]/60 via-[#0A0A0F] to-[#050508] pointer-events-none" />

      <div
        className={`relative z-10 flex flex-col items-center text-center gap-4 px-6 max-w-lg transition-transform duration-500 ${
          isExploding ? "scale-110 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Header Badge */}
        <div className="flex items-center gap-2 mb-1 bg-[#12111A]/90 border border-[#7C3AED]/50 px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(124,58,237,0.25)] backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA] animate-ping" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C4B5FD] font-bold">
            PROGPARA // INITIALIZING
          </span>
        </div>

        {/* PPTS Logo Image replacing middle text */}
        <div className="relative mt-16 mb-4 py-2 flex items-center justify-center">
          <div className="absolute inset-0 bg-[#7C3AED]/25 rounded-full blur-3xl animate-pulse" />
          <Image
            src="/ppts-3.png"
            alt="Programmers Paradise Technical Society (PPTS)"
            width={240}
            height={240}
            priority
            className="relative z-10 w-44 sm:w-56 h-auto object-contain drop-shadow-[0_0_30px_rgba(167,139,250,0.5)]"
          />
        </div>

        {/* Progress % */}
        <p className="font-mono text-2xl sm:text-3xl font-bold text-[#A78BFA] drop-shadow-[0_0_10px_rgba(167,139,250,0.3)]">
          {Math.min(progress, 100)}%
        </p>

        {/* ENTER SYSTEM Button */}
        <button
          onClick={handleEnterClick}
          className={`mt-4 px-8 py-3.5 rounded-xl font-mono text-xs font-black uppercase tracking-widest transition-all duration-300 shadow-md ${
            isLoaded
              ? "bg-[#7C3AED] text-white hover:bg-[#6D28D9] hover:scale-105 cursor-pointer animate-bounce shadow-[0_0_25px_rgba(124,58,237,0.6)]"
              : "bg-[#12111A] text-[#9C94B8] border border-[#7C3AED]/40 hover:border-[#A78BFA] hover:text-white cursor-pointer"
          }`}
        >
          ENTER SYSTEM
        </button>
      </div>
    </div>
  );
}
