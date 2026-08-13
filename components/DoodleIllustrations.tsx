"use client";

import React from "react";

interface DoodleProps {
  className?: string;
  size?: number;
  color?: string;
}

// 1. Cartoon AI Robot Mascot (GNOSVIA)
export function AIRobotMascot({ className = "", size = 120 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_8px_20px_rgba(124,58,237,0.4)] ${className}`}
    >
      {/* Antenna */}
      <line x1="100" y1="40" x2="100" y2="15" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
      <circle cx="100" cy="12" r="8" fill="#A78BFA" stroke="#F5F3FF" strokeWidth="3" className="animate-pulse" />
      
      {/* Head */}
      <rect x="50" y="40" width="100" height="75" rx="20" fill="#12111A" stroke="#8B5CF6" strokeWidth="5" />
      {/* Screen Frame */}
      <rect x="62" y="52" width="76" height="50" rx="12" fill="#1A1729" stroke="#7C6FE0" strokeWidth="3" />
      
      {/* Cartoon Eyes */}
      <ellipse cx="82" cy="74" rx="10" ry="12" fill="#A78BFA" />
      <circle cx="85" cy="70" r="4" fill="#F5F3FF" />
      <ellipse cx="118" cy="74" rx="10" ry="12" fill="#A78BFA" />
      <circle cx="121" cy="70" r="4" fill="#F5F3FF" />
      
      {/* Cute Wavy Mouth */}
      <path d="M90 90 Q100 98 110 90" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" fill="none" />
      
      {/* Neck */}
      <rect x="88" y="115" width="24" height="12" fill="#7C3AED" rx="4" />
      
      {/* Body */}
      <rect x="42" y="127" width="116" height="60" rx="18" fill="#161424" stroke="#8B5CF6" strokeWidth="5" />
      
      {/* Chestplate Buttons / Gauges */}
      <circle cx="70" cy="155" r="8" fill="#A78BFA" stroke="#12111A" strokeWidth="2" />
      <circle cx="100" cy="155" r="8" fill="#7C6FE0" stroke="#12111A" strokeWidth="2" />
      <circle cx="130" cy="155" r="8" fill="#C4B5FD" stroke="#12111A" strokeWidth="2" />
      
      {/* Heart / AI Core Indicator */}
      <path d="M100 172 L95 167 A4 4 0 0 1 100 162 A4 4 0 0 1 105 167 Z" fill="#8B5CF6" />
    </svg>
  );
}

// 2. Cartoon Robotic Arm & Microchip (NEXTRONIX)
export function RoboticArmIllustration({ className = "", size = 120 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_8px_20px_rgba(16,185,129,0.3)] ${className}`}
    >
      {/* Base Mount */}
      <rect x="40" y="160" width="120" height="24" rx="8" fill="#12111A" stroke="#10B981" strokeWidth="4" />
      <circle cx="100" cy="160" r="14" fill="#1A1729" stroke="#059669" strokeWidth="4" />
      
      {/* Joint 1 Arm Segment */}
      <path d="M100 160 L140 100" stroke="#10B981" strokeWidth="12" strokeLinecap="round" />
      <circle cx="140" cy="100" r="12" fill="#10B981" stroke="#F5F3FF" strokeWidth="3" />
      
      {/* Joint 2 Arm Segment */}
      <path d="M140 100 L90 50" stroke="#34D399" strokeWidth="10" strokeLinecap="round" />
      <circle cx="90" cy="50" r="9" fill="#059669" />
      
      {/* Robotic Claw */}
      <path d="M80 35 L90 50 L75 60" stroke="#F5F3FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M100 35 L90 50 L105 60" stroke="#F5F3FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      
      {/* Microchip being held */}
      <rect x="74" y="16" width="32" height="32" rx="6" fill="#161424" stroke="#10B981" strokeWidth="3" />
      <rect x="82" y="24" width="16" height="16" rx="3" fill="#34D399" />
      
      {/* Sparkles */}
      <path d="M60 25 L65 30 L60 35 L55 30 Z" fill="#F5F3FF" />
    </svg>
  );
}

// 3. Cartoon Cyber Shield & Lock (AEGIS)
export function CyberShieldLock({ className = "", size = 120 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_8px_20px_rgba(139,92,246,0.4)] ${className}`}
    >
      {/* Main Shield Outline */}
      <path
        d="M100 20 L160 50 C160 120 125 165 100 180 C75 165 40 120 40 50 Z"
        fill="#12111A"
        stroke="#8B5CF6"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Inner Shield Aura */}
      <path
        d="M100 34 L146 59 C146 112 118 149 100 162 C82 149 54 112 54 59 Z"
        fill="#1A1729"
        stroke="#7C6FE0"
        strokeWidth="3"
      />
      
      {/* Lock Shackle */}
      <path d="M85 90 V75 A15 15 0 0 1 115 75 V90" stroke="#C4B5FD" strokeWidth="6" strokeLinecap="round" fill="none" />
      
      {/* Lock Body */}
      <rect x="76" y="88" width="48" height="40" rx="10" fill="#7C3AED" stroke="#F5F3FF" strokeWidth="3" />
      <circle cx="100" cy="104" r="5" fill="#F5F3FF" />
      <path d="M100 109 V117" stroke="#F5F3FF" strokeWidth="3" strokeLinecap="round" />
      
      {/* Orbiting Binary Nodes */}
      <circle cx="45" cy="45" r="5" fill="#A78BFA" />
      <line x1="45" y1="45" x2="60" y2="60" stroke="#7C6FE0" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="155" cy="45" r="5" fill="#A78BFA" />
      <line x1="155" y1="45" x2="140" y2="60" stroke="#7C6FE0" strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  );
}

// 4. Cartoon Algo Graph & Code Knight (ACE)
export function AlgoGraphChess({ className = "", size = 120 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_8px_20px_rgba(245,158,11,0.35)] ${className}`}
    >
      {/* Graph Connections */}
      <line x1="50" y1="60" x2="100" y2="120" stroke="#F59E0B" strokeWidth="4" />
      <line x1="150" y1="60" x2="100" y2="120" stroke="#F59E0B" strokeWidth="4" />
      <line x1="100" y1="120" x2="100" y2="170" stroke="#D97706" strokeWidth="4" />
      
      {/* Graph Nodes */}
      <circle cx="50" cy="60" r="16" fill="#12111A" stroke="#F59E0B" strokeWidth="4" />
      <text x="50" y="65" textAnchor="middle" fill="#F5F3FF" fontSize="14" fontWeight="bold" fontFamily="monospace">&lt;&gt;</text>

      <circle cx="150" cy="60" r="16" fill="#12111A" stroke="#F59E0B" strokeWidth="4" />
      <text x="150" y="65" textAnchor="middle" fill="#F5F3FF" fontSize="14" fontWeight="bold" fontFamily="monospace">O(1)</text>

      <circle cx="100" cy="120" r="22" fill="#1A1729" stroke="#F59E0B" strokeWidth="5" />
      {/* Chess Knight Motif inside central node */}
      <path
        d="M93 130 C93 118 97 110 107 110 C104 114 105 118 107 122 C109 122 109 124 107 126 L97 126"
        stroke="#F5F3FF"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      <circle cx="100" cy="170" r="14" fill="#D97706" stroke="#F5F3FF" strokeWidth="3" />
    </svg>
  );
}

// 5. Cartoon Git Tree & Open Source Octocat Motif (MATRIX)
export function GitTreeOpenSource({ className = "", size = 120 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_8px_20px_rgba(236,72,153,0.35)] ${className}`}
    >
      {/* Main Git Branch Line */}
      <path d="M60 40 V160" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
      {/* Forked Branch Line */}
      <path d="M60 90 C60 120 140 100 140 130 V160" stroke="#DB2777" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* Main Branch Commits */}
      <circle cx="60" cy="50" r="10" fill="#12111A" stroke="#EC4899" strokeWidth="4" />
      <circle cx="60" cy="100" r="10" fill="#12111A" stroke="#EC4899" strokeWidth="4" />
      <circle cx="60" cy="150" r="12" fill="#EC4899" stroke="#F5F3FF" strokeWidth="3" />

      {/* Forked Branch Commit */}
      <circle cx="140" cy="145" r="10" fill="#12111A" stroke="#F472B6" strokeWidth="4" />

      {/* PR Arrow Badge */}
      <rect x="90" y="40" width="70" height="34" rx="8" fill="#1A1729" stroke="#EC4899" strokeWidth="3" />
      <text x="125" y="62" textAnchor="middle" fill="#F5F3FF" fontSize="12" fontWeight="bold" fontFamily="monospace">PR #42</text>
    </svg>
  );
}

// 6. Cartoon Floating Laptop (Hero / General Tech)
export function CartoonLaptopCode({ className = "", size = 140 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_12px_30px_rgba(124,58,237,0.5)] ${className}`}
    >
      {/* Screen Frame */}
      <rect x="30" y="20" width="140" height="95" rx="14" fill="#12111A" stroke="#8B5CF6" strokeWidth="5" />
      {/* Display Screen */}
      <rect x="40" y="30" width="120" height="75" rx="8" fill="#1A1729" stroke="#7C6FE0" strokeWidth="2" />
      
      {/* macOS Dots */}
      <circle cx="48" cy="38" r="3" fill="#FF5F56" />
      <circle cx="56" cy="38" r="3" fill="#FFBD2E" />
      <circle cx="64" cy="38" r="3" fill="#27C93F" />

      {/* Code Lines on Screen */}
      <rect x="48" y="50" width="45" height="5" rx="2" fill="#A78BFA" />
      <rect x="98" y="50" width="30" height="5" rx="2" fill="#7C6FE0" />
      <rect x="48" y="62" width="65" height="5" rx="2" fill="#C4B5FD" />
      <rect x="48" y="74" width="40" height="5" rx="2" fill="#8B5CF6" />
      <rect x="93" y="74" width="45" height="5" rx="2" fill="#A78BFA" />
      <rect x="48" y="86" width="35" height="5" rx="2" fill="#34D399" />

      {/* Laptop Base */}
      <path d="M15 125 L185 125 C185 133 175 142 165 142 H35 C25 142 15 133 15 125 Z" fill="#161424" stroke="#8B5CF6" strokeWidth="4" />
      <rect x="85" y="125" width="30" height="6" rx="2" fill="#7C3AED" />
    </svg>
  );
}

// 7. Cartoon Hand-drawn Arrow
export function DoodleArrow({ className = "", size = 60, color = "#A78BFA" }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10 30 Q45 10 75 35 Q85 45 90 25"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M75 15 L90 25 L80 40"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

// 8. Cartoon Doodle Sparkles / Stars
export function DoodleSparkle({ className = "", size = 40, color = "#C4B5FD" }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`animate-pulse ${className}`}
    >
      <path
        d="M30 0 Q30 30 0 30 Q30 30 30 60 Q30 30 60 30 Q30 30 30 0 Z"
        fill={color}
      />
    </svg>
  );
}

// 9. Tape Sticker Overlay for Cards
export function DoodleTape({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-24 h-6 bg-[#A78BFA]/20 border border-[#A78BFA]/40 backdrop-blur-sm transform -rotate-6 rounded-xs shadow-sm pointer-events-none ${className}`}
    />
  );
}
