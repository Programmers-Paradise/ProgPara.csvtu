"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { WrenchIcon, GearIcon, CodeBracketsIcon, CircuitNodeIcon } from "@/components/Icons";
import Image from "next/image";

export function HeroSection() {
  return (
    <section id="home" className="relative w-full flex justify-center bg-transparent py-4 my-2">
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-0 w-[98%] max-w-[1400px] card-glow rounded-3xl overflow-hidden z-10 border border-[#7C3AED]/40 shadow-[0_0_50px_rgba(124,58,237,0.25)]">
        
        {/* Background circuit grid texture overlay */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none bg-repeat bg-center"
          style={{ backgroundImage: "url('/circuit_bg.svg')", backgroundSize: "240px 240px" }}
        />

        {/* Left Column */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start justify-center p-8 sm:p-12 lg:p-16 border-t border-[#7C3AED]/20 lg:border-t-0 lg:border-r border-[#7C3AED]/20 relative z-20">
          
          {/* Status Badge */}
          <div className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase font-bold mb-4 flex items-center gap-2.5 bg-[#1A1729] border border-[#7C3AED]/40 px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.2)]">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
            <Image src="/ppts.png" alt="PPTS" width={20} height={20} className="w-5 h-5 object-contain" />
            <span>PPTS_SYSTEM_NODE // ONLINE</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-[#F5F3FF] leading-[0.95] tracking-tight uppercase mb-6 font-sans">
            Programmers<br />
            <span className="text-purple-gradient">Paradise</span> <br />
            Technical Society_
          </h1>

          {/* Lavender Gradient Accent Bar */}
          <div className="w-28 h-2 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-8 rounded-full shadow-[0_0_15px_rgba(167,139,250,0.5)]" />

          {/* Subtitle Paragraph */}
          <p className="text-base sm:text-lg text-[#9C94B8] font-medium leading-relaxed max-w-[580px] mb-10">
            Programmers Paradise Technical Society (PPTS) is the official programming and technology society of CSVTU University Teaching Department. We foster innovation, hands-on engineering, software development, and collaborative technical excellence across the campus.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 btn-glow px-8 py-4 rounded-xl font-mono text-xs font-black tracking-widest uppercase border border-[#A78BFA]/40 shadow-lg"
            >
              <span>@progpara_csvtu</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 bg-[#1A1729] text-[#F5F3FF] px-8 py-4 rounded-xl font-mono text-xs font-black tracking-widest uppercase hover:bg-[#231F38] hover:border-[#C4B5FD] transition-all shadow-md border border-[#7C3AED]/40"
            >
              <span>Join Society</span>
              <Sparkles className="w-4 h-4 text-[#A78BFA]" />
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="order-1 lg:order-2 lg:col-span-5 relative min-h-[380px] lg:min-h-[600px] flex flex-col items-center justify-center p-8 sm:p-12 z-20">
          
          {/* Central Logo Box featuring ppts.png */}
          <motion.div
            whileHover={{ scale: 1.04, rotate: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative w-full max-w-[400px] p-8 flex flex-col justify-center items-center border border-[#7C3AED]/50 bg-[#161424]/90 backdrop-blur-xl rounded-3xl shadow-[0_0_50px_rgba(124,58,237,0.35)] group transition-all duration-500 overflow-hidden"
          >
            {/* Wrench & Gear Motifs */}
            <div className="absolute top-4 left-4 flex items-center gap-2 text-[#A78BFA] opacity-70">
              <GearIcon className="w-5 h-5 animate-spin-slow" />
              <WrenchIcon className="w-4 h-4" />
            </div>

            <div className="absolute top-4 right-4 flex items-center gap-1 font-mono text-[10px] text-[#A78BFA]/80 bg-[#7C3AED]/10 px-2.5 py-1 rounded-full border border-[#7C3AED]/30">
              <CodeBracketsIcon className="w-3.5 h-3.5 text-[#A78BFA]" />
              <span>OFFICIAL LOGO</span>
            </div>

            {/* PPTS Image Display */}
            <div className="relative my-4 p-4 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/30 to-[#A78BFA]/20 rounded-full blur-2xl animate-pulse" />
              <Image
                src="/favicon.ico"
                alt="Programmers Paradise Technical Society (PPTS) Logo"
                width={220}
                height={220}
                priority
                className="relative z-10 w-36 sm:w-44 h-auto object-contain drop-shadow-[0_0_30px_rgba(167,139,250,0.65)] group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Typography Label */}
            <div className="flex flex-col items-center mt-2 z-10">
              <span className="text-2xl sm:text-3xl font-black text-purple-gradient leading-none tracking-wider select-none font-sans drop-shadow-[0_0_20px_rgba(124,58,237,0.4)]">
                PPTS
              </span>
              <span className="font-mono text-[11px] tracking-widest text-[#C4B5FD] uppercase font-semibold mt-1">
                CSVTU UTD TECHNICAL SOCIETY
              </span>
            </div>

            <div className="absolute -bottom-1 -right-1 w-24 h-3 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-sm shadow-[0_0_15px_rgba(167,139,250,0.7)]" />
            
            {/* Ambient inner aura */}
            <div className="absolute inset-0 bg-[#7C53F6]/10 blur-3xl rounded-full pointer-events-none" />
          </motion.div>

          {/* Bottom Right Label */}
          <div className="lg:absolute lg:bottom-12 w-full text-center lg:text-right px-4 mt-8 lg:mt-0">
            <div className="font-mono text-xs tracking-widest text-[#A78BFA] font-bold uppercase mb-1 flex items-center justify-center lg:justify-end gap-2">
              <WrenchIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
              <span>STATUS: SYSTEM_ACTIVE</span>
            </div>
            <div className="font-mono text-xs tracking-wider text-[#9C94B8] font-bold uppercase">
              CSVTU UTD TECHNICAL SOCIETY
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

