"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  const [detectorOn, setDetectorOn] = useState(false);
  
  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={detectorOn} />
      <div className="pt-14">
        {children}
      </div>
      <Footer />
    </main>
  );
}
