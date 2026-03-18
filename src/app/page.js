"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EidGreeting from "@/components/EidGreeting";
import CountdownTimer from "@/components/CountdownTimer";
import LanternSection from "@/components/LanternSection";
import GiftSection from "@/components/GiftSection";
import GallerySection from "@/components/GallerySection";
import WishesSection from "@/components/WishesSection";
import Footer from "@/components/Footer";

// Load canvas-based components only on client (no SSR)
const FireworksCanvas = dynamic(() => import("@/components/FireworksCanvas"), { ssr: false });
const ParticlesBackground = dynamic(() => import("@/components/ParticlesBackground"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen" dir="rtl">
      {/* Background layers */}
      <ParticlesBackground />
      <FireworksCanvas />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <HeroSection />
      <EidGreeting />
      <CountdownTimer />
      <LanternSection />
      <GiftSection />
      <GallerySection />
      <WishesSection />
      <Footer />
    </main>
  );
}
