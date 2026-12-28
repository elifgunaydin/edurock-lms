import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "../../public/assets/css/style.css";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import InitScripts from "../components/InitScripts";
import Preloader from "../components/Preloader";
import AppInsights from "../components/AppInsights"; // <-- 1. EKLENEN SATIR: BİLEŞENİ IMPORT ETTİK

// Build ederken sorun çıkmasın diye
export const dynamic = 'force-dynamic';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Edurock - Online Eğitim Platformu",
  description: "Learn Something new & Build Your Career From Anywhere In The World",
  icons: {
    icon: "/assets/images/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" 
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning={true} 
    >
      <head>
        <link rel="stylesheet" href="/assets/css/icofont.min.css" />
        <link rel="stylesheet" href="/assets/css/popup.css" />
        <link rel="stylesheet" href="/assets/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/css/video-modal.css" />
        <link rel="stylesheet" href="/assets/css/aos.css" />
      </head>

      <body className="min-h-full flex flex-col bg-bodyBg dark:bg-bodyBg-dark text-contentColor dark:text-contentColor-dark" suppressHydrationWarning={true}>
        
        <AppInsights /> {/* <-- 2. EKLENEN SATIR: İZLEME ARACI ARKA PLANDA ÇALIŞMAYA BAŞLIYOR */}
        
        <Preloader /> 
        
        <Navbar />
        
        <div className="flex-grow">
          {children}
        </div>
        
        <Footer />

        <InitScripts />

        <Script src="/assets/js/swiper-bundle.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/isotope.pkgd.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/accordion.js" strategy="lazyOnload" />
        <Script src="/assets/js/chart.js" strategy="lazyOnload" />
        <Script src="/assets/js/count.js" strategy="lazyOnload" />
        <Script src="/assets/js/countdown.js" strategy="lazyOnload" />
        <Script src="/assets/js/counterup.js" strategy="lazyOnload" />
        <Script src="/assets/js/dropdown.js" strategy="lazyOnload" />
        <Script src="/assets/js/filter.js" strategy="lazyOnload" />
        <Script src="/assets/js/mobileMenu.js" strategy="lazyOnload" />
        <Script src="/assets/js/modal.js" strategy="lazyOnload" />
        <Script src="/assets/js/popup.js" strategy="lazyOnload" />
        <Script src="/assets/js/scrollUp.js" strategy="lazyOnload" />
        <Script src="/assets/js/slider.js" strategy="lazyOnload" />
        <Script src="/assets/js/smoothScroll.js" strategy="lazyOnload" />
        <Script src="/assets/js/stickyHeader.js" strategy="lazyOnload" />
        <Script src="/assets/js/tabs.js" strategy="lazyOnload" />
        <Script src="/assets/js/theme.js" strategy="lazyOnload" />
        <Script src="/assets/js/videoModal.js" strategy="lazyOnload" />
        <Script src="/assets/js/vanilla-tilt.js" strategy="lazyOnload" />
        <Script src="/assets/js/aos.js" strategy="lazyOnload" />
        <Script src="/assets/js/main.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}