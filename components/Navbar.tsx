"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  activeSection?: string;
}

/**
 * Custom Animated Toggle Icon:
 * Morphs smoothly between 3-bar hamburger lines and a glowing `</>` code symbol!
 */
function AnimatedCodingIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="w-6 h-6 flex items-center justify-center relative select-none">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="hamburger"
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="flex flex-col justify-center items-center gap-[4px] w-5 h-5"
          >
            <span className="w-5 h-[2.5px] bg-[#C4B5FD] rounded-full block shadow-[0_0_8px_#A78BFA]" />
            <span className="w-5 h-[2.5px] bg-[#A78BFA] rounded-full block" />
            <span className="w-5 h-[2.5px] bg-[#C4B5FD] rounded-full block shadow-[0_0_8px_#A78BFA]" />
          </motion.div>
        ) : (
          <motion.div
            key="codesign"
            initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="flex items-center justify-center text-[#A78BFA] font-black text-sm font-mono tracking-tighter drop-shadow-[0_0_10px_rgba(167,139,250,0.9)]"
          >
            &lt;/&gt;
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar({ activeSection: externalActiveSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalActiveSection, setInternalActiveSection] = useState("home");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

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

  // Scroll threshold detection for Navbar glassmorphism elevation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for active section tracking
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
  }, [externalActiveSection, navItems]);

  return (
    <header className="sticky top-0 z-50 w-full flex justify-center pt-2 px-3 sm:px-6 pointer-events-none">
      <div className="relative w-full max-w-[1400px] flex flex-col items-center pointer-events-auto">
        <nav
          className={`w-full h-[64px] sm:h-[70px] px-3 sm:px-6 xl:px-10 rounded-2xl sm:rounded-3xl flex items-center justify-between gap-3 xl:gap-4 border-2 transition-all duration-300 ${
            scrolled || mobileOpen
              ? "bg-[#0E0D16]/98 backdrop-blur-2xl shadow-[0_12px_45px_rgba(0,0,0,0.85),0_0_30px_rgba(124,58,237,0.4)] border-[#7C3AED]/70"
              : "bg-[#12111A]/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.7),0_0_20px_rgba(124,58,237,0.25)] border-[#7C3AED]/40"
          }`}
        >
          {/* Cartoon Logo / Mascot Brand Left */}
          <a
            href="#home"
            className="flex items-center gap-3 font-mono text-xs font-black tracking-widest text-[#F5F3FF] bg-[#1A1729] px-3 sm:px-3.5 py-2 rounded-xl border border-[#7C3AED]/50 hover:border-[#A78BFA] hover:scale-105 transition-all shadow-[2px_2px_0px_#7C3AED] shrink-0"
          >
            <div className="relative w-7 h-7 flex items-center justify-center bg-[#7C3AED] rounded-lg shadow-inner shrink-0">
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
          <ul className="hidden xl:flex items-center gap-3 lg:gap-4 xl:gap-6 list-none m-0 p-0 shrink-0">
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
                    className={`relative text-[11px] lg:text-xs xl:text-sm font-extrabold tracking-wide uppercase transition-all duration-200 py-1.5 px-1.5 lg:px-2 flex items-center gap-1 whitespace-nowrap ${
                      isActive
                        ? "text-[#F5F3FF]"
                        : "text-[#9C94B8] hover:text-[#F5F3FF]"
                    }`}
                  >
                    <span>{item.label}</span>

                    {/* Active / Hover Cartoon Underline */}
                    {(isActive || isHovered) && (
                      <motion.span
                        layoutId="activeNav"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#A78BFA] rounded-full shadow-[0_0_10px_rgba(167,139,250,0.9)]"
                      />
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
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="btn-glow px-4 xl:px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md group whitespace-nowrap"
            >
              <span>JOIN PPTS</span>
              <ArrowUpRight className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Animated Mobile/Tablet Toggle Button with Morphing Coding Icon */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden text-white px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#1A1729] border border-[#7C3AED]/60 hover:bg-[#7C3AED] hover:border-[#A78BFA] transition-all cursor-pointer shadow-[3px_3px_0px_#7C3AED] active:translate-y-0.5 flex items-center gap-2"
            aria-label="Toggle Navigation Menu"
            title="Toggle Navigation"
          >
            <AnimatedCodingIcon isOpen={mobileOpen} />
            <span className="font-mono text-[10px] font-black uppercase text-[#C4B5FD]">
              {mobileOpen ? "CLOSE" : "MENU"}
            </span>
          </button>

          <span
            className="absolute top-1 right-4 font-mono font-black text-[#A78BFA]/[0.12] text-[8px] pointer-events-none select-none tracking-widest hidden sm:inline-block"
            aria-hidden="true"
          >
            AK
          </span>
        </nav>

        {/* Absolute Floating Menu Overlay for Mobile (Does NOT push Hero section down) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0, scaleY: 0.95 }}
              animate={{ height: "auto", opacity: 1, scaleY: 1 }}
              exit={{ height: 0, opacity: 0, scaleY: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="xl:hidden absolute top-full left-0 right-0 mt-2 bg-[#0E0D16]/98 backdrop-blur-2xl border-2 border-[#7C3AED]/70 rounded-3xl p-4 sm:p-6 flex flex-col gap-1.5 shadow-[0_15px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(124,58,237,0.4)] z-50 overflow-hidden origin-top"
            >
              <div className="flex items-center justify-between pb-2 mb-1 border-b border-white/10 font-mono text-[10px] text-[#A78BFA]">
                <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-ping" />
                  NAVIGATION MATRIX // &lt;/&gt;
                </span>
                <span className="text-[#C4B5FD] font-mono font-extrabold uppercase bg-[#7C3AED]/20 px-2 py-0.5 rounded border border-[#7C3AED]/40">
                  PROGPARA
                </span>
              </div>

              {navItems.map((item, idx) => {
                const sectionId = item.href.substring(1);
                const isActive = activeSection === sectionId;

                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.025, duration: 0.18 }}
                    onClick={() => setMobileOpen(false)}
                    className={`text-xs sm:text-sm font-extrabold uppercase tracking-wider py-2.5 px-4 rounded-xl flex items-center justify-between transition-all ${
                      isActive
                        ? "bg-[#7C3AED] text-white shadow-[0_0_15px_rgba(124,58,237,0.6)] font-black"
                        : "text-[#F5F3FF] hover:text-[#A78BFA] hover:bg-[#1A1729]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] font-mono text-[#A78BFA] font-bold">
                        0{idx + 1}.
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    )}
                  </motion.a>
                );
              })}

              <motion.a
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.025 + 0.04 }}
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="w-full mt-2.5 btn-glow py-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg"
              >
                <span>JOIN PPTS</span>
                <Sparkles className="w-4 h-4 text-white animate-pulse" />
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

