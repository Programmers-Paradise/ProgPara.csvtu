"use client";

import React from "react";
import { Compass, Cpu, Sparkles, Layers, ShieldCheck } from "lucide-react";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";
import {
  DoodleArrow,
  DoodleSparkle,
  DoodleTape,
} from "@/components/DoodleIllustrations";

const aboutCards = [
  {
    id: "card_01",
    tag: "GNOSVIA & AEGIS DOMAINS",
    icon: Compass,
    title: "ARTIFICIAL INTELLIGENCE & SECURITY",
    mainText:
      "Engineering RAG pipelines, emotion-aware virtual companions, smart contract auditing engines, and keylogger defense research.",
    subText:
      "Our specialized domain sub-teams (NLP, Multimodal AI, CV, Research & Optimization, Security & Audit) build intelligent and resilient campus systems.",
    terminalText: [
      "~ GNOSVIA & AEGIS DOMAIN MATRIX:",
      ">> RAG PIPELINES & LLM KNOWLEDGE SYSTEMS",
      ">> VIRTUAL FRIEND EMOTION-AWARE CV ENGINE",
      ">> SOLIDITY SMART CONTRACT AUDITS & CTFs",
    ],
  },
  {
    id: "card_02",
    tag: "ACE & MATRIX CLUBS",
    icon: Cpu,
    title: "ALGO ARENA & OPEN SOURCE SYSTEMS",
    mainText:
      "Hosting Algo Arena — CSVTU's official college competitive programming contest series — alongside community open-source tooling.",
    subText:
      "ACE trains engineers for ICPC regionals, Codeforces divisions, and algorithmic speed, while Matrix drives open-source package contributions.",
    details: [
      {
        heading: "01. ALGO ARENA CONTESTS",
        desc: "Inter-College Techfest championships & Intra-College algorithmic speed contests.",
      },
      {
        heading: "02. OPEN SOURCE TOOLING",
        desc: "Community libraries, PyPI packages, Git workflows, and CI/CD automation.",
      },
    ],
  },
  {
    id: "card_03",
    tag: "NEXTRONIX & ROBOTICS",
    icon: Layers,
    title: "HARDWARE, IOT & EMBEDDED FIRMWARE",
    mainText:
      "Building hardware prototypes, ESP32 IoT sensors, ROS-based autonomous delivery robots, and micro-controller embedded systems.",
    subText:
      "Students transition from high-level software down to bare-metal C++ firmware, PCB schematics, and MQTT sensor networks.",
    terminalText: [
      "~ NEXTRONIX FIRMWARE CONSOLE:",
      ">> ESP32 FLASH WRITTEN @ 115200 BAUD",
      ">> ROS ROBOTIC NAVIGATION ACTIVE",
      ">> MQTT TELEMETRY STREAMING LIVE",
    ],
  },
  {
    id: "card_04",
    tag: "INSTITUTIONAL INTEGRATION",
    icon: ShieldCheck,
    title: "CSVTU ECOSYSTEM & CAMPUS IMPACT",
    mainText:
      "Architecting high-availability digital infrastructure across university departments, hostels, central library, and student portals.",
    subText:
      "Our production applications serve thousands of CSVTU students with role-based security, 99.9% uptime, and zero-downtime deployments.",
    details: [
      {
        heading: "01. ZERO-TRUST SECURITY",
        desc: "Encrypted data layers, role-based access control, smart contract verification, and audited APIs.",
      },
      {
        heading: "02. CAMPUS INFRASTRUCTURE",
        desc: "Automated contest judge engines, library reservation systems, and grievance portals.",
      },
    ],
  },
];

const upcomingProjects = [
  {
    title: "Annie — Rust k-NN Search Engine",
    desc: "Lightning-fast Rust-powered k-NN library for Python with SIMD & GPU acceleration.",
  },
  {
    title: "DsKit — Unified ML & Data Science Library",
    desc: "Comprehensive Python wrapper (Ak-dskit) for 1-line ML pipelines, AutoML & SHAP.",
  },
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

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 py-8 sm:py-20 border-t-2 border-[#7C3AED]/30 relative overflow-hidden"
    >
      {/* Illustrated Story Statement Banner */}
      <header className="mb-6 sm:mb-16 relative">
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <div className="sticker-tag">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
            <span>ABOUT OUR SOCIETY</span>
          </div>
        </div>

        <div className="relative inline-block max-w-4xl">
          <DoodleTape className="absolute -top-4 -left-4 z-10 hidden sm:block" />

          <h2 className="text-2.5xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tight leading-[0.92] text-[#F5F3FF] mb-4 sm:mb-8 font-sans">
            WE DON&apos;T JUST <br />
            <span className="text-purple-gradient inline-block underline decoration-[#A78BFA]/50 decoration-wavy">
              LEARN TECHNOLOGY.
            </span>{" "}
            <br />
            WE BUILD WITH IT.
          </h2>

          {/* Decorative Sparkle & Arrow Doodles */}
          <div className="absolute top-2 -right-8 hidden md:block">
            <DoodleSparkle size={36} color="#A78BFA" />
          </div>
          <div className="absolute -bottom-6 right-10 hidden sm:block">
            <DoodleArrow
              size={60}
              color="#C4B5FD"
              className="transform rotate-45"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 text-[#9C94B8] text-sm sm:text-lg leading-relaxed font-medium mt-4 sm:mt-6">
          <p className="bg-[#12111A] p-4 sm:p-6 rounded-2xl border-2 border-[#7C3AED]/40 shadow-[4px_4px_0px_#7C3AED]">
            ProgPara Technical Society (PPTS) is a student-driven software and
            engineering community at CSVTU UTD focused on building real-world
            systems for the university ecosystem. We follow a hands-on
            project-based approach where students don&apos;t just learn — they{" "}
            <strong className="text-[#F5F3FF] font-extrabold">
              architect, deploy, and solve actual problems
            </strong>{" "}
            within the institute.
          </p>
          <p className="bg-[#12111A] p-4 sm:p-6 rounded-2xl border-2 border-[#7C3AED]/40 shadow-[4px_4px_0px_#7C3AED]">
            From day one, members are exposed to practical development
            workflows, collaborative peer environments, and production-level
            system thinking. Every contribution matters and every line of code
            ships.
          </p>
        </div>
      </header>

      {/* Pure ScrollStack Card Stack Container */}
      <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
        <div className="mb-8 font-mono text-xs uppercase tracking-widest text-[#A78BFA] text-center flex items-center gap-2 bg-[#1A1729] px-4 py-2 rounded-full border border-[#7C3AED]/40">
          <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
          <span>SCROLL DOWN TO STACK CARDS</span>
        </div>

        <ScrollStack
          useWindowScroll={true}
          stackPosition="20%"
          scaleEndPosition="10%"
          itemDistance={40}
          baseScale={0.85}
          itemScale={0.03}
        >
          {aboutCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <ScrollStackItem
                key={card.id}
                itemClassName="bg-[#12111A] border-3 border-[#7C3AED] rounded-3xl p-8 sm:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.85),6px_6px_0px_#A78BFA] flex flex-col items-center text-center max-w-4xl w-full origin-top relative"
              >
                <DoodleTape className="absolute -top-3 left-8" />

                {/* macOS Window Dots */}
                <div className="flex gap-2 absolute top-5 left-6">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                  <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>

                {/* Top Badge Icon + Tag */}
                <div className="flex items-center justify-center gap-3 mb-4 mt-2">
                  <div className="w-12 h-12 bg-[#7C3AED] text-white rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_#1A1729] border border-[#A78BFA]">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#A78BFA] font-black bg-[#1A1729] px-3 py-1 rounded-lg border border-[#7C3AED]/40">
                    {card.tag}
                  </span>
                </div>

                {/* Heading */}
                <h3 className="text-3xl sm:text-4xl font-black uppercase text-[#F5F3FF] tracking-tight mb-3">
                  {card.title}
                </h3>

                {/* Accent Line */}
                <div className="w-16 h-1.5 bg-[#A78BFA] rounded-full mb-5 shadow-[0_0_12px_rgba(167,139,250,0.6)]" />

                {/* Body Text */}
                <p className="text-base sm:text-lg text-[#F5F3FF] leading-relaxed max-w-2xl mb-3 font-semibold">
                  {card.mainText}
                </p>

                <p className="text-xs sm:text-sm text-[#9C94B8] leading-relaxed max-w-xl mb-6 font-medium">
                  {card.subText}
                </p>

                {/* Terminal Block */}
                {card.terminalText && (
                  <div className="font-mono text-xs text-center space-y-1.5 text-[#C4B5FD] bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-4 rounded-2xl max-w-lg w-full shadow-inner">
                    {card.terminalText.map((line, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === 0
                            ? "text-[#A78BFA] font-bold"
                            : "text-[#F5F3FF]"
                        }
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                )}

                {/* Details Grid */}
                {card.details && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-xl w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-4 rounded-2xl">
                    {card.details.map((d, idx) => (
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
              </ScrollStackItem>
            );
          })}
        </ScrollStack>
      </div>

      {/* Upcoming Projects Header + Marquee */}
      {/*  <div className="space-y-8 mt-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="text-2xl sm:text-4xl font-black uppercase text-[#F5F3FF] tracking-tight">
            UPCOMING PROJECTS
          </h3>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 btn-glow px-6 py-3 rounded-xl font-mono text-xs font-black uppercase tracking-widest shadow-md hover:scale-105 cursor-pointer"
          >
            <span>WANT TO CONTRIBUTE ?</span>
            <Sparkles className="w-4 h-4 text-white" />
          </a>
        </div>
*/}
      {/* Marquee Track of Upcoming Projects */}
      {/* <div className="relative w-full overflow-hidden py-4">
          <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused] w-max">
            {[...upcomingProjects, ...upcomingProjects].map((proj, idx) => (
              <div
                key={`${proj.title}-${idx}`}
                className="w-76 cartoon-box p-6 flex flex-col gap-3 flex-shrink-0 relative group"
              >
                <DoodleTape className="absolute -top-2 right-4" />
                <div className="w-8 h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full" />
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
*/}

      <span
        className="absolute bottom-4 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-0"
        aria-hidden="true"
      >
        AK
      </span>
    </section>
  );
}
