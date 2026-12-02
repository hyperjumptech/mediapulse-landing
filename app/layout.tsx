import type { Metadata } from "next";
import { Geist, Geist_Mono, Urbanist } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mediapulse.hyperjump.tech"),
  title: "MediaPulse by Hyperjump | Newsletter for Executives.",
  description:
    "Get a personalized newsletter that learns what matters to you, aiming to land in your inbox daily with only the most relevant news that impacts your business.",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "MediaPulse by Hyperjump | Newsletter for Executives.",
    description:
      "Get a personalized newsletter that learns what matters to you, aiming to land in your inbox daily with only the most relevant news that impacts your business.",
    images: [{ url: "/images/key-features/banner.svg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${urbanist.variable} antialiased relative min-h-screen -mt-16`}
      >
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
