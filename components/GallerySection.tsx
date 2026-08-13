"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Filter,
  ArrowUpRight,
  MoveHorizontal,
  ArrowDown,
} from "lucide-react";
import { DoodleTape } from "@/components/DoodleIllustrations";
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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [pinDistance, setPinDistance] = useState<number>(0);
  const [pinState, setPinState] = useState<"before" | "pinned" | "after">("before");

  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const rafIdRef = useRef<number | null>(null);

  const filteredPhotos =
    selectedCategory === "ALL"
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === selectedCategory);

  // Quick Skip Gallery Action
  const handleSkipGallery = () => {
    const contactSection = document.getElementById("contact") || document.querySelector("footer");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else if (sectionRef.current) {
      const sectionBottom = sectionRef.current.offsetTop + sectionRef.current.offsetHeight;
      window.scrollTo({ top: sectionBottom, behavior: "smooth" });
    }
  };

  // Dynamic Pin Distance Measurement
  useEffect(() => {
    const measurePinDistance = () => {
      if (!trackRef.current) return;

      const isMobile = window.innerWidth < 640;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (isMobile || prefersReducedMotion) {
        setPinDistance(0);
        return;
      }

      const rowScrollWidth = trackRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const calculatedPinDistance = Math.max(rowScrollWidth - viewportWidth + 160, 0);

      setPinDistance(calculatedPinDistance);
    };

    measurePinDistance();

    const timer = setTimeout(measurePinDistance, 100);
    const resizeObserver = new ResizeObserver(() => {
      measurePinDistance();
    });

    if (trackRef.current) {
      resizeObserver.observe(trackRef.current);
      const imgs = trackRef.current.querySelectorAll("img");
      imgs.forEach((img) => {
        if (img.complete) {
          measurePinDistance();
        } else {
          img.addEventListener("load", measurePinDistance, { once: true });
        }
      });
    }

    window.addEventListener("resize", measurePinDistance);

    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measurePinDistance);
    };
  }, [filteredPhotos]);

  // High Performance Scroll & Translation Engine
  useEffect(() => {
    const handleScroll = () => {
      const isMobile = window.innerWidth < 640;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (isMobile || prefersReducedMotion) {
        setPinState("before");
        if (trackRef.current) {
          trackRef.current.style.transform = "none";
          const maxScroll = trackRef.current.scrollWidth - trackRef.current.clientWidth;
          if (maxScroll > 0) {
            const p = Math.min(Math.max(trackRef.current.scrollLeft / maxScroll, 0), 1);
            setScrollProgress(p);
          }
        }
        cardRefs.current.forEach((card, idx) => {
          if (card) {
            card.style.transform = "none";
            card.style.opacity = "1";
          }
          const img = imgRefs.current[idx];
          if (img) {
            img.style.transform = "none";
          }
        });
        return;
      }

      if (!sectionRef.current || !trackRef.current || pinDistance <= 0) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      const currentScroll = -rect.top;

      if (currentScroll < 0) {
        setPinState("before");
        setScrollProgress(0);
        if (trackRef.current) {
          trackRef.current.style.transform = "translate3d(0, 0, 0)";
        }
      } else if (currentScroll >= 0 && currentScroll <= pinDistance) {
        setPinState("pinned");
        const progress = Math.min(Math.max(currentScroll / pinDistance, 0), 1);
        setScrollProgress(progress);

        const translateX = -progress * pinDistance;
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;
        }
      } else {
        setPinState("after");
        setScrollProgress(1);
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${-pinDistance.toFixed(2)}px, 0, 0)`;
        }
      }

      // Cinematic Card Center Scale & Parallax
      const viewportCenter = windowWidth / 2;
      let closestIdx = 0;
      let minDistance = Infinity;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;

        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.left + cardRect.width / 2;
        const distFromCenter = Math.abs(cardCenter - viewportCenter);

        if (distFromCenter < minDistance) {
          minDistance = distFromCenter;
          closestIdx = idx;
        }

        const normDist = Math.min(distFromCenter / (windowWidth * 0.65), 1);
        const scale = 1 - normDist * 0.08;
        const opacity = 1 - normDist * 0.35;

        card.style.transform = `scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(2);

        const img = imgRefs.current[idx];
        if (img) {
          const imgParallaxX = (cardCenter - viewportCenter) * -0.06;
          img.style.transform = `translate3d(${imgParallaxX.toFixed(2)}px, 0, 0) scale(1.1)`;
        }
      });

      setActiveCardIndex(closestIdx);
    };

    const onScrollOrResize = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(() => {
          handleScroll();
          rafIdRef.current = null;
        });
      }
    };

    handleScroll();

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    const trackEl = trackRef.current;
    if (trackEl) {
      trackEl.addEventListener("scroll", onScrollOrResize, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (trackEl) {
        trackEl.removeEventListener("scroll", onScrollOrResize);
      }
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [filteredPhotos, pinDistance]);

  // Wheel Interception
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const isMobile = window.innerWidth < 640;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (isMobile || prefersReducedMotion || pinDistance <= 0) return;
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const isPinned = rect.top <= 10 && rect.bottom >= windowHeight - 10;

      if (isPinned) {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        const currentScroll = -rect.top;

        const isScrollingDown = delta > 0;
        const isScrollingUp = delta < 0;

        const atEnd = currentScroll >= pinDistance - 5;
        const atStart = currentScroll <= 5;

        if ((isScrollingDown && !atEnd) || (isScrollingUp && !atStart)) {
          e.preventDefault();
          window.scrollBy({
            top: delta * 1.1,
            left: 0,
            behavior: "instant" as ScrollBehavior,
          });
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [pinDistance]);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 800;
  const outerWrapperHeight = pinDistance > 0 ? `${pinDistance + viewportHeight}px` : "auto";

  const percentScrolled = Math.round(scrollProgress * 100);
  const percentRemaining = 100 - percentScrolled;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="horizontal-gallery-section w-full bg-transparent border-t border-[#7C3AED]/20 relative"
      style={{
        height: outerWrapperHeight,
      }}
    >
      {/* VISIBLE PINNED VIEWPORT CONTAINER */}
      <div
        className="horizontal-sticky-wrapper"
        style={
          pinState === "pinned"
            ? {
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                height: "100vh",
                zIndex: 40,
                backgroundColor: "transparent",
              }
            : pinState === "after"
            ? {
                position: "absolute",
                bottom: 0,
                top: "auto",
                left: 0,
                right: 0,
                height: "100vh",
                backgroundColor: "transparent",
              }
            : {
                position: "absolute",
                top: 0,
                bottom: "auto",
                left: 0,
                right: 0,
                height: "100vh",
                backgroundColor: "transparent",
              }
        }
      >
        {/* TOP HEADER & FILTER ROW WITH DEDICATED DARK BACKDROP CONTAINER */}
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 z-20">
          <div className="w-full bg-[#0A0A0F]/92 backdrop-blur-xl border border-white/15 rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col gap-3">
            {/* Title & Skip Button */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                {/* Top Label */}
                <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#A78BFA] font-bold uppercase tracking-widest mb-1">
                  <span className="text-[#7C3AED] font-black">+</span>
                  <span>PIXELFLAKES // GALLERY ARCHIVE</span>
                  <span className="text-[#7C3AED] font-black">//</span>
                  <span>CSVTU PPTS</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase leading-none">
                    The Gallery
                  </h2>

                  {/* HEADER VISUAL PROGRESS BADGE */}
                  <div className="inline-flex items-center gap-2.5 bg-[#7C3AED]/25 border border-[#A78BFA]/50 px-3.5 py-1.5 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.35)]">
                    <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-pulse" />
                    <span className="font-mono text-xs font-bold text-[#A78BFA] uppercase tracking-wider">
                      PROGRESS
                    </span>
                    <div className="w-20 sm:w-28 h-2 bg-[#161426] rounded-full overflow-hidden border border-[#7C3AED]/50 relative">
                      <div
                        className="h-full bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#DDD6FE] transition-all duration-150 ease-out shadow-[0_0_12px_#A78BFA]"
                        style={{ width: `${Math.max(percentScrolled, 3)}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-black text-white">
                      {percentScrolled}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Skip Gallery */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleSkipGallery}
                  className="px-4 py-1.5 rounded-full font-mono text-[10px] font-bold text-white bg-[#7C3AED]/80 hover:bg-[#7C3AED] border border-[#A78BFA]/50 transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(124,58,237,0.4)] hover:scale-105"
                >
                  <span>SKIP GALLERY</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </button>
              </div>
            </div>

            {/* Category Filters Divider & Pills */}
            <div className="flex flex-wrap items-center gap-1.5 no-scrollbar overflow-x-auto pt-2.5 border-t border-white/10">
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-bold text-[#A78BFA] mr-2 uppercase">
                <Filter className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span>FILTER:</span>
              </div>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#7C3AED] text-white shadow-[0_0_15px_rgba(124,58,237,0.5)] scale-105"
                        : "bg-[#161517] text-[#9C94B8] hover:text-white hover:bg-[#2A2733] border border-white/10"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* HORIZONTAL MOVING TRACK */}
        <div className="relative w-full my-auto py-1 overflow-hidden">
          <div ref={trackRef} className="horizontal-track">
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onClick={() => setSelectedPhoto(photo)}
                tabIndex={0}
                role="button"
                aria-label={`View photo study: ${photo.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPhoto(photo);
                  }
                }}
                className={`horizontal-card ${photo.aspectRatio} group relative rounded-3xl overflow-hidden border-2 border-[#7C3AED]/60 hover:border-[#A78BFA] bg-[#161517] cursor-pointer shadow-[4px_4px_0px_#7C3AED] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]`}
              >
                <DoodleTape className="absolute -top-3 right-6 z-20" />
                <div className="horizontal-card-img-wrapper">
                  <img
                    ref={(el) => {
                      imgRefs.current[index] = el;
                    }}
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="horizontal-card-img filter contrast-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
                    <span className="bg-black/80 backdrop-blur-md text-white font-mono text-[9px] font-black px-2.5 py-1 rounded-md border border-white/20 uppercase tracking-widest">
                      {photo.studyNumber}
                    </span>
                    <span className="bg-[#7C3AED]/80 backdrop-blur-md text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded border border-white/20 uppercase tracking-widest">
                      {photo.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-10 text-left">
                    <span className="font-mono text-[9px] sm:text-[10px] text-[#A78BFA] font-bold uppercase tracking-widest block mb-0.5">
                      {photo.subtitle}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight leading-tight group-hover:text-[#F5F3FF] transition-colors mb-2">
                      {photo.title}
                    </h3>

                    <div className="flex items-center justify-between pt-2 border-t border-white/15">
                      <span className="font-mono text-[9px] text-[#9C94B8]">
                        📍 {photo.location}
                      </span>
                      <div className="flex items-center gap-1 font-mono text-[9px] font-bold text-white group-hover:text-[#A78BFA] transition-colors">
                        <span>INSPECT</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM CONTROL BAR WITH DEDICATED DARK BACKDROP CONTAINER & HIGH-VISIBILITY PROGRESS BAR */}
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 z-30">
          <div className="w-full bg-[#0A0A0F]/95 backdrop-blur-xl border border-white/20 rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex flex-wrap items-center justify-between gap-4 sm:gap-6">
            {/* Active Card Counter */}
            <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs font-bold text-[#A78BFA]">
              <span className="text-white font-black text-sm">
                {String(activeCardIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-[#7C3AED]">//</span>
              <span>{String(filteredPhotos.length).padStart(2, "0")} STUDIES</span>
            </div>

            {/* REAL-TIME PROGRESS BAR & REMAINING PERCENTAGE BADGE AT BOTTOM */}
            <div className="flex flex-1 max-w-[320px] sm:max-w-md items-center gap-3">
              <span className="font-mono text-xs font-black text-white w-9 text-left">
                {percentScrolled}%
              </span>

              {/* Visual Progress Bar Track */}
              <div className="flex-1 h-3 bg-[#161426] rounded-full overflow-hidden border border-[#7C3AED]/60 shadow-[0_0_12px_rgba(124,58,237,0.5)] relative">
                <div
                  className="h-full bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#DDD6FE] transition-all duration-150 ease-out shadow-[0_0_15px_#A78BFA]"
                  style={{ width: `${Math.max(percentScrolled, 3)}%` }}
                />
              </div>

              <span className="font-mono text-xs font-bold text-[#A78BFA] whitespace-nowrap">
                {percentRemaining}% LEFT
              </span>
            </div>

            {/* Scroll Down Helper Badge */}
            <div className="hidden md:flex items-center gap-2 font-mono text-[10px] font-bold text-white uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15">
              <MoveHorizontal className="w-3.5 h-3.5 text-[#7C3AED] animate-pulse" />
              <span>SCROLL DOWN TO SLIDE GALLERY</span>
            </div>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX INSPECTOR MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/92 backdrop-blur-2xl text-left"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#12111A] border-2 border-white/30 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
            >
              <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                <div className="flex gap-1.5 items-center">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                  <span className="ml-3 font-mono text-xs font-black text-[#A78BFA] uppercase tracking-widest">
                    PROGPARA ARCHIVE // {selectedPhoto.studyNumber}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="text-white/70 hover:text-white bg-white/10 p-2 rounded-xl border border-white/20 transition-colors cursor-pointer"
                  aria-label="Close photo details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/20 mb-6 shadow-2xl">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase text-[#A78BFA] bg-white/10 px-3 py-1 rounded-md border border-white/20">
                    {selectedPhoto.category}
                  </span>
                  <span className="font-mono text-xs text-[#C4B5FD]">
                    📍 {selectedPhoto.location} • 📅 {selectedPhoto.date}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight">
                  {selectedPhoto.title}
                </h3>

                <p className="text-sm text-[#9C94B8] leading-relaxed font-medium">
                  {selectedPhoto.desc}
                </p>

                <div className="bg-[#1A1729] p-4 rounded-xl border border-[#7C3AED]/30 font-mono text-[#C4B5FD] flex flex-wrap justify-between gap-3">
                  <div>
                    <span className="text-[#A78BFA] font-bold uppercase">
                      METRIC:
                    </span>{" "}
                    {selectedPhoto.metric}
                  </div>
                  <div>
                    <span className="text-[#A78BFA] font-bold uppercase">
                      SPECS:
                    </span>{" "}
                    {selectedPhoto.specs}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
