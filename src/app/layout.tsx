import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HoaxShield AI - Deteksi Berita Hoaks dengan Kecerdasan Buatan",
  description:
    "Lindungi diri Anda dari berita hoaks yang beredar di media sosial. Teknologi AI canggih mendeteksi, menganalisis, dan melacak penyebaran informasi palsu secara real-time.",
  keywords: [
    "HoaxShield",
    "deteksi hoaks",
    "AI",
    "deepfake",
    "fact check",
    "berita palsu",
    "early warning",
    "blockchain",
  ],
  authors: [{ name: "HoaxShield AI Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
