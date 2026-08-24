"use client";

import { useState } from "react";
import { ChevronDown, Calendar, Users, Mail } from "lucide-react";
import { LinkedinIcon, InstagramIcon, GithubIcon } from "@/components/Icons";
import { DoodleTape } from "@/components/DoodleIllustrations";
import { allMembers } from "@/lib/members";
import facultyData from "@/data/faculty.json";

export interface TeamMember {
  name: string;
  role: string;
  email?: string;
  badge?: string;
  image: string;
  linkedin: string;
  instagram: string;
  github: string;
  batchYear?: string;
  isPast?: boolean;
  imagePosition?: string; // Developer controls crop/focus: e.g. "center top", "center 20%", "50% 30%", "left center"
  imageScale?: number;    // Developer zoom control: e.g. 1.0, 1.1, 1.2
}

/* =========================================================================
   1. FACULTY & ADVISOR INCHARGES (LOADED FROM DATA/FACULTY.JSON)
   ========================================================================= */
const facultyMembers: TeamMember[] = facultyData.facultyMembers.map((f) => ({
  ...f,
  linkedin: f.linkedin || "#",
  instagram: f.instagram || "",
  github: f.github || "",
}));

export interface AdditionalFacultyMember {
  name: string;
  role: string;
}

const additionalFaculty: AdditionalFacultyMember[] = facultyData.additionalFaculty;

/* =========================================================================
   2. GENERAL COUNCIL & SECRETARIAT (HARDCODED — EXCLUDES CLUB PRESIDENTS & VPs
      WHO ARE FEATURED IN THEIR RESPECTIVE CLUB SECTIONS)
   ========================================================================= */
export const currentTeamMembers: TeamMember[] = [

   {
    name: "ARNAV JHA",
    role: "ADVISOR",
    email: "arnavjha77@gmail.com",
    badge: "Advisor",
    batchYear: "2023",
    
    image: "/members/arnav_jha.jpg",
    linkedin: "https://www.linkedin.com/in/",
    instagram: "",
    github: "https://github.com/",
  },
  {
    name: "Abhay Singh Sisoodiya",
    role: "ADVISOR",
    email: "abhaysingh2005xyz@gmail.com",
    badge: "Advisor",
    batchYear: "2023",
    image: "https://lh3.googleusercontent.com/d/1rb71ZIJPH76E3HcaOMk_-9ooI_KUFiZr",
    linkedin: "https://www.linkedin.com/in/abhay-singh-sisoodiya-859a63299/",
    instagram: "https://www.instagram.com/abhaysinghsisoodiya/",
    github: "https://github.com/Sisoodiya",
  },
  {
    name: "DIKESH PATEL",
    role: "HEAD OF TECHNICAL COUNCIL",
    email: "heisdk25@gmail.com",
    image: "/members/dikesh_patel.jpeg",
    badge: "TECH COUNCIL HEAD",
    linkedin: "https://www.linkedin.com/in/heisdk25",
    github: "https://github.com/heisdk25",
    instagram: "https://www.instagram.com/heisdk25",
    isPast: false,
  },
  {
    name: "DOORVI SAHU",
    role: "GENERAL SECRETARY",
    email: "gs_ppts@csvtu.ac.in",
    image: "/members/doorvi_sahu.jpg",
    badge: "GEN SECRETARY",
    linkedin: "https://www.linkedin.com/in/doorvi-s-780143327/",
    github: "https://github.com/DOORVI02",
    instagram: "",
    isPast: false,
    imagePosition: "center 20%", // Adjusted to focus on the face
  },
  {
    name: "Aksh Agrawal",
    role: "Technical SECRETARY",
    email: "ts_ppts@csvtu.ac.in",
    image: "/members/aksh_agrawal.jpg",
    badge: "TECH SECRETARY",
    linkedin: "https://www.linkedin.com/in/akshagr10/",
    github: "https://github.com/aksh-agrawal",
    instagram: "",
    isPast: false,
    imagePosition: "center 20%", // Adjusted to focus on the face
  },
  {
    name: "KAVYA SAHU",
    role: "PR & OUTREACH SECRETARY",
    email: "kavyasahu.0712@gmail.com",
    image: "/members/kavya_sahu.jpeg",
    badge: "PR & OUTREACH SECRETARY",
    linkedin: "https://www.linkedin.com/in/kavya-sahu-1873a2327/",
    github: "https://github.com/Kavyasahu077",
    instagram: "https://www.instagram.com/_kav.yeaa/",
    isPast: false,
  },
  {
    name: "SRIJAN DUBEY",
    role: "MEDIA SECRETARY",
    email: "srijandubey639@gmail.com",
    image: "/members/srijan_dubey.jpg",
    badge: "MEDIA SECRETARY",
    linkedin: "https://www.linkedin.com/in/srijandubey639",
    github: "https://github.com/Needtostudyfr",
    instagram: "https://www.instagram.com/ig_srijannnnnnnn",
    isPast: false,
    imageScale: 1.4, // Slight zoom to focus on the face
    imagePosition: "top 60%", // Adjusted to focus on the face
  },
  {
    name: "ARYAN PARICHHA",
    role: "EVENT SECRETARY",
    email: "aryanonesix@gmail.com",
    image: "/members/aryan_parichha.png",
    badge: "EVENT SECRETARY",
    linkedin: "https://www.linkedin.com/in/aryan-parichha-15b3b5265",
    github: "https://github.com/AryanParichha10705",
    instagram: "https://www.instagram.com/aryan_parichha",
    isPast: false,
  },
  {
    name: "ARYAN CHANDRAKAR",
    role: "EVENT SECRETARY",
    email: "aryanchandrakar2403@gmail.com",
    image: "/members/aryan_chandrakar.png",
    badge: "EVENT SECRETARY",
    linkedin: "https://www.linkedin.com/in/aryan-chandrakar-834670327",
    github: "https://github.com/Aryan2436",
    instagram: "https://www.instagram.com/aryan.2403",
    isPast: false,
    imagePosition: "center 20%", // Adjusted to focus on the face
  },
 
];

/* =========================================================================
   3. FORMER 2023 BATCH MEMBERS (HARDCODED)
   ========================================================================= */
export const former2023Members: TeamMember[] = [
  {
    name: "ARNAV JHA",
    role: "FORMER PRESIDENT , AEGIS",
    email: "arnavjha77@gmail.com",
    image: "/members/arnav_jha.jpg",
    badge: "BATCH OF '23",
    linkedin: "https://www.linkedin.com/in/",
    github: "https://github.com/",
    instagram: "",
    isPast: true,
  },
  {
    name: "ABHINAV SHUKLA",
    role: "FORMER HEAD OF TECHNICAL COUNCIL",
    email: "abhinavcsvtu@gmail.com",
    image: "/members/abhinav_shukla.jpg",
    badge: "BATCH OF '23",
    linkedin: "https://www.linkedin.com/in/Maxprogrammer007",
    github: "https://github.com/Maxprogrammer007",
    instagram: "https://www.instagram.com/maxprogrammer007",
    isPast: true,
    imagePosition: "center 20%", // Adjusted to focus on the face
  },
  {
    name: "ROHIT RANA",
    role: "FORMER DESIGN HEAD",
    email: "contactranarohit@gmail.com",
    image: "/members/Rohit_Rana.png",
    badge: "BATCH OF '23",
    linkedin: "https://www.linkedin.com/in/rohitrana22",
    github: "https://github.com/rana-rohit",
    instagram: "https://www.instagram.com/rohit.rana.in",
    isPast: true,
  },
  {
    name: "JAI KESHAV SHARMA",
    role: "FORMER PRESIDENT, MATRIX",
    email: "ksharma9719@gmail.com",
    image: "/members/jai_keshav_sharma.jpg",
    badge: "BATCH OF '23",
    linkedin: "https://www.linkedin.com/in/jai-keshav-sharma",
    github: "https://github.com/Jai-Keshav-Sharma",
    instagram: "",
    isPast: true,
  },
  {
    name: "Abhay Singh Sisoodiya",
    role: "FORMER VICE-PRESIDENT, GNOSVIA",
    email: "abhaysingh2005xyz@gmail.com",
    image: "https://lh3.googleusercontent.com/d/1rb71ZIJPH76E3HcaOMk_-9ooI_KUFiZr",
    badge: "BATCH OF '23",
    linkedin: "https://www.linkedin.com/in/abhay-singh-sisoodiya-859a63299/",
    github: "https://github.com/Sisoodiya",
    instagram: "https://www.instagram.com/abhaysinghsisoodiya/",
    isPast: true,
  },
];

function MemberAvatar({
  src,
  name,
  imagePosition,
  imageScale,
}: {
  src: string;
  name: string;
  imagePosition?: string;
  imageScale?: number;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const initials = name
      .trim()
      .split(/\s+/)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1729] via-[#241F3B] to-[#12111A] text-[#A78BFA] font-black text-2xl tracking-wider select-none border border-[#7C3AED]/30">
        <span>{initials}</span>
        <span className="text-[9px] font-mono text-purple-300/70 mt-1 uppercase tracking-widest font-bold">
          PPTS MEMBER
        </span>
      </div>
    );
  }

  return (
    <img loading="lazy" decoding="async"
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      style={{
        objectPosition: imagePosition || "center center",
        transform: imageScale ? `scale(${imageScale})` : undefined,
      }}
    />
  );
}

export function TeamSection() {
  const [selectedTab, setSelectedTab] = useState<string>("current");
  const [showOtherFaculty, setShowOtherFaculty] = useState(false);

  // Dynamically extract unique batch years of former members sorted descending
  const formerBatchYears = Array.from(
    new Set(
      allMembers
        .filter((m) => m.isFormer && m.batchYear)
        .map((m) => String(m.batchYear))
    )
  ).sort((a, b) => b.localeCompare(a));

  const availableFormerYears = formerBatchYears.length > 0 ? formerBatchYears : ["2023"];

  // Convert lib/members entries for General Council (loaded directly from data/members.json)
  const councilFromLib: TeamMember[] = allMembers
    .filter((m) => m.isCurrentCouncil)
    .map((m) => ({
      name: m.name,
      role: m.currentPosition || "COUNCIL MEMBER",
      email: m.email,
      image: m.directPhotoUrl,
      badge: m.badge || "GEN SECRETARY",
      linkedin: m.linkedin,
      github: m.github,
      instagram: m.instagram,
      batchYear: m.batchYear,
      isPast: false,
      imagePosition: m.imagePosition,
      imageScale: m.imageScale,
    }));

  // Get former members filtered by selected batch year
  const getFormerMembersForYear = (year: string): TeamMember[] =>
    allMembers
      .filter((m) => m.isFormer && m.batchYear === year)
      .map((m) => ({
        name: m.name,
        role: m.formerPosition ? `FORMER ${m.formerPosition.toUpperCase()}` : "FORMER COUNCIL MEMBER",
        email: m.email,
        image: m.directPhotoUrl,
        badge: `BATCH OF '${m.batchYear ? m.batchYear.slice(-2) : year.slice(-2)}`,
        linkedin: m.linkedin,
        github: m.github,
        instagram: m.instagram,
        batchYear: m.batchYear,
        isPast: true,
        imagePosition: m.imagePosition,
        imageScale: m.imageScale,
      }));

  const displayedMembers =
    selectedTab === "current"
      ? councilFromLib
      : getFormerMembersForYear(selectedTab);

  return (
    <section
      id="team"
      className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 py-8 sm:py-20 border-t-2 border-[#7C3AED]/30 relative text-left"
    >
      {/* Header Banner */}
      <div className="text-center mb-6 sm:mb-12">
        <div className="sticker-tag mb-3 sm:mb-4 inline-flex">
          <Users className="w-3.5 h-3.5 text-[#C4B5FD]" />
          <span>OUR TEAM & COUNCIL LEADERSHIP</span>
        </div>
        <h2 className="text-2.5xl sm:text-6xl font-black uppercase tracking-tight text-[#F5F3FF]">
          FACULTY & <span className="text-purple-gradient">GENERAL SECRETARIAT</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#9C94B8] max-w-xl mx-auto font-medium mt-2">
          The general secretaries and core council leadership of ProgPara Technical Society.
          Individual club presidents and VPs are featured in their respective club rosters.
        </p>
      </div>

      {/* Faculty Section */}
      <div className="mb-8 sm:mb-16">
        <h3 className="font-mono text-xs font-black uppercase text-[#A78BFA] tracking-widest text-center mb-4 sm:mb-6">
          — FACULTY INCHARGES & MENTORS —
        </h3>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-2xl mx-auto mb-8">
          {facultyMembers.map((member) => (
            <div key={member.name} className="relative pt-3 w-full sm:w-[280px] max-w-[320px]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#7C3AED] text-white font-mono text-[8px] sm:text-[9px] font-black px-2 sm:px-3 py-0.5 rounded-full border border-white/30 z-20 uppercase tracking-widest shadow-md truncate max-w-[90%]">
                FACULTY INCHARGE
              </div>

              <div className="cartoon-box p-3 sm:p-5 flex flex-col items-center text-center group h-full justify-between shadow-[4px_4px_0px_#7C3AED] sm:shadow-[6px_6px_0px_#7C3AED]">
                <div className="space-y-2 sm:space-y-3 w-full flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-32 sm:h-32 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#7C3AED] group-hover:border-[#C4B5FD] transition-colors relative shadow-inner">
                    <MemberAvatar
                      src={member.image}
                      name={member.name}
                      imagePosition={member.imagePosition}
                      imageScale={member.imageScale}
                    />
                  </div>

                  <div className="w-full px-1">
                    <h4 className="font-black text-xs sm:text-base text-[#F5F3FF] uppercase tracking-tight leading-snug truncate">
                      {member.name}
                    </h4>
                    <p className="text-[10px] sm:text-xs font-mono font-extrabold text-[#A78BFA] mt-0.5 truncate">
                      {member.role}
                    </p>
                    {member.email ? (
                      <a
                        href={`mailto:${member.email}`}
                        className="text-[9px] sm:text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-0.5 block truncate max-w-full transition-colors"
                        title={member.email}
                      >
                        {member.email}
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Social & Contact Links Bar */}
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 pt-2.5 sm:pt-4 w-full border-t border-[#7C3AED]/20 mt-3 sm:mt-4">
                  {member.email ? (
                    <a
                      href={`mailto:${member.email}`}
                      className="p-1.5 sm:p-2 bg-[#1A1729] rounded-lg sm:rounded-xl border border-[#7C3AED]/40 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
                      aria-label={`Email ${member.name}`}
                      title={`Email: ${member.email}`}
                    >
                      <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  ) : null}

                  {member.github && member.github !== "#" ? (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 sm:p-2 bg-[#1A1729] rounded-lg sm:rounded-xl border border-[#7C3AED]/40 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
                      aria-label="GitHub Profile"
                      title="GitHub Profile"
                    >
                      <GithubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  ) : null}

                  {member.linkedin && member.linkedin !== "#" ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 sm:p-2 bg-[#1A1729] rounded-lg sm:rounded-xl border border-[#7C3AED]/40 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
                      aria-label="LinkedIn Profile"
                      title="LinkedIn Profile"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  ) : null}

                  {member.instagram && member.instagram !== "#" ? (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 sm:p-2 bg-[#1A1729] rounded-lg sm:rounded-xl border border-[#7C3AED]/40 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
                      aria-label="Instagram Profile"
                      title="Instagram Profile"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Other Faculty Toggle (Commented out for now) */}
        {/* <div className="flex flex-col items-center">
          <button
            onClick={() => setShowOtherFaculty(!showOtherFaculty)}
            aria-expanded={showOtherFaculty}
            aria-controls="additional-faculty-grid"
            className="inline-flex items-center gap-2 border-2 border-dashed border-[#7C3AED] text-[#C4B5FD] px-4 sm:px-5 py-1.5 sm:py-2 font-mono text-[10px] sm:text-[11px] font-black uppercase rounded-full hover:bg-[#7C3AED]/20 transition-all cursor-pointer shadow-sm"
          >
            <span>VIEW OTHER FACULTY</span>
            <ChevronDown
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ${showOtherFaculty ? "rotate-180" : ""}`}
            />
          </button>

          {showOtherFaculty && (
            <div
              id="additional-faculty-grid"
              className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl w-full p-3 sm:p-4 cartoon-box animate-in fade-in duration-200"
            >
              {additionalFaculty.map((item) => (
                <div
                  key={item.name}
                  className="p-3 bg-[#1A1729] rounded-xl border border-[#7C3AED]/40 text-left"
                >
                  <p className="text-[11px] sm:text-xs font-black text-[#F5F3FF] uppercase">
                    {item.name}
                  </p>
                  <p className="text-[9px] sm:text-[10px] font-mono text-[#A78BFA] font-bold">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div> */}
      </div>

      <hr className="border-t-2 border-[#7C3AED]/20 mb-6 sm:mb-10" />

      {/* Council Mode Selector */}
      <div className="flex flex-col items-center mb-6 sm:mb-10">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 bg-[#12111A] p-2 sm:p-2.5 rounded-2xl border-2 border-[#7C3AED] shadow-[3px_3px_0px_#7C3AED]">
          <button
            onClick={() => setSelectedTab("current")}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
              selectedTab === "current"
                ? "bg-[#7C3AED] text-white shadow-md border border-[#A78BFA]"
                : "text-[#9C94B8] hover:text-white hover:bg-[#1A1729]"
            }`}
          >
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>GENERAL COUNCIL</span>
          </button>

          {availableFormerYears.map((year) => (
            <button
              key={year}
              onClick={() => setSelectedTab(year)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
                selectedTab === year
                  ? "bg-[#7C3AED] text-white shadow-md border border-[#A78BFA]"
                  : "text-[#9C94B8] hover:text-white hover:bg-[#1A1729]"
              }`}
            >
              <span>FORMER MEMBERS</span>
              <span className="bg-[#F59E0B] text-black text-[8px] sm:text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                {year}
              </span>
            </button>
          ))}
        </div>

        {selectedTab !== "current" && (
          <div className="mt-3 sm:mt-4 flex items-center gap-2 bg-[#1A1729] px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl border-2 border-[#F59E0B] shadow-inner">
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F59E0B]" />
            <span className="font-mono text-[10px] sm:text-xs font-black uppercase text-white tracking-wider">
              FORMER BATCH YEAR: <span className="text-[#F59E0B]">BATCH OF {selectedTab}</span>
            </span>
          </div>
        )}
      </div>

      {/* Member Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-6 max-w-[1100px] mx-auto">
        {displayedMembers.map((member, idx) => (
          <div key={`${member.name}-${idx}-${member.role}`} className="relative pt-3">
            {member.badge && (
              <div
                className={`absolute top-0 left-1/2 -translate-x-1/2 text-white font-mono text-[8px] sm:text-[9px] font-black px-2 sm:px-3 py-0.5 rounded-full border border-white/30 z-20 uppercase tracking-widest shadow-md truncate max-w-[90%] ${
                  member.isPast ? "bg-[#B45309]" : "bg-[#7C3AED]"
                }`}
              >
                {member.badge}
              </div>
            )}

            <div className="cartoon-box p-3 sm:p-5 flex flex-col items-center text-center group h-full justify-between shadow-[4px_4px_0px_#7C3AED] sm:shadow-[6px_6px_0px_#7C3AED]">
              <div className="space-y-2 sm:space-y-3 w-full flex flex-col items-center">
                <div className="w-20 h-20 sm:w-32 sm:h-32 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#7C3AED] group-hover:border-[#C4B5FD] transition-colors relative shadow-inner">
                  <MemberAvatar
                    src={member.image}
                    name={member.name}
                    imagePosition={member.imagePosition}
                    imageScale={member.imageScale}
                  />
                </div>

                <div className="w-full px-1">
                  <h4 className="font-black text-xs sm:text-base text-[#F5F3FF] uppercase tracking-tight leading-snug truncate">
                    {member.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs font-mono font-extrabold text-[#A78BFA] mt-0.5 truncate">
                    {member.role}
                  </p>
                  {member.email ? (
                    <a
                      href={`mailto:${member.email}`}
                      className="text-[9px] sm:text-[11px] font-mono text-[#9C94B8] hover:text-[#C4B5FD] mt-0.5 block truncate max-w-full transition-colors"
                      title={member.email}
                    >
                      {member.email}
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Social & Contact Links Bar */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 pt-2.5 sm:pt-4 w-full border-t border-[#7C3AED]/20 mt-3 sm:mt-4">
                {member.email ? (
                  <a
                    href={`mailto:${member.email}`}
                    className="p-1.5 sm:p-2 bg-[#1A1729] rounded-lg sm:rounded-xl border border-[#7C3AED]/40 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
                    aria-label={`Email ${member.name}`}
                    title={`Email: ${member.email}`}
                  >
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                ) : null}

                {member.github ? (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 sm:p-2 bg-[#1A1729] rounded-lg sm:rounded-xl border border-[#7C3AED]/40 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                ) : null}

                {member.instagram ? (
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 sm:p-2 bg-[#1A1729] rounded-lg sm:rounded-xl border border-[#7C3AED]/40 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
                    aria-label="Instagram Profile"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                ) : null}

                {member.linkedin ? (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 sm:p-2 bg-[#1A1729] rounded-lg sm:rounded-xl border border-[#7C3AED]/40 text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer shadow-sm"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ))}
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

export default TeamSection;
