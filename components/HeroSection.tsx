"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import {
  AIRobotMascot,
  CartoonLaptopCode,
  CyberShieldLock,
  RoboticArmIllustration,
  DoodleArrow,
  DoodleSparkle,
  DoodleTape,
} from "@/components/DoodleIllustrations";

export function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / 35;
      const y = (e.clientY - innerHeight / 2) / 35;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative w-full flex justify-center bg-transparent py-2 sm:py-4 my-1 sm:my-2 overflow-hidden">
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 w-[98%] max-w-[1400px] card-glow rounded-2xl sm:rounded-3xl overflow-hidden z-10 border-2 border-[#7C3AED]/40 shadow-[0_0_50px_rgba(124,58,237,0.3)] p-4 sm:p-10 lg:p-14">
        
        {/* Background Circuit Grid Texture */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none bg-repeat bg-center"
          style={{ backgroundImage: "url('/circuit_bg.svg')", backgroundSize: "220px 220px" }}
        />

        {/* Floating Background Doodle Sparkles */}
        <div className="absolute top-8 left-12 pointer-events-none opacity-80 animate-pulse">
          <DoodleSparkle size={32} color="#C4B5FD" />
        </div>
        <div className="absolute bottom-12 right-1/2 pointer-events-none opacity-60 animate-bounce">
          <DoodleSparkle size={24} color="#A78BFA" />
        </div>

        {/* Left Column: Expressive Typography & CTAs */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start justify-center relative z-20">
          
          {/* Status Badge & Doodle Label */}
          <div className="flex flex-wrap items-center gap-3 mb-4 sm:mb-6">
            <div className="sticker-tag">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA] animate-ping" />
              <Image src="/ppts.png" alt="PPTS" width={18} height={18} className="object-contain" />
              <span>OFFICIAL STUDENT CHAPTER</span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#C4B5FD] bg-[#1A1729] px-3 py-1 rounded-full border border-[#7C3AED]/40">
              <span>PROGRAMMERS&apos; PARADISE // CSVTU UTD</span>
            </div>
          </div>

          {/* Expressive Large Typography Composition */}
          <div className="relative mb-4 sm:mb-6">
            {/* Doodle Tape Sticker on Top */}
            <DoodleTape className="absolute -top-4 -left-4 z-10 hidden sm:block" />

            <h1 className="text-3xl sm:text-6xl lg:text-8xl font-black text-[#F5F3FF] leading-[0.92] tracking-tight uppercase font-sans select-none">
              Programmers&apos; <br />
              <span className="text-purple-gradient relative inline-block">
                Paradise.
                <span className="absolute bottom-1 left-0 right-0 h-2.5 sm:h-3 bg-[#7C3AED]/30 rounded-full -z-10" />
              </span>
            </h1>
          </div>

          {/* Subtitle Paragraph */}
          <p className="text-sm sm:text-lg text-[#9C94B8] font-medium leading-relaxed max-w-[560px] mb-6 sm:mb-8">
            Programmers&apos; Paradise Technical Society (PPTS) is an illustrated, living engineering world at CSVTU UTD. We build high-performance web systems, autonomous robotics, AI chatbots, and real campus solutions together.
          </p>

          {/* Interactive CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto relative z-30">
            <a
              href="#projects"
              className="btn-glow px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl font-mono text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2.5 shadow-lg group cursor-pointer"
            >
              <span>EXPLORE PROJECTS</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl bg-[#1A1729] text-[#F5F3FF] font-mono text-xs font-black tracking-widest uppercase hover:bg-[#231F38] hover:border-[#C4B5FD] transition-all shadow-md border-2 border-[#7C3AED]/50 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>JOIN SOCIETY</span>
              <Sparkles className="w-4 h-4 text-[#A78BFA] animate-pulse" />
            </a>
          </div>

          {/* Decorative Arrow Doodle guiding user */}
          <div className="hidden sm:flex items-center gap-2 mt-8 text-[#A78BFA] font-mono text-xs font-bold uppercase tracking-wider opacity-80">
            <DoodleArrow size={45} color="#A78BFA" className="transform -rotate-12" />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>

        {/* Right Column: Cartoon Illustrated Scene with Mouse Parallax */}
        <div className="order-1 lg:order-2 lg:col-span-5 relative min-h-[250px] sm:min-h-[380px] lg:min-h-[580px] flex items-center justify-center z-20">
          
          {/* Layered Cartoon Composition */}
          <motion.div
            animate={{ x: mousePos.x, y: mousePos.y }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="relative w-full max-w-[280px] sm:max-w-[440px] h-[250px] sm:h-[460px] flex items-center justify-center"
          >
            {/* Central Animated Cartoon Box featuring Official PPTS Logo & Mascot */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 1.5 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="cartoon-box p-4 sm:p-8 flex flex-col justify-center items-center relative z-20 bg-[#161424]/95 backdrop-blur-xl max-w-[240px] sm:max-w-[340px] w-full shadow-[0_15px_40px_rgba(124,58,237,0.4)] group"
            >
              {/* Tape Sticker */}
              <DoodleTape className="absolute -top-3 right-4 sm:right-8" />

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

            {/* Orbiting Cartoon Technical Objects */}

            {/* 1. Cartoon Laptop floating top left */}
            <motion.div
              animate={{ x: -mousePos.x * 1.5, y: -mousePos.y * 1.5 }}
              className="absolute -top-6 -left-6 z-30 pointer-events-none animate-float-slow hidden sm:block"
            >
              <CartoonLaptopCode size={130} />
            </motion.div>

            {/* 2. Cartoon AI Robot Mascot floating top right */}
            <motion.div
              animate={{ x: mousePos.x * 1.2, y: -mousePos.y * 1.2 }}
              className="absolute -top-4 -right-4 sm:-top-8 sm:-right-8 z-30 pointer-events-none animate-float-medium"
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
              animate={{ x: -mousePos.x * 1.8, y: mousePos.y * 1.8 }}
              className="absolute -bottom-6 -left-8 z-30 pointer-events-none animate-wiggle hidden sm:block"
            >
              <CyberShieldLock size={100} />
            </motion.div>

            {/* 4. Cartoon Robotic Arm floating bottom right */}
            <motion.div
              animate={{ x: mousePos.x * 1.4, y: mousePos.y * 1.4 }}
              className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-6 z-30 pointer-events-none animate-float-slow"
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

      {/* Subtle Hidden Watermark */}
      <span
        className="absolute bottom-3 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-10"
        aria-hidden="true"
      >
        AK
      </span>
    </section>
  );
}
