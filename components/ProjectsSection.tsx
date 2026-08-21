"use client";

import { useState } from "react";
import { Layers, Grid, ExternalLink, ShieldCheck } from "lucide-react";
import { CodeBracketsIcon, GithubIcon } from "@/components/Icons";
import { DoodleTape, DoodleSparkle } from "@/components/DoodleIllustrations";
import { ClickStack, ProjectItem } from "@/components/ClickStack";
import projectsData from "@/data/projects.json";

const projects = projectsData as ProjectItem[];

export function ProjectsSection() {
  const [viewMode, setViewMode] = useState<"stack" | "grid">("stack");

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

      {/* Render Click Stack or Grid Mode */}
      {viewMode === "stack" ? (
        <ClickStack items={projects} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {projects.map((project, idx) => {
            const isGitHub = project.liveUrl?.includes("github.com");
            return (
              <div
                key={project.id}
                className="cartoon-box overflow-hidden flex flex-col justify-between relative bg-[#12111A] border-2 border-[#7C3AED]/70 rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0px_#7C3AED] hover:shadow-[10px_10px_0px_#A78BFA] hover:border-[#A78BFA] transition-all duration-300 group"
              >
                {idx < 2 && (
                  <DoodleTape className="absolute -top-3 left-8 z-20 hidden sm:block scale-90" />
                )}

                <div>
                  <div className="flex items-center justify-between border-b-2 border-dashed border-[#7C3AED]/30 pb-4 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                      <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                      <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                      <span className="ml-2 font-mono text-[11px] font-black text-[#A78BFA] tracking-widest flex items-center gap-1.5">
                        <CodeBracketsIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
                        {project.tag}
                      </span>
                    </div>
                    <span className="sticker-tag text-[10px] uppercase font-bold">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight mb-2 group-hover:text-[#C4B5FD] transition-colors">
                    {project.title}
                  </h3>

                  <div className="w-16 sm:w-20 h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full mb-4 shadow-[0_0_10px_rgba(167,139,250,0.5)]" />

                  <p className="text-xs sm:text-sm text-[#9C94B8] font-medium leading-relaxed mb-6">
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
                          {m.val}
                        </p>
                        <p className="text-[9px] sm:text-[10px] text-[#9C94B8] font-mono uppercase tracking-wider font-bold truncate">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t-2 border-[#7C3AED]/30 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#9C94B8] font-bold">
                    <ShieldCheck className="w-4 h-4 text-[#A78BFA]" />
                    <span>VERIFIED BUILD</span>
                  </div>

                  {project.liveUrl && project.liveUrl !== "#" ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glow px-4 py-2 rounded-xl text-[#F5F3FF] font-mono text-xs font-black uppercase flex items-center gap-2 transition-transform hover:scale-105 shadow-[2px_2px_0px_#7C3AED]"
                    >
                      {isGitHub ? (
                        <>
                          <GithubIcon className="w-4 h-4" /> VIEW ON GITHUB
                        </>
                      ) : (
                        <>
                          <ExternalLink className="w-4 h-4" /> LIVE PLATFORM
                        </>
                      )}
                    </a>
                  ) : (
                    <span className="px-3.5 py-1.5 bg-[#1A1729] text-[#9C94B8] rounded-xl border border-[#7C3AED]/40 font-mono text-[10px] uppercase font-bold cursor-not-allowed opacity-80">
                      DEMO COMING SOON
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <span
        className="absolute bottom-4 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-0"
        aria-hidden="true"
      >
        AK
      </span>
    </section>
  );
}
