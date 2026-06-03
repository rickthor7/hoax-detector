"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  TrendingUp,
  Eye,
  Clock,
} from "lucide-react";

interface DetectionItem {
  id: number;
  platform: string;
  content: string;
  status: "safe" | "hoax" | "warning" | "scanning";
  confidence: number;
  timestamp: string;
  type: string;
}

const initialDetections: DetectionItem[] = [
  {
    id: 1,
    platform: "Twitter/X",
    content: "Vaksin COVID-19 mengandung chip micro untuk melacak...",
    status: "hoax",
    confidence: 97,
    timestamp: "2 detik lalu",
    type: "Teks",
  },
  {
    id: 2,
    platform: "Facebook",
    content: "Program bantuan pemerintah Rp 50 juta per keluarga...",
    status: "warning",
    confidence: 78,
    timestamp: "15 detik lalu",
    type: "Teks",
  },
  {
    id: 3,
    platform: "WhatsApp",
    content: "Foto presiden di acara internasional yang telah dimanipulasi",
    status: "hoax",
    confidence: 94,
    timestamp: "1 menit lalu",
    type: "Deepfake",
  },
  {
    id: 4,
    platform: "Instagram",
    content: "Tips kesehatan alami dari dokter terkenal",
    status: "safe",
    confidence: 85,
    timestamp: "2 menit lalu",
    type: "Teks",
  },
  {
    id: 5,
    platform: "TikTok",
    content: "Video manipulasi pidato pejabat pemerintah",
    status: "hoax",
    confidence: 91,
    timestamp: "3 menit lalu",
    type: "Deepfake",
  },
];

const newDetections: DetectionItem[] = [
  {
    id: 6,
    platform: "Twitter/X",
    content: "Breaking: Gempa besar di Jakarta - kabar tidak terverifikasi",
    status: "warning",
    confidence: 72,
    timestamp: "Baru saja",
    type: "Teks",
  },
  {
    id: 7,
    platform: "Facebook",
    content: "Investasi crypto dengan return 1000% dalam sebulan",
    status: "hoax",
    confidence: 96,
    timestamp: "Baru saja",
    type: "Teks",
  },
];

export default function DashboardSection() {
  const [detections, setDetections] = useState(initialDetections);
  const [newIdx, setNewIdx] = useState(0);
  const [totalDetected, setTotalDetected] = useState(2847);
  const [scanningPulse, setScanningPulse] = useState(false);

  // Simulate new detections
  useEffect(() => {
    const interval = setInterval(() => {
      setScanningPulse(true);
      setTimeout(() => {
        setNewIdx((prev) => {
          const nextIdx = (prev + 1) % newDetections.length;
          setDetections((d) => {
            const newItem = newDetections[prev % newDetections.length];
            const filtered = d.filter((item) => item.id !== newItem.id);
            return [newItem, ...filtered.slice(0, 4)];
          });
          setTotalDetected((t) => t + 1);
          return nextIdx;
        });
        setScanningPulse(false);
      }, 1500);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "safe":
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "hoax":
        return <XCircle className="w-4 h-4 text-rose-400" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case "scanning":
        return (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <Activity className="w-4 h-4 text-cyan-400" />
          </motion.div>
        );
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "hoax":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "warning":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "scanning":
        return "bg-cyan-500/10 text-cyan-400 border-cyan-500/20";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "safe":
        return "Aman";
      case "hoax":
        return "Hoaks";
      case "warning":
        return "Rawan";
      case "scanning":
        return "Memindai";
    }
  };

  return (
    <section id="dashboard" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-medium mb-4">
            <Activity className="w-3 h-3" />
            DASHBOARD DETEKSI
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Monitoring{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Real-time
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Pantau aktivitas deteksi hoaks di berbagai platform media sosial
            secara langsung
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              {
                icon: Shield,
                label: "Total Terdeteksi",
                value: totalDetected.toLocaleString(),
                color: "text-cyan-400",
                bg: "bg-cyan-400/10",
              },
              {
                icon: XCircle,
                label: "Hoaks Dikonfirmasi",
                value: "1,247",
                color: "text-rose-400",
                bg: "bg-rose-400/10",
              },
              {
                icon: AlertTriangle,
                label: "Rawan Hoaks",
                value: "389",
                color: "text-amber-400",
                bg: "bg-amber-400/10",
              },
              {
                icon: CheckCircle,
                label: "Terverifikasi Aman",
                value: "1,211",
                color: "text-emerald-400",
                bg: "bg-emerald-400/10",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-xl bg-card border border-border"
              >
                <div className={`inline-flex p-2 rounded-lg ${stat.bg} mb-3`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Detection Feed */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-card border border-border overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={
                      scanningPulse
                        ? { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }
                        : {}
                    }
                    className="w-2 h-2 rounded-full bg-emerald-400"
                  />
                  <span className="text-sm font-medium">Live Detection Feed</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Eye className="w-3 h-3" />
                  {scanningPulse ? "Memindai..." : "Aktif"}
                </div>
              </div>

              <div className="divide-y divide-border">
                <AnimatePresence mode="popLayout">
                  {detections.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="p-4 hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">{getStatusIcon(item.status)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-gray-500">
                              {item.platform}
                            </span>
                            <span className="text-xs text-gray-600">•</span>
                            <span className="text-xs text-gray-500">
                              {item.type}
                            </span>
                            <span className="text-xs text-gray-600">•</span>
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {item.timestamp}
                            </span>
                          </div>
                          <p className="text-sm text-gray-300 mb-2 line-clamp-1">
                            {item.content}
                          </p>
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs border ${getStatusBadge(
                                item.status
                              )}`}
                            >
                              {getStatusLabel(item.status)}
                            </span>
                            <span className="text-xs text-gray-500">
                              Confidence: {item.confidence}%
                            </span>
                            <div className="flex-1 h-1 bg-gray-800 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{
                                  width: `${item.confidence}%`,
                                }}
                                transition={{
                                  duration: 1,
                                  delay: 0.3,
                                }}
                                className={`h-full rounded-full ${
                                  item.status === "hoax"
                                    ? "bg-rose-400"
                                    : item.status === "warning"
                                    ? "bg-amber-400"
                                    : item.status === "safe"
                                    ? "bg-emerald-400"
                                    : "bg-cyan-400"
                                }`}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Detection Chart / Platform Stats */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-card border border-border p-4"
            >
              <h3 className="text-sm font-medium mb-4">Deteksi per Platform</h3>
              <div className="space-y-3">
                {[
                  { name: "Twitter/X", count: 847, total: 1000, color: "bg-cyan-400" },
                  { name: "Facebook", count: 634, total: 1000, color: "bg-blue-400" },
                  { name: "WhatsApp", count: 521, total: 1000, color: "bg-emerald-400" },
                  { name: "Instagram", count: 412, total: 1000, color: "bg-pink-400" },
                  { name: "TikTok", count: 433, total: 1000, color: "bg-amber-400" },
                ].map((platform, i) => (
                  <div key={platform.name}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-400">{platform.name}</span>
                      <span className="text-gray-500">{platform.count}</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{
                          width: `${(platform.count / platform.total) * 100}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className={`h-full rounded-full ${platform.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-card border border-border p-4"
            >
              <h3 className="text-sm font-medium mb-4">Tren Deteksi</h3>
              <div className="flex items-end gap-1 h-24">
                {[35, 42, 28, 55, 47, 62, 38, 71, 45, 58, 52, 67].map(
                  (val, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(val / 71) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className={`flex-1 rounded-sm ${
                        val > 60
                          ? "bg-rose-400/70"
                          : val > 45
                          ? "bg-amber-400/70"
                          : "bg-cyan-400/70"
                      }`}
                    />
                  )
                )}
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-gray-600">
                <span>12 jam lalu</span>
                <span>Sekarang</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
