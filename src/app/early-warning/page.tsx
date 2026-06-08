"use client";

import Navbar from "@/components/sections/Navbar";
import { AlertTriangle, Bell, Clock, Shield, TrendingUp, Zap } from "lucide-react";

const alerts = [
  {
    id: 1,
    severity: "critical",
    title: "Lonjakan hoaks bantuan sosial",
    description: "Terdeteksi 847 konten hoaks bantuan sosial palsu dalam 24 jam terakhir",
    source: "Multi-platform",
    time: "5 menit lalu",
    count: 847,
  },
  {
    id: 2,
    severity: "critical",
    title: "Misinformasi vaksin menyebar",
    description: "Video klaim vaksin berbahaya viral di TikTok dan Facebook",
    source: "TikTok, Facebook",
    time: "18 menit lalu",
    count: 512,
  },
  {
    id: 3,
    severity: "warning",
    title: "Foto manipulasi pilkada",
    description: "Dokumentasi foto hasil editan terkait pilkada Sulawesi",
    source: "WhatsApp, Twitter",
    time: "42 menit lalu",
    count: 234,
  },
  {
    id: 4,
    severity: "warning",
    title: "Skema investasi bodong",
    description: "Ponzi scheme baru mengatasnamakan BUMN beredar di Telegram",
    source: "Telegram",
    time: "1 jam lalu",
    count: 156,
  },
  {
    id: 5,
    severity: "watch",
    title: "Klaim produk herbal",
    description: "Iklan obat herbal klaim menyembuhkan diabetes tanpa bukti ilmiah",
    source: "Instagram",
    time: "2 jam lalu",
    count: 89,
  },
  {
    id: 6,
    severity: "watch",
    title: "Prediksi togel berbasis AI",
    description: "Akun TikTok menjual prediksi nomor togel menggunakan AI",
    source: "TikTok",
    time: "3 jam lalu",
    count: 67,
  },
];

function SeverityBadge({ severity }: { severity: string }) {
  if (severity === "critical") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-surface text-red-custom border border-red-custom">
        <Zap className="w-2.5 h-2.5" />
        KRITIS
      </span>
    );
  }
  if (severity === "warning") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-surface text-orange-custom border border-orange-custom">
        <AlertTriangle className="w-2.5 h-2.5" />
        PERINGATAN
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-surface text-blue-custom border border-blue-custom">
      <Bell className="w-2.5 h-2.5" />
      PANTAUAN
    </span>
  );
}

export default function EarlyWarningPage() {
  const criticalCount = alerts.filter((a) => a.severity === "critical").length;
  const warningCount = alerts.filter((a) => a.severity === "warning").length;
  const totalCount = alerts.reduce((sum, a) => sum + a.count, 0);

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={false} />
      <div className="pt-12 pb-24">
        <section className="px-4 pt-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Early Warning
              </h1>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="p-3 rounded-xl bg-red-surface border border-red-custom">
                <Zap className="w-4 h-4 text-red-custom mb-1" />
                <p className="text-lg font-bold text-red-custom">{criticalCount}</p>
                <p className="text-[10px] text-red-custom opacity-70">Kritis</p>
              </div>
              <div className="p-3 rounded-xl bg-orange-surface border border-orange-custom">
                <AlertTriangle className="w-4 h-4 text-orange-custom mb-1" />
                <p className="text-lg font-bold text-orange-custom">{warningCount}</p>
                <p className="text-[10px] text-orange-custom opacity-70">Peringatan</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-surface border border-blue-custom">
                <TrendingUp className="w-4 h-4 text-blue-custom mb-1" />
                <p className="text-lg font-bold text-blue-custom">
                  {totalCount.toLocaleString()}
                </p>
                <p className="text-[10px] text-blue-custom opacity-70">Total Konten</p>
              </div>
            </div>

            {/* Alert List */}
            <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-2">
              Peringatan Aktif
            </h2>
            <div className="space-y-2">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-3 rounded-xl bg-white dark:bg-[#141428] border border-gray-200 dark:border-[#2a2a4a]"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 flex-1">
                      {alert.title}
                    </p>
                    <SeverityBadge severity={alert.severity} />
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-2">
                    {alert.description}
                  </p>
                  <div className="flex items-center gap-3 text-[10px] text-gray-400 dark:text-gray-500">
                    <span className="flex items-center gap-1">
                      <Shield className="w-2.5 h-2.5" />
                      {alert.source}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />
                      {alert.time}
                    </span>
                    <span className="ml-auto font-semibold text-gray-500 dark:text-gray-400">
                      {alert.count} konten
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
