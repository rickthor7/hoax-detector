"use client";

import { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import { Zap } from "lucide-react";

export default function DetectorPage() {
  const [detectorOn, setDetectorOn] = useState(false);
  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={detectorOn} />
      <div className="pt-12 pb-24">
        <section className="px-4 pt-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">Detector</h1>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-[#141428] border border-gray-200 dark:border-[#2a2a4a] text-center">
              <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 transition-all ${detectorOn ? "ig-gradient" : "bg-gray-100 dark:bg-[#1e1e3a]"}`}>
                <Zap className={`w-8 h-8 ${detectorOn ? "text-white" : "text-gray-400 dark:text-gray-500"}`} />
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">HoaxGuard Detector</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                {detectorOn ? "Aktif — melindungi dari hoaks secara real-time" : "Nonaktif — tap untuk mengaktifkan"}
              </p>
              <button onClick={() => setDetectorOn(!detectorOn)}
                className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${detectorOn ? "bg-gray-200 dark:bg-[#2a2a4a] text-gray-700 dark:text-gray-300" : "ig-gradient text-white shadow-lg shadow-purple-500/20"}`}
              >
                {detectorOn ? "Nonaktifkan" : "Aktifkan Detector"}
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
