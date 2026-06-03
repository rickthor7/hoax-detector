"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Clock,
  Tag,
  Share2,
  ChevronRight,
  Search,
  Filter,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  status: "confirmed" | "warning" | "fact";
  shares: number;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Video Deepfake Pejabat Pemerintah Beredar di Media Sosial",
    excerpt:
      "Video manipulasi wajah pejabat pemerintah menggunakan teknologi deepfake terdeteksi beredar luas di Twitter/X dan WhatsApp. Analisis forensik mengkonfirmasi penggunaan AI generatif.",
    category: "Deepfake",
    date: "4 Jun 2026",
    readTime: "5 menit",
    status: "confirmed",
    shares: 12400,
    tags: ["deepfake", "video", "pemerintah"],
  },
  {
    id: 2,
    title: "Klaim Bantuan Langsung Tunai Rp 50 Juta Tidak Benar",
    excerpt:
      "Pesan berantai yang mengklaim pemerintah membagikan bantuan langsung tunai Rp 50 juta per keluarga telah terbukti sebagai hoaks. Kemensos mengkonfirmasi tidak ada program tersebut.",
    category: "Penipuan",
    date: "3 Jun 2026",
    readTime: "3 menit",
    status: "confirmed",
    shares: 8900,
    tags: ["bantuan", "penipuan", "pemerintah"],
  },
  {
    id: 3,
    title: "Foto Manipulasi Bencana Alam di Surabaya",
    excerpt:
      "Foto yang mengklaim menunjukkan bencana alam besar di Surabaya terdeteksi sebagai hasil manipulasi digital. Metadata EXIF menunjukkan editan dari foto kejadian tahun 2019.",
    category: "Foto Edit",
    date: "2 Jun 2026",
    readTime: "4 menit",
    status: "confirmed",
    shares: 6700,
    tags: ["foto", "manipulasi", "bencana"],
  },
  {
    id: 4,
    title: "Informasi Obat COVID-19 Alternatif Berbahaya",
    excerpt:
      "Konten yang mempromosikan obat alternatif untuk COVID-19 tanpa bukti ilmiah sedang viral di TikTok dan Instagram. WHO dan BPOM telah mengeluarkan peringatan resmi.",
    category: "Kesehatan",
    date: "1 Jun 2026",
    readTime: "6 menit",
    status: "warning",
    shares: 15200,
    tags: ["kesehatan", "obat", "covid"],
  },
  {
    id: 5,
    title: "Investasi Crypto dengan Return 1000% Teridentifikasi Penipuan",
    excerpt:
      "Platform investasi crypto yang menjanjikan return 1000% dalam sebulan teridentifikasi sebagai skema Ponzi. OJK telah mengeluarkan peringatan terhadap platform ini.",
    category: "Finansial",
    date: "31 Mei 2026",
    readTime: "4 menit",
    status: "confirmed",
    shares: 4300,
    tags: ["investasi", "crypto", "penipuan"],
  },
  {
    id: 6,
    title: "Fakta: Program Vaksinasi Nasional Tahap 5 Dimulai",
    excerpt:
      "Informasi resmi dari Kemenkes tentang program vaksinasi nasional tahap 5 telah terverifikasi kebenarannya. Tersedia di Puskesmas dan rumah sakit terdekat.",
    category: "Fakta",
    date: "30 Mei 2026",
    readTime: "2 menit",
    status: "fact",
    shares: 2100,
    tags: ["vaksinasi", "kesehatan", "pemerintah"],
  },
];

const categories = ["Semua", "Deepfake", "Penipuan", "Kesehatan", "Finansial", "Foto Edit", "Fakta"];

export default function BlogSection() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = blogPosts.filter((post) => {
    const matchCategory =
      activeCategory === "Semua" || post.category === activeCategory;
    const matchSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <XCircle className="w-3 h-3" />
            Hoaks
          </span>
        );
      case "warning":
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <AlertTriangle className="w-3 h-3" />
            Rawan
          </span>
        );
      case "fact":
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-3 h-3" />
            Fakta
          </span>
        );
    }
  };

  return (
    <section id="blog" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-medium mb-4">
            <BookOpen className="w-3 h-3" />
            DATABASE HOAKS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Database Terbaru{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Berita Hoaks
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Akses database berita hoaks terbaru yang telah diverifikasi oleh tim
            fact-checker dan AI kami.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berita hoaks..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-border text-gray-300 placeholder:text-gray-600 focus:border-cyan-400/50 focus:outline-none text-sm"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            <Filter className="w-4 h-4 text-gray-500 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Blog grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="group p-5 rounded-2xl bg-card border border-border hover:border-cyan-400/20 transition-all cursor-pointer"
              >
                {/* Top row */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getStatusBadge(post.status)}
                    <span className="text-xs text-gray-600 bg-gray-400/10 px-2 py-0.5 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <button className="text-gray-600 hover:text-cyan-400 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-white mb-2 line-clamp-2 group-hover:text-cyan-400 transition-colors">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex items-center gap-1 mb-3">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-gray-500 bg-gray-400/5 px-2 py-0.5 rounded flex items-center gap-1"
                    >
                      <Tag className="w-2 h-2" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <span className="text-xs text-gray-600 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {(post.shares / 1000).toFixed(1)}K
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Load more */}
        <div className="text-center mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-cyan-400/20 text-cyan-400 text-sm hover:bg-cyan-400/10 transition-colors"
          >
            Lihat Semua
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
