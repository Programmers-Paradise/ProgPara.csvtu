"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Filter,
  ArrowUpRight,
  MoveHorizontal,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Film,
  Camera,
  Flame,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";
import {
  AIRobotMascot,
  RoboticArmIllustration,
  CyberShieldLock,
  AlgoGraphChess,
  GitTreeOpenSource,
  DoodleTape,
} from "@/components/DoodleIllustrations";
import "./GallerySection.css";

export interface GalleryPhoto {
  id: string;
  studyNumber: string;
  title: string;
  subtitle: string;
  category:
    | "HACKATHON"
    | "BLUEPRINT"
    | "WORKSHOP"
    | "EXPO"
    | "SPRINT"
    | "SUMMIT"
    | "AI"
    | "CYBER";
  date: string;
  location: string;
  metric: string;
  image: string;
  desc: string;
  specs: string;
  aspectRatio: string;
  rotation?: string;
  cardSize?: "hero" | "medium" | "wide" | "square" | "tall";
}

const galleryPhotos: GalleryPhoto[] = [
  {
    id: "photo-01",
    studyNumber: "STUDY // 01",
    title: "HACKCSVTU 2025 GRAND FINALE",
    subtitle: "48-Hour Continuous Hackathon",
    category: "HACKATHON",
    date: "NOV 14-16, 2025",
    location: "CSVTU UTD Main Auditorium",
    metric: "350+ Hackers // 45 Shipped Projects",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85",
    desc: "48-hour continuous hackathon bringing together top student developers from CSVTU UTD to build AI, IoT, and Cloud solutions for real campus challenges.",
    specs: "Next.js 16 // PyTorch // Docker K8s",
    aspectRatio: "aspect-[4/5]",
    rotation: "-rotate-2",
    cardSize: "hero",
  },
  {
    id: "photo-02",
    studyNumber: "STUDY // 02",
    title: "DISTRIBUTED SYSTEMS INFRASTRUCTURE",
    subtitle: "High-Availability Server Architecture",
    category: "BLUEPRINT",
    date: "DEC 04, 2025",
    location: "Server Control Lab - CSVTU UTD",
    metric: "99.99% Uptime // 4.8K req/sec",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=85",
    desc: "System blueprint detailing PPTS server infrastructure, Nginx load balancing, PostgreSQL indexing, and zero-downtime CI/CD container pipelines.",
    specs: "Kubernetes // Nginx // Redis // Postgres",
    aspectRatio: "aspect-[16/10]",
    rotation: "rotate-2",
    cardSize: "medium",
  },
  {
    id: "photo-03",
    studyNumber: "STUDY // 03",
    title: "CLOUD NATIVE & DEVOPS BOOTCAMP",
    subtitle: "Container Orchestration & CI/CD",
    category: "WORKSHOP",
    date: "JAN 22, 2026",
    location: "Advanced Software Engineering Lab",
    metric: "150+ Student Engineers",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=85",
    desc: "Hands-on engineering workshop covering Docker containerization, Kubernetes pod management, and automated GitHub Actions deployments.",
    specs: "Docker // K8s // Linux // GitHub Actions",
    aspectRatio: "aspect-[3/4]",
    rotation: "-rotate-1",
    cardSize: "tall",
  },
  {
    id: "photo-04",
    studyNumber: "STUDY // 04",
    title: "HARDWARE & EDGE AI EXPO",
    subtitle: "IoT Sensors & Facial Recognition",
    category: "EXPO",
    date: "FEB 10, 2026",
    location: "Central Exhibition Hall - CSVTU",
    metric: "500+ Visitors // 30 Demos",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=85",
    desc: "Exhibition showcase presenting student IoT hardware microcontrollers, edge computer vision invigilation nodes, and AI code judge demos.",
    specs: "Arduino // Raspberry Pi // OpenCV // FastAPI",
    aspectRatio: "aspect-[1/1]",
    rotation: "rotate-3",
    cardSize: "square",
  },
  {
    id: "photo-05",
    studyNumber: "STUDY // 05",
    title: "OPEN SOURCE CODE SPRINT",
    subtitle: "24-Hour Code Quality & Refactoring",
    category: "SPRINT",
    date: "MAR 02, 2026",
    location: "PPTS Open Source Lounge",
    metric: "200+ Contributors // 140 PRs",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85",
    desc: "24-hour sprint focused on peer code reviews, refactoring legacy campus tools, resolving GitHub issues, and writing API documentation.",
    specs: "TypeScript // React 19 // Next.js // Git",
    aspectRatio: "aspect-[16/9]",
    rotation: "-rotate-2",
    cardSize: "wide",
  },
  {
    id: "photo-06",
    studyNumber: "STUDY // 06",
    title: "SOCIETY CORE DEVELOPER SUMMIT",
    subtitle: "Leadership Alignment & Strategy",
    category: "SUMMIT",
    date: "APR 18, 2026",
    location: "PPTS Boardroom & Design Studio",
    metric: "80+ Society Leads & Mentors",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    desc: "Annual strategic alignment meeting of domain leads, BE mentors, faculty in-charges, and student secretaries setting engineering goals.",
    specs: "Figma // GitHub Projects // Notion",
    aspectRatio: "aspect-[4/5]",
    rotation: "rotate-1",
    cardSize: "tall",
  },
  {
    id: "photo-07",
    studyNumber: "STUDY // 07",
    title: "NEURAL NETWORK MODEL TRAINING",
    subtitle: "LLM Fine-Tuning & Quantization",
    category: "AI",
    date: "MAY 05, 2026",
    location: "AI High-Performance Computing Cluster",
    metric: "7B Models // 120 FPS Inference",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=85",
    desc: "Deep learning lab session training domain-adapted LLMs for code synthesis, automated lab test evaluations, and automated tutoring.",
    specs: "PyTorch // CUDA // vLLM // Transformers",
    aspectRatio: "aspect-[3/4]",
    rotation: "-rotate-3",
    cardSize: "medium",
  },
  {
    id: "photo-08",
    studyNumber: "STUDY // 08",
    title: "CYBERSECURITY & DEFCON WARGAMES",
    subtitle: "Ethical Hacking & CTF Challenge",
    category: "CYBER",
    date: "JUN 12, 2026",
    location: "Cyber Defense Command Center",
    metric: "36 Teams // 50 Flag Captures",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=85",
    desc: "Intensive red-team blue-team cyber wargame testing penetration skills, network defenses, cryptography puzzles, and memory injection payloads.",
    specs: "Kali Linux // Wireshark // Ghidra // BurpSuite",
    aspectRatio: "aspect-[16/9]",
    rotation: "rotate-2",
    cardSize: "wide",
  },
  {
    id: "photo-09",
    studyNumber: "STUDY // 09",
    title: "QUANTUM ALGORITHM RESEARCH",
    subtitle: "Qubit Simulation & Cryptography",
    category: "BLUEPRINT",
    date: "JUL 20, 2026",
    location: "Quantum Computing Lab",
    metric: "64 Qubit Circuits // 99.2% Fidelity",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
    desc: "Research paper study simulating Shor's algorithm, quantum error correction protocols, and post-quantum lattice encryption.",
    specs: "Qiskit // Python // Cirq // LaTeX",
    aspectRatio: "aspect-[1/1]",
    rotation: "-rotate-1",
    cardSize: "square",
  },
  {
    id: "photo-10",
    studyNumber: "STUDY // 10",
    title: "AUTONOMOUS ROBOTICS & DRONE LAB",
    subtitle: "LiDAR Mapping & Swarm Navigation",
    category: "EXPO",
    date: "AUG 15, 2026",
    location: "Robotics Arena - CSVTU UTD",
    metric: "12 Drones // Real-time SLAM",
    image:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=85",
    desc: "Field testing autonomous drone swarm mapping and indoor LiDAR SLAM trajectory generation for emergency disaster response simulation.",
    specs: "ROS 2 // Gazebo // C++ // PX4 Flight Stack",
    aspectRatio: "aspect-[16/10]",
    rotation: "rotate-2",
    cardSize: "medium",
  },
  {
    id: "photo-11",
    studyNumber: "STUDY // 11",
    title: "BLOCKCHAIN & DECENTRALIZED IDENTITY",
    subtitle: "Zero-Knowledge Proof Credentials",
    category: "BLUEPRINT",
    date: "SEP 08, 2026",
    location: "FinTech & Web3 Innovation Studio",
    metric: "10K Verified Identity Badges",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=85",
    desc: "Implementation of zero-knowledge rollup smart contracts for decentralized student degree verification and cryptographically secure transcripts.",
    specs: "Solidity // Hardhat // Circom // Ethers.js",
    aspectRatio: "aspect-[4/5]",
    rotation: "-rotate-2",
    cardSize: "tall",
  },
  {
    id: "photo-12",
    studyNumber: "STUDY // 12",
    title: "HIGH FREQUENCY TRADING ENGINE",
    subtitle: "Sub-Microsecond Matching Core",
    category: "SPRINT",
    date: "OCT 02, 2026",
    location: "Algorithmic Engineering Lab",
    metric: "1.2M Orders/sec // < 800ns Latency",
    image:
      "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=85",
    desc: "Lock-free low latency order matching engine written in C++23 featuring SIMD vectorization, DPDK network bypassing, and memory-mapped order books.",
    specs: "C++23 // Linux Kernel DPDK // gRPC",
    aspectRatio: "aspect-[3/4]",
    rotation: "rotate-1",
    cardSize: "square",
  },
  {
    id: "photo-13",
    studyNumber: "STUDY // 13",
    title: "AUGMENTED REALITY SPATIAL STUDIO",
    subtitle: "Real-time 3D CAD Visualization",
    category: "WORKSHOP",
    date: "NOV 10, 2026",
    location: "AR/VR Simulation Hub",
    metric: "4K Render Resolution // 90 Hz",
    image:
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1200&q=85",
    desc: "Interactive spatial computing workshop building WebXR CAD engineering inspectors for architectural blueprints and circuit assembly.",
    specs: "Three.js // WebXR // WebGPU // GLSL",
    aspectRatio: "aspect-[16/9]",
    rotation: "-rotate-1",
    cardSize: "wide",
  },
  {
    id: "photo-14",
    studyNumber: "STUDY // 14",
    title: "GENERATIVE AI & AGENTIC WORKFLOWS",
    subtitle: "Multi-Agent System Orchestration",
    category: "AI",
    date: "DEC 01, 2026",
    location: "AI Systems Engineering Studio",
    metric: "50+ Autonomous Agents",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=85",
    desc: "Autonomous software development agent swarm collaborating on code generation, unit test creation, automated bug fixing, and documentation.",
    specs: "Python // LangGraph // FastAPI // Ollama",
    aspectRatio: "aspect-[1/1]",
    rotation: "rotate-2",
    cardSize: "square",
  },
  {
    id: "photo-15",
    studyNumber: "STUDY // 15",
    title: "GLOBAL CSVTU DEVELOPER HACKFEST",
    subtitle: "International Open Source Summit",
    category: "HACKATHON",
    date: "DEC 20, 2026",
    location: "CSVTU UTD Convention Arena",
    metric: "1000+ Engineers // 100+ Demos",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85",
    desc: "Grand finale open-source convention hosting keynote presentations, live code showdowns, student product launches, and industry hiring fairs.",
    specs: "React 19 // Rust // WASM // Tailwind v4",
    aspectRatio: "aspect-[16/10]",
    rotation: "-rotate-2",
    cardSize: "hero",
  },
];

const categories = [
  "ALL",
  "HACKATHON",
  "BLUEPRINT",
  "WORKSHOP",
  "EXPO",
  "SPRINT",
  "SUMMIT",
  "AI",
  "CYBER",
] as const;

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [viewMode, setViewMode] = useState<"collage" | "horizontal">("collage");
  const [isAutoLooping, setIsAutoLooping] = useState<boolean>(true);

  const filteredPhotos =
    selectedCategory === "ALL"
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === selectedCategory);

  const currentPhotoIndex = selectedPhoto
    ? filteredPhotos.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  const handleNextPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (currentPhotoIndex !== -1) {
      const nextIdx = (currentPhotoIndex + 1) % filteredPhotos.length;
      setSelectedPhoto(filteredPhotos[nextIdx]);
    }
  };

  const handlePrevPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (currentPhotoIndex !== -1) {
      const prevIdx = (currentPhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
      setSelectedPhoto(filteredPhotos[prevIdx]);
    }
  };

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;

      if (e.key === "Escape") {
        setSelectedPhoto(null);
      } else if (e.key === "ArrowRight") {
        handleNextPhoto();
      } else if (e.key === "ArrowLeft") {
        handlePrevPhoto();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto, currentPhotoIndex, filteredPhotos]);

  const renderDomainDoodle = (category: GalleryPhoto["category"]) => {
    switch (category) {
      case "AI":
        return <AIRobotMascot size={70} className="absolute -bottom-4 -right-4 z-20 pointer-events-none" />;
      case "EXPO":
        return <RoboticArmIllustration size={70} className="absolute -top-4 -right-4 z-20 pointer-events-none" />;
      case "CYBER":
        return <CyberShieldLock size={70} className="absolute -bottom-4 -left-4 z-20 pointer-events-none" />;
      case "HACKATHON":
      case "BLUEPRINT":
        return <AlgoGraphChess size={70} className="absolute -top-4 -left-4 z-20 pointer-events-none" />;
      case "SPRINT":
        return <GitTreeOpenSource size={70} className="absolute -bottom-4 -right-4 z-20 pointer-events-none" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="gallery"
      className="gallery-section-wrapper w-full py-8 sm:py-16 text-left relative overflow-hidden"
    >
      {/* Ambient Backdrop Glow - Exact Same as Main Page */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1200px] h-[550px] bg-gradient-to-r from-[#7C3AED]/15 via-[#8B5CF6]/10 to-[#EC4899]/15 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* 1. ANIMATED SECTION INTRO & TYPOGRAPHY */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="max-w-[1400px] mx-auto px-3 sm:px-8 mb-6 sm:mb-10 space-y-3 sm:space-y-4 text-center sm:text-left"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 sm:gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#1A1729] border-2 border-[#7C3AED] shadow-[4px_4px_0px_#7C3AED]">
              <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA] animate-pulse" />
              <span className="font-mono text-[10px] sm:text-xs font-black uppercase text-[#C4B5FD] tracking-wider">
                PPTS // VISUAL MEMORY ARCHIVE
              </span>
            </div>

            <h2 className="text-2.5xl sm:text-7xl font-black uppercase tracking-tight text-[#F5F3FF] leading-none font-sans">
              WE BUILD. WE LEARN. <br />
              <span className="text-purple-gradient">WE REMEMBER.</span>
            </h2>
          </div>

          {/* View Mode Switcher Pills */}
          <div className="flex items-center gap-2 bg-[#12111A] border-2 border-[#7C3AED]/50 p-1.5 rounded-2xl shadow-[4px_4px_0px_#7C3AED] shrink-0">
            <button
              onClick={() => setViewMode("collage")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                viewMode === "collage"
                  ? "bg-[#7C3AED] text-white shadow-lg"
                  : "text-[#9C94B8] hover:text-white hover:bg-white/10"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>✦ COLLAGE ARCHIVE</span>
            </button>

            <button
              onClick={() => setViewMode("horizontal")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                viewMode === "horizontal"
                  ? "bg-[#7C3AED] text-white shadow-lg"
                  : "text-[#9C94B8] hover:text-white hover:bg-white/10"
              }`}
            >
              <Film className="w-4 h-4" />
              <span>⚡ TIMELINE SLIDER</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-4 no-scrollbar overflow-x-auto">
          <span className="font-mono text-xs font-bold text-[#A78BFA] uppercase mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>CATEGORIES:</span>
          </span>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-bold uppercase transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#7C3AED] text-white shadow-[0_0_15px_rgba(124,58,237,0.5)] scale-105"
                    : "bg-[#1A1729] text-[#9C94B8] hover:text-white border border-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* 2. CONTINUOUS MARQUEE MEMORY RIBBON */}
      <div className="w-full bg-[#12111A] border-y-2 border-[#7C3AED]/40 py-3 mb-12 overflow-hidden shadow-inner">
        <div className="gallery-marquee-track flex items-center gap-8 font-mono text-xs font-black uppercase tracking-widest text-[#C4B5FD]">
          <span>PEOPLE ✦ EVENTS ✦ PROJECTS ✦ WORKSHOPS ✦ HACKCSVTU ✦ CTF WARGAMES ✦ AI LABS ✦ OPEN SOURCE ✦ ROBOTICS ✦ COMMUNITY</span>
          <span>PEOPLE ✦ EVENTS ✦ PROJECTS ✦ WORKSHOPS ✦ HACKCSVTU ✦ CTF WARGAMES ✦ AI LABS ✦ OPEN SOURCE ✦ ROBOTICS ✦ COMMUNITY</span>
          <span>PEOPLE ✦ EVENTS ✦ PROJECTS ✦ WORKSHOPS ✦ HACKCSVTU ✦ CTF WARGAMES ✦ AI LABS ✦ OPEN SOURCE ✦ ROBOTICS ✦ COMMUNITY</span>
        </div>
      </div>

      {/* 3A. VIEW MODE 1 — EDITORIAL COLLAGE ARCHIVE */}
      {viewMode === "collage" && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="editorial-collage-grid">
            {filteredPhotos.map((photo, idx) => {
              const sizeClass =
                photo.cardSize === "hero"
                  ? "collage-card-hero"
                  : photo.cardSize === "wide"
                  ? "collage-card-wide"
                  : photo.cardSize === "square"
                  ? "collage-card-square"
                  : photo.cardSize === "tall"
                  ? "collage-card-tall"
                  : "collage-card-medium";

              return (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: (idx % 4) * 0.1 }}
                  onClick={() => setSelectedPhoto(photo)}
                  className={`collage-card ${sizeClass} ${photo.rotation || ""}`}
                >
                  <DoodleTape className="absolute -top-3 left-6 z-20" />

                  {/* Mascot Overlay */}
                  {renderDomainDoodle(photo.category)}

                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="collage-card-img"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/95 via-[#0A0A0F]/40 to-transparent opacity-85 hover:opacity-95 transition-opacity" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="bg-[#12111A]/90 border border-white/20 backdrop-blur-md px-3 py-1 rounded-full font-mono text-[10px] font-black uppercase text-[#F5F3FF]">
                      {photo.studyNumber}
                    </span>
                    <span className="bg-[#7C3AED] border border-[#A78BFA] px-2.5 py-0.5 rounded-full font-mono text-[10px] font-black uppercase text-white shadow">
                      {photo.category}
                    </span>
                  </div>

                  {/* Bottom Text Content */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 text-left space-y-1">
                    <span className="font-mono text-[11px] font-bold text-[#A78BFA] uppercase block">
                      {photo.subtitle}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-black uppercase text-[#F5F3FF] tracking-tight leading-tight">
                      {photo.title}
                    </h3>

                    <div className="flex items-center justify-between pt-2 border-t border-white/20 font-mono text-xs text-[#9C94B8]">
                      <span className="truncate">📍 {photo.location}</span>
                      <span className="font-bold text-white flex items-center gap-1 group-hover:text-[#A78BFA]">
                        INSPECT <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3B. VIEW MODE 2 — AUTOMATIC CONTINUOUS LOOPING TIMELINE REEL */}
      {viewMode === "horizontal" && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 mb-12 space-y-6">
          {/* Header Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#A78BFA] font-bold bg-[#1A1729]/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
              <MoveHorizontal className="w-4 h-4 animate-pulse text-[#7C3AED]" />
              <span>AUTOMATIC INFINITE LOOP SCROLL (HOVER TO INSPECT)</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsAutoLooping(!isAutoLooping)}
                className="px-4 py-2 rounded-xl font-mono text-xs font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] border border-[#A78BFA]/50 transition-all flex items-center gap-2 cursor-pointer shadow-[4px_4px_0px_#7C3AED]"
              >
                {isAutoLooping ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>PAUSE LOOP</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>RESUME LOOP</span>
                  </>
                )}
              </button>

              <div className="bg-[#1A1729]/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
                <span className="text-[#A78BFA] font-bold">STATUS: </span>
                <span className="text-white font-black">{isAutoLooping ? "AUTO LOOPING ♾️" : "PAUSED ⏸"}</span>
              </div>
            </div>
          </div>

          {/* Continuous Auto-Looping Film Reel Track */}
          <div className="w-full overflow-hidden py-4">
            <div className={`timeline-loop-container ${!isAutoLooping ? "paused" : ""}`}>
              {[...filteredPhotos, ...filteredPhotos].map((photo, index) => (
                <div
                  key={`${photo.id}-loop-${index}`}
                  onClick={() => setSelectedPhoto(photo)}
                  className="flex-none w-[290px] sm:w-[340px] aspect-[4/5] collage-card group cursor-pointer relative"
                >
                  <DoodleTape className="absolute -top-3 right-6 z-20" />
                  {renderDomainDoodle(photo.category)}

                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="collage-card-img"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-85" />

                  <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
                    <span className="bg-black/80 font-mono text-[9px] font-black px-2.5 py-1 rounded border border-white/20 text-white uppercase">
                      {photo.studyNumber}
                    </span>
                    <span className="bg-[#7C3AED] text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                      {photo.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-10 text-left space-y-1">
                    <span className="font-mono text-[10px] text-[#A78BFA] font-bold uppercase block">
                      {photo.subtitle}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white uppercase leading-tight">
                      {photo.title}
                    </h3>
                    <div className="flex items-center justify-between pt-2 border-t border-white/15 font-mono text-[9px] text-[#9C94B8]">
                      <span>📍 {photo.location}</span>
                      <span className="font-bold text-white flex items-center gap-1 group-hover:text-[#A78BFA]">
                        INSPECT <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. END OF GALLERY NARRATIVE FINALE BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="max-w-[1400px] mx-auto px-4 sm:px-8 mt-16 relative z-10"
      >
        <div className="bg-[#12111A] border-2 border-[#7C3AED] rounded-3xl p-8 sm:p-12 shadow-[8px_8px_0px_#7C3AED] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <DoodleTape className="absolute -top-3 left-12" />

          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#7C3AED]/20 text-[#A78BFA] rounded-md font-mono text-xs font-bold uppercase border border-[#7C3AED]/40">
              <Flame className="w-4 h-4 text-[#FF5F56]" />
              <span>THAT&apos;S ONLY PART OF THE STORY</span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-black uppercase text-[#F5F3FF] tracking-tight">
              MORE BUILDS. MORE PEOPLE. <br />
              <span className="text-purple-gradient">MORE MEMORIES.</span>
            </h3>
            <p className="text-sm text-[#9C94B8] font-medium leading-relaxed">
              Programmers&apos; Paradise Technical Society is constantly building next-generation projects. Be part of our next chapter.
            </p>
          </div>

          <a
            href="#contact"
            className="btn-glow px-8 py-4 rounded-2xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-3 text-white shrink-0 shadow-xl"
          >
            <span>JOIN THE SOCIETY</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      {/* 5. FULL-SCREEN LIGHTBOX INSPECTOR MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/92 backdrop-blur-2xl animate-in fade-in duration-200">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#12111A] border-2 border-[#7C3AED] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-left my-auto"
            >
              {/* Lightbox Top Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="bg-[#7C3AED] text-white font-mono text-xs font-black px-3 py-1 rounded-full uppercase">
                    {selectedPhoto.studyNumber}
                  </span>
                  <span className="font-mono text-xs text-[#A78BFA] font-bold">
                    {currentPhotoIndex + 1} / {filteredPhotos.length}
                  </span>
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevPhoto}
                    className="p-2 rounded-xl bg-[#1A1729] text-[#F5F3FF] hover:border-white/30 border border-white/10 cursor-pointer"
                    aria-label="Previous Photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextPhoto}
                    className="p-2 rounded-xl bg-[#1A1729] text-[#F5F3FF] hover:border-white/30 border border-white/10 cursor-pointer"
                    aria-label="Next Photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="p-2 rounded-xl bg-[#1A1729] text-[#9C94B8] hover:text-white border border-white/10 cursor-pointer"
                    aria-label="Close Lightbox"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Lightbox Content Layout */}
              <div className="space-y-6">
                {/* Photo Display Frame */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-white/10 bg-[#0A0A0F] max-h-[420px] flex items-center justify-center">
                  <img
                    src={selectedPhoto.image}
                    alt={selectedPhoto.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Story Context & Details */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A78BFA] font-bold">
                    <span>📅 {selectedPhoto.date}</span>
                    <span>•</span>
                    <span>📍 {selectedPhoto.location}</span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-black uppercase text-[#F5F3FF] tracking-tight">
                    {selectedPhoto.title}
                  </h3>

                  <p className="text-sm text-[#9C94B8] font-medium leading-relaxed">
                    {selectedPhoto.desc}
                  </p>
                </div>

                {/* Metrics & Specs Panel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs bg-[#1A1729] p-4 rounded-2xl border border-white/10">
                  <div>
                    <span className="text-[#A78BFA] font-bold uppercase block mb-1">
                      IMPACT METRIC:
                    </span>
                    <span className="text-[#F5F3FF] font-bold">{selectedPhoto.metric}</span>
                  </div>
                  <div>
                    <span className="text-[#A78BFA] font-bold uppercase block mb-1">
                      TECH SPECS & STACK:
                    </span>
                    <span className="text-[#F5F3FF] font-bold">{selectedPhoto.specs}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default GallerySection;
