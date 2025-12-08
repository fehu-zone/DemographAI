import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackgroundCanvas } from "@/components/layout/BackgroundCanvas";

// 1. Font ayarları (Aynen koruduk)
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

// 2. Metadata Ayarları (Global Vizyon)
export const metadata: Metadata = {
  title: {
    default: "DemographAI", // Ana sayfada görünecek başlık
    template: "%s | DemographAI", // Alt sayfalarda örn: "Analiz | DemographAI" olacak
  },
  description: "AI-Powered Real-Time Population Analysis & Insights.", // Global açıklama
  keywords: ["population", "ai", "analysis", "nüfus", "analiz", "worldometer"], // Hem TR hem ENG kelimeler
  icons: {
    icon: "/assets/logo and favicon/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 3. Şimdilik 'en' olarak sabitliyoruz. İlerde buraya {lang} değişkeni gelecek.
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.className} antialiased bg-brand-dark text-white selection:bg-brand-cyan/30`}>
        <Providers>
          <BackgroundCanvas />
          <Header />
          <main className="min-h-screen relative z-10">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}