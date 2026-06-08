"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/sections/Navbar";
import {
  Shield,
  Zap,
  Activity,
  Search,
  AlertTriangle,
  MapPin,
  BookOpen,
  Lock,
  ChevronRight,
  LogIn,
  ScanLine,
  Newspaper,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";

const quickLinks = [
  { href: "/pindai", label: "Pindai", desc: "Scan konten hoaks", icon: ScanLine, color: "text-purple-custom bg-purple-surface border-purple-custom" },
  { href: "/feed", label: "HoaxFeed", desc: "Simulasi feed IG", icon: Newspaper, color: "text-pink-custom bg-pink-surface border-pink-custom" },
  { href: "/dashboard", label: "Dashboard", desc: "Deteksi real-time", icon: Activity, color: "text-blue-custom bg-blue-surface border-blue-custom" },
  { href: "/detector", label: "Detector", desc: "ON/OFF detektor", icon: Shield, color: "text-purple-custom bg-purple-surface border-purple-custom" },
  { href: "/early-warning", label: "Early Warning", desc: "Peringatan dini", icon: AlertTriangle, color: "text-orange-custom bg-orange-surface border-orange-custom" },
  { href: "/database", label: "Database", desc: "Cari berita hoaks", icon: BookOpen, color: "text-blue-custom bg-blue-surface border-blue-custom" },
];

export default function Home() {
  const [detectorOn, setDetectorOn] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={detectorOn} />
      <div className="pt-12 pb-20 lg:pb-0">
        {/* Welcome Card */}
        <section className="px-4 pt-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl ig-gradient p-[1px]"
          >
            <div className="rounded-2xl bg-white dark:bg-[#141428] p-4 sm:p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl ig-gradient flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  {isAuthenticated ? (
                    <>
                      <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        Halo, {user?.name?.split(" ")[0]}!
                      </h1>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Stop Hoax, Bukan Stop Berpikir
                      </p>
                    </>
                  ) : (
                    <>
                      <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        Stop Hoax, Bukan Stop Berpikir
                      </h1>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Sebelum share, cek dulu.
                      </p>
                    </>
                  )}
                </div>
                {!isAuthenticated && (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push("/login")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg ig-gradient text-white text-xs font-semibold shadow-sm"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Masuk
                  </motion.button>
                )}
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-4 gap-2">
                {[
                  { value: "2.5M+", label: "Ditangkap", color: "text-purple-600 dark:text-purple-400" },
                  { value: "99.2%", label: "Akurat", color: "text-pink-600 dark:text-pink-400" },
                  { value: "150ms", label: "Cepat", color: "text-orange-600 dark:text-orange-400" },
                  { value: "24/7", label: "Jaga", color: "text-blue-600 dark:text-blue-400" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-gray-50 dark:bg-[#1e1e3a] rounded-xl p-2 text-center"
                  >
                    <div className={`text-sm font-bold ${stat.color}`}>
                      {stat.value}
                    </div>
                    <div className="text-[10px] text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Login prompt for unauthenticated users */}
        {!isAuthenticated && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="px-4 mt-3"
          >
            <button
              onClick={() => router.push("/login")}
              className="w-full p-4 rounded-xl bg-[#1877f2]/5 dark:bg-[#1877f2]/10 border border-[#1877f2]/15 dark:border-[#1877f2]/20 flex items-center gap-3 hover:bg-[#1877f2]/10 dark:hover:bg-[#1877f2]/15 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1877f2]/15 dark:bg-[#1877f2]/20 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Masuk untuk pengalaman lengkap
                </p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  Aktifkan detector, simpan riwayat, dan lainnya
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            </button>
          </motion.section>
        )}

        {/* Detector Toggle */}
        <section className="px-4 mt-4">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setDetectorOn(!detectorOn)}
            className={`w-full p-4 rounded-xl border flex items-center gap-3 transition-all ${
              detectorOn
                ? "bg-[#1877f2]/5 dark:bg-[#1877f2]/10 border-[#1877f2]/30"
                : "bg-white dark:bg-[#141428] border-gray-200 dark:border-[#2a2a4a]"
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              detectorOn ? "ig-gradient" : "bg-gray-100 dark:bg-[#1e1e3a]"
            }`}>
              <Zap className={`w-5 h-5 ${detectorOn ? "text-white" : "text-gray-400 dark:text-gray-500"}`} />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                HoaxGuard Detector
              </p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                {detectorOn ? "Aktif — melindungi di latar belakang" : "Nonaktif — tap untuk mengaktifkan"}
              </p>
            </div>
            <div className={`w-10 h-6 rounded-full p-0.5 transition-colors ${
              detectorOn ? "bg-[#1877f2]" : "bg-gray-300 dark:bg-[#2a2a4a]"
            }`}>
              <motion.div
                animate={{ x: detectorOn ? 16 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="w-5 h-5 rounded-full bg-white shadow-sm"
              />
            </div>
          </motion.button>
        </section>

        {/* Quick Links */}
        <section className="py-6 px-4 bg-gray-50 dark:bg-[#0f0f22]">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Jelajahi Fitur
              </h2>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Lihat semua
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {quickLinks.map((item) => (
                <Link key={item.href} href={item.href}>
                  <motion.div
                    whileTap={{ scale: 0.98 }}
                    className="p-3 rounded-xl border bg-white dark:bg-[#141428] border-gray-200 dark:border-[#2a2a4a] hover:border-blue-300 dark:hover:border-blue-custom transition-all cursor-pointer"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${item.color} border`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-xs mb-0.5">
                      {item.label}
                    </h3>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400">
                      {item.desc}
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="px-4 py-6">
          <div className="max-w-lg mx-auto">
            <div className="bg-gradient-to-br from-[#833ab4]/10 via-[#e1306c]/10 to-[#fd8d32]/10 dark:from-[#833ab4]/20 dark:via-[#e1306c]/20 dark:to-[#fd8d32]/20 rounded-2xl p-5 border border-purple-200/50 dark:border-purple-500/20">
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-2">
                Bagaimana HoaxShield AI Bekerja?
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                HoaxShield menggunakan kecerdasan buatan untuk menganalisis konten dari berbagai sumber. Dengan teknologi NLP dan deep learning, kami bisa mendeteksi pola-pola hoaks, manipulasi deepfake, dan disinformasi secara real-time.
              </p>
              <div className="flex gap-2">
                <Link href="/pindai" className="flex items-center gap-1.5 px-3 py-2 rounded-lg ig-gradient text-white text-[11px] font-medium">
                  <ScanLine className="w-3 h-3" />
                  Coba Pindai
                </Link>
                <Link href="/feed" className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-[#1e1e3a] text-gray-600 dark:text-gray-400 text-[11px] border border-gray-200 dark:border-[#2a2a4a]">
                  <Newspaper className="w-3 h-3" />
                  Lihat Feed
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
