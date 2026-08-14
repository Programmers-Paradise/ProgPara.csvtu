"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { CodeBracketsIcon } from "@/components/Icons";
import { DoodleTape, DoodleSparkle, CartoonLaptopCode } from "@/components/DoodleIllustrations";

interface ProjectItem {
  id: string;
  tag: string;
  status: string;
  title: string;
  description: string;
  tech: string[];
  metrics: { label: string; val: string }[];
  liveUrl?: string;
  previewType: "dashboard" | "mobile" | "analytics";
}

const projects: ProjectItem[] = [
  {
    id: "ppts-code-hub",
    tag: "// PROJECT 01",
    status: "ACTIVE DEVELOPMENT",
    title: "PPTS Resource Vault & Code Hub",
    description:
      "The official academic and code repository portal of ProgPara Technical Society at CSVTU UTD. Built to streamline course materials, lab assignments, and project starter templates for over 2,000+ engineering students.",
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
    metrics: [
      { label: "Active Users", val: "2,400+" },
      { label: "Uptime", val: "99.9%" },
      { label: "Latency", val: "< 35ms" },
    ],
    liveUrl: "https://ppts.csvtu.ac.in",
    previewType: "dashboard",
  },
  {
    id: "csvtu-placement",
    tag: "// PROJECT 02",
    status: "DEPLOYED ON CAMPUS",
    title: "CSVTU Placement & Internship Hub",
    description:
      "Comprehensive placement portal automating student resume screening, company interview drives, slot allocation, and real-time offer tracking for CSVTU graduating batches.",
    tech: ["React", "Node.js", "PostgreSQL", "Redis"],
    metrics: [
      { label: "Drives Handled", val: "140+" },
      { label: "Students Placed", val: "950+" },
      { label: "Offer Rate", val: "95%" },
    ],
    liveUrl: "#",
    previewType: "analytics",
  },
  {
    id: "outpass-qr",
    tag: "// PROJECT 03",
    status: "LIVE PRODUCTION",
    title: "Digital Outpass & Gate Pass System",
    description:
      "Instant QR-coded leave approval and gatepass verification for hostel residents. Eliminates paper registers while enabling real-time security log tracking and warden approval queues.",
    tech: ["Next.js", "FastAPI", "MongoDB", "QR Engine"],
    metrics: [
      { label: "Leaves Issued", val: "15,000+" },
      { label: "Approval Speed", val: "< 90s" },
      { label: "Gate Scans", val: "50k+" },
    ],
    liveUrl: "#",
    previewType: "mobile",
  },
  {
    id: "hack-csvtu",
    tag: "// PROJECT 04",
    status: "ACTIVE PLATFORM",
    title: "HackCSVTU Event Engine",
    description:
      "Centralized event ticketing, registration, and submission platform powering annual hackathons, coding contests, and technical symposiums across CSVTU university departments.",
    tech: ["React", "TailwindCSS", "Supabase", "Stripe API"],
    metrics: [
      { label: "Events Powered", val: "40+" },
      { label: "Registrations", val: "5,000+" },
      { label: "Submissions", val: "650+" },
    ],
    liveUrl: "#",
    previewType: "dashboard",
  },
];

export function ProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentProject = projects[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 py-8 sm:py-20 border-t-2 border-[#7C3AED]/30 relative">
      {/* Section Header */}
      <header className="mb-6 sm:mb-16 relative">
        <div className="sticker-tag mb-3 sm:mb-4">
          <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
          <span>OUR PROJECTS & PLATFORMS</span>
        </div>

        <h2 className="text-2.5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.88] text-[#F5F3FF] mb-4 sm:mb-6 font-sans">
          BUILDING FOR <br />
          <span className="text-purple-gradient">CAMPUS</span>
        </h2>

        <p className="font-mono text-xs uppercase tracking-widest text-[#9C94B8] max-w-xl leading-relaxed bg-[#12111A] p-3.5 sm:p-4 rounded-xl border border-[#7C3AED]/40 relative">
          PRODUCTION-GRADE SOFTWARE & SYSTEMS BUILT BY PROGPARA TECHNICAL SOCIETY COMMUNITY AT CSVTU UTD.
          <br />
          <span className="text-[#A78BFA] font-bold block mt-1">Maintained by PPTS Development Team</span>
        </p>

        <div className="absolute top-2 right-4 hidden md:block">
          <DoodleSparkle size={36} color="#A78BFA" />
        </div>
      </header>

      {/* Editorial Carousel Showcase Card */}
      <div className="cartoon-box overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[560px] relative shadow-[0_20px_50px_rgba(0,0,0,0.8),6px_6px_0px_#7C3AED]">
        
        <DoodleTape className="absolute -top-3 left-10 z-30 hidden sm:block" />

        {/* Left Content Column */}
        <div className="lg:col-span-5 p-4 sm:p-8 lg:p-12 bg-[#12111A] border-b-2 lg:border-b-0 lg:border-r-2 border-[#7C3AED]/40 flex flex-col justify-between relative">
          <div>
            {/* macOS Window Dots */}
            <div className="flex gap-2 mb-4 sm:mb-6">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>

            {/* Project status row */}
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#7C3AED]/30 pb-3 mb-4 sm:mb-6">
              <span className="font-mono text-[11px] sm:text-xs font-black text-[#A78BFA] tracking-widest flex items-center gap-1.5">
                <CodeBracketsIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C4B5FD]" />
                {currentProject.tag}
              </span>
              <span className="sticker-tag text-[10px]">
                {currentProject.status}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl sm:text-4xl font-black uppercase text-[#F5F3FF] tracking-tight mb-2 sm:mb-3">
              {currentProject.title}
            </h3>

            {/* Accent underline */}
            <div className="w-20 sm:w-24 h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full mb-4 sm:mb-6 shadow-[0_0_10px_rgba(167,139,250,0.5)]" />

            {/* Description */}
            <p className="text-xs sm:text-base text-[#9C94B8] font-medium leading-relaxed mb-4 sm:mb-6">
              {currentProject.description}
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8">
              {currentProject.tech.map((t) => (
                <span
                  key={t}
                  className="bg-[#1A1729] border-2 border-[#7C3AED]/50 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-xl font-mono text-[9px] sm:text-[10px] font-black text-[#C4B5FD] uppercase shadow-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Controls row */}
          <div className="flex items-center justify-between pt-6 border-t-2 border-[#7C3AED]/30">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    idx === currentIndex
                      ? "bg-[#A78BFA] scale-125 w-8 rounded-full shadow-[0_0_10px_rgba(167,139,250,0.8)]"
                      : "bg-[#7C3AED]/40 hover:bg-[#7C3AED]"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-2xl bg-[#1A1729] border-2 border-[#7C3AED] text-[#F5F3FF] flex items-center justify-center hover:bg-[#7C3AED] transition-all cursor-pointer shadow-[2px_2px_0px_#7C3AED]"
                aria-label="Previous Project"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-2xl bg-[#1A1729] border-2 border-[#7C3AED] text-[#F5F3FF] flex items-center justify-center hover:bg-[#7C3AED] transition-all cursor-pointer shadow-[2px_2px_0px_#7C3AED]"
                aria-label="Next Project"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Preview Showcase Area */}
        <div className="lg:col-span-7 bg-[#0A0A0F] p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden text-white min-h-[380px]">
          
          {/* Simulated Browser Frame Header */}
          <div className="flex items-center justify-between border-b-2 border-white/10 pb-4 mb-6 z-10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              <span className="ml-3 font-mono text-[11px] text-[#9C94B8] tracking-wider truncate">
                https://ppts.csvtu.ac.in/apps/{currentProject.id}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="sticker-tag text-[10px]">
                <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED SITE
              </span>
            </div>
          </div>

          {/* Simulated App Screen with Cartoon Styling */}
          <div className="bg-[#12111A]/95 backdrop-blur-md border-2 border-[#7C3AED] rounded-2xl p-6 sm:p-8 flex flex-col justify-between flex-1 relative z-10 group hover:border-[#A78BFA] transition-all duration-300 shadow-[4px_4px_0px_#7C3AED]">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-[#A78BFA] font-bold uppercase mb-1 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#C4B5FD]" /> PERFORMANCE & METRICS
                </p>
                <h4 className="text-xl sm:text-2xl font-black uppercase text-[#F5F3FF] tracking-tight">
                  {currentProject.title}
                </h4>
              </div>

              {currentProject.liveUrl && currentProject.liveUrl !== "#" ? (
                <a
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow p-3 rounded-xl text-[#F5F3FF] transition-transform hover:scale-105"
                  aria-label={`Open live demo for ${currentProject.title}`}
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              ) : (
                <span
                  className="px-3.5 py-1.5 bg-[#1A1729] text-[#9C94B8] rounded-xl border border-[#7C3AED]/40 font-mono text-[10px] uppercase font-bold cursor-not-allowed opacity-80"
                  title="Deployment in progress"
                  aria-disabled="true"
                >
                  DEMO COMING SOON
                </span>
              )}
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-3 gap-3 my-6">
              {currentProject.metrics.map((m) => (
                <div key={m.label} className="bg-[#161424] border-2 border-[#7C3AED]/40 p-3 rounded-xl text-center shadow-inner">
                  <p className="text-lg sm:text-2xl font-black text-[#C4B5FD] font-mono drop-shadow-[0_0_8px_rgba(196,181,253,0.4)]">{m.val}</p>
                  <p className="text-[10px] text-[#9C94B8] font-mono uppercase tracking-wider font-bold">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Simulated UI chart bars */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono text-[10px] text-[#9C94B8] font-bold">
                <span>SYSTEM RESPONSE TIME</span>
                <span className="text-[#A78BFA]">99.8% OPTIMAL</span>
              </div>
              <div className="w-full h-3 bg-[#1A1729] rounded-full overflow-hidden border-2 border-[#7C3AED]/50 p-0.5">
                <div className="h-full bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] w-[88%] rounded-full animate-pulse shadow-[0_0_10px_rgba(167,139,250,0.6)]" />
              </div>
            </div>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-[#7C53F6]/20 rounded-full blur-3xl pointer-events-none" />
        </div>

      </div>

      {/* Subtle Hidden Watermark */}
      <span
        className="absolute bottom-4 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-0"
        aria-hidden="true"
      >
        AK
      </span>
    </section>
  );
}
