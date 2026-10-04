"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, Compass, ShieldAlert } from "lucide-react";
import Image from "next/image";
import galleryJson from "@/data/gallery.json";
import {
  AIRobotMascot,
  CartoonLaptopCode,
  CyberShieldLock,
  RoboticArmIllustration,
  DoodleArrow,
  DoodleSparkle,
  DoodleTape,
} from "@/components/DoodleIllustrations";
import { BorderBeam } from "@/components/BorderBeam";

interface HeroSectionProps {
  isLoaderFinished?: boolean;
}

export function HeroSection({ isLoaderFinished = true }: HeroSectionProps) {
  // Normalized mouse coordinates from -1 to +1
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorHeroPos, setCursorHeroPos] = useState({ x: 200, y: 200 });
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showDeptInitial, setShowDeptInitial] = useState(true);
  const [isHoveredDept, setIsHoveredDept] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);

  // Slideshow sequence: starts with default theme (PPTS Logo + typography), followed by gallery images
  const slideshowItems = [
    {
      type: "theme" as const,
      title: "PPTS TECHNICAL SOCIETY",
      category: "OFFICIAL",
    },
    ...galleryJson.map((item) => ({
      type: "image" as const,
      image: item.image,
      title: item.title || item.category || "PPTS Event",
      category: item.category || "GALLERY",
    })),
  ];

  useEffect(() => {
    if (!isLoaderFinished) {
      setCurrentSlideIndex(0);
      return;
    }

    // The first slide (PPTS Logo) displays for 2000ms after loader exit,
    // allowing the user to immediately witness the slideshow transition before scrolling!
    const delay = currentSlideIndex === 0 ? 2000 : 3200;

    const timer = setTimeout(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slideshowItems.length);
    }, delay);

    return () => clearTimeout(timer);
  }, [isLoaderFinished, currentSlideIndex, slideshowItems.length]);

  useEffect(() => {
    if (isLoaderFinished) {
      const timer = setTimeout(() => {
        setShowDeptInitial(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isLoaderFinished]);

  const showDept = showDeptInitial || isHoveredDept;

  // Preload all gallery slideshow images into browser cache immediately on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      slideshowItems.forEach((item) => {
        if (item.type === "image" && item.image) {
          const img = new window.Image();
          img.src = item.image;
        }
      });
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Calculate normalized position relative to center of screen (-1 to +1)
      const normX = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const normY = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      setMousePos({ x: normX, y: normY });

      // Track cursor position inside hero container if bounded
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setCursorHeroPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Fixed Vertical Side Tab pinned to left edge of viewport with Solid Black Shadow & Proximity Glow */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 hidden md:flex items-center gap-2 bg-[#161424]/95 text-[#C4B5FD] border-y-2 border-r-2 border-[#7C3AED] shadow-[6px_6px_0px_#0A0A0F] px-2.5 py-6 rounded-r-2xl font-mono text-[10px] font-black uppercase tracking-widest cursor-pointer hover:bg-[#7C3AED] hover:text-white hover:shadow-[2px_2px_0px_#0A0A0F] hover:shadow-[0_0_35px_rgba(167,139,250,0.85)] transition-all select-none group">
        <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA] animate-ping" />
        <span className="[writing-mode:vertical-rl] rotate-180 flex items-center gap-2">
          PROGPARA // TECH SOCIETY // CASE #2026-PPTS
        </span>
      </div>

      <section
        id="home"
        className="relative w-full flex justify-center bg-transparent py-3 sm:py-6 my-1 sm:my-3 overflow-hidden"
      >
        {/* Main 3D Card Frame (Positioned with Spatial Layer Hierarchy z-20) */}
        <div
          ref={heroRef}
          onMouseEnter={() => setIsHeroHovered(true)}
          onMouseLeave={() => setIsHeroHovered(false)}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 w-[98%] max-w-[1400px] card-glow rounded-2xl sm:rounded-3xl overflow-hidden z-20 border-2 border-[#7C3AED]/50 p-5 sm:p-10 lg:p-14 min-h-[580px]"
        >
          {/* Moving Neon Light Trace Beam */}
          <BorderBeam size={260} duration={6} colorFrom="#06B6D4" colorTo="#8B5CF6" />
          {/* Layer 0: Background Circuit Grid Texture (Base Surface Layer z-0) */}
          <motion.div
            animate={{
              x: -mousePos.x * 20,
              y: -mousePos.y * 20,
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="absolute inset-0 opacity-15 pointer-events-none bg-repeat bg-center z-0"
            style={{
              backgroundImage: "url('/circuit_bg.svg')",
              backgroundSize: "220px 220px",
            }}
          />

          {/* Layer 1: Ambient Atmospheric Glow (Layer z-10 - Drifting background spotlight) */}
          <motion.div
            animate={{
              x: mousePos.x * 40,
              y: mousePos.y * 30 + scrollY * 0.05,
            }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="absolute -top-32 -left-32 w-[600px] h-[600px] sm:w-[850px] sm:h-[850px] rounded-full pointer-events-none z-10 blur-3xl opacity-75"
            style={{
              background:
                "radial-gradient(circle at 35% 45%, rgba(124, 58, 237, 0.45), rgba(167, 139, 250, 0.25) 45%, transparent 75%)",
            }}
          />

          {/* Layer 1.5: Front Shadow Projection Layer (Layer z-15) */}
          <div className="absolute inset-0 pointer-events-none z-15 shadow-[inset_0_0_80px_rgba(10,10,15,0.8)]" />

          {/* Floating Background Doodle Sparkles (Layer z-20) */}
          <div className="absolute top-8 left-12 pointer-events-none opacity-80 animate-pulse z-20">
            <DoodleSparkle size={32} color="#C4B5FD" />
          </div>
          <div className="absolute bottom-12 right-1/2 pointer-events-none opacity-60 animate-bounce z-20">
            <DoodleSparkle size={24} color="#A78BFA" />
          </div>

          {/* Left Column: Overlapping HUD Composition & Typography (Layer z-30) */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start justify-center relative z-30 pt-6 sm:pt-4">
            {/* Overlapping HUD Coordinates Box & Case Tag (Mid-Ground Parallax Layer z-35) */}
            <motion.div
              animate={{
                x: mousePos.x * 45,
                y: mousePos.y * 35 - scrollY * 0.08,
              }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="relative z-35 mb-2 sm:mb-4 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              {/* Overlapping HUD Coordinate Widget with Solid Black Offset Shadow & Cursor Spotlight Glow */}
              <div className="cartoon-box px-3 py-1.5 sm:px-4 sm:py-2 flex items-center gap-2 text-[10px] sm:text-xs font-mono font-black text-[#C4B5FD] bg-[#161424]/95 shadow-[6px_6px_0px_#0A0A0F] rotate-[-1.5deg] border-2 border-[#7C3AED] hover:shadow-[2px_2px_0px_#0A0A0F] hover:shadow-[0_0_35px_rgba(167,139,250,0.85)] hover:border-[#C4B5FD] transition-all cursor-pointer">
                <Compass
                  className="w-3.5 h-3.5 text-[#A78BFA] animate-spin"
                  style={{ animationDuration: "12s" }}
                />
                <span>LAT 21.1926° N // LON 81.3012° E // SEC-NODE 07</span>
              </div>

              {/* Status Tag Badge with Solid Black Offset Shadow */}
              <div className="sticker-tag rotate-[1.5deg]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA] animate-ping" />
                <Image
                  src="/ppts.png"
                  alt="PPTS"
                  width={18}
                  height={18}
                  className="object-contain"
                />
                <span>OFFICIAL STUDENT CHAPTER</span>
              </div>
            </motion.div>

            {/* Headline Composition with Chromatic Aberration Glitch (Foreground Parallax Layer z-30) */}
            <motion.div
              animate={{
                x: mousePos.x * 18,
                y: mousePos.y * 15,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="relative mb-4 sm:mb-6 z-30 cursor-pointer"
              onMouseEnter={() => setIsHoveredDept(true)}
              onMouseLeave={() => setIsHoveredDept(false)}
              onClick={() => setIsHoveredDept(!isHoveredDept)}
            >
              {/* Doodle Tape Sticker */}
              <DoodleTape className="absolute -top-5 -left-5 z-40 hidden sm:block rotate-[-6deg]" />

              <AnimatePresence mode="wait">
                {showDept ? (
                  <motion.div
                    key="dept-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-4 sm:gap-6 lg:gap-8"
                  >
                    <Image
                      src="/csvtu-logo.png"
                      alt="CSVTU Logo"
                      width={180}
                      height={180}
                      className="object-contain drop-shadow-[0_0_15px_rgba(167,139,250,0.6)] w-[90px] sm:w-[130px] lg:w-[160px] h-auto shrink-0"
                    />
                    <div className="flex flex-col justify-center items-start">
                      <span className="text-xl sm:text-3xl lg:text-4xl font-black text-[#E2E8F0] leading-[1.1] tracking-tight uppercase font-sans select-none drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
                        Department of
                      </span>
                      <span className="text-2xl sm:text-4xl lg:text-[3.5rem] font-black text-purple-gradient uppercase font-sans select-none drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] leading-[1.1] tracking-tighter py-1">
                        Computer Science <span className="whitespace-nowrap">& Engg</span>
                      </span>
                      <span className="text-xl sm:text-3xl lg:text-4xl font-black text-[#E2E8F0] leading-[1.1] tracking-tight uppercase font-sans select-none drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
                        CSVTU UTD
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="ppts-title"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h1 className="text-3xl sm:text-6xl lg:text-8xl font-black text-[#F5F3FF] leading-[0.92] tracking-tight uppercase font-sans select-none drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)]">
                      Programmers&apos; <br />
                      <span
                        className="text-purple-gradient relative inline-block animate-glitch"
                        data-text="Paradise."
                      >
                        Paradise.
                        <span className="absolute bottom-1 left-0 right-0 h-2.5 sm:h-3.5 bg-[#7C3AED]/35 rounded-full -z-10" />
                      </span>
                    </h1>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Subtitle Paragraph */}
            <motion.p
              animate={{
                x: mousePos.x * 12,
                y: mousePos.y * 10,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="text-sm sm:text-lg text-[#9C94B8] font-medium leading-relaxed max-w-[560px] mb-6 sm:mb-8 z-30"
            >
              Programmers&apos; Paradise Technical Society (PPTS) is an
              illustrated, living engineering world at CSVTU UTD. We build
              high-performance web systems, autonomous robotics, AI chatbots,
              and real campus solutions together.
            </motion.p>

            {/* Interactive CTAs (Layer z-40) */}
            <motion.div
              animate={{
                x: mousePos.x * 22,
                y: mousePos.y * 18,
              }}
              transition={{ type: "spring", stiffness: 130, damping: 18 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto relative z-40"
            >
              <a
                href="#projects"
                className="btn-glow px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl font-mono text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2.5 shadow-[5px_5px_0px_#0A0A0F] group cursor-pointer"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl bg-[#1A1729] text-[#F5F3FF] font-mono text-xs font-black tracking-widest uppercase hover:bg-[#231F38] hover:border-[#C4B5FD] hover:shadow-[2px_2px_0px_#0A0A0F] hover:shadow-[0_0_35px_rgba(167,139,250,0.7)] transition-all shadow-[6px_6px_0px_#0A0A0F] border-2 border-[#7C3AED] flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>JOIN SOCIETY</span>
                <Sparkles className="w-4 h-4 text-[#A78BFA] animate-pulse" />
              </a>
            </motion.div>

            {/* Decorative Arrow Doodle guiding user */}
            <div className="hidden sm:flex items-center gap-2 mt-8 text-[#A78BFA] font-mono text-xs font-bold uppercase tracking-wider opacity-80 z-30">
              <DoodleArrow
                size={45}
                color="#A78BFA"
                className="transform -rotate-12"
              />
              <span>SCROLL TO EXPLORE</span>
            </div>
          </div>

          {/* Right Column: Cartoon Illustrated Scene & Floating Evidence Photo Card (Layer z-30) */}
          <div className="order-1 lg:order-2 lg:col-span-5 relative min-h-[280px] sm:min-h-[420px] lg:min-h-[580px] flex items-center justify-center z-30">
            {/* Main Central Cartoon Mascot Container (Layer z-30) */}
            <motion.div
              animate={{
                x: mousePos.x * 35,
                y: mousePos.y * 28 + scrollY * 0.05,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="relative w-full max-w-[280px] sm:max-w-[440px] h-[260px] sm:h-[460px] flex items-center justify-center"
            >
              {/* Central Animated Cartoon Box with Solid Black 3D Offset Shadow & Gallery Slideshow */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: 1.5 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="cartoon-box p-3 sm:p-5 flex flex-col justify-between items-center relative z-30 bg-[#161424]/95 backdrop-blur-xl max-w-[240px] sm:max-w-[340px] w-full min-h-[230px] sm:min-h-[300px] shadow-[8px_8px_0px_#0A0A0F,0_15px_45px_rgba(124,58,237,0.5)] group cursor-pointer overflow-hidden"
              >
                {/* Tape Sticker */}
                <DoodleTape className="absolute -top-3 right-4 sm:right-8 z-20" />

                {/* Slideshow Content Container with Fade In/Out Transitions */}
                <div className="w-full flex-1 flex flex-col items-center justify-center relative min-h-[190px] sm:min-h-[250px]">
                  <AnimatePresence mode="wait">
                    {slideshowItems[currentSlideIndex].type === "theme" ? (
                      <motion.div
                        key="theme-slide"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="w-full flex flex-col items-center justify-center py-2"
                      >
                        {/* Official PPTS Emblem */}
                        <div className="relative my-1 sm:my-2 p-2 sm:p-3 flex items-center justify-center">
                          <div className="absolute inset-0 bg-[#7C3AED]/30 rounded-full blur-2xl animate-pulse" />
                          <Image
                            src="/ppts-3.png"
                            alt="Programmers Paradise Technical Society (PPTS) Logo"
                            width={200}
                            height={200}
                            priority
                            className="relative z-10 w-24 sm:w-44 h-auto object-contain drop-shadow-[0_0_30px_rgba(167,139,250,0.7)] group-hover:rotate-2 transition-transform duration-500"
                          />
                        </div>

                        {/* Logo Typography Tag */}
                        <div className="flex flex-col items-center mt-1 sm:mt-2 z-10">
                          <span className="text-xl sm:text-3xl font-black text-purple-gradient leading-none tracking-wider font-sans drop-shadow-[0_0_15px_rgba(124,58,237,0.5)]">
                            PPTS
                          </span>
                          <span className="font-mono text-[8px] sm:text-[10px] tracking-widest text-[#C4B5FD] uppercase font-bold mt-1 text-center">
                            CSVTU UTD TECHNICAL SOCIETY
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`image-slide-${currentSlideIndex}`}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="w-full flex flex-col items-center justify-center h-full"
                      >
                        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border-2 border-[#7C3AED]/70 shadow-[0_0_20px_rgba(124,58,237,0.4)] bg-[#1A1729]">
                          {/* Animated Shimmer Background Placeholder during image fetch */}
                          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1729] via-[#231F38] to-[#1A1729] animate-pulse" />

                          <Image
                            src={slideshowItems[currentSlideIndex].image!}
                            alt={
                              slideshowItems[currentSlideIndex].title ||
                              "PPTS Gallery"
                            }
                            fill
                            priority={currentSlideIndex <= 3}
                            sizes="(max-width: 640px) 240px, 340px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105 relative z-0"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/90 via-transparent to-transparent" />

                          <div className="absolute bottom-1.5 inset-x-2 flex items-center justify-between z-10 gap-1">
                            <span className="font-mono text-[8px] sm:text-[9px] font-bold text-[#F5F3FF] truncate max-w-[70%] bg-[#161424]/90 px-2 py-0.5 rounded border border-[#7C3AED]/50">
                              {slideshowItems[currentSlideIndex].title}
                            </span>
                            <span className="font-mono text-[7px] sm:text-[8px] font-bold text-[#C4B5FD] bg-[#7C3AED]/50 px-1.5 py-0.5 rounded uppercase tracking-wider whitespace-nowrap">
                              {slideshowItems[currentSlideIndex].category}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Slideshow Progress Dots Indicator */}
                <div className="flex items-center gap-1.5 mt-3 z-20">
                  {slideshowItems.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentSlideIndex(idx);
                      }}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentSlideIndex === idx
                          ? "w-5 bg-[#A78BFA] shadow-[0_0_8px_#A78BFA]"
                          : "w-1.5 bg-[#7C3AED]/40 hover:bg-[#C4B5FD]"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Orbiting Cartoon Technical Objects */}

              {/* 1. Cartoon Laptop floating top left */}
              <motion.div
                animate={{ x: -mousePos.x * 50, y: -mousePos.y * 40 }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}
                className="absolute -top-6 -left-6 z-35 pointer-events-none animate-float-slow hidden sm:block"
              >
                <CartoonLaptopCode size={130} />
              </motion.div>

              {/* 2. Cartoon AI Robot Mascot floating top right */}
              <motion.div
                animate={{ x: mousePos.x * 45, y: -mousePos.y * 35 }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}
                className="absolute -top-4 -right-4 sm:-top-8 sm:-right-8 z-35 pointer-events-none animate-float-medium"
              >
                <div className="sm:hidden">
                  <AIRobotMascot size={70} />
                </div>
                <div className="hidden sm:block">
                  <AIRobotMascot size={110} />
                </div>
              </motion.div>

              {/* 3. Cartoon Cyber Shield floating bottom left */}
              <motion.div
                animate={{ x: -mousePos.x * 60, y: mousePos.y * 45 }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}
                className="absolute -bottom-6 -left-8 z-35 pointer-events-none animate-wiggle hidden sm:block"
              >
                <CyberShieldLock size={100} />
              </motion.div>

              {/* 4. Cartoon Robotic Arm floating bottom right */}
              <motion.div
                animate={{ x: mousePos.x * 48, y: mousePos.y * 40 }}
                transition={{ type: "spring", stiffness: 110, damping: 18 }}
                className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-6 z-35 pointer-events-none animate-float-slow"
              >
                <div className="sm:hidden">
                  <RoboticArmIllustration size={65} />
                </div>
                <div className="hidden sm:block">
                  <RoboticArmIllustration size={100} />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <span
          className="absolute bottom-3 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-10"
          aria-hidden="true"
        >
          AK
        </span>
      </section>
    </>
  );
}
