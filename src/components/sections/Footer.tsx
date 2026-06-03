"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Mail,
  MessageCircle,
  Share2,
  Github,
  Twitter,
  ExternalLink,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-cyan-400" />
              <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                HoaxShield AI
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Melindungi masyarakat dari informasi palsu dengan teknologi AI
              canggih dan keamanan blockchain.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Github, Mail, MessageCircle].map((Icon, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 rounded-lg bg-card border border-border text-gray-500 hover:text-cyan-400 hover:border-cyan-400/30 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-semibold text-white mb-4">Fitur</h4>
            <ul className="space-y-2">
              {[
                "Deteksi AI",
                "Deepfake Detection",
                "Early Warning",
                "Lacak Penyebaran",
                "Database Hoaks",
                "Blockchain Security",
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-gray-500 hover:text-cyan-400 cursor-pointer transition-colors">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4">Sumber Daya</h4>
            <ul className="space-y-2">
              {[
                "Blog & Artikel",
                "API Documentation",
                "Panduan Pengguna",
                "Laporan Tahunan",
                "Partner Fact-Check",
                "Kebijakan Privasi",
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-gray-500 hover:text-cyan-400 cursor-pointer transition-colors">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4">Tetap Update</h4>
            <p className="text-sm text-gray-500 mb-3">
              Dapatkan peringatan hoaks terbaru langsung ke inbox Anda.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email Anda"
                className="flex-1 px-3 py-2 rounded-lg bg-card border border-border text-sm text-gray-300 placeholder:text-gray-600 focus:border-cyan-400/50 focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-2 rounded-lg bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 hover:bg-cyan-400/20 transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © 2026 HoaxShield AI. Melindungi kebenaran di era digital.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">
              Kebijakan Privasi
            </span>
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">
              Syarat & Ketentuan
            </span>
            <span className="flex items-center gap-1 hover:text-cyan-400 cursor-pointer transition-colors">
              <ExternalLink className="w-3 h-3" />
              Open Source
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
