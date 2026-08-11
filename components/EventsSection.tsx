"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar, ArrowRight, CheckCircle2, Radio, Clock } from "lucide-react";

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
    <section id="events" className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-20 border-t border-[#7C3AED]/20 overflow-x-clip">
      {/* Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
        {/* Left text */}
        <div className="lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA] font-bold mb-4 flex items-center gap-2">
            <Radio className="w-4 h-4 animate-pulse text-[#A78BFA]" />
            EVENTS_ORGANIZED // YEAR_2026
          </p>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.85] text-[#F5F3FF] mb-8">
            EVENTS <br />
            <span className="text-purple-gradient">ORGANIZED</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-8 rounded-full shadow-[0_0_15px_rgba(167,139,250,0.5)]" />
          <p className="text-base sm:text-lg text-[#9C94B8] font-medium leading-relaxed max-w-2xl">
            Scheduled technical symposiums, hackathons, and software engineering deep-dives. We operate at the intersection of rigorous logic and digital innovation.
          </p>
        </div>

        {/* Right Live Countdown Widget Frame with 2px Border & macOS Dots */}
        <div className="lg:col-span-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-[#12111A] p-6 sm:p-8 rounded-3xl border-2 border-[#7C3AED]/40 shadow-[0_0_40px_rgba(124,58,237,0.25)] relative overflow-hidden"
          >
            {/* macOS Window Dots */}
            <div className="flex gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-[#A78BFA] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> LIVE COUNTDOWN
              </span>
              <span className="w-2 h-2 rounded-full bg-[#A78BFA] animate-ping" />
            </div>

            <h4 className="text-lg font-black uppercase text-[#F5F3FF] mb-4 tracking-tight">
              HACK-CSVTU 2026 REGISTRATION
            </h4>

            {/* Countdown Numbers Grid */}
            <div className="grid grid-cols-4 gap-2 text-center my-4 font-mono">
              <div className="bg-[#0A0A0F] border border-[#7C3AED]/30 p-2.5 rounded-xl">
                <span className="text-xl sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                  {String(timeLeft.days).padStart(2, "0")}
                </span>
                <span className="block text-[9px] text-[#9C94B8] uppercase">DAYS</span>
              </div>
              <div className="bg-[#0A0A0F] border border-[#7C3AED]/30 p-2.5 rounded-xl">
                <span className="text-xl sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="block text-[9px] text-[#9C94B8] uppercase">HRS</span>
              </div>
              <div className="bg-[#0A0A0F] border border-[#7C3AED]/30 p-2.5 rounded-xl">
                <span className="text-xl sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="block text-[9px] text-[#9C94B8] uppercase">MINS</span>
              </div>
              <div className="bg-[#0A0A0F] border border-[#7C3AED]/30 p-2.5 rounded-xl">
                <span className="text-xl sm:text-2xl font-black text-[#A78BFA] drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
                <span className="block text-[9px] text-[#9C94B8] uppercase">SECS</span>
              </div>
            </div>

            <a
              href="#contact"
              className="mt-2 w-full py-3 btn-glow rounded-xl font-mono text-xs font-black uppercase tracking-widest text-center block shadow-md"
            >
              REGISTER FOR HACKATHON
            </a>
          </motion.div>
        </div>
      </div>

      {/* Timeline Section with Scroll-driven Flowing Line & Pop-up Cards */}
      <div ref={timelineRef} className="relative max-w-4xl mx-auto mb-24">
        {/* Static Background Line Track */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1.5 bg-[#1A1729] -translate-x-1/2 z-0 rounded-full" />
        
        {/* Flowing Illuminated Progress Line */}
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#A78BFA] via-[#7C6FE0] to-[#C4B5FD] -translate-x-1/2 z-0 shadow-[0_0_20px_rgba(167,139,250,0.9)] rounded-full"
        />

        {/* Event 1 - Pop Left */}
        <motion.div
          initial={{ opacity: 0, x: -80, scale: 0.9, rotate: -1.5 }}
          whileInView={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          className="relative flex flex-col sm:flex-row items-center justify-between mb-16 z-10"
        >
          <div className="w-full sm:w-[45%] mb-6 sm:mb-0">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#12111A] p-8 rounded-3xl border-2 border-[#7C3AED]/40 transition-all hover:border-[#C4B5FD]/60 shadow-[0_0_30px_rgba(124,58,237,0.2)]"
            >
              {/* macOS Window Dots */}
              <div className="flex gap-1.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] text-[#9C94B8] tracking-wider">REF_LOG // 01</span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-[#1F1B30] text-[#C4B5FD] px-2.5 py-1 rounded-full border border-[#7C3AED]/40">
                  Upcoming
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black uppercase text-[#F5F3FF] tracking-tight mb-2">
                HACK-CSVTU 2026
              </h3>

              <div className="w-24 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-4 rounded-full" />

              <p className="font-mono text-xs font-bold text-[#A78BFA] uppercase tracking-wider mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#A78BFA]" />
                Dates: Oct 2026
              </p>

              <p className="text-xs sm:text-sm text-[#9C94B8] leading-relaxed font-medium mb-6">
                State-level hackathon & system design challenge. Bring your software builds, pitch ideas, get mentor reviews, and build real solutions for CSVTU UTD.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 btn-glow px-6 py-2.5 font-mono text-xs font-black uppercase tracking-wider rounded-xl shadow-sm"
              >
                <span>Join_Hackathon</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Animated Timeline Node Dot */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-7 h-7 rounded-full bg-[#A78BFA] border-2 border-[#0A0A0F] absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 shadow-[0_0_20px_rgba(167,139,250,0.9)] flex items-center justify-center"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
          </motion.div>

          <div className="hidden sm:block w-[45%]" />
        </motion.div>

        {/* Event 2 - Pop Right */}
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.9, rotate: 1.5 }}
          whileInView={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          className="relative flex flex-col sm:flex-row-reverse items-center justify-between z-10"
        >
          <div className="w-full sm:w-[45%] mb-6 sm:mb-0">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#12111A] p-8 rounded-3xl border-2 border-[#7C3AED]/40 transition-all hover:border-[#C4B5FD]/60 shadow-[0_0_30px_rgba(124,58,237,0.2)]"
            >
              {/* macOS Window Dots */}
              <div className="flex gap-1.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] text-[#9C94B8] tracking-wider">REF_LOG // 02</span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-[#1F1B30] text-[#C4B5FD] px-2.5 py-1 rounded-full border border-[#7C3AED]/40">
                  Upcoming
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black uppercase text-[#F5F3FF] tracking-tight mb-2">
                SYSTEM ARCHITECTURE SHOWDOWN
              </h3>

              <div className="w-24 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-4 rounded-full" />

              <p className="font-mono text-xs font-bold text-[#A78BFA] uppercase tracking-wider mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#A78BFA]" />
                Dates: March 2027
              </p>

              <p className="text-xs sm:text-sm text-[#9C94B8] leading-relaxed font-medium mb-6">
                A deep-dive into scalable system architecture concepts. Teams will be given real-world backend distributed system design challenges.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 btn-glow px-6 py-2.5 font-mono text-xs font-black uppercase tracking-wider rounded-xl shadow-sm"
              >
                <span>Join_Battle</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Animated Timeline Node Dot */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-7 h-7 rounded-full bg-[#A78BFA] border-2 border-[#0A0A0F] absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 shadow-[0_0_20px_rgba(167,139,250,0.9)] flex items-center justify-center"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
          </motion.div>

          <div className="hidden sm:block w-[45%]" />
        </motion.div>
      </div>

      {/* Announcements Box with 2px Border */}
      <div className="bg-[#12111A] p-8 sm:p-10 rounded-3xl max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-2 border-[#7C3AED]/40 shadow-lg">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#A78BFA] mb-2">
            ANNOUNCEMENTS
          </p>
          <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight mb-2">
            STAY TUNED TO THE FREQUENCY
          </h3>
          <p className="font-mono text-xs text-[#9C94B8] uppercase tracking-wider font-bold">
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
            className="flex-1 bg-[#0A0A0F] border-2 border-[#7C3AED]/40 px-5 py-3.5 font-mono text-xs outline-none rounded-t-xl sm:rounded-tr-none sm:rounded-l-xl text-[#F5F3FF] focus:border-[#A78BFA]"
          />
          <button
            type="submit"
            className="btn-glow px-6 py-3.5 font-mono text-xs font-black uppercase tracking-widest rounded-b-xl sm:rounded-bl-none sm:rounded-r-xl whitespace-nowrap cursor-pointer"
          >
            JOIN_PPTS_NETWORK
          </button>
        </form>

        {subscribed && (
          <div className="col-span-full bg-[#1F1B30] text-[#C4B5FD] border border-[#7C3AED]/40 p-3 rounded-xl font-mono text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#A78BFA]" />
            TRANSMISSION ACKNOWLEDGED! YOU ARE NOW SYNCED TO PROGPARA NETWORK.
          </div>
        )}
      </div>
    </section>
  );
}
