"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Mail, Eye, EyeOff, Lock, ArrowRight, Sparkles } from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const router = useRouter();

  const handleLogin = async () => {
    setIsLoading(true);
    // Simulate loading
    await new Promise((r) => setTimeout(r, 800));
    login({ name: email.split("@")[0] || "Pengguna", email: email || "user@hoaxshield.id" });
    router.push("/dashboard");
  };

  const handleQuickAccess = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    login({ name: "Pengguna Demo", email: "demo@hoaxshield.id" });
    router.push("/dashboard");
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    login({ name: "Google User", email: "user@gmail.com" });
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a] flex flex-col">
      {/* Gradient header */}
      <div className="ig-gradient relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-[-60px] right-[-40px] w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute bottom-[-30px] left-[-20px] w-28 h-28 rounded-full bg-white/5" />

        <div className="relative z-10 pt-14 pb-16 px-6 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-20 h-20 mx-auto rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-5 shadow-lg"
          >
            <Shield className="w-10 h-10 text-white" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-white mb-2"
          >
            HoaxShield AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-white/80"
          >
            Stop Hoax, Bukan Stop Berpikir
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-4 mt-4"
          >
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span className="text-[11px] font-medium text-white/90">AI-Powered</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5">
              <Shield className="w-3.5 h-3.5 text-green-300" />
              <span className="text-[11px] font-medium text-white/90">Real-time</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Login form card */}
      <div className="flex-1 px-4 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 30 }}
          className="max-w-md mx-auto bg-white dark:bg-[#141428] rounded-3xl p-6 shadow-2xl border border-gray-100 dark:border-[#2a2a4a]"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">Masuk ke akunmu</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-5">Silakan masuk untuk melindungi feed kamu dari hoaks</p>

          {/* Email field */}
          <div className="mb-3">
            <label className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wider">Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-gray-50 dark:bg-[#1e1e3a] border border-gray-200 dark:border-[#2a2a4a] text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-[#1877f2] focus:ring-2 focus:ring-[#1877f2]/20 focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="mb-5">
            <label className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full pl-10 pr-12 py-3.5 rounded-2xl bg-gray-50 dark:bg-[#1e1e3a] border border-gray-200 dark:border-[#2a2a4a] text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-[#1877f2] focus:ring-2 focus:ring-[#1877f2]/20 focus:outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-0.5"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Login button */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full py-3.5 rounded-2xl ig-gradient text-white font-bold text-sm shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 disabled:opacity-60 transition-opacity"
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
              />
            ) : (
              <>
                Masuk
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-200 dark:bg-[#2a2a4a]" />
            <span className="text-[11px] text-gray-400 dark:text-gray-500 font-medium">atau masuk dengan</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-[#2a2a4a]" />
          </div>

          {/* Google login */}
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full py-3.5 rounded-2xl bg-white dark:bg-[#1e1e3a] border border-gray-200 dark:border-[#2a2a4a] text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center justify-center gap-2.5 hover:bg-gray-50 dark:hover:bg-[#2a2a4a] transition-colors disabled:opacity-60"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Masuk dengan Google
          </button>

          {/* Quick access */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleQuickAccess}
            disabled={isLoading}
            className="w-full py-3.5 rounded-2xl bg-[#1877f2]/8 dark:bg-[#1877f2]/12 border border-[#1877f2]/15 dark:border-[#1877f2]/20 text-sm font-semibold text-[#1877f2] dark:text-blue-400 mt-3 hover:bg-[#1877f2]/15 dark:hover:bg-[#1877f2]/20 transition-colors disabled:opacity-60"
          >
            Coba Sekarang (Tanpa Login)
          </motion.button>

          <p className="text-[11px] text-center text-gray-400 dark:text-gray-500 mt-5">
            Belum punya akun? <span className="text-[#1877f2] dark:text-blue-400 font-semibold cursor-pointer">Daftar</span>
          </p>
        </motion.div>
      </div>

      {/* Bottom spacer for safe area */}
      <div className="h-8" />
    </main>
  );
}
