"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";
import { DoodleTape, DoodleSparkle } from "@/components/DoodleIllustrations";

export function ContactSection() {
  const TARGET_EMAIL = "akshagr10@gmail.com";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(TARGET_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const emailSubject = encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name}`,
    );
    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\nSender Email: ${formData.email}\n\nMessage:\n${formData.message}`,
    );

    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

    // Launch mail client
    window.location.href = mailtoUrl;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const handleOpenGmail = () => {
    const emailSubject = encodeURIComponent(
      formData.subject || `Inquiry from ${formData.name || "Website Visitor"}`,
    );
    const emailBody = encodeURIComponent(
      `Name: ${formData.name || "N/A"}\nSender Email: ${formData.email || "N/A"}\n\nMessage:\n${formData.message || ""}`,
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${TARGET_EMAIL}&su=${emailSubject}&body=${emailBody}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-20 border-t-2 border-[#7C3AED]/30 relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7C3AED]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16 relative z-10">
        <div className="sticker-tag mb-4">
          <Terminal className="w-3.5 h-3.5 text-[#C4B5FD]" />
          <span>DIRECT DISPATCH // CONTACT PPTS</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#F5F3FF] uppercase mb-4 font-sans">
          GET IN <span className="text-purple-gradient">TOUCH</span>
        </h2>

        <p className="text-sm sm:text-base text-[#9C94B8] max-w-2xl font-medium leading-relaxed bg-[#12111A] p-4 rounded-xl border-2 border-[#7C3AED]/40 shadow-[3px_3px_0px_#7C3AED]">
          Have questions, project inquiries, or want to collaborate with
          PROGPARA? Send a direct mail to our team at{" "}
          <span className="text-[#C4B5FD] font-mono font-black">
            akshagr10@gmail.com
          </span>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
        {/* Left Column: Direct Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          <div className="cartoon-box p-6 sm:p-8 relative flex flex-col justify-between h-full shadow-[6px_6px_0px_#7C3AED]">
            <DoodleTape className="absolute -top-3 left-6" />

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#7C3AED] text-white rounded-2xl border-2 border-[#A78BFA] shadow-[2px_2px_0px_#1A1729]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-[#A78BFA] tracking-widest uppercase font-black block">
                    DIRECT MAIL DESK
                  </span>
                  <h3 className="text-lg font-black text-[#F5F3FF]">
                    Reach Us Directly
                  </h3>
                </div>
              </div>

              {/* Email Address Highlight Box */}
              <div className="bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-2xl p-4 sm:p-5 flex flex-col gap-3 group hover:border-[#C4B5FD] transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#9C94B8] font-bold">
                    TARGET RECIPIENT
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    ONLINE & ACTIVE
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
                    className="p-2.5 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED] hover:bg-[#7C3AED] text-[#C4B5FD] hover:text-white transition-all shrink-0 active:scale-95 cursor-pointer"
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

              {/* Direct Mail options */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-black text-[#A78BFA] uppercase tracking-wider">
                  QUICK DISPATCH OPTIONS
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`mailto:${TARGET_EMAIL}`}
                    className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED]/50 text-xs font-black text-[#F5F3FF] hover:bg-[#7C3AED]/40 hover:border-[#C4B5FD] transition-all text-center cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#A78BFA]" />
                    <span>Default Mail App</span>
                  </a>

                  <button
                    onClick={handleOpenGmail}
                    type="button"
                    className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#1A1729] border-2 border-[#7C3AED]/50 text-xs font-black text-[#F5F3FF] hover:bg-[#7C3AED]/40 hover:border-[#C4B5FD] transition-all text-center cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4 text-[#A78BFA]" />
                    <span>Open in Gmail</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom info note */}
            <div className="mt-8 pt-6 border-t-2 border-[#7C3AED]/30 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#A78BFA] shrink-0" />
              <p className="text-xs text-[#9C94B8] font-medium leading-normal">
                Submissions dispatch directly to{" "}
                <span className="text-white font-bold">{TARGET_EMAIL}</span>
                . We usually respond within 24 hours.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Mail Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="cartoon-box p-6 sm:p-8 flex flex-col gap-6 relative shadow-[6px_6px_0px_#7C3AED]"
          >
            <DoodleTape className="absolute -top-3 right-8" />

            <div className="flex items-center justify-between border-b-2 border-[#7C3AED]/30 pb-4">
              <div>
                <h3 className="text-xl font-black text-[#F5F3FF] uppercase tracking-tight">
                  Send Direct Message
                </h3>
                <p className="text-xs text-[#9C94B8]">
                  Fill out the details below to email us directly
                </p>
              </div>
              <span className="hidden sm:block sticker-tag text-[10px]">
                MAILTO // ENCRYPTED
              </span>
            </div>

            {submitted && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="font-extrabold text-white">
                    Opening Email Client...
                  </p>
                  <p className="text-[11px] opacity-90">
                    If your email client didn&apos;t open automatically, use the
                    &quot;Open in Gmail&quot; button on the left!
                  </p>
                </div>
              </div>
            )}

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {/* Name input */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono font-black text-[#A78BFA] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#C4B5FD]" />
                  YOUR NAME <span className="text-purple-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C4B5FD] transition-all"
                />
              </div>

              {/* Email input */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono font-black text-[#A78BFA] flex items-center gap-1.5">
                  <AtSign className="w-3.5 h-3.5 text-[#C4B5FD]" />
                  YOUR EMAIL <span className="text-purple-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. alex@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C4B5FD] transition-all"
                />
              </div>
            </div>

            {/* Subject input */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono font-black text-[#A78BFA] flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#C4B5FD]" />
                SUBJECT
              </label>
              <input
                type="text"
                placeholder="e.g. Project Collaboration Inquiry / Event Registration"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C4B5FD] transition-all"
              />
            </div>

            {/* Message input */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono font-black text-[#A78BFA] flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#C4B5FD]" />
                MESSAGE <span className="text-purple-400">*</span>
              </label>
              <textarea
                required
                rows={5}
                placeholder="Write your message details here..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full bg-[#0A0A0F] border-2 border-[#7C3AED]/50 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C4B5FD] transition-all resize-none"
              />
            </div>

            {/* Form submit & auxiliary buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto flex-1 btn-glow font-mono text-xs font-black uppercase tracking-wider py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>Send Mail to {TARGET_EMAIL}</span>
              </button>

              <button
                type="button"
                onClick={handleOpenGmail}
                className="w-full sm:w-auto font-mono text-xs font-bold uppercase tracking-wider py-3.5 px-5 rounded-xl border-2 border-[#7C3AED]/50 bg-[#1A1729] text-[#C4B5FD] hover:bg-[#7C3AED]/30 hover:border-[#C4B5FD] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Gmail</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
