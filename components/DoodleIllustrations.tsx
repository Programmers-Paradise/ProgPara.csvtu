"use client";

import React from "react";

interface DoodleProps {
  className?: string;
  size?: number;
  color?: string;
}

// 1. Cartoon AI Neural Robot Mascot (GNOSVIA)
export function AIRobotMascot({ className = "", size = 160 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_12px_30px_rgba(6,182,212,0.4)] ${className}`}
    >
      {/* Background Neural Ring */}
      <circle
        cx="110"
        cy="110"
        r="95"
        stroke="#06B6D4"
        strokeWidth="2"
        strokeDasharray="6 6"
        className="animate-spin-slow opacity-40"
      />
      <circle
        cx="110"
        cy="110"
        r="80"
        stroke="#8B5CF6"
        strokeWidth="1.5"
        strokeDasharray="12 4"
        className="opacity-30"
      />

      {/* Pulsing Neural Nodes */}
      <g className="animate-pulse">
        <line
          x1="110"
          y1="20"
          x2="60"
          y2="55"
          stroke="#06B6D4"
          strokeWidth="2"
          opacity="0.6"
        />
        <line
          x1="110"
          y1="20"
          x2="160"
          y2="55"
          stroke="#06B6D4"
          strokeWidth="2"
          opacity="0.6"
        />
        <circle cx="110" cy="20" r="7" fill="#06B6D4" />
        <circle cx="60" cy="55" r="5" fill="#A78BFA" />
        <circle cx="160" cy="55" r="5" fill="#A78BFA" />
      </g>

      {/* Robot Head */}
      <rect
        x="55"
        y="55"
        width="110"
        height="85"
        rx="24"
        fill="#12111A"
        stroke="#06B6D4"
        strokeWidth="5"
      />

      {/* Screen Display */}
      <rect
        x="68"
        y="68"
        width="84"
        height="58"
        rx="14"
        fill="#09121D"
        stroke="#0891B2"
        strokeWidth="3"
      />

      {/* Glowing AI Eyes */}
      <g>
        <circle
          cx="90"
          cy="94"
          r="14"
          fill="#06B6D4"
          className="animate-pulse"
        />
        <circle cx="90" cy="94" r="6" fill="#F5F3FF" />
        <circle
          cx="130"
          cy="94"
          r="14"
          fill="#06B6D4"
          className="animate-pulse"
        />
        <circle cx="130" cy="94" r="6" fill="#F5F3FF" />
      </g>

      {/* Expression Mouth / Neural Pulse Wave */}
      <path
        d="M85 113 Q97 122 110 113 T135 113"
        stroke="#A78BFA"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      <text
        x="138"
        y="122"
        fill="#06B6D4"
        opacity="0.25"
        fontSize="8"
        fontFamily="monospace"
        fontWeight="bold"
      >
        AK
      </text>

      {/* Neck */}
      <rect x="96" y="140" width="28" height="14" rx="5" fill="#0891B2" />

      {/* Body Chassis */}
      <rect
        x="45"
        y="154"
        width="130"
        height="60"
        rx="20"
        fill="#161424"
        stroke="#8B5CF6"
        strokeWidth="5"
      />

      {/* Core Reactor Indicator */}
      <circle
        cx="110"
        cy="184"
        r="14"
        fill="#06B6D4"
        stroke="#F5F3FF"
        strokeWidth="3"
        className="animate-ping opacity-75"
      />
      <circle
        cx="110"
        cy="184"
        r="12"
        fill="#0891B2"
        stroke="#F5F3FF"
        strokeWidth="2"
      />

      {/* Floating Binary Sparks */}
      <text
        x="30"
        y="80"
        fill="#06B6D4"
        fontSize="11"
        fontFamily="monospace"
        className="animate-bounce"
      >
        01
      </text>
      <text
        x="175"
        y="90"
        fill="#A78BFA"
        fontSize="11"
        fontFamily="monospace"
        className="animate-bounce"
      >
        10
      </text>
    </svg>
  );
}

// 2. Cartoon Robotic Arm & Microchip (NEXTRONIX)
export function RoboticArmIllustration({
  className = "",
  size = 160,
}: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_12px_30px_rgba(16,185,129,0.4)] ${className}`}
    >
      {/* Rotating Background Gear */}
      <g className="origin-center animate-[spin_18s_linear_infinite] opacity-30">
        <circle
          cx="110"
          cy="110"
          r="85"
          stroke="#10B981"
          strokeWidth="3"
          strokeDasharray="14 14"
        />
      </g>

      {/* Base Mount */}
      <rect
        x="45"
        y="175"
        width="130"
        height="28"
        rx="10"
        fill="#12111A"
        stroke="#10B981"
        strokeWidth="5"
      />
      <circle
        cx="110"
        cy="175"
        r="16"
        fill="#1A1729"
        stroke="#059669"
        strokeWidth="4"
      />

      {/* Joint 1 Main Arm Stem */}
      <path
        d="M110 175 L155 105"
        stroke="#10B981"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <circle
        cx="155"
        cy="105"
        r="14"
        fill="#34D399"
        stroke="#12111A"
        strokeWidth="4"
      />

      {/* Joint 2 Forearm */}
      <path
        d="M155 105 L95 48"
        stroke="#059669"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <circle
        cx="95"
        cy="48"
        r="11"
        fill="#10B981"
        stroke="#F5F3FF"
        strokeWidth="3"
      />

      {/* Robotic Claw Grippers */}
      <path
        d="M82 32 L95 48 L76 60"
        stroke="#F5F3FF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M108 32 L95 48 L114 60"
        stroke="#F5F3FF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Microchip being assembled */}
      <rect
        x="76"
        y="12"
        width="38"
        height="38"
        rx="8"
        fill="#161424"
        stroke="#10B981"
        strokeWidth="4"
      />
      <rect x="86" y="22" width="18" height="18" rx="4" fill="#34D399" />
      <text
        x="95"
        y="34"
        fill="#10B981"
        opacity="0.25"
        fontSize="6"
        fontFamily="monospace"
        fontWeight="bold"
        textAnchor="middle"
      >
        AK
      </text>

      {/* Pins on Microchip */}
      <line x1="70" y1="22" x2="76" y2="22" stroke="#10B981" strokeWidth="3" />
      <line x1="70" y1="30" x2="76" y2="30" stroke="#10B981" strokeWidth="3" />
      <line x1="70" y1="38" x2="76" y2="38" stroke="#10B981" strokeWidth="3" />
      <line
        x1="114"
        y1="22"
        x2="120"
        y2="22"
        stroke="#10B981"
        strokeWidth="3"
      />
      <line
        x1="114"
        y1="30"
        x2="120"
        y2="30"
        stroke="#10B981"
        strokeWidth="3"
      />
      <line
        x1="114"
        y1="38"
        x2="120"
        y2="38"
        stroke="#10B981"
        strokeWidth="3"
      />

      {/* Sparkles / Telemetry Pulse */}
      <circle cx="160" cy="40" r="4" fill="#F5F3FF" className="animate-ping" />
      <path d="M40 120 L55 125 L45 135 Z" fill="#34D399" />
    </svg>
  );
}

// 3. Cartoon Cyber Shield & Lock (AEGIS)
export function CyberShieldLock({ className = "", size = 160 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_12px_30px_rgba(139,92,246,0.5)] ${className}`}
    >
      {/* Outer Hex Shield Border */}
      <path
        d="M110 15 L180 50 C180 135 140 185 110 205 C80 185 40 135 40 50 Z"
        fill="#12111A"
        stroke="#8B5CF6"
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Pulsing Shield Inner Core */}
      <path
        d="M110 32 L162 60 C162 126 132 166 110 182 C88 166 58 126 58 60 Z"
        fill="#1A1729"
        stroke="#7C6FE0"
        strokeWidth="3.5"
      />

      {/* Encrypted Node Grid */}
      <line
        x1="70"
        y1="80"
        x2="150"
        y2="80"
        stroke="#7C6FE0"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <line
        x1="80"
        y1="120"
        x2="140"
        y2="120"
        stroke="#7C6FE0"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Heavy Security Lock Shackle */}
      <path
        d="M92 98 V78 A18 18 0 0 1 128 78 V98"
        stroke="#C4B5FD"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />

      {/* Lock Main Vault Body */}
      <rect
        x="80"
        y="96"
        width="60"
        height="52"
        rx="12"
        fill="#7C3AED"
        stroke="#F5F3FF"
        strokeWidth="4"
      />
      <circle cx="110" cy="118" r="6" fill="#F5F3FF" />
      <path
        d="M110 124 V134"
        stroke="#F5F3FF"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <text
        x="122"
        y="142"
        fill="#F5F3FF"
        opacity="0.25"
        fontSize="6"
        fontFamily="monospace"
        fontWeight="bold"
      >
        AK
      </text>

      {/* Orbiting Security Nodes */}
      <g className="animate-spin-slow">
        <circle cx="35" cy="40" r="7" fill="#A78BFA" />
        <circle cx="185" cy="40" r="7" fill="#A78BFA" />
      </g>
    </svg>
  );
}

// 4. Cartoon Algo Graph & Chess Knight (ACE)
export function AlgoGraphChess({ className = "", size = 160 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_12px_30px_rgba(245,158,11,0.4)] ${className}`}
    >
      {/* Graph Tree Connections */}
      <line
        x1="55"
        y1="65"
        x2="110"
        y2="130"
        stroke="#F59E0B"
        strokeWidth="5"
      />
      <line
        x1="165"
        y1="65"
        x2="110"
        y2="130"
        stroke="#F59E0B"
        strokeWidth="5"
      />
      <line
        x1="110"
        y1="130"
        x2="110"
        y2="185"
        stroke="#D97706"
        strokeWidth="5"
        strokeDasharray="6 4"
      />

      {/* Top Left Node */}
      <circle
        cx="55"
        cy="65"
        r="20"
        fill="#12111A"
        stroke="#F59E0B"
        strokeWidth="4"
      />
      <text
        x="55"
        y="70"
        textAnchor="middle"
        fill="#F5F3FF"
        fontSize="13"
        fontWeight="bold"
        fontFamily="monospace"
      >
        &lt;/&gt;
      </text>

      {/* Top Right Node */}
      <circle
        cx="165"
        cy="65"
        r="20"
        fill="#12111A"
        stroke="#F59E0B"
        strokeWidth="4"
      />
      <text
        x="165"
        y="70"
        textAnchor="middle"
        fill="#F5F3FF"
        fontSize="13"
        fontWeight="bold"
        fontFamily="monospace"
      >
        O(1)
      </text>

      {/* Central Command Node */}
      <circle
        cx="110"
        cy="130"
        r="28"
        fill="#1A1729"
        stroke="#F59E0B"
        strokeWidth="6"
      />
      <text
        x="110"
        y="148"
        fill="#F59E0B"
        opacity="0.25"
        fontSize="6"
        fontFamily="monospace"
        fontWeight="bold"
        textAnchor="middle"
      >
        AK
      </text>

      {/* Chess Knight Motif inside central node */}
      <path
        d="M102 142 C102 126 107 116 118 116 C114 121 115 126 118 131 C121 131 121 134 118 137 L106 137"
        stroke="#F5F3FF"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Bottom Leaf Node */}
      <circle
        cx="110"
        cy="185"
        r="16"
        fill="#D97706"
        stroke="#F5F3FF"
        strokeWidth="4"
      />

      {/* Animated Code Particles traveling down graph */}
      <circle cx="82" cy="97" r="4" fill="#F5F3FF" className="animate-ping" />
      <circle cx="138" cy="97" r="4" fill="#F5F3FF" className="animate-ping" />
    </svg>
  );
}

// 5. Cartoon Git Tree & Open Source Octocat Motif (MATRIX)
export function GitTreeOpenSource({ className = "", size = 160 }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_12px_30px_rgba(236,72,153,0.4)] ${className}`}
    >
      {/* ACE Parent Tether Line */}
      <path
        d="M110 10 V35"
        stroke="#F59E0B"
        strokeWidth="4"
        strokeDasharray="4 4"
      />
      <text
        x="110"
        y="24"
        textAnchor="middle"
        fill="#F5F3FF"
        fontSize="9"
        fontWeight="bold"
        fontFamily="monospace"
      >
        FROM ACE
      </text>

      {/* Main Git Trunk Line */}
      <path
        d="M70 40 V180"
        stroke="#EC4899"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* Forked Open Source Branch Line */}
      <path
        d="M70 100 C70 135 155 115 155 148 V180"
        stroke="#DB2777"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Main Branch Commits */}
      <circle
        cx="70"
        cy="50"
        r="12"
        fill="#12111A"
        stroke="#EC4899"
        strokeWidth="4"
      />
      <circle
        cx="70"
        cy="100"
        r="12"
        fill="#12111A"
        stroke="#EC4899"
        strokeWidth="4"
      />
      <circle
        cx="70"
        cy="165"
        r="15"
        fill="#EC4899"
        stroke="#F5F3FF"
        strokeWidth="4"
      />

      {/* Forked Branch Commit */}
      <circle
        cx="155"
        cy="165"
        r="12"
        fill="#12111A"
        stroke="#F472B6"
        strokeWidth="4"
      />

      {/* Pull Request Badge */}
      <g transform="translate(100, 48)">
        <rect
          x="0"
          y="0"
          width="85"
          height="38"
          rx="10"
          fill="#1A1729"
          stroke="#EC4899"
          strokeWidth="3"
        />
        <text
          x="42"
          y="23"
          textAnchor="middle"
          fill="#F5F3FF"
          fontSize="12"
          fontWeight="bold"
          fontFamily="monospace"
        >
          PR #42 MERGED
        </text>
        <text
          x="76"
          y="32"
          fill="#EC4899"
          opacity="0.25"
          fontSize="6"
          fontFamily="monospace"
          fontWeight="bold"
        >
          AK
        </text>
      </g>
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
      <rect
        x="30"
        y="20"
        width="140"
        height="95"
        rx="14"
        fill="#12111A"
        stroke="#8B5CF6"
        strokeWidth="5"
      />
      {/* Display Screen */}
      <rect
        x="40"
        y="30"
        width="120"
        height="75"
        rx="8"
        fill="#1A1729"
        stroke="#7C6FE0"
        strokeWidth="2"
      />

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
      <text
        x="142"
        y="92"
        fill="#A78BFA"
        opacity="0.25"
        fontSize="7"
        fontFamily="monospace"
        fontWeight="bold"
      >
        AK
      </text>

      {/* Laptop Base */}
      <path
        d="M15 125 L185 125 C185 133 175 142 165 142 H35 C25 142 15 133 15 125 Z"
        fill="#161424"
        stroke="#8B5CF6"
        strokeWidth="4"
      />
      <rect x="85" y="125" width="30" height="6" rx="2" fill="#7C3AED" />
    </svg>
  );
}

// 7. Cartoon Hand-drawn Arrow
export function DoodleArrow({
  className = "",
  size = 60,
  color = "#A78BFA",
}: DoodleProps) {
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
export function DoodleSparkle({
  className = "",
  size = 40,
  color = "#C4B5FD",
}: DoodleProps) {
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
