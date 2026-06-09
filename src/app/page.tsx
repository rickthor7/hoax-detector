"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/sections/Navbar";
import {
  Shield,
  Zap,
  Activity,
  Search,
  AlertTriangle,
  BookOpen,
  Lock,
  ChevronRight,
  LogIn,
  ScanLine,
  Newspaper,
  ShieldCheck,
  Eye,
  TrendingUp,
  Globe,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Radar,
  Brain,
  FileSearch,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";

const quickLinks = [
  { href: "/pindai", label: "Pindai", desc: "Scan konten hoaks secara real-time", icon: ScanLine, gradient: "from-violet-500 to-purple-600", bgGlow: "bg-violet-500/20" },
  { href: "/feed", label: "HoaxFeed", desc: "Simulasi feed media sosial", icon: Newspaper, gradient: "from-pink-500 to-rose-600", bgGlow: "bg-pink-500/20" },
  { href: "/dashboard", label: "Dashboard", desc: "Monitoring & analisis hoaks", icon: Activity, gradient: "from-blue-500 to-cyan-500", bgGlow: "bg-blue-500/20" },
  { href: "/detector", label: "Detector", desc: "Aktifkan detektor hoaks", icon: Shield, gradient: "from-emerald-500 to-teal-500", bgGlow: "bg-emerald-500/20" },
  { href: "/early-warning", label: "Early Warning", desc: "Peringatan dini penyebaran", icon: AlertTriangle, gradient: "from-amber-500 to-orange-500", bgGlow: "bg-amber-500/20" },
  { href: "/database", label: "Database", desc: "Cari & telusuri database hoaks", icon: BookOpen, gradient: "from-indigo-500 to-blue-600", bgGlow: "bg-indigo-500/20" },
];

const stats = [
  { value: "2.5M+", label: "Hoaks Terdeteksi", icon: ShieldCheck, color: "text-violet-500", bg: "bg-violet-500/10" },
  { value: "99.2%", label: "Tingkat Akurasi", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { value: "150ms", label: "Kecepatan Scan", icon: Zap, color: "text-amber-500", bg: "bg-amber-500/10" },
  { value: "24/7", label: "Monitoring Aktif", icon: Globe, color: "text-blue-500", bg: "bg-blue-500/10" },
];

const howItWorks = [
  { step: 1, title: "Pindai", desc: "Salin teks, link, atau upload screenshot berita yang mencurigakan", icon: FileSearch, color: "from-violet-500 to-purple-600" },
  { step: 2, title: "Analisis AI", desc: "Kecerdasan buatan menganalisis pola, sumber, dan klaim konten", icon: Brain, color: "from-pink-500 to-rose-600" },
  { step: 3, title: "Hasil & Fakta", desc: "Dapatkan verifikasi lengkap beserta informasi yang benar", icon: ShieldCheck, color: "from-emerald-500 to-teal-500" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Home() {
  const [detectorOn, setDetectorOn] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={detectorOn} />
      <div className="pt-12 pb-24 lg:pb-8">

        {/* ===== HERO SECTION (compact horizontal) ===== */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 h-[160px] bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 dark:from-violet-800 dark:via-purple-800 dark:to-pink-800" />
          <div className="absolute inset-0 h-[160px] bg-[radial-gradient(ellipse_at_top_right,rgba(251,146,60,0.25),transparent_50%)]" />

          <div className="relative z-10 px-4 pt-4 pb-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto flex items-center gap-4"
            >
              {/* Logo */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 shadow-xl border border-white/30"
              >
                <Shield className="w-6 h-6 text-white" strokeWidth={2.5} />
              </motion.div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <h1 className="text-lg font-extrabold text-white leading-tight">
                  {isAuthenticated ? `Halo, ${user?.name?.split(" ")[0]}! 👋` : "HoaxShield AI"}
                </h1>
                <p className="text-xs text-white/75 font-medium mt-0.5">
                  {isAuthenticated ? "Stop Hoax, Bukan Stop Berpikir" : "Deteksi hoaks dengan AI"}
                </p>
              </div>

              {/* CTA */}
              <div className="flex items-center gap-2 shrink-0">
                <Link href="/pindai">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-purple-700 font-bold text-xs shadow-lg"
                  >
                    <ScanLine className="w-3.5 h-3.5" />
                    Pindai
                  </motion.button>
                </Link>
                {!isAuthenticated && (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => router.push("/login")}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white font-bold text-xs"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Masuk
                  </motion.button>
                )}
                {isAuthenticated && (
                  <Link href="/feed">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white font-bold text-xs"
                    >
                      <Newspaper className="w-3.5 h-3.5" />
                      Feed
                    </motion.button>
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===== STATS CARDS ===== */}
        <section className="relative z-20 px-4 mt-3">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            className="max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="bg-white dark:bg-[#141428] rounded-xl p-3 shadow-lg shadow-black/5 dark:shadow-black/20 border border-gray-100 dark:border-[#2a2a4a] text-center hover:shadow-xl transition-shadow"
              >
                <div className={`w-8 h-8 mx-auto rounded-lg ${stat.bg} flex items-center justify-center mb-1.5`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className={`text-base font-extrabold ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ===== DETECTOR TOGGLE ===== */}
        <section className="px-4 mt-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <button
              onClick={() => setDetectorOn(!detectorOn)}
              className={`w-full p-4 rounded-2xl border-2 flex items-center gap-4 transition-all duration-300 ${
                detectorOn
                  ? "bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-emerald-300 dark:border-emerald-700 shadow-lg shadow-emerald-500/10"
                  : "bg-white dark:bg-[#141428] border-gray-200 dark:border-[#2a2a4a] hover:border-gray-300 dark:hover:border-[#3a3a5a]"
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                detectorOn
                  ? "bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/30"
                  : "bg-gray-100 dark:bg-[#1e1e3a]"
              }`}>
                <Radar className={`w-6 h-6 transition-colors duration-300 ${detectorOn ? "text-white" : "text-gray-400 dark:text-gray-500"}`} />
              </div>
              <div className="flex-1 text-left">
                <p className={`font-bold text-sm transition-colors ${detectorOn ? "text-emerald-700 dark:text-emerald-400" : "text-gray-900 dark:text-gray-100"}`}>
                  HoaxGuard Detector
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {detectorOn ? "Aktif — melindungi feed kamu secara real-time" : "Nonaktif — tap untuk mengaktifkan perlindungan"}
                </p>
              </div>
              <div className={`w-12 h-7 rounded-full p-0.5 transition-all duration-300 ${
                detectorOn ? "bg-gradient-to-r from-emerald-500 to-teal-500" : "bg-gray-300 dark:bg-[#2a2a4a]"
              }`}>
                <motion.div
                  animate={{ x: detectorOn ? 20 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="w-6 h-6 rounded-full bg-white shadow-md"
                />
              </div>
            </button>
          </motion.div>
        </section>

        {/* ===== QUICK LINKS ===== */}
        <section className="px-4 mt-8">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900 dark:text-gray-100">
                  Jelajahi Fitur
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Semua tools anti-hoaks dalam satu aplikasi
                </p>
              </div>
              <span className="text-xs font-semibold text-[#1877f2] dark:text-blue-400 flex items-center gap-0.5 cursor-pointer hover:gap-1.5 transition-all">
                Semua <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {quickLinks.map((item) => (
                <motion.div key={item.href} variants={itemVariants}>
                  <Link href={item.href}>
                    <motion.div
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ y: -2 }}
                      className="group relative p-4 rounded-2xl border bg-white dark:bg-[#141428] border-gray-100 dark:border-[#2a2a4a] hover:border-transparent hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300 cursor-pointer overflow-hidden"
                    >
                      {/* Hover gradient overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.04] dark:group-hover:opacity-[0.08] transition-opacity duration-300`} />

                      <div className="relative z-10">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3 shadow-lg shadow-black/10`}>
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm mb-1">
                          {item.label}
                        </h3>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== HOW IT WORKS (horizontal 3-step) ===== */}
        <section className="mt-8">
          <div className="max-w-2xl mx-auto px-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800/30 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                </div>
                <h2 className="text-base font-extrabold text-gray-900 dark:text-gray-100">
                  Cara Kerja
                </h2>
              </div>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-3 gap-2.5"
            >
              {howItWorks.map((item) => (
                <motion.div
                  key={item.step}
                  variants={itemVariants}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#141428] border border-gray-100 dark:border-[#2a2a4a] text-center"
                >
                  <div className={`w-10 h-10 mx-auto rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md mb-2.5`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-0.5">
                    Langkah {item.step}
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== LOGIN PROMPT (unauthenticated) ===== */}
        <AnimatePresence>
          {!isAuthenticated && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="px-4 mt-6"
            >
              <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-[#141428] border border-gray-100 dark:border-[#2a2a4a] shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/20">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      Masuk untuk pengalaman lengkap
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">
                      Aktifkan detector, simpan riwayat, & notifikasi hoaks
                    </p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => router.push("/login")}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold text-xs shadow-lg shadow-purple-500/20 shrink-0"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Masuk
                  </motion.button>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ===== CTA BOTTOM ===== */}
        <section className="px-4 mt-8 mb-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 dark:from-violet-800 dark:via-purple-800 dark:to-pink-800 p-5 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                  <span className="text-[10px] font-semibold text-white/80">Gratis & Tanpa Iklan</span>
                </div>
                <h3 className="text-sm font-extrabold text-white">
                  Mulai Lindungi Dirimu
                </h3>
                <p className="text-[11px] text-white/60 mt-0.5">
                  Pindai, verifikasi, dan bagikan kebenaran.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link href="/pindai">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-purple-700 font-bold text-xs shadow-lg"
                  >
                    <ScanLine className="w-3.5 h-3.5" />
                    Pindai
                  </motion.button>
                </Link>
                <Link href="/feed">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white font-bold text-xs"
                  >
                    <Newspaper className="w-3.5 h-3.5" />
                    Feed
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
