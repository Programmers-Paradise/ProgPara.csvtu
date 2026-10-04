"use client";

import { useRef, useState, useEffect } from "react";
import { ZoomBackground } from "@/components/ZoomBackground";
import { ScrollGraphicalAnimation } from "@/components/ScrollGraphicalAnimation";
import { LoaderOverlay } from "@/components/LoaderOverlay";
import { Navbar } from "@/components/Navbar";
import { ScrollProgressNav } from "@/components/ScrollProgressNav";
import { HeroSection } from "@/components/HeroSection";
import { TeamSection } from "@/components/TeamSection";
import { ClubsSection } from "@/components/ClubsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
//import { EventsSection } from "@/components/EventsSection";
import { YouTubeSection } from "@/components/YouTubeSection";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { ClickSoundEffects } from "@/components/ClickSoundEffects";
import { ReturnToTop } from "@/components/ReturnToTop";
import { BackgroundMusic } from "@/components/BackgroundMusic";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [loaderFinished, setLoaderFinished] = useState(false);
  const audioTriggerRef = useRef<(() => void) | null>(null);

  // Handle explicit enter click from LoaderOverlay
  const handleLoaderEnter = () => {
    if (audioTriggerRef.current) {
      audioTriggerRef.current();
    }
    setLoaderFinished(true);
  };

  // Ensure page always opens at top on load / refresh
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center overflow-x-hidden">
      {/* Custom Spring Follower Cursor */}
      <CustomCursor />

      {/* Global Interactive Button Click Sound Effects */}
      <ClickSoundEffects />

      {/* Sticky Scroll Progress Bar & Floating Dot Navigation */}
      <ScrollProgressNav activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Background zoom on scroll */}
      <ZoomBackground />

      {/* Interactive scroll-driven graphical animations & code stream */}
      <ScrollGraphicalAnimation />

      {/* Interactive canvas loading screen with explicit Enter button */}
      <LoaderOverlay onEnter={handleLoaderEnter} />

      {/* Background Calm Ambient Music Player */}
      <BackgroundMusic
        startPlay={loaderFinished}
        onAudioReady={(trigger) => {
          audioTriggerRef.current = trigger;
        }}
      />

      {/* Floating Return to Top Button */}
      <ReturnToTop />

      {/* Main page content wrapper */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <Navbar activeSection={activeSection} />

        <div className="w-full flex flex-col items-center gap-4 sm:gap-16 pt-2 sm:pt-4">
          <HeroSection isLoaderFinished={loaderFinished} />
          <TeamSection />
          <ClubsSection />
          <ProjectsSection />
          <AboutSection />
          {/* <EventsSection /> */}
          <YouTubeSection />
          <GallerySection />
          <ContactSection />
          <Footer />
        </div>
      </div>
    </main>
  );
}