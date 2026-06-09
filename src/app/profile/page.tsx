"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Shield,
  LogOut,
  ChevronRight,
  ScanLine,
  Bell,
  Moon,
  Globe,
  HelpCircle,
  Info,
  ShieldCheck,
  FileText,
  Settings,
  Star,
  Award,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import Navbar from "@/components/sections/Navbar";

const menuSections = [
  {
    title: "Aktivitas",
    items: [
      { icon: ScanLine, label: "Riwayat Pindai", desc: "10 konten dipindai", color: "text-violet-500", bg: "bg-violet-500/10", href: "/pindai" },
      { icon: ShieldCheck, label: "Hoaks Terdeteksi", desc: "5 hoaks teridentifikasi", color: "text-emerald-500", bg: "bg-emerald-500/10", href: "/dashboard" },
      { icon: FileText, label: "Laporan Saya", desc: "3 laporan dikirim", color: "text-blue-500", bg: "bg-blue-500/10", href: "/database" },
    ],
  },
  {
    title: "Pengaturan",
    items: [
      { icon: Bell, label: "Notifikasi", desc: "Peringatan & update", color: "text-amber-500", bg: "bg-amber-500/10", href: "/early-warning" },
      { icon: Moon, label: "Tampilan", desc: "Tema & bahasa", color: "text-indigo-500", bg: "bg-indigo-500/10", href: "#" },
      { icon: Globe, label: "Bahasa", desc: "Indonesia", color: "text-cyan-500", bg: "bg-cyan-500/10", href: "#" },
      { icon: Shield, label: "Privasi & Keamanan", desc: "Data & izin akses", color: "text-rose-500", bg: "bg-rose-500/10", href: "#" },
    ],
  },
  {
    title: "Lainnya",
    items: [
      { icon: HelpCircle, label: "Pusat Bantuan", desc: "FAQ & panduan", color: "text-orange-500", bg: "bg-orange-500/10", href: "#" },
      { icon: Info, label: "Tentang HoaxShield", desc: "Versi 1.0.0", color: "text-gray-500", bg: "bg-gray-500/10", href: "#" },
    ],
  },
];

export default function ProfilePage() {
  const router = useRouter();
  const { isAuthenticated, user, logout } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
        <Navbar />
        <div className="pt-16 pb-24 flex flex-col items-center justify-center min-h-[60vh] px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center mb-5 shadow-xl shadow-purple-500/20">
              <Shield className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-gray-100 mb-2">
              Belum Masuk
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-xs mx-auto">
              Masuk ke akunmu untuk mengakses profil, riwayat, dan pengaturan
            </p>
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => router.push("/login")}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold text-sm shadow-xl shadow-purple-500/25"
            >
              Masuk Sekarang
            </motion.button>
          </motion.div>
        </div>
      </main>
    );
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#0a0a1a]">
      <Navbar />
      <div className="pt-12 pb-24">
        {/* Profile Header */}
        <div className="relative">
          <div className="h-32 bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 dark:from-violet-800 dark:via-purple-800 dark:to-pink-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-1/3 -translate-x-1/4" />
          </div>

          <div className="px-4 -mt-12 relative z-10">
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-end gap-4"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shadow-xl shadow-purple-500/30 border-4 border-white dark:border-[#0a0a1a] shrink-0">
                  <span className="text-2xl font-extrabold text-white">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                </div>
                <div className="flex-1 pb-1">
                  <h1 className="text-lg font-extrabold text-gray-900 dark:text-gray-100">
                    {user?.name || "Pengguna"}
                  </h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {user?.email || "user@hoaxshield.id"}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="px-4 mt-5">
          <div className="max-w-2xl mx-auto grid grid-cols-3 gap-3">
            {[
              { value: "10", label: "Pindai", icon: ScanLine, color: "text-violet-500", bg: "bg-violet-500/10" },
              { value: "5", label: "Hoaks", icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-500/10" },
              { value: "3", label: "Laporan", icon: Award, color: "text-amber-500", bg: "bg-amber-500/10" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-[#141428] rounded-2xl p-4 border border-gray-100 dark:border-[#2a2a4a] text-center"
              >
                <div className={`w-9 h-9 mx-auto rounded-xl ${stat.bg} flex items-center justify-center mb-2`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-lg font-extrabold text-gray-900 dark:text-gray-100">{stat.value}</div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Menu Sections */}
        <div className="px-4 mt-6 space-y-5">
          {menuSections.map((section, sIdx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * sIdx }}
              className="max-w-2xl mx-auto"
            >
              <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 px-1">
                {section.title}
              </h3>
              <div className="bg-white dark:bg-[#141428] rounded-2xl border border-gray-100 dark:border-[#2a2a4a] overflow-hidden divide-y divide-gray-100 dark:divide-[#2a2a4a]">
                {section.items.map((item, iIdx) => (
                  <motion.button
                    key={item.label}
                    whileTap={{ scale: 0.995 }}
                    onClick={() => {
                      if (item.href && item.href !== "#") router.push(item.href);
                    }}
                    className="w-full flex items-center gap-3.5 p-4 hover:bg-gray-50 dark:hover:bg-[#1e1e3a] transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{item.label}</p>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">{item.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logout Button */}
        <div className="px-4 mt-6">
          <div className="max-w-2xl mx-auto">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/20 text-red-600 dark:text-red-400 font-semibold text-sm hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Keluar
            </motion.button>
          </div>
        </div>

        {/* App Version */}
        <div className="mt-6 text-center">
          <p className="text-[11px] text-gray-400 dark:text-gray-600">
            HoaxShield AI v1.0.0
          </p>
        </div>
      </div>
    </main>
  );
}
