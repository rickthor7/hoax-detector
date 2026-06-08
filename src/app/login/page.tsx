"use client";

import { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import { motion } from "framer-motion";
import { Shield, Mail, Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const login = useAuthStore((s) => s.login);
  const router = useRouter();

  const handleLogin = () => {
    login({ name: email.split("@")[0] || "Pengguna", email: email || "user@hoaxshield.id" });
    router.push("/dashboard");
  };

  const handleQuickAccess = () => {
    login();
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a] flex flex-col">
      {/* Gradient header */}
      <div className="ig-gradient pt-16 pb-20 px-6 text-center relative">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-16 h-16 mx-auto rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4"
        >
          <Shield className="w-8 h-8 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold text-white mb-1">HoaxShield AI</h1>
        <p className="text-sm text-white/70">Stop Hoax, Bukan Stop Berpikir</p>
      </div>

      {/* Login form card */}
      <div className="flex-1 px-4 -mt-10">
        <div className="max-w-md mx-auto bg-white dark:bg-[#141428] rounded-2xl p-6 shadow-elevated border border-gray-100 dark:border-[#2a2a4a]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">Masuk ke akunmu</h2>

          <div className="space-y-3 mb-4">
            <div>
              <label className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mb-1 block">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#1e1e3a] border border-gray-200 dark:border-[#2a2a4a] text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:border-[#1877f2] focus:outline-none" />
            </div>
            <div className="relative">
              <label className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mb-1 block">Password</label>
              <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Masukkan password"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#1e1e3a] border border-gray-200 dark:border-[#2a2a4a] text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:border-[#1877f2] focus:outline-none pr-10" />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[34px] text-gray-400">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <motion.button whileTap={{ scale: 0.98 }} onClick={handleLogin}
            className="w-full py-3 rounded-xl ig-gradient text-white font-bold text-sm shadow-lg shadow-purple-500/20 mb-3"
          >
            Masuk
          </motion.button>

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-gray-200 dark:bg-[#2a2a4a]" />
            <span className="text-[11px] text-gray-400">atau</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-[#2a2a4a]" />
          </div>

          <button onClick={handleLogin}
            className="w-full py-3 rounded-xl bg-white dark:bg-[#1e1e3a] border border-gray-200 dark:border-[#2a2a4a] text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center justify-center gap-2 mb-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Masuk dengan Google
          </button>

          <motion.button whileTap={{ scale: 0.98 }} onClick={handleQuickAccess}
            className="w-full py-3 rounded-xl bg-[#1877f2]/10 dark:bg-[#1877f2]/15 border border-[#1877f2]/20 text-sm font-semibold text-[#1877f2] dark:text-blue-400"
          >
            Coba Sekarang (Tanpa Login)
          </motion.button>

          <p className="text-[10px] text-center text-gray-400 dark:text-gray-500 mt-4">
            Belum punya akun? <span className="text-[#1877f2] dark:text-blue-400 font-medium">Daftar</span>
          </p>
        </div>
      </div>
    </main>
  );
}
