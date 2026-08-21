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
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  Film,
  Camera,
  Flame,
  ArrowRight,
  Pause,
  Play,
  ExternalLink,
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
  image: string;
  category?: string;
  title?: string;
  subtitle?: string;
  aspectRatio?: string;
  rotation?: string;
  cardSize?: "hero" | "medium" | "wide" | "square" | "tall";
  dummy?: string;
  dummyPos?: "top-left" | "top-right" | "btm-left" | "btm-right";
}

import galleryJson from "@/data/gallery.json";

export const galleryPhotos: GalleryPhoto[] = galleryJson as GalleryPhoto[];

const categories = [
  "ALL",
  ...Array.from(new Set(galleryPhotos.map((p) => p.category || "PPTS CLUB"))),
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [viewMode, setViewMode] = useState<"collage" | "horizontal">("collage");
  const [isAutoLooping, setIsAutoLooping] = useState<boolean>(true);
  const [visibleCount, setVisibleCount] = useState<number>(6);

  const filteredPhotos =
    selectedCategory === "ALL"
      ? galleryPhotos
      : galleryPhotos.filter(
          (photo) => (photo.category || "PPTS CLUB") === selectedCategory,
        );

  useEffect(() => {
    setVisibleCount(6);
  }, [selectedCategory]);

  const displayedCollagePhotos = filteredPhotos.slice(0, visibleCount);
  const hasMorePhotos = filteredPhotos.length > visibleCount;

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
      const prevIdx =
        (currentPhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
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

  const getDummyPosClass = (
    pos?: string,
    defaultPos: string = "-bottom-4 -right-4",
  ) => {
    switch (pos?.toLowerCase()) {
      case "top-left":
      case "tl":
        return "-top-4 -left-4";
      case "top-right":
      case "tr":
        return "-top-4 -right-4";
      case "btm-left":
      case "bottom-left":
      case "bl":
        return "-bottom-4 -left-4";
      case "btm-right":
      case "bottom-right":
      case "br":
        return "-bottom-4 -right-4";
      default:
        return defaultPos;
    }
  };

  const renderDomainDoodle = (category?: string, photo?: GalleryPhoto) => {
    const key = (photo?.dummy || category || "").toUpperCase();
    if (key === "NONE" || photo?.dummy?.toLowerCase() === "none") {
      return null;
    }
    if (
      key.includes("GNOSVIA") ||
      key.includes("AI") ||
      key.includes("AI LAB")
    ) {
      const posClass = getDummyPosClass(photo?.dummyPos, "-bottom-4 -right-4");
      return (
        <AIRobotMascot
          size={70}
          className={`absolute ${posClass} z-20 pointer-events-none`}
        />
      );
    }
    if (
      key.includes("NEXTRONIX") ||
      key.includes("ROBOT") ||
      key.includes("ROBO")
    ) {
      const posClass = getDummyPosClass(photo?.dummyPos, "-top-4 -right-4");
      return (
        <RoboticArmIllustration
          size={70}
          className={`absolute ${posClass} z-20 pointer-events-none`}
        />
      );
    }
    if (
      key.includes("MATRIX") ||
      key.includes("OPEN SOURCE") ||
      key.includes("SPRINT")
    ) {
      const posClass = getDummyPosClass(photo?.dummyPos, "-bottom-4 -right-4");
      return (
        <GitTreeOpenSource
          size={70}
          className={`absolute ${posClass} z-20 pointer-events-none`}
        />
      );
    }
    if (
      key.includes("ACE") ||
      key.includes("HACKATHON") ||
      key.includes("BLUEPRINT")
    ) {
      const posClass = getDummyPosClass(photo?.dummyPos, "-top-4 -left-4");
      return (
        <AlgoGraphChess
          size={70}
          className={`absolute ${posClass} z-20 pointer-events-none`}
        />
      );
    }
    if (key.includes("CYBER") || key.includes("WAR")) {
      const posClass = getDummyPosClass(photo?.dummyPos, "-bottom-4 -left-4");
      return (
        <CyberShieldLock
          size={70}
          className={`absolute ${posClass} z-20 pointer-events-none`}
        />
      );
    }
    return null;
  };

  const getCardSizeClass = (photo: GalleryPhoto, idx: number) => {
    if (photo.cardSize) {
      switch (photo.cardSize) {
        case "hero":
          return "collage-card-hero";
        case "wide":
          return "collage-card-wide";
        case "square":
          return "collage-card-square";
        case "tall":
          return "collage-card-tall";
        default:
          return "collage-card-medium";
      }
    }
    const pattern = [
      "collage-card-hero",
      "collage-card-medium",
      "collage-card-tall",
      "collage-card-wide",
      "collage-card-square",
    ];
    return pattern[idx % pattern.length];
  };

  return (
    <section
      id="gallery"
      className="gallery-section-wrapper w-full py-8 sm:py-16 text-left relative overflow-hidden"
    >
      {/* Ambient Backdrop Glow */}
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
                SOCIETY GALLERY ARCHIVE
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
        {categories.length > 2 && (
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
        )}
      </motion.div>

      {/* 2. CONTINUOUS MARQUEE MEMORY RIBBON */}
      <div className="w-full bg-[#12111A] border-y-2 border-[#7C3AED]/40 py-3 mb-12 overflow-hidden shadow-inner">
        <div className="gallery-marquee-track flex items-center gap-8 font-mono text-xs font-black uppercase tracking-widest text-[#C4B5FD]">
          <span>
            PEOPLE ✦ EVENTS ✦ PROJECTS ✦ WORKSHOPS ✦ HACKCSVTU ✦ CTF WARGAMES ✦
            AI LABS ✦ OPEN SOURCE ✦ ROBOTICS ✦ COMMUNITY
          </span>
          <span>
            PEOPLE ✦ EVENTS ✦ PROJECTS ✦ WORKSHOPS ✦ HACKCSVTU ✦ CTF WARGAMES ✦
            AI LABS ✦ OPEN SOURCE ✦ ROBOTICS ✦ COMMUNITY
          </span>
          <span>
            PEOPLE ✦ EVENTS ✦ PROJECTS ✦ WORKSHOPS ✦ HACKCSVTU ✦ CTF WARGAMES ✦
            AI LABS ✦ OPEN SOURCE ✦ ROBOTICS ✦ COMMUNITY
          </span>
        </div>
      </div>

      {/* 3A. VIEW MODE 1 — EDITORIAL COLLAGE ARCHIVE */}
      {viewMode === "collage" && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="editorial-collage-grid">
            {displayedCollagePhotos.map((photo, idx) => {
              const sizeClass = getCardSizeClass(photo, idx);
              const badgeText = photo.category || "PPTS CLUB";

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
                  {renderDomainDoodle(badgeText, photo)}

                  <img
                    src={photo.image}
                    alt={photo.title || badgeText}
                    loading="lazy"
                    decoding="async"
                    className="collage-card-img"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/90 via-transparent to-transparent opacity-80 hover:opacity-95 transition-opacity" />

                  {/* Top Club Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-[#7C3AED] border-2 border-[#A78BFA] px-3 py-1 rounded-full font-mono text-[11px] font-black uppercase text-white shadow-[2px_2px_0px_#12111A]">
                      🏷️ {badgeText}
                    </span>
                  </div>

                  {/* Bottom Text Title (Optional) */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                    {photo.title ? (
                      <h3 className="text-base sm:text-xl font-black uppercase text-[#F5F3FF] tracking-tight leading-tight">
                        {photo.title}
                      </h3>
                    ) : (
                      <span className="font-mono text-xs font-bold text-[#C4B5FD] uppercase">
                        {badgeText}
                      </span>
                    )}
                    <span className="font-bold text-white flex items-center gap-1 group-hover:text-[#A78BFA] shrink-0">
                      <ArrowUpRight className="w-5 h-5 text-[#A78BFA]" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* View More Photos Control Button */}
          {filteredPhotos.length > 6 && (
            <div className="flex items-center justify-center pt-8 sm:pt-10">
              {hasMorePhotos ? (
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="px-6 sm:px-8 py-3.5 sm:py-4 bg-[#1A1729] hover:bg-[#7C3AED] text-white border-2 border-[#7C3AED] rounded-2xl font-mono text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer shadow-[4px_4px_0px_#7C3AED] hover:scale-105"
                >
                  <span>
                    VIEW MORE PHOTOS ({filteredPhotos.length - visibleCount}{" "}
                    REMAINING)
                  </span>
                  <ChevronDown className="w-4 h-4 text-[#A78BFA]" />
                </button>
              ) : (
                <button
                  onClick={() => setVisibleCount(6)}
                  className="px-6 sm:px-8 py-3.5 sm:py-4 bg-[#1A1729] hover:bg-[#25203A] text-white border-2 border-[#7C3AED]/60 rounded-2xl font-mono text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer shadow-[3px_3px_0px_#7C3AED]"
                >
                  <span>SHOW LESS</span>
                  <ChevronUp className="w-4 h-4 text-[#A78BFA]" />
                </button>
              )}
            </div>
          )}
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
                <span className="text-white font-black">
                  {isAutoLooping ? "AUTO LOOPING ♾️" : "PAUSED ⏸"}
                </span>
              </div>
            </div>
          </div>

          {/* Continuous Auto-Looping Film Reel Track */}
          <div className="w-full overflow-hidden py-4">
            <div
              className={`timeline-loop-container ${!isAutoLooping ? "paused" : ""}`}
            >
              {[...filteredPhotos, ...filteredPhotos].map((photo, index) => {
                const badgeText = photo.category || "PPTS CLUB";
                return (
                  <div
                    key={`${photo.id}-loop-${index}`}
                    onClick={() => setSelectedPhoto(photo)}
                    className="flex-none w-[290px] sm:w-[340px] aspect-[4/5] collage-card group cursor-pointer relative"
                  >
                    <DoodleTape className="absolute -top-3 right-6 z-20" />
                    {renderDomainDoodle(badgeText, photo)}

                    <img
                      src={photo.image}
                      alt={photo.title || badgeText}
                      loading="lazy"
                      decoding="async"
                      className="collage-card-img"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />

                    <div className="absolute top-3 left-3 z-10">
                      <span className="bg-[#7C3AED] text-white font-mono text-[10px] font-black px-2.5 py-1 rounded-full uppercase shadow">
                        🏷️ {badgeText}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                      {photo.title ? (
                        <h3 className="text-base font-black text-white uppercase leading-tight">
                          {photo.title}
                        </h3>
                      ) : (
                        <span className="font-mono text-xs text-[#C4B5FD] font-bold uppercase">
                          {badgeText}
                        </span>
                      )}
                      <ArrowUpRight className="w-5 h-5 text-[#A78BFA]" />
                    </div>
                  </div>
                );
              })}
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
              Programmers&apos; Paradise Technical Society is constantly
              building next-generation projects. Be part of our next chapter.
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
          <div
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#12111A] border-2 border-[#7C3AED] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-7 shadow-[6px_6px_0px_#7C3AED] relative text-left my-auto no-scrollbar space-y-5"
            >
              {/* Doodle Tape Accent */}
              <DoodleTape className="absolute -top-3 left-8 z-20 pointer-events-none" />

              {/* Header Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <span className="bg-[#7C3AED] text-white font-bold px-3 py-1 rounded-full uppercase">
                    🏷️ {selectedPhoto.category || "PPTS CLUB"}
                  </span>
                  <span className="text-[#9C94B8]">
                    ({currentPhotoIndex + 1}/{filteredPhotos.length})
                  </span>
                </div>

                {/* Navigation & Close Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrevPhoto}
                    className="p-2 rounded-xl bg-[#1A1729] text-[#F5F3FF] hover:bg-[#7C3AED] border border-white/10 transition-colors cursor-pointer"
                    aria-label="Previous Photo"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextPhoto}
                    className="p-2 rounded-xl bg-[#1A1729] text-[#F5F3FF] hover:bg-[#7C3AED] border border-white/10 transition-colors cursor-pointer"
                    aria-label="Next Photo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="p-2 rounded-xl bg-[#1A1729] text-[#9C94B8] hover:text-white hover:bg-red-500/20 border border-white/10 transition-colors cursor-pointer ml-1"
                    aria-label="Close Modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Photo Display */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0A0A0F] max-h-[460px] flex items-center justify-center group">
                <img
                  src={selectedPhoto.image}
                  alt={
                    selectedPhoto.title ||
                    selectedPhoto.category ||
                    "Gallery Photo"
                  }
                  decoding="async"
                  loading="eager"
                  className="w-full h-full max-h-[440px] object-contain"
                />
                <a
                  href={selectedPhoto.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 bg-black/70 hover:bg-[#7C3AED] text-white backdrop-blur-md p-2 rounded-xl border border-white/20 transition-colors opacity-80 group-hover:opacity-100"
                  title="View Full Resolution Image"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Optional Title Bar */}
              {selectedPhoto.title && (
                <div className="pt-2">
                  <h3 className="text-xl sm:text-2xl font-black uppercase text-[#F5F3FF] tracking-tight">
                    {selectedPhoto.title}
                  </h3>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <span
        className="absolute bottom-4 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-0"
        aria-hidden="true"
      >
        AK
      </span>
    </section>
  );
}

export default GallerySection;
