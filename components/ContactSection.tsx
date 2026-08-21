"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Send,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  User,
  AtSign,
  Sparkles,
  Terminal,
  MapPin,
  Clock,
  Radio,
  Zap,
  ShieldCheck,
  ArrowRight,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  DoodleTape,
  DoodleSparkle,
  AIRobotMascot,
  CyberShieldLock,
  GitTreeOpenSource,
} from "@/components/DoodleIllustrations";

const PRESET_SUBJECTS = [
  "⚡ HACKATHON SPONSORSHIP",
  "🤝 CLUB COLLABORATION",
  "🚀 PROJECT INQUIRY",
  "💡 JOIN SOCIETY / MENTORSHIP",
];

export function ContactSection() {
  const TARGET_EMAIL = "programmers.paradise.utd@csvtu.ac.in";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccessMessage, setSubmitSuccessMessage] = useState("");
  const [submitErrorMessage, setSubmitErrorMessage] = useState("");
  const [activeTab, setActiveTab] = useState<"form" | "terminal">("form");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(TARGET_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSelectPreset = (preset: string) => {
    setFormData((prev) => ({ ...prev, subject: preset }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setSubmitErrorMessage("");
    setSubmitSuccessMessage("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setSubmitSuccessMessage(
          data.message || "Your query has been sent directly to our email server!",
        );
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => {
          setSubmitted(false);
          setSubmitSuccessMessage("");
        }, 7000);
      } else {
        setSubmitErrorMessage(
          data.error || "Failed to send email. Please try again or use direct mail option.",
        );
      }
    } catch (err) {
      console.error("Query dispatch error:", err);
      setSubmitErrorMessage(
        "Network error while dispatching email. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenGmail = () => {
    const emailSubject = encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name || "Website Visitor"}`,
    );
    const emailBody = encodeURIComponent(
      `Name: ${formData.name || "N/A"}\nSender Email: ${formData.email || "N/A"}\nSubject: ${formData.subject || "N/A"}\n\nMessage:\n${formData.message || ""}`,
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${TARGET_EMAIL}&su=${emailSubject}&body=${emailBody}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 py-8 sm:py-24 relative overflow-hidden text-left"
    >
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] bg-gradient-to-r from-[#7C3AED]/20 via-[#8B5CF6]/15 to-[#EC4899]/15 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-6 sm:mb-16 relative z-10 space-y-3 sm:space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#1A1729] border-2 border-[#7C3AED] shadow-[4px_4px_0px_#7C3AED]">
          <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A78BFA] animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs font-black uppercase text-[#C4B5FD] tracking-wider">
            GET IN TOUCH // CONTACT PPTS
          </span>
        </div>

        <h2 className="text-2.5xl sm:text-7xl font-black uppercase tracking-tight text-[#F5F3FF] leading-none font-sans">
          GET IN <span className="text-purple-gradient">TOUCH</span>
        </h2>

        <div className="text-xs sm:text-base text-[#9C94B8] max-w-2xl font-medium leading-relaxed bg-[#12111A]/90 p-3.5 sm:p-5 rounded-2xl border-2 border-[#7C3AED]/40 shadow-[4px_4px_0px_#7C3AED] relative">
          <DoodleTape className="absolute -top-3 left-8 hidden sm:block" />
          Have questions, project inquiries, or want to collaborate with{" "}
          <span className="text-white font-bold">PROGPARA</span>? Send a direct
          dispatch to our team at{" "}
          <span className="text-[#C4B5FD] font-mono font-black border-b-2 border-[#7C3AED]">
            {TARGET_EMAIL}
          </span>
          .
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
        {/* Left Column: Interactive Direct Info Desk */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          <div className="bg-[#12111A] border-2 border-[#7C3AED] rounded-3xl p-6 sm:p-8 relative flex flex-col justify-between shadow-[8px_8px_0px_#7C3AED] overflow-hidden">
            <DoodleTape className="absolute -top-3 left-6 z-20" />
            <AIRobotMascot
              size={80}
              className="absolute -bottom-6 -right-6 pointer-events-none opacity-40 z-0"
            />

            <div className="space-y-6 relative z-10">
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-[#7C3AED] text-white rounded-2xl border-2 border-[#A78BFA] shadow-[3px_3px_0px_#1A1729]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#A78BFA] tracking-widest uppercase font-black block">
                      PPTS CONTACT DESK
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-[#F5F3FF]">
                      Reach Us Directly
                    </h3>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  <Radio className="w-3 h-3 animate-pulse text-emerald-400" />
                  <span>EMAIL SUPPORT</span>
                </div>
              </div>

              {/* Target Email Box */}
              <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/60 rounded-2xl p-5 flex flex-col gap-3 group hover:border-[#C4B5FD] transition-all shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#A78BFA] font-bold uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    TARGET RECIPIENT
                  </span>
                  <span className="text-[10px] font-mono text-[#9C94B8]">
                    CSVTU UTD CORE
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${TARGET_EMAIL}`}
                    className="text-base sm:text-lg font-mono font-black text-[#F5F3FF] group-hover:text-[#C4B5FD] transition-colors truncate"
                  >
                    {TARGET_EMAIL}
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    type="button"
                    title="Copy Email Address"
                    className="p-2.5 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED] hover:bg-[#7C3AED] text-[#C4B5FD] hover:text-white transition-all shrink-0 active:scale-95 cursor-pointer shadow"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {copied && (
                  <span className="text-[11px] font-mono text-emerald-400 font-bold animate-in fade-in duration-200">
                    ✓ Email address copied to clipboard!
                  </span>
                )}
              </div>

              {/* Quick Launch Buttons */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-black text-[#A78BFA] uppercase tracking-wider flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#7C3AED]" />
                  <span>QUICK CONTACT OPTIONS</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                  <a
                    href={`mailto:${TARGET_EMAIL}`}
                    className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED]/50 text-white font-bold hover:bg-[#7C3AED] hover:border-white transition-all cursor-pointer shadow"
                  >
                    <Mail className="w-4 h-4 text-[#A78BFA]" />
                    <span>Default Mail App</span>
                  </a>

                  <button
                    onClick={handleOpenGmail}
                    type="button"
                    className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED]/50 text-white font-bold hover:bg-[#7C3AED] hover:border-white transition-all cursor-pointer shadow"
                  >
                    <ExternalLink className="w-4 h-4 text-[#A78BFA]" />
                    <span>Open Web Gmail</span>
                  </button>
                </div>
              </div>

              {/* Location & Response Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs text-[#9C94B8]">
                <div className="p-3 bg-[#1A1729] rounded-xl border border-white/10 flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#A78BFA] shrink-0" />
                  <span className="truncate">CSVTU UTD Campus</span>
                </div>
                <div className="p-3 bg-[#1A1729] rounded-xl border border-white/10 flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#A78BFA] shrink-0" />
                  <span>&lt; 24h Response</span>
                </div>
              </div>
            </div>

            {/* Bottom info note */}
            <div className="mt-8 pt-6 border-t-2 border-[#7C3AED]/30 flex items-center gap-3 relative z-10">
              <Sparkles className="w-5 h-5 text-[#A78BFA] shrink-0" />
              <p className="text-xs text-[#9C94B8] font-medium leading-normal">
                Direct submissions route to{" "}
                <span className="text-white font-bold">{TARGET_EMAIL}</span>.
                Society mentors will contact you shortly.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Dispatch Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="bg-[#12111A] border-2 border-[#7C3AED] rounded-3xl p-6 sm:p-8 flex flex-col gap-6 relative shadow-[8px_8px_0px_#7C3AED]"
          >
            <DoodleTape className="absolute -top-3 right-8 z-20" />
            <DoodleSparkle
              className="absolute top-4 right-20"
              size={24}
              color="#A78BFA"
            />

            {/* Header & View Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-[#7C3AED]/30 pb-4 gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#F5F3FF] uppercase tracking-tight">
                  SEND DIRECT MESSAGE
                </h3>
                <p className="text-xs text-[#9C94B8] font-medium">
                  Fill in the details below or select a preset topic
                </p>
              </div>

              {/* View Switcher Pills */}
              <div className="flex items-center gap-1.5 bg-[#1A1729] p-1 rounded-xl border border-white/10 shrink-0 font-mono text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => setActiveTab("form")}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    activeTab === "form"
                      ? "bg-[#7C3AED] text-white"
                      : "text-[#9C94B8] hover:text-white"
                  }`}
                >
                  FORM
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("terminal")}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    activeTab === "terminal"
                      ? "bg-[#7C3AED] text-white"
                      : "text-[#9C94B8] hover:text-white"
                  }`}
                >
                  MESSAGE PREVIEW
                </button>
              </div>
            </div>

            {submitted && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-3 animate-in fade-in duration-300">
                <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="font-extrabold text-white">
                    Query Dispatched Successfully!
                  </p>
                  <p className="text-[11px] opacity-90">
                    {submitSuccessMessage || "Your query has been sent directly via SMTP to our team inbox."}
                  </p>
                </div>
              </div>
            )}

            {submitErrorMessage && (
              <div className="p-4 rounded-2xl bg-rose-500/10 border-2 border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-3 animate-in fade-in duration-300">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <div>
                  <p className="font-extrabold text-white">
                    Dispatch Error
                  </p>
                  <p className="text-[11px] opacity-90">
                    {submitErrorMessage}
                  </p>
                </div>
              </div>
            )}

            {/* TAB 1: INTERACTIVE FORM INPUTS */}
            {activeTab === "form" ? (
              <div className="space-y-6">
                {/* Name & Email Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {/* Name input */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono font-black text-[#A78BFA] flex items-center gap-1.5 uppercase">
                      <User className="w-3.5 h-3.5 text-[#C4B5FD]" />
                      YOUR NAME <span className="text-[#EC4899]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder=""
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C4B5FD] transition-all"
                    />
                  </div>

                  {/* Email input */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono font-black text-[#A78BFA] flex items-center gap-1.5 uppercase">
                      <AtSign className="w-3.5 h-3.5 text-[#C4B5FD]" />
                      YOUR EMAIL <span className="text-[#EC4899]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder=""
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C4B5FD] transition-all"
                    />
                  </div>
                </div>

                {/* Subject Input & Presets */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono font-black text-[#A78BFA] flex items-center gap-1.5 uppercase">
                    <MessageSquare className="w-3.5 h-3.5 text-[#C4B5FD]" />
                    SUBJECT / INQUIRY TOPIC
                  </label>

                  {/* Preset Pills */}
                  <div className="flex flex-wrap gap-2 pb-1">
                    {PRESET_SUBJECTS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase transition-all cursor-pointer ${
                          formData.subject === preset
                            ? "bg-[#7C3AED] text-white border border-[#A78BFA]"
                            : "bg-[#1A1729] text-[#9C94B8] hover:text-white border border-white/10"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    placeholder="e.g. Project Collaboration Inquiry / Sponsorship"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C4B5FD] transition-all"
                  />
                </div>

                {/* Message input */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono font-black text-[#A78BFA] flex items-center gap-1.5 uppercase">
                    <MessageSquare className="w-3.5 h-3.5 text-[#C4B5FD]" />
                    MESSAGE DETAILS <span className="text-[#EC4899]">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Write your message or project requirements here..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C4B5FD] transition-all resize-none"
                  />
                </div>
              </div>
            ) : (
              /* TAB 2: LIVE TRANSMISSION PACKET PREVIEW */
              <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/60 rounded-2xl p-5 font-mono text-xs space-y-4 shadow-inner">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[#A78BFA]">
                  <span>MESSAGE_DETAILS.JSON</span>
                  <span className="text-emerald-400">
                    ● READY TO SEND VIA SMTP
                  </span>
                </div>

                <pre className="text-[#C4B5FD] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                  {`{
  "recipient": "${TARGET_EMAIL}",
  "sender_name": "${formData.name || "Anonymous Developer"}",
  "sender_email": "${formData.email || "pending@domain.com"}",
  "subject": "${formData.subject || "General Inquiry"}",
  "timestamp": "${new Date().toISOString()}",
  "payload": "${formData.message ? formData.message.substring(0, 80) + "..." : "Empty message body..."}"
}`}
                </pre>

                <p className="text-[11px] text-[#9C94B8]">
                  Clicking send will dispatch this query directly to our mail server via SMTP.
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto flex-1 btn-glow font-mono text-xs font-black uppercase tracking-wider py-4 px-6 rounded-2xl flex items-center justify-center gap-3 text-white cursor-pointer shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>DISPATCHING VIA SMTP...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>SEND MAIL TO OUR TEAM</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleOpenGmail}
                className="w-full sm:w-auto font-mono text-xs font-bold uppercase tracking-wider py-4 px-6 rounded-2xl border-2 border-[#7C3AED]/50 bg-[#1A1729] text-[#C4B5FD] hover:bg-[#7C3AED] hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                <ExternalLink className="w-4 h-4" />
                <span>OPEN WEB GMAIL</span>
              </button>
            </div>
          </form>
        </motion.div>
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

export default ContactSection;
