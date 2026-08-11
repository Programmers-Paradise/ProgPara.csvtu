"use client";

import { useState } from "react";
import { ChevronDown, Calendar, Users, Sparkles } from "lucide-react";
import { LinkedinIcon, InstagramIcon, GithubIcon } from "@/components/Icons";

interface TeamMember {
  name: string;
  role: string;
  badge?: string;
  category?: "mentors" | "leads" | "secretaries";
  image: string;
  linkedin: string;
  instagram: string;
  github: string;
  batchYear: "2024" | "2025" | "2026" | "2027";
  isPast?: boolean;
}

const facultyMembers = [
  {
    name: "MR. YUVRAJ GHOLAP",
    role: "FACULTY INCHARGE",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
  },
  {
    name: "DR. RUPALI BAGATE",
    role: "FACULTY INCHARGE",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
  },
];

const additionalFaculty = [
  { name: "DR. S.R. DHORE", role: "HOD (COMPUTER SCIENCE)" },
  { name: "DR. B.P. PATIL", role: "PATRON & DIRECTOR" },
  { name: "PROF. J.B. JAWALE", role: "TECHNICAL ADVISOR" },
];

const currentTeamMembers: TeamMember[] = [
  {
    name: "ABHAY SINGH",
    role: "AI/ML LEAD",
    badge: "SECRETARY",
    category: "leads",
    batchYear: "2027",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/abhaysingh22/",
    instagram: "https://www.instagram.com/abhaysingh22_/",
    github: "https://github.com/abhaysingh22",
  },
  {
    name: "SIMRAN SINGH",
    role: "WEB DEV LEAD",
    badge: "SECRETARY",
    category: "leads",
    batchYear: "2027",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/simran-singh-921a83295/",
    instagram: "https://www.instagram.com/heysimmi_19/",
    github: "https://github.com/simransingh",
  },
  {
    name: "PRADEEP KUMAR",
    role: "APP DEV LEAD",
    category: "leads",
    batchYear: "2027",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    github: "https://github.com/",
  },
  {
    name: "OMENDRA NAHARWAL",
    role: "DEVOPS & SECURITY",
    category: "secretaries",
    batchYear: "2027",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/omendra-naharwal/",
    instagram: "https://www.instagram.com/omendranaharwal/",
    github: "https://github.com/omendranaharwal",
  },
  {
    name: "RITIKA",
    role: "WEB DEV LEAD",
    category: "mentors",
    batchYear: "2027",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/ritika-gautam-361867325/",
    instagram: "https://www.instagram.com/ritikagautam375/",
    github: "https://github.com/ritikagautam",
  },
  {
    name: "RISHAB BHAMBOO",
    role: "CODING SPECIALIST",
    category: "mentors",
    batchYear: "2027",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/rishabh-singh-bhambhoo-99b389321/",
    instagram: "https://www.instagram.com/",
    github: "https://github.com/rishabhbhamboo",
  },
];

const pastBatchesMembers: Record<"2024" | "2025" | "2026", TeamMember[]> = {
  "2026": [
    {
      name: "AKASH VERMA",
      role: "PRESIDENT ('26)",
      badge: "BATCH OF '26",
      batchYear: "2026",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "PRIYA SHARMA",
      role: "TECH HEAD ('26)",
      badge: "BATCH OF '26",
      batchYear: "2026",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "ROHIT KUMAR",
      role: "AI LEAD ('26)",
      badge: "BATCH OF '26",
      batchYear: "2026",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "SNEHA PATEL",
      role: "JOINT SECRETARY ('26)",
      badge: "BATCH OF '26",
      batchYear: "2026",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "VIKRAM JOSHI",
      role: "COMPETITIVE HEAD ('26)",
      badge: "BATCH OF '26",
      batchYear: "2026",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
  ],
  "2025": [
    {
      name: "DEEPAK SAHU",
      role: "COUNCIL PRESIDENT ('25)",
      badge: "BATCH OF '25",
      batchYear: "2025",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "ANANYA MISHRA",
      role: "VICE PRESIDENT ('25)",
      badge: "BATCH OF '25",
      batchYear: "2025",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "KARTIK AGRAWAL",
      role: "GENERAL SECRETARY ('25)",
      badge: "BATCH OF '25",
      batchYear: "2025",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "NEHA TIWARI",
      role: "RESEARCH LEAD ('25)",
      badge: "BATCH OF '25",
      batchYear: "2025",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "SAURABH PANDEY",
      role: "ROBOTICS HEAD ('25)",
      badge: "BATCH OF '25",
      batchYear: "2025",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "POOJA CHOUDHARY",
      role: "EVENTS SECRETARY ('25)",
      badge: "BATCH OF '25",
      batchYear: "2025",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
  ],
  "2024": [
    {
      name: "ADITYA RAO",
      role: "FOUNDING PRESIDENT ('24)",
      badge: "BATCH OF '24",
      batchYear: "2024",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "SHWETA DUBEY",
      role: "FOUNDING SECRETARY ('24)",
      badge: "BATCH OF '24",
      batchYear: "2024",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "MANISH TRIPATHI",
      role: "TECHNICAL DIRECTOR ('24)",
      badge: "BATCH OF '24",
      batchYear: "2024",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "KAVITA SORYA",
      role: "OPEN SOURCE HEAD ('24)",
      badge: "BATCH OF '24",
      batchYear: "2024",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
    {
      name: "HARSHIT SEN",
      role: "CYBERSEC LEAD ('24)",
      badge: "BATCH OF '24",
      batchYear: "2024",
      isPast: true,
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      linkedin: "https://www.linkedin.com/",
      instagram: "https://www.instagram.com/",
      github: "https://github.com/",
    },
  ],
};

export function TeamSection() {
  const [viewMode, setViewMode] = useState<"current" | "past">("current");
  const [selectedPastYear, setSelectedPastYear] = useState<
    "2024" | "2025" | "2026"
  >("2024");
  const [activeTab, setActiveTab] = useState<
    "mentors" | "leads" | "secretaries"
  >("leads");
  const [showOtherFaculty, setShowOtherFaculty] = useState(false);

  const displayedMembers =
    viewMode === "current"
      ? currentTeamMembers.filter((m) => m.category === activeTab)
      : pastBatchesMembers[selectedPastYear] || [];

  return (
    <section
      id="team"
      className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-20 border-t border-[#7C3AED]/20"
    >
      {/* Faculty Core Board Cards */}
      <div className="mb-14 text-center">
        <div className="flex flex-wrap justify-center gap-8 mb-6">
          {facultyMembers.map((fac) => (
            <div key={fac.name} className="relative">
              <div className="bg-[#12111A] border-2 border-[#7C3AED]/40 p-6 rounded-2xl w-64 flex flex-col items-center gap-2 shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:border-[#A78BFA] transition-all">
                <h3 className="text-sm font-extrabold text-[#F5F3FF] tracking-tight uppercase">
                  {fac.name}
                </h3>
                <p className="text-[#A78BFA] font-mono text-[10px] font-bold uppercase tracking-wider">
                  {fac.role}
                </p>
                {fac.linkedin && fac.linkedin !== "#" ? (
                  <a
                    href={fac.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 text-[#0A66C2] bg-[#1A1729] p-1.5 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                    aria-label={`${fac.name} LinkedIn Profile`}
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                ) : (
                  <span
                    className="mt-2 text-gray-500 bg-[#1A1729]/50 p-1.5 rounded border border-[#7C3AED]/15 cursor-not-allowed opacity-50 flex items-center gap-1 font-mono text-[9px]"
                    title="Profile Coming Soon"
                    aria-disabled="true"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* View Other Faculty Pill Button */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => setShowOtherFaculty(!showOtherFaculty)}
            aria-expanded={showOtherFaculty}
            aria-controls="additional-faculty-grid"
            className="inline-flex items-center gap-2 border border-dashed border-[#7C3AED]/50 text-[#C4B5FD] px-5 py-2 font-mono text-[11px] font-bold uppercase rounded-full hover:bg-[#7C3AED]/10 transition-all cursor-pointer shadow-sm"
          >
            <span>VIEW OTHER FACULTY</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-300 ${showOtherFaculty ? "rotate-180" : ""}`}
            />
          </button>

          {showOtherFaculty && (
            <div
              id="additional-faculty-grid"
              className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full p-4 bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-xl shadow-lg animate-in fade-in duration-200"
            >
              {additionalFaculty.map((item) => (
                <div
                  key={item.name}
                  className="p-3 bg-[#1A1729] rounded-lg border border-[#7C3AED]/30 text-left"
                >
                  <p className="text-xs font-bold text-[#F5F3FF] uppercase">
                    {item.name}
                  </p>
                  <p className="text-[10px] font-mono text-[#A78BFA]">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <hr className="border-t border-[#7C3AED]/20 mb-10" />

      {/* Main Ramaswamy Technical Council Member ClubControls */}
      <div className="flex flex-col items-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-6 bg-[#12111A] p-2 rounded-2xl border-2 border-[#7C3AED]/40 shadow-xl">
          <button
            onClick={() => setViewMode("current")}
            className={`px-6 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              viewMode === "current"
                ? "bg-[#7C3AED] text-white shadow-md border border-[#A78BFA]"
                : "text-[#9C94B8] hover:text-white hover:bg-[#1A1729]"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>CURRENT COUNCIL MEMBERS</span>
          </button>

          <button
            onClick={() => setViewMode("past")}
            className={`px-6 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              viewMode === "past"
                ? "bg-[#7C3AED] text-white shadow-md border border-[#A78BFA]"
                : "text-[#9C94B8] hover:text-white hover:bg-[#1A1729]"
            }`}
          >
            <span>BATCH OF</span>
            <span className="bg-[#F59E0B] text-black text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
              TAG
            </span>
          </button>
        </div>

        {/* Conditional Controls based on View Mode */}
        {viewMode === "current" ? (
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <button
              onClick={() => setActiveTab("mentors")}
              className={`px-5 py-2.5 font-mono text-xs font-extrabold uppercase tracking-wider rounded-xl border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === "mentors"
                  ? "bg-[#7C3AED] text-white border-[#A78BFA] shadow-[3px_3px_0px_0px_#1A1729]"
                  : "bg-[#12111A] text-[#F5F3FF] border-[#7C3AED]/40 hover:border-[#C4B5FD]"
              }`}
            >
              <span>►B.E. MENTORS</span>
            </button>

            <button
              onClick={() => setActiveTab("leads")}
              className={`px-5 py-2.5 font-mono text-xs font-extrabold uppercase tracking-wider rounded-xl border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === "leads"
                  ? "bg-[#7C3AED] text-white border-[#A78BFA] shadow-[3px_3px_0px_0px_#1A1729]"
                  : "bg-[#12111A] text-[#F5F3FF] border-[#7C3AED]/40 hover:border-[#C4B5FD]"
              }`}
            >
              <span>►LEADS & DOMAIN HEADS</span>
            </button>

            <button
              onClick={() => setActiveTab("secretaries")}
              className={`px-5 py-2.5 font-mono text-xs font-extrabold uppercase tracking-wider rounded-xl border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === "secretaries"
                  ? "bg-[#7C3AED] text-white border-[#A78BFA] shadow-[3px_3px_0px_0px_#1A1729]"
                  : "bg-[#12111A] text-[#F5F3FF] border-[#7C3AED]/40 hover:border-[#C4B5FD]"
              }`}
            >
              <span>►JOINT SECRETARIES</span>
            </button>
          </div>
        ) : (
          /* Batch OF Year Selector (24, 25, 26 / 2024, 2025, 2026) */
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center items-center gap-3 bg-[#1A1729] p-3 rounded-2xl border border-[#7C3AED]/40 shadow-inner">
              <span className="font-mono text-xs font-black uppercase text-[#A78BFA] flex items-center gap-1.5 pr-2 border-r border-[#7C3AED]/30">
                <Calendar className="w-3.5 h-3.5" />
                <span>SELECT BATCH YEAR:</span>
              </span>

              {(["2024", "2025", "2026"] as const).map((year) => {
                const shortYear = year.slice(2);
                const isSelected = selectedPastYear === year;
                return (
                  <button
                    key={year}
                    onClick={() => setSelectedPastYear(year)}
                    className={`px-4 py-2 font-mono text-xs font-black rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-[#F59E0B] text-black border-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.5)] scale-105"
                        : "bg-[#12111A] text-[#C4B5FD] border-[#7C3AED]/40 hover:border-[#F59E0B] hover:text-white"
                    }`}
                  >
                    <span>BATCH OF {year}</span>
                    <span className="opacity-80 text-[10px]">
                      (&apos;{shortYear})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Batch Info Header & Count Badge */}
            <div className="mt-2 bg-[#12111A] px-4 py-1.5 rounded-full border border-[#7C3AED]/30 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="font-mono text-xs font-bold text-[#F5F3FF] uppercase">
                RAMASWAMY TECHNICAL COUNCIL — BATCH OF {selectedPastYear} Club
              </span>
              <span className="bg-[#7C3AED] text-white font-mono text-[10px] font-black px-2 py-0.5 rounded-full">
                {displayedMembers.length} MEMBERS
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Member Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-[1350px] mx-auto">
        {displayedMembers.map((member) => (
          <div key={member.name} className="relative pt-3">
            {/* Top Centered Badge */}
            {member.badge && (
              <div
                className={`absolute top-0 left-1/2 -translate-x-1/2 text-white font-mono text-[9px] font-black px-3 py-0.5 rounded border border-white/20 z-20 uppercase tracking-widest shadow-md ${
                  member.isPast ? "bg-[#B45309]" : "bg-[#A33B3C]"
                }`}
              >
                {member.badge}
              </div>
            )}

            {/* Member Card with macOS Dots & 2px Border */}
            <div className="bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-2xl p-4 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.4)] hover:border-[#A78BFA] transition-all group">
              {/* macOS Window Dots */}
              <div className="flex gap-1.5 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>

              {/* Rounded Image Box */}
              <div className="w-full aspect-square rounded-xl overflow-hidden mb-4 border border-white/10 bg-[#1A1729]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info & Socials */}
              <div className="flex flex-col text-left">
                <h4 className="text-sm font-extrabold text-[#F5F3FF] tracking-tight uppercase mb-0.5">
                  {member.name}
                </h4>
                <p className="text-[#A78BFA] font-mono text-[10px] font-bold uppercase tracking-wider mb-3">
                  {member.role}
                </p>

                {/* LinkedIn, GitHub, Instagram Social Icons for ALL Profiles */}
                <div className="flex items-center gap-2 pt-2 border-t border-[#7C3AED]/20">
                  <a
                    href={member.linkedin || "https://www.linkedin.com/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0A66C2] bg-[#1A1729] p-1.5 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={member.github || "https://github.com/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5F3FF] bg-[#1A1729] p-1.5 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                    aria-label="GitHub"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={member.instagram || "https://www.instagram.com/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E1306C] bg-[#1A1729] p-1.5 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
