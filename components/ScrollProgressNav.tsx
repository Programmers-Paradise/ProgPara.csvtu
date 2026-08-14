"use client";

import { useEffect, useRef } from "react";

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "team", label: "Team" },
  { id: "clubs", label: "Clubs" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "events", label: "Events" },
  { id: "videos", label: "Videos" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

interface ScrollProgressNavProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
}

export function ScrollProgressNav({ activeSection, setActiveSection }: ScrollProgressNavProps) {
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Ultra-Smooth Continuous Scroll Progress Tracking (requestAnimationFrame + native CSS scroll timeline)
  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0 && progressBarRef.current) {
        const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress(); // Initial execution

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // Intersection Observer for Active Section Detection
  useEffect(() => {
    const sectionElements = NAV_SECTIONS.map((sec) => document.getElementById(sec.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0.1,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [setActiveSection]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -70; // offset for fixed header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Fixed Continuous Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3.5px] bg-[#12111A] z-[100] pointer-events-none"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full bg-gradient-to-r from-[#7C3AED] via-[#C4B5FD] to-[#7C3AED] shadow-[0_0_12px_rgba(167,139,250,0.9)] origin-center will-change-transform scroll-progress-fill"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Embedded CSS for Native Compositor Scroll-Driven Animations where supported */}
      <style jsx global>{`
        @keyframes grow-scroll-progress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @supports (animation-timeline: scroll()) {
          .scroll-progress-fill {
            animation: grow-scroll-progress auto linear !important;
            animation-timeline: scroll() !important;
          }
        }
      `}</style>

      {/* Vertical Dot Navigation (Floating on right side for desktop viewports) */}
      <aside
        aria-label="Scroll wayfinding section navigation"
        className="fixed right-5 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-3.5 z-40 bg-[#12111A]/85 backdrop-blur-md p-3 rounded-full border border-[#7C3AED]/40 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
      >
        {NAV_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => scrollToSection(e, sec.id)}
              className="group relative flex items-center justify-center p-1"
              aria-label={`Scroll to ${sec.label} section`}
            >
              {/* Dot */}
              <span
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#A78BFA] scale-125 shadow-[0_0_12px_rgba(167,139,250,0.9)] ring-2 ring-[#7C3AED]"
                    : "bg-[#7C3AED]/40 hover:bg-[#A78BFA]/70 hover:scale-110"
                }`}
              />

              {/* Hover Tooltip Label */}
              <span className="absolute right-8 px-2.5 py-1 bg-[#1A1729] text-[#F5F3FF] border border-[#7C3AED]/50 rounded-lg text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
                {sec.label}
              </span>
            </a>
          );
        })}
      </aside>
    </>
  );
}
