"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ShieldCheck, ChevronRight, ChevronLeft, Layers, RefreshCw, Play, Image as ImageIcon, Sparkles } from "lucide-react";
import { CodeBracketsIcon, GithubIcon } from "@/components/Icons";
import { DoodleTape } from "@/components/DoodleIllustrations";

export interface ProjectItem {
  id: string;
  projectNumber?: string;
  wing?: string;
  tag: string;
  status: string;
  title: string;
  description: string;
  tech: string[];
  metrics: { label: string; val: string }[];
  liveUrl?: string;
  previewType?: "dashboard" | "mobile" | "analytics" | "hardware";
  mediaFolder?: string;
  coverImage?: string;
  galleryImages?: string[];
  videoUrl?: string;
  hasVideo?: boolean;
  hasGallery?: boolean;
}

interface ClickStackProps {
  items: ProjectItem[];
  onSelectProject?: (project: ProjectItem) => void;
}

export function ClickStack({ items, onSelectProject }: ClickStackProps) {
  const [stack, setStack] = useState<ProjectItem[]>(items);
  const [swipingCardId, setSwipingCardId] = useState<string | null>(null);
  const [swipeDirection, setSwipeDirection] = useState<"right" | "left">("right");

  // Keep internal stack state synchronized when items change
  useEffect(() => {
    setStack(items);
  }, [items]);

  if (!items || items.length === 0) {
    return (
      <div className="w-full text-center py-12 font-mono text-sm text-[#9C94B8] bg-[#12111A] border-2 border-dashed border-[#7C3AED]/40 rounded-2xl">
        NO PROJECTS AVAILABLE IN THIS CATEGORY
      </div>
    );
  }

  const handleCycleNext = () => {
    if (swipingCardId || stack.length === 0) return;
    const topCard = stack[0];
    setSwipingCardId(topCard.id);
    setSwipeDirection("right");

    setTimeout(() => {
      setStack((prev) => {
        if (prev.length <= 1) return prev;
        const [first, ...rest] = prev;
        return [...rest, first];
      });
      setSwipingCardId(null);
    }, 280);
  };

  const handleCyclePrev = () => {
    if (swipingCardId || stack.length === 0) return;
    const lastCard = stack[stack.length - 1];
    setSwipingCardId(lastCard.id);
    setSwipeDirection("left");

    setTimeout(() => {
      setStack((prev) => {
        if (prev.length <= 1) return prev;
        const last = prev[prev.length - 1];
        const rest = prev.slice(0, prev.length - 1);
        return [last, ...rest];
      });
      setSwipingCardId(null);
    }, 280);
  };

  const activeCard = stack[0] || items[0];

  return (
    <div className="w-full flex flex-col items-center px-1 sm:px-0">
      {/* Controls Header */}
      <div className="w-full flex flex-wrap sm:flex-nowrap items-center justify-between mb-4 sm:mb-6 bg-[#12111A] border-2 border-[#7C3AED]/40 p-3 sm:p-4 rounded-2xl shadow-sm gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#1A1729] border border-[#7C3AED]/50 flex items-center justify-center text-[#A78BFA] shrink-0">
            <Layers className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
          </div>
          <div>
            <p className="font-mono text-[11px] sm:text-xs font-black text-[#F5F3FF] uppercase tracking-wider flex items-center gap-1.5 flex-wrap">
              CLICK STACK <span className="text-[9px] sm:text-[10px] text-[#A78BFA] bg-[#7C3AED]/20 px-1.5 py-0.5 rounded-md border border-[#7C3AED]/40 font-bold">SWIPE CARD</span>
            </p>
            <p className="font-mono text-[9px] sm:text-[10px] text-[#9C94B8]">
              Project {items.findIndex((i) => i.id === activeCard.id) + 1} of {items.length} • Tap top card to cycle
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          <button
            onClick={handleCyclePrev}
            disabled={!!swipingCardId}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED] text-[#F5F3FF] flex items-center justify-center hover:bg-[#7C3AED] transition-all cursor-pointer shadow-[2px_2px_0px_#7C3AED] active:translate-y-0.5 disabled:opacity-50"
            title="Cycle Previous"
            aria-label="Cycle Previous"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={handleCycleNext}
            disabled={!!swipingCardId}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED] text-[#F5F3FF] flex items-center justify-center hover:bg-[#7C3AED] transition-all cursor-pointer shadow-[2px_2px_0px_#7C3AED] active:translate-y-0.5 disabled:opacity-50"
            title="Cycle Next"
            aria-label="Cycle Next"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Stack Container - Fixed uniform height for all cards */}
      <div className="relative w-full min-h-[480px] sm:min-h-[540px] md:min-h-[580px] pb-6 sm:pb-12 flex justify-center items-start py-2 sm:py-4 overflow-visible">
        {stack.slice(0, 4).map((project, index) => {
          const isTop = index === 0;
          const isSwiping = project.id === swipingCardId;
          const isGitHub = project.liveUrl?.includes("github.com");

          const effectiveIndex = swipingCardId && !isSwiping ? Math.max(0, index - 1) : index;

          const scale = effectiveIndex === 0 ? 1 : effectiveIndex === 1 ? 0.96 : effectiveIndex === 2 ? 0.92 : 0.87;
          const translateY = effectiveIndex === 0 ? 0 : effectiveIndex === 1 ? 16 : effectiveIndex === 2 ? 32 : 46;
          const translateX = effectiveIndex === 0 ? 0 : effectiveIndex === 1 ? -6 : effectiveIndex === 2 ? 8 : -10;
          const rotation = effectiveIndex === 0 ? 0 : effectiveIndex === 1 ? -4 : effectiveIndex === 2 ? 4.5 : -6;
          const zIndex = isSwiping ? 50 : 40 - effectiveIndex;
          const opacity = effectiveIndex === 0 ? 1 : effectiveIndex === 1 ? 0.9 : effectiveIndex === 2 ? 0.75 : 0.5;

          return (
            <motion.div
              key={project.id}
              onClick={isTop && !swipingCardId ? handleCycleNext : undefined}
              whileHover={
                isTop && !swipingCardId
                  ? {
                      y: -6,
                      scale: 1.01,
                      rotate: -1,
                      transition: { duration: 0.15 },
                    }
                  : undefined
              }
              whileTap={
                isTop && !swipingCardId
                  ? {
                      scale: 0.97,
                      rotate: 2,
                      transition: { duration: 0.1 },
                    }
                  : undefined
              }
              animate={
                isSwiping
                  ? {
                      x: swipeDirection === "right" ? 380 : -380,
                      rotate: swipeDirection === "right" ? 20 : -20,
                      opacity: 0,
                      scale: 0.9,
                    }
                  : {
                      x: translateX,
                      scale,
                      y: translateY,
                      rotate: rotation,
                      opacity,
                    }
              }
              transition={
                isSwiping
                  ? {
                      duration: 0.28,
                      ease: [0.32, 0, 0.67, 0],
                    }
                  : {
                      type: "spring",
                      stiffness: 300,
                      damping: 24,
                    }
              }
              style={{
                zIndex,
                transformOrigin: "center top",
              }}
              className={`absolute top-0 w-full max-w-[960px] cartoon-box flex flex-col justify-between bg-[#12111A] border-2 border-[#7C3AED] rounded-2xl sm:rounded-3xl p-4 sm:p-7 md:p-8 shadow-[5px_5px_0px_#7C3AED] sm:shadow-[8px_8px_0px_#7C3AED] transition-shadow duration-300 ${
                isTop && !swipingCardId
                  ? "cursor-pointer hover:border-[#A78BFA] hover:shadow-[8px_8px_0px_#A78BFA] sm:hover:shadow-[12px_12px_0px_#A78BFA]"
                  : "pointer-events-none select-none"
              }`}
            >
              {isTop && !swipingCardId && (
                <>
                  <DoodleTape className="absolute -top-3 left-6 sm:left-10 z-30 hidden sm:block scale-90" />
                  
                  {/* Floating Action Badge */}
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-12 z-30 bg-[#7C3AED] text-[#F5F3FF] font-mono text-[9px] sm:text-[10px] font-black uppercase px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg sm:rounded-xl flex items-center gap-1 sm:gap-1.5 shadow-[2px_2px_0px_#A78BFA]">
                    <RefreshCw className="w-2.5 h-2.5 sm:w-3 sm:h-3 animate-spin" style={{ animationDuration: "5s" }} />
                    <span className="hidden sm:inline">CLICK TO SWIPE CARD 🚀</span>
                    <span className="sm:hidden">SWIPE 🚀</span>
                  </div>
                </>
              )}

              <div>
                {/* Header Dots, Tag, & Media Badges */}
                <div className="flex items-center justify-between border-b-2 border-dashed border-[#7C3AED]/30 pb-2.5 sm:pb-4 mb-3 sm:mb-5">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F]" />
                    {project.projectNumber && (
                      <span className="ml-1 font-mono text-[10px] sm:text-xs font-black text-[#F5F3FF] bg-[#1A1729] px-2 py-0.5 rounded border border-[#7C3AED]/50">
                        #{project.projectNumber}
                      </span>
                    )}
                    <span className="ml-1 sm:ml-2 font-mono text-[10px] sm:text-xs font-black text-[#A78BFA] tracking-wider flex items-center gap-1">
                      <CodeBracketsIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C4B5FD]" />
                      {project.tag}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 pr-16 sm:pr-0">
                    {project.hasVideo && (
                      <span className="bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/50 text-[9px] sm:text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Play className="w-2.5 h-2.5 fill-current animate-pulse" /> VIDEO DEMO
                      </span>
                    )}
                    {project.hasGallery && (
                      <span className="bg-[#3B82F6]/20 text-[#60A5FA] border border-[#3B82F6]/50 text-[9px] sm:text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-md flex items-center gap-1 hidden sm:flex">
                        <ImageIcon className="w-2.5 h-2.5" /> GALLERY
                      </span>
                    )}
                    <span className="sticker-tag text-[9px] sm:text-[10px] uppercase font-bold px-2 py-0.5">
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Title with Compact Thumbnail Badge if available */}
                <div className="flex items-start justify-between gap-3 mb-1.5 sm:mb-2">
                  <h3 className="text-lg sm:text-3xl md:text-4xl font-black uppercase text-[#F5F3FF] tracking-tight line-clamp-2">
                    {project.title}
                  </h3>

                  {project.coverImage && (
                    <div
                      onClick={(e) => {
                        if (onSelectProject) {
                          e.stopPropagation();
                          onSelectProject(project);
                        }
                      }}
                      className="w-16 h-11 sm:w-24 sm:h-14 rounded-xl overflow-hidden border border-[#7C3AED]/60 shrink-0 bg-black relative group cursor-pointer hover:border-[#A78BFA] transition-all shadow-sm"
                      title="Click to view media"
                    >
                      <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        {project.hasVideo ? (
                          <Play className="w-4 h-4 text-white fill-current" />
                        ) : (
                          <ImageIcon className="w-4 h-4 text-white" />
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Accent Underline */}
                <div className="w-14 sm:w-24 h-1 sm:h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full mb-3 sm:mb-5 shadow-[0_0_10px_rgba(167,139,250,0.5)]" />

                {/* Description */}
                <p className="text-[11px] sm:text-sm md:text-base text-[#9C94B8] font-medium leading-normal sm:leading-relaxed mb-3 sm:mb-5 line-clamp-3 sm:line-clamp-none">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-[#1A1729] border border-[#7C3AED]/50 sm:border-2 px-2 py-0.5 sm:px-3 sm:py-1 rounded-lg sm:rounded-xl font-mono text-[9px] sm:text-[10px] font-black text-[#C4B5FD] uppercase shadow-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-3 mb-3 sm:mb-5 bg-[#0A0A0F] border border-[#7C3AED]/40 sm:border-2 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="text-center">
                      <p className="text-sm sm:text-xl md:text-2xl font-black text-[#C4B5FD] font-mono drop-shadow-[0_0_8px_rgba(196,181,253,0.4)]">
                        {m.val}
                      </p>
                      <p className="text-[8px] sm:text-[10px] md:text-[11px] text-[#9C94B8] font-mono uppercase tracking-wider font-bold truncate">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-2.5 sm:pt-4 border-t-2 border-[#7C3AED]/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-0">
                <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-xs text-[#9C94B8] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 text-[#A78BFA] shrink-0" />
                  <span>VERIFIED BUILD</span>
                </div>

                <div className="flex items-center gap-2">
                  {onSelectProject && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="btn-glow px-4 py-1.5 sm:px-5 sm:py-2.5 rounded-xl bg-[#7C3AED] text-[#F5F3FF] font-mono text-[11px] sm:text-xs font-black uppercase flex items-center justify-center gap-1.5 transition-transform hover:scale-105 shadow-[2px_2px_0px_#A78BFA] cursor-pointer"
                    >
                      {project.hasVideo ? (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" /> WATCH DEMO VIDEO
                        </>
                      ) : project.hasGallery ? (
                        <>
                          <ImageIcon className="w-3.5 h-3.5" /> PHOTO GALLERY
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" /> VIEW DETAILS
                        </>
                      )}
                    </button>
                  )}

                  {project.liveUrl && project.liveUrl !== "#" ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1.5 rounded-xl bg-[#1A1729] border border-[#7C3AED]/50 text-[#C4B5FD] font-mono text-[10px] sm:text-xs font-black uppercase flex items-center justify-center gap-1.5 hover:bg-[#7C3AED] hover:text-white transition-all shadow-sm"
                    >
                      {isGitHub ? (
                        <>
                          <GithubIcon className="w-3.5 h-3.5" /> REPOSITORY
                        </>
                      ) : (
                        <>
                          <ExternalLink className="w-3.5 h-3.5" /> DEMO PLATFORM
                        </>
                      )}
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center gap-1.5 sm:gap-2 mt-4 sm:mt-8">
        {items.map((item, idx) => {
          const isActive = item.id === activeCard.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (swipingCardId) return;
                const itemIndex = stack.findIndex((s) => s.id === item.id);
                if (itemIndex > 0) {
                  setSwipingCardId(stack[0].id);
                  setSwipeDirection("right");
                  setTimeout(() => {
                    setStack((prev) => [
                      ...prev.slice(itemIndex),
                      ...prev.slice(0, itemIndex),
                    ]);
                    setSwipingCardId(null);
                  }, 280);
                }
              }}
              className={`h-2.5 sm:h-3 rounded-full transition-all cursor-pointer ${
                isActive
                  ? "bg-[#A78BFA] w-6 sm:w-8 shadow-[0_0_10px_rgba(167,139,250,0.8)]"
                  : "bg-[#7C3AED]/40 w-2.5 sm:w-3 hover:bg-[#7C3AED]"
              }`}
              aria-label={`Jump to project ${idx + 1}`}
            />
          );
        })}
      </div>
    </div>
  );
}
