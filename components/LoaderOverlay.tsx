"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AIRobotMascot, DoodleSparkle, DoodleArrow } from "@/components/DoodleIllustrations";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderOverlayProps {
  onEnter?: () => void;
}

export function LoaderOverlay({ onEnter }: LoaderOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [assemblyStage, setAssemblyStage] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [dismissing, setDismissing] = useState(false);

  // Fast assembly loader timer
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }

        const next = prev + 5;
        if (next > 30 && next < 60) setAssemblyStage(1);
        if (next >= 60 && next < 90) setAssemblyStage(2);
        if (next >= 90) setAssemblyStage(3);
        return next;
      });
    }, 60);

    return () => clearInterval(timer);
  }, []);

  const handleEnterClick = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (dismissing || dismissed) return;

    setDismissing(true);

    // Call audio-start/unmute logic synchronously inside the user's click gesture stack
    if (onEnter) onEnter();

    setTimeout(() => {
      setDismissed(true);
    }, 400);
  };

  if (dismissed) return null;

  return (
    <div
      onClick={progress >= 100 ? handleEnterClick : undefined}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0F] transition-all duration-500 ${
        progress >= 100 ? "cursor-pointer" : ""
      } ${
        dismissing ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
      }`}
    >
      {/* Background Ambient Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1A102F]/80 via-[#0A0A0F] to-[#050508] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center gap-6 px-6 max-w-md">
        
        {/* Animated Assembly Scene: Cartoon Robot + Logo Formation */}
        <div className="relative w-64 h-56 flex items-center justify-center">
          
          {/* Cartoon Robot Mascot */}
          <div
            className={`absolute transition-all duration-500 ${
              assemblyStage >= 1 ? "-translate-x-20 scale-90" : "translate-x-0 scale-100"
            }`}
          >
            <AIRobotMascot size={110} className="animate-float-slow" />
          </div>

          {/* Assembling & Interactive PPTS Emblem */}
          <div
            onClick={progress >= 100 ? handleEnterClick : undefined}
            className={`absolute transition-all duration-500 flex items-center justify-center ${
              assemblyStage >= 1
                ? "translate-x-12 opacity-100 scale-100"
                : "translate-x-32 opacity-0 scale-50"
            } ${progress >= 100 ? "cursor-pointer group z-20" : ""}`}
            title={progress >= 100 ? "Click PPTS Logo to Enter" : undefined}
          >
            <div
              className={`relative p-4 bg-[#12111A] border-4 rounded-3xl transition-all duration-300 ${
                progress >= 100
                  ? "border-[#A78BFA] shadow-[0_0_50px_rgba(167,139,250,0.9),0_0_25px_#7C3AED,6px_6px_0px_#7C3AED] group-hover:scale-110 group-active:scale-95 animate-pulse"
                  : "border-[#7C3AED] shadow-[0_0_40px_rgba(124,58,237,0.6),4px_4px_0px_#A78BFA]"
              }`}
            >
              <Image
                src="/ppts-3.png"
                alt="PPTS Emblem Assembly"
                width={120}
                height={120}
                priority
                className="w-24 sm:w-28 h-auto object-contain drop-shadow-[0_0_20px_rgba(167,139,250,0.8)]"
              />
              {/* Energy Sparks */}
              {assemblyStage >= 2 && (
                <>
                  <div className="absolute -top-3 -right-3">
                    <DoodleSparkle size={28} color="#C4B5FD" />
                  </div>
                  <div className="absolute -bottom-3 -left-3">
                    <DoodleSparkle size={24} color="#A78BFA" />
                  </div>
                </>
              )}
            </div>

            {/* Cartoon Doodle Arrow pointing at PPTS Emblem when 100% ready */}
            <AnimatePresence>
              {progress >= 100 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  className="absolute -bottom-16 -right-16 sm:-right-20 flex flex-col items-center pointer-events-none z-30"
                >
                  <DoodleArrow
                    size={65}
                    color="#C4B5FD"
                    className="transform -rotate-135 filter drop-shadow-[0_0_8px_#A78BFA]"
                  />
                  <span className="font-mono text-[10px] font-black text-[#F5F3FF] bg-[#7C3AED] px-2.5 py-1 rounded-full border border-[#A78BFA] shadow-[0_0_15px_rgba(124,58,237,0.8)] tracking-wider uppercase whitespace-nowrap -mt-2">
                    CLICK LOGO TO ENTER ⚡
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Assembly Stage Text & Progress Section */}
        <div className="flex flex-col items-center gap-2 w-full">
          <div className="sticker-tag">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
            <span>
              {assemblyStage === 0 && "LOADING ASSETS..."}
              {assemblyStage === 1 && "INITIALIZING SOCIETY HUB..."}
              {assemblyStage === 2 && "PREPARING EXPERIENCE..."}
              {assemblyStage === 3 && "SYSTEMS READY & ASSEMBLED"}
            </span>
          </div>

          {/* Progress % Bar */}
          <div className="w-64 h-3 bg-[#161424] rounded-full overflow-hidden border-2 border-[#7C3AED]/50 p-0.5 mt-2">
            <div
              className="h-full bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#C4B5FD] rounded-full transition-all duration-150 ease-out shadow-[0_0_12px_#A78BFA]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Fixed-Height Action Slot to Prevent Layout Shift */}
          <div className="h-10 mt-2 w-full flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              {progress >= 100 ? (
                <motion.div
                  key="click-instruction"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A1729] border border-[#7C3AED]/60 text-[#C4B5FD] font-mono text-xs font-bold tracking-wider"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>TAP PPTS LOGO ABOVE TO START 🚀</span>
                </motion.div>
              ) : (
                <motion.span
                  key="progress-text"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="font-mono text-xs font-black text-[#A78BFA]"
                >
                  {progress}%
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
