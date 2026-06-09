"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Bell,
  Power,
  CheckCircle,
  AlertTriangle,
  Eye,
  Wifi,
  WifiOff,
  X,
  Volume2,
  MessageCircle,
} from "lucide-react";

export default function DetectorControl({ onToggle, isOn }: { onToggle: () => void; isOn: boolean }) {
  const [showNotification, setShowNotification] = useState(false);
  const [notifySound, setNotifySound] = useState(true);
  const [notifyDesktop, setNotifyDesktop] = useState(true);

  const handleToggle = () => {
    onToggle();
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 4000);
  };

  return (
    <section id="detector" className="relative py-4 sm:py-6 bg-gray-50 dark:bg-[#0f0f22]">
      <div className="max-w-lg mx-auto px-4 sm:px-6">
        {/* Simple section header */}
        <div className="flex items-center gap-2 mb-3">
          <Power className="w-4 h-4 text-purple-custom" />
          <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">
            Hoax Detector
          </h2>
        </div>

        {/* Main Toggle Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className={`rounded-xl border-2 transition-all duration-500 overflow-hidden bg-white dark:bg-[#141428] shadow-card ${
            isOn
              ? "border-blue-300 dark:border-blue-800 shadow-elevated"
              : "border-gray-200 dark:border-[#2a2a4a]"
          }`}>
            {/* Active glow effect */}
            {isOn && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                  boxShadow: "0 0 40px rgba(24, 119, 242, 0.12), 0 0 80px rgba(24, 119, 242, 0.04)",
                }}
              />
            )}

            <div className="p-4">
              {/* Toggle area */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: isOn ? [1, 1.08, 1] : 1 }}
                    transition={{ duration: 0.5 }}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      isOn
                        ? "bg-blue-surface border-2 border-blue-custom"
                        : "bg-gray-100 dark:bg-[#1e1e3a] border-2 border-gray-200 dark:border-[#2a2a4a]"
                    }`}
                  >
                    {isOn ? (
                      <Shield className="w-6 h-6 text-blue-custom" />
                    ) : (
                      <Shield className="w-6 h-6 text-gray-400 dark:text-gray-600" />
                    )}
                  </motion.div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                      Hoax Detector
                    </h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <motion.div
                        animate={{
                          backgroundColor: isOn ? "#1877f2" : "#9ca3af",
                          scale: isOn ? [1, 1.3, 1] : 1,
                        }}
                        transition={{ duration: 0.3 }}
                        className="w-2 h-2 rounded-full"
                      />
                      <span className={`text-xs font-medium ${isOn ? "text-blue-custom" : "text-gray-400 dark:text-gray-600"}`}>
                        {isOn ? "Lagi jaga..." : "Mati"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Toggle Switch */}
                <motion.button
                  onClick={handleToggle}
                  whileTap={{ scale: 0.9 }}
                  className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                    isOn ? "bg-[#1877f2]" : "bg-gray-300 dark:bg-[#2a2a4a]"
                  }`}
                >
                  <motion.div
                    animate={{ x: isOn ? 26 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center"
                  >
                    {isOn ? (
                      <Wifi className="w-3 h-3 text-blue-500" />
                    ) : (
                      <WifiOff className="w-3 h-3 text-gray-400" />
                    )}
                  </motion.div>
                </motion.button>
              </div>

              {/* Status info when active */}
              <AnimatePresence>
                {isOn && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-blue-surface border border-blue-custom rounded-lg p-3 mb-3">
                      <div className="flex items-start gap-2">
                        <motion.div
                          animate={{ scale: [1, 1.15, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <CheckCircle className="w-4 h-4 text-blue-custom mt-0.5" />
                        </motion.div>
                        <div>
                          <p className="text-xs font-semibold text-blue-custom">
                            Detector aktif, tenang aja 😌
                          </p>
                          <p className="text-[11px] text-blue-custom/80 mt-0.5">
                            Kami lagi pantau medsosmu terus. Kalau ada yang aneh, nanti kami kasih tau.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Monitoring status */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {[
                        { icon: Eye, label: "Dipantau", value: "5 Platform", color: "text-purple-custom bg-purple-surface" },
                        { icon: Bell, label: "Notifikasi", value: "Langsung", color: "text-pink-custom bg-pink-surface" },
                        { icon: Shield, label: "Status", value: "Aman 💙", color: "text-blue-custom bg-blue-surface" },
                      ].map((item) => (
                        <div key={item.label} className={`p-2 rounded-lg ${item.color} text-center`}>
                          <item.icon className="w-3.5 h-3.5 mx-auto mb-0.5" />
                          <div className="text-[11px] font-bold">{item.value}</div>
                          <div className="text-[9px] opacity-70">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Settings */}
              <div className="border-t border-gray-100 dark:border-[#2a2a4a] pt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-3.5 h-3.5 text-gray-400 dark:text-gray-600" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">Bunyi notifikasi</span>
                  </div>
                  <button
                    onClick={() => setNotifySound(!notifySound)}
                    className={`relative w-10 h-6 rounded-full transition-colors ${
                      notifySound ? "bg-blue-500" : "bg-gray-300 dark:bg-[#2a2a4a]"
                    }`}
                  >
                    <motion.div
                      animate={{ x: notifySound ? 18 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-3.5 h-3.5 text-gray-400 dark:text-gray-600" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">Notifikasi di HP</span>
                  </div>
                  <button
                    onClick={() => setNotifyDesktop(!notifyDesktop)}
                    className={`relative w-10 h-6 rounded-full transition-colors ${
                      notifyDesktop ? "bg-blue-500" : "bg-gray-300 dark:bg-[#2a2a4a]"
                    }`}
                  >
                    <motion.div
                      animate={{ x: notifyDesktop ? 18 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Notification banner when toggled */}
        <AnimatePresence>
          {showNotification && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`mt-3 p-3 rounded-xl border shadow-card-hover ${
                isOn
                  ? "bg-blue-surface border-blue-custom"
                  : "bg-gray-50 dark:bg-[#1e1e3a] border-gray-200 dark:border-[#2a2a4a]"
              }`}
            >
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  isOn ? "bg-blue-100 dark:bg-blue-900/30" : "bg-gray-100 dark:bg-[#2a2a4a]"
                }`}>
                  {isOn ? (
                    <CheckCircle className="w-4 h-4 text-blue-custom" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-gray-400 dark:text-gray-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold ${isOn ? "text-blue-custom" : "text-gray-700 dark:text-gray-300"}`}>
                    {isOn ? "Detector nyala! Siap jaga kamu 🛡️" : "Detector dimatiin"}
                  </p>
                  <p className={`text-[11px] ${isOn ? "text-blue-custom/80" : "text-gray-500 dark:text-gray-500"}`}>
                    {isOn
                      ? "Kalau ada hoaks di medsosmu, kami langsung kasih tau."
                      : "Nyalakan lagi kalau mau kami jaga medsosmu."}
                  </p>
                </div>
                <button
                  onClick={() => setShowNotification(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Platform icons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5 text-center"
        >
          <p className="text-[11px] text-gray-400 dark:text-gray-600 mb-3">Jaga kamu di:</p>
          <div className="flex items-center justify-center gap-4">
            {/* Twitter/X */}
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-10 h-10 rounded-xl bg-black flex items-center justify-center shadow-card transition-opacity duration-300 ${
                  isOn ? "opacity-100" : "opacity-40"
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </div>
              <span className={`text-[9px] font-medium ${isOn ? "text-gray-600 dark:text-gray-400" : "text-gray-400 dark:text-gray-600"}`}>X</span>
            </div>

            {/* Facebook */}
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-10 h-10 rounded-xl bg-[#1877F2] flex items-center justify-center shadow-card transition-opacity duration-300 ${
                  isOn ? "opacity-100" : "opacity-40"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <span className={`text-[9px] font-medium ${isOn ? "text-gray-600 dark:text-gray-400" : "text-gray-400 dark:text-gray-600"}`}>Facebook</span>
            </div>

            {/* WhatsApp */}
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center shadow-card transition-opacity duration-300 ${
                  isOn ? "opacity-100" : "opacity-40"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <span className={`text-[9px] font-medium ${isOn ? "text-gray-600 dark:text-gray-400" : "text-gray-400 dark:text-gray-600"}`}>WhatsApp</span>
            </div>

            {/* Instagram */}
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-10 h-10 rounded-xl ig-gradient flex items-center justify-center shadow-card transition-opacity duration-300 ${
                  isOn ? "opacity-100" : "opacity-40"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </div>
              <span className={`text-[9px] font-medium ${isOn ? "text-gray-600 dark:text-gray-400" : "text-gray-400 dark:text-gray-600"}`}>Instagram</span>
            </div>

            {/* TikTok */}
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-10 h-10 rounded-xl bg-black flex items-center justify-center shadow-card transition-opacity duration-300 ${
                  isOn ? "opacity-100" : "opacity-40"
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.44v-7.15a8.16 8.16 0 005.58 2.17v-3.45a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </div>
              <span className={`text-[9px] font-medium ${isOn ? "text-gray-600 dark:text-gray-400" : "text-gray-400 dark:text-gray-600"}`}>TikTok</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
