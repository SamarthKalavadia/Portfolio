import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/footer/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Samarth — Developer & Computer Science Engineering Student",
  description:
    "Portfolio of Samarth, a developer building modern mobile applications, websites, and interactive digital experiences.",
  keywords: [
    "Samarth",
    "Samarth Kalavadia",
    "Computer Science Engineer",
    "Flutter Developer",
    "AutoShare",
    "Next.js Developer",
    "Firebase",
    "Creative Developer",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Samarth Kalavadia" }],
  creator: "Samarth Kalavadia",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://samarth.dev",
    title: "Samarth — Developer & Computer Science Engineering Student",
    description:
      "Portfolio of Samarth, a developer building modern mobile applications, websites, and interactive digital experiences.",
    siteName: "Samarth Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samarth — Developer & Computer Science Engineering Student",
    description:
      "Portfolio of Samarth, a developer building modern mobile applications, websites, and interactive digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="bg-background text-foreground font-sans selection:bg-accent-cyan/20 selection:text-white antialiased">
        {/* Film grain noise overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Custom magnetic desktop cursor */}
        <CustomCursor />

        {/* Smooth scroll provider integrating Lenis & GSAP ScrollTrigger */}
        <SmoothScroll>
          <Navbar />
          <main className="relative z-10 flex flex-col min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
