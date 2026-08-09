"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { LinkedinIcon, InstagramIcon } from "@/components/Icons";

interface TeamMember {
  name: string;
  role: string;
  badge?: string;
  category: "mentors" | "leads" | "secretaries";
  image: string;
  linkedin: string;
  instagram: string;
}

const facultyMembers = [
  {
    name: "MR. YUVRAJ GHOLAP",
    role: "FACULTY INCHARGE",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
  },
  {
    name: "DR. RUPALI BAGATE",
    role: "FACULTY INCHARGE",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
  },
];

const additionalFaculty = [
  { name: "DR. S.R. DHORE", role: "HOD (COMPUTER SCIENCE)" },
  { name: "DR. B.P. PATIL", role: "PATRON & DIRECTOR" },
  { name: "PROF. J.B. JAWALE", role: "TECHNICAL ADVISOR" },
];

const teamMembers: TeamMember[] = [
  {
    name: "ABHAY SINGH",
    role: "AI/ML LEAD",
    badge: "SECRETARY",
    category: "leads",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/abhaysingh22/",
    instagram: "https://www.instagram.com/abhaysingh22_/",
  },
  {
    name: "SIMRAN SINGH",
    role: "WEB DEV LEAD",
    badge: "SECRETARY",
    category: "leads",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/simran-singh-921a83295/",
    instagram: "https://www.instagram.com/heysimmi_19/",
  },
  {
    name: "PRADEEP KUMAR",
    role: "APP DEV LEAD",
    category: "leads",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    linkedin: "#",
    instagram: "#",
  },
  {
    name: "OMENDRA NAHARWAL",
    role: "DEVOPS & SECURITY",
    category: "secretaries",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/omendra-naharwal/",
    instagram: "https://www.instagram.com/omendranaharwal/",
  },
  {
    name: "RITIKA",
    role: "WEB DEV LEAD",
    category: "mentors",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/ritika-gautam-361867325/",
    instagram: "https://www.instagram.com/ritikagautam375/",
  },
  {
    name: "RISHAB BHAMBOO",
    role: "CODING SPECIALIST",
    category: "mentors",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    linkedin: "https://www.linkedin.com/in/rishabh-singh-bhambhoo-99b389321/",
    instagram: "#",
  },
];

export function TeamSection() {
  const [activeTab, setActiveTab] = useState<"mentors" | "leads" | "secretaries">("leads");
  const [showOtherFaculty, setShowOtherFaculty] = useState(false);

  const filteredMembers = teamMembers.filter((m) => m.category === activeTab);

  return (
    <section id="team" className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-20 border-t border-[#7C3AED]/20">
      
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
                <a
                  href={fac.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-[#0A66C2] bg-[#1A1729] p-1.5 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View Other Faculty Pill Button */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => setShowOtherFaculty(!showOtherFaculty)}
            className="inline-flex items-center gap-2 border border-dashed border-[#7C3AED]/50 text-[#C4B5FD] px-5 py-2 font-mono text-[11px] font-bold uppercase rounded-full hover:bg-[#7C3AED]/10 transition-all cursor-pointer shadow-sm"
          >
            <span>VIEW OTHER FACULTY</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${showOtherFaculty ? "rotate-180" : ""}`} />
          </button>

          {showOtherFaculty && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full p-4 bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-xl shadow-lg animate-in fade-in duration-200">
              {additionalFaculty.map((item) => (
                <div key={item.name} className="p-3 bg-[#1A1729] rounded-lg border border-[#7C3AED]/30 text-left">
                  <p className="text-xs font-bold text-[#F5F3FF] uppercase">{item.name}</p>
                  <p className="text-[10px] font-mono text-[#A78BFA]">{item.role}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <hr className="border-t border-[#7C3AED]/20 mb-12" />

      {/* Mechanical Tab Buttons Matching Screenshot */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-12">
        <button
          onClick={() => setActiveTab("mentors")}
          className={`px-6 py-3 font-mono text-xs font-black uppercase tracking-wider rounded-xl border-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === "mentors"
              ? "bg-[#7C3AED] text-white border-[#A78BFA] shadow-[4px_4px_0px_0px_#1A1729]"
              : "bg-[#12111A] text-[#F5F3FF] border-[#7C3AED]/40 hover:border-[#C4B5FD] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]"
          }`}
        >
          <span>►B.E. MENTORS</span>
        </button>

        <button
          onClick={() => setActiveTab("leads")}
          className={`px-6 py-3 font-mono text-xs font-black uppercase tracking-wider rounded-xl border-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === "leads"
              ? "bg-[#7C3AED] text-white border-[#A78BFA] shadow-[4px_4px_0px_0px_#1A1729]"
              : "bg-[#12111A] text-[#F5F3FF] border-[#7C3AED]/40 hover:border-[#C4B5FD] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]"
          }`}
        >
          <span>►LEADS & DOMAIN HEADS</span>
        </button>

        <button
          onClick={() => setActiveTab("secretaries")}
          className={`px-6 py-3 font-mono text-xs font-black uppercase tracking-wider rounded-xl border-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === "secretaries"
              ? "bg-[#7C3AED] text-white border-[#A78BFA] shadow-[4px_4px_0px_0px_#1A1729]"
              : "bg-[#12111A] text-[#F5F3FF] border-[#7C3AED]/40 hover:border-[#C4B5FD] shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]"
          }`}
        >
          <span>►JOINT SECRETARIES</span>
        </button>
      </div>

      {/* Cards Row Matching Exact Screenshot Styling */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-[1350px] mx-auto">
        {filteredMembers.map((member) => (
          <div key={member.name} className="relative pt-3">
            {/* Top Centered Badge */}
            {member.badge && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#A33B3C] text-white font-mono text-[9px] font-black px-3 py-0.5 rounded border border-white/20 z-20 uppercase tracking-widest shadow-md">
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

                {/* Social Icons matching screenshot */}
                <div className="flex items-center gap-2 pt-1 border-t border-[#7C3AED]/20">
                  {member.linkedin && member.linkedin !== "#" && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0A66C2] bg-[#1A1729] p-1.5 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {member.instagram && member.instagram !== "#" && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E1306C] bg-[#1A1729] p-1.5 rounded border border-[#7C3AED]/30 hover:scale-110 transition-transform"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
