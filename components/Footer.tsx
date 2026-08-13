"use client";

import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import {
  InstagramIcon,
  LinkedinIcon,
  GithubIcon,
} from "@/components/Icons";
import Image from "next/image";
import { DoodleTape } from "@/components/DoodleIllustrations";

export function Footer() {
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
      className="relative w-full bg-[#0A0A0F] border-t-2 border-[#7C3AED]/30 py-10 overflow-hidden z-10"
    >
      {/* Subtle circuit background overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none bg-repeat bg-center"
        style={{
          backgroundImage: "url('/circuit_bg.svg')",
          backgroundSize: "200px 200px",
        }}
      />

      <div className="relative z-10 w-[96%] max-w-[1300px] mx-auto px-4 sm:px-6">
        {/* Streamlined 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b-2 border-[#7C3AED]/20">
          {/* Brand Info */}
          <div className="flex flex-col gap-3 relative">
            <DoodleTape className="absolute -top-4 -left-2" />
            <div className="sticker-tag w-fit mt-2">
              <Image src="/ppts.png" alt="PPTS Logo" width={18} height={18} className="object-contain" />
              <span>PROGPARA // CSVTU</span>
            </div>
            <h3 className="text-xl font-black uppercase text-[#F5F3FF] tracking-tight font-sans">
              Programmers Paradise
            </h3>
            <p className="text-xs text-[#9C94B8] leading-relaxed font-medium">
              Official programming & technology society of CSVTU UTD. Driving
              collaborative technical excellence and engineering innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-[#A78BFA] mb-3">
              Quick Navigation
            </h4>
            <nav className="grid grid-cols-2 gap-y-2 gap-x-2">
              {quickLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-1.5 text-xs font-bold text-[#9C94B8] hover:text-[#C4B5FD] transition-colors"
                >
                  <ArrowRight className="w-3 h-3 text-[#7C3AED] group-hover:translate-x-1 transition-transform" />
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-[#A78BFA] mb-3">
              Contact & Support
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href="tel:+917983957734"
                className="group flex items-center gap-2 font-bold text-[#F5F3FF] hover:text-[#C4B5FD] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#A78BFA] shrink-0" />
                <span>+91 79839 57734</span>
              </a>

              <a
                href="mailto:akshagr10@gmail.com"
                className="group flex items-center gap-2 font-bold text-[#F5F3FF] hover:text-[#C4B5FD] transition-colors truncate"
              >
                <Mail className="w-3.5 h-3.5 text-[#C4B5FD] shrink-0" />
                <span className="truncate">akshagr10@gmail.com</span>
              </a>

              <a
                href="mailto:ppts.csvtu@gmail.com"
                className="group flex items-center gap-2 font-bold text-[#F5F3FF] hover:text-[#C4B5FD] transition-colors truncate"
              >
                <Mail className="w-3.5 h-3.5 text-[#A78BFA] shrink-0" />
                <span className="truncate">ppts.csvtu@gmail.com</span>
              </a>

              <a
                href="mailto:ppts@csvtu.ac.in"
                className="group flex items-center gap-2 font-bold text-[#F5F3FF] hover:text-[#C4B5FD] transition-colors truncate"
              >
                <Mail className="w-3.5 h-3.5 text-[#7C6FE0] shrink-0" />
                <span className="truncate">ppts@csvtu.ac.in</span>
              </a>
            </div>
          </div>

          {/* Campus Location & Socials */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-[#A78BFA]">
              Campus Location
            </h4>
            <p className="text-xs text-[#9C94B8] leading-relaxed font-medium">
              Newai, P.O.-Newai, District- Durg (Chhattisgarh), PIN-491107,
              India.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://www.instagram.com/progpara_csvtu/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-xl text-[#C4B5FD] hover:scale-110 hover:border-[#C4B5FD] transition-all shadow-[2px_2px_0px_#7C3AED]"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=ProgPara%20Technical%20Society"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-xl text-[#C4B5FD] hover:scale-110 hover:border-[#C4B5FD] transition-all shadow-[2px_2px_0px_#7C3AED]"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/ProgPara-CSVTU"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-xl text-[#C4B5FD] hover:scale-110 hover:border-[#C4B5FD] transition-all shadow-[2px_2px_0px_#7C3AED]"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://maps.google.com/?q=CSVTU+Bhilai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-[#12111A] border-2 border-[#7C3AED]/40 rounded-xl text-[#C4B5FD] hover:scale-110 hover:border-[#C4B5FD] transition-all shadow-[2px_2px_0px_#7C3AED]"
                aria-label="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact Footer Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-mono text-[10px] text-[#9C94B8] uppercase tracking-wider font-bold">
            © 2026 PROGPARA TECHNICAL SOCIETY — CSVTU UTD
          </p>
          <p className="font-mono text-[10px] text-[#A78BFA] uppercase tracking-wider font-black">
            CSVTU RAMASWAMY TECHNICAL COUNCIL
          </p>
        </div>
      </div>
    </footer>
  );
}
