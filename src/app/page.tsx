"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import DashboardSection from "@/components/sections/DashboardSection";
import EarlyWarningSection from "@/components/sections/EarlyWarningSection";
import BlogSection from "@/components/sections/BlogSection";
import BlockchainSection from "@/components/sections/BlockchainSection";
import Footer from "@/components/sections/Footer";

const DetectionDemo = dynamic(
  () => import("@/components/sections/DetectionDemo"),
  { ssr: false }
);
const SpreadTrackerSection = dynamic(
  () => import("@/components/sections/SpreadTrackerSection"),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="min-h-screen bg-[oklch(0.1_0.02_260)]">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <DashboardSection />
      <DetectionDemo />
      <EarlyWarningSection />
      <SpreadTrackerSection />
      <BlogSection />
      <BlockchainSection />
      <Footer />
    </main>
  );
}
