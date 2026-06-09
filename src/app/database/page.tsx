"use client";

import Navbar from "@/components/sections/Navbar";
import { BookOpen, Calendar, ExternalLink, Tag, XCircle, AlertTriangle, CheckCircle } from "lucide-react";

const hoaxEntries = [
  {
    id: 1,
    title: "Bantuan Sosial Rp 50 Juta dari Pemerintah",
    category: "Bantuan Palsu",
    status: "confirmed_hoax",
    source: "WhatsApp",
    date: "4 Mar 2026",
    description: "Pesan berantai mengklaim pemerintah memberikan bantuan Rp 50 juta. Tidak ada program tersebut.",
    claims: 1247,
  },
  {
    id: 2,
    title: "Obat Herbal Penyembuh Semua Penyakit",
    category: "Kesehatan",
    status: "confirmed_hoax",
    source: "Facebook",
    date: "3 Mar 2026",
    description: "Iklan obat herbal yang mengklaim bisa menyembuhkan diabetes, kanker, dan jantung tanpa bukti klinis.",
    claims: 893,
  },
  {
    id: 3,
    title: "AI Prediksi Nomor Togel Akurat",
    category: "Penipuan",
    status: "confirmed_hoax",
    source: "TikTok",
    date: "2 Mar 2026",
    description: "Akun TikTok menjual jasa prediksi togel menggunakan AI. Tidak ada dasar ilmiah.",
    claims: 562,
  },
  {
    id: 4,
    title: "Foto Rapat DPR Hasil Editan",
    category: "Politik",
    status: "misleading",
    source: "Twitter",
    date: "1 Mar 2026",
    description: "Foto rapat DPR yang diedit untuk menunjukkan kehadiran anggota yang sebenarnya tidak hadir.",
    claims: 334,
  },
  {
    id: 5,
    title: "Investasi BUMN Return 30%/bulan",
    category: "Investasi",
    status: "confirmed_hoax",
    source: "Telegram",
    date: "28 Feb 2026",
    description: "Skema Ponzi mengatasnamakan BUMN menjanjikan keuntungan tidak realistis.",
    claims: 721,
  },
  {
    id: 6,
    title: "Info Cuaca Ekstrem BMKG Palsu",
    category: "Bencana",
    status: "debunked",
    source: "WhatsApp",
    date: "27 Feb 2026",
    description: "Peringatan cuaca ekstrem yang diklaim dari BMKG namun bukan rilis resmi BMKG.",
    claims: 198,
  },
];

function StatusBadge({ status }: { status: string }) {
  if (status === "confirmed_hoax") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-surface text-red-custom">
        <XCircle className="w-2.5 h-2.5" />
        Hoaks
      </span>
    );
  }
  if (status === "misleading") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-surface text-orange-custom">
        <AlertTriangle className="w-2.5 h-2.5" />
        Menyesatkan
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-surface text-green-custom">
      <CheckCircle className="w-2.5 h-2.5" />
      Terbantah
    </span>
  );
}

export default function DatabasePage() {
  const totalEntries = hoaxEntries.length;
  const confirmedHoax = hoaxEntries.filter((e) => e.status === "confirmed_hoax").length;
  const totalClaims = hoaxEntries.reduce((sum, e) => sum + e.claims, 0);

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={false} />
      <div className="pt-12 pb-24">
        <section className="px-4 pt-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Database Hoaks
              </h1>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="p-3 rounded-xl bg-blue-surface border border-blue-custom">
                <BookOpen className="w-4 h-4 text-blue-custom mb-1" />
                <p className="text-lg font-bold text-blue-custom">{totalEntries}</p>
                <p className="text-[10px] text-blue-custom opacity-70">Entri</p>
              </div>
              <div className="p-3 rounded-xl bg-red-surface border border-red-custom">
                <XCircle className="w-4 h-4 text-red-custom mb-1" />
                <p className="text-lg font-bold text-red-custom">{confirmedHoax}</p>
                <p className="text-[10px] text-red-custom opacity-70">Terkonfirmasi</p>
              </div>
              <div className="p-3 rounded-xl bg-purple-surface border border-purple-custom">
                <Tag className="w-4 h-4 text-purple-custom mb-1" />
                <p className="text-lg font-bold text-purple-custom">
                  {totalClaims.toLocaleString()}
                </p>
                <p className="text-[10px] text-purple-custom opacity-70">Klaim</p>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-3 pb-1">
              {["Semua", "Bantuan Palsu", "Kesehatan", "Politik", "Investasi", "Penipuan"].map(
                (cat, i) => (
                  <button
                    key={cat}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      i === 0
                        ? "bg-[#1877f2] text-white dark:bg-blue-400 dark:text-gray-900"
                        : "bg-gray-100 dark:bg-[#1e1e3a] text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-[#2a2a4a]"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            {/* Hoax Entry List */}
            <div className="space-y-2">
              {hoaxEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="p-3 rounded-xl bg-white dark:bg-[#141428] border border-gray-200 dark:border-[#2a2a4a]"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 flex-1">
                      {entry.title}
                    </p>
                    <StatusBadge status={entry.status} />
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-2">
                    {entry.description}
                  </p>
                  <div className="flex items-center gap-3 text-[10px] text-gray-400 dark:text-gray-500">
                    <span className="inline-flex items-center gap-1 bg-purple-surface text-purple-custom px-1.5 py-0.5 rounded-md font-medium">
                      <Tag className="w-2.5 h-2.5" />
                      {entry.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-2.5 h-2.5" />
                      {entry.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <ExternalLink className="w-2.5 h-2.5" />
                      {entry.source}
                    </span>
                    <span className="ml-auto font-semibold">
                      {entry.claims} klaim
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
