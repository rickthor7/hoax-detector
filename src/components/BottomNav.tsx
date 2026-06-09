"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  LayoutDashboard,
  ScanLine,
  User,
  Newspaper,
} from "lucide-react";
import { useAuthStore } from "@/lib/auth-store";

const tabs = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pindai", label: "Pindai", icon: ScanLine, isCenter: true },
  { href: "/feed", label: "Feed", icon: Newspaper },
  { href: "/profile", label: "Akun", icon: User, isProfile: true },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  // Hide on login page
  if (pathname === "/login") return null;

  const handleCenterClick = () => {
    router.push("/pindai");
  };

  const handleProfileClick = () => {
    router.push("/profile");
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-[#141428] border-t border-gray-200 dark:border-[#2a2a4a] safe-bottom">
      <div className="max-w-lg mx-auto flex items-end justify-around h-16 px-1">
        {tabs.map((tab) => {
          // Center scan button
          if (tab.isCenter) {
            const isActive = pathname === "/pindai";
            return (
              <button
                key={tab.href}
                onClick={handleCenterClick}
                className="relative -mt-6 flex flex-col items-center"
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-300 ${
                    isActive
                      ? "ig-gradient shadow-purple-500/40"
                      : "ig-gradient shadow-purple-500/25 hover:shadow-purple-500/40"
                  }`}
                >
                  <ScanLine className="w-6 h-6 text-white" strokeWidth={2.5} />
                </motion.div>
                <span
                  className={`text-[10px] font-bold mt-1 transition-colors ${
                    isActive
                      ? "text-[#1877f2] dark:text-blue-400"
                      : "text-[#1877f2]/70 dark:text-blue-400/70"
                  }`}
                >
                  Pindai
                </span>
              </button>
            );
          }

          // Profile tab
          if (tab.isProfile) {
            const isActive = pathname === "/profile";
            return (
              <button
                key="profile-tab"
                onClick={handleProfileClick}
                className="flex flex-col items-center justify-center gap-0.5 flex-1 py-1.5 relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#1877f2] rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                {isAuthenticated ? (
                  <div className={`w-6 h-6 rounded-full ig-gradient flex items-center justify-center transition-all ${isActive ? "scale-110" : ""}`}>
                    <span className="text-[9px] font-bold text-white">
                      {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </span>
                  </div>
                ) : (
                  <User
                    className={`w-5 h-5 transition-colors duration-200 ${
                      isActive
                        ? "text-[#1877f2] dark:text-blue-400"
                        : "text-gray-400 dark:text-gray-500"
                    }`}
                    strokeWidth={isActive ? 2.5 : 1.5}
                  />
                )}
                <span className={`text-[10px] transition-colors duration-200 ${
                  isActive
                    ? "text-[#1877f2] dark:text-blue-400 font-semibold"
                    : "text-gray-400 dark:text-gray-500"
                }`}>
                  Akun
                </span>
              </button>
            );
          }

          // Regular nav tabs
          const isActive =
            pathname === tab.href ||
            (tab.href !== "/" && pathname.startsWith(tab.href));

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 py-1.5 relative"
            >
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#1877f2] rounded-full"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <tab.icon
                className={`w-5 h-5 transition-colors duration-200 ${
                  isActive
                    ? "text-[#1877f2] dark:text-blue-400"
                    : "text-gray-400 dark:text-gray-500"
                }`}
                strokeWidth={isActive ? 2.5 : 1.5}
              />
              <span
                className={`text-[10px] transition-colors duration-200 ${
                  isActive
                    ? "text-[#1877f2] dark:text-blue-400 font-semibold"
                    : "text-gray-400 dark:text-gray-500"
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
