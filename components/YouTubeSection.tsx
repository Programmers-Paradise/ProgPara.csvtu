"use client";

import { useState, useEffect } from "react";
import {
  Play,
  ExternalLink,
  X,
  Eye,
  Calendar,
  Sparkles,
  Radio,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Image from "next/image";
import { YoutubeIcon } from "@/components/Icons";
import { DoodleSparkle, DoodleTape } from "@/components/DoodleIllustrations";

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  description: string;
  url: string;
}

interface YouTubeRSSItem {
  link?: string;
  guid?: string;
  title?: string;
  description?: string;
  pubDate?: string;
}

const CHANNEL_URL = "https://www.youtube.com/channel/UCXMxHf-C-SUBRj3pLYnMLlg";
const CHANNEL_ID = "UCXMxHf-C-SUBRj3pLYnMLlg";

// --- VIDEO DISPLAY CONFIGURATION ---
// Change INITIAL_SMALL_VIDEOS_COUNT to control how many small videos show initially (e.g. 3)
export const INITIAL_SMALL_VIDEOS_COUNT = 3;

// Change EXPANDED_SMALL_VIDEOS_LIMIT to control how many small videos show after clicking "VIEW MORE VIDEOS"
// Set to a specific number (e.g. 6 or 9) or set to `undefined` to display ALL available videos.
export const EXPANDED_SMALL_VIDEOS_LIMIT: 8 | undefined = undefined; // undefined = show all available videos

// Default/fallback video dataset from official PPTS YouTube channel
const FALLBACK_VIDEOS: YouTubeVideo[] = [
  {
    id: "kqwu6UrIke8",
    title:
      "Senior Frequency | Episode 01 | ft. Anoushka Chatterjee | Programmers' Paradise",
    thumbnail: "https://i.ytimg.com/vi/kqwu6UrIke8/hqdefault.jpg",
    publishedAt: "May 3, 2026",
    description:
      "Hi everyone, we have launched a new podcast series, Senior Frequency. In this we are interacting with our college seniors. Stay tuned for inspiring stories and guidance!",
    url: "https://www.youtube.com/watch?v=kqwu6UrIke8",
  },
  {
    id: "_vCI3QsE5Ns",
    title: "Announcement Video | Senior Frequency | Programmers' Paradise",
    thumbnail: "https://i.ytimg.com/vi/_vCI3QsE5Ns/hqdefault.jpg",
    publishedAt: "Apr 25, 2026",
    description:
      "We sat down with our college seniors to hear their stories, experiences, struggles, and advice for the journey ahead.",
    url: "https://www.youtube.com/watch?v=_vCI3QsE5Ns",
  },
  {
    id: "QRT8fQBL-J8",
    title:
      '"Put Your Heart Into Effort, the Results Will Follow" : Dr.Toran Verma | Episode 5 | BEYOND DEGREES',
    thumbnail: "https://i.ytimg.com/vi/QRT8fQBL-J8/hqdefault.jpg",
    publishedAt: "Nov 28, 2025",
    description:
      "In this episode of Beyond Degrees, we sit down with Dr. Toran Verma — Associate Professor at Department of Computer Science & Engineering, UTD-CSVTU.",
    url: "https://www.youtube.com/watch?v=QRT8fQBL-J8",
  },
];

export function YouTubeSection() {
  const [videos, setVideos] = useState<YouTubeVideo[]>(FALLBACK_VIDEOS);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Dynamically fetch latest YouTube RSS feed via RSS-to-JSON API, falling back to local dataset
  useEffect(() => {
    async function fetchLatestVideos() {
      try {
        setIsLoading(true);
        const res = await fetch(
          `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
            `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
          )}`,
        );
        if (!res.ok) return;
        const data = await res.json();
        if (
          data &&
          data.items &&
          Array.isArray(data.items) &&
          data.items.length > 0
        ) {
          const parsed: YouTubeVideo[] = data.items
            .filter((item: any) => {
              const link = (item.link || "").toLowerCase();
              const guid = (item.guid || "").toLowerCase();
              const title = (item.title || "").toLowerCase();
              const description = (item.description || "").toLowerCase();

              // Exclude YouTube Shorts
              const isShort =
                link.includes("/shorts/") ||
                guid.includes("/shorts/") ||
                title.includes("#shorts") ||
                title.includes("#short") ||
                description.includes("#shorts") ||
                description.includes("#short");

              return !isShort;
            })
            .map((item: any) => {
              const videoId =
                item.guid?.replace("yt:video:", "") ||
                item.link?.split("v=")[1]?.split("&")[0] ||
                "";
              return {
                id: videoId,
                title: item.title || "PPTS Official Video",
                thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
                publishedAt: item.pubDate
                  ? new Date(item.pubDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "Recent",
                description:
                  item.description?.replace(/<[^>]*>?/gm, "").slice(0, 160) +
                    "..." || "",
                url: item.link || `https://www.youtube.com/watch?v=${videoId}`,
              };
            })
            .filter((v: YouTubeVideo) => Boolean(v.id));

          if (parsed.length > 0) {
            setVideos(parsed);
          }
        }
      } catch (err) {
        console.warn("Using fallback YouTube channel data", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchLatestVideos();
  }, []);

  const selectedVideo = videos.find((v) => v.id === activeVideoId);

  // 1 Big featured video + small videos below based on configuration constants
  const featuredVideo = videos[0];
  const maxSmallCount = expanded
    ? EXPANDED_SMALL_VIDEOS_LIMIT
    : INITIAL_SMALL_VIDEOS_COUNT;
  const smallVideos = videos.slice(
    1,
    maxSmallCount !== undefined ? 1 + maxSmallCount : undefined,
  );
  const hasMoreVideos = videos.length > 1 + INITIAL_SMALL_VIDEOS_COUNT;

  return (
    <section
      id="videos"
      className="w-full max-w-[1400px] mx-auto px-3 sm:px-8 py-8 sm:py-20 border-t-2 border-[#7C3AED]/30 relative"
    >
      {/* Background Decorative Sparkle */}
      <div className="absolute top-4 right-8 hidden lg:block opacity-70">
        <DoodleSparkle size={42} color="#EF4444" />
      </div>

      {/* Section Header */}
      <header className="mb-6 sm:mb-12 relative">
        <div className="sticker-tag mb-3 sm:mb-4 inline-flex items-center gap-2 border-red-500/40 text-red-400 bg-red-950/30">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <YoutubeIcon className="w-3.5 h-3.5 text-red-500" />
          <span>YOUTUBE CHANNEL & PODCASTS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-2.5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[0.88] text-[#F5F3FF] mb-3 sm:mb-4 font-sans">
              LATEST FROM <br />
              <span className="bg-gradient-to-r from-red-500 via-[#A78BFA] to-purple-400 bg-clip-text text-transparent">
                OUR CHANNEL
              </span>
            </h2>

            <p className="font-mono text-xs uppercase tracking-widest text-[#9C94B8] max-w-xl leading-relaxed bg-[#12111A] p-3.5 sm:p-4 rounded-xl border border-[#7C3AED]/40">
              EXPLORE TECH TALKS, SENIOR PODCASTS, EVENT RECAPS &amp; CAMPUS
              STORIES FROM PROGPARA TECHNICAL SOCIETY.
              <br />
              <span className="text-[#A78BFA] font-bold block mt-1">
                Official YouTube: @ Programmers&apos; Paradise
              </span>
            </p>
          </div>

          {/* YouTube Channel Banner Button */}
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 bg-[#1A1729] border-2 border-red-500/60 hover:border-red-500 px-5 py-3.5 rounded-2xl font-mono text-xs font-black uppercase text-white shadow-[4px_4px_0px_#EF4444] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
              <YoutubeIcon className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-red-400 font-bold tracking-widest">
                OFFICIAL CHANNEL
              </span>
              <span className="text-sm font-black tracking-wider flex items-center gap-1.5">
                SUBSCRIBE ON YOUTUBE
                <ExternalLink className="w-3.5 h-3.5 text-red-400 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </a>
        </div>
      </header>

      {/* Main Container */}
      {featuredVideo && (
        <div className="space-y-6">
          {/* 1. TOP: 1 BIG FEATURED VIDEO CARD */}
          <div className="cartoon-box overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-[#12111A] border-2 border-[#7C3AED]/50 rounded-3xl relative shadow-[0_20px_50px_rgba(0,0,0,0.8),6px_6px_0px_#7C3AED]">
            <DoodleTape className="absolute -top-3 left-8 z-20 hidden sm:block" />

            {/* Big Video Thumbnail & Play Area (Span 7) */}
            <div className="lg:col-span-7 relative group min-h-[240px] sm:min-h-[360px] bg-[#0A0A0F] overflow-hidden flex items-center justify-center">
              <img
                loading="lazy"
                decoding="async"
                src={featuredVideo.thumbnail}
                alt={featuredVideo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#12111A] via-black/40 to-transparent" />

              {/* Tag */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-red-600/90 text-white font-mono text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-lg border border-red-400/40">
                <Radio className="w-3 h-3 animate-pulse" />
                <span>LATEST UPLOAD</span>
              </div>

              {/* Big Play Button */}
              <button
                onClick={() => setActiveVideoId(featuredVideo.id)}
                className="absolute z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 shadow-[0_0_30px_rgba(239,68,68,0.7)] border-2 border-white/20 cursor-pointer"
                aria-label={`Play ${featuredVideo.title}`}
              >
                <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-white translate-x-0.5" />
              </button>
            </div>

            {/* Featured Video Meta Details (Span 5) */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#12111A] border-t-2 lg:border-t-0 lg:border-l-2 border-[#7C3AED]/40">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs text-[#A78BFA] font-bold mb-3">
                  <span className="flex items-center gap-1.5 bg-[#1A1729] px-2.5 py-1 rounded-lg border border-[#7C3AED]/40">
                    <Calendar className="w-3.5 h-3.5 text-red-400" />
                    {featuredVideo.publishedAt}
                  </span>
                  <span className="text-[#9C94B8]">// PPTS YOUTUBE</span>
                </div>

                <h3 className="text-xl sm:text-2.5xl font-black uppercase text-[#F5F3FF] tracking-tight leading-snug mb-3">
                  {featuredVideo.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#9C94B8] font-medium leading-relaxed mb-4 line-clamp-3">
                  {featuredVideo.description}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#7C3AED]/30">
                <button
                  onClick={() => setActiveVideoId(featuredVideo.id)}
                  className="flex-1 btn-glow py-3 px-4 rounded-xl font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>WATCH VIDEO</span>
                </button>

                <a
                  href={featuredVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#1A1729] hover:bg-[#25203A] text-white rounded-xl border border-[#7C3AED]/50 flex items-center justify-center transition-colors shadow-md shrink-0"
                  aria-label="Open on YouTube"
                  title="Open on YouTube"
                >
                  <ExternalLink className="w-4 h-4 text-red-400" />
                </a>
              </div>
            </div>
          </div>

          {/* 2. BELOW ROW: 3 SMALL VIDEO CARDS */}
          {smallVideos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              {smallVideos.map((vid) => (
                <div
                  key={vid.id}
                  className="group cartoon-box bg-[#12111A] border-2 border-[#7C3AED]/40 hover:border-red-500/70 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-[4px_4px_0px_#7C3AED] hover:shadow-[5px_5px_0px_#EF4444]"
                >
                  {/* Card Thumbnail */}
                  <div
                    className="relative aspect-video bg-[#0A0A0F] overflow-hidden cursor-pointer"
                    onClick={() => setActiveVideoId(vid.id)}
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-red-600/90 group-hover:scale-110 text-white flex items-center justify-center transition-transform shadow-lg border border-white/20">
                        <Play className="w-5 h-5 fill-white translate-x-0.5" />
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 bg-black/80 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-white/10">
                      {vid.publishedAt}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold uppercase text-[#F5F3FF] tracking-wide line-clamp-2 leading-snug group-hover:text-red-400 transition-colors">
                        {vid.title}
                      </h4>
                      <p className="text-[11px] text-[#9C94B8] font-medium leading-relaxed mt-1.5 line-clamp-2">
                        {vid.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-[#7C3AED]/20 font-mono text-xs">
                      <button
                        onClick={() => setActiveVideoId(vid.id)}
                        className="text-red-400 hover:text-red-300 font-extrabold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer text-[11px]"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>PLAY EMBED</span>
                      </button>

                      <a
                        href={vid.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#9C94B8] hover:text-white flex items-center gap-1 text-[10px]"
                      >
                        <span>YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3. VIEW MORE CONTROL BAR */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {hasMoreVideos && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="px-6 py-3 bg-[#1A1729] hover:bg-[#25203A] text-white border-2 border-[#7C3AED]/60 hover:border-[#A78BFA] rounded-2xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-[3px_3px_0px_#7C3AED]"
              >
                <span>
                  {expanded ? "SHOW LESS VIDEOS" : "VIEW MORE VIDEOS"}
                </span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4 text-[#A78BFA]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#A78BFA]" />
                )}
              </button>
            )}

            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#12111A] hover:bg-red-950/40 text-red-400 border-2 border-red-500/60 hover:border-red-500 rounded-2xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-[3px_3px_0px_#EF4444]"
            >
              <YoutubeIcon className="w-4 h-4 text-red-500" />
              <span>VIEW ALL ON YOUTUBE</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Embedded YouTube Modal Player */}
      {activeVideoId && selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-[#12111A] border-2 border-red-500 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(239,68,68,0.5)]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-[#1A1729] border-b border-red-500/40">
              <div className="flex items-center gap-3 truncate pr-4">
                <YoutubeIcon className="w-5 h-5 text-red-500 shrink-0" />
                <h4 className="font-mono text-xs sm:text-sm font-black uppercase text-white truncate">
                  {selectedVideo.title}
                </h4>
              </div>
              <button
                onClick={() => setActiveVideoId(null)}
                className="w-9 h-9 rounded-xl bg-red-600/20 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer border border-red-500/40 shrink-0"
                aria-label="Close Video Player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Responsive Iframe Container */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
                title={selectedVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-[#12111A] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs border-t border-[#7C3AED]/30">
              <p className="text-[#9C94B8] text-center sm:text-left truncate max-w-md">
                {selectedVideo.description}
              </p>
              <a
                href={selectedVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow px-4 py-2 rounded-xl text-white font-black uppercase flex items-center gap-2 text-xs shrink-0"
              >
                <span>OPEN ON YOUTUBE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      <span
        className="absolute bottom-4 right-6 font-mono font-black text-[#A78BFA]/[0.15] text-[10px] pointer-events-none select-none tracking-widest z-0"
        aria-hidden="true"
      >
        AK
      </span>
    </section>
  );
}
