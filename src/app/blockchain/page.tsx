"use client";

import Navbar from "@/components/sections/Navbar";
import { Lock, Link2, CheckCircle, Clock, Shield, Hash, ArrowDown } from "lucide-react";

const blocks = [
  {
    id: 1,
    blockNumber: 14892,
    hash: "0x7f3a2b8c4d1e5f6a9b2c7d8e3f4a1b5c6d9e2f7a8b3c4d5e6f1a2b9c8d7e3f",
    previousHash: "0x2e1f9a8b7c6d5e4f3a2b1c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e",
    timestamp: "4 Mar 2026, 14:32",
    transactions: 12,
    validator: "Node-JK-01",
    status: "verified",
    label: "Hoaks Bantuan Sosial",
  },
  {
    id: 2,
    blockNumber: 14891,
    hash: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2",
    previousHash: "0x9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8",
    timestamp: "4 Mar 2026, 14:18",
    transactions: 8,
    validator: "Node-BD-03",
    status: "verified",
    label: "Misinformasi Vaksin",
  },
  {
    id: 3,
    blockNumber: 14890,
    hash: "0xf1e2d3c4b5a6978869504a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d",
    previousHash: "0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d",
    timestamp: "4 Mar 2026, 13:55",
    transactions: 15,
    validator: "Node-SB-02",
    status: "verified",
    label: "Investasi Bodong BUMN",
  },
  {
    id: 4,
    blockNumber: 14889,
    hash: "0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2",
    previousHash: "0x8f9e0d1c2b3a4f5e6d7c8b9a0f1e2d3c4b5a6f7e8d9c0b1a2f3e4d5c6b7a8f9",
    timestamp: "4 Mar 2026, 13:31",
    transactions: 6,
    validator: "Node-JT-04",
    status: "pending",
    label: "Foto Manipulasi Pilkada",
  },
  {
    id: 5,
    blockNumber: 14888,
    hash: "0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f",
    previousHash: "0x3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d",
    timestamp: "4 Mar 2026, 12:47",
    transactions: 21,
    validator: "Node-JK-02",
    status: "verified",
    label: "Prediksi Togel AI",
  },
];

export default function BlockchainPage() {
  const totalTransactions = blocks.reduce((sum, b) => sum + b.transactions, 0);
  const verifiedCount = blocks.filter((b) => b.status === "verified").length;

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={false} />
      <div className="pt-12 pb-24">
        <section className="px-4 pt-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Lock className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Blockchain Security
              </h1>
            </div>

            {/* Network Status */}
            <div className="p-3 rounded-xl bg-green-surface border border-green-custom mb-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-green-custom animate-pulse" />
                <span className="text-xs font-bold text-green-custom">Jaringan Aktif</span>
              </div>
              <p className="text-[10px] text-green-custom opacity-70">
                4 node terhubung · Konsensus Proof-of-Integrity
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="p-3 rounded-xl bg-purple-surface border border-purple-custom">
                <Hash className="w-4 h-4 text-purple-custom mb-1" />
                <p className="text-lg font-bold text-purple-custom">{blocks[0].blockNumber}</p>
                <p className="text-[10px] text-purple-custom opacity-70">Blok Terakhir</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-surface border border-blue-custom">
                <Shield className="w-4 h-4 text-blue-custom mb-1" />
                <p className="text-lg font-bold text-blue-custom">{verifiedCount}</p>
                <p className="text-[10px] text-blue-custom opacity-70">Terverifikasi</p>
              </div>
              <div className="p-3 rounded-xl bg-orange-surface border border-orange-custom">
                <Link2 className="w-4 h-4 text-orange-custom mb-1" />
                <p className="text-lg font-bold text-orange-custom">{totalTransactions}</p>
                <p className="text-[10px] text-orange-custom opacity-70">Transaksi</p>
              </div>
            </div>

            {/* Chain */}
            <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-2">
              Rantai Blok Terbaru
            </h2>
            <div className="space-y-2">
              {blocks.map((block, idx) => (
                <div key={block.id}>
                  <div className="p-3 rounded-xl bg-white dark:bg-[#141428] border border-gray-200 dark:border-[#2a2a4a]">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-purple-custom bg-purple-surface px-1.5 py-0.5 rounded-md">
                          #{block.blockNumber}
                        </span>
                        <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">
                          {block.label}
                        </span>
                      </div>
                      {block.status === "verified" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-surface text-green-custom">
                          <CheckCircle className="w-2.5 h-2.5" />
                          Verifikasi
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-surface text-orange-custom">
                          <Clock className="w-2.5 h-2.5" />
                          Pending
                        </span>
                      )}
                    </div>
                    <div className="space-y-1 mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 w-14 shrink-0">Hash</span>
                        <code className="text-[9px] text-gray-500 dark:text-gray-400 font-mono truncate">
                          {block.hash}
                        </code>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 w-14 shrink-0">Prev</span>
                        <code className="text-[9px] text-gray-500 dark:text-gray-400 font-mono truncate">
                          {block.previousHash}
                        </code>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-gray-400 dark:text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {block.timestamp}
                      </span>
                      <span className="flex items-center gap-1">
                        <Link2 className="w-2.5 h-2.5" />
                        {block.transactions} tx
                      </span>
                      <span className="flex items-center gap-1">
                        <Shield className="w-2.5 h-2.5" />
                        {block.validator}
                      </span>
                    </div>
                  </div>
                  {idx < blocks.length - 1 && (
                    <div className="flex justify-center py-0.5">
                      <ArrowDown className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
