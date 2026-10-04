"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Grid, ExternalLink, ShieldCheck, Play, Image as ImageIcon, X, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { CodeBracketsIcon, GithubIcon } from "@/components/Icons";
import { DoodleTape, DoodleSparkle } from "@/components/DoodleIllustrations";
import { ClickStack, ProjectItem } from "@/components/ClickStack";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { AnimatedStatCounter } from "@/components/AnimatedStatCounter";
import projectsData from "@/data/projects.json";

const initialProjects = projectsData as ProjectItem[];

export function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [viewMode, setViewMode] = useState<"stack" | "grid">("stack");
  const [selectedWing, setSelectedWing] = useState<string>("ALL");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  // Dynamically hydrate media paths from /api/projects-media if available
  useEffect(() => {
    async function hydrateMedia() {
      try {
        const res = await fetch("/api/projects-media");
        if (res.ok) {
          const mediaMap = await res.json();
          setProjects((prev) =>
            prev.map((proj) => {
              if (mediaMap[proj.id]) {
                const info = mediaMap[proj.id];
                return {
                  ...proj,
                  coverImage: info.coverImage || proj.coverImage,
                  videoUrl: info.videoUrl || proj.videoUrl,
                  galleryImages: info.galleryImages?.length > 0 ? info.galleryImages : proj.galleryImages,
                  hasVideo: info.hasVideo ?? proj.hasVideo,
                  hasGallery: info.hasGallery ?? proj.hasGallery,
                };
              }
              return proj;
            })
          );
        }
      } catch (err) {
        console.error("Failed to fetch dynamic project media:", err);
      }
    }
    hydrateMedia();
  }, []);

  // Lock body scrolling when modal is active to prevent background scroll leaking
  useEffect(() => {
    if (activeModalProject) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow || "";
      };
    }
  }, [activeModalProject]);

  // Filter projects by selected wing category
  const filteredProjects = projects.filter((proj) => {
    if (selectedWing === "ALL") return true;
    if (selectedWing === "NEXTRONIX") return proj.wing === "NEXTRONIX" || proj.tag.includes("NEXTRONIX");
    if (selectedWing === "GNOSVIA") return proj.wing === "GNOSVIA" || proj.tag.includes("GNOSVIA");
    if (selectedWing === "AEGIS") return proj.wing === "AEGIS" || proj.tag.includes("AEGIS");
    if (selectedWing === "ACE") return proj.wing === "ACE" || proj.tag.includes("ACE");
    if (selectedWing === "MATRIX") return proj.wing === "MATRIX" || proj.tag.includes("Matrix");
    return true;
  });

  const wings = [
    { id: "ALL", label: "ALL PROJECTS" },
    { id: "NEXTRONIX", label: "NEXTRONIX // ROBOTICS & IOT", isNew: true },
    { id: "GNOSVIA", label: "GNOSVIA // AI" },
    { id: "AEGIS", label: "AEGIS // CYBERSEC" },
    { id: "ACE", label: "ACE // CP" },
    { id: "MATRIX", label: "MATRIX // ML" },
  ];

  const handleOpenModal = (project: ProjectItem) => {
    setActiveModalProject(project);
    setActiveGalleryIndex(0);
  };

  const handleCloseModal = () => {
    setActiveModalProject(null);
  };

  // Keyboard escape handler for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 py-8 sm:py-20 border-t-2 border-[#7C3AED]/30 relative"
    >
      {/* Section Header */}
      <header className="mb-8 sm:mb-12 relative flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="sticker-tag mb-3 sm:mb-4">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
            <span>OUR PROJECTS & PLATFORMS</span>
          </div>

          <h2 className="text-2.5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.88] text-[#F5F3FF] mb-4 sm:mb-6 font-sans">
            Projects To <br />
            <span className="text-purple-gradient">Showcase</span>
          </h2>

          <p className="font-mono text-xs uppercase tracking-widest text-[#9C94B8] max-w-xl leading-relaxed bg-[#12111A] p-3.5 sm:p-4 rounded-xl border border-[#7C3AED]/40 relative">
            PRODUCTION-GRADE SOFTWARE & OPEN SOURCE SYSTEMS BUILT BY PROGPARA
            TECHNICAL SOCIETY COMMUNITY AT CSVTU UTD.
            <br />
            <span className="text-[#A78BFA] font-bold block mt-1">
              Maintained by PPTS Development & Engineering Team
            </span>
          </p>
        </div>

        {/* View Mode Toggle Switch (Click Stack vs Grid) */}
        <div className="flex items-center gap-1.5 bg-[#12111A] border-2 border-[#7C3AED]/50 p-1.5 rounded-2xl shadow-sm self-start md:self-auto z-10">
          <button
            onClick={() => setViewMode("stack")}
            className={`px-4 py-2 rounded-xl font-mono text-xs font-black uppercase flex items-center gap-2 transition-all cursor-pointer ${
              viewMode === "stack"
                ? "bg-[#7C3AED] text-[#F5F3FF] shadow-[2px_2px_0px_#A78BFA]"
                : "text-[#9C94B8] hover:text-[#F5F3FF]"
            }`}
          >
            <Layers className="w-4 h-4" /> CLICK STACK
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`px-4 py-2 rounded-xl font-mono text-xs font-black uppercase flex items-center gap-2 transition-all cursor-pointer ${
              viewMode === "grid"
                ? "bg-[#7C3AED] text-[#F5F3FF] shadow-[2px_2px_0px_#A78BFA]"
                : "text-[#9C94B8] hover:text-[#F5F3FF]"
            }`}
          >
            <Grid className="w-4 h-4" /> ALL CARDS GRID
          </button>
        </div>

        <div className="absolute top-2 right-4 hidden lg:block pointer-events-none">
          <DoodleSparkle size={36} color="#A78BFA" />
        </div>
      </header>

      {/* Wing / Category Filter Bar */}
      <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-[#7C3AED]/50">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[#12111A] border border-[#7C3AED]/40 rounded-xl text-[#A78BFA] font-mono text-xs font-bold shrink-0">
          <Filter className="w-3.5 h-3.5" />
          <span>FILTER:</span>
        </div>
        {wings.map((w) => {
          const isActive = selectedWing === w.id;
          return (
            <button
              key={w.id}
              onClick={() => setSelectedWing(w.id)}
              className={`px-3.5 py-2 rounded-xl font-mono text-xs font-black uppercase whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? "bg-[#7C3AED] text-[#F5F3FF] border-2 border-[#A78BFA] shadow-[3px_3px_0px_#A78BFA]"
                  : "bg-[#12111A] text-[#9C94B8] border border-[#7C3AED]/40 hover:border-[#7C3AED] hover:text-white"
              }`}
            >
              {w.isNew && (
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
              )}
              {w.label}
            </button>
          );
        })}
      </div>

      {/* Render Click Stack or Grid Mode */}
      {viewMode === "stack" ? (
        <ClickStack items={filteredProjects} onSelectProject={handleOpenModal} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {filteredProjects.map((project, idx) => {
            const isGitHub = project.liveUrl?.includes("github.com");
            return (
              <Tilt3DCard key={project.id} maxTilt={10} glareColor="rgba(167, 139, 250, 0.22)">
                <div
                  onClick={() => handleOpenModal(project)}
                  className="cartoon-box overflow-hidden flex flex-col justify-between relative bg-[#12111A] border-2 border-[#7C3AED]/70 rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0px_#7C3AED] hover:shadow-[10px_10px_0px_#A78BFA] hover:border-[#A78BFA] transition-all duration-300 group cursor-pointer h-full"
                >
                {idx < 2 && (
                  <DoodleTape className="absolute -top-3 left-8 z-20 hidden sm:block scale-90" />
                )}

                <div>
                  {/* Card Header & Badges */}
                  <div className="flex items-center justify-between border-b-2 border-dashed border-[#7C3AED]/30 pb-4 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                      <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                      <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                      {project.projectNumber && (
                        <span className="ml-1 font-mono text-[11px] font-black text-[#F5F3FF] bg-[#1A1729] px-2 py-0.5 rounded border border-[#7C3AED]/50">
                          #{project.projectNumber}
                        </span>
                      )}
                      <span className="ml-1.5 font-mono text-[11px] font-black text-[#A78BFA] tracking-widest flex items-center gap-1.5">
                        <CodeBracketsIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
                        {project.tag}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {project.hasVideo && (
                        <span className="bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/50 text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Play className="w-2.5 h-2.5 fill-current" /> VIDEO
                        </span>
                      )}
                      <span className="sticker-tag text-[10px] uppercase font-bold">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Optional Project Cover Image */}
                  {project.coverImage && (
                    <div className="mb-5 rounded-2xl overflow-hidden border border-[#7C3AED]/40 h-44 sm:h-56 relative bg-[#0A0912]">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#12111A] via-transparent to-transparent opacity-80" />
                      {project.hasVideo && (
                        <div className="absolute bottom-3 left-4 bg-[#10B981] text-black font-mono text-xs font-black uppercase px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-md">
                          <Play className="w-3.5 h-3.5 fill-black" /> DEMO VIDEO AVAILABLE
                        </div>
                      )}
                    </div>
                  )}

                  <h3 className="text-xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight mb-2 group-hover:text-[#C4B5FD] transition-colors">
                    {project.title}
                  </h3>

                  <div className="w-16 sm:w-20 h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full mb-4 shadow-[0_0_10px_rgba(167,139,250,0.5)]" />

                  <p className="text-xs sm:text-sm text-[#9C94B8] font-medium leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-[#1A1729] border-2 border-[#7C3AED]/50 px-2.5 py-1 rounded-xl font-mono text-[9px] sm:text-[10px] font-black text-[#C4B5FD] uppercase shadow-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-6 bg-[#0A0A0F] border-2 border-[#7C3AED]/30 p-3 sm:p-4 rounded-2xl">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="text-center">
                        <p className="text-base sm:text-xl font-black text-[#C4B5FD] font-mono drop-shadow-[0_0_8px_rgba(196,181,253,0.4)]">
                          <AnimatedStatCounter value={m.val} />
                        </p>
                        <p className="text-[9px] sm:text-[10px] text-[#9C94B8] font-mono uppercase tracking-wider font-bold truncate">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="pt-4 border-t-2 border-[#7C3AED]/30 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#9C94B8] font-bold">
                    <ShieldCheck className="w-4 h-4 text-[#A78BFA]" />
                    <span>VERIFIED BUILD</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenModal(project);
                      }}
                      className="btn-glow px-4 py-2 rounded-xl bg-[#7C3AED] text-[#F5F3FF] font-mono text-xs font-black uppercase flex items-center gap-1.5 transition-transform hover:scale-105 shadow-[2px_2px_0px_#A78BFA] cursor-pointer"
                    >
                      {project.hasVideo ? (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" /> WATCH DEMO
                        </>
                      ) : (
                        <>
                          <ImageIcon className="w-3.5 h-3.5" /> VIEW MEDIA
                        </>
                      )}
                    </button>

                    {project.liveUrl && project.liveUrl !== "#" ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3.5 py-2 rounded-xl bg-[#1A1729] border border-[#7C3AED]/50 text-[#C4B5FD] font-mono text-xs font-black uppercase flex items-center gap-1.5 hover:bg-[#7C3AED] hover:text-white transition-all shadow-sm"
                      >
                        {isGitHub ? (
                          <>
                            <GithubIcon className="w-3.5 h-3.5" /> REPO
                          </>
                        ) : (
                          <>
                            <ExternalLink className="w-3.5 h-3.5" /> LIVE
                          </>
                        )}
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          );
        })}
        </div>
      )}

      {/* PROJECT DETAIL & MEDIA MODAL WITH PERFECT SCROLL LOCK & CONTAINER SCROLL */}
      <AnimatePresence>
        {activeModalProject && (
          <div
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="bg-[#12111A] border-2 border-[#7C3AED] rounded-3xl p-4 sm:p-8 max-w-4xl w-full max-h-[85vh] sm:max-h-[90vh] overflow-y-auto overscroll-contain relative shadow-[10px_10px_0px_#7C3AED] text-left scrollbar-thin scrollbar-thumb-[#7C3AED]"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-[#1A1729] border border-[#7C3AED] text-[#F5F3FF] hover:bg-[#7C3AED] transition-colors cursor-pointer z-30 shadow-md"
                aria-label="Close Project Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-2 mb-4">
                <span className="sticker-tag text-xs font-mono font-bold uppercase">
                  {activeModalProject.tag}
                </span>
                <span className="bg-[#7C3AED]/20 text-[#A78BFA] border border-[#7C3AED]/50 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
                  {activeModalProject.status}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black uppercase text-[#F5F3FF] tracking-tight mb-2 pr-10">
                {activeModalProject.title}
              </h3>

              <div className="w-24 h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full mb-6 shadow-[0_0_10px_rgba(167,139,250,0.5)]" />

              {/* MEDIA SECTION: VIDEO PLAYER OR PHOTO GALLERY */}
              <div className="mb-8 bg-[#0A0912] border-2 border-[#7C3AED]/50 rounded-2xl overflow-hidden p-2 sm:p-4">
                {activeModalProject.videoUrl ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between px-2">
                      <span className="font-mono text-xs font-black uppercase text-[#10B981] flex items-center gap-1.5">
                        <Play className="w-4 h-4 fill-current animate-pulse" /> PROJECT DEMONSTRATION VIDEO
                      </span>
                      <span className="font-mono text-[10px] text-[#9C94B8]">
                        RESPONSIVE HTML5 PLAYER • MUTED BY DEFAULT
                      </span>
                    </div>

                    <div className="relative rounded-xl overflow-hidden bg-black max-h-[360px] sm:max-h-[440px] flex items-center justify-center border border-[#7C3AED]/30">
                      <video
                        src={activeModalProject.videoUrl}
                        controls
                        playsInline
                        muted
                        preload="metadata"
                        className="w-full max-h-[360px] sm:max-h-[440px] object-contain rounded-xl"
                        poster={activeModalProject.coverImage}
                      />
                    </div>
                  </div>
                ) : activeModalProject.galleryImages && activeModalProject.galleryImages.length > 0 ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-2">
                      <span className="font-mono text-xs font-black uppercase text-[#60A5FA] flex items-center gap-1.5">
                        <ImageIcon className="w-4 h-4" /> PROJECT GALLERY ({activeModalProject.galleryImages.length} PHOTOGRAPHS)
                      </span>
                      <span className="font-mono text-[10px] text-[#9C94B8]">
                        IMAGE {activeGalleryIndex + 1} OF {activeModalProject.galleryImages.length}
                      </span>
                    </div>

                    {/* Main Active Gallery Image */}
                    <div className="relative rounded-xl overflow-hidden bg-black max-h-[360px] sm:max-h-[440px] flex items-center justify-center border border-[#7C3AED]/30">
                      <img
                        src={activeModalProject.galleryImages[activeGalleryIndex]}
                        alt={`${activeModalProject.title} Photograph ${activeGalleryIndex + 1}`}
                        className="w-full max-h-[360px] sm:max-h-[440px] object-contain"
                      />

                      {activeModalProject.galleryImages.length > 1 && (
                        <>
                          <button
                            onClick={() =>
                              setActiveGalleryIndex((prev) =>
                                prev === 0 ? activeModalProject.galleryImages!.length - 1 : prev - 1
                              )
                            }
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-black/70 border border-white/20 text-white hover:bg-[#7C3AED] transition-colors cursor-pointer z-10"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() =>
                              setActiveGalleryIndex((prev) =>
                                prev === activeModalProject.galleryImages!.length - 1 ? 0 : prev + 1
                              )
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-black/70 border border-white/20 text-white hover:bg-[#7C3AED] transition-colors cursor-pointer z-10"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Thumbnails Row */}
                    {activeModalProject.galleryImages.length > 1 && (
                      <div className="flex items-center gap-2 overflow-x-auto pb-1">
                        {activeModalProject.galleryImages.map((imgSrc, idx) => (
                          <button
                            key={imgSrc}
                            onClick={() => setActiveGalleryIndex(idx)}
                            className={`w-20 h-14 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                              activeGalleryIndex === idx
                                ? "border-[#A78BFA] scale-105 shadow-[0_0_10px_rgba(167,139,250,0.8)]"
                                : "border-white/20 opacity-60 hover:opacity-100"
                            }`}
                          >
                            <img src={imgSrc} alt="thumbnail" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : activeModalProject.coverImage ? (
                  <div className="rounded-xl overflow-hidden bg-black max-h-[360px] sm:max-h-[440px] flex items-center justify-center">
                    <img
                      src={activeModalProject.coverImage}
                      alt={activeModalProject.title}
                      className="w-full max-h-[360px] sm:max-h-[440px] object-contain"
                    />
                  </div>
                ) : null}
              </div>

              {/* Complete Description */}
              <div className="mb-6">
                <h4 className="font-mono text-xs font-black uppercase text-[#A78BFA] mb-2 tracking-wider">
                  SYSTEM OVERVIEW & TECHNICAL SPECIFICATIONS
                </h4>
                <p className="text-sm sm:text-base text-[#F5F3FF] leading-relaxed font-sans bg-[#1A1729] p-4 rounded-2xl border border-[#7C3AED]/40">
                  {activeModalProject.description}
                </p>
              </div>

              {/* Components / Tech Stack */}
              <div className="mb-6">
                <h4 className="font-mono text-xs font-black uppercase text-[#A78BFA] mb-2 tracking-wider">
                  HARDWARE & SOFTWARE COMPONENTS
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-[#1A1729] border-2 border-[#7C3AED]/60 px-3 py-1.5 rounded-xl font-mono text-xs font-black text-[#C4B5FD] uppercase shadow-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-6 bg-[#0A0A0F] border-2 border-[#7C3AED]/40 p-4 rounded-2xl">
                {activeModalProject.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <p className="text-lg sm:text-2xl font-black text-[#C4B5FD] font-mono">
                      {m.val}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#9C94B8] font-mono uppercase tracking-wider font-bold truncate">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer Links */}
              <div className="pt-4 border-t-2 border-[#7C3AED]/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#9C94B8] font-bold">
                  <ShieldCheck className="w-4 h-4 text-[#A78BFA]" />
                  <span>VERIFIED PROGPARA TECHNICAL SOCIETY BUILD</span>
                </div>

                {activeModalProject.liveUrl && activeModalProject.liveUrl !== "#" ? (
                  <a
                    href={activeModalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow px-6 py-2.5 rounded-xl text-[#F5F3FF] font-mono text-xs font-black uppercase flex items-center gap-2 transition-transform hover:scale-105 shadow-[2px_2px_0px_#7C3AED]"
                  >
                    <GithubIcon className="w-4 h-4" /> VISIT REPOSITORY
                  </a>
                ) : (
                  <button
                    onClick={handleCloseModal}
                    className="px-5 py-2 rounded-xl bg-[#7C3AED] text-white font-mono text-xs font-black uppercase shadow-md hover:bg-[#A78BFA] transition-colors cursor-pointer"
                  >
                    CLOSE DETAILS
                  </button>
                )}
              </div>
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
