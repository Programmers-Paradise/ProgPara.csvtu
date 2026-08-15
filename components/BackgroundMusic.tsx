"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Sliders,
  ChevronDown,
  Music,
  Minimize2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BG_TRACKS } from "@/data/musicData";

interface BackgroundMusicProps {
  startPlay?: boolean;
  onAudioReady?: (trigger: () => void) => void;
}

export function BackgroundMusic({
  startPlay = true,
  onAudioReady,
}: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true); // Default to PLAY state when getting into website
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.2); // Low sound & calm (20% default)
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const hasStartedRef = useRef(false);

  const currentTrack = BG_TRACKS[currentTrackIndex];

  const isMutedRef = useRef(isMuted);
  const volumeRef = useRef(volume);
  const isUserPausedRef = useRef(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
    volumeRef.current = volume;
  }, [isMuted, volume]);

  // Helper to attempt play
  const attemptPlay = useCallback(() => {
    if (!audioRef.current || isUserPausedRef.current) return;

    const audio = audioRef.current;
    audio.muted = isMutedRef.current;
    audio.volume = isMutedRef.current ? 0 : volumeRef.current;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setHasStarted(true);
          hasStartedRef.current = true;
        })
        .catch(() => {
          if (isUserPausedRef.current) return;
          // Fallback to muted autoplay (always allowed by browsers)
          audio.muted = true;
          const mutedPlayPromise = audio.play();
          if (mutedPlayPromise !== undefined) {
            mutedPlayPromise
              .then(() => {
                setIsPlaying(true);
                setHasStarted(true);
              })
              .catch(() => {
                setIsPlaying(true);
              });
          }
        });
    }
  }, []);

  // Sync volume & muted state with audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  // Attempt play immediately on mount and whenever startPlay changes
  useEffect(() => {
    if (!isUserPausedRef.current) {
      attemptPlay();
    }
  }, [startPlay, attemptPlay]);

  // Callback to unmute & ensure audio is playing on user interaction
  const unmuteAndPlay = useCallback(() => {
    if (!audioRef.current || isUserPausedRef.current) return;

    const audio = audioRef.current;

    // Safety guard: prevent double-firing play() if audio is already unmuted and actively playing
    if (hasStartedRef.current && !audio.muted && !audio.paused) {
      return;
    }

    audio.muted = isMutedRef.current;
    audio.volume = isMutedRef.current ? 0 : volumeRef.current;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setHasStarted(true);
          hasStartedRef.current = true;
        })
        .catch(() => {});
    }
  }, []);

  // Expose unmuteAndPlay to parent via onAudioReady callback
  useEffect(() => {
    if (onAudioReady) {
      onAudioReady(unmuteAndPlay);
    }
  }, [onAudioReady, unmuteAndPlay]);

  // Seamless auto-unmute & play on ANY click/tap/key anywhere on the page.
  // Registered only on `document` (capture phase) — window + document both
  // firing was causing every interaction to trigger this handler twice.
  useEffect(() => {
    const interactionEvents = [
      "pointerdown",
      "click",
      "touchstart",
      "keydown",
    ];

    interactionEvents.forEach((evt) => {
      document.addEventListener(evt, unmuteAndPlay, { capture: true });
    });

    return () => {
      interactionEvents.forEach((evt) => {
        document.removeEventListener(evt, unmuteAndPlay, {
          capture: true,
        } as any);
      });
    };
  }, [unmuteAndPlay]);

  // Play / Pause toggle
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      isUserPausedRef.current = true;
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      isUserPausedRef.current = false;
      audioRef.current.muted = false;
      attemptPlay();
    }
  };

  // Mute / Unmute toggle
  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  // Next Track — a deliberate user action should always resume playback,
  // even if the player was previously paused.
  const handleNextTrack = () => {
    isUserPausedRef.current = false;
    const nextIdx = (currentTrackIndex + 1) % BG_TRACKS.length;
    setCurrentTrackIndex(nextIdx);
  };

  // Prev Track — same rationale as handleNextTrack
  const handlePrevTrack = () => {
    isUserPausedRef.current = false;
    const prevIdx = (currentTrackIndex - 1 + BG_TRACKS.length) % BG_TRACKS.length;
    setCurrentTrackIndex(prevIdx);
  };

  // Select Track — same rationale as handleNextTrack
  const handleSelectTrack = (index: number) => {
    isUserPausedRef.current = false;
    setCurrentTrackIndex(index);
  };

  // When track index changes, change src and keep playing if previously playing or requested
  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.src = BG_TRACKS[currentTrackIndex].src;
    audioRef.current.load();

    if (isPlaying || hasStarted) {
      attemptPlay();
    }
  }, [currentTrackIndex]);

  // Auto-play next track when current ends
  const handleTrackEnded = () => {
    handleNextTrack();
  };

  return (
    <>
      {/* Hidden Audio Element. `autoPlay` removed — attemptPlay() already
          handles initial playback (with muted-fallback), so keeping both
          caused two competing play() calls on mount. */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onEnded={handleTrackEnded}
        preload="auto"
      />

      {/* Floating Audio Controller */}
      <div className="fixed bottom-6 left-6 z-40 max-w-[calc(100vw-3rem)] sm:max-w-md select-none font-sans">
        <AnimatePresence mode="wait">
          {isMinimized ? (
            /* Minimized Icon Widget */
            <motion.button
              key="minimized"
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={() => setIsMinimized(false)}
              className="bg-[#12111A]/95 backdrop-blur-xl border-2 border-[#7C3AED]/60 hover:border-[#A78BFA] p-3 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(167,139,250,0.6)] hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 group text-[#F5F3FF]"
              aria-label="Expand background music player"
              title="Expand Music Player"
            >
              <div className="relative flex items-center justify-center">
                <Music className="w-5 h-5 text-[#A78BFA] group-hover:text-white transition-colors animate-pulse" />
                {isPlaying && !isMuted && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full animate-ping" />
                )}
              </div>
              <div className="flex flex-col items-start hidden sm:flex pr-1">
                <span className="font-mono text-[9px] font-black text-[#A78BFA] tracking-wider uppercase leading-none">
                  MUSIC
                </span>
                <span className="font-mono text-[10px] font-bold text-[#9C94B8] max-w-[80px] truncate leading-tight mt-0.5">
                  {isPlaying ? "Playing" : "Paused"}
                </span>
              </div>
            </motion.button>
          ) : isExpanded ? (
            /* Expanded Drawer */
            <motion.div
              key="expanded"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-[#12111A]/95 backdrop-blur-xl border-2 border-[#7C3AED]/60 rounded-3xl p-5 shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(124,58,237,0.3)] w-80 sm:w-88 flex flex-col gap-4 text-[#F5F3FF]"
            >
              {/* Top Header */}
              <div className="flex items-center justify-between border-b border-[#7C3AED]/30 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#7C3AED]/30 border border-[#7C3AED] flex items-center justify-center">
                    <Music className="w-4 h-4 text-[#C4B5FD] animate-pulse" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-black text-[#A78BFA] tracking-wider uppercase block leading-none">
                      BACKGROUND MUSIC
                    </span>
                    <span className="font-sans font-bold text-xs text-[#F5F3FF]">
                      Calm Ambient Audio
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Minimize Button */}
                  <button
                    onClick={() => {
                      setIsExpanded(false);
                      setIsMinimized(true);
                    }}
                    className="p-1.5 rounded-xl bg-[#1A1729] hover:bg-[#7C3AED]/40 border border-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
                    aria-label="Minimize music player"
                    title="Minimize"
                  >
                    <Minimize2 className="w-4 h-4" />
                  </button>

                  {/* Collapse to compact */}
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="p-1.5 rounded-xl bg-[#1A1729] hover:bg-[#7C3AED]/40 border border-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
                    aria-label="Close track drawer"
                    title="Collapse menu"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Track Selection List */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] font-bold text-[#9C94B8] tracking-widest uppercase">
                  SELECT TRACK
                </span>
                <div className="flex flex-col gap-1.5">
                  {BG_TRACKS.map((track, idx) => {
                    const isSelected = idx === currentTrackIndex;
                    return (
                      <button
                        key={track.id}
                        onClick={() => handleSelectTrack(idx)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all text-left cursor-pointer ${
                          isSelected
                            ? "bg-[#7C3AED]/25 border-[#A78BFA] text-white shadow-[0_0_15px_rgba(167,139,250,0.3)]"
                            : "bg-[#161424]/80 border-[#7C3AED]/20 text-[#9C94B8] hover:text-white hover:border-[#7C3AED]/50 hover:bg-[#1D1A30]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          {isSelected && isPlaying ? (
                            <div className="flex items-end gap-[2px] h-3 w-3 shrink-0">
                              <span className="w-[3px] bg-[#A78BFA] rounded-full animate-[bounce_0.8s_infinite_100ms] h-full" />
                              <span className="w-[3px] bg-[#A78BFA] rounded-full animate-[bounce_0.8s_infinite_300ms] h-2/3" />
                              <span className="w-[3px] bg-[#A78BFA] rounded-full animate-[bounce_0.8s_infinite_200ms] h-4/5" />
                            </div>
                          ) : (
                            <span className="font-mono text-xs font-bold text-[#7C3AED] shrink-0">
                              0{idx + 1}
                            </span>
                          )}
                          <span className="font-mono text-xs font-bold truncate">
                            {track.title}
                          </span>
                        </div>

                        {isSelected && (
                          <span className="font-mono text-[9px] font-black uppercase px-2 py-0.5 bg-[#7C3AED] text-white rounded-md shrink-0 shadow-sm">
                            PLAYING
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main Playback Controls */}
              <div className="flex items-center justify-center gap-4 bg-[#161424] p-3 rounded-2xl border border-[#7C3AED]/30">
                <button
                  onClick={handlePrevTrack}
                  className="p-2 rounded-xl text-[#C4B5FD] hover:text-white hover:bg-[#7C3AED]/30 transition-all cursor-pointer"
                  aria-label="Previous track"
                  title="Previous track"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  onClick={togglePlay}
                  className="p-3 rounded-xl bg-[#7C3AED] text-white hover:bg-[#8B5CF6] hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(124,58,237,0.6)] cursor-pointer"
                  aria-label={isPlaying ? "Pause music" : "Play music"}
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>

                <button
                  onClick={handleNextTrack}
                  className="p-2 rounded-xl text-[#C4B5FD] hover:text-white hover:bg-[#7C3AED]/30 transition-all cursor-pointer"
                  aria-label="Next track"
                  title="Next track"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Volume Slider & Mute Toggle */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-xl bg-[#1A1729] hover:bg-[#7C3AED]/30 border border-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors cursor-pointer shrink-0"
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-red-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#A78BFA]" />
                  )}
                </button>

                <div className="flex-1 flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setVolume(val);
                      if (val > 0 && isMuted) setIsMuted(false);
                    }}
                    className="w-full h-1.5 bg-[#1A1729] rounded-lg appearance-none cursor-pointer accent-[#A78BFA]"
                    aria-label="Music volume"
                  />
                  <span className="font-mono text-[10px] font-bold text-[#A78BFA] w-8 text-right shrink-0">
                    {isMuted ? "0%" : `${Math.round(volume * 100)}%`}
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Compact Floating Badge */
            <motion.div
              key="compact"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-[#12111A]/95 backdrop-blur-xl border-2 border-[#7C3AED]/50 hover:border-[#A78BFA] rounded-2xl p-2.5 sm:p-3 shadow-[0_8px_30px_rgba(0,0,0,0.7),0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(167,139,250,0.5)] transition-all flex items-center gap-2.5 sm:gap-3 text-[#F5F3FF]"
            >
              {/* Equalizer Visualizer Icon */}
              <button
                onClick={() => setIsExpanded(true)}
                className="flex items-center gap-2 bg-[#1A1729] px-2.5 py-1.5 rounded-xl border border-[#7C3AED]/40 hover:border-[#A78BFA] transition-colors cursor-pointer group"
                aria-label="Expand music player controls"
                title="Expand music player"
              >
                <div className="flex items-end gap-[2px] h-3.5 w-3.5">
                  {isPlaying && !isMuted ? (
                    <>
                      <span className="w-[3px] bg-[#A78BFA] rounded-full animate-[bounce_0.8s_infinite_100ms] h-full" />
                      <span className="w-[3px] bg-[#C4B5FD] rounded-full animate-[bounce_0.8s_infinite_300ms] h-2/3" />
                      <span className="w-[3px] bg-[#7C3AED] rounded-full animate-[bounce_0.8s_infinite_200ms] h-4/5" />
                    </>
                  ) : (
                    <>
                      <span className="w-[3px] bg-[#9C94B8] rounded-full h-1/3" />
                      <span className="w-[3px] bg-[#9C94B8] rounded-full h-2/3" />
                      <span className="w-[3px] bg-[#9C94B8] rounded-full h-1/2" />
                    </>
                  )}
                </div>
                <span className="hidden sm:inline font-mono text-[10px] font-black text-[#A78BFA] tracking-wider uppercase group-hover:text-white transition-colors">
                  MUSIC
                </span>
              </button>

              {/* Current Track Label */}
              <div
                onClick={() => setIsExpanded(true)}
                className="flex flex-col cursor-pointer max-w-[100px] sm:max-w-[140px] overflow-hidden"
              >
                <span className="font-mono text-[9px] font-bold text-[#9C94B8] uppercase tracking-wider leading-none">
                  {isPlaying ? "NOW PLAYING" : "BG MUSIC"}
                </span>
                <span className="font-mono text-xs font-bold text-white truncate leading-tight mt-0.5">
                  {currentTrack.title}
                </span>
              </div>

              {/* Compact Quick Buttons */}
              <div className="flex items-center gap-1 sm:gap-1.5 border-l border-[#7C3AED]/30 pl-2 sm:pl-2.5">
                {/* Play/Pause */}
                <button
                  onClick={togglePlay}
                  className="p-1.5 rounded-lg bg-[#7C3AED] text-white hover:bg-[#8B5CF6] hover:scale-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(124,58,237,0.5)] cursor-pointer"
                  aria-label={isPlaying ? "Pause background music" : "Play background music"}
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  )}
                </button>

                {/* Next Track */}
                <button
                  onClick={handleNextTrack}
                  className="p-1.5 rounded-lg bg-[#1A1729] hover:bg-[#7C3AED]/40 border border-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
                  aria-label="Next track"
                  title="Next Track"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>

                {/* Mute Toggle */}
                <button
                  onClick={toggleMute}
                  className="p-1.5 rounded-lg bg-[#1A1729] hover:bg-[#7C3AED]/40 border border-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
                  aria-label={isMuted ? "Unmute music" : "Mute music"}
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-3.5 h-3.5 text-red-400" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-[#A78BFA]" />
                  )}
                </button>

                {/* Settings / Expand */}
                <button
                  onClick={() => setIsExpanded(true)}
                  className="p-1.5 rounded-lg bg-[#1A1729] hover:bg-[#7C3AED]/40 border border-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
                  aria-label="Open track menu"
                  title="Track Selector & Volume"
                >
                  <Sliders className="w-3.5 h-3.5" />
                </button>

                {/* Minimize Button */}
                <button
                  onClick={() => setIsMinimized(true)}
                  className="p-1.5 rounded-lg bg-[#1A1729] hover:bg-[#7C3AED]/40 border border-[#7C3AED]/30 text-[#C4B5FD] hover:text-white transition-colors cursor-pointer"
                  aria-label="Minimize music player"
                  title="Minimize Player"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}