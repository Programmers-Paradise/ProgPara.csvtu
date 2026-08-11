"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { CodeBracketsIcon } from "@/components/Icons";
import Image from "next/image";

interface NavbarProps {
  activeSection?: string;
}

export function Navbar({ activeSection: externalActiveSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalActiveSection, setInternalActiveSection] = useState("home");

  const activeSection = externalActiveSection || internalActiveSection;

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Team", href: "#team" },
    { label: "Clubs", href: "#clubs" },
    { label: "Projects", href: "#projects" },
    { label: "About Us", href: "#about" },
    { label: "Events", href: "#events" },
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
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.1 }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [externalActiveSection]);

  return (
    <header className="sticky top-0 z-50 w-full flex justify-center pt-0 px-2 sm:px-4 pointer-events-none">
      <div className="relative w-full max-w-[1400px] flex flex-col items-center pointer-events-auto">
        <nav className="bg-black h-[60px] sm:h-[65px] px-6 sm:px-12 md:px-20 rounded-b-[40px] sm:rounded-b-[80px] flex items-center justify-between gap-8 shadow-2xl border-t-0 border border-white/10 transition-all duration-300">
          {/* Brand logo tag inside nav */}
          <a
            href="#home"
            className="flex items-center gap-2.5 font-mono text-xs font-black tracking-widest text-[#7C3AED] bg-white/10 px-3.5 py-1.5 rounded-lg hover:text-white transition-colors"
          >
            <Image src="/ppts.png" alt="PPTS Logo" width={24} height={24} className="w-6 h-6 object-contain" />
            <span>PROGPARA//</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 lg:gap-10 list-none m-0 p-0">
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`text-sm lg:text-base font-medium transition-colors duration-200 hover:text-gray-300 ${
                      isActive ? "text-white font-bold underline underline-offset-4 decoration-[#7C3AED]" : "text-gray-200"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X className="w-6 h-6 text-[#7C3AED]" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Nav Dropdown */}
        {mobileOpen && (
          <div className="md:hidden absolute top-[70px] bg-black/95 backdrop-blur-xl border border-white/15 rounded-3xl p-6 w-[90%] max-w-[360px] flex flex-col items-center gap-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-4 duration-200">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-white text-base font-medium hover:text-[#7C3AED] transition-colors py-1 w-full text-center"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
