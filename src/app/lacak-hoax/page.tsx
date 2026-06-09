"use client";

import Navbar from "@/components/sections/Navbar";
import { MapPin, Clock, Globe, TrendingUp, Radio, Navigation } from "lucide-react";

const trackingData = [
  {
    id: 1,
    title: "Hoaks Bantuan Sosial Rp 50 Juta",
    origin: "Jakarta Selatan",
    spreadPath: ["Jakarta", "Bekasi", "Depok", "Bogor", "Tangerang"],
    status: "active",
    currentReach: 12470,
    platforms: ["WhatsApp", "Facebook"],
    firstDetected: "2 Mar 2026, 08:15",
    velocity: "+2,340/jam",
    trend: "increasing",
  },
  {
    id: 2,
    title: "Misinformasi Vaksin Berbahaya",
    origin: "Surabaya",
    spreadPath: ["Surabaya", "Sidoarjo", "Gresik", "Malang"],
    status: "active",
    currentReach: 8320,
    platforms: ["TikTok", "YouTube"],
    firstDetected: "3 Mar 2026, 14:22",
    velocity: "+1,890/jam",
    trend: "increasing",
  },
  {
    id: 3,
    title: "Investasi Bodong BUMN Crypto",
    origin: "Bandung",
    spreadPath: ["Bandung", "Jakarta", "Semarang", "Yogyakarta"],
    status: "slowing",
    currentReach: 5650,
    platforms: ["Telegram", "WhatsApp"],
    firstDetected: "1 Mar 2026, 19:45",
    velocity: "+320/jam",
    trend: "decreasing",
  },
  {
    id: 4,
    title: "Foto Manipulasi Pilkada Sulsel",
    origin: "Makassar",
    spreadPath: ["Makassar", "Bone", "Gowa", "Maros"],
    status: "contained",
    currentReach: 2140,
    platforms: ["Facebook", "Twitter"],
    firstDetected: "28 Feb 2026, 11:30",
    velocity: "+45/jam",
    trend: "decreasing",
  },
  {
    id: 5,
    title: "Prediksi Togel Berbasis AI",
    origin: "Medan",
    spreadPath: ["Medan", "Deliserdang", "Binjai"],
    status: "active",
    currentReach: 3780,
    platforms: ["TikTok", "Instagram"],
    firstDetected: "3 Mar 2026, 22:10",
    velocity: "+560/jam",
    trend: "stable",
  },
];

function StatusBadge({ status }: { status: string }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-surface text-red-custom">
        <Radio className="w-2.5 h-2.5" />
        Aktif
      </span>
    );
  }
  if (status === "slowing") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-surface text-orange-custom">
        <Clock className="w-2.5 h-2.5" />
        Melambat
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-surface text-green-custom">
      <Navigation className="w-2.5 h-2.5" />
      Terkendali
    </span>
  );
}

function TrendIndicator({ trend }: { trend: string }) {
  if (trend === "increasing") {
    return (
      <span className="text-[10px] font-semibold text-red-custom flex items-center gap-0.5">
        <TrendingUp className="w-2.5 h-2.5" />
        Naik
      </span>
    );
  }
  if (trend === "decreasing") {
    return (
      <span className="text-[10px] font-semibold text-green-custom flex items-center gap-0.5">
        <TrendingUp className="w-2.5 h-2.5 rotate-180" />
        Turun
      </span>
    );
  }
  return (
    <span className="text-[10px] font-semibold text-blue-custom flex items-center gap-0.5">
      <Radio className="w-2.5 h-2.5" />
      Stabil
    </span>
  );
}

export default function LacakHoaxPage() {
  const totalReach = trackingData.reduce((sum, t) => sum + t.currentReach, 0);
  const activeCount = trackingData.filter((t) => t.status === "active").length;

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={false} />
      <div className="pt-12 pb-24">
        <section className="px-4 pt-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Lacak Hoax
              </h1>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="p-3 rounded-xl bg-red-surface border border-red-custom">
                <Radio className="w-4 h-4 text-red-custom mb-1" />
                <p className="text-lg font-bold text-red-custom">{activeCount}</p>
                <p className="text-[10px] text-red-custom opacity-70">Aktif</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-surface border border-blue-custom">
                <MapPin className="w-4 h-4 text-blue-custom mb-1" />
                <p className="text-lg font-bold text-blue-custom">
                  {totalReach.toLocaleString()}
                </p>
                <p className="text-[10px] text-blue-custom opacity-70">Jangkauan</p>
              </div>
              <div className="p-3 rounded-xl bg-purple-surface border border-purple-custom">
                <Globe className="w-4 h-4 text-purple-custom mb-1" />
                <p className="text-lg font-bold text-purple-custom">{trackingData.length}</p>
                <p className="text-[10px] text-purple-custom opacity-70">Pelacakan</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="p-6 rounded-xl bg-gray-50 dark:bg-[#141428] border border-gray-200 dark:border-[#2a2a4a] mb-4 flex flex-col items-center justify-center">
              <MapPin className="w-10 h-10 text-[#1877f2] dark:text-blue-400 mb-2" />
              <p className="text-xs font-semibold text-gray-900 dark:text-gray-100">
                Peta Penyebaran Hoaks
              </p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400">
                Visualisasi sebaran realtime — segera hadir
              </p>
            </div>

            {/* Tracking Entries */}
            <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-2">
              Pelacakan Aktif
            </h2>
            <div className="space-y-2">
              {trackingData.map((track) => (
                <div
                  key={track.id}
                  className="p-3 rounded-xl bg-white dark:bg-[#141428] border border-gray-200 dark:border-[#2a2a4a]"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 flex-1">
                      {track.title}
                    </p>
                    <StatusBadge status={track.status} />
                  </div>

                  {/* Spread Path */}
                  <div className="flex items-center gap-1 mb-2 flex-wrap">
                    <MapPin className="w-2.5 h-2.5 text-red-custom shrink-0" />
                    {track.spreadPath.map((city, idx) => (
                      <span key={idx} className="flex items-center gap-1">
                        <span className="text-[10px] text-gray-600 dark:text-gray-300 font-medium">
                          {city}
                        </span>
                        {idx < track.spreadPath.length - 1 && (
                          <span className="text-[8px] text-gray-300 dark:text-gray-600">→</span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-[10px] text-gray-400 dark:text-gray-500 mb-1.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />
                      {track.firstDetected}
                    </span>
                    <span className="font-semibold text-gray-500 dark:text-gray-400">
                      {track.currentReach.toLocaleString()} orang
                    </span>
                    <TrendIndicator trend={track.trend} />
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    {track.platforms.map((p) => (
                      <span
                        key={p}
                        className="text-[9px] font-medium px-1.5 py-0.5 rounded-md bg-blue-surface text-blue-custom"
                      >
                        {p}
                      </span>
                    ))}
                    <span className="ml-auto text-[9px] text-gray-400 dark:text-gray-500 font-medium">
                      {track.velocity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
