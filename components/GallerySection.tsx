"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, Image as ImageIcon, Tag, Calendar } from "lucide-react";
import { CodeBracketsIcon } from "@/components/Icons";

interface GalleryItem {
  id: string;
  title: string;
  category: "hackathons" | "workshops" | "meetups" | "symposiums";
  date: string;
  attendees: string;
  image: string;
  desc: string;
}

const galleryData: GalleryItem[] = [
  {
    id: "hack-2025",
    title: "HackCSVTU 2025 Grand Finale",
    category: "hackathons",
    date: "Nov 2025",
    attendees: "350+ Hackers",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    desc: "48-hour continuous hackathon bringing together top student developers from CSVTU UTD to build AI & IoT solutions.",
  },
  {
    id: "sys-design",
    title: "Distributed Systems Workshop",
    category: "workshops",
    date: "Dec 2025",
    attendees: "120+ Participants",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    desc: "Hands-on engineering workshop covering microservices, load balancers, caching layers, and database scaling.",
  },
  {
    id: "team-meetup",
    title: "PPTS Annual Developer Summit",
    category: "meetups",
    date: "Jan 2026",
    attendees: "80+ Society Leads",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    desc: "Annual gathering of PPTS core developers, domain heads, and executive leads aligning project roadmaps for 2026.",
  },
  {
    id: "code-sprint",
    title: "Open Source Code Sprint",
    category: "hackathons",
    date: "Feb 2026",
    attendees: "200+ Contributors",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    desc: "24-hour sprint focused on contributing bug fixes, features, and docs to open-source university projects.",
  },
  {
    id: "cloud-devops",
    title: "Cloud Native & Kubernetes Bootcamp",
    category: "workshops",
    date: "Mar 2026",
    attendees: "150+ Engineers",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    desc: "Deep-dive session into Docker containerization, Kubernetes cluster orchestration, and automated CI/CD pipelines.",
  },
  {
    id: "innovation-summit",
    title: "CSVTU Tech Innovation Expo",
    category: "symposiums",
    date: "Apr 2026",
    attendees: "500+ Visitors",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    desc: "Exhibition showcase presenting live student hardware prototypes, full-stack web portals, and AI research projects.",
  },
];

export function GallerySection() {
  const [filter, setFilter] = useState<"all" | "hackathons" | "workshops" | "meetups" | "symposiums">("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = filter === "all" ? galleryData : galleryData.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 py-20 border-t border-[#7C3AED]/20">
      {/* Header */}
      <header className="mb-14">
        <p className="font-mono text-xs uppercase tracking-widest text-[#A78BFA] font-bold mb-4 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-[#C4B5FD]" />
          SYSTEM_ARCHIVES // PPTS_GALLERY
        </p>
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-[#F5F3FF] mb-6">
          SOCIETY <br />
          <span className="text-purple-gradient">GALLERY</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] mb-6 rounded-full shadow-[0_0_15px_rgba(167,139,250,0.5)]" />
        <p className="text-base text-[#9C94B8] font-medium leading-relaxed max-w-[600px]">
          Visual logs and highlight snapshots from PPTS hackathons, tech workshops, coding sprints, and campus innovation summits.
        </p>
      </header>

      {/* Mechanical Filter Tabs */}
      <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 sm:gap-4 mb-12">
        {[
          { id: "all", label: "►ALL ARCHIVES" },
          { id: "hackathons", label: "►HACKATHONS" },
          { id: "workshops", label: "►WORKSHOPS" },
          { id: "meetups", label: "►TEAM MEETUPS" },
          { id: "symposiums", label: "►SYMPOSIUMS" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`px-5 py-2.5 font-mono text-xs font-black uppercase tracking-wider rounded-xl border-2 transition-all cursor-pointer ${
              filter === tab.id
                ? "bg-[#7C3AED] text-white border-[#A78BFA] shadow-[4px_4px_0px_0px_#1A1729]"
                : "bg-[#12111A] text-[#F5F3FF] border-[#7C3AED]/40 hover:border-[#C4B5FD]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dynamic Animated Gallery Grid with 2px Card Borders */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -8, scale: 1.02 }}
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-[#12111A] rounded-2xl overflow-hidden border-2 border-[#7C3AED]/40 cursor-pointer group flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.4)] hover:border-[#A78BFA] transition-all duration-300 relative p-4"
            >
              {/* macOS Window Dots */}
              <div className="flex gap-1.5 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>

              {/* Image Frame with Hover Zoom & Overlay */}
              <div className="relative w-full h-56 rounded-xl overflow-hidden bg-[#161424] border border-white/10 mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                />
                
                {/* Category Badge Tag */}
                <div className="absolute top-3 left-3 bg-[#12111A]/90 backdrop-blur-md text-[#C4B5FD] font-mono text-[10px] font-black px-3 py-1 rounded-full border border-[#7C3AED]/40 uppercase tracking-widest flex items-center gap-1.5 shadow-md">
                  <Tag className="w-3 h-3 text-[#A78BFA]" />
                  {item.category}
                </div>

                {/* Expand Hover Button Icon */}
                <div className="absolute top-3 right-3 bg-[#7C3AED] text-white p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Card Footer Content */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#A78BFA] font-bold">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {item.date}
                  </span>
                  <span className="bg-[#1F1B30] text-[#C4B5FD] px-2.5 py-0.5 rounded border border-[#7C3AED]/30">
                    {item.attendees}
                  </span>
                </div>

                <h3 className="text-base font-black uppercase text-[#F5F3FF] tracking-tight group-hover:text-[#C4B5FD] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-[#9C94B8] line-clamp-2 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal View */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-2xl p-4 sm:p-8 flex items-center justify-center cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-3xl max-w-3xl w-full overflow-hidden shadow-[0_0_60px_rgba(124,58,237,0.4)] relative cursor-default p-4 sm:p-6"
            >
              {/* macOS Window Dots */}
              <div className="flex gap-1.5 mb-4">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 bg-[#1F1B30] text-[#F5F3FF] hover:bg-[#7C3AED] p-2.5 rounded-full border border-white/20 transition-all cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image */}
              <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#161424] border border-white/10 mb-6">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Modal Details */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#A78BFA] font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <CodeBracketsIcon className="w-4 h-4" /> PPTS // ARCHIVE_LOG
                  </span>
                  <span className="font-mono text-xs text-[#C4B5FD] bg-[#1F1B30] px-3 py-1 rounded-full border border-[#7C3AED]/40 font-bold">
                    {selectedItem.attendees}
                  </span>
                </div>

                <h3 className="text-2xl font-black uppercase text-[#F5F3FF] tracking-tight">
                  {selectedItem.title}
                </h3>

                <div className="w-20 h-1 bg-gradient-to-r from-[#A78BFA] to-[#7C6FE0] rounded-full" />

                <p className="text-sm sm:text-base text-[#9C94B8] leading-relaxed font-medium">
                  {selectedItem.desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
