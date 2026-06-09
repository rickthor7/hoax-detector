"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  Shield,
  ShieldAlert,
  ShieldCheck,
  X,
  CheckCircle,
  Eye,
  EyeOff,
  Instagram,
  Bell,
  MessageSquare,
  Info,
  AlertTriangle,
  ExternalLink,
  Share2,
  Volume2,
  VolumeX,
  Loader2,
  Sun,
  Moon,
} from "lucide-react";

/* ─── Types ─── */

interface PostData {
  id: number;
  username: string;
  avatar: string;
  avatarColor: string;
  image: string;
  caption: string;
  likes: string;
  comments: string;
  time: string;
  isHoax: boolean;
  hoaxReason?: string;
  hoaxConfidence?: number;
  hoaxType?: string;
  correctInfo?: string;
  verified?: boolean;
}

/* ─── Data ─── */

const posts: PostData[] = [
  {
    id: 1, username: "info_bantuan_nasional", avatar: "IB", avatarColor: "bg-red-500",
    image: "/feed/post1.png",
    caption: "🚨 URGENT! Pemerintah bagi bantuan Rp 50 JUTA per keluarga! Daftar sekarang di bit.ly/bantuan50juta sebelum ditutup! Share ke keluarga kamu! 🇮🇩💰",
    likes: "12.489", comments: "3.201", time: "2 jam",
    isHoax: true, hoaxReason: "Tidak ada program bantuan resmi senilai Rp 50 juta. Link mengarah ke phishing. Pola urgency & ajakan share massal adalah ciri khas hoaks.",
    hoaxConfidence: 97, hoaxType: "Penipuan",
    correctInfo: "Pemerintah tidak memiliki program bantuan senilai Rp 50 juta per keluarga. Informasi bantuan resmi hanya tersedia di website pemerintah (.go.id). Jangan klik link mencurigakan.",
  },
  {
    id: 2, username: "dewi_traveler", avatar: "DT", avatarColor: "bg-pink-500",
    image: "/feed/post2.png",
    caption: "Sunset di Tanah Lot nggak pernah ngecewain 🌅✨ Bali memang selalu punya cara buat bikin kangen. #Bali #TanahLot #Travelgram #Wanderlust",
    likes: "1.842", comments: "89", time: "4 jam",
    isHoax: false, verified: true,
  },
  {
    id: 3, username: "berita_terkini_id", avatar: "BT", avatarColor: "bg-blue-600",
    image: "/feed/post3.png",
    caption: "BREAKING: Menteri Kesehatan umumkan obat baru yang bisa menyembuhkan SEMUA penyakit dalam 1 hari! 🏥💊 Langsung saja ke apotek terdekat!",
    likes: "8.932", comments: "2.456", time: "3 jam",
    isHoax: true, hoaxReason: "Klaim menyembuhkan semua penyakit dalam 1 hari mustahil secara medis. Tidak ada persetujuan BPOM. Akun bukan sumber resmi Kemenkes.",
    hoaxConfidence: 99, hoaxType: "Misinformasi Kesehatan",
    correctInfo: "Tidak ada obat yang bisa menyembuhkan semua penyakit dalam 1 hari. Informasi kesehatan resmi hanya dari Kemenkes (kemenkes.go.id) dan BPOM. Selalu konsultasi ke dokter.",
  },
  {
    id: 4, username: "healthy_life_id", avatar: "HL", avatarColor: "bg-green-500",
    image: "/feed/post4.png",
    caption: "Suplemen herbal ini bisa gantiin vaksin loh! 🌿 100% alami, sudah dipakai jutaan orang. DM untuk pemesanan. #Herbal #NaturalHealing #AntiVaksin",
    likes: "5.621", comments: "1.089", time: "5 jam",
    isHoax: true, hoaxReason: "Tidak ada suplemen herbal yang terbukti secara ilmiah menggantikan vaksin. Klaim ini berbahaya dan menyesatkan. Produk belum terdaftar BPOM.",
    hoaxConfidence: 95, hoaxType: "Misinformasi Kesehatan",
    correctInfo: "Vaksin telah terbukti aman dan efektif melalui uji klinis. Tidak ada suplemen herbal yang bisa menggantikan vaksin. Pastikan vaksinasi tetap dilakukan sesuai jadwal.",
  },
  {
    id: 5, username: "politik_observers", avatar: "PO", avatarColor: "bg-yellow-600",
    image: "/feed/post5.png",
    caption: "WASPADA! Tercatat 10 juta suara palsu di pilkada kemarin! Saksi melihat langsung kotak suara dimasukkan dari mobil! Ini kecurangan MASIF! 🗳️⚠️",
    likes: "15.321", comments: "4.887", time: "1 jam",
    isHoax: true, hoaxReason: "Tidak ada bukti terverifikasi dari KPU atau Bawaslu tentang 10 juta suara palsu. Klaim tanpa sumber kredibel.",
    hoaxConfidence: 92, hoaxType: "Disinformasi Politik",
    correctInfo: "KPU dan Bawaslu tidak menemukan adanya 10 juta suara palsu. Hasil pemilu resmi hanya bisa dilihat di website KPU (kpu.go.id). Jangan menyebarkan klaim tanpa bukti.",
  },
  {
    id: 6, username: "resep_nenek", avatar: "RN", avatarColor: "bg-amber-600",
    image: "/feed/post6.png",
    caption: "Resep jamu kunyit asam nenek, segar dan menyehatkan! 🍋 Bahan sederhana, buat sendiri di rumah ya. #Jamu #Sehat #Tradisional",
    likes: "3.421", comments: "234", time: "6 jam",
    isHoax: false,
  },
  {
    id: 7, username: "meong_lovers", avatar: "ML", avatarColor: "bg-purple-500",
    image: "/feed/post7.png",
    caption: "Kucing rumahan kami yang paling suka nongkrong di jendela 🐱 Makin besar makin gemesh! #CatsOfInstagram #KucingLucu",
    likes: "2.109", comments: "156", time: "7 jam",
    isHoax: false,
  },
  {
    id: 8, username: "viral_news_id", avatar: "VN", avatarColor: "bg-red-600",
    image: "/feed/post8.png",
    caption: "GEMPAR! AI buatan Indonesia bisa prediksi nomor togel dengan akurasi 99%! 🤖💰 Download aplikasinya sekarang dan jadi miliarder! #AIPrediksi #Togel",
    likes: "22.781", comments: "6.543", time: "30 menit",
    isHoax: true, hoaxReason: "Tidak mungkin AI memprediksi nomor togel (bersifat acak). Ini modus penipuan baru memanfaatkan tren AI. Aplikasi mengandung malware.",
    hoaxConfidence: 99, hoaxType: "Penipuan Digital",
    correctInfo: "Nomor togel bersifat acak dan tidak bisa diprediksi oleh siapapun termasuk AI. Aplikasi yang mengklaim bisa prediksi togel adalah penipuan. Hindari download aplikasi dari sumber tidak jelas.",
  },
  {
    id: 9, username: "kopihitam.id", avatar: "KH", avatarColor: "bg-stone-600",
    image: "/feed/post9.png",
    caption: "Morning ritual: kopi susu + croissant 🥐☕ Kenapa sih pagi tanpa kopi rasanya ada yang kurang? #CoffeeTime #MorningVibes",
    likes: "956", comments: "42", time: "8 jam",
    isHoax: false,
  },
  {
    id: 10, username: "pemerintah_update", avatar: "PU", avatarColor: "bg-blue-700",
    image: "/feed/post10.png",
    caption: "Pemerintah resmi umumkan semua PNS akan dipotong gaji 50% mulai bulan depan untuk pembangunan ibukota baru. Segera lapor ke atasan! 🏛️📉",
    likes: "18.234", comments: "7.891", time: "45 menit",
    isHoax: true, hoaxReason: "Tidak ada kebijakan pemotongan gaji PNS 50%. Akun bukan akun resmi pemerintah. Tidak ada pengumuman dari BKN atau KemenPANRB.",
    hoaxConfidence: 94, hoaxType: "Disinformasi Pemerintah",
    correctInfo: "Tidak ada kebijakan pemotongan gaji PNS sebesar 50%. Informasi resmi tentang kepegawaian hanya dari BKN (bkn.go.id) dan KemenPANRB. Cek selalu kebenaran informasi melalui kanal resmi.",
  },
];

const stories = [
  { username: "Ceritamu", avatar: "+", color: "bg-blue-500", isYou: true },
  { username: "kompascom", avatar: "K", color: "bg-red-600", verified: true },
  { username: "detikcom", avatar: "D", color: "bg-blue-700", verified: true },
  { username: "info_bantuan", avatar: "IB", color: "bg-red-500" },
  { username: "berita_tkini", avatar: "BT", color: "bg-blue-600" },
  { username: "healthy_id", avatar: "HL", color: "bg-green-500" },
  { username: "politik_obs", avatar: "PO", color: "bg-yellow-600" },
  { username: "viral_news", avatar: "VN", color: "bg-red-600" },
];

/* ─── Component ─── */

interface HoaxNotification {
  id: string;
  postId: number;
  username: string;
  hoaxType: string;
  confidence: number;
}

/* ─── Intersection Observer wrapper for hoax posts ─── */
function HoaxPostObserver({
  post,
  guardActive,
  onVisible,
  children,
}: {
  post: PostData;
  guardActive: boolean;
  onVisible: (post: PostData) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const notifiedRef = useRef(false);

  useEffect(() => {
    notifiedRef.current = false;

    if (!guardActive || !post.isHoax) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !notifiedRef.current) {
          notifiedRef.current = true;
          onVisible(post);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [guardActive, post, onVisible]);

  return <div ref={ref}>{children}</div>;
}

export default function FeedPage() {
  const [guardActive, setGuardActive] = useState(false);
  const [showGuardPanel, setShowGuardPanel] = useState(false);
  const [expandedPost, setExpandedPost] = useState<number | null>(null);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<number>>(new Set());
  const [notifications, setNotifications] = useState<HoaxNotification[]>([]);
  const [selectedHoax, setSelectedHoax] = useState<PostData | null>(null);
  const [ttsLoading, setTtsLoading] = useState(false);
  const [ttsPlaying, setTtsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { theme, setTheme } = useTheme();
  const [themeMounted, setThemeMounted] = useState(false);

  useEffect(() => {
    setThemeMounted(true);
  }, []);

  const shareToWhatsApp = (post: PostData) => {
    const siteUrl = typeof window !== "undefined" ? window.location.origin : "";
    const imageUrl = `${siteUrl}${post.image}`;
    const text = [
      `🛡️ *HoaxShield AI - Peringatan Hoaks*`,
      ``,
      `⚠️ *${post.hoaxType || "Hoaks Terdeteksi"}*`,
      `Akun: @${post.username}`,
      `Tingkat Kepercayaan: ${post.hoaxConfidence}%`,
      ``,
      `📝 *Isi Postingan:*`,
      `${post.caption}`,
      ``,
      `❌ *Mengapa ini hoaks?*`,
      `${post.hoaxReason || "-"}`,
      ``,
      `✅ *Informasi yang Benar:*`,
      `${post.correctInfo || "-"}`,
      ``,
      `📸 Foto: ${imageUrl}`,
      ``,
      `— Dibagikan dari HoaxShield AI`,
    ].join("\n");
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank");
  };

  const speakHoaxDetail = async (post: PostData) => {
    // If already playing, stop
    if (ttsPlaying && audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setTtsPlaying(false);
      return;
    }

    // Build text for TTS (max 1024 chars)
    const textParts = [
      `Peringatan hoaks dari akun ${post.username}.`,
      `Jenis hoaks: ${post.hoaxType}. Tingkat kepercayaan ${post.hoaxConfidence} persen.`,
      `Isi postingan: ${post.caption}`,
      `Mengapa ini hoaks? ${post.hoaxReason}`,
      `Informasi yang benar: ${post.correctInfo}`,
    ];
    let fullText = textParts.join(" ");
    if (fullText.length > 1020) {
      fullText = fullText.substring(0, 1020);
    }

    setTtsLoading(true);
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: fullText, voice: "tongtong", speed: 0.9 }),
      });

      if (!res.ok) throw new Error("TTS failed");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audioRef.current = audio;

      audio.onended = () => {
        setTtsPlaying(false);
        audioRef.current = null;
        URL.revokeObjectURL(url);
      };
      audio.onerror = () => {
        setTtsPlaying(false);
        audioRef.current = null;
        URL.revokeObjectURL(url);
      };

      await audio.play();
      setTtsPlaying(true);
    } catch (err) {
      console.error("TTS Error:", err);
    } finally {
      setTtsLoading(false);
    }
  };

  const stopTTS = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setTtsPlaying(false);
  };

  const onHoaxVisible = useCallback((post: PostData) => {
    const notifId = `notif-${post.id}-${Date.now()}`;
    setNotifications((prev) => [
      ...prev,
      {
        id: notifId,
        postId: post.id,
        username: post.username,
        hoaxType: post.hoaxType || "Hoaks",
        confidence: post.hoaxConfidence || 90,
      },
    ]);
    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notifId));
    }, 4000);
  }, []);

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleLike = (id: number) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const hoaxCount = posts.filter((p) => p.isHoax).length;
  const safeCount = posts.filter((p) => !p.isHoax).length;

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a1a]">
      <div className="pb-20">
        {/* Instagram Top Bar */}
        <div className="sticky top-0 z-40 bg-white dark:bg-[#0a0a1a] border-b border-gray-200 dark:border-[#2a2a4a]">
          <div className="max-w-lg mx-auto px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Instagram className="w-6 h-6 text-gray-900 dark:text-gray-100" />
              <span className="text-xl font-bold text-gray-900 dark:text-gray-100" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}>Instagram</span>
            </div>
            <div className="flex items-center gap-4">
              {themeMounted && (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="p-1"
                  aria-label="Toggle dark mode"
                >
                  {theme === "dark" ? (
                    <Sun className="w-5 h-5 text-gray-100" />
                  ) : (
                    <Moon className="w-5 h-5 text-gray-900" />
                  )}
                </motion.button>
              )}
              <button className="p-1 relative">
                <Bell className="w-6 h-6 text-gray-900 dark:text-gray-100" />
                {guardActive && hoaxCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {hoaxCount}
                  </span>
                )}
              </button>
              <button className="p-1">
                <MessageSquare className="w-6 h-6 text-gray-900 dark:text-gray-100" />
              </button>
            </div>
          </div>
        </div>

        {/* Hoax Notification Banner */}
        <AnimatePresence>
          {guardActive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="overflow-hidden"
            >
              <div className="max-w-lg mx-auto px-4 py-2">
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 rounded-xl px-3 py-2.5 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-red-700 dark:text-red-400">
                      {hoaxCount} Hoaks Terdeteksi!
                    </p>
                    <p className="text-[10px] text-red-600/70 dark:text-red-400/60">
                      HoaxGuard menemukan {hoaxCount} postingan hoaks dari {posts.length} postingan di feed kamu
                    </p>
                  </div>
                  <div className="shrink-0">
                    <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                      <span className="text-xs font-black text-red-600 dark:text-red-400">{hoaxCount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="max-w-lg mx-auto">
          {/* Stories Row */}
          <div className="px-4 py-3 border-b border-gray-100 dark:border-[#1e1e3a]">
            <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-1 px-1">
              {stories.map((story, i) => (
                <div key={i} className="flex flex-col items-center gap-1 shrink-0">
                  <div className={`w-16 h-16 rounded-full p-[2px] ${story.isYou ? "bg-gray-200 dark:bg-[#2a2a4a]" : "story-ring"}`}>
                    <div className="w-full h-full rounded-full bg-white dark:bg-[#141428] p-[2px] flex items-center justify-center">
                      <div className={`w-full h-full rounded-full ${story.color} flex items-center justify-center`}>
                        {story.isYou ? (
                          <span className="text-2xl text-white font-light">+</span>
                        ) : (
                          <span className="text-sm font-bold text-white">{story.avatar}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-600 dark:text-gray-400 w-16 text-center truncate">{story.username}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Posts Feed */}
          <div className="divide-y divide-gray-100 dark:divide-[#1e1e3a]">
            {posts.map((post) => {
              const isLiked = likedPosts.has(post.id);
              const isBookmarked = bookmarkedPosts.has(post.id);
              const showWarning = guardActive && post.isHoax;
              const isExpanded = expandedPost === post.id;

              const article = (
                <article className="relative">
                  {/* Post Header */}
                  <div className="flex items-center justify-between px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="relative">
                        <div className={`w-8 h-8 rounded-full ${post.avatarColor} flex items-center justify-center`}>
                          <span className="text-[10px] font-bold text-white">{post.avatar}</span>
                        </div>
                        {guardActive && post.isHoax && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 border-2 border-white dark:border-[#0a0a1a] flex items-center justify-center">
                            <ShieldAlert className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                        {guardActive && !post.isHoax && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-green-500 border-2 border-white dark:border-[#0a0a1a] flex items-center justify-center">
                            <ShieldCheck className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">{post.username}</span>
                          {post.verified && (
                            <div className="w-3.5 h-3.5 rounded-full bg-[#1877f2] flex items-center justify-center">
                              <CheckCircle className="w-2.5 h-2.5 text-white" />
                            </div>
                          )}
                        </div>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500">{post.time} yang lalu</span>
                      </div>
                    </div>
                    <button className="p-1">
                      <MoreHorizontal className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    </button>
                  </div>

                  {/* Post Image */}
                  <div className="relative aspect-[3/4] bg-gray-100 dark:bg-[#1e1e3a] overflow-hidden">
                    <Image src={post.image} alt="Post" fill className="object-cover" priority={post.id <= 3} />

                    {/* Hoax badge - small indicator */}
                    {showWarning && (
                      <div className="absolute top-3 left-3 z-10">
                        <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="bg-red-500/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1.5 shadow-lg cursor-pointer" onClick={() => setSelectedHoax(post)}>
                          <ShieldAlert className="w-3.5 h-3.5 text-white" />
                          <span className="text-[11px] font-bold text-white">{post.hoaxType}</span>
                          <span className="text-[10px] font-bold text-white/80">{post.hoaxConfidence}%</span>
                        </motion.div>
                      </div>
                    )}

                    {/* Safe badge */}
                    {guardActive && !post.isHoax && (
                      <div className="absolute bottom-3 right-3 z-10">
                        <div className="bg-green-500/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-lg">
                          <ShieldCheck className="w-3.5 h-3.5 text-white" />
                          <span className="text-[11px] font-semibold text-white">Aman</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Post Actions */}
                  <div className="px-4 pt-2.5 pb-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-4">
                        <motion.button whileTap={{ scale: 1.3 }} onClick={() => toggleLike(post.id)} className="p-0.5">
                          <Heart className={`w-6 h-6 transition-colors ${isLiked ? "text-red-500 fill-red-500" : "text-gray-900 dark:text-gray-100"}`} />
                        </motion.button>
                        <button className="p-0.5">
                          <MessageCircle className="w-6 h-6 text-gray-900 dark:text-gray-100" />
                        </button>
                        {showWarning ? (
                          <motion.button whileTap={{ scale: 0.9 }} onClick={() => shareToWhatsApp(post)} className="p-0.5" title="Bagikan ke WhatsApp">
                            <Share2 className="w-5 h-5 text-[#25D366]" />
                          </motion.button>
                        ) : (
                          <button className="p-0.5">
                            <Send className="w-5 h-5 text-gray-900 dark:text-gray-100" />
                          </button>
                        )}
                      </div>
                      <motion.button whileTap={{ scale: 1.2 }} onClick={() => toggleBookmark(post.id)} className="p-0.5">
                        <Bookmark className={`w-6 h-6 transition-colors ${isBookmarked ? "text-gray-900 dark:text-gray-100 fill-current" : "text-gray-900 dark:text-gray-100"}`} />
                      </motion.button>
                    </div>

                    <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 mb-1">{post.likes} suka</p>

                    <p className="text-xs text-gray-900 dark:text-gray-100 leading-relaxed">
                      <span className="font-semibold mr-1">{post.username}</span>
                      {post.caption}
                    </p>

                    <button onClick={() => setExpandedPost(isExpanded ? null : post.id)} className="text-[11px] text-gray-400 dark:text-gray-500 mt-1 block">
                      Lihat semua {post.comments} komentar
                    </button>

                    {/* Expandable comments */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="mt-2 space-y-2 pb-1">
                            <div className="flex items-start gap-2">
                              <div className="w-5 h-5 rounded-full bg-gray-300 dark:bg-[#2a2a4a] shrink-0 flex items-center justify-center">
                                <span className="text-[8px] font-bold text-white">U</span>
                              </div>
                              <p className="text-[11px] text-gray-700 dark:text-gray-300">
                                <span className="font-semibold mr-1">user123</span>
                                {post.isHoax ? "Ini beneran ya? Kok ragu rasanya..." : "Wah keren banget! 🔥"}
                              </p>
                            </div>
                            <div className="flex items-start gap-2">
                              <div className="w-5 h-5 rounded-full bg-pink-400 shrink-0 flex items-center justify-center">
                                <span className="text-[8px] font-bold text-white">S</span>
                              </div>
                              <p className="text-[11px] text-gray-700 dark:text-gray-300">
                                <span className="font-semibold mr-1">sari_m</span>
                                {post.isHoax ? "Udah gw cek, itu hoaks guys jangan percaya" : "Setuju banget! 👍"}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Guard status tag */}
                    {guardActive && (
                      <div className="mt-2 flex items-center gap-1.5">
                        {post.isHoax ? (
                          <>
                            <button onClick={() => setSelectedHoax(post)} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-surface border border-red-custom hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors cursor-pointer">
                              <ShieldAlert className="w-3 h-3 text-red-custom" />
                              <span className="text-[10px] font-semibold text-red-custom">Hoaks {post.hoaxConfidence}%</span>
                            </button>
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={() => speakHoaxDetail(post)}
                              disabled={ttsLoading}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/30 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors cursor-pointer"
                              title="Dengarkan (aksesibilitas)"
                            >
                              {ttsLoading && selectedHoax?.id === post.id ? (
                                <Loader2 className="w-3 h-3 text-blue-500 animate-spin" />
                              ) : ttsPlaying && selectedHoax?.id === post.id ? (
                                <VolumeX className="w-3 h-3 text-blue-500" />
                              ) : (
                                <Volume2 className="w-3 h-3 text-blue-500" />
                              )}
                              <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">Audio</span>
                            </motion.button>
                          </>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-surface border border-green-custom">
                            <ShieldCheck className="w-3 h-3 text-green-custom" />
                            <span className="text-[10px] font-semibold text-green-custom">Terverifikasi</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );

              // Wrap hoax posts with intersection observer for notification
              if (post.isHoax) {
                return (
                  <HoaxPostObserver key={post.id} post={post} guardActive={guardActive} onVisible={onHoaxVisible}>
                    {article}
                  </HoaxPostObserver>
                );
              }
              return article;
            })}
          </div>

          {/* End of feed */}
          <div className="py-8 text-center">
            <Shield className="w-8 h-8 mx-auto mb-2 text-gray-200 dark:text-gray-700" />
            <p className="text-xs text-gray-400 dark:text-gray-600">Kamu sudah melihat semua postingan</p>
          </div>
        </div>
      </div>

      {/* ── Push Notifications ── */}
      <div className="fixed top-14 left-4 right-4 z-[60] flex flex-col items-center gap-2 pointer-events-none">
        <AnimatePresence>
          {notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ y: -80, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -80, opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="w-full max-w-sm pointer-events-auto"
            >
              <div
                className="bg-white dark:bg-[#1e1e3a] rounded-2xl shadow-2xl border border-gray-200 dark:border-[#2a2a4a] p-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2a2a4a] transition-colors active:scale-[0.98]"
                onClick={() => {
                  const hoaxPost = posts.find((p) => p.id === notif.postId);
                  if (hoaxPost) {
                    setSelectedHoax(hoaxPost);
                    dismissNotification(notif.id);
                  }
                }}
              >
                <div className="w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-red-500 dark:text-red-400">Hoaks Terdeteksi!</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold">{notif.confidence}%</span>
                  </div>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5">
                    <span className="font-semibold">@{notif.username}</span> — {notif.hoaxType}
                  </p>
                  <p className="text-[9px] text-[#1877f2] dark:text-blue-400 mt-0.5 font-medium">Tap untuk detail</p>
                </div>
                <div className="p-1 shrink-0">
                  <Info className="w-3.5 h-3.5 text-[#1877f2] dark:text-blue-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ── Hoax Detail Popup ── */}
      <AnimatePresence>
        {selectedHoax && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm"
              onClick={() => { stopTTS(); setSelectedHoax(null); }}
            />
            {/* Popup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 50 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-[80] max-w-md mx-auto"
            >
              <div className="bg-white dark:bg-[#1e1e3a] rounded-3xl shadow-2xl border border-gray-200 dark:border-[#2a2a4a] overflow-hidden">
                {/* Header */}
                <div className="bg-red-500 px-5 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                        <ShieldAlert className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">Hoaks Terdeteksi!</h3>
                        <p className="text-[11px] text-red-100">{selectedHoax.hoaxType}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {/* TTS Audio Button */}
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => speakHoaxDetail(selectedHoax)}
                        disabled={ttsLoading}
                        className={`p-2 rounded-xl transition-colors ${
                          ttsPlaying
                            ? "bg-white/30"
                            : "bg-white/20 hover:bg-white/30"
                        }`}
                        title={ttsPlaying ? "Hentikan audio" : "Dengarkan detail (aksesibilitas)"}
                      >
                        {ttsLoading ? (
                          <Loader2 className="w-4 h-4 text-white animate-spin" />
                        ) : ttsPlaying ? (
                          <VolumeX className="w-4 h-4 text-white" />
                        ) : (
                          <Volume2 className="w-4 h-4 text-white" />
                        )}
                      </motion.button>
                      <button
                        onClick={() => {
                          stopTTS();
                          setSelectedHoax(null);
                        }}
                        className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 transition-colors"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Confidence bar */}
                <div className="px-5 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">Tingkat Kepercayaan</span>
                    <span className="text-sm font-black text-red-500">{selectedHoax.hoaxConfidence}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-[#2a2a4a] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedHoax.hoaxConfidence}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full bg-red-500 rounded-full"
                    />
                  </div>
                </div>

                {/* Source */}
                <div className="px-5 pt-4">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-6 h-6 rounded-full ${selectedHoax.avatarColor} flex items-center justify-center`}>
                      <span className="text-[8px] font-bold text-white">{selectedHoax.avatar}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">@{selectedHoax.username}</span>
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2">{selectedHoax.caption}</p>
                </div>

                {/* Why hoax */}
                <div className="px-5 pt-4">
                  <div className="bg-red-50 dark:bg-red-900/15 border border-red-200 dark:border-red-800/30 rounded-2xl p-3.5">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <span className="text-xs font-bold text-red-700 dark:text-red-400">Mengapa ini hoaks?</span>
                    </div>
                    <p className="text-[11px] text-red-600/80 dark:text-red-300/70 leading-relaxed">{selectedHoax.hoaxReason}</p>
                  </div>
                </div>

                {/* Correct info */}
                <div className="px-5 pt-3 pb-5">
                  <div className="bg-green-50 dark:bg-green-900/15 border border-green-200 dark:border-green-800/30 rounded-2xl p-3.5">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                      <span className="text-xs font-bold text-green-700 dark:text-green-400">Informasi yang Benar</span>
                    </div>
                    <p className="text-[11px] text-green-600/80 dark:text-green-300/70 leading-relaxed">{selectedHoax.correctInfo}</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 pb-4 flex gap-2">
                  <button
                    onClick={() => { stopTTS(); setSelectedHoax(null); }}
                    className="flex-1 py-2.5 rounded-xl bg-gray-100 dark:bg-[#2a2a4a] text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#3a3a5a] transition-colors"
                  >
                    Tutup
                  </button>
                  <button
                    onClick={() => shareToWhatsApp(selectedHoax)}
                    className="flex-1 py-2.5 rounded-xl bg-[#25D366] text-xs font-semibold text-white hover:bg-[#1da851] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Bagikan
                  </button>
                  <button
                    onClick={() => setSelectedHoax(null)}
                    className="flex-1 py-2.5 rounded-xl bg-[#1877f2] text-xs font-semibold text-white hover:bg-[#1565c0] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Laporkan
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Floating HoaxGuard Bubble & Panel ── */}
      <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-2">
        {/* Guard Panel - appears above the bubble */}
        <AnimatePresence>
          {showGuardPanel && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="w-64 bg-white dark:bg-[#141428] rounded-2xl shadow-2xl border border-gray-200 dark:border-[#2a2a4a] overflow-hidden"
            >
              {/* Panel header */}
              <div className="p-3 border-b border-gray-100 dark:border-[#2a2a4a]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl ig-gradient flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">HoaxGuard</h3>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Pelindung berita hoaks real-time</p>
                  </div>
                  <button onClick={() => setShowGuardPanel(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-[#1e1e3a] transition-colors">
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Toggle */}
              <div className="p-3">
                <button
                  onClick={() => setGuardActive(!guardActive)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    guardActive
                      ? "bg-[#1877f2]/10 dark:bg-[#1877f2]/15 border-2 border-[#1877f2]/30"
                      : "bg-gray-50 dark:bg-[#1e1e3a] border-2 border-gray-200 dark:border-[#2a2a4a]"
                  }`}
                >
                  <motion.div
                    animate={{ rotate: guardActive ? 0 : 180, scale: guardActive ? 1.1 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${guardActive ? "ig-gradient" : "bg-gray-200 dark:bg-[#2a2a4a]"}`}
                  >
                    {guardActive ? <ShieldCheck className="w-5 h-5 text-white" /> : <ShieldAlert className="w-5 h-5 text-gray-400 dark:text-gray-500" />}
                  </motion.div>
                  <div className="flex-1 text-left">
                    <p className={`text-sm font-bold ${guardActive ? "text-[#1877f2] dark:text-blue-400" : "text-gray-900 dark:text-gray-100"}`}>
                      {guardActive ? "HoaxGuard Aktif" : "HoaxGuard Nonaktif"}
                    </p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">
                      {guardActive ? "Mendeteksi hoaks secara real-time" : "Tap untuk mengaktifkan perlindungan"}
                    </p>
                  </div>
                  <div className={`w-10 h-6 rounded-full p-0.5 transition-colors ${guardActive ? "bg-[#1877f2]" : "bg-gray-300 dark:bg-[#2a2a4a]"}`}>
                    <motion.div
                      animate={{ x: guardActive ? 16 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                    />
                  </div>
                </button>
              </div>

              {/* Stats */}
              {guardActive && (
                <div className="px-3 pb-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-red-surface border border-red-custom rounded-xl p-2.5 text-center">
                      <p className="text-lg font-bold text-red-custom">{hoaxCount}</p>
                      <p className="text-[10px] text-red-custom/70 font-medium">Hoaks Terdeteksi</p>
                    </div>
                    <div className="bg-green-surface border border-green-custom rounded-xl p-2.5 text-center">
                      <p className="text-lg font-bold text-green-custom">{safeCount}</p>
                      <p className="text-[10px] text-green-custom/70 font-medium">Aman / Terverifikasi</p>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 text-center mt-2">
                    Memindai {posts.length} postingan di feed kamu
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bubble FAB */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => setShowGuardPanel(!showGuardPanel)}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 relative ${
            guardActive
              ? "ig-gradient shadow-purple-500/40"
              : "bg-white dark:bg-[#141428] border-2 border-gray-200 dark:border-[#2a2a4a] shadow-lg"
          }`}
        >
          {guardActive ? (
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}>
              <ShieldCheck className="w-5 h-5 text-white" />
            </motion.div>
          ) : (
            <Shield className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          )}
          {guardActive && (
            <motion.div
              className="absolute inset-0 rounded-full ig-gradient"
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </motion.button>
      </div>

      {/* Guard active banner */}
      <AnimatePresence>
        {guardActive && (
          <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }} className="fixed top-0 left-0 right-0 z-30">
            <div className="mx-4 mt-1">
              <div className="max-w-lg mx-auto bg-[#1877f2]/90 dark:bg-[#1877f2]/80 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg">
                <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
                  <Shield className="w-4 h-4 text-white" />
                </motion.div>
                <span className="text-xs font-semibold text-white flex-1">HoaxGuard sedang melindungi feed kamu</span>
                <Eye className="w-4 h-4 text-white/70" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Guard inactive hint */}
      <AnimatePresence>
        {!guardActive && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 1 }} className="fixed bottom-20 left-0 right-0 z-30 pointer-events-none">
            <div className="mx-4">
              <div className="max-w-lg mx-auto flex items-center justify-center gap-2 py-2">
                <EyeOff className="w-3.5 h-3.5 text-gray-400 dark:text-gray-600" />
                <span className="text-[11px] text-gray-400 dark:text-gray-600">
                  HoaxGuard nonaktif — tap tombol <Shield className="w-3 h-3 inline mx-0.5" /> untuk mengaktifkan
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
