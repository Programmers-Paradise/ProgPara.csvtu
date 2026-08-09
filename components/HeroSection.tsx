"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { WrenchIcon, GearIcon, CodeBracketsIcon, CircuitNodeIcon } from "@/components/Icons";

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
          <div className="font-mono text-xs tracking-widest text-[#C4B5FD] uppercase font-bold mb-4 flex items-center gap-2 bg-[#1A1729] border border-[#7C3AED]/40 px-3.5 py-1 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.2)]">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
            <CircuitNodeIcon className="w-4 h-4 text-[#A78BFA]" />
            <span>PPTS_SYSTEM_NODE // ONLINE</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-[#F5F3FF] leading-[0.95] tracking-tight uppercase mb-6 font-sans">
            PProgrammers <br />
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
              href="#footer"
              className="inline-flex items-center justify-center gap-2.5 bg-[#1A1729] text-[#F5F3FF] px-8 py-4 rounded-xl font-mono text-xs font-black tracking-widest uppercase hover:bg-[#231F38] hover:border-[#C4B5FD] transition-all shadow-md border border-[#7C3AED]/40"
            >
              <span>Join Society</span>
              <Sparkles className="w-4 h-4 text-[#A78BFA]" />
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="order-1 lg:order-2 lg:col-span-5 relative min-h-[380px] lg:min-h-[600px] flex flex-col items-center justify-center p-8 sm:p-12 z-20">
          
          {/* Central Logo Box */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="relative w-full max-w-[380px] aspect-[16/10] flex flex-col justify-center items-center border border-[#7C3AED]/40 bg-[#161424]/80 backdrop-blur-xl rounded-2xl shadow-[0_0_40px_rgba(124,58,237,0.3)] group transition-transform duration-500"
          >
            {/* Wrench & Gear Motifs */}
            <div className="absolute top-4 left-4 flex items-center gap-2 text-[#A78BFA] opacity-70">
              <GearIcon className="w-5 h-5 animate-spin-slow" />
              <WrenchIcon className="w-4 h-4" />
            </div>

            <div className="flex items-center gap-2 mb-1">
              <CodeBracketsIcon className="w-8 h-8 text-[#A78BFA] drop-shadow-[0_0_10px_rgba(167,139,250,0.6)]" />
              <span className="text-4xl sm:text-5xl font-black text-[#F5F3FF] tracking-tighter font-mono">
                &lt;P/&gt;
              </span>
            </div>

            <span className="text-5xl sm:text-7xl font-black text-purple-gradient leading-none tracking-tighter select-none font-sans drop-shadow-[0_0_20px_rgba(124,58,237,0.4)]">
              PPTS
            </span>

            <div className="absolute -bottom-1 -right-1 w-20 h-3 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-sm shadow-[0_0_12px_rgba(167,139,250,0.6)]" />
            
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
