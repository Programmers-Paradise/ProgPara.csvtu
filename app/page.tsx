"use client";

import { useEffect } from "react";
import { ZoomBackground } from "@/components/ZoomBackground";
import { LoaderOverlay } from "@/components/LoaderOverlay";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TeamSection } from "@/components/TeamSection";
import { ClubsSection } from "@/components/ClubsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { EventsSection } from "@/components/EventsSection";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { ReturnToTop } from "@/components/ReturnToTop";

export default function Home() {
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

      {/* Background zoom on scroll */}
      <ZoomBackground />

      {/* Interactive canvas loading screen */}
      <LoaderOverlay />

      {/* Floating Return to Top Button */}
      <ReturnToTop />

      {/* Main page content wrapper */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <Navbar />

        <div className="w-full flex flex-col items-center gap-12 sm:gap-16 pt-4">
          <HeroSection />
          <TeamSection />
          <ClubsSection />
          <ProjectsSection />
          <AboutSection />
          <EventsSection />
          <GallerySection />
          <ContactSection />
          <Footer />
        </div>
      </div>
    </main>
  );
}