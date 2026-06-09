"use client";

import { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import { Search, XCircle, CheckCircle, AlertTriangle, Globe, Clock, ExternalLink } from "lucide-react";

const fakeResults = [
  {
    id: 1,
    title: "Pemerintah Bagikan Bantuan Rp 50 Juta ke Seluruh Warga",
    url: "whatsapp.com/fwd/bantuan-50-juta",
    source: "WhatsApp Forward",
    verdict: "hoax",
    confidence: 97,
    explanation: "Tidak ada program bantuan Rp 50 juta dari pemerintah. Pesan ini terdeteksi sebagai hoaks sejak Jan 2026.",
    relatedEntries: 3,
  },
  {
    id: 2,
    title: "BMKG Issued Tsunami Warning for Java West Coast",
    url: "twitter.com/user/status/12345",
    source: "Twitter",
    verdict: "misleading",
    confidence: 78,
    explanation: "Peringatan ini bukan rilis resmi BMKG. Akun tersebut bukan akun verified BMKG.",
    relatedEntries: 1,
  },
  {
    id: 3,
    title: "KPU Umumkan Hasil Rekapitulasi Suara Nasional",
    url: "kpu.go.id/pengumuman/rekap-2026",
    source: "KPU Official",
    verdict: "safe",
    confidence: 94,
    explanation: "Sumber resmi KPU. Konten sesuai dengan pengumuman resmi di website KPU.",
    relatedEntries: 0,
  },
  {
    id: 4,
    title: "Obat Herbal X Disetujui WHO untuk Sembuhkan Diabetes",
    url: "facebook.com/posts/herbal-x-who",
    source: "Facebook Post",
    verdict: "hoax",
    confidence: 99,
    explanation: "WHO tidak pernah menyetujui obat herbal ini. Klaim tanpa bukti klinis.",
    relatedEntries: 5,
  },
  {
    id: 5,
    title: "Investasi Crypto Return 50% per Bulan Terjamin",
    url: "telegram.me/crypto-invest-id",
    source: "Telegram Group",
    verdict: "hoax",
    confidence: 95,
    explanation: "Skema investasi dengan return tidak realistis. Indikasi kuat skema Ponzi.",
    relatedEntries: 2,
  },
];

function VerdictBadge({ verdict }: { verdict: string }) {
  if (verdict === "hoax") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-surface text-red-custom">
        <XCircle className="w-2.5 h-2.5" />
        Hoaks
      </span>
    );
  }
  if (verdict === "misleading") {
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
      Aman
    </span>
  );
}

export default function CekBeritaPage() {
  const [query, setQuery] = useState("");

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={false} />
      <div className="pt-12 pb-24">
        <section className="px-4 pt-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">
                Cek Berita
              </h1>
            </div>

            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cek judul berita, URL, atau klaim..."
                className="w-full pl-9 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-[#1e1e3a] border border-gray-200 dark:border-[#2a2a4a] text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#1877f2] dark:focus:ring-blue-400 focus:border-transparent"
              />
            </div>

            {/* Quick Check Tags */}
            <div className="flex gap-2 flex-wrap mb-4">
              {["Trending", "Politik", "Kesehatan", "Bencana", "Investasi"].map((tag) => (
                <button
                  key={tag}
                  className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-gray-100 dark:bg-[#1e1e3a] text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-[#2a2a4a] transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results */}
            <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-2">
              Hasil Pemeriksaan
            </h2>
            <div className="space-y-2">
              {fakeResults.map((result) => (
                <div
                  key={result.id}
                  className="p-3 rounded-xl bg-white dark:bg-[#141428] border border-gray-200 dark:border-[#2a2a4a]"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 flex-1">
                      {result.title}
                    </p>
                    <VerdictBadge verdict={result.verdict} />
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mb-2">
                    {result.explanation}
                  </p>
                  <div className="flex items-center gap-3 text-[10px] text-gray-400 dark:text-gray-500">
                    <span className="flex items-center gap-1">
                      <Globe className="w-2.5 h-2.5" />
                      {result.source}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />
                      Baru saja
                    </span>
                    <span className="ml-auto font-semibold">
                      {result.confidence}% confidence
                    </span>
                  </div>
                  {result.relatedEntries > 0 && (
                    <div className="mt-2 pt-2 border-t border-gray-100 dark:border-[#1e1e3a]">
                      <span className="text-[10px] text-blue-custom flex items-center gap-1">
                        <ExternalLink className="w-2.5 h-2.5" />
                        {result.relatedEntries} entri terkait di database
                      </span>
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
