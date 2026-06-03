"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  ImageIcon,
  Video,
  Loader2,
  ChevronDown,
  Share2,
  Copy,
  ExternalLink,
} from "lucide-react";

const sampleContents = [
  {
    id: 1,
    text: "URGENT: Pemerintah akan membagikan bantuan langsung tunai Rp 50 juta untuk setiap keluarga miskin. Silakan daftar di link berikut sebelum batas waktu hari ini!",
    platform: "WhatsApp",
    result: "hoax" as const,
    confidence: 96,
    analysis: {
      summary: "Konten ini terdeteksi sebagai hoaks dengan tingkat keyakinan sangat tinggi.",
      reasons: [
        "Tidak ada kebijakan pemerintah yang memberikan bantuan Rp 50 juta per keluarga",
        "Link yang disertakan mengarah ke situs phishing yang mencuri data pribadi",
        "Pola pesan bersifat urgency/desakan waktu yang merupakan ciri hoaks",
        "Tidak ditemukan sumber resmi yang memvalidasi klaim ini",
        "Pesan menggunakan huruf kapital dan tanda seru berlebihan (red flag hoaks)",
      ],
      sources: [
        "Kemensos.go.id - Program bantuan resmi",
        "Cek Fakta - Verifikasi klaim bantuan",
        "Kominfo - Peringatan modus penipuan",
      ],
      deepfake: false,
    },
  },
  {
    id: 2,
    text: "Video wawancara Menteri Keuangan mengenai kebijakan fiskal baru untuk tahun 2026 telah diedit menggunakan teknologi deepfake.",
    platform: "TikTok",
    result: "hoax" as const,
    confidence: 92,
    analysis: {
      summary: "Video terdeteksi mengandung manipulasi deepfake pada wajah dan audio.",
      reasons: [
        "Analisis frame mendeteksi inkonsistensi pergerakan bibir dengan audio",
        "Deteksi artefak deepfake pada area wajah (blur tidak natural)",
        "Metadata video menunjukkan tanda-tanda editing",
        "Frekuensi audio memiliki anomali khas generative AI",
        "Perbandingan dengan video asli menunjukkan perbedaan signifikan",
      ],
      sources: [
        "Deepware Scanner - Analisis deepfake",
        "InVID Tool - Verifikasi video",
        "Kementerian Keuangan - Konfirmasi resmi",
      ],
      deepfake: true,
    },
  },
  {
    id: 3,
    text: "Badan Meteorologi memperkirakan cuaca cerah di wilayah Jabodetabek untuk akhir pekan ini dengan suhu berkisar 28-33 derajat Celsius.",
    platform: "Twitter/X",
    result: "safe" as const,
    confidence: 88,
    analysis: {
      summary: "Konten ini terverifikasi sebagai informasi yang sah dan akurat.",
      reasons: [
        "Informasi konsisten dengan prakiraan resmi BMKG",
        "Sumber dapat dilacak ke akun resmi BMKG",
        "Tidak ditemukan klaim menyesatkan atau eksagerasi",
        "Data suhu sesuai dengan pola cuaca musiman",
      ],
      sources: [
        "BMKG.go.id - Prakiraan cuaca resmi",
        "Data cuaca historis - Validasi suhu",
      ],
      deepfake: false,
    },
  },
];

export default function DetectionDemo() {
  const [selectedContent, setSelectedContent] = useState<number | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [customText, setCustomText] = useState("");
  const [activeTab, setActiveTab] = useState<"sample" | "custom">("sample");

  const handleAnalyze = (id?: number) => {
    setIsAnalyzing(true);
    setShowResult(false);
    if (id !== undefined) setSelectedContent(id);

    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResult(true);
    }, 2500);
  };

  const currentResult = sampleContents.find((c) => c.id === selectedContent);

  return (
    <section id="detection" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-rose-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-400/10 border border-rose-400/20 text-rose-400 text-xs font-medium mb-4">
            <Search className="w-3 h-3" />
            DEMO DETEKSI
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Analisis Konten{" "}
            <span className="bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
              Berbasis AI
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Coba fitur deteksi hoaks kami. Masukkan konten yang ingin diperiksa
            atau pilih dari contoh yang tersedia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {/* Tabs */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("sample")}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  activeTab === "sample"
                    ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                <FileText className="w-4 h-4 inline mr-1" />
                Contoh
              </button>
              <button
                onClick={() => setActiveTab("custom")}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  activeTab === "custom"
                    ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                <Edit3 className="w-4 h-4 inline mr-1" />
                Input Manual
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "sample" ? (
                <motion.div
                  key="sample"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  {sampleContents.map((content) => (
                    <motion.div
                      key={content.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => {
                        setSelectedContent(content.id);
                        setShowResult(false);
                      }}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedContent === content.id
                          ? "bg-cyan-400/5 border-cyan-400/30"
                          : "bg-card border-border hover:border-gray-600"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-gray-500">
                          {content.platform}
                        </span>
                        {content.analysis.deepfake && (
                          <span className="px-2 py-0.5 rounded-full text-xs bg-rose-400/10 text-rose-400 border border-rose-400/20">
                            Deepfake
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-full text-xs bg-gray-400/10 text-gray-400 border border-gray-400/20">
                          {content.result === "hoax" ? "Hoaks" : content.result === "safe" ? "Aman" : "Rawan"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-300 line-clamp-2">
                        {content.text}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="custom"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <textarea
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Masukkan teks berita atau konten yang ingin diperiksa..."
                    className="w-full h-40 p-4 rounded-xl bg-card border border-border text-gray-300 placeholder:text-gray-600 focus:border-cyan-400/50 focus:outline-none resize-none text-sm"
                  />
                  <div className="flex gap-2 mt-2">
                    <button className="p-2 rounded-lg bg-card border border-border text-gray-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-colors">
                      <ImageIcon className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-card border border-border text-gray-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-colors">
                      <Video className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-card border border-border text-gray-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-colors">
                      <FileText className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Analyze Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnalyze(selectedContent || undefined)}
              disabled={isAnalyzing || (!selectedContent && !customText)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-black font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-cyan-500/25 transition-shadow"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Menganalisis...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Analisis dengan AI
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Result Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {!showResult && !isAnalyzing && (
              <div className="h-full flex items-center justify-center rounded-2xl bg-card border border-border p-8">
                <div className="text-center text-gray-500">
                  <Shield className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p className="text-sm">Pilih konten dan klik &ldquo;Analisis dengan AI&rdquo; untuk melihat hasil deteksi</p>
                </div>
              </div>
            )}

            {isAnalyzing && (
              <div className="h-full flex items-center justify-center rounded-2xl bg-card border border-cyan-400/20 p-8">
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-20 h-20 mx-auto mb-4 rounded-full border-2 border-cyan-400/30 border-t-cyan-400"
                  />
                  <p className="text-cyan-400 text-sm font-medium">Menganalisis konten...</p>
                  <div className="mt-4 space-y-1">
                    {["Memindai teks", "Mendeteksi pola hoaks", "Mencocokkan database", "Menganalisis deepfake"].map(
                      (step, i) => (
                        <motion.p
                          key={step}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.5 }}
                          className="text-xs text-gray-500"
                        >
                          {step}...
                        </motion.p>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

            <AnimatePresence>
              {showResult && currentResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="rounded-2xl border overflow-hidden"
                >
                  {/* Result header */}
                  <div
                    className={`p-4 ${
                      currentResult.result === "hoax"
                        ? "bg-rose-500/10 border-b border-rose-500/20"
                        : "bg-emerald-500/10 border-b border-emerald-500/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {currentResult.result === "hoax" ? (
                          <XCircle className="w-8 h-8 text-rose-400" />
                        ) : (
                          <CheckCircle className="w-8 h-8 text-emerald-400" />
                        )}
                        <div>
                          <h3
                            className={`font-bold text-lg ${
                              currentResult.result === "hoax"
                                ? "text-rose-400"
                                : "text-emerald-400"
                            }`}
                          >
                            {currentResult.result === "hoax"
                              ? "TERDETEKSI HOAKS"
                              : "KONTEN AMAN"}
                          </h3>
                          <p className="text-xs text-gray-400">
                            Tingkat Keyakinan: {currentResult.confidence}%
                          </p>
                        </div>
                      </div>
                      {currentResult.analysis.deepfake && (
                        <span className="px-3 py-1 rounded-full text-xs bg-rose-400/10 text-rose-400 border border-rose-400/20">
                          Deepfake Detected
                        </span>
                      )}
                    </div>
                    {/* Confidence bar */}
                    <div className="mt-3 h-2 bg-black/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${currentResult.confidence}%` }}
                        transition={{ duration: 1.5 }}
                        className={`h-full rounded-full ${
                          currentResult.result === "hoax"
                            ? "bg-rose-400"
                            : "bg-emerald-400"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Analysis body */}
                  <div className="p-4 bg-card space-y-4">
                    <p className="text-sm text-gray-300">
                      {currentResult.analysis.summary}
                    </p>

                    <div>
                      <h4 className="text-sm font-medium text-white mb-2">
                        Mengapa {currentResult.result === "hoax" ? "Hoaks" : "Aman"}?
                      </h4>
                      <div className="space-y-2">
                        {currentResult.analysis.reasons.map((reason, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + i * 0.15 }}
                            className="flex items-start gap-2"
                          >
                            <ChevronDown className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0 rotate-[-90deg]" />
                            <span className="text-xs text-gray-400">{reason}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-white mb-2">
                        Sumber Verifikasi
                      </h4>
                      <div className="space-y-1">
                        {currentResult.analysis.sources.map((source, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 text-xs text-cyan-400"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {source}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-2 pt-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-400/10 text-cyan-400 text-xs border border-cyan-400/20 hover:bg-cyan-400/20 transition-colors"
                      >
                        <Share2 className="w-3 h-3" />
                        Bagikan
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card text-gray-400 text-xs border border-border hover:border-gray-600 transition-colors"
                      >
                        <Copy className="w-3 h-3" />
                        Salin Laporan
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Edit3(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 20h9" />
      <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.855z" />
    </svg>
  );
}
