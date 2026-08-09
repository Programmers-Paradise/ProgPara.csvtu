"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import {
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Move,
  Grid,
} from "lucide-react";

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
    | "SUMMIT";
  date: string;
  location: string;
  metric: string;
  image: string;
  desc: string;
  specs: string;
  canvasPos: {
    top: string;
    left: string;
    width: string;
    height: string;
  };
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
    canvasPos: { top: "18%", left: "46%", width: "320px", height: "230px" },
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
    canvasPos: { top: "50%", left: "62%", width: "310px", height: "360px" },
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
    canvasPos: { top: "42%", left: "14%", width: "300px", height: "230px" },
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
    canvasPos: { top: "68%", left: "32%", width: "260px", height: "200px" },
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
    canvasPos: { top: "12%", left: "22%", width: "320px", height: "195px" },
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
    canvasPos: { top: "15%", left: "76%", width: "290px", height: "210px" },
  },
];

export function GallerySection() {
  // State: false = Initial Stacked Position ("The Gallery")
  //        true = Expanded Infinite Draggable Canvas Mode ("• CLICK & DRAG CANVAS")
  const [isCanvasOpen, setIsCanvasOpen] = useState(false);
  const [activeStackIndex, setActiveStackIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [hasDragged, setHasDragged] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const activePhoto = galleryPhotos[activeStackIndex];

  return (
    <section
      id="gallery"
      className="w-full border-t border-[#7C3AED]/20 py-16 bg-transparent text-left relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 mb-6">
        {/* Top Header Label */}
        <div className="flex items-center justify-between font-mono text-[10px] text-[#A78BFA] font-bold uppercase tracking-widest mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[#7C3AED] font-black">+</span>
            <span>PIXELFLAKES // GALLERY ARCHIVE</span>
            <span className="text-[#7C3AED] font-black">//</span>
            <span>CSVTU PPTS</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span>CLICK &apos;• EXPLORE&apos; TO EXPAND INFINITE CANVAS</span>
            <span className="text-[#7C3AED] font-black">+</span>
          </div>
        </div>
      </div>

      {/* THE MAIN PIXELFLAKES BOARD WITH LEFT AND RIGHT GAPS */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="relative w-full h-[620px] sm:h-[680px] bg-[#161517] border-2 border-[#2A2733] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.9)]">
          {/* Top Bar inside Board */}
          <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between p-6 pointer-events-none">
            {/* Top-Left Logo Mark */}
            <div className="pointer-events-auto flex items-center gap-2">
              <div className="w-8 h-8 bg-white text-black font-black text-xs rounded-lg flex items-center justify-center tracking-tighter shadow-md">
                PP
              </div>
              <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                PROGPARA // ARCHIVE
              </span>
            </div>

            {/* Top-Right Toggle Mode Square Button */}
            <button
              onClick={() => {
                setIsCanvasOpen(!isCanvasOpen);
                x.set(0);
                y.set(0);
              }}
              className="pointer-events-auto w-10 h-10 bg-white/10 hover:bg-white text-white hover:text-black rounded-lg border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105"
              title={
                isCanvasOpen
                  ? "Close Canvas View"
                  : "Expand to Infinite Canvas Grid"
              }
            >
              {isCanvasOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                  <div className="bg-current rounded-[1px]" />
                  <div className="bg-current rounded-[1px]" />
                  <div className="bg-current rounded-[1px]" />
                  <div className="bg-current rounded-[1px]" />
                </div>
              )}
            </button>
          </div>

          {/* Background Wireframe CAD Building Vectors */}
          <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
            <svg
              className="w-[900px] h-[500px] text-white/30"
              viewBox="0 0 800 500"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            >
              <path
                d="M50 400 L200 150 L450 150 L600 400 Z"
                strokeDasharray="4 4"
              />
              <path d="M200 150 L200 400 M450 150 L450 400" />
              <path
                d="M100 320 L550 320 M150 240 L500 240 M220 180 L430 180"
                strokeDasharray="2 2"
              />
              <circle cx="325" cy="270" r="90" strokeDasharray="3 3" />
              <circle cx="325" cy="270" r="140" strokeDasharray="1 4" />
              <line x1="50" y1="450" x2="750" y2="450" strokeWidth="1.5" />
            </svg>
          </div>

          {/* ========================================================================= */}
          {/* STATE 1: INITIAL STACKED POSITION ("The Gallery")                */}
          {/* ========================================================================= */}
          <AnimatePresence mode="wait">
            {!isCanvasOpen && (
              <motion.div
                key="stacked-initial-state"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full relative flex flex-col justify-between p-6 sm:p-12 z-20"
              >
                {/* Center 3D Stacked Cards Carousel */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="relative w-[300px] sm:w-[380px] h-[380px] sm:h-[460px] flex items-center justify-center pointer-events-auto">
                    {galleryPhotos.map((photo, index) => {
                      const offset = index - activeStackIndex;
                      const isCenter = offset === 0;
                      if (Math.abs(offset) > 2) return null;

                      return (
                        <motion.div
                          key={photo.id}
                          layout
                          animate={{
                            x: offset * 90,
                            scale: isCenter ? 1 : 0.82,
                            rotateY: offset * -15,
                            zIndex: 20 - Math.abs(offset) * 5,
                            opacity: isCenter
                              ? 1
                              : Math.abs(offset) === 1
                                ? 0.7
                                : 0.3,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 26,
                          }}
                          onClick={() => {
                            if (isCenter) {
                              setIsCanvasOpen(true); // ON CLICK ANIMATION TRIGGER: EXPANDS TO CANVAS!
                            } else {
                              setActiveStackIndex(index);
                            }
                          }}
                          className={`absolute w-full h-full rounded-2xl overflow-hidden border-2 cursor-pointer shadow-2xl group ${
                            isCenter
                              ? "border-white shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
                              : "border-white/20 hover:border-white/60"
                          }`}
                        >
                          <img
                            src={photo.image}
                            alt={photo.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                          {/* Hover Badge over Center Card (Exact Dribbble "• EXPLORE" badge!) */}
                          {isCenter && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="bg-black/90 text-white backdrop-blur-md px-5 py-2.5 rounded-full border border-white/30 font-mono text-xs font-bold uppercase tracking-widest shadow-2xl group-hover:scale-110 transition-transform flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                                <span>• EXPLORE</span>
                              </div>
                            </div>
                          )}

                          {/* Top Study Tag */}
                          <div className="absolute top-4 left-4 bg-black/80 text-white font-mono text-[10px] font-black px-2.5 py-1 rounded border border-white/20 uppercase">
                            {photo.studyNumber}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Left Big Headline ("The Gallery") */}
                <div className="mt-auto relative z-20 max-w-md pointer-events-auto">
                  <span className="font-mono text-xs text-[#A78BFA] font-bold uppercase tracking-widest block mb-2">
                    PIXELFLAKES ARCHIVE
                  </span>
                  <h3 className="text-4xl sm:text-6xl font-black text-white tracking-tight uppercase leading-[0.88] mb-4">
                    The Gallery
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9C94B8] font-medium leading-relaxed">
                    Identity is unique and we believe that in a world where
                    limitations are falling quicker than we realize, the only
                    thing stopping us from creating that identity is
                    imagination.
                  </p>
                </div>

                {/* Bottom Right Controls */}
                <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-20 pointer-events-auto flex items-center gap-6">
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setActiveStackIndex((prev) =>
                          prev === 0 ? galleryPhotos.length - 1 : prev - 1,
                        )
                      }
                      className="w-10 h-10 bg-white/10 hover:bg-white text-white hover:text-black rounded-xl border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() =>
                        setActiveStackIndex(
                          (prev) => (prev + 1) % galleryPhotos.length,
                        )
                      }
                      className="w-10 h-10 bg-white/10 hover:bg-white text-white hover:text-black rounded-xl border border-white/20 flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ========================================================================= */}
          {/* STATE 2: EXPANDED INFINITE 2D DRAG CANVAS ("• CLICK & DRAG CANVAS")        */}
          {/* ========================================================================= */}
          <AnimatePresence mode="wait">
            {isCanvasOpen && (
              <motion.div
                key="canvas-expanded-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                ref={viewportRef}
                className="w-full h-full relative overflow-hidden bg-[#121118] cursor-grab active:cursor-grabbing z-20 select-none"
              >
                {/* Floating Pill Badge: "• CLICK & DRAG CANVAS" */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30 bg-black/90 backdrop-blur-md px-5 py-2 rounded-full border border-white/30 shadow-2xl flex items-center gap-2.5 pointer-events-none">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] animate-ping" />
                  <span className="font-mono text-xs font-black text-white uppercase tracking-widest">
                    • CLICK & DRAG CANVAS
                  </span>
                </div>

                {/* Background Blueprint Grid Lines */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-20"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, rgba(124, 58, 237, 0.35) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(124, 58, 237, 0.35) 1px, transparent 1px)
                    `,
                    backgroundSize: "70px 70px",
                  }}
                />

                {/* 2D Draggable Canvas Space */}
                <motion.div
                  ref={canvasRef}
                  drag
                  dragConstraints={{
                    left: -650,
                    right: 650,
                    top: -450,
                    bottom: 450,
                  }}
                  dragElastic={0.08}
                  dragTransition={{ power: 0.3, timeConstant: 250 }}
                  onDragStart={() => setHasDragged(true)}
                  onDragEnd={() => setTimeout(() => setHasDragged(false), 60)}
                  style={{ x, y }}
                  className="w-[1900px] h-[1300px] absolute -top-[300px] -left-[300px] select-none"
                >
                  {/* Floating Scattered Gallery Photo Cards */}
                  {galleryPhotos.map((photo) => (
                    <motion.div
                      key={photo.id}
                      whileHover={{ scale: 1.06, zIndex: 40 }}
                      onClick={() => {
                        if (!hasDragged) setSelectedPhoto(photo);
                      }}
                      style={{
                        top: photo.canvasPos.top,
                        left: photo.canvasPos.left,
                        width: photo.canvasPos.width,
                        height: photo.canvasPos.height,
                      }}
                      className="absolute rounded-2xl overflow-hidden border-2 border-white/30 hover:border-white shadow-[0_15px_45px_rgba(0,0,0,0.85)] cursor-pointer group transition-colors bg-[#12111A]"
                    >
                      <img
                        src={photo.image}
                        alt={photo.title}
                        draggable={false}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 pointer-events-none filter contrast-105 brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                      {/* Top Badge: STUDY // 01 */}
                      <div className="absolute top-2.5 left-2.5 bg-black/80 text-white font-mono text-[9px] font-black px-2.5 py-1 rounded-md border border-white/20 tracking-widest uppercase">
                        {photo.studyNumber}
                      </div>

                      {/* Bottom Overlay Info */}
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left">
                        <h4 className="text-xs sm:text-sm font-black uppercase text-white tracking-tight truncate leading-tight drop-shadow-md">
                          {photo.title}
                        </h4>
                        <p className="text-[9px] font-mono text-[#A78BFA] font-bold uppercase truncate mt-0.5">
                          {photo.category}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/92 backdrop-blur-2xl animate-in fade-in duration-200 text-left"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#12111A] border-2 border-white/30 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
            >
              {/* macOS Window Controls */}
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
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Photo Display */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/20 mb-6 shadow-2xl">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Specs & Description */}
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

                <div className="bg-[#1A1729] p-4 rounded-xl border border-[#7C3AED]/30 font-mono text-xs text-[#C4B5FD] flex flex-wrap justify-between gap-3">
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
