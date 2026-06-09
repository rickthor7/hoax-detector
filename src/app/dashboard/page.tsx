"use client";

import Navbar from "@/components/sections/Navbar";
import { Activity, Shield, AlertTriangle, CheckCircle, XCircle, TrendingUp } from "lucide-react";

const detections = [
  { id: 1, type: "hoax", source: "WhatsApp", title: "Bantuan Rp 50 juta", confidence: 97, time: "2 menit lalu" },
  { id: 2, type: "safe", source: "Twitter", title: "Info cuaca BMKG", confidence: 92, time: "5 menit lalu" },
  { id: 3, type: "hoax", source: "Facebook", title: "Obat penyembuh semua penyakit", confidence: 99, time: "8 menit lalu" },
  { id: 4, type: "warning", source: "Instagram", title: "Foto manipulasi pilkada", confidence: 78, time: "12 menit lalu" },
  { id: 5, type: "hoax", source: "TikTok", title: "AI prediksi togel", confidence: 95, time: "15 menit lalu" },
  { id: 6, type: "safe", source: "Website", title: "Pengumuman resmi KPU", confidence: 88, time: "20 menit lalu" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={false} />
      <div className="pt-12 pb-24">
        <section className="px-4 pt-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { label: "Hoaks", value: "1,247", icon: XCircle, color: "text-red-custom bg-red-surface border-red-custom" },
                { label: "Aman", value: "3,891", icon: CheckCircle, color: "text-green-custom bg-green-surface border-green-custom" },
                { label: "Curiga", value: "432", icon: AlertTriangle, color: "text-orange-custom bg-orange-surface border-orange-custom" },
              ].map((stat) => (
                <div key={stat.label} className={`p-3 rounded-xl border ${stat.color}`}>
                  <stat.icon className="w-4 h-4 mb-1" />
                  <p className="text-lg font-bold">{stat.value}</p>
                  <p className="text-[10px] opacity-70">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Feed */}
            <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-2">Deteksi Terbaru</h2>
            <div className="space-y-2">
              {detections.map((item) => (
                <div key={item.id} className="p-3 rounded-xl bg-white dark:bg-[#141428] border border-gray-200 dark:border-[#2a2a4a] flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    item.type === "hoax" ? "bg-red-surface" : item.type === "warning" ? "bg-orange-surface" : "bg-green-surface"
                  }`}>
                    {item.type === "hoax" ? <XCircle className="w-4 h-4 text-red-custom" /> : item.type === "warning" ? <AlertTriangle className="w-4 h-4 text-orange-custom" /> : <CheckCircle className="w-4 h-4 text-green-custom" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 truncate">{item.title}</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400">{item.source} · {item.time}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    item.type === "hoax" ? "bg-red-surface text-red-custom" : item.type === "warning" ? "bg-orange-surface text-orange-custom" : "bg-green-surface text-green-custom"
                  }`}>{item.confidence}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
