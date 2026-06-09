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

        {/* ===== HERO SECTION ===== */}
        <section className="relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-br from-violet-600/90 via-purple-600/90 to-pink-600/90 dark:from-violet-800/95 dark:via-purple-800/95 dark:to-pink-800/95" />
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-[radial-gradient(ellipse_at_top_right,rgba(251,146,60,0.3),transparent_50%)]" />
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.3),transparent_50%)]" />
            {/* Floating decorative elements */}
            <motion.div
              animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-16 right-8 w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
            />
            <motion.div
              animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-32 left-6 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
            />
            <motion.div
              animate={{ y: [-8, 8, -8], x: [-3, 3, -3] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-48 right-20 w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20"
            />
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-40 left-16 w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
            />
          </div>

          <div className="relative z-10 px-4 pt-8 pb-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto text-center"
            >
              {/* Logo & Brand */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                className="w-20 h-20 mx-auto rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-5 shadow-2xl border border-white/30"
              >
                <Shield className="w-10 h-10 text-white" strokeWidth={2.5} />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight"
              >
                {isAuthenticated ? `Halo, ${user?.name?.split(" ")[0]}!` : "HoaxShield AI"}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="text-base sm:text-lg text-white/85 mb-5 font-medium"
              >
                {isAuthenticated
                  ? "Stop Hoax, Bukan Stop Berpikir"
                  : "Lindungi diri dari hoaks dengan kecerdasan buatan"}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap items-center justify-center gap-2 mb-6"
              >
                {["AI-Powered", "Real-time", "Deep Learning", "NLP"].map((tag, i) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[11px] font-semibold text-white/90"
                  >
                    <Sparkles className="w-3 h-3 text-yellow-300" />
                    {tag}
                  </span>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-3"
              >
                <Link href="/pindai">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ scale: 1.03 }}
                    className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-purple-700 font-bold text-sm shadow-xl shadow-black/20 hover:shadow-2xl transition-shadow"
                  >
                    <ScanLine className="w-5 h-5" />
                    Mulai Pindai
                  </motion.button>
                </Link>
                {!isAuthenticated && (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ scale: 1.03 }}
                    onClick={() => router.push("/login")}
                    className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 text-white font-bold text-sm hover:bg-white/25 transition-colors"
                  >
                    <LogIn className="w-5 h-5" />
                    Masuk
                  </motion.button>
                )}
                {isAuthenticated && (
                  <Link href="/feed">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ scale: 1.03 }}
                      className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 text-white font-bold text-sm hover:bg-white/25 transition-colors"
                    >
                      <Newspaper className="w-5 h-5" />
                      Lihat Feed
                    </motion.button>
                  </Link>
                )}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ===== STATS CARDS (overlapping hero) ===== */}
        <section className="relative z-20 px-4 -mt-16">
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
                className="bg-white dark:bg-[#141428] rounded-2xl p-4 shadow-lg shadow-black/5 dark:shadow-black/20 border border-gray-100 dark:border-[#2a2a4a] text-center hover:shadow-xl transition-shadow"
              >
                <div className={`w-10 h-10 mx-auto rounded-xl ${stat.bg} flex items-center justify-center mb-2.5`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className={`text-xl font-extrabold ${stat.color} mb-0.5`}>
                  {stat.value}
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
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

        {/* ===== HOW IT WORKS ===== */}
        <section className="mt-10">
          <div className="max-w-2xl mx-auto px-4">
            <div className="text-center mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800/30 text-purple-600 dark:text-purple-400 text-[11px] font-bold mb-3"
              >
                <Sparkles className="w-3.5 h-3.5" />
                CARA KERJA
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xl font-extrabold text-gray-900 dark:text-gray-100"
              >
                Bagaimana HoaxShield AI Bekerja?
              </motion.h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="space-y-4"
            >
              {howItWorks.map((item, index) => (
                <motion.div
                  key={item.step}
                  variants={itemVariants}
                  className="relative flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-[#141428] border border-gray-100 dark:border-[#2a2a4a] shadow-sm hover:shadow-lg transition-shadow"
                >
                  {/* Step number + line connector */}
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg shrink-0`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    {index < howItWorks.length - 1 && (
                      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-gray-200 to-transparent dark:from-[#2a2a4a]" />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        Langkah {item.step}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 text-base mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ===== LOGIN PROMPT (unauthenticated) ===== */}
        <AnimatePresence>
          {!isAuthenticated && (
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ delay: 0.5 }}
              className="px-4 mt-10"
            >
              <div className="max-w-2xl mx-auto">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 p-[1px]">
                  <div className="rounded-3xl bg-white dark:bg-[#141428] p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shrink-0 shadow-xl shadow-purple-500/20">
                        <Shield className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <h3 className="text-lg font-extrabold text-gray-900 dark:text-gray-100 mb-1">
                          Masuk untuk pengalaman lengkap
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Aktifkan detector, simpan riwayat pindai, dan dapatkan notifikasi peringatan hoaks
                        </p>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        whileHover={{ scale: 1.03 }}
                        onClick={() => router.push("/login")}
                        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-500/25 shrink-0"
                      >
                        <LogIn className="w-4 h-4" />
                        Masuk
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ===== CTA BOTTOM ===== */}
        <section className="px-4 mt-10 mb-4">
          <div className="max-w-2xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 dark:from-violet-800 dark:via-purple-800 dark:to-pink-800 p-6 sm:p-8 text-center">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                  <span className="text-sm font-semibold text-white/90">Gratis & Tanpa Iklan</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                  Mulai Lindungi Dirimu Sekarang
                </h3>
                <p className="text-sm text-white/70 mb-6 max-w-md mx-auto">
                  Jangan biarkan hoaks mengendalikan opinion-mu. Pindai, verifikasi, dan bagikan kebenaran.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link href="/pindai">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ scale: 1.03 }}
                      className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white text-purple-700 font-bold text-sm shadow-xl shadow-black/10"
                    >
                      <ScanLine className="w-5 h-5" />
                      Coba Pindai
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                  <Link href="/feed">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ scale: 1.03 }}
                      className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 text-white font-bold text-sm hover:bg-white/25 transition-colors"
                    >
                      <Newspaper className="w-5 h-5" />
                      Lihat Feed
                    </motion.button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
