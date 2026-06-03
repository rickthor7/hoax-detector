"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  Bell,
  Clock,
  TrendingUp,
  Shield,
  Zap,
  X,
  ChevronRight,
} from "lucide-react";

interface Alert {
  id: number;
  level: "critical" | "high" | "medium";
  title: string;
  description: string;
  platform: string;
  time: string;
  trend: string;
}

const alerts: Alert[] = [
  {
    id: 1,
    level: "critical",
    title: "Video Deepfake Pejabat Viral",
    description:
      "Video manipulasi wajah pejabat pemerintah sedang viral di Twitter/X dan WhatsApp. Telah mencapai 50K+ interaksi dalam 2 jam.",
    platform: "Twitter/X, WhatsApp",
    time: "2 menit lalu",
    trend: "+340% penyebaran",
  },
  {
    id: 2,
    level: "high",
    title: "Klaim Bantuan Fiktif Meluas",
    description:
      "Pesan berantai tentang bantuan pemerintah fiktif menyebar cepat di Facebook dan WhatsApp. Modus penipuan data pribadi terdeteksi.",
    platform: "Facebook, WhatsApp",
    time: "15 menit lalu",
    trend: "+180% penyebaran",
  },
  {
    id: 3,
    level: "medium",
    title: "Informasi Kesehatan Menyesatkan",
    description:
      "Konten tentang obat alternatif yang tidak terbukti ilmiah sedang tren di TikTok. Belum terkonfirmasi sebagai hoaks penuh.",
    platform: "TikTok",
    time: "1 jam lalu",
    trend: "+45% penyebaran",
  },
  {
    id: 4,
    level: "critical",
    title: "Foto Manipulasi Bencana Alam",
    description:
      "Foto editan bencana alam yang tidak terjadi sedang viral. Dapat memicu kepanikan masyarakat.",
    platform: "Instagram, Facebook",
    time: "3 jam lalu",
    trend: "+520% penyebaran",
  },
];

export default function EarlyWarningSection() {
  const [activeAlerts, setActiveAlerts] = useState(alerts);
  const [dismissedIds, setDismissedIds] = useState<number[]>([]);
  const [showNotification, setShowNotification] = useState(false);

  // Simulate incoming notification
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const dismissAlert = (id: number) => {
    setDismissedIds((prev) => [...prev, id]);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "critical":
        return {
          bg: "bg-rose-500/10",
          border: "border-rose-500/30",
          text: "text-rose-400",
          badge: "bg-rose-500/20 text-rose-400",
          pulse: "bg-rose-400",
        };
      case "high":
        return {
          bg: "bg-amber-500/10",
          border: "border-amber-500/30",
          text: "text-amber-400",
          badge: "bg-amber-500/20 text-amber-400",
          pulse: "bg-amber-400",
        };
      case "medium":
        return {
          bg: "bg-cyan-500/10",
          border: "border-cyan-500/30",
          text: "text-cyan-400",
          badge: "bg-cyan-500/20 text-cyan-400",
          pulse: "bg-cyan-400",
        };
      default:
        return {
          bg: "bg-gray-500/10",
          border: "border-gray-500/30",
          text: "text-gray-400",
          badge: "bg-gray-500/20 text-gray-400",
          pulse: "bg-gray-400",
        };
    }
  };

  const getLevelLabel = (level: string) => {
    switch (level) {
      case "critical":
        return "KRITIS";
      case "high":
        return "TINGGI";
      case "medium":
        return "SEDANG";
      default:
        return "RENDAH";
    }
  };

  return (
    <section id="early-warning" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-medium mb-4">
            <AlertTriangle className="w-3 h-3" />
            EARLY WARNING SYSTEM
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Peringatan{" "}
            <span className="bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">
              Dini Hoaks
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Sistem peringatan dini yang mendeteksi berita berpotensi hoaks sebelum
            menyebar luas. Cegah penyebaran sejak awal.
          </p>
        </motion.div>

        {/* Browser notification simulation */}
        <AnimatePresence>
          {showNotification && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              className="fixed top-20 right-4 z-50 max-w-sm w-full"
            >
              <div className="p-4 rounded-xl bg-[oklch(0.15_0.02_260)]/95 backdrop-blur-xl border border-rose-400/30 shadow-2xl shadow-rose-500/10">
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Bell className="w-6 h-6 text-rose-400" />
                    <motion.div
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute -top-1 -right-1 w-2 h-2 bg-rose-400 rounded-full"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-rose-400 font-medium mb-1">
                      PERINGATAN KRITIS
                    </p>
                    <p className="text-sm text-white font-medium mb-1">
                      Video Deepfake Terdeteksi!
                    </p>
                    <p className="text-xs text-gray-400">
                      Video manipulasi pejabat sedang viral. +340% penyebaran dalam 2 jam.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowNotification(false)}
                    className="text-gray-500 hover:text-gray-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Alert Status Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {/* Status card */}
            <div className="p-6 rounded-2xl bg-card border border-rose-400/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <Shield className="w-10 h-10 text-rose-400" />
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full border-2 border-rose-400"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-white">Status: WASPADA</h3>
                  <p className="text-xs text-gray-500">
                    4 peringatan aktif saat ini
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { level: "Kritis", count: 2, color: "text-rose-400 bg-rose-400/10" },
                  { level: "Tinggi", count: 1, color: "text-amber-400 bg-amber-400/10" },
                  { level: "Sedang", count: 1, color: "text-cyan-400 bg-cyan-400/10" },
                ].map((stat) => (
                  <div
                    key={stat.level}
                    className={`p-3 rounded-xl ${stat.color} text-center`}
                  >
                    <div className="text-2xl font-bold">{stat.count}</div>
                    <div className="text-xs opacity-70">{stat.level}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* How it works */}
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="font-medium text-white mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Cara Kerja
              </h3>
              <div className="space-y-3">
                {[
                  {
                    step: "01",
                    title: "Pantau",
                    desc: "AI memantau jaringan media sosial secara real-time 24/7",
                  },
                  {
                    step: "02",
                    title: "Deteksi",
                    desc: "Mengidentifikasi pola dan konten berpotensi hoaks",
                  },
                  {
                    step: "03",
                    title: "Analisis",
                    desc: "Menganalisis tingkat risiko dan pola penyebaran",
                  },
                  {
                    step: "04",
                    title: "Peringatkan",
                    desc: "Mengirim notifikasi peringatan dini ke pengguna",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Alert Feed */}
          <div className="lg:col-span-2 space-y-4">
            {activeAlerts
              .filter((a) => !dismissedIds.includes(a.id))
              .map((alert, i) => {
                const colors = getLevelColor(alert.level);
                return (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative p-5 rounded-2xl ${colors.bg} border ${colors.border} backdrop-blur-sm`}
                  >
                    {/* Pulse indicator */}
                    <div className="absolute top-5 right-5">
                      <div className="relative">
                        <div
                          className={`w-3 h-3 rounded-full ${colors.pulse}`}
                        />
                        <motion.div
                          animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`absolute inset-0 w-3 h-3 rounded-full ${colors.pulse}`}
                        />
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <AlertTriangle className={`w-5 h-5 ${colors.text} mt-0.5 shrink-0`} />
                      <div className="flex-1 pr-8">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors.badge}`}
                          >
                            {getLevelLabel(alert.level)}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {alert.time}
                          </span>
                        </div>

                        <h4 className="font-semibold text-white mb-1">
                          {alert.title}
                        </h4>
                        <p className="text-sm text-gray-400 mb-3">
                          {alert.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs text-gray-500">
                            Platform: {alert.platform}
                          </span>
                          <span
                            className={`text-xs ${colors.text} flex items-center gap-1`}
                          >
                            <TrendingUp className="w-3 h-3" />
                            {alert.trend}
                          </span>
                          <button
                            onClick={() => dismissAlert(alert.id)}
                            className="ml-auto text-xs text-gray-500 hover:text-gray-300 flex items-center gap-1"
                          >
                            <X className="w-3 h-3" />
                            Tutup
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

            {/* Empty state */}
            {activeAlerts.every((a) => dismissedIds.includes(a.id)) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Shield className="w-16 h-16 text-emerald-400 mx-auto mb-4 opacity-30" />
                <p className="text-gray-400">
                  Semua peringatan telah ditinjau
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  Sistem terus memantau ancaman baru
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
