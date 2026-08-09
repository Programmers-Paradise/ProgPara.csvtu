"use client";

import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { InstagramIcon, LinkedinIcon, GithubIcon, CodeBracketsIcon } from "@/components/Icons";

export function Footer() {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Events", href: "#events" },
    { label: "Project", href: "#projects" },
    { label: "Team", href: "#team" },
    { label: "About us", href: "#about" },
    { label: "Gallery", href: "#gallery" },
  ];

  return (
    <footer id="footer" className="relative w-full bg-[#0A0A0F] border-t border-[#7C3AED]/20 pt-16 pb-8 overflow-hidden z-10">
      {/* Circuit background overlay */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none bg-repeat bg-center"
        style={{ backgroundImage: "url('/circuit_bg.svg')", backgroundSize: "240px 240px" }}
      />

      <div className="relative z-10 w-[98%] max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Header Badge */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] text-white px-3.5 py-1.5 rounded-xl font-mono text-[10px] font-black uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(124,58,237,0.4)]">
            <CodeBracketsIcon className="w-3.5 h-3.5" />
            <span>SYSTEM_ACCESS: EXTERNAL_COMMUNICATION</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none text-[#F5F3FF]">
            INITIATE <br />
            <span className="text-purple-gradient">CONNECTION_</span>
          </h2>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16 pb-12 border-b border-[#7C3AED]/20">
          
          {/* Address */}
          <div>
            <h3 className="text-xl font-black uppercase text-[#F5F3FF] mb-2">Address</h3>
            <div className="w-10 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-6 rounded-full" />
            <p className="text-base font-semibold leading-relaxed text-[#9C94B8]">
              CSVTU UTD Campus, <br />
              New AIIMS Hospital Road, <br />
              Bhilai, Chhattisgarh — 490006
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-black uppercase text-[#F5F3FF] mb-2">Quick</h3>
            <div className="w-10 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-6 rounded-full" />
            <nav className="grid grid-cols-2 gap-y-3 gap-x-4">
              {quickLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#9C94B8] hover:text-[#C4B5FD] transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-[#9C94B8]/40 group-hover:text-[#A78BFA] transition-colors" />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-black uppercase text-[#F5F3FF] mb-2">Contact</h3>
            <div className="w-10 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-6 rounded-full" />
            <div className="space-y-3">
              <a
                href="tel:+917983957734"
                className="group flex items-center gap-3 text-sm font-black text-[#F5F3FF] hover:text-[#C4B5FD] transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0 text-[#A78BFA] group-hover:text-[#C4B5FD] transition-colors" />
                <span>+91 79839 57734</span>
              </a>

              <a
                href="mailto:ppts.csvtu@gmail.com"
                className="group flex items-center gap-3 text-sm font-black text-[#F5F3FF] hover:text-[#C4B5FD] transition-colors break-all"
              >
                <Mail className="w-4 h-4 flex-shrink-0 text-[#A78BFA] group-hover:text-[#C4B5FD] transition-colors" />
                <span>ppts.csvtu@gmail.com</span>
              </a>

              <a
                href="mailto:ppts@csvtu.ac.in"
                className="group flex items-center gap-3 text-sm font-black text-[#F5F3FF] hover:text-[#C4B5FD] transition-colors break-all"
              >
                <Mail className="w-4 h-4 flex-shrink-0 text-[#7C6FE0] group-hover:text-[#C4B5FD] transition-colors" />
                <span>ppts@csvtu.ac.in</span>
              </a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xl font-black uppercase text-[#F5F3FF] mb-2">Connect</h3>
            <div className="w-10 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-6 rounded-full" />
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/progpara_csvtu/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border border-[#7C3AED]/40 rounded-xl text-[#C4B5FD] hover:scale-110 hover:border-[#C4B5FD] shadow-sm transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=ProgPara%20Technical%20Society"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border border-[#7C3AED]/40 rounded-xl text-[#C4B5FD] hover:scale-110 hover:border-[#C4B5FD] shadow-sm transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/ProgPara-CSVTU"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border border-[#7C3AED]/40 rounded-xl text-[#C4B5FD] hover:scale-110 hover:border-[#C4B5FD] shadow-sm transition-all"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://maps.google.com/?q=CSVTU+Bhilai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#12111A] border border-[#7C3AED]/40 rounded-xl text-[#C4B5FD] hover:scale-110 hover:border-[#C4B5FD] shadow-sm transition-all"
                aria-label="Google Maps"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Animated Watermark Banner */}
        <div className="w-full text-center py-4 overflow-hidden">
          <h4 className="text-4xl sm:text-7xl lg:text-[9rem] font-black uppercase tracking-widest bg-gradient-to-r from-[#A78BFA]/40 via-[#7C6FE0]/80 to-[#A78BFA]/40 bg-clip-text text-transparent animate-pulse select-none leading-none">
            PROGPARA TECH <span className="text-[#A78BFA] animate-ping inline-block">|</span>
          </h4>
          <p className="font-mono text-[10px] sm:text-xs text-[#9C94B8]/60 tracking-widest uppercase mt-4">
            © 2026 PROGPARA TECHNICAL SOCIETY — CSVTU UTD. ALL RIGHTS RESERVED.
          </p>
        </div>

      </div>
    </footer>
  );
}
