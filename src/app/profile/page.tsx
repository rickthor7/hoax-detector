"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  LogOut,
  Settings,
  Bell,
  Lock,
  ChevronRight,
  Moon,
  HelpCircle,
  Share2,
  ShieldCheck,
  ScanLine,
  Activity,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";

const menuItems = [
  { icon: ScanLine, label: "Riwayat Pindai", desc: "10 konten dipindai", color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-900/15" },
  { icon: ShieldCheck, label: "Hoaks Terdeteksi", desc: "6 hoaks ditemukan", color: "text-red-500", bg: "bg-red-50 dark:bg-red-900/15" },
  { icon: Bell, label: "Notifikasi", desc: "Notifikasi peringatan", color: "text-[#1877f2]", bg: "bg-blue-50 dark:bg-blue-900/15" },
  { icon: Lock, label: "Privasi & Keamanan", desc: "Pengaturan keamanan", color: "text-green-500", bg: "bg-green-50 dark:bg-green-900/15" },
  { icon: Share2, label: "Bagikan HoaxShield", desc: "Ajak teman melindungi hoaks", color: "text-[#25D366]", bg: "bg-green-50 dark:bg-green-900/15" },
  { icon: Moon, label: "Tema Gelap", desc: "Mode tampilan", color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-900/15", isTheme: true },
  { icon: HelpCircle, label: "Bantuan & FAQ", desc: "Pusat bantuan", color: "text-gray-500", bg: "bg-gray-50 dark:bg-gray-800/30" },
  { icon: Settings, label: "Pengaturan", desc: "Pengaturan aplikasi", color: "text-gray-500", bg: "bg-gray-50 dark:bg-gray-800/30" },
];

export default function ProfilePage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#0a0a1a] pb-24">
      {/* Profile header */}
      <div className="ig-gradient relative overflow-hidden">
        <div className="absolute top-[-50px] right-[-30px] w-32 h-32 rounded-full bg-white/10" />
        <div className="absolute bottom-[-20px] left-[-15px] w-24 h-24 rounded-full bg-white/5" />

        <div className="relative z-10 pt-6 pb-14 px-6">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-lg font-bold text-white">Akun</h1>
              <Activity className="w-5 h-5 text-white/70" />
            </div>

            <div className="flex items-center gap-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg"
              >
                <span className="text-2xl font-bold text-white">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
              </motion.div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-white truncate">
                  {user?.name || "Pengguna"}
                </h2>
                <p className="text-sm text-white/70 truncate">
                  {user?.email || "user@hoaxshield.id"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats card */}
      <div className="px-4 -mt-6 relative z-10">
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-[#141428] rounded-2xl shadow-xl border border-gray-100 dark:border-[#2a2a4a] p-4"
          >
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900 dark:text-gray-100">10</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Dipindai</p>
              </div>
              <div className="text-center border-x border-gray-100 dark:border-[#2a2a4a]">
                <p className="text-xl font-bold text-red-500">6</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Hoaks</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-green-500">4</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Aman</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Menu items */}
      <div className="px-4 mt-4">
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-[#141428] rounded-2xl shadow-sm border border-gray-100 dark:border-[#2a2a4a] overflow-hidden"
          >
            {menuItems.map((item, index) => (
              <button
                key={item.label}
                onClick={() => {
                  if (item.isTheme) {
                    setTheme(theme === "dark" ? "light" : "dark");
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-gray-50 dark:hover:bg-[#1e1e3a] transition-colors ${
                  index < menuItems.length - 1 ? "border-b border-gray-50 dark:border-[#1e1e3a]" : ""
                }`}
              >
                <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                  <item.icon className={`w-4.5 h-4.5 ${item.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.label}</p>
                  <p className="text-[11px] text-gray-400 dark:text-gray-500">{item.desc}</p>
                </div>
                {item.isTheme ? (
                  <div className={`w-10 h-6 rounded-full p-0.5 transition-colors ${theme === "dark" ? "bg-[#1877f2]" : "bg-gray-300 dark:bg-[#2a2a4a]"}`}>
                    <motion.div
                      animate={{ x: theme === "dark" ? 16 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                    />
                  </div>
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600 shrink-0" />
                )}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Logout button */}
      <div className="px-4 mt-4">
        <div className="max-w-lg mx-auto">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="w-full py-3.5 rounded-2xl bg-red-50 dark:bg-red-900/15 border border-red-200 dark:border-red-800/30 text-sm font-semibold text-red-500 dark:text-red-400 flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-900/25 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Keluar dari Akun
          </motion.button>
        </div>
      </div>

      {/* App version */}
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <Shield className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600" />
          <span className="text-[11px] font-semibold text-gray-300 dark:text-gray-600">HoaxShield AI</span>
        </div>
        <p className="text-[10px] text-gray-300 dark:text-gray-600">v1.0.0 Beta</p>
      </div>
    </main>
  );
}
