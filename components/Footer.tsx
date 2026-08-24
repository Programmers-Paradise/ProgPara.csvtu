"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Check,
  Copy,
  ArrowUp,
  Sparkles,
  Heart,
  Globe,
  Radio,
  ExternalLink,
} from "lucide-react";
import { InstagramIcon, LinkedinIcon, GithubIcon, YoutubeIcon } from "@/components/Icons";
import Image from "next/image";
import {
  DoodleTape,
  DoodleSparkle,
  GitTreeOpenSource,
} from "@/components/DoodleIllustrations";

import clubsData from "@/data/clubs.json";
import membersData from "@/data/members.json";

function getDynamicMemberCount(): number {
  const memberSet = new Set<string>();

  // 1. Add active members from members.json (excluding former position holders & pure mentors)
  if (Array.isArray(membersData)) {
    membersData.forEach((m: any) => {
      const isFormer =
        m.category === "mentors" ||
        m.category === "former" ||
        (m.formerPosition &&
          (!m.currentPosition ||
            m.currentPosition.toLowerCase().includes("advisor")));

      if (!isFormer && m.name && typeof m.name === "string" && m.name.trim() !== "") {
        memberSet.add(m.name.trim().toLowerCase());
      }
    });
  }

  // 2. Add current active club leads and subteams from clubs.json
  if (Array.isArray(clubsData)) {
    clubsData.forEach((club: any) => {
      if (club.lead?.name && club.lead.name.trim() !== "") {
        memberSet.add(club.lead.name.trim().toLowerCase());
      }
      if (club.coLead?.name && club.coLead.name.trim() !== "") {
        memberSet.add(club.coLead.name.trim().toLowerCase());
      }
      if (club.coLead2?.name && club.coLead2.name.trim() !== "") {
        memberSet.add(club.coLead2.name.trim().toLowerCase());
      }

      if (Array.isArray(club.members)) {
        club.members.forEach((mem: any) => {
          const name = typeof mem === "string" ? mem : mem.name;
          if (name && name.trim() !== "") {
            memberSet.add(name.trim().toLowerCase());
          }
        });
      }

      if (Array.isArray(club.teams)) {
        club.teams.forEach((t: any) => {
          if (Array.isArray(t.members)) {
            t.members.forEach((m: string) => {
              if (m && m.trim() !== "") memberSet.add(m.trim().toLowerCase());
            });
          }
        });
      }
    });
  }

  const clubStatsSum = Array.isArray(clubsData)
    ? clubsData.reduce(
        (acc: number, club: any) => acc + (club.stats?.membersCount || 0),
        0
      )
    : 0;

  return Math.max(memberSet.size, clubStatsSum);
}

export function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const totalCommunityMembers = getDynamicMemberCount();

  const PRIMARY_EMAIL = "programmers.paradise.utd@csvtu.ac.in";
  

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PRIMARY_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Team", href: "#team" },
    { label: "Clubs", href: "#clubs" },
    { label: "Projects", href: "#projects" },
    { label: "About Us", href: "#about" },
    { label: "Events", href: "#events" },
    { label: "Videos", href: "#videos" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <footer
      id="footer"
      className="relative w-full bg-[#0A0A0F] border-t-2 border-[#7C3AED]/40 pt-8 sm:pt-16 pb-8 sm:pb-12 overflow-hidden z-10 text-left"
    >
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-[#7C3AED]/15 via-[#8B5CF6]/10 to-[#EC4899]/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Cyber Dot-Grid Texture Overlay */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#7C3AED_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* 1. TOP CONTINUOUS MARQUEE STATUS BANNER */}
      <div className="w-full bg-[#12111A] border-y border-[#7C3AED]/40 py-2 sm:py-2.5 mb-6 sm:mb-14 overflow-hidden shadow-inner">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto px-3 sm:px-8 font-mono text-[11px] sm:text-xs text-[#C4B5FD]">
          <div className="flex items-center gap-2 sm:gap-3 font-bold">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-white uppercase tracking-wider text-[10px] sm:text-xs">
              SOCIETY HUB: ACTIVE & ENGAGED
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 font-bold text-[11px]">
            <span className="flex items-center gap-1.5">
              <Image
                src="/csvtu-logo.png"
                alt="CSVTU"
                width={16}
                height={16}
                className="object-contain"
              />
              <span>CSVTU UTD MAIN CAMPUS</span>
            </span>
            <span>✦</span>
            <span>⚡ {totalCommunityMembers}+ COMMUNITY MEMBERS</span>
            <span>✦</span>
            <span>🚀 ACTIVE STUDENT PROJECTS</span>
          </div>

          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 rounded-lg bg-[#7C3AED] text-white font-bold hover:bg-[#6D28D9] transition-all cursor-pointer shadow text-[10px] sm:text-xs"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-3 sm:px-8 space-y-6 sm:space-y-12">
        {/* 2. MAIN 4-COLUMN FOOTER GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b-2 border-[#7C3AED]/20 relative">
          <GitTreeOpenSource
            size={90}
            className="absolute -top-12 -right-4 pointer-events-none opacity-30 z-0 hidden lg:block"
          />

          {/* COLUMN 1: BRAND IDENTITY & PITCH (Span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 relative">
            <DoodleTape className="absolute -top-5 left-4 z-20" />

            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#1A1729] border-2 border-[#7C3AED] shadow-[3px_3px_0px_#7C3AED]">
                <Image
                  src="/ppts.png"
                  alt="PPTS Logo"
                  width={24}
                  height={24}
                  className="object-contain"
                />
                <span className="text-[#7C3AED] font-mono text-sm font-bold">✕</span>
                <Image
                  src="/csvtu-logo.png"
                  alt="CSVTU Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
                <span className="font-mono text-xs font-black uppercase text-[#F5F3FF] tracking-wider">
                  PROGPARA // CSVTU UTD
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight leading-tight">
                PROGRAMMERS&apos; PARADISE <br />
                <span className="text-purple-gradient">TECHNICAL SOCIETY</span>
              </h3>

              <p className="text-xs sm:text-sm text-[#9C94B8] leading-relaxed font-medium">
                Official student programming and technology society of CSVTU
                UTD. Driving collaborative technical excellence, open-source
                innovation, and next-gen engineering leadership.
              </p>
            </div>

            {/* Prominent CSVTU University Affiliation Card */}
            <div className="flex flex-col gap-2 font-mono">
              <div className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-xl bg-[#12111A] border-2 border-[#7C3AED]/40 hover:border-[#7C3AED] transition-all shadow-[4px_4px_0px_#7C3AED]">
                <div className="p-2 bg-[#1A1729] rounded-lg border border-white/10 shrink-0">
                  <Image
                    src="/csvtu-logo.png"
                    alt="CSVTU Emblem"
                    width={56}
                    height={56}
                    className="object-contain filter drop-shadow-[0_0_8px_rgba(124,58,237,0.3)]"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-white text-xs font-black tracking-wide uppercase">
                      CSVTU RECOGNIZED
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#7C3AED]/20 text-[#C4B5FD] font-bold">
                      OFFICIAL
                    </span>
                  </div>
                  <span className="text-[11px] text-[#9C94B8] font-medium leading-snug pt-0.5">
                    Chhattisgarh Swami Vivekanand Technical University UTD Campus
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: QUICK NAVIGATION (Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono text-xs font-black uppercase tracking-wider text-[#A78BFA] border-b border-[#7C3AED]/30 pb-2">
              QUICK NAVIGATION
            </h4>
            <nav className="grid grid-cols-2 gap-y-2.5 gap-x-3">
              {quickLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-1.5 text-xs font-bold text-[#9C94B8] hover:text-white transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#7C3AED] group-hover:translate-x-1 transition-transform" />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* COLUMN 3: DIRECT CONTACT DESK (Span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono text-xs font-black uppercase tracking-wider text-[#A78BFA] border-b border-[#7C3AED]/30 pb-2">
              DIRECT CONTACT DESK
            </h4>
            <div className="space-y-3 font-mono text-xs">
              {/* Phone Row */}
             
                 

              {/* Email Row */}
              <div className="bg-[#12111A] p-3 rounded-xl border border-white/10 flex items-center justify-between gap-2 group hover:border-[#7C3AED] transition-all">
                <a
                  href={`mailto:${PRIMARY_EMAIL}`}
                  className="flex items-center gap-2 font-bold text-white group-hover:text-[#C4B5FD] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#C4B5FD] shrink-0" />
                  <span className="truncate">{PRIMARY_EMAIL}</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  title="Copy Email Address"
                  className="p-1.5 rounded-lg bg-[#1A1729] border border-white/10 hover:bg-[#7C3AED] text-[#C4B5FD] hover:text-white transition-all cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Official CSVTU Domain Mails */}
              <div className="pt-1 space-y-1.5 text-[11px] text-[#9C94B8]">
                <a
                  href="mailto:programmers.paradise.utd@csvtu.ac.in"
                  className="flex items-center gap-2 hover:text-white transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7C3AED]" />
                  <span className="truncate">programmers.paradise.utd@csvtu.ac.in</span>
                </a>
               
              </div>
            </div>
          </div>

          {/* COLUMN 4: CAMPUS LOCATION & SOCIALS (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-mono text-xs font-black uppercase tracking-wider text-[#A78BFA] border-b border-[#7C3AED]/30 pb-2">
              CAMPUS DESK
            </h4>
            <p className="text-xs text-[#9C94B8] leading-relaxed font-medium">
              Newai, P.O.-Newai, District- Durg (Chhattisgarh), PIN-491107,
              India.
            </p>

            {/* Social Buttons */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://www.youtube.com/channel/UCXMxHf-C-SUBRj3pLYnMLlg"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border-2 border-red-500/60 rounded-xl text-red-400 hover:bg-red-600 hover:text-white transition-all shadow-[3px_3px_0px_#EF4444]"
                aria-label="YouTube Channel"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/programmers.paradise.csvtu/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-xl text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all shadow-[3px_3px_0px_#7C3AED]"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/programmers-paradise-csvtu/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-xl text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all shadow-[3px_3px_0px_#7C3AED]"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Programmers-Paradise"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-xl text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all shadow-[3px_3px_0px_#7C3AED]"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://maps.app.goo.gl/i7Dr1RQv35NxNLzu7"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-xl text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all shadow-[3px_3px_0px_#7C3AED]"
                aria-label="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* 3. FOOTER BOTTOM COPYRIGHT BAR */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#9C94B8] pt-2">
          <div className="flex items-center gap-3">
            
            <p className="font-bold uppercase tracking-wider text-center sm:text-left">
              © 2026 PROGPARA TECHNICAL SOCIETY — CSVTU UTD
            </p>
          </div>

          <div className="flex items-center gap-4 font-bold text-[11px] uppercase">
            <span className="text-[#A78BFA] flex items-center gap-2">
              <Image
                src="/csvtu-logo.png"
                alt="CSVTU"
                width={18}
                height={18}
                className="object-contain"
              />
              CSVTU UTD TECHNICAL COUNCIL
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-white">
              BUILT WITH{" "}
              <Heart className="w-3.5 h-3.5 text-[#EC4899] fill-[#EC4899]" /> BY
              PPTS DEVS
            </span>
          </div>
        </div>
      </div>

      {/* Hidden Secret Watermark */}
      <span
        className="absolute bottom-2 right-6 font-mono font-black text-[#A78BFA]/[0.18] text-[10px] pointer-events-none select-none tracking-widest z-0"
        aria-hidden="true"
      >
        AK
      </span>
    </footer>
  );
}

export default Footer;
