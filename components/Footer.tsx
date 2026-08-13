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
import {
  InstagramIcon,
  LinkedinIcon,
  GithubIcon,
} from "@/components/Icons";
import Image from "next/image";
import {
  DoodleTape,
  DoodleSparkle,
  GitTreeOpenSource,
} from "@/components/DoodleIllustrations";

export function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const PRIMARY_EMAIL = "akshagr10@gmail.com";
  const PRIMARY_PHONE = "+91 79839 57734";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PRIMARY_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PRIMARY_PHONE);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 3000);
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
    { label: "Gallery", href: "#gallery" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <footer
      id="footer"
      className="relative w-full bg-[#0A0A0F] border-t-2 border-[#7C3AED]/40 pt-16 pb-12 overflow-hidden z-10 text-left"
    >
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-[#7C3AED]/15 via-[#8B5CF6]/10 to-[#EC4899]/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Cyber Dot-Grid Texture Overlay */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#7C3AED_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* 1. TOP CONTINUOUS MARQUEE STATUS BANNER */}
      <div className="w-full bg-[#12111A] border-y border-[#7C3AED]/40 py-2.5 mb-14 overflow-hidden shadow-inner">
        <div className="flex items-center justify-between max-w-[1400px] mx-auto px-4 sm:px-8 font-mono text-xs text-[#C4B5FD]">
          <div className="flex items-center gap-3 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-white uppercase tracking-wider">
              PPTS SYSTEM STATUS: ONLINE & ACTIVE
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 font-bold text-[11px]">
            <span>📍 CSVTU UTD MAIN CAMPUS</span>
            <span>✦</span>
            <span>⚡ 1500+ COMMUNITY MEMBERS</span>
            <span>✦</span>
            <span>🚀 24H CONTINUOUS INTEGRATION</span>
          </div>

          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#7C3AED] text-white font-bold hover:bg-[#6D28D9] transition-all cursor-pointer shadow"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 space-y-12">
        {/* 2. MAIN 4-COLUMN FOOTER GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b-2 border-[#7C3AED]/20 relative">
          <GitTreeOpenSource size={90} className="absolute -top-12 -right-4 pointer-events-none opacity-30 z-0 hidden lg:block" />

          {/* COLUMN 1: BRAND IDENTITY & PITCH (Span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 relative">
            <DoodleTape className="absolute -top-5 left-4 z-20" />

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1729] border-2 border-[#7C3AED] shadow-[3px_3px_0px_#7C3AED]">
                <Image
                  src="/ppts.png"
                  alt="PPTS Logo"
                  width={20}
                  height={20}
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
                Official student programming and technology society of CSVTU UTD. Driving collaborative technical excellence, open-source innovation, and next-gen engineering leadership.
              </p>
            </div>

            {/* Society Badges */}
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#A78BFA] font-bold">
              <span className="px-2.5 py-1 rounded-md bg-[#1A1729] border border-white/10">
                CSVTU RECOGNIZED
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#1A1729] border border-white/10">
                EST. 2020
              </span>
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
              <div className="bg-[#12111A] p-3 rounded-xl border border-white/10 flex items-center justify-between gap-2 group hover:border-[#7C3AED] transition-all">
                <a
                  href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 font-bold text-white group-hover:text-[#C4B5FD] transition-colors truncate"
                >
                  <Phone className="w-4 h-4 text-[#A78BFA] shrink-0" />
                  <span className="truncate">{PRIMARY_PHONE}</span>
                </a>
                <button
                  onClick={handleCopyPhone}
                  title="Copy Phone Number"
                  className="p-1.5 rounded-lg bg-[#1A1729] border border-white/10 hover:bg-[#7C3AED] text-[#C4B5FD] hover:text-white transition-all cursor-pointer shrink-0"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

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
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Official CSVTU Domain Mails */}
              <div className="pt-1 space-y-1.5 text-[11px] text-[#9C94B8]">
                <a
                  href="mailto:ppts.csvtu@gmail.com"
                  className="flex items-center gap-2 hover:text-white transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7C3AED]" />
                  <span className="truncate">ppts.csvtu@gmail.com</span>
                </a>
                <a
                  href="mailto:ppts@csvtu.ac.in"
                  className="flex items-center gap-2 hover:text-white transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7C6FE0]" />
                  <span className="truncate">ppts@csvtu.ac.in</span>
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
              Newai, P.O.-Newai, District- Durg (Chhattisgarh), PIN-491107, India.
            </p>

            {/* Social Buttons */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://www.instagram.com/progpara_csvtu/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-xl text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all shadow-[3px_3px_0px_#7C3AED]"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=ProgPara%20Technical%20Society"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-xl text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all shadow-[3px_3px_0px_#7C3AED]"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/ProgPara-CSVTU"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-xl text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all shadow-[3px_3px_0px_#7C3AED]"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://maps.google.com/?q=CSVTU+Bhilai"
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
          <p className="font-bold uppercase tracking-wider text-center sm:text-left">
            © 2026 PROGPARA TECHNICAL SOCIETY — CSVTU UTD
          </p>

          <div className="flex items-center gap-4 font-bold text-[11px] uppercase">
            <span className="text-[#A78BFA]">CSVTU Technical COUNCIL</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-white">
              BUILT WITH <Heart className="w-3.5 h-3.5 text-[#EC4899] fill-[#EC4899]" /> BY PPTS DEVS
            </span>
          </div>
        </div>
      </div>

      {/* Hidden Secret Watermark */}
      <span className="absolute bottom-2 right-6 font-mono font-black text-[#A78BFA]/[0.18] text-[10px] pointer-events-none select-none tracking-widest z-0" aria-hidden="true">
        AK
      </span>
    </footer>
  );
}

export default Footer;
