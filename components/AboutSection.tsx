"use client";

import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Cpu, Sparkles, Layers, ShieldCheck } from "lucide-react";
import Lenis from "lenis";

const aboutCards = [
  {
    id: "card_01",
    tag: "CORE_VISION",
    icon: Compass,
    title: "THE APPROACH",
    mainText: "We integrate junior developers directly into live, production-ready systems designed to solve actual campus challenges.",
    subText: "Under the active guidance of senior peer developers (TE and BE leads), juniors gain early hands-on industry exposure while seniors sharpen engineering leadership.",
    terminalText: [
      "~ A COLLABORATIVE PIPELINE WHERE:",
      ">> JUNIORS OPERATE WITH REAL SYSTEMS",
      ">> SENIORS ARCHITECT AND LEAD MODULES",
      ">> PROJECTS YIELD STABLE CAMPUS SOLUTIONS",
    ],
  },
  {
    id: "card_02",
    tag: "CORE_PRECISION",
    icon: Cpu,
    title: "PRECISION",
    mainText: "PPTS operates as an engineering hub focused on stable, high-performance web systems. Rather than simulated code exercises, we deliver production-level infrastructure.",
    subText: "Every line of code and UI component serves active requirements. We design clean architecture without unnecessary bulk.",
    details: [
      { heading: "01. FUNCTIONAL INTENT", desc: "Every component serves active requirements with minimal overhead." },
      { heading: "02. RESILIENT ARCHITECTURE", desc: "Secure data models, high availability, and long-term maintainability." },
    ],
  },
  {
    id: "card_03",
    tag: "CORE_WORKFLOW",
    icon: Layers,
    title: "PRODUCTION PIPELINE",
    mainText: "We follow industry-standard Git flow, CI/CD automated deployments, peer code reviews, and containerized staging environments.",
    subText: "Student teams experience real software lifecycle practices — from sprint planning and architectural RFCs to zero-downtime production deployments.",
    terminalText: [
      "~ PPTS CI/CD DEPLOYMENT MATRIX:",
      ">> LINTING & TYPECHECKS PASSED",
      ">> CONTAINERIZED STAGING ENVIRONMENT READY",
      ">> ZERO-DOWNTIME PRODUCTION DISPATCH",
    ],
  },
  {
    id: "card_04",
    tag: "CORE_INFRASTRUCTURE",
    icon: ShieldCheck,
    title: "CAMPUS INTEGRATION",
    mainText: "Building scalable digital infrastructure across CSVTU university teaching departments, hostels, libraries, and administrative units.",
    subText: "Our systems handle peak academic registration loads and campus utility services with 99.9% uptime reliability.",
    details: [
      { heading: "01. HIGHEST SECURITY", desc: "Encrypted data layers, role-based access control, and audited APIs." },
      { heading: "02. SCALABLE NODES", desc: "Distributed caching and database indexing engineered for campus scale." },
    ],
  },
];

const upcomingProjects = [
  {
    title: "AI Automated Code Judge System",
    desc: "Automated test-case evaluation & plagiarism engine for university programming contests.",
  },
  {
    title: "CSVTU Feedback & Grievance Portal",
    desc: "Anonymous reporting platform for logging academic issues and ticket resolution tracking.",
  },
  {
    title: "Central Library Resource Engine",
    desc: "Digital RFID-integrated book reservation, seat availability, and research paper repository.",
  },
  {
    title: "Automated Hostel Allocation System",
    desc: "Automated room merit allocations, status monitoring, and maintenance ticketing log.",
  },
  {
    title: "Student Innovation & Research Grant Portal",
    desc: "Where CSVTU students submit project proposals, find collab teams, and receive university funding.",
  },
  {
    title: "Campus Laundry Management System",
    desc: "Digital tracking for student laundry cycles, slot pickups, and token management.",
  },
];

interface StickyCardProps {
  i: number;
  total: number;
  tag: string;
  icon: any;
  title: string;
  mainText: string;
  subText: string;
  terminalText?: string[];
  details?: { heading: string; desc: string }[];
  progress: any;
  range: [number, number];
  targetScale: number;
}

const StickyCardItem = ({
  i,
  tag,
  icon: IconComponent,
  title,
  mainText,
  subText,
  terminalText,
  details,
  progress,
  range,
  targetScale,
}: StickyCardProps) => {
  // Smooth scale transform over scroll progress
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      className="sticky w-full flex justify-center"
      style={{
        top: `${100 + i * 32}px`,
        zIndex: i + 1,
        marginTop: i === 0 ? "0px" : "120px",
      }}
    >
      <motion.div
        style={{ scale }}
        className="bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-3xl p-8 sm:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.85)] flex flex-col items-center text-center max-w-4xl w-full origin-top relative"
      >
        {/* macOS Window Dots */}
        <div className="flex gap-1.5 absolute top-4 left-6">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        </div>

        {/* Top Badge Icon + Tag */}
        <div className="flex items-center justify-center gap-3 mb-4 mt-2">
          <div className="w-10 h-10 bg-[#7C3AED] text-white rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.4)]">
            <IconComponent className="w-5 h-5 text-white" />
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#A78BFA] font-bold">
            {tag}
          </span>
        </div>

        {/* Heading */}
        <h3 className="text-3xl sm:text-4xl font-black uppercase text-[#F5F3FF] tracking-tight mb-3">
          {title}
        </h3>

        {/* Accent Line */}
        <div className="w-14 h-1 bg-[#A78BFA] rounded-full mb-5 shadow-[0_0_10px_rgba(167,139,250,0.6)]" />

        {/* Body Text */}
        <p className="text-base sm:text-lg text-[#F5F3FF] leading-relaxed max-w-2xl mb-3 font-semibold">
          {mainText}
        </p>

        <p className="text-xs sm:text-sm text-[#9C94B8] leading-relaxed max-w-xl mb-6 font-medium">
          {subText}
        </p>

        {/* Terminal Block */}
        {terminalText && (
          <div className="font-mono text-xs text-center space-y-1.5 text-[#C4B5FD] bg-[#0A0A0F] border border-[#7C3AED]/40 p-4 rounded-2xl max-w-lg w-full shadow-inner">
            {terminalText.map((line, idx) => (
              <p
                key={idx}
                className={idx === 0 ? "text-[#A78BFA] font-bold" : "text-[#F5F3FF]"}
              >
                {line}
              </p>
            ))}
          </div>
        )}

        {/* Details Grid */}
        {details && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-xl w-full bg-[#0A0A0F] border border-[#7C3AED]/40 p-4 rounded-2xl">
            {details.map((d, idx) => (
              <div key={idx}>
                <p className="font-mono text-[11px] font-black uppercase text-[#A78BFA] mb-1">
                  {d.heading}
                </p>
                <p className="text-xs text-[#9C94B8] leading-relaxed font-medium">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize Lenis smooth scrolling engine
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="about" className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-20 border-t border-[#7C3AED]/20">
      {/* Top Header */}
      <header className="mb-16">
        <div className="w-20 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-8 rounded-full shadow-sm" />
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.85] text-[#F5F3FF] mb-10">
          WANT TO <br />
          KNOW ABOUT <span className="text-[#A78BFA] inline-block animate-pulse">|</span> ?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#9C94B8] text-base sm:text-lg leading-relaxed font-medium">
          <p>
            ProgPara Technical Society (PPTS) is a student-driven software and engineering community at CSVTU UTD focused on building real-world systems for the university ecosystem. We follow a hands-on project-based approach where students don&apos;t just learn — they{" "}
            <strong className="text-[#F5F3FF] font-extrabold">architect, deploy, and solve actual problems</strong> within the institute.
          </p>
          <p>
            From day one, members are exposed to practical development workflows, collaborative peer environments, and production-level system thinking. Every contribution matters and every line of code ships.
          </p>
        </div>
      </header>

      {/* Pure Sticky Card Stack Container with No Outer Gaps */}
      <div
        ref={containerRef}
        className="relative w-full max-w-4xl mx-auto flex flex-col items-center pb-[40vh]"
      >
        <div className="mb-8 font-mono text-xs uppercase tracking-widest text-[#A78BFA]/70 text-center flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-ping" />
          <span>SCROLL DOWN TO STACK CARDS</span>
        </div>

        {aboutCards.map((card, i) => {
          const targetScale = Math.max(0.82, 1 - (aboutCards.length - i - 1) * 0.05);
          const step = 1 / aboutCards.length;
          const range: [number, number] = [i * step, 1];

          return (
            <StickyCardItem
              key={card.id}
              i={i}
              total={aboutCards.length}
              {...card}
              progress={scrollYProgress}
              range={range}
              targetScale={targetScale}
            />
          );
        })}
      </div>

      {/* Upcoming Projects Header + Marquee */}
      <div className="space-y-8 mt-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="text-2xl sm:text-4xl font-black uppercase text-[#F5F3FF] tracking-tight">
            UPCOMING PROJECTS
          </h3>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 btn-glow px-6 py-3 rounded-xl font-mono text-xs font-black uppercase tracking-widest shadow-md hover:translate-x-1"
          >
            <span>WANT TO CONTRIBUTE ?</span>
            <Sparkles className="w-4 h-4 text-white" />
          </a>
        </div>

        {/* Marquee Track of Upcoming Projects */}
        <div className="relative w-full overflow-hidden py-4">
          <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused] w-max">
            {[...upcomingProjects, ...upcomingProjects].map((proj, idx) => (
              <div
                key={`${proj.title}-${idx}`}
                className="w-72 bg-[#12111A] p-6 rounded-2xl flex flex-col gap-3 border-2 border-[#7C3AED]/40 flex-shrink-0 hover:border-[#C4B5FD] transition-all"
              >
                <div className="w-6 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full" />
                <h4 className="text-base font-black uppercase text-[#F5F3FF] leading-snug">
                  {proj.title}
                </h4>
                <p className="text-xs font-mono text-[#9C94B8] leading-relaxed font-bold">
                  {proj.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
