"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar, ArrowRight, CheckCircle2, Radio, Clock, Sparkles } from "lucide-react";
import { DoodleTape, DoodleSparkle, DoodleArrow } from "@/components/DoodleIllustrations";

export function EventsSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Dynamic countdown timer calculations
  const [timeLeft, setTimeLeft] = useState({
    days: 42,
    hours: 14,
    minutes: 36,
    seconds: 20,
  });

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    }
  };

  return (
    <section id="events" className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 py-8 sm:py-20 border-t-2 border-[#7C3AED]/30 overflow-x-clip relative">
      {/* Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-8 sm:mb-16">
        {/* Left text */}
        <div className="lg:col-span-8 relative">
          <div className="sticker-tag mb-3 sm:mb-4">
            <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-pulse text-[#A78BFA]" />
            <span>ILLUSTRATED EVENT WALL // YEAR_2026</span>
          </div>

          <h2 className="text-2.5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.88] text-[#F5F3FF] mb-4 sm:mb-6 font-sans">
            EVENTS <br />
            <span className="text-purple-gradient">ORGANIZED</span>
          </h2>

          <p className="text-xs sm:text-lg text-[#9C94B8] font-medium leading-relaxed max-w-2xl bg-[#12111A] p-3.5 sm:p-5 rounded-2xl border-2 border-[#7C3AED]/40 shadow-[3px_3px_0px_#7C3AED]">
            Scheduled technical symposiums, hackathons, and software engineering deep-dives illustrated as mini posters in our society world.
          </p>

          <div className="absolute top-0 right-10 hidden md:block">
            <DoodleSparkle size={36} color="#A78BFA" />
          </div>
        </div>

        {/* Right Live Countdown Widget Frame */}
        <div className="lg:col-span-4">
          <motion.div
            whileHover={{ scale: 1.03, rotate: 1 }}
            className="cartoon-box p-4 sm:p-8 relative overflow-hidden shadow-[4px_4px_0px_#7C3AED] sm:shadow-[6px_6px_0px_#7C3AED]"
          >
            <DoodleTape className="absolute -top-3 right-6 hidden sm:block" />

            {/* macOS Window Dots */}
            <div className="flex gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-[#A78BFA] font-black uppercase tracking-widest flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#C4B5FD]" /> LIVE COUNTDOWN
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA] animate-ping" />
            </div>

            <h4 className="text-base sm:text-lg font-black uppercase text-[#F5F3FF] mb-3 tracking-tight">
              HACK-CSVTU 2026 REGISTRATION
            </h4>

            {/* Countdown Numbers Grid */}
            <div className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center my-3 sm:my-4 font-mono">
              <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-1.5 sm:p-2.5 rounded-xl shadow-inner">
                <span className="text-lg sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                  {String(timeLeft.days).padStart(2, "0")}
                </span>
                <span className="block text-[8px] sm:text-[9px] text-[#9C94B8] uppercase font-bold">DAYS</span>
              </div>
              <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-1.5 sm:p-2.5 rounded-xl shadow-inner">
                <span className="text-lg sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="block text-[8px] sm:text-[9px] text-[#9C94B8] uppercase font-bold">HRS</span>
              </div>
              <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-1.5 sm:p-2.5 rounded-xl shadow-inner">
                <span className="text-lg sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="block text-[8px] sm:text-[9px] text-[#9C94B8] uppercase font-bold">MINS</span>
              </div>
              <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-1.5 sm:p-2.5 rounded-xl shadow-inner">
                <span className="text-lg sm:text-2xl font-black text-[#A78BFA] drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
                <span className="block text-[8px] sm:text-[9px] text-[#9C94B8] uppercase font-bold">SECS</span>
              </div>
            </div>

            <a
              href="#contact"
              className="mt-2 w-full py-2.5 sm:py-3.5 btn-glow rounded-xl font-mono text-[11px] sm:text-xs font-black uppercase tracking-widest text-center block shadow-md cursor-pointer"
            >
              REGISTER FOR HACKATHON
            </a>
          </motion.div>
        </div>
      </div>

      {/* Timeline Section with Scroll-driven Flowing Line & Pop-up Cards */}
      <div ref={timelineRef} className="relative max-w-4xl mx-auto mb-10 sm:mb-24">
        {/* Static Background Line Track */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1.5 sm:w-2 bg-[#1A1729] -translate-x-1/2 z-0 rounded-full" />
        
        {/* Flowing Illuminated Progress Line */}
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1.5 sm:w-2 bg-gradient-to-b from-[#A78BFA] via-[#7C6FE0] to-[#C4B5FD] -translate-x-1/2 z-0 shadow-[0_0_20px_rgba(167,139,250,0.9)] rounded-full"
        />

        {/* Event 1 - Pop Left */}
        <motion.div
          initial={{ opacity: 0, x: -20, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
          className="relative flex flex-col sm:flex-row items-center justify-between mb-8 sm:mb-16 z-10 pl-8 sm:pl-0"
        >
          <div className="w-full sm:w-[45%] mb-4 sm:mb-0">
            <motion.div
              whileHover={{ y: -6, rotate: 0.5 }}
              className="cartoon-box p-4 sm:p-8 relative shadow-[3px_3px_0px_#7C3AED] sm:shadow-[4px_4px_0px_#7C3AED]"
            >
              <DoodleTape className="absolute -top-3 left-6 hidden sm:block" />

              {/* macOS Window Dots */}
              <div className="flex gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F]" />
              </div>

              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span className="font-mono text-[9px] sm:text-[10px] text-[#9C94B8] font-bold">REF_LOG // 01</span>
                <span className="sticker-tag text-[8px] sm:text-[9px]">
                  Upcoming Poster
                </span>
              </div>

              <h3 className="text-lg sm:text-2xl font-black uppercase text-[#F5F3FF] tracking-tight mb-1.5 sm:mb-2 font-sans">
                HACK-CSVTU 2026
              </h3>

              <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-3 sm:mb-4 rounded-full" />

              <p className="font-mono text-[10px] sm:text-xs font-black text-[#A78BFA] uppercase tracking-wider mb-3 sm:mb-4 flex items-center gap-1.5 sm:gap-2">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA]" />
                Dates: Oct 2026
              </p>

              <p className="text-xs sm:text-sm text-[#9C94B8] leading-normal sm:leading-relaxed font-medium mb-4 sm:mb-6">
                State-level hackathon & system design challenge. Bring your software builds, pitch ideas, get mentor reviews, and build real solutions for CSVTU UTD.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 sm:gap-2 btn-glow px-4 py-2 sm:px-6 sm:py-2.5 font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider rounded-lg sm:rounded-xl shadow-sm cursor-pointer"
              >
                <span>Join_Hackathon</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
            </motion.div>
          </div>

          {/* Animated Timeline Node Dot */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#A78BFA] border-2 sm:border-3 border-[#0A0A0F] absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 shadow-[0_0_20px_rgba(167,139,250,0.9)] flex items-center justify-center"
          >
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white animate-pulse" />
          </motion.div>

          <div className="hidden sm:block w-[45%]" />
        </motion.div>

        {/* Event 2 - Pop Right */}
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
          className="relative flex flex-col sm:flex-row-reverse items-center justify-between z-10 pl-8 sm:pl-0"
        >
          <div className="w-full sm:w-[45%] mb-4 sm:mb-0">
            <motion.div
              whileHover={{ y: -6, rotate: -0.5 }}
              className="cartoon-box p-4 sm:p-8 relative shadow-[3px_3px_0px_#7C3AED] sm:shadow-[4px_4px_0px_#7C3AED]"
            >
              <DoodleTape className="absolute -top-3 right-6 hidden sm:block" />

              {/* macOS Window Dots */}
              <div className="flex gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F]" />
              </div>

              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span className="font-mono text-[9px] sm:text-[10px] text-[#9C94B8] font-bold">REF_LOG // 02</span>
                <span className="sticker-tag text-[8px] sm:text-[9px]">
                  Upcoming Poster
                </span>
              </div>

              <h3 className="text-lg sm:text-2xl font-black uppercase text-[#F5F3FF] tracking-tight mb-1.5 sm:mb-2 font-sans">
                SYSTEM ARCHITECTURE SHOWDOWN
              </h3>

              <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-3 sm:mb-4 rounded-full" />

              <p className="font-mono text-[10px] sm:text-xs font-black text-[#A78BFA] uppercase tracking-wider mb-3 sm:mb-4 flex items-center gap-1.5 sm:gap-2">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA]" />
                Dates: March 2027
              </p>

              <p className="text-xs sm:text-sm text-[#9C94B8] leading-normal sm:leading-relaxed font-medium mb-4 sm:mb-6">
                A deep-dive into scalable system architecture concepts. Teams will be given real-world backend distributed system design challenges.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 sm:gap-2 btn-glow px-4 py-2 sm:px-6 sm:py-2.5 font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider rounded-lg sm:rounded-xl shadow-sm cursor-pointer"
              >
                <span>Join_Battle</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
            </motion.div>
          </div>

          {/* Animated Timeline Node Dot */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#A78BFA] border-2 sm:border-3 border-[#0A0A0F] absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 shadow-[0_0_20px_rgba(167,139,250,0.9)] flex items-center justify-center"
          >
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white animate-pulse" />
          </motion.div>

          <div className="hidden sm:block w-[45%]" />
        </motion.div>
      </div>

      {/* Announcements Box */}
      <div className="cartoon-box p-4 sm:p-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 items-center relative shadow-[4px_4px_0px_#7C3AED] sm:shadow-[6px_6px_0px_#7C3AED]">
        <DoodleTape className="absolute -top-3 left-8 hidden sm:block" />

        <div>
          <p className="font-mono text-[10px] sm:text-xs font-black uppercase tracking-widest text-[#A78BFA] mb-1 sm:mb-2">
            ANNOUNCEMENTS
          </p>
          <h3 className="text-xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight mb-1 sm:mb-2">
            STAY TUNED TO THE FREQUENCY
          </h3>
          <p className="font-mono text-[10px] sm:text-xs text-[#9C94B8] uppercase tracking-wider font-bold">
            BE PART OF THE PPTS NETWORK. JOIN US TODAY.
          </p>
        </div>

        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-0">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="enter your email..."
            className="flex-1 bg-[#0A0A0F] border-2 border-[#7C3AED] px-3.5 sm:px-5 py-2.5 sm:py-3.5 font-mono text-[11px] sm:text-xs outline-none rounded-t-xl sm:rounded-tr-none sm:rounded-l-xl text-[#F5F3FF] focus:border-[#A78BFA]"
          />
          <button
            type="submit"
            className="btn-glow px-4 sm:px-6 py-2.5 sm:py-3.5 font-mono text-[11px] sm:text-xs font-black uppercase tracking-widest rounded-b-xl sm:rounded-bl-none sm:rounded-r-xl whitespace-nowrap cursor-pointer"
          >
            JOIN_PPTS_NETWORK
          </button>
        </form>

        {subscribed && (
          <div className="col-span-full bg-[#1F1B30] text-[#C4B5FD] border-2 border-[#7C3AED] p-3 sm:p-3.5 rounded-xl font-mono text-[10px] sm:text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#A78BFA]" />
            TRANSMISSION ACKNOWLEDGED! YOU ARE NOW SYNCED TO PROGPARA NETWORK.
          </div>
        )}
      </div>
    </section>
  );
}
