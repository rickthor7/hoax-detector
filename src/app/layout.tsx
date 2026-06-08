import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import BottomNav from "@/components/BottomNav";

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
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "HoaxShield",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#1877f2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1877f2" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="HoaxShield" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
          <BottomNav />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
