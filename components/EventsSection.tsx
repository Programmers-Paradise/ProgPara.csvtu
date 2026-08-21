"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Calendar,
  ArrowRight,
  CheckCircle2,
  Radio,
  Clock,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { DoodleTape, DoodleSparkle } from "@/components/DoodleIllustrations";
import eventsData from "@/data/events.json";

export interface LiveCountdownConfig {
  enabled?: boolean;
  title?: string;
  targetDate?: string;
  buttonText?: string;
  buttonHref?: string;
  googleFormUrl?: string;
  registrationUrl?: string;
}

export interface TimelineEvent {
  id: string;
  refLog: string;
  tag: string;
  title: string;
  date: string;
  description: string;
  buttonText: string;
  buttonHref?: string;
  googleFormUrl?: string;
  registrationUrl?: string;
}

function calculateTimeLeft(targetDateStr?: string) {
  if (!targetDateStr) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const difference = +new Date(targetDateStr) - +new Date();
  if (isNaN(difference) || difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function EventsSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [subscribeSuccessMsg, setSubscribeSuccessMsg] = useState("");

  const countdownConfig: LiveCountdownConfig | undefined =
    eventsData.liveCountdown;
  const showCountdown = Boolean(
    countdownConfig && countdownConfig.enabled && countdownConfig.targetDate,
  );

  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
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
    setMounted(true);
    if (!showCountdown || !countdownConfig?.targetDate) return;
    setTimeLeft(calculateTimeLeft(countdownConfig.targetDate));

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(countdownConfig.targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [showCountdown, countdownConfig?.targetDate]);

  const displayTimeLeft = mounted
    ? timeLeft
    : { days: 0, hours: 0, minutes: 0, seconds: 0 };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubscribing(true);
    setSubscribeError("");
    setSubscribeSuccessMsg("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "event_subscription",
          email: email,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSubscribed(true);
        setSubscribeSuccessMsg(
          data.message || "Subscribed! Details sent via SMTP.",
        );
        setEmail("");
        setTimeout(() => {
          setSubscribed(false);
          setSubscribeSuccessMsg("");
        }, 5000);
      } else {
        setSubscribeError(data.error || "Subscription failed. Please try again.");
      }
    } catch (err) {
      console.error("Subscribe error:", err);
      setSubscribeError("Network error while subscribing.");
    } finally {
      setSubscribing(false);
    }
  };

  const timelineEvents: TimelineEvent[] = (eventsData.timelineEvents ||
    []) as TimelineEvent[];

  return (
    <section
      id="events"
      className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 py-8 sm:py-20 border-t-2 border-[#7C3AED]/30 overflow-x-clip relative"
    >
      {/* Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-8 sm:mb-16">
        {/* Left text */}
        <div
          className={
            showCountdown ? "lg:col-span-8 relative" : "lg:col-span-12 relative"
          }
        >
          <div className="sticker-tag mb-3 sm:mb-4">
            <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-pulse text-[#A78BFA]" />
            <span>SOCIETY EVENTS & TIMELINE</span>
          </div>

          <h2 className="text-2.5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.88] text-[#F5F3FF] mb-4 sm:mb-6 font-sans">
            EVENTS <br />
            <span className="text-purple-gradient">ORGANIZED</span>
          </h2>

          <p className="text-xs sm:text-lg text-[#9C94B8] font-medium leading-relaxed max-w-2xl bg-[#12111A] p-3.5 sm:p-5 rounded-2xl border-2 border-[#7C3AED]/40 shadow-[3px_3px_0px_#7C3AED]">
            Scheduled technical symposiums, hackathons, and software engineering
            deep-dives illustrated as mini posters in our society world.
          </p>

          <div className="absolute top-0 right-10 hidden md:block">
            <DoodleSparkle size={36} color="#A78BFA" />
          </div>
        </div>

        {/* Right Live Countdown Widget Frame (Rendered ONLY if countdown is enabled in events.json) */}
        {showCountdown && countdownConfig && (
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
                {countdownConfig.title || "UPCOMING EVENT COUNTDOWN"}
              </h4>

              {/* Countdown Numbers Grid */}
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center my-3 sm:my-4 font-mono">
                <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-1.5 sm:p-2.5 rounded-xl shadow-inner">
                  <span className="text-lg sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                    {String(displayTimeLeft.days).padStart(2, "0")}
                  </span>
                  <span className="block text-[8px] sm:text-[9px] text-[#9C94B8] uppercase font-bold">
                    DAYS
                  </span>
                </div>
                <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-1.5 sm:p-2.5 rounded-xl shadow-inner">
                  <span className="text-lg sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                    {String(displayTimeLeft.hours).padStart(2, "0")}
                  </span>
                  <span className="block text-[8px] sm:text-[9px] text-[#9C94B8] uppercase font-bold">
                    HRS
                  </span>
                </div>
                <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-1.5 sm:p-2.5 rounded-xl shadow-inner">
                  <span className="text-lg sm:text-2xl font-black text-[#C4B5FD] drop-shadow-[0_0_8px_rgba(196,181,253,0.5)]">
                    {String(displayTimeLeft.minutes).padStart(2, "0")}
                  </span>
                  <span className="block text-[8px] sm:text-[9px] text-[#9C94B8] uppercase font-bold">
                    MINS
                  </span>
                </div>
                <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 p-1.5 sm:p-2.5 rounded-xl shadow-inner">
                  <span className="text-lg sm:text-2xl font-black text-[#A78BFA] drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]">
                    {String(displayTimeLeft.seconds).padStart(2, "0")}
                  </span>
                  <span className="block text-[8px] sm:text-[9px] text-[#9C94B8] uppercase font-bold">
                    SECS
                  </span>
                </div>
              </div>

              {countdownConfig.buttonText &&
                (() => {
                  const countdownLink =
                    countdownConfig.googleFormUrl ||
                    countdownConfig.registrationUrl ||
                    countdownConfig.buttonHref ||
                    "#contact";
                  const isCountdownExternal =
                    countdownLink.startsWith("http://") ||
                    countdownLink.startsWith("https://");
                  return (
                    <a
                      href={countdownLink}
                      target={isCountdownExternal ? "_blank" : undefined}
                      rel={
                        isCountdownExternal ? "noopener noreferrer" : undefined
                      }
                      className="mt-2 w-full py-2.5 sm:py-3.5 btn-glow rounded-xl font-mono text-[11px] sm:text-xs font-black uppercase tracking-widest text-center block shadow-md cursor-pointer"
                    >
                      {countdownConfig.buttonText}
                    </a>
                  );
                })()}
            </motion.div>
          </div>
        )}
      </div>

      {/* Timeline Section with Scroll-driven Flowing Line & Pop-up Cards */}
      <div
        ref={timelineRef}
        className="relative max-w-4xl mx-auto mb-10 sm:mb-24"
      >
        {/* Static Background Line Track */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1.5 sm:w-2 bg-[#1A1729] -translate-x-1/2 z-0 rounded-full" />

        {/* Flowing Illuminated Progress Line */}
        <motion.div
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1.5 sm:w-2 bg-gradient-to-b from-[#A78BFA] via-[#7C6FE0] to-[#C4B5FD] -translate-x-1/2 z-0 shadow-[0_0_20px_rgba(167,139,250,0.9)] rounded-full"
        />

        {timelineEvents.map((event, idx) => {
          const isEven = idx % 2 === 0;
          const eventLink =
            event.googleFormUrl ||
            event.registrationUrl ||
            event.buttonHref ||
            "#contact";
          const isEventExternal =
            eventLink.startsWith("http://") || eventLink.startsWith("https://");

          return (
            <motion.div
              key={event.id || idx}
              initial={{ opacity: 0, x: isEven ? -20 : 20, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className={`relative flex flex-col ${
                isEven ? "sm:flex-row" : "sm:flex-row-reverse"
              } items-center justify-between mb-8 sm:mb-16 z-10 pl-8 sm:pl-0`}
            >
              <div className="w-full sm:w-[45%] mb-4 sm:mb-0">
                <motion.div
                  whileHover={{ y: -6, rotate: isEven ? 0.5 : -0.5 }}
                  className="cartoon-box p-4 sm:p-8 relative shadow-[3px_3px_0px_#7C3AED] sm:shadow-[4px_4px_0px_#7C3AED]"
                >
                  <DoodleTape
                    className={`absolute -top-3 ${
                      isEven ? "left-6" : "right-6"
                    } hidden sm:block`}
                  />

                  {/* macOS Window Dots */}
                  <div className="flex gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F]" />
                  </div>

                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="font-mono text-[9px] sm:text-[10px] text-[#9C94B8] font-bold">
                      {event.refLog || `EVENT #0${idx + 1}`}
                    </span>
                    <span className="sticker-tag text-[8px] sm:text-[9px]">
                      {event.tag || "Upcoming Poster"}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-2xl font-black uppercase text-[#F5F3FF] tracking-tight mb-1.5 sm:mb-2 font-sans">
                    {event.title}
                  </h3>

                  <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-3 sm:mb-4 rounded-full" />

                  <p className="font-mono text-[10px] sm:text-xs font-black text-[#A78BFA] uppercase tracking-wider mb-3 sm:mb-4 flex items-center gap-1.5 sm:gap-2">
                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA]" />
                    {event.date}
                  </p>

                  <p className="text-xs sm:text-sm text-[#9C94B8] leading-normal sm:leading-relaxed font-medium mb-4 sm:mb-6">
                    {event.description}
                  </p>

                  {event.buttonText && (
                    <a
                      href={eventLink}
                      target={isEventExternal ? "_blank" : undefined}
                      rel={isEventExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1.5 sm:gap-2 btn-glow px-4 py-2 sm:px-6 sm:py-2.5 font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider rounded-lg sm:rounded-xl shadow-sm cursor-pointer"
                    >
                      <span>{event.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>
                  )}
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
          );
        })}
      </div>

      {/* Announcements Box */}
      <div className="cartoon-box p-4 sm:p-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 items-center relative shadow-[4px_4px_0px_#7C3AED] sm:shadow-[6px_6px_0px_#7C3AED]">
        <DoodleTape className="absolute -top-3 left-8 hidden sm:block" />

        <div>
          <p className="font-mono text-[10px] sm:text-xs font-black uppercase tracking-widest text-[#A78BFA] mb-1 sm:mb-2">
            ANNOUNCEMENTS
          </p>
          <h3 className="text-xl sm:text-3xl font-black uppercase text-[#F5F3FF] tracking-tight mb-1 sm:mb-2">
            STAY UPDATED WITH UPCOMING EVENTS
          </h3>
          <p className="font-mono text-[10px] sm:text-xs text-[#9C94B8] uppercase tracking-wider font-bold">
            GET NOTIFIED ABOUT NEW HACKATHONS AND WORKSHOPS.
          </p>
        </div>

        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row gap-0"
        >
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
            disabled={subscribing}
            className="btn-glow px-4 sm:px-6 py-2.5 sm:py-3.5 font-mono text-[11px] sm:text-xs font-black uppercase tracking-widest rounded-b-xl sm:rounded-bl-none sm:rounded-r-xl whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {subscribing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>SUBSCRIBING...</span>
              </>
            ) : (
              <span>SUBSCRIBE TO UPDATES</span>
            )}
          </button>
        </form>

        {subscribed && (
          <div className="col-span-full bg-[#1F1B30] text-[#C4B5FD] border-2 border-[#7C3AED] p-3 sm:p-3.5 rounded-xl font-mono text-[10px] sm:text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
            <span>
              {subscribeSuccessMsg ||
                "THANK YOU FOR SUBSCRIBING! YOU ARE NOW ON OUR MAILING LIST."}
            </span>
          </div>
        )}

        {subscribeError && (
          <div className="col-span-full bg-rose-500/10 text-rose-300 border-2 border-rose-500/40 p-3 sm:p-3.5 rounded-xl font-mono text-[10px] sm:text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{subscribeError}</span>
          </div>
        )}
      </div>

      <span
        className="absolute bottom-4 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-0"
        aria-hidden="true"
      >
        AK
      </span>
    </section>
  );
}
