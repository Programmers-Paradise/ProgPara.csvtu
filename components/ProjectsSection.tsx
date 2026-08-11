"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, ShieldCheck, Zap } from "lucide-react";
import { CodeBracketsIcon } from "@/components/Icons";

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
    tag: "// PROJECT_01",
    status: "STATUS: ACTIVE_DEPL",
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
    tag: "// PROJECT_02",
    status: "STATUS: IN_PRODUCTION",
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
    tag: "// PROJECT_03",
    status: "STATUS: DEPLOYED",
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
    tag: "// PROJECT_04",
    status: "STATUS: ACTIVE_DEPL",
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
    <section id="projects" className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-20 border-t border-[#7C3AED]/20">
      {/* Header */}
      <header className="mb-16">
        <div className="w-24 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-8 rounded-full shadow-[0_0_15px_rgba(167,139,250,0.5)]" />
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.85] text-[#F5F3FF] mb-6">
          TECHNICAL <br />
          MANIFESTO <br />
          <span className="text-purple-gradient">PROJECTS</span>
        </h2>
        <p className="font-mono text-xs uppercase tracking-widest text-[#9C94B8] max-w-xl leading-relaxed">
          PRODUCTION-GRADE SOFTWARE & SYSTEMS BUILT BY PROGPARA TECHNICAL SOCIETY COMMUNITY AT CSVTU UTD.
          <br />
          <span className="text-[#A78BFA] font-bold block mt-2">System version 2.0</span>
        </p>
      </header>

      {/* Carousel Wrapper Card with 2px Border */}
      <div className="bg-[#12111A] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[560px] border-2 border-[#7C3AED]/40 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
        
        {/* Left Content Area */}
        <div className="lg:col-span-5 p-8 sm:p-12 bg-[#12111A] border-b lg:border-b-0 lg:border-r border-[#7C3AED]/30 flex flex-col justify-between">
          <div>
            {/* macOS Window dots */}
            <div className="flex gap-1.5 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
            </div>

            {/* Project status row */}
            <div className="flex items-center justify-between border-b border-dashed border-[#7C3AED]/30 pb-3 mb-6">
              <span className="font-mono text-xs font-black text-[#A78BFA] tracking-widest flex items-center gap-1.5">
                <CodeBracketsIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
                {currentProject.tag}
              </span>
              <span className="font-mono text-[10px] font-bold text-[#C4B5FD] tracking-wider uppercase bg-[#1A1729] px-2.5 py-0.5 rounded border border-[#7C3AED]/40">
                {currentProject.status}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight mb-3">
              {currentProject.title}
            </h3>

            {/* Gradient underline */}
            <div className="w-20 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full mb-6 shadow-[0_0_10px_rgba(167,139,250,0.5)]" />

            {/* Description */}
            <p className="text-sm sm:text-base text-[#9C94B8] font-medium leading-relaxed mb-6">
              {currentProject.description}
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {currentProject.tech.map((t) => (
                <span
                  key={t}
                  className="bg-[#1A1729] border border-[#7C3AED]/40 px-3 py-1 rounded-lg font-mono text-[10px] font-bold text-[#C4B5FD] uppercase"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Controls row */}
          <div className="flex items-center justify-between pt-6 border-t border-[#7C3AED]/20">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === currentIndex
                      ? "bg-[#A78BFA] scale-125 w-6 rounded-md shadow-[0_0_10px_rgba(167,139,250,0.6)]"
                      : "bg-[#7C3AED]/30 hover:bg-[#7C3AED]/60"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED]/40 text-[#F5F3FF] flex items-center justify-center hover:bg-[#7C3AED] transition-all cursor-pointer shadow-sm"
                aria-label="Previous Project"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED]/40 text-[#F5F3FF] flex items-center justify-center hover:bg-[#7C3AED] transition-all cursor-pointer shadow-sm"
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
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 z-10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              <span className="ml-3 font-mono text-[11px] text-[#9C94B8] tracking-wider">
                https://ppts.csvtu.ac.in/apps/{currentProject.id}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 font-mono text-[10px] text-[#A78BFA] bg-[#7C53F6]/20 px-2.5 py-0.5 rounded border border-[#7C3AED]/40">
                <ShieldCheck className="w-3 h-3" /> SECURE NODE
              </span>
            </div>
          </div>

          {/* Simulated App Screen */}
          <div className="bg-[#12111A]/90 backdrop-blur-md border-2 border-[#7C3AED]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between flex-1 relative z-10 group hover:border-[#A78BFA]/60 transition-all duration-300 shadow-[0_0_30px_rgba(124,58,237,0.15)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-[#A78BFA] font-bold uppercase mb-1 flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-[#C4B5FD]" /> PPTS LIVE TELEMETRY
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
                  className="p-2.5 bg-[#1F1B30] hover:bg-[#7C3AED] rounded-lg text-[#F5F3FF] transition-colors border border-[#7C3AED]/40"
                  aria-label={`Open live demo for ${currentProject.title}`}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span
                  className="px-3 py-1.5 bg-[#1A1729] text-[#9C94B8] rounded-lg border border-[#7C3AED]/30 font-mono text-[10px] uppercase font-bold cursor-not-allowed opacity-75"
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
                <div key={m.label} className="bg-[#161424] border border-[#7C3AED]/30 p-3 rounded-xl text-center">
                  <p className="text-lg sm:text-2xl font-black text-[#C4B5FD] font-mono drop-shadow-[0_0_8px_rgba(196,181,253,0.4)]">{m.val}</p>
                  <p className="text-[10px] text-[#9C94B8] font-mono uppercase tracking-wider">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Simulated UI chart bars */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono text-[10px] text-[#9C94B8]">
                <span>SYSTEM DISPATCH LATENCY</span>
                <span className="text-[#A78BFA]">99.8% OPTIMAL</span>
              </div>
              <div className="w-full h-2 bg-[#1A1729] rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] w-[85%] rounded-full animate-pulse shadow-[0_0_10px_rgba(167,139,250,0.6)]" />
              </div>
            </div>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-[#7C53F6]/20 rounded-full blur-3xl pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
