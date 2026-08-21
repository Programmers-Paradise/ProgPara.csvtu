"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { DoodleSparkle } from "@/components/DoodleIllustrations";

interface NavbarProps {
  activeSection?: string;
}

export function Navbar({ activeSection: externalActiveSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalActiveSection, setInternalActiveSection] = useState("home");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const activeSection = externalActiveSection || internalActiveSection;

  const navItems = [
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

  useEffect(() => {
    if (externalActiveSection) return;

    const sections = navItems.map((item) => item.href.substring(1));
    const sectionElements = sections
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInternalActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.1 },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [externalActiveSection]);

  return (
    <header className="sticky top-0 z-50 w-full flex justify-center pt-2 px-3 sm:px-6 pointer-events-none">
      <div className="relative w-full max-w-[1400px] flex flex-col items-center pointer-events-auto">
        <nav className="bg-[#12111A]/95 backdrop-blur-xl h-[64px] sm:h-[70px] px-4 sm:px-8 md:px-10 rounded-2xl sm:rounded-3xl flex items-center justify-between gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.7),0_0_20px_rgba(124,58,237,0.25)] border-2 border-[#7C3AED]/40 transition-all duration-300">
          {/* Cartoon Logo / Mascot Brand Left */}
          <a
            href="#home"
            className="flex items-center gap-3 font-mono text-xs font-black tracking-widest text-[#F5F3FF] bg-[#1A1729] px-3.5 py-2 rounded-xl border border-[#7C3AED]/50 hover:border-[#A78BFA] hover:scale-105 transition-all shadow-[2px_2px_0px_#7C3AED]"
          >
            <div className="relative w-7 h-7 flex items-center justify-center bg-[#7C3AED] rounded-lg shadow-inner">
              <Image
                src="/ppts.png"
                alt="PPTS Logo"
                width={22}
                height={22}
                className="object-contain"
              />
            </div>
            <span className="hidden sm:inline-block font-sans font-black text-sm text-purple-gradient">
              PPTS
              <span className="text-[#A78BFA] text-xs font-mono">//CSVTU</span>
            </span>
          </a>

          {/* Desktop links with doodle hover micro-interactions */}
          <ul className="hidden md:flex items-center gap-5 lg:gap-7 list-none m-0 p-0">
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              const isHovered = hoveredNav === item.label;

              return (
                <li key={item.label} className="relative">
                  <a
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.label)}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`relative text-xs lg:text-sm font-extrabold tracking-wide uppercase transition-all duration-200 py-1.5 px-2 flex items-center gap-1 ${
                      isActive
                        ? "text-[#F5F3FF]"
                        : "text-[#9C94B8] hover:text-[#F5F3FF]"
                    }`}
                  >
                    <span>{item.label}</span>

                    {/* Active / Hover Cartoon Underline */}
                    {(isActive || isHovered) && (
                      <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#A78BFA] rounded-full shadow-[0_0_8px_rgba(167,139,250,0.8)] animate-pulse" />
                    )}

                    {/* Pop-up Doodle Sparkle on Hover */}
                    {isHovered && (
                      <span className="absolute -top-3 -right-2 text-[#C4B5FD] animate-bounce">
                        ✦
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="btn-glow px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>JOIN PPTS</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2.5 rounded-xl bg-[#1A1729] border border-[#7C3AED]/40 hover:bg-[#7C3AED] transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-[#C4B5FD]" />
            ) : (
              <Menu className="w-5 h-5 text-[#C4B5FD]" />
            )}
          </button>

          <span
            className="absolute top-1 right-4 font-mono font-black text-[#A78BFA]/[0.12] text-[8px] pointer-events-none select-none tracking-widest hidden sm:inline-block"
            aria-hidden="true"
          >
            AK
          </span>
        </nav>

        {/* Mobile Nav Dropdown */}
        {mobileOpen && (
          <div className="md:hidden absolute top-[80px] bg-[#12111A]/98 backdrop-blur-2xl border-2 border-[#7C3AED]/50 rounded-3xl p-6 w-[92%] max-w-[380px] flex flex-col items-center gap-3 shadow-[0_12px_40px_rgba(0,0,0,0.9)] z-50 animate-in fade-in slide-in-from-top-4 duration-200">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-[#F5F3FF] text-sm font-extrabold uppercase tracking-wider hover:text-[#A78BFA] transition-colors py-2.5 w-full text-center border-b border-[#7C3AED]/20 last:border-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full mt-2 btn-glow py-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider text-center flex items-center justify-center gap-2"
            >
              <span>JOIN PPTS</span>
              <Sparkles className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
