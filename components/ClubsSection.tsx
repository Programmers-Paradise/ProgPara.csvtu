"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  ChevronRight,
  ChevronLeft,
  X,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Zap,
  Flame,
  Terminal,
  Activity,
  Layers,
  Check,
  Mail,
  ExternalLink,
  Copy,
  Send,
  FolderTree,
  Cpu,
  ArrowRight,
  Maximize2,
  Play,
  Code,
  Compass,
  GitBranch,
  Radio,
  ShieldCheck,
  Brain,
  Bot,
  Binary,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { LinkedinIcon, InstagramIcon, GithubIcon } from "@/components/Icons";
import {
  AIRobotMascot,
  RoboticArmIllustration,
  CyberShieldLock,
  AlgoGraphChess,
  GitTreeOpenSource,
  DoodleTape,
  DoodleArrow,
  DoodleSparkle,
} from "@/components/DoodleIllustrations";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { BorderBeam } from "@/components/BorderBeam";
import { AnimatedStatCounter } from "@/components/AnimatedStatCounter";
import ClubMembersButton from "@/components/ClubMembersButton";

export interface ClubMember {
  name: string;
  role: string;
  year: string;
  image: string;
  email?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  badge?: string;
  batchYear?: "2024" | "2025" | "2026" | "2027";
  isPast?: boolean;
  imagePosition?: string; // Developer manual image position control e.g. "center top", "center 20%", "50% 30%", "left center"
  imageScale?: number; // Developer zoom scale control e.g. 1.0, 1.1, 1.2
}

export interface ClubOfficerInfo {
  name: string;
  role: string;
  image: string;
  email?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  imagePosition?: string; // Developer manual image position control e.g. "center top", "center 20%", "50% 30%", "left center"
  imageScale?: number; // Developer zoom scale control e.g. 1.0, 1.1, 1.2
}

export interface DedicatedClub {
  id: string;
  sectionId: string;
  name: string;
  shortCode: string;
  shortCategory?: string;
  shortTagline?: string;
  domainTags?: string[];
  tagline: string;
  categoryLabel: string;
  logo: string;
  accentColor: string;
  borderColor: string;
  badge: string;
  summary: string;
  detailedDescription: string;
  features: string[];
  techStack: string[];
  meetingSchedule: string;
  stats: {
    membersCount: number;
    activeProjects: number;
    projectsLabel?: string;
    workshops?: number;
    rankOrMetric: string;
  };
  lead: ClubOfficerInfo;
  coLead?: ClubOfficerInfo;
  coLead2?: ClubOfficerInfo;
  members: ClubMember[];
  teams?: {
    name: string;
    mentors: string[];
    members: string[];
  }[];
  upcomingEvents: {
    title: string;
    date: string;
    type: string;
  }[];
  activeProjectsList: {
    title: string;
    desc: string;
    status: string;
  }[];
  terminalSnippet: {
    header: string;
    lines: string[];
  };
}

import clubsJson from "@/data/clubs.json";

export const dedicatedClubsData: DedicatedClub[] = clubsJson as DedicatedClub[];

/**
 * Interactive Live Terminal Simulator
 */
function InteractiveTerminal({
  snippet,
}: {
  snippet: DedicatedClub["terminalSnippet"];
}) {
  const [lines, setLines] = useState<string[]>(snippet.lines);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setLines(snippet.lines));
    return () => cancelAnimationFrame(frame);
  }, [snippet]);

  const handleReRun = () => {
    setIsRunning(true);
    setLines(["$ re-initializing pipeline execution..."]);
    setTimeout(() => {
      setLines(snippet.lines);
      setIsRunning(false);
    }, 600);
  };

  return (
    <div className="bg-[#0A0912] border-2 border-[#7C3AED]/40 rounded-2xl p-5 shadow-2xl font-mono text-left space-y-3 relative">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#F5F3FF]">
          <Terminal className="w-4 h-4 text-[#A78BFA]" />
          <span>{snippet.header}</span>
        </div>
        <button
          onClick={handleReRun}
          disabled={isRunning}
          className="flex items-center gap-1.5 px-3 py-1 bg-[#1A1729] hover:bg-[#7C3AED]/30 text-[#C4B5FD] text-[11px] font-bold rounded-lg border border-white/10 transition-colors cursor-pointer"
        >
          <Play className={`w-3 h-3 ${isRunning ? "animate-spin" : ""}`} />
          <span>{isRunning ? "RUNNING..." : "RE-EXECUTE"}</span>
        </button>
      </div>

      <div className="space-y-2 text-xs leading-relaxed min-h-[140px] font-mono">
        {lines.map((line, idx) => (
          <p
            key={idx}
            className={
              line.startsWith("$")
                ? "text-[#C4B5FD] font-bold"
                : line.startsWith("[")
                  ? "text-[#10B981] font-bold"
                  : line.startsWith(">>")
                    ? "text-[#F5F3FF]"
                    : "text-[#9C94B8]"
            }
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

/**
 * Social & Contact Action Links for Club Officers & Members
 */
function OfficerSocialLinks({
  officer,
}: {
  officer: {
    email?: string;
    linkedin?: string;
    github?: string;
    instagram?: string;
  };
}) {
  return (
    <div className="flex items-center justify-center gap-1.5 pt-2.5 mt-2.5 border-t border-white/10 w-full">
      {/* Email Icon */}
      {officer.email ? (
        <a
          href={`mailto:${officer.email}`}
          className="p-1.5 bg-[#1A1729] rounded-lg border border-white/10 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
          aria-label={`Email ${officer.email}`}
          title={`Email: ${officer.email}`}
        >
          <Mail className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span
          className="p-1.5 bg-[#1A1729]/40 rounded-lg border border-white/5 text-white/20 cursor-not-allowed"
          title="Email not available"
        >
          <Mail className="w-3.5 h-3.5" />
        </span>
      )}

      {/* GitHub Icon */}
      {officer.github ? (
        <a
          href={officer.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 bg-[#1A1729] rounded-lg border border-white/10 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
          aria-label="GitHub Profile"
          title="GitHub Profile"
        >
          <GithubIcon className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span
          className="p-1.5 bg-[#1A1729]/40 rounded-lg border border-white/5 text-white/20 cursor-not-allowed"
          title="GitHub not available"
        >
          <GithubIcon className="w-3.5 h-3.5" />
        </span>
      )}

      {/* Instagram Icon */}
      {officer.instagram ? (
        <a
          href={officer.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 bg-[#1A1729] rounded-lg border border-white/10 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
          aria-label="Instagram Profile"
          title="Instagram Profile"
        >
          <InstagramIcon className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span
          className="p-1.5 bg-[#1A1729]/40 rounded-lg border border-white/5 text-white/20 cursor-not-allowed"
          title="Instagram not available"
        >
          <InstagramIcon className="w-3.5 h-3.5" />
        </span>
      )}

      {/* LinkedIn Icon */}
      {officer.linkedin ? (
        <a
          href={officer.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 bg-[#1A1729] rounded-lg border border-white/10 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
          aria-label="LinkedIn Profile"
          title="LinkedIn Profile"
        >
          <LinkedinIcon className="w-3.5 h-3.5" />
        </a>
      ) : (
        <span
          className="p-1.5 bg-[#1A1729]/40 rounded-lg border border-white/5 text-white/20 cursor-not-allowed"
          title="LinkedIn not available"
        >
          <LinkedinIcon className="w-3.5 h-3.5" />
        </span>
      )}
    </div>
  );
}

/**
 * Animated Visual Universe — Clubs Section Component
 */
export function ClubsSection() {
  const TARGET_EMAIL = "programmers.paradise.utd@csvtu.ac.in";

  const [activeClubId, setActiveClubId] = useState<string>("gnosvia");
  const [exploredClub, setExploredClub] = useState<DedicatedClub | null>(null);
  const [applyClub, setApplyClub] = useState<DedicatedClub | null>(null);
  const [modalTab, setModalTab] = useState<
    "overview" | "tech" | "projects" | "squad" | "terminal"
  >("overview");

  // Mouse Parallax Position State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  // Application Modal state
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantYear, setApplicantYear] = useState("1st Year");
  const [applicantReason, setApplicantReason] = useState("");
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [copiedDetails, setCopiedDetails] = useState(false);

  const activeIndex = dedicatedClubsData.findIndex(
    (c) => c.id === activeClubId,
  );
  const activeClub = dedicatedClubsData[activeIndex] || dedicatedClubsData[0];

  // Mouse move handler for Parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Keyboard Chapter Switcher (Arrow Keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (exploredClub || applyClub) {
        if (e.key === "Escape") {
          setExploredClub(null);
          setApplyClub(null);
        }
        return;
      }

      if (e.key === "ArrowRight") {
        const nextIdx = (activeIndex + 1) % dedicatedClubsData.length;
        setActiveClubId(dedicatedClubsData[nextIdx].id);
      } else if (e.key === "ArrowLeft") {
        const prevIdx =
          (activeIndex - 1 + dedicatedClubsData.length) %
          dedicatedClubsData.length;
        setActiveClubId(dedicatedClubsData[prevIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, exploredClub, applyClub]);

  const renderMascot = (id: string, size = 200) => {
    switch (id) {
      case "gnosvia":
        return <AIRobotMascot size={size} />;
      case "nextronix":
        return <RoboticArmIllustration size={size} />;
      case "aegis":
        return <CyberShieldLock size={size} />;
      case "ace":
        return <AlgoGraphChess size={size} />;
      case "matrix":
        return <GitTreeOpenSource size={size} />;
      default:
        return null;
    }
  };

  const renderIcon = (id: string) => {
    switch (id) {
      case "gnosvia":
        return <Brain className="w-5 h-5 text-[#06B6D4]" />;
      case "nextronix":
        return <Bot className="w-5 h-5 text-[#10B981]" />;
      case "aegis":
        return <ShieldCheck className="w-5 h-5 text-[#8B5CF6]" />;
      case "ace":
        return <Code className="w-5 h-5 text-[#F59E0B]" />;
      case "matrix":
        return <GitBranch className="w-5 h-5 text-[#EC4899]" />;
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  const getEmailContent = () => {
    if (!applyClub)
      return { subject: "", body: "", mailtoUrl: "", gmailUrl: "" };

    const subject = `[CLUB APPLICATION] ${applyClub.name} (${applyClub.shortCode}) - ${applicantName}`;
    const body = `CLUB APPLICATION DETAILS
----------------------------------------
Target Club: ${applyClub.name} (${applyClub.shortCode})
Club Lead: ${applyClub.lead.name} (${applyClub.lead.role})

APPLICANT INFORMATION:
- Full Name: ${applicantName}
- Email / Roll No: ${applicantEmail}
- Academic Year: ${applicantYear}

REASON / RELEVANT EXPERIENCE:
${applicantReason || "Not specified."}

Submitted via ProgPara Technical Society Portal
----------------------------------------`;

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);

    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${TARGET_EMAIL}&su=${encodedSubject}&body=${encodedBody}`;

    return { subject, body, mailtoUrl, gmailUrl };
  };

  const [applying, setApplying] = useState(false);
  const [applyError, setApplyError] = useState("");

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (applicantName && applicantEmail && applyClub) {
      setApplying(true);
      setApplyError("");
      try {
        const res = await fetch("/api/send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "club_application",
            name: applicantName,
            email: applicantEmail,
            club: `${applyClub.name} (${applyClub.shortCode}) - ${applicantYear}`,
            reason: applicantReason,
          }),
        });

        const data = await res.json();
        if (data.success) {
          setApplicationSubmitted(true);
        } else {
          setApplyError(data.error || "Failed to submit application via SMTP.");
        }
      } catch (err) {
        console.error("Club application error:", err);
        setApplyError("Network error while submitting club application.");
      } finally {
        setApplying(false);
      }
    }
  };

  const handleCopyDetails = () => {
    const { body } = getEmailContent();
    navigator.clipboard.writeText(body);
    setCopiedDetails(true);
    setTimeout(() => setCopiedDetails(false), 3000);
  };

  const handleResetModal = () => {
    setApplicationSubmitted(false);
    setApplying(false);
    setApplyError("");
    setApplyClub(null);
    setApplicantName("");
    setApplicantEmail("");
    setApplicantReason("");
    setCopiedDetails(false);
  };

  return (
    <div
      id="clubs"
      className="w-full flex flex-col items-center overflow-x-clip relative py-6 sm:py-12"
    >
      {/* Background Atmosphere Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1200px] h-[500px] bg-gradient-to-r from-[#7C3AED]/15 via-[#8B5CF6]/10 to-[#06B6D4]/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* 1. SECTION INTRO & HERO */}
      <motion.section
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 text-center space-y-3 sm:space-y-4 mb-6 sm:mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#1A1729] border-2 border-[#7C3AED] shadow-[4px_4px_0px_#7C3AED]">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA] animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs font-black uppercase text-[#C4B5FD] tracking-wider">
            SOCIETY CHAPTERS // PPTS CLUBS
          </span>
        </div>

        <h2 className="text-2.5xl sm:text-7xl font-black uppercase tracking-tight text-[#F5F3FF] leading-none">
          ONE SOCIETY. FIVE DIRECTIONS. <br />
          <span className="text-purple-gradient">INFINITE BUILDS.</span>
        </h2>

        <p className="text-xs sm:text-base text-[#9C94B8] font-medium max-w-2xl mx-auto leading-relaxed">
          Step inside the animated ecosystem of Programmers&apos; Paradise
          Technical Society. Explore each chapter as a specialized domain of
          engineering.
        </p>
      </motion.section>

      {/* 2. CONSTELLATION NODE NETWORK MAP */}
      <section className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 mb-6 sm:mb-12">
        <div className="bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-2xl sm:rounded-3xl p-3.5 sm:p-8 shadow-[4px_4px_0px_#7C3AED] sm:shadow-[6px_6px_0px_#7C3AED] relative overflow-hidden">
          <DoodleTape className="absolute -top-3 left-10 hidden sm:block" />
          <DoodleSparkle className="absolute top-4 right-8 hidden sm:block" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 border-b border-white/10 pb-4 sm:pb-6 mb-4 sm:mb-8">
            <div className="flex items-center gap-2.5 sm:gap-3 text-left">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F] animate-ping" />
              <div>
                <h3 className="font-mono text-[11px] sm:text-xs font-black uppercase text-[#F5F3FF]">
                  EXPLORE SOCIETY CHAPTERS
                </h3>
                <p className="text-[10px] sm:text-[11px] font-mono text-[#9C94B8]">
                  Select a chapter below or use keyboard ← → keys to switch
                  active chapter
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] text-[#A78BFA] font-bold bg-[#1A1729] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-xl border border-white/10">
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA]" />
              <span>ACTIVE: {activeClub.shortCode}</span>
            </div>
          </div>

          {/* Node Map Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-4 relative">
            {dedicatedClubsData.map((club) => {
              const isActive = activeClubId === club.id;
              const isAce = club.id === "ace";
              const isMatrix = club.id === "matrix";

              return (
                <div key={club.id} className="relative group">
                  {/* Parent-Child Connector Tether */}
                  {isMatrix && (
                    <div className="hidden sm:flex absolute -left-6 top-1/2 -translate-y-1/2 items-center gap-1 text-[10px] font-mono text-[#EC4899] font-bold pointer-events-none z-10">
                      <span className="w-4 h-0.5 bg-[#EC4899] animate-pulse" />
                      <span className="bg-[#12111A] px-1 rounded border border-[#EC4899]/40">
                        CHILD
                      </span>
                    </div>
                  )}

                  <Tilt3DCard maxTilt={14} glareColor={`${club.accentColor}35`}>
                    <button
                      onClick={() => setActiveClubId(club.id)}
                      className={`w-full p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all flex flex-col items-center gap-1.5 sm:gap-3 cursor-pointer text-center relative ${
                        isActive
                          ? "scale-105"
                          : "hover:scale-102 opacity-80 hover:opacity-100"
                      }`}
                      style={{
                        backgroundColor: isActive
                          ? `${club.accentColor}20`
                          : "#1A1729",
                        borderColor: isActive
                          ? club.accentColor
                          : "rgba(124, 58, 237, 0.4)",
                        boxShadow: isActive
                          ? `0 0 25px ${club.accentColor}40, 3px 3px 0px ${club.accentColor}`
                          : "none",
                      }}
                    >
                      {/* Node Logo Container */}
                      <div
                        className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#12111A] border-2 p-1.5 sm:p-2 flex items-center justify-center relative"
                        style={{ borderColor: club.accentColor }}
                      >
                        <img
                          loading="lazy"
                          decoding="async"
                          src={club.logo}
                          alt={club.name}
                          className="w-full h-full object-contain filter drop-shadow"
                        />
                        {isActive && (
                          <span
                            className="absolute -top-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center text-[8px] sm:text-[9px] text-black font-black"
                            style={{ backgroundColor: club.accentColor }}
                          >
                            ✓
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center justify-center gap-1">
                          <span className="text-[10px] sm:text-xs font-black uppercase text-[#F5F3FF]">
                            {club.name}
                          </span>
                          {isAce && (
                            <span className="text-[7px] sm:text-[8px] font-mono font-bold bg-[#F59E0B] text-black px-1 rounded">
                              PARENT
                            </span>
                          )}
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-mono text-[#9C94B8] block truncate max-w-[90px] sm:max-w-[120px]">
                          {club.badge}
                        </span>
                      </div>
                    </button>
                  </Tilt3DCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MAIN CINEMATIC CHAPTER STAGE */}
      <section className="w-full max-w-[1400px] mx-auto px-3 sm:px-8">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="cartoon-box p-4 sm:p-12 text-left relative overflow-hidden transition-colors duration-500"
          style={{
            borderColor: activeClub.accentColor,
            boxShadow: `6px 6px 0px ${activeClub.accentColor}`,
          }}
        >
          {/* Moving Neon Light Trace Beam */}
          <BorderBeam size={240} duration={6} colorFrom={activeClub.accentColor} colorTo="#8B5CF6" />

          {/* Top Stage Controls */}
          <div className="flex items-center justify-between border-b-2 border-white/10 pb-4 sm:pb-6 mb-6 sm:mb-8 relative z-20">
            <div className="flex items-center gap-3">
              {renderIcon(activeClub.id)}
              <span className="font-mono text-xs font-black uppercase tracking-wider text-[#F5F3FF]">
                CHAPTER FEATURE SHOWCASE // 0{activeIndex + 1} OF 05
              </span>
            </div>

            {/* Quick Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const prevIdx =
                    (activeIndex - 1 + dedicatedClubsData.length) %
                    dedicatedClubsData.length;
                  setActiveClubId(dedicatedClubsData[prevIdx].id);
                }}
                className="p-2.5 rounded-xl bg-[#1A1729] border border-white/10 text-[#F5F3FF] hover:border-white/30 cursor-pointer transition-transform active:scale-95"
                aria-label="Previous Chapter"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  const nextIdx = (activeIndex + 1) % dedicatedClubsData.length;
                  setActiveClubId(dedicatedClubsData[nextIdx].id);
                }}
                className="p-2.5 rounded-xl bg-[#1A1729] border border-white/10 text-[#F5F3FF] hover:border-white/30 cursor-pointer transition-transform active:scale-95"
                aria-label="Next Chapter"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeClub.id}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-20"
            >
              {/* Left Column: Clean Preview Card */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-[#F5F3FF] leading-tight">
                      {activeClub.name}
                    </h3>
                    <span
                      className="inline-block font-mono text-xs font-black uppercase px-3.5 py-1 rounded-full border"
                      style={{
                        color: activeClub.accentColor,
                        borderColor: activeClub.accentColor,
                        backgroundColor: `${activeClub.accentColor}18`,
                      }}
                    >
                      {activeClub.shortCategory || activeClub.categoryLabel}
                    </span>
                  </div>

                  {/* ACE & MATRIX Relationship Highlights */}
                  {activeClub.id === "ace" && (
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F59E0B]">
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-ping" />
                      <span>FLAGSHIP PARENT CLUB (PARENT OF MATRIX)</span>
                    </div>
                  )}
                  {activeClub.id === "matrix" && (
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#EC4899]">
                      <GitBranch className="w-4 h-4 text-[#EC4899]" />
                      <span>EMERGENT CHILD WING OPERATING UNDER ACE</span>
                    </div>
                  )}

                  <p className="text-xl sm:text-2xl font-black text-[#F5F3FF] leading-snug">
                    {activeClub.shortTagline || activeClub.tagline}
                  </p>
                </div>

                {/* Domain Badges */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#9C94B8] tracking-widest block">
                    CORE DOMAINS
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(
                      activeClub.domainTags || activeClub.features.slice(0, 4)
                    ).map((domain, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1A1729] border border-white/15 font-mono text-xs font-bold text-[#C4B5FD] shadow-sm hover:border-white/30 transition-colors"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: activeClub.accentColor }}
                        />
                        <span>{domain}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Statistics */}
                <div className="flex items-center gap-6 pt-3 pb-3 border-y border-white/10">
                  <div className="flex items-baseline gap-2 font-mono">
                    <span className="text-3xl font-black text-[#F5F3FF]">
                      <AnimatedStatCounter value={`${activeClub.stats.membersCount}+`} />
                    </span>
                    <span className="text-xs font-black text-[#9C94B8] uppercase">
                      MEMBERS
                    </span>
                  </div>
                  <div className="w-px h-8 bg-white/10" />
                  <div className="flex items-baseline gap-2 font-mono">
                    <span className="text-3xl font-black text-[#F5F3FF]">
                      <AnimatedStatCounter value={`${activeClub.stats.activeProjects}+`} />
                    </span>
                    <span className="text-xs font-black text-[#9C94B8] uppercase">
                      {activeClub.stats.projectsLabel || "PROJECTS"}
                    </span>
                  </div>
                </div>

                {/* Action CTA Button */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => {
                      setExploredClub(activeClub);
                      setModalTab("overview");
                    }}
                    className="btn-glow px-8 py-4 rounded-2xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-3 cursor-pointer text-white shadow-xl group"
                    style={{ backgroundColor: activeClub.accentColor }}
                  >
                    <Maximize2 className="w-4 h-4 group-hover:scale-125 transition-transform" />
                    <span>EXPLORE {activeClub.name}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right Column: 4-Layer Interactive Mouse Parallax Visual Showcase */}
              <div className="lg:col-span-6 flex items-center justify-center relative min-h-[380px] sm:min-h-[440px]">
                {/* Parallax Layer 1: Ambient Backdrop Blob */}
                <div
                  className="absolute w-72 h-72 rounded-full blur-[70px] opacity-60 transition-transform duration-200 ease-out"
                  style={{
                    backgroundColor: activeClub.accentColor,
                    transform: `translate3d(${mousePos.x * -20}px, ${mousePos.y * -20}px, 0)`,
                  }}
                />

                {/* Parallax Layer 2: Decorative Technical Ring */}
                <div
                  className="absolute w-80 h-80 border-2 border-dashed rounded-full opacity-30 transition-transform duration-300 ease-out"
                  style={{
                    borderColor: activeClub.accentColor,
                    transform: `translate3d(${mousePos.x * 15}px, ${mousePos.y * 15}px, 0) rotate(${mousePos.x * 30}deg)`,
                  }}
                />

                {/* Parallax Layer 3: Main Animated SVG Mascot */}
                <div
                  className="relative z-10 transition-transform duration-150 ease-out cursor-pointer group"
                  onClick={() => {
                    setExploredClub(activeClub);
                    setModalTab("overview");
                  }}
                  style={{
                    transform: `translate3d(${mousePos.x * 35}px, ${mousePos.y * 35}px, 0)`,
                  }}
                >
                  {renderMascot(activeClub.id, 240)}
                </div>

                {/* Parallax Layer 4: Foreground Floating Stickers */}
                <div
                  className="absolute bottom-4 left-4 z-20 bg-[#1A1729] border-2 p-3 rounded-2xl shadow-xl font-mono text-xs font-black uppercase text-[#F5F3FF] flex items-center gap-2 transition-transform duration-100 ease-out"
                  style={{
                    borderColor: activeClub.accentColor,
                    transform: `translate3d(${mousePos.x * 55}px, ${mousePos.y * 55}px, 0)`,
                  }}
                >
                  <Users className="w-4 h-4 text-[#A78BFA]" />
                  <span>{activeClub.stats.membersCount} ACTIVE MINDS</span>
                </div>

                <div
                  className="absolute top-4 right-4 z-20 bg-[#1A1729] border-2 p-3 rounded-2xl shadow-xl font-mono text-xs font-black uppercase text-[#F5F3FF] flex items-center gap-2 transition-transform duration-100 ease-out"
                  style={{
                    borderColor: activeClub.accentColor,
                    transform: `translate3d(${mousePos.x * 65}px, ${mousePos.y * 65}px, 0)`,
                  }}
                >
                  <Activity className="w-4 h-4 text-[#27C93F]" />
                  <span>{activeClub.stats.rankOrMetric}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DEDICATED CARTOON CARD FOR CLUB TEAM & LEADERSHIP ROSTER (Rendered only if team data exists in clubs.json) */}
        {((activeClub.lead &&
          activeClub.lead.name &&
          activeClub.lead.name.trim() !== "") ||
          (activeClub.coLead &&
            activeClub.coLead.name &&
            activeClub.coLead.name.trim() !== "") ||
          (activeClub.coLead2 &&
            activeClub.coLead2.name &&
            activeClub.coLead2.name.trim() !== "") ||
          (activeClub.members && activeClub.members.length > 0)) && (
          <AnimatePresence mode="wait">
            <motion.div
              key={`roster-${activeClub.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="cartoon-box p-6 sm:p-10 text-left mt-6 relative overflow-hidden transition-all duration-500 shadow-[8px_8px_0px_#7C3AED]"
              style={{
                borderColor: activeClub.accentColor,
                boxShadow: `8px 8px 0px ${activeClub.accentColor}`,
              }}
            >
            <div className="flex justify-end mb-4 relative z-10">
              <ClubMembersButton club={activeClub} />
            </div>  
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-white/10 pb-6 mb-6">
                <div>
                  <div className="sticker-tag mb-2 inline-flex">
                    <Users className="w-3.5 h-3.5 text-[#C4B5FD]" />
                    <span>
                      CHAPTER TEAM & LEADERSHIP // {activeClub.shortCode}
                    </span>
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight">
                    {activeClub.name}{" "}
                    <span style={{ color: activeClub.accentColor }}>TEAM</span>
                  </h4>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-black text-emerald-400 bg-emerald-400/15 px-3.5 py-1.5 rounded-full border border-emerald-400/40">
                    {activeClub.members.length +
                      (activeClub.lead && activeClub.lead.name ? 1 : 0) +
                      (activeClub.coLead && activeClub.coLead.name ? 1 : 0) +
                      (activeClub.coLead2 && activeClub.coLead2.name
                        ? 1
                        : 0)}{" "}
                    TOTAL MEMBERS
                  </span>
                  <button
                    onClick={() => {
                      setExploredClub(activeClub);
                      setModalTab("squad");
                    }}
                    className="px-4 py-2 rounded-xl font-mono text-xs font-black uppercase text-white bg-[#1A1729] border border-white/20 hover:bg-white/10 transition-all cursor-pointer shadow-sm"
                  >
                    FULL SQUAD ✦
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Club Lead / President */}
                {activeClub.lead && activeClub.lead.name && (
                  <div
                    className="bg-[#1A1729] border-2 rounded-2xl p-5 flex flex-col items-center text-center relative group shadow-[4px_4px_0px_#7C3AED] transition-all hover:scale-102"
                    style={{ borderColor: activeClub.accentColor }}
                  >
                    <div
                      className="w-24 h-24 rounded-2xl overflow-hidden border-2 mb-3.5 shadow-md shrink-0"
                      style={{ borderColor: activeClub.accentColor }}
                    >
                      <img
                        loading="lazy"
                        decoding="async"
                        src={activeClub.lead.image || "/members/default.png"}
                        alt={activeClub.lead.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        style={{
                          objectPosition:
                            activeClub.lead.imagePosition || "center center",
                          transform: activeClub.lead.imageScale
                            ? `scale(${activeClub.lead.imageScale})`
                            : undefined,
                        }}
                      />
                    </div>
                    <div className="w-full">
                      <h5 className="font-black text-base text-[#F5F3FF] uppercase tracking-tight leading-snug">
                        {activeClub.lead.name}
                      </h5>
                      <span
                        className="inline-block text-xs font-mono font-black uppercase px-3 py-1 rounded-lg mt-2 border"
                        style={{
                          color: activeClub.accentColor,
                          borderColor: activeClub.accentColor,
                          backgroundColor: `${activeClub.accentColor}20`,
                        }}
                      >
                        {activeClub.lead.role}
                      </span>
                      {activeClub.lead.email ? (
                        <a
                          href={`mailto:${activeClub.lead.email}`}
                          className="text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1.5 block truncate max-w-full transition-colors"
                          title={activeClub.lead.email}
                        >
                          {activeClub.lead.email}
                        </a>
                      ) : null}
                      <OfficerSocialLinks officer={activeClub.lead} />
                    </div>
                  </div>
                )}

                {/* Club Co-Lead / Vice President */}
                {activeClub.coLead && activeClub.coLead.name && (
                  <div className="bg-[#1A1729] border-2 border-white/20 rounded-2xl p-5 flex flex-col items-center text-center relative group shadow-[4px_4px_0px_rgba(255,255,255,0.1)] transition-all hover:scale-102">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-[#C4B5FD] mb-3.5 shadow-md shrink-0">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={activeClub.coLead.image || "/members/default.png"}
                        alt={activeClub.coLead.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        style={{
                          objectPosition:
                            activeClub.coLead.imagePosition || "center center",
                          transform: activeClub.coLead.imageScale
                            ? `scale(${activeClub.coLead.imageScale})`
                            : undefined,
                        }}
                      />
                    </div>
                    <div className="w-full">
                      <h5 className="font-black text-base text-[#F5F3FF] uppercase tracking-tight leading-snug">
                        {activeClub.coLead.name}
                      </h5>
                      <span className="inline-block text-xs font-mono font-black uppercase text-[#C4B5FD] bg-[#7C3AED]/30 border border-[#7C3AED] px-3 py-1 rounded-lg mt-2">
                        {activeClub.coLead.role}
                      </span>
                      {activeClub.coLead.email ? (
                        <a
                          href={`mailto:${activeClub.coLead.email}`}
                          className="text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1.5 block truncate max-w-full transition-colors"
                          title={activeClub.coLead.email}
                        >
                          {activeClub.coLead.email}
                        </a>
                      ) : null}
                      <OfficerSocialLinks officer={activeClub.coLead} />
                    </div>
                  </div>
                )}

                {/* Club Co-Lead 2 / Second Vice President */}
                {activeClub.coLead2 && activeClub.coLead2.name && (
                  <div className="bg-[#1A1729] border-2 border-white/20 rounded-2xl p-5 flex flex-col items-center text-center relative group shadow-[4px_4px_0px_rgba(255,255,255,0.1)] transition-all hover:scale-102">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-[#A78BFA] mb-3.5 shadow-md shrink-0">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={activeClub.coLead2.image || "/members/default.png"}
                        alt={activeClub.coLead2.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        style={{
                          objectPosition:
                            activeClub.coLead2.imagePosition || "center center",
                          transform: activeClub.coLead2.imageScale
                            ? `scale(${activeClub.coLead2.imageScale})`
                            : undefined,
                        }}
                      />
                    </div>
                    <div className="w-full">
                      <h5 className="font-black text-base text-[#F5F3FF] uppercase tracking-tight leading-snug">
                        {activeClub.coLead2.name}
                      </h5>
                      <span className="inline-block text-xs font-mono font-black uppercase text-[#A78BFA] bg-[#7C3AED]/30 border border-[#7C3AED] px-3 py-1 rounded-lg mt-2">
                        {activeClub.coLead2.role}
                      </span>
                      {activeClub.coLead2.email ? (
                        <a
                          href={`mailto:${activeClub.coLead2.email}`}
                          className="text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1.5 block truncate max-w-full transition-colors"
                          title={activeClub.coLead2.email}
                        >
                          {activeClub.coLead2.email}
                        </a>
                      ) : null}
                      <OfficerSocialLinks officer={activeClub.coLead2} />
                    </div>
                  </div>
                )}

                {/* Squad Members Preview */}
                {activeClub.members.map((mem, idx) => (
                  <div
                    key={`${mem.name}-${idx}`}
                    className="bg-[#1A1729]/80 border-2 border-white/10 rounded-2xl p-5 flex flex-col items-center text-center group shadow-sm transition-all hover:scale-102"
                  >
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/20 mb-3.5 shrink-0 shadow">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={mem.image}
                        alt={mem.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        style={{
                          objectPosition: mem.imagePosition || "center center",
                          transform: mem.imageScale
                            ? `scale(${mem.imageScale})`
                            : undefined,
                        }}
                      />
                    </div>
                    <div className="w-full">
                      <h5 className="font-black text-base text-[#F5F3FF] uppercase tracking-tight leading-snug">
                        {mem.name}
                      </h5>
                      <p className="text-xs font-mono font-extrabold text-[#9C94B8] mt-1.5">
                        {mem.role}
                      </p>
                      {mem.email ? (
                        <a
                          href={`mailto:${mem.email}`}
                          className="text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1.5 block truncate max-w-full transition-colors"
                          title={mem.email}
                        >
                          {mem.email}
                        </a>
                      ) : null}
                      <OfficerSocialLinks officer={mem} />
                    </div>
                  </div>
                ))}

                {/* Sub-Teams Section */}
                {activeClub.teams && activeClub.teams.length > 0 && (
                  <div className="col-span-full mt-6 space-y-4 pt-6 border-t border-white/10">
                    <h5 className="font-mono text-xs font-black uppercase text-[#A78BFA] tracking-wider">
                      SUB-TEAMS & DOMAIN SPECIALISTS
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeClub.teams.map((t, idx) => (
                        <div
                          key={idx}
                          className="bg-[#1A1729] border border-white/15 rounded-2xl p-4 space-y-3 text-left shadow-sm"
                        >
                          <div className="flex items-center justify-between border-b border-white/10 pb-2">
                            <span className="font-black text-sm text-[#F5F3FF] uppercase font-sans tracking-tight">
                              {t.name}
                            </span>
                            <span className="text-[10px] font-mono font-bold text-[#C4B5FD] bg-[#7C3AED]/30 px-2 py-0.5 rounded border border-[#7C3AED]/50">
                              {t.members.length} MEMBERS
                            </span>
                          </div>

                          {t.mentors && t.mentors.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono font-bold text-[#A78BFA] uppercase tracking-wider block">
                                MENTOR{t.mentors.length > 1 ? "S" : ""}:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {t.mentors.map((m, mIdx) => (
                                  <span
                                    key={mIdx}
                                    className="text-[10px] font-mono font-bold text-[#F59E0B] bg-[#F59E0B]/15 px-2.5 py-1 rounded-lg border border-[#F59E0B]/40"
                                  >
                                    ★ {m}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="space-y-1">
                            <span className="text-[9px] font-mono font-bold text-[#9C94B8] uppercase tracking-wider block">
                              MEMBERS:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {t.members.map((mem, memIdx) => (
                                <span
                                  key={memIdx}
                                  className="text-[10px] font-mono font-bold text-[#C4B5FD] bg-[#161424] px-2.5 py-1 rounded-lg border border-white/10"
                                >
                                  {mem}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* 4. EXPANDED IMMERSIVE CLUB WORLD MODAL */}
      <AnimatePresence>
        {exploredClub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[#12111A] border-2 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative text-left my-auto"
              style={{ borderColor: exploredClub.accentColor }}
            >
              {/* Modal Top Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-white/10 pb-6 mb-6">
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl bg-[#1A1729] border-2 p-2 flex items-center justify-center shrink-0 shadow"
                    style={{ borderColor: exploredClub.accentColor }}
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src={exploredClub.logo}
                      alt={exploredClub.name}
                      className="w-full h-full object-contain filter drop-shadow"
                    />
                  </div>

                  <div>
                    <span
                      className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border"
                      style={{
                        color: exploredClub.accentColor,
                        borderColor: exploredClub.accentColor,
                      }}
                    >
                      {exploredClub.categoryLabel}
                    </span>
                    <h3 className="text-3xl font-black uppercase text-[#F5F3FF] tracking-tight">
                      {exploredClub.name} WORLD
                    </h3>
                    <p className="text-xs text-[#9C94B8] font-mono">
                      {exploredClub.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setApplyClub(exploredClub)}
                    className="btn-glow px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase cursor-pointer"
                    style={{ backgroundColor: exploredClub.accentColor }}
                  >
                    JOIN {exploredClub.name}
                  </button>

                  <button
                    onClick={() => setExploredClub(null)}
                    className="p-2.5 rounded-xl bg-[#1A1729] text-[#9C94B8] hover:text-white border border-white/10 cursor-pointer"
                    aria-label="Close Modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Tab Navigation */}
              <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4 mb-6 font-mono text-xs">
                {(
                  ["overview", "tech", "projects", "squad", "terminal"] as const
                ).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setModalTab(tab)}
                    className={`px-4 py-2 rounded-xl font-bold uppercase transition-all cursor-pointer ${
                      modalTab === tab
                        ? "bg-white text-black shadow"
                        : "bg-[#1A1729] text-[#9C94B8] hover:text-white border border-white/10"
                    }`}
                  >
                    {tab === "overview" && "OVERVIEW"}
                    {tab === "tech" && "TECH STACK"}
                    {tab === "projects" &&
                      (exploredClub.stats.projectsLabel
                        ? `${exploredClub.stats.projectsLabel} & BUILDS`
                        : "PROJECTS & BUILDS")}
                    {tab === "squad" && "CHAPTER TEAM"}
                    {tab === "terminal" && "CODE ENVIRONMENT"}
                  </button>
                ))}
              </div>

              {/* Tab 1: Overview */}
              {modalTab === "overview" && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                      CHAPTER CHARTER & DESCRIPTION
                    </h4>
                    <p className="text-sm text-[#F5F3FF] leading-relaxed font-medium">
                      {exploredClub.detailedDescription}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {exploredClub.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-[#1A1729] border border-white/10 text-xs font-mono text-[#F5F3FF]"
                      >
                        <Check className="w-4 h-4 text-[#27C93F] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#1A1729] border border-white/10 rounded-2xl p-4 flex items-center justify-between font-mono text-xs">
                    <span className="text-[#9C94B8]">MEETING SCHEDULE:</span>
                    <span className="font-bold text-[#F5F3FF]">
                      {exploredClub.meetingSchedule}
                    </span>
                  </div>

                  {/* Leadership & Team Squad directly visible on Overview if data exists in clubs.json */}
                  {((exploredClub.lead &&
                    exploredClub.lead.name &&
                    exploredClub.lead.name.trim() !== "") ||
                    (exploredClub.coLead &&
                      exploredClub.coLead.name &&
                      exploredClub.coLead.name.trim() !== "") ||
                    (exploredClub.coLead2 &&
                      exploredClub.coLead2.name &&
                      exploredClub.coLead2.name.trim() !== "") ||
                    (exploredClub.members &&
                      exploredClub.members.length > 0)) && (
                    <div className="space-y-4 pt-4 border-t border-white/10">
                      <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                        CHAPTER LEADERSHIP & TEAM
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Lead */}
                        {exploredClub.lead && exploredClub.lead.name && (
                          <div
                            className="bg-[#1A1729] border-2 rounded-2xl p-4 flex flex-col items-center text-center space-y-2 relative shadow-md"
                            style={{ borderColor: exploredClub.accentColor }}
                          >
                            <div
                              className="w-20 h-20 rounded-xl overflow-hidden border shrink-0"
                              style={{ borderColor: exploredClub.accentColor }}
                            >
                              <img
                                loading="lazy"
                                decoding="async"
                                src={
                                  exploredClub.lead.image ||
                                  "/members/default.png"
                                }
                                alt={exploredClub.lead.name}
                                className="w-full h-full object-cover"
                                style={{
                                  objectPosition:
                                    exploredClub.lead.imagePosition ||
                                    "center center",
                                  transform: exploredClub.lead.imageScale
                                    ? `scale(${exploredClub.lead.imageScale})`
                                    : undefined,
                                }}
                              />
                            </div>
                            <h5 className="font-black text-sm text-[#F5F3FF] uppercase">
                              {exploredClub.lead.name}
                            </h5>
                            <span
                              className="text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded border"
                              style={{
                                color: exploredClub.accentColor,
                                borderColor: exploredClub.accentColor,
                                backgroundColor: `${exploredClub.accentColor}20`,
                              }}
                            >
                              {exploredClub.lead.role}
                            </span>
                            <OfficerSocialLinks officer={exploredClub.lead} />
                          </div>
                        )}

                        {/* Co-Lead */}
                        {exploredClub.coLead && exploredClub.coLead.name && (
                          <div className="bg-[#1A1729] border-2 border-white/20 rounded-2xl p-4 flex flex-col items-center text-center space-y-2 relative shadow-md">
                            <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#C4B5FD] shrink-0">
                              <img
                                loading="lazy"
                                decoding="async"
                                src={
                                  exploredClub.coLead.image ||
                                  "/members/default.png"
                                }
                                alt={exploredClub.coLead.name}
                                className="w-full h-full object-cover"
                                style={{
                                  objectPosition:
                                    exploredClub.coLead.imagePosition ||
                                    "center center",
                                  transform: exploredClub.coLead.imageScale
                                    ? `scale(${exploredClub.coLead.imageScale})`
                                    : undefined,
                                }}
                              />
                            </div>
                            <h5 className="font-black text-sm text-[#F5F3FF] uppercase">
                              {exploredClub.coLead.name}
                            </h5>
                            <span className="text-[10px] font-mono font-black uppercase text-[#C4B5FD] bg-[#7C3AED]/30 border border-[#7C3AED] px-2.5 py-0.5 rounded">
                              {exploredClub.coLead.role}
                            </span>
                            <OfficerSocialLinks officer={exploredClub.coLead} />
                          </div>
                        )}

                        {/* Co-Lead 2 */}
                        {exploredClub.coLead2 && exploredClub.coLead2.name && (
                          <div className="bg-[#1A1729] border-2 border-white/20 rounded-2xl p-4 flex flex-col items-center text-center space-y-2 relative shadow-md">
                            <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#A78BFA] shrink-0">
                              <img
                                loading="lazy"
                                decoding="async"
                                src={
                                  exploredClub.coLead2.image ||
                                  "/members/default.png"
                                }
                                alt={exploredClub.coLead2.name}
                                className="w-full h-full object-cover"
                                style={{
                                  objectPosition:
                                    exploredClub.coLead2.imagePosition ||
                                    "center center",
                                  transform: exploredClub.coLead2.imageScale
                                    ? `scale(${exploredClub.coLead2.imageScale})`
                                    : undefined,
                                }}
                              />
                            </div>
                            <h5 className="font-black text-sm text-[#F5F3FF] uppercase">
                              {exploredClub.coLead2.name}
                            </h5>
                            <span className="text-[10px] font-mono font-black uppercase text-[#A78BFA] bg-[#7C3AED]/30 border border-[#7C3AED] px-2.5 py-0.5 rounded">
                              {exploredClub.coLead2.role}
                            </span>
                            <OfficerSocialLinks
                              officer={exploredClub.coLead2}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Tech Stack */}
              {modalTab === "tech" && (
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                    TECHNOLOGIES & FRAMEWORKS UTILIZED
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {exploredClub.techStack.map((tech) => (
                      <div
                        key={tech}
                        className="bg-[#1A1729] border-2 p-3.5 rounded-2xl font-mono text-xs font-black text-[#F5F3FF] shadow"
                        style={{ borderColor: exploredClub.accentColor }}
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Active Builds & Contests */}
              {modalTab === "projects" && (
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                    {exploredClub.stats.projectsLabel
                      ? `${exploredClub.stats.projectsLabel} & CONTEST PLATFORM`
                      : "ACTIVE LAB PROJECTS"}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {exploredClub.activeProjectsList.map((proj, idx) => (
                      <div
                        key={idx}
                        className="bg-[#1A1729] border border-white/10 p-4 rounded-2xl space-y-2 text-left"
                      >
                        <div className="flex items-center justify-between">
                          <h5 className="font-bold text-xs text-[#F5F3FF] uppercase">
                            {proj.title}
                          </h5>
                          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-white/10 text-white">
                            {proj.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#9C94B8] font-mono leading-relaxed">
                          {proj.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Squad & Team */}
              {modalTab === "squad" && (
                <div className="space-y-6">
                  {/* Leadership Section */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                      CHAPTER LEADERSHIP
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Lead */}
                      {exploredClub.lead && exploredClub.lead.name && (
                        <div
                          className="bg-[#1A1729] border-2 rounded-2xl p-4 flex flex-col items-center text-center space-y-2 relative shadow-md"
                          style={{ borderColor: exploredClub.accentColor }}
                        >
                          <div
                            className="w-20 h-20 rounded-xl overflow-hidden border shrink-0"
                            style={{ borderColor: exploredClub.accentColor }}
                          >
                            <img
                              loading="lazy"
                              decoding="async"
                              src={
                                exploredClub.lead.image || "/members/default.png"
                              }
                              alt={exploredClub.lead.name}
                              className="w-full h-full object-cover"
                              style={{
                                objectPosition:
                                  exploredClub.lead.imagePosition ||
                                  "center center",
                                transform: exploredClub.lead.imageScale
                                  ? `scale(${exploredClub.lead.imageScale})`
                                  : undefined,
                              }}
                            />
                          </div>
                          <h5 className="font-black text-sm text-[#F5F3FF] uppercase">
                            {exploredClub.lead.name}
                          </h5>
                          <span
                            className="text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded border"
                            style={{
                              color: exploredClub.accentColor,
                              borderColor: exploredClub.accentColor,
                              backgroundColor: `${exploredClub.accentColor}20`,
                            }}
                          >
                            {exploredClub.lead.role}
                          </span>
                          <OfficerSocialLinks officer={exploredClub.lead} />
                        </div>
                      )}

                      {/* Co-Lead */}
                      {exploredClub.coLead && exploredClub.coLead.name && (
                        <div className="bg-[#1A1729] border-2 border-white/20 rounded-2xl p-4 flex flex-col items-center text-center space-y-2 relative shadow-md">
                          <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#C4B5FD] shrink-0">
                            <img
                              loading="lazy"
                              decoding="async"
                              src={
                                exploredClub.coLead.image ||
                                "/members/default.png"
                              }
                              alt={exploredClub.coLead.name}
                              className="w-full h-full object-cover"
                              style={{
                                objectPosition:
                                  exploredClub.coLead.imagePosition ||
                                  "center center",
                                transform: exploredClub.coLead.imageScale
                                  ? `scale(${exploredClub.coLead.imageScale})`
                                  : undefined,
                              }}
                            />
                          </div>
                          <h5 className="font-black text-sm text-[#F5F3FF] uppercase">
                            {exploredClub.coLead.name}
                          </h5>
                          <span className="text-[10px] font-mono font-black uppercase text-[#C4B5FD] bg-[#7C3AED]/30 border border-[#7C3AED] px-2.5 py-0.5 rounded">
                            {exploredClub.coLead.role}
                          </span>
                          <OfficerSocialLinks officer={exploredClub.coLead} />
                        </div>
                      )}

                      {/* Co-Lead 2 */}
                      {exploredClub.coLead2 && exploredClub.coLead2.name && (
                        <div className="bg-[#1A1729] border-2 border-white/20 rounded-2xl p-4 flex flex-col items-center text-center space-y-2 relative shadow-md">
                          <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#A78BFA] shrink-0">
                            <img
                              loading="lazy"
                              decoding="async"
                              src={
                                exploredClub.coLead2.image ||
                                "/members/default.png"
                              }
                              alt={exploredClub.coLead2.name}
                              className="w-full h-full object-cover"
                              style={{
                                objectPosition:
                                  exploredClub.coLead2.imagePosition ||
                                  "center center",
                                transform: exploredClub.coLead2.imageScale
                                  ? `scale(${exploredClub.coLead2.imageScale})`
                                  : undefined,
                              }}
                            />
                          </div>
                          <h5 className="font-black text-sm text-[#F5F3FF] uppercase">
                            {exploredClub.coLead2.name}
                          </h5>
                          <span className="text-[10px] font-mono font-black uppercase text-[#A78BFA] bg-[#7C3AED]/30 border border-[#7C3AED] px-2.5 py-0.5 rounded">
                            {exploredClub.coLead2.role}
                          </span>
                          <OfficerSocialLinks officer={exploredClub.coLead2} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Members Squad Section */}
                  {exploredClub.members && exploredClub.members.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                        MEMBERS SQUAD ({exploredClub.members.length})
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {exploredClub.members.map((mem, idx) => (
                          <div
                            key={idx}
                            className="bg-[#1A1729] border border-white/10 p-3 rounded-2xl space-y-2 text-center"
                          >
                            <div className="w-full aspect-square rounded-xl overflow-hidden mb-2 shrink-0">
                              <img
                                loading="lazy"
                                decoding="async"
                                src={mem.image}
                                alt={mem.name}
                                className="w-full h-full object-cover"
                                style={{
                                  objectPosition:
                                    mem.imagePosition || "center center",
                                  transform: mem.imageScale
                                    ? `scale(${mem.imageScale})`
                                    : undefined,
                                }}
                              />
                            </div>
                            <h5 className="text-xs font-bold text-[#F5F3FF] truncate">
                              {mem.name}
                            </h5>
                            <p className="text-[10px] font-mono text-[#A78BFA] truncate">
                              {mem.role}
                            </p>
                            {mem.email ? (
                              <a
                                href={`mailto:${mem.email}`}
                                className="text-[10px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-1 block truncate max-w-full transition-colors"
                                title={mem.email}
                              >
                                {mem.email}
                              </a>
                            ) : null}
                            <OfficerSocialLinks officer={mem} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sub-Teams Section in Modal */}
                  {exploredClub.teams && exploredClub.teams.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-white/10">
                      <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                        SUB-TEAMS & DOMAIN SPECIALISTS
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {exploredClub.teams.map((t, idx) => (
                          <div
                            key={idx}
                            className="bg-[#1A1729] border border-white/15 rounded-2xl p-4 space-y-3 text-left shadow-sm"
                          >
                            <div className="flex items-center justify-between border-b border-white/10 pb-2">
                              <span className="font-black text-sm text-[#F5F3FF] uppercase font-sans tracking-tight">
                                {t.name}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-[#C4B5FD] bg-[#7C3AED]/30 px-2 py-0.5 rounded border border-[#7C3AED]/50">
                                {t.members.length} MEMBERS
                              </span>
                            </div>

                            {t.mentors && t.mentors.length > 0 && (
                              <div className="space-y-1">
                                <span className="text-[9px] font-mono font-bold text-[#A78BFA] uppercase tracking-wider block">
                                  MENTOR{t.mentors.length > 1 ? "S" : ""}:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {t.mentors.map((m, mIdx) => (
                                    <span
                                      key={mIdx}
                                      className="text-[10px] font-mono font-bold text-[#F59E0B] bg-[#F59E0B]/15 px-2.5 py-1 rounded-lg border border-[#F59E0B]/40"
                                    >
                                      ★ {m}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="space-y-1">
                              <span className="text-[9px] font-mono font-bold text-[#9C94B8] uppercase tracking-wider block">
                                MEMBERS:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {t.members.map((mem, memIdx) => (
                                  <span
                                    key={memIdx}
                                    className="text-[10px] font-mono font-bold text-[#C4B5FD] bg-[#161424] px-2.5 py-1 rounded-lg border border-white/10"
                                  >
                                    {mem}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 5: Terminal REPL */}
              {modalTab === "terminal" && (
                <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold text-[#A78BFA] uppercase">
                    INTERACTIVE TERMINAL REPL SIMULATOR
                  </h4>
                  <InteractiveTerminal snippet={exploredClub.terminalSnippet} />
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. JOIN APPLICATION MODAL */}
      {applyClub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="bg-[#12111A] border-2 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left"
            style={{ borderColor: applyClub.accentColor }}
          >
            <div className="flex items-center justify-between mb-5 border-b pb-4 border-white/10">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl bg-[#1A1729] p-1.5 border flex items-center justify-center shrink-0 shadow"
                  style={{ borderColor: `${applyClub.accentColor}60` }}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={applyClub.logo}
                    alt={applyClub.name}
                    className="w-full h-full object-contain filter drop-shadow"
                  />
                </div>
                <h3 className="font-mono text-sm font-black text-[#F5F3FF] uppercase tracking-wider">
                  APPLY TO JOIN {applyClub.shortCode}
                </h3>
              </div>
              <button
                onClick={handleResetModal}
                className="text-[#9C94B8] hover:text-white bg-[#1A1729] p-1.5 rounded-lg border border-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {applicationSubmitted ? (
              <div className="py-2 space-y-4 text-left">
                <div className="text-center space-y-2">
                  <CheckCircle2 className="w-12 h-12 text-[#27C93F] mx-auto animate-bounce" />
                  <h4 className="text-xl font-black uppercase text-[#F5F3FF]">
                    APPLICATION DISPATCHED!
                  </h4>
                  <p className="text-xs text-[#9C94B8] max-w-sm mx-auto font-mono">
                    Your application to join{" "}
                    <strong style={{ color: applyClub.accentColor }}>
                      {applyClub.name}
                    </strong>{" "}
                    was formatted for dispatch to{" "}
                    <span className="text-white font-semibold">
                      {TARGET_EMAIL}
                    </span>
                    .
                  </p>
                </div>

                <div className="bg-[#1A1729] border border-white/10 rounded-2xl p-4 space-y-2">
                  <div
                    className="flex items-center justify-between text-[11px] font-mono font-bold"
                    style={{ color: applyClub.accentColor }}
                  >
                    <span>RECIPIENT ADMIN</span>
                    <span className="text-white">{TARGET_EMAIL}</span>
                  </div>
                  <div className="text-xs text-[#C4B5FD] font-mono border-t border-white/10 pt-2 space-y-1">
                    <p>
                      <strong>Applicant:</strong> {applicantName} (
                      {applicantEmail})
                    </p>
                    <p>
                      <strong>Batch / Year:</strong> {applicantYear}
                    </p>
                    <p>
                      <strong>Target Wing:</strong> {applyClub.name}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getEmailContent().gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 p-3 rounded-xl text-white font-mono text-xs font-black uppercase shadow-md transition-all text-center cursor-pointer"
                      style={{ backgroundColor: applyClub.accentColor }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Send in Gmail</span>
                    </a>

                    <a
                      href={getEmailContent().mailtoUrl}
                      className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#1A1729] border border-white/20 hover:bg-white/10 text-[#C4B5FD] font-mono text-xs font-bold uppercase transition-all text-center cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Mail Client</span>
                    </a>
                  </div>

                  <button
                    onClick={handleCopyDetails}
                    type="button"
                    className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#12111A] border border-white/10 hover:border-white/30 text-xs font-mono text-[#9C94B8] hover:text-white transition-all cursor-pointer"
                  >
                    {copiedDetails ? (
                      <Check className="w-3.5 h-3.5 text-[#27C93F]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedDetails
                        ? "Copied Application Text to Clipboard!"
                        : "Copy Application Text"}
                    </span>
                  </button>
                </div>

                <div className="pt-2 border-t border-white/10 flex justify-end">
                  <button
                    onClick={handleResetModal}
                    className="px-5 py-2 rounded-xl bg-[#1A1729] text-xs font-mono font-bold text-white border border-white/10 hover:bg-white/10 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleApplySubmit}
                className="space-y-4 text-left"
              >
                {applyError && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{applyError}</span>
                  </div>
                )}

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8] mb-1">
                    FULL NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full bg-[#1A1729] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none font-medium"
                    style={{ borderColor: `${applyClub.accentColor}50` }}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8] mb-1">
                    COLLEGE EMAIL / ROLL NO. *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul.cs23@csvtu.ac.in"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="w-full bg-[#1A1729] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none font-medium"
                    style={{ borderColor: `${applyClub.accentColor}50` }}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8] mb-1">
                    ACADEMIC YEAR *
                  </label>
                  <select
                    value={applicantYear}
                    onChange={(e) => setApplicantYear(e.target.value)}
                    className="w-full bg-[#1A1729] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-[#F5F3FF] focus:outline-none font-medium"
                    style={{ borderColor: `${applyClub.accentColor}50` }}
                  >
                    <option value="1st Year">1st Year (FE)</option>
                    <option value="2nd Year">2nd Year (SE)</option>
                    <option value="3rd Year">3rd Year (TE)</option>
                    <option value="4th Year">4th Year (BE)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-[#9C94B8] mb-1">
                    WHY DO YOU WANT TO JOIN THIS CLUB? (OPTIONAL)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly state your interest or existing tech experience..."
                    value={applicantReason}
                    onChange={(e) => setApplicantReason(e.target.value)}
                    className="w-full bg-[#1A1729] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F3FF] focus:outline-none font-medium resize-none"
                    style={{ borderColor: `${applyClub.accentColor}50` }}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={applying}
                    className="w-full text-white font-mono text-xs font-black uppercase py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: applyClub.accentColor }}
                  >
                    {applying ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>SUBMITTING VIA SMTP...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>SUBMIT CHAPTER APPLICATION</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <span
        className="absolute bottom-4 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-0"
        aria-hidden="true"
      >
        AK
      </span>
    </div>
  );
}

export default ClubsSection;
