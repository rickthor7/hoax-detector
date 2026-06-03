"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  GitBranch,
  MapPin,
  Users,
  TrendingUp,
  Clock,
  Share2,
  AlertTriangle,
} from "lucide-react";

interface SpreadNode {
  id: string;
  x: number;
  y: number;
  label: string;
  type: "source" | "amplifier" | "spread" | "target";
  size: number;
  shares: number;
}

interface SpreadLink {
  from: string;
  to: string;
  strength: number;
}

const nodes: SpreadNode[] = [
  { id: "src1", x: 50, y: 50, label: "Akun Sumber", type: "source", size: 28, shares: 1 },
  { id: "amp1", x: 28, y: 30, label: "Influencer A", type: "amplifier", size: 22, shares: 4500 },
  { id: "amp2", x: 72, y: 28, label: "Grup WA", type: "amplifier", size: 22, shares: 3200 },
  { id: "sp1", x: 15, y: 55, label: "User B", type: "spread", size: 14, shares: 340 },
  { id: "sp2", x: 22, y: 72, label: "User C", type: "spread", size: 14, shares: 280 },
  { id: "sp3", x: 38, y: 25, label: "User D", type: "spread", size: 14, shares: 190 },
  { id: "sp4", x: 65, y: 18, label: "Akun Bot", type: "spread", size: 14, shares: 8900 },
  { id: "sp5", x: 85, y: 45, label: "User E", type: "spread", size: 14, shares: 120 },
  { id: "sp6", x: 80, y: 65, label: "User F", type: "spread", size: 14, shares: 95 },
  { id: "t1", x: 8, y: 80, label: "Komunitas 1", type: "target", size: 18, shares: 1200 },
  { id: "t2", x: 90, y: 78, label: "Komunitas 2", type: "target", size: 18, shares: 890 },
  { id: "t3", x: 50, y: 85, label: "Media Online", type: "target", size: 18, shares: 5600 },
];

const links: SpreadLink[] = [
  { from: "src1", to: "amp1", strength: 0.9 },
  { from: "src1", to: "amp2", strength: 0.8 },
  { from: "src1", to: "sp4", strength: 0.7 },
  { from: "amp1", to: "sp1", strength: 0.6 },
  { from: "amp1", to: "sp2", strength: 0.5 },
  { from: "amp1", to: "sp3", strength: 0.4 },
  { from: "amp2", to: "sp5", strength: 0.6 },
  { from: "amp2", to: "sp6", strength: 0.5 },
  { from: "sp4", to: "sp5", strength: 0.3 },
  { from: "sp1", to: "t1", strength: 0.7 },
  { from: "sp2", to: "t1", strength: 0.5 },
  { from: "sp5", to: "t2", strength: 0.6 },
  { from: "sp6", to: "t2", strength: 0.4 },
  { from: "sp4", to: "t3", strength: 0.8 },
  { from: "sp2", to: "t3", strength: 0.4 },
  { from: "t3", to: "t2", strength: 0.3 },
];

const timelineData = [
  { time: "08:00", shares: 12, label: "Sumber pertama" },
  { time: "09:30", shares: 150, label: "Influencer share" },
  { time: "10:15", shares: 1200, label: "Grup WA viral" },
  { time: "11:00", shares: 4500, label: "Bot amplifikasi" },
  { time: "12:30", shares: 12000, label: "Media pick up" },
  { time: "14:00", shares: 28000, label: "Viral penuh" },
  { time: "15:30", shares: 45000, label: "Peak spread" },
];

export default function SpreadTrackerSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const flowOffsetRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const nodeMap = new Map(nodes.map((n) => [n.id, n]));

    const draw = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      flowOffsetRef.current += 0.02;

      // Draw links
      links.forEach((link) => {
        const from = nodeMap.get(link.from);
        const to = nodeMap.get(link.to);
        if (!from || !to) return;

        const x1 = (from.x / 100) * rect.width;
        const y1 = (from.y / 100) * rect.height;
        const x2 = (to.x / 100) * rect.width;
        const y2 = (to.y / 100) * rect.height;

        // Base line
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(6, 182, 212, ${0.1 * link.strength})`;
        ctx.lineWidth = link.strength * 2;
        ctx.stroke();

        // Animated flow
        const flowPos = (flowOffsetRef.current * link.strength) % 1;
        const fx = x1 + (x2 - x1) * flowPos;
        const fy = y1 + (y2 - y1) * flowPos;
        ctx.beginPath();
        ctx.arc(fx, fy, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${0.6 * link.strength})`;
        ctx.fill();
      });

      // Draw nodes
      nodes.forEach((node) => {
        const x = (node.x / 100) * rect.width;
        const y = (node.y / 100) * rect.height;

        // Glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, node.size * 2);
        const color =
          node.type === "source"
            ? "244, 63, 94"
            : node.type === "amplifier"
            ? "245, 158, 11"
            : node.type === "spread"
            ? "6, 182, 212"
            : "16, 185, 129";
        gradient.addColorStop(0, `rgba(${color}, 0.3)`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        ctx.beginPath();
        ctx.arc(x, y, node.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Node circle
        ctx.beginPath();
        ctx.arc(x, y, node.size / 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, 0.8)`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${color}, 0.4)`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Pulse for source
        if (node.type === "source") {
          const pulseSize = node.size / 2 + Math.sin(flowOffsetRef.current * 3) * 5;
          ctx.beginPath();
          ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${color}, ${0.3 + Math.sin(flowOffsetRef.current * 3) * 0.2})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <section id="spread-tracker" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-medium mb-4">
            <GitBranch className="w-3 h-3" />
            LACAK PENYEBARAN
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Visualisasi{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-rose-400 bg-clip-text text-transparent">
              Jaringan Hoaks
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Lacak sumber, node amplifikasi, dan pola penyebaran informasi palsu
            secara real-time dengan visualisasi jaringan interaktif.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Network visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-2xl bg-card border border-border overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                <span className="text-sm font-medium">Live Network Graph</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-400" /> Sumber
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> Amplifier
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" /> Penyebar
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Target
                </span>
              </div>
            </div>
            <div className="relative" style={{ height: "400px" }}>
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </motion.div>

          {/* Stats and timeline */}
          <div className="space-y-4">
            {/* Key metrics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-4 rounded-2xl bg-card border border-border"
            >
              <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-400" />
                Metrik Penyebaran
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Users, label: "Jangkauan", value: "45K+", color: "text-cyan-400" },
                  { icon: Share2, label: "Share", value: "12.8K", color: "text-amber-400" },
                  { icon: TrendingUp, label: "Growth", value: "+340%", color: "text-rose-400" },
                  { icon: Clock, label: "Waktu Viral", value: "4.5 jam", color: "text-emerald-400" },
                ].map((stat) => (
                  <div key={stat.label} className="p-3 rounded-xl bg-black/20">
                    <stat.icon className={`w-4 h-4 ${stat.color} mb-2`} />
                    <div className={`text-lg font-bold ${stat.color}`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-4 rounded-2xl bg-card border border-border"
            >
              <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                Timeline Penyebaran
              </h3>
              <div className="space-y-3">
                {timelineData.map((item, i) => (
                  <motion.div
                    key={item.time}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <div className="text-xs font-mono text-gray-600 w-12 shrink-0">
                      {item.time}
                    </div>
                    <div className="flex-1">
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${(item.shares / 45000) * 100}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className={`h-full rounded-full ${
                            i >= 4
                              ? "bg-rose-400"
                              : i >= 2
                              ? "bg-amber-400"
                              : "bg-cyan-400"
                          }`}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 w-8 shrink-0 text-right">
                      {item.shares >= 1000
                        ? `${(item.shares / 1000).toFixed(1)}K`
                        : item.shares}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Alert */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-4 rounded-2xl bg-rose-400/5 border border-rose-400/20"
            >
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span className="text-sm font-medium text-rose-400">Peringatan</span>
              </div>
              <p className="text-xs text-gray-400">
                Akun bot terdeteksi sebagai amplifier utama. 73% penyebaran berasal dari
                akun otomatis. Sumber asli telah diidentifikasi.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
