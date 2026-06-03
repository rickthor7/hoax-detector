"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Lock,
  Link2,
  Fingerprint,
  Database,
  CheckCircle,
  ArrowRight,
  Cpu,
  Hash,
  Key,
} from "lucide-react";

interface BlockchainBlock {
  id: number;
  hash: string;
  prevHash: string;
  timestamp: string;
  data: string;
  verified: boolean;
}

const blocks: BlockchainBlock[] = [
  {
    id: 1,
    hash: "0x7f3a...b2c1",
    prevHash: "0x0000...0000",
    timestamp: "10:15:32",
    data: "Hoax ID #2847 verified",
    verified: true,
  },
  {
    id: 2,
    hash: "0xa8d2...e4f3",
    prevHash: "0x7f3a...b2c1",
    timestamp: "10:15:45",
    data: "Hoax ID #2848 verified",
    verified: true,
  },
  {
    id: 3,
    hash: "0xc5e9...1d7a",
    prevHash: "0xa8d2...e4f3",
    timestamp: "10:16:01",
    data: "Hoax ID #2849 verified",
    verified: true,
  },
  {
    id: 4,
    hash: "0xf1b4...8c2e",
    prevHash: "0xc5e9...1d7a",
    timestamp: "10:16:18",
    data: "Verifying...",
    verified: false,
  },
];

const securityFeatures = [
  {
    icon: Lock,
    title: "Enkripsi End-to-End",
    description:
      "Semua data deteksi dan analisis dienkripsi menggunakan standar AES-256. Data pengguna tidak pernah terekspos ke pihak ketiga.",
  },
  {
    icon: Fingerprint,
    title: "Verifikasi Identitas Digital",
    description:
      "Setiap hasil deteksi ditandatangani secara digital menggunakan cryptographic signature, memastikan keaslian dan integritas laporan.",
  },
  {
    icon: Database,
    title: "Immutable Audit Trail",
    description:
      "Riwayat semua deteksi dan verifikasi tersimpan di blockchain secara permanen. Tidak dapat diubah atau dihapus oleh siapapun.",
  },
  {
    icon: Link2,
    title: "Decentralized Verification",
    description:
      "Sistem verifikasi terdesentralisasi memastikan tidak ada single point of failure. Data diverifikasi oleh multiple node di jaringan.",
  },
];

export default function BlockchainSection() {
  const [activeBlock, setActiveBlock] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBlock((prev) => (prev + 1) % blocks.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="blockchain" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-medium mb-4">
            <Shield className="w-3 h-3" />
            KEAMANAN BLOCKCHAIN
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Keamanan{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Berbasis Blockchain
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Setiap deteksi dan verifikasi dicatat di blockchain, menjamin
            transparansi, keaslian, dan integritas data yang tidak dapat
            dimanipulasi.
          </p>
        </motion.div>

        {/* Blockchain visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-0 overflow-x-auto py-4">
            {blocks.map((block, i) => (
              <div key={block.id} className="flex items-center">
                <motion.div
                  animate={
                    activeBlock === i
                      ? {
                          scale: [1, 1.05, 1],
                          borderColor: "rgba(16, 185, 129, 0.5)",
                        }
                      : {}
                  }
                  transition={{ duration: 0.5 }}
                  onClick={() => setActiveBlock(i)}
                  className={`relative p-4 rounded-xl border cursor-pointer transition-all min-w-[180px] ${
                    activeBlock === i
                      ? "bg-emerald-400/5 border-emerald-400/30"
                      : "bg-card border-border hover:border-gray-600"
                  }`}
                >
                  {/* Block header */}
                  <div className="flex items-center gap-2 mb-2">
                    <Hash className="w-3 h-3 text-emerald-400" />
                    <span className="text-xs font-mono text-emerald-400">
                      Block #{block.id}
                    </span>
                    {block.verified && (
                      <CheckCircle className="w-3 h-3 text-emerald-400 ml-auto" />
                    )}
                  </div>

                  {/* Hash */}
                  <div className="space-y-1 text-xs font-mono">
                    <div>
                      <span className="text-gray-600">Hash: </span>
                      <span className="text-gray-400">{block.hash}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Prev: </span>
                      <span className="text-gray-500">{block.prevHash}</span>
                    </div>
                  </div>

                  {/* Data */}
                  <div className="mt-2 text-xs">
                    <span className="text-gray-600">{block.timestamp}</span>
                    <p className={`${block.verified ? "text-gray-400" : "text-amber-400"}`}>
                      {block.data}
                    </p>
                  </div>

                  {/* Active indicator */}
                  {activeBlock === i && (
                    <motion.div
                      layoutId="blockchain-active"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-emerald-400 rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.div>

                {/* Link arrow */}
                {i < blocks.length - 1 && (
                  <div className="flex items-center px-1">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5 text-emerald-400/30" />
                    </motion.div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Block detail */}
          <AnimatePresence>
            <motion.div
              key={activeBlock}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 max-w-md mx-auto p-4 rounded-xl bg-card border border-border text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium">Block Detail</span>
              </div>
              <p className="text-xs text-gray-400">
                Block #{blocks[activeBlock].id} berisi verifikasi hoaks yang
                {blocks[activeBlock].verified
                  ? " telah dikonfirmasi dan tersimpan secara permanen di blockchain."
                  : " sedang dalam proses verifikasi oleh node jaringan."}
              </p>
              {blocks[activeBlock].verified && (
                <div className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-400">
                  <CheckCircle className="w-3 h-3" />
                  Terverifikasi & Immutable
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Security features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {securityFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-emerald-400/20 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-400/10 text-emerald-400 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-400/10 to-cyan-400/10 border border-emerald-400/20">
            <Key className="w-6 h-6 text-emerald-400" />
            <div className="text-left">
              <p className="font-semibold text-white">Transparan & Terpercaya</p>
              <p className="text-sm text-gray-400">
                Setiap deteksi dapat diaudit dan diverifikasi secara independen
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

