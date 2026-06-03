"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Brain,
  Bell,
  FileSearch,
  BookOpen,
  Share2,
  AlertTriangle,
  GitBranch,
} from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "Monitoring Latar Belakang",
    description:
      "Berjalan secara otomatis di latar belakang saat Anda membuka media sosial. Mendeteksi setiap postingan tanpa perlu interaksi manual.",
    color: "cyan",
    gradient: "from-cyan-500/20 to-cyan-400/5",
    borderColor: "border-cyan-500/20",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
  {
    icon: Brain,
    title: "Deteksi AI & Deepfake",
    description:
      "Menggunakan teknologi kecerdasan buatan dan deepfake detection untuk menganalisis konten teks, gambar, dan video secara menyeluruh.",
    color: "emerald",
    gradient: "from-emerald-500/20 to-emerald-400/5",
    borderColor: "border-emerald-500/20",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
  },
  {
    icon: Bell,
    title: "Notifikasi Real-time",
    description:
      "Muncul peringatan instan ketika berita hoaks atau konten rawan hoaks terdeteksi. Tidak ada hoaks yang lolos tanpa peringatan.",
    color: "amber",
    gradient: "from-amber-500/20 to-amber-400/5",
    borderColor: "border-amber-500/20",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
  },
  {
    icon: FileSearch,
    title: "Penjelasan Detail",
    description:
      "Memberikan analisis mendalam mengapa suatu berita dikategorikan sebagai hoaks, lengkap dengan referensi dan bukti faktual.",
    color: "rose",
    gradient: "from-rose-500/20 to-rose-400/5",
    borderColor: "border-rose-500/20",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-400",
  },
  {
    icon: BookOpen,
    title: "Database Berita Hoaks",
    description:
      "Blog dengan database terbaru berita hoaks yang telah diverifikasi. Sumber informasi terpercaya untuk cek fakta secara mandiri.",
    color: "cyan",
    gradient: "from-cyan-500/20 to-cyan-400/5",
    borderColor: "border-cyan-500/20",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
  {
    icon: Share2,
    title: "Share ke Platform Digital",
    description:
      "Bagikan hasil deteksi dan peringatan hoaks ke berbagai platform komunikasi digital untuk melindungi kerabat dan kolega Anda.",
    color: "emerald",
    gradient: "from-emerald-500/20 to-emerald-400/5",
    borderColor: "border-emerald-500/20",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
  },
  {
    icon: AlertTriangle,
    title: "Early Warning System",
    description:
      "Sistem peringatan dini yang mendeteksi berita berpotensi hoaks sebelum viral. Cegah penyebaran sejak awal dengan deteksi proaktif.",
    color: "amber",
    gradient: "from-amber-500/20 to-amber-400/5",
    borderColor: "border-amber-500/20",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
  },
  {
    icon: GitBranch,
    title: "Lacak Penyebaran Hoax",
    description:
      "Visualisasi jaringan penyebaran hoaks secara real-time. Lacak sumber, node penyebaran, dan pola distribusi informasi palsu.",
    color: "rose",
    gradient: "from-rose-500/20 to-rose-400/5",
    borderColor: "border-rose-500/20",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-medium mb-4">
            FITUR UNGGULAN
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              8 Fitur
            </span>{" "}
            Perlindungan Lengkap
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Dirancang untuk memberikan perlindungan menyeluruh dari ancaman
            informasi palsu di era digital
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`group relative p-6 rounded-2xl bg-gradient-to-b ${feature.gradient} ${feature.borderColor} border backdrop-blur-sm hover:border-opacity-50 transition-all duration-300 cursor-pointer`}
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-transparent to-current/5" />

              <div
                className={`relative ${feature.iconBg} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}
              >
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
              </div>

              <h3 className="relative text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>

              <p className="relative text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Corner decoration */}
              <div
                className={`absolute top-0 right-0 w-20 h-20 ${feature.iconColor} opacity-5 group-hover:opacity-10 transition-opacity`}
              >
                <feature.icon className="w-full h-full p-3" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
