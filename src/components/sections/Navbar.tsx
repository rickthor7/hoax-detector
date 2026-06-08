"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  Menu,
  X,
  Sun,
  Moon,
  Home,
  Activity,
  Search as SearchIcon,
  BookOpen,
  AlertTriangle,
  MapPin,
  Lock,
  ChevronRight,
  LogOut,
  User,
  ScanLine,
  Newspaper,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/auth-store";

const pageTitles: Record<string, string> = {
  "/": "HoaxShield",
  "/detector": "Detector",
  "/dashboard": "Dashboard",
  "/cek-berita": "Cek Berita",
  "/early-warning": "Early Warning",
  "/lacak-hoax": "Lacak Hoax",
  "/database": "Database Hoaks",
  "/blockchain": "Blockchain",
  "/pindai": "Pindai Konten",
  "/feed": "HoaxFeed",
  "/profile": "Akun",
  "/login": "Masuk",
};

const drawerItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/pindai", label: "Pindai Konten", icon: ScanLine },
  { href: "/feed", label: "HoaxFeed", icon: Newspaper },
  { href: "/dashboard", label: "Dashboard", icon: Activity },
  { href: "/detector", label: "Detector", icon: Shield },
  { href: "/early-warning", label: "Early Warning", icon: AlertTriangle },
  { href: "/database", label: "Database Hoaks", icon: BookOpen },
  { href: "/blockchain", label: "Blockchain", icon: Lock },
];

export default function Navbar({ detectorOn }: { detectorOn?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const mountRef = useRef(false);
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  if (pathname === "/login" || pathname === "/feed") return null;

  useEffect(() => {
    if (!mountRef.current) {
      mountRef.current = true;
      requestAnimationFrame(() => setMounted(true));
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const pageTitle = pageTitles[pathname] || "HoaxShield";

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-[#0a0a1a]/90 backdrop-blur-xl border-b border-gray-200 dark:border-[#2a2a4a] shadow-sm"
            : "bg-white dark:bg-[#0a0a1a] border-b border-gray-100 dark:border-[#1e1e3a]"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-12">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 rounded-lg ig-gradient flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold ig-gradient-text hidden sm:inline">
                  HoaxShield
                </span>
                <span className="text-base font-bold text-gray-900 dark:text-gray-100 sm:hidden">
                  {pageTitle}
                </span>
                {detectorOn && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-surface border border-blue-custom"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1877f2] animate-pulse" />
                    <span className="text-[10px] font-semibold text-blue-custom">
                      Aktif
                    </span>
                  </motion.div>
                )}
              </div>
            </Link>

            <div className="flex items-center gap-1">
              {mounted && (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() =>
                    setTheme(theme === "dark" ? "light" : "dark")
                  }
                  className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1e1e3a] transition-colors"
                  aria-label="Toggle dark mode"
                >
                  {theme === "dark" ? (
                    <Sun className="w-4 h-4" />
                  ) : (
                    <Moon className="w-4 h-4" />
                  )}
                </motion.button>
              )}

              <button
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-[#1e1e3a]"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Side Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-white dark:bg-[#141428] shadow-elevated"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-[#2a2a4a]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg ig-gradient flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-lg font-bold ig-gradient-text">
                    HoaxShield
                  </span>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1e1e3a] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3 space-y-0.5">
                {drawerItems.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeDrawer}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${
                        isActive
                          ? "text-[#1877f2] bg-blue-surface font-semibold"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#1e1e3a]"
                      }`}
                    >
                      <item.icon
                        className={`w-5 h-5 ${
                          isActive
                            ? "text-[#1877f2]"
                            : "text-gray-400 dark:text-gray-500"
                        }`}
                      />
                      <span className="flex-1">{item.label}</span>
                      {isActive && (
                        <ChevronRight className="w-4 h-4 text-[#1877f2]" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-[#2a2a4a]">
                {isAuthenticated ? (
                  <div className="space-y-1.5">
                    <Link
                      href="/profile"
                      onClick={closeDrawer}
                      className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-[#1e1e3a] transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl ig-gradient flex items-center justify-center shrink-0">
                        <span className="text-sm font-bold text-white">
                          {user?.name?.charAt(0)?.toUpperCase() || "U"}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                          {user?.name || "Pengguna"}
                        </p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-500 truncate">
                          {user?.email || ""}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600 shrink-0" />
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        closeDrawer();
                        router.push("/login");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Keluar</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    onClick={closeDrawer}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#1877f2] bg-blue-surface font-semibold justify-center"
                  >
                    <User className="w-5 h-5" />
                    <span>Masuk</span>
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
