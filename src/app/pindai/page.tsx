"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import {
  ScanLine, FileText, ImageIcon, Video, Link2, Shield,
  CheckCircle, XCircle, AlertTriangle, ArrowRight, Loader2,
  ChevronDown, ExternalLink, Copy, Share2, Sparkles,
} from "lucide-react";

type ScanType = "text" | "image" | "video" | "link";

interface ScanResult {
  status: "safe" | "hoax" | "warning";
  confidence: number;
  title: string;
  summary: string;
  reasons: string[];
  sources: string[];
  deepfake: boolean;
}

const sampleResults: Record<ScanType, ScanResult> = {
  text: {
    status: "hoax", confidence: 96, title: "Terdeteksi Hoaks!",
    summary: "Konten ini terdeteksi sebagai hoaks dengan tingkat keyakinan sangat tinggi. Isi pesan mengandung klaim tidak berdasar yang sudah beredar sebelumnya.",
    reasons: ["Tidak ada sumber resmi yang memvalidasi klaim ini", "Pola pesan bersifat urgency/desakan waktu — ciri khas hoaks", "Mengandung ajakan untuk membagikan ke orang lain secara massal", "Pesan mirip dengan hoaks yang sudah terverifikasi di database kami"],
    sources: ["Cek Fakta — Verifikasi klaim serupa", "Kominfo — Peringatan modus penipuan"],
    deepfake: false,
  },
  image: {
    status: "warning", confidence: 78, title: "Perlu Ditinjau",
    summary: "Gambar ini menunjukkan indikasi manipulasi digital. Beberapa area terdeteksi memiliki anomali yang mencurigakan.",
    reasons: ["Metadata EXIF menunjukkan riwayat editing", "Analisis ELA mendeteksi inkonsistensi kompresi", "Terdapat artefak di batas objek yang tidak natural"],
    sources: ["FotoForensics — Analisis metadata gambar", "InVID Tool — Verifikasi keaslian gambar"],
    deepfake: true,
  },
  video: {
    status: "hoax", confidence: 92, title: "Deepfake Terdeteksi!",
    summary: "Video ini terdeteksi mengandung manipulasi deepfake pada wajah dan audio.",
    reasons: ["Analisis frame mendeteksi inkonsistensi pergerakan bibir dengan audio", "Terdapat artefak deepfake di area wajah", "Frekuensi audio memiliki anomali khas generative AI"],
    sources: ["Deepware Scanner — Analisis deepfake", "InVID Tool — Verifikasi video"],
    deepfake: true,
  },
  link: {
    status: "safe", confidence: 85, title: "Aman, Bukan Hoaks",
    summary: "URL yang diperiksa mengarah ke situs resmi dan terverifikasi. Konten yang ditampilkan sesuai dengan informasi yang valid.",
    reasons: ["Domain terdaftar dan terverifikasi sebagai situs resmi", "SSL certificate valid dan aktif", "Tidak ditemukan indikasi phishing atau malware"],
    sources: ["VirusTotal — Pemeriksaan URL aman", "Google Safe Browsing — Status keamanan"],
    deepfake: false,
  },
};

export default function PindaiPage() {
  const [activeType, setActiveType] = useState<ScanType>("text");
  const [inputText, setInputText] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [scanStep, setScanStep] = useState(0);

  const scanSteps = ["Membaca konten...", "Mencocokkan database hoaks...", "Mendeteksi pola manipulasi...", "Menganalisis metadata...", "Membuat kesimpulan..."];

  const handleScan = () => {
    setIsScanning(true); setScanResult(null); setScanStep(0);
    const stepInterval = setInterval(() => {
      setScanStep((prev) => { if (prev >= scanSteps.length - 1) { clearInterval(stepInterval); return prev; } return prev + 1; });
    }, 500);
    setTimeout(() => { clearInterval(stepInterval); setIsScanning(false); setScanResult(sampleResults[activeType]); }, 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe": return { bg: "bg-blue-surface", border: "border-blue-custom", text: "text-blue-custom", icon: CheckCircle };
      case "hoax": return { bg: "bg-red-surface", border: "border-red-custom", text: "text-red-custom", icon: XCircle };
      case "warning": return { bg: "bg-orange-surface", border: "border-orange-custom", text: "text-orange-custom", icon: AlertTriangle };
      default: return { bg: "bg-blue-surface", border: "border-blue-custom", text: "text-blue-custom", icon: CheckCircle };
    }
  };

  const scanTypes: { type: ScanType; label: string; icon: typeof FileText; desc: string }[] = [
    { type: "text", label: "Teks", icon: FileText, desc: "Berita, pesan, artikel" },
    { type: "image", label: "Gambar", icon: ImageIcon, desc: "Foto, screenshot" },
    { type: "video", label: "Video", icon: Video, desc: "Video, rekaman" },
    { type: "link", label: "Link", icon: Link2, desc: "URL, tautan" },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <Navbar detectorOn={false} />
      <div className="pt-12 pb-24">
        <section className="px-4 pt-4">
          <div className="max-w-lg mx-auto">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 mb-4">
              <ScanLine className="w-5 h-5 text-[#1877f2] dark:text-blue-400" />
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">Pindai Konten</h1>
            </motion.div>

            <div className="grid grid-cols-4 gap-2 mb-4">
              {scanTypes.map((item) => (
                <motion.button key={item.type} whileTap={{ scale: 0.95 }}
                  onClick={() => { setActiveType(item.type); setScanResult(null); setInputText(""); }}
                  className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border-2 transition-all ${
                    activeType === item.type ? "border-[#1877f2] bg-blue-surface dark:border-blue-400" : "border-gray-200 dark:border-[#2a2a4a] bg-white dark:bg-[#141428]"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${activeType === item.type ? "text-[#1877f2] dark:text-blue-400" : "text-gray-400 dark:text-gray-500"}`} />
                  <span className={`text-[11px] font-medium ${activeType === item.type ? "text-[#1877f2] dark:text-blue-400" : "text-gray-500 dark:text-gray-400"}`}>{item.label}</span>
                </motion.button>
              ))}
            </div>

            <motion.div key={activeType} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }} className="mb-4">
              {activeType === "text" && (
                <textarea value={inputText} onChange={(e) => setInputText(e.target.value)}
                  placeholder="Tempel teks berita, pesan berantai, atau konten apapun yang mau dicek..."
                  className="w-full h-32 p-4 rounded-xl bg-gray-50 dark:bg-[#1e1e3a] border-2 border-gray-200 dark:border-[#2a2a4a] text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-[#1877f2] focus:outline-none resize-none" />
              )}
              {activeType === "image" && (
                <div className="border-2 border-dashed border-gray-300 dark:border-[#2a2a4a] rounded-xl p-8 text-center bg-gray-50 dark:bg-[#1e1e3a]">
                  <ImageIcon className="w-10 h-10 mx-auto mb-2 text-gray-300 dark:text-gray-600" />
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Tap untuk upload gambar</p>
                  <p className="text-[11px] text-gray-400 dark:text-gray-600">JPG, PNG, WEBP (maks. 10MB)</p>
                </div>
              )}
              {activeType === "video" && (
                <div className="border-2 border-dashed border-gray-300 dark:border-[#2a2a4a] rounded-xl p-8 text-center bg-gray-50 dark:bg-[#1e1e3a]">
                  <Video className="w-10 h-10 mx-auto mb-2 text-gray-300 dark:text-gray-600" />
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Tap untuk upload video</p>
                  <p className="text-[11px] text-gray-400 dark:text-gray-600">MP4, MOV, AVI (maks. 50MB)</p>
                </div>
              )}
              {activeType === "link" && (
                <div className="relative">
                  <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                  <input type="url" value={inputText} onChange={(e) => setInputText(e.target.value)}
                    placeholder="https://example.com/berita-yang-mau-dicek"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-[#1e1e3a] border-2 border-gray-200 dark:border-[#2a2a4a] text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:border-[#1877f2] focus:outline-none" />
                </div>
              )}
            </motion.div>

            <motion.button whileTap={{ scale: 0.97 }} onClick={handleScan} disabled={isScanning}
              className="w-full py-3.5 rounded-xl ig-gradient text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isScanning ? (<><Loader2 className="w-4 h-4 animate-spin" />Memindai...</>) : (<><ScanLine className="w-4 h-4" />Mulai Pindai<ArrowRight className="w-4 h-4" /></>)}
            </motion.button>

            <AnimatePresence>
              {isScanning && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                  className="mt-4 rounded-xl bg-white dark:bg-[#141428] border border-gray-100 dark:border-[#2a2a4a] shadow-card p-4 overflow-hidden"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                      <Sparkles className="w-4 h-4 text-[#1877f2]" />
                    </motion.div>
                    <span className="text-xs font-medium text-gray-900 dark:text-gray-100">Sedang menganalisis...</span>
                  </div>
                  <div className="space-y-2">
                    {scanSteps.map((step, i) => (
                      <motion.div key={step} initial={{ opacity: 0, x: -10 }} animate={{ opacity: i <= scanStep ? 1 : 0.3, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-2">
                        {i < scanStep ? <CheckCircle className="w-3.5 h-3.5 text-[#1877f2] shrink-0" /> : i === scanStep ? <Loader2 className="w-3.5 h-3.5 text-[#1877f2] animate-spin shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-gray-300 dark:border-gray-600 shrink-0" />}
                        <span className={`text-[11px] ${i <= scanStep ? "text-gray-700 dark:text-gray-300" : "text-gray-400 dark:text-gray-600"}`}>{step}</span>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-3 h-1.5 bg-gray-100 dark:bg-[#1e1e3a] rounded-full overflow-hidden">
                    <motion.div animate={{ width: `${((scanStep + 1) / scanSteps.length) * 100}%` }} transition={{ duration: 0.5 }} className="h-full rounded-full ig-gradient" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {scanResult && !isScanning && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mt-4 rounded-xl border shadow-card overflow-hidden">
                  {(() => {
                    const colors = getStatusColor(scanResult.status);
                    const StatusIcon = colors.icon;
                    return (
                      <>
                        <div className={`p-4 ${colors.bg} border-b ${colors.border}`}>
                          <div className="flex items-center gap-3">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.2 }}>
                              <StatusIcon className={`w-8 h-8 ${colors.text}`} />
                            </motion.div>
                            <div className="flex-1">
                              <h3 className={`font-bold text-sm ${colors.text}`}>{scanResult.title}</h3>
                              <p className="text-[11px] text-gray-500 dark:text-gray-400">Tingkat keyakinan: {scanResult.confidence}%</p>
                            </div>
                            {scanResult.deepfake && (
                              <span className="px-2 py-1 rounded-lg text-[10px] font-semibold bg-red-surface text-red-custom border border-red-custom">DEEPFAKE</span>
                            )}
                          </div>
                          <div className="mt-3 h-2 bg-gray-200/50 dark:bg-[#2a2a4a]/50 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${scanResult.confidence}%` }} transition={{ duration: 1.5, delay: 0.3 }}
                              className={`h-full rounded-full ${scanResult.status === "hoax" ? "bg-red-500" : scanResult.status === "warning" ? "bg-orange-500" : "bg-[#1877f2]"}`}
                            />
                          </div>
                        </div>
                        <div className="p-4 bg-white dark:bg-[#141428] space-y-4">
                          <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">{scanResult.summary}</p>
                          <div>
                            <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 mb-2">Mengapa {scanResult.status === "hoax" ? "Hoaks" : scanResult.status === "warning" ? "Curiga" : "Aman"}?</h4>
                            <div className="space-y-1.5">
                              {scanResult.reasons.map((reason, i) => (
                                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="flex items-start gap-2">
                                  <ChevronDown className="w-3 h-3 text-[#1877f2] mt-0.5 shrink-0 rotate-[-90deg]" />
                                  <span className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">{reason}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-100 mb-2">Sumber Verifikasi</h4>
                            <div className="space-y-1">
                              {scanResult.sources.map((source, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-[11px] text-[#1877f2] dark:text-blue-400">
                                  <ExternalLink className="w-3 h-3" />{source}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="flex gap-2 pt-2 border-t border-gray-100 dark:border-[#2a2a4a]">
                            <motion.button whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 px-3 py-2 rounded-lg ig-gradient text-white text-[11px] font-medium">
                              <Share2 className="w-3 h-3" />Bagikan
                            </motion.button>
                            <motion.button whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-[#1e1e3a] text-gray-600 dark:text-gray-400 text-[11px] border border-gray-200 dark:border-[#2a2a4a]">
                              <Copy className="w-3 h-3" />Salin Hasil
                            </motion.button>
                            <motion.button whileTap={{ scale: 0.95 }} onClick={() => { setScanResult(null); setInputText(""); }}
                              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-[#1e1e3a] text-gray-600 dark:text-gray-400 text-[11px] border border-gray-200 dark:border-[#2a2a4a] ml-auto"
                            >
                              Pindai Lagi
                            </motion.button>
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>

            {!scanResult && !isScanning && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-50 dark:bg-[#1e1e3a] flex items-center justify-center">
                  <Shield className="w-8 h-8 text-gray-300 dark:text-gray-600" />
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-600">Masukkan konten dan tap <strong>Mulai Pindai</strong> untuk mengecek</p>
              </motion.div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
