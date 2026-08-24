"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DoodleTape } from "@/components/DoodleIllustrations";

interface NavbarProps {
  activeSection?: string;
}

/**
 * Custom Animated Hamburger Icon with Smooth Morphing 3-Bar Transitions
 */
function AnimatedHamburger({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="w-5 h-5 flex flex-col justify-center items-center gap-[4px] relative">
      <motion.span
        animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="w-5 h-[2.5px] bg-[#C4B5FD] rounded-full origin-center block shadow-[0_0_8px_#A78BFA]"
      />
      <motion.span
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
        className="w-5 h-[2.5px] bg-[#A78BFA] rounded-full block"
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="w-5 h-[2.5px] bg-[#C4B5FD] rounded-full origin-center block shadow-[0_0_8px_#A78BFA]"
      />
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
          className={`w-full h-[64px] sm:h-[70px] px-3 sm:px-6 xl:px-10 rounded-2xl sm:rounded-3xl flex items-center justify-between gap-3 xl:gap-4 border-2 transition-all duration-500 ${
            scrolled
              ? "bg-[#0E0D16]/98 backdrop-blur-2xl shadow-[0_12px_45px_rgba(0,0,0,0.85),0_0_30px_rgba(124,58,237,0.4)] border-[#7C3AED]/70 scale-[0.99]"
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

          {/* Animated Mobile Hamburger Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden text-white p-2.5 sm:p-3 rounded-xl bg-[#1A1729] border border-[#7C3AED]/50 hover:bg-[#7C3AED] hover:border-[#A78BFA] transition-all cursor-pointer shadow-[3px_3px_0px_#7C3AED] active:translate-y-0.5"
            aria-label="Toggle Navigation Menu"
            title="Toggle Navigation"
          >
            <AnimatedHamburger isOpen={mobileOpen} />
          </button>

          <span
            className="absolute top-1 right-4 font-mono font-black text-[#A78BFA]/[0.12] text-[8px] pointer-events-none select-none tracking-widest hidden sm:inline-block"
            aria-hidden="true"
          >
            AK
          </span>
        </nav>

        {/* Animated Mobile Nav Dropdown Drawer & Backdrop */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* Dimmed Backdrop Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 xl:hidden"
              />

              {/* Mobile Drawer Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: -15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -15 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="xl:hidden fixed top-[80px] left-1/2 -translate-x-1/2 bg-[#12111A]/98 backdrop-blur-2xl border-2 border-[#7C3AED] rounded-3xl p-5 sm:p-6 w-[92%] max-w-[380px] flex flex-col items-center gap-2 shadow-[0_15px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(124,58,237,0.4)] z-50 overflow-hidden"
              >
                <DoodleTape className="absolute -top-3 right-8" />

                {/* Mobile Drawer Header with Explicit Close Button */}
                <div className="w-full flex items-center justify-between border-b border-[#7C3AED]/30 pb-3 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
                    <span className="font-mono text-[11px] font-black text-[#C4B5FD] uppercase tracking-wider">
                      NAVIGATION MENU
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] font-bold text-[#7C3AED] uppercase bg-[#7C3AED]/20 px-2 py-0.5 rounded border border-[#7C3AED]/40 hidden sm:inline-block">
                      PROGPARA
                    </span>
                    {/* Explicit Close Button */}
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="p-1.5 rounded-lg bg-[#1A1729] text-[#C4B5FD] hover:text-white hover:bg-[#7C3AED] border border-[#7C3AED]/40 transition-colors cursor-pointer flex items-center justify-center"
                      aria-label="Close Navigation Menu"
                      title="Close Menu"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Nav Items List with Staggered Fade-In */}
                <div className="w-full flex flex-col gap-1 max-h-[60vh] overflow-y-auto pr-1">
                  {navItems.map((item, idx) => {
                    const sectionId = item.href.substring(1);
                    const isActive = activeSection === sectionId;

                    return (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.03, duration: 0.2 }}
                        onClick={() => setMobileOpen(false)}
                        className={`text-sm font-extrabold uppercase tracking-wider py-2.5 px-4 rounded-xl flex items-center justify-between transition-all ${
                          isActive
                            ? "bg-[#7C3AED] text-white shadow-[0_0_15px_rgba(124,58,237,0.6)] font-black"
                            : "text-[#F5F3FF] hover:text-[#A78BFA] hover:bg-[#1A1729]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        )}
                      </motion.a>
                    );
                  })}
                </div>

                {/* Mobile CTA Button */}
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.03 + 0.08 }}
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full mt-3 btn-glow py-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>JOIN PPTS</span>
                  <Sparkles className="w-4 h-4 text-white animate-pulse" />
                </motion.a>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
