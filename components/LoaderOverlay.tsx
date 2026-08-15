"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AIRobotMascot, DoodleSparkle } from "@/components/DoodleIllustrations";

interface LoaderOverlayProps {
  onEnter?: () => void;
}

export function LoaderOverlay({ onEnter }: LoaderOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [assemblyStage, setAssemblyStage] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  // Fast 2.2-second assembly loader timer
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setDismissed(true);
            if (onEnter) onEnter();
          }, 400);
          return 100;
        }

        const next = prev + 5;
        if (next > 30 && next < 60) setAssemblyStage(1);
        if (next >= 60 && next < 90) setAssemblyStage(2);
        if (next >= 90) setAssemblyStage(3);
        return next;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onEnter]);

  if (dismissed) return null;

  return (
    <div
      onClick={() => {
        if (onEnter) onEnter();
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0F] transition-all duration-500 cursor-pointer ${
        progress >= 100 ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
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

          {/* Assembling PPTS Emblem */}
          <div
            className={`absolute transition-all duration-500 flex items-center justify-center ${
              assemblyStage >= 1
                ? "translate-x-12 opacity-100 scale-100"
                : "translate-x-32 opacity-0 scale-50"
            }`}
          >
            <div className="relative p-4 bg-[#12111A] border-4 border-[#7C3AED] rounded-3xl shadow-[0_0_40px_rgba(124,58,237,0.6),4px_4px_0px_#A78BFA]">
              <Image
                src="/ppts-3.png"
                alt="PPTS Emblem Assembly"
                width={120}
                height={120}
                priority
                className="w-24 sm:w-28 h-auto object-contain drop-shadow-[0_0_20px_rgba(167,139,250,0.8)] animate-pulse"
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
          </div>
        </div>

        {/* Assembly Stage Text */}
        <div className="flex flex-col items-center gap-2">
          <div className="sticker-tag">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
            <span>
              {assemblyStage === 0 && "LOADING ASSETS..."}
              {assemblyStage === 1 && "INITIALIZING SOCIETY HUB..."}
              {assemblyStage === 2 && "PREPARING EXPERIENCE..."}
              {assemblyStage === 3 && "WELCOME TO PPTS!"}
            </span>
          </div>

          {/* Progress % Bar */}
          <div className="w-64 h-3 bg-[#161424] rounded-full overflow-hidden border-2 border-[#7C3AED]/50 p-0.5 mt-2">
            <div
              className="h-full bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#C4B5FD] rounded-full transition-all duration-150 ease-out shadow-[0_0_12px_#A78BFA]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="font-mono text-xs font-black text-[#A78BFA] mt-1">
            {progress}%
          </span>
        </div>

      </div>
    </div>
  );
}
