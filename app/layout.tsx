import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingWA from "./components/FloatingWA";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jamu Karya Jaya - Premium dan Alami",
  description: "Jamu premium dengan bahan alami tanpa pengawet. Rasakan kualitas terbaik dari tradisi herbal Indonesia.",
  keywords: ["Jamu", "Herbal", "Tradisional", "Alami", "Kesehatan", "Produk Lokal"],
  authors: [{ name: "Jamu Karya Jaya" }],
  openGraph: {
    title: "Jamu Karya Jaya",
    description: "Produk jamu alami dengan cita rasa tradisional untuk kesehatan keluarga.",
    url: "https://jamukaryajaya.example.com",
    siteName: "Jamu Karya Jaya",
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: "/icon-jamu.ico",
    shortcut: "/icon-jamu.ico",
    apple: "/icon-jamu.ico",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="icon" href="/icon-jamu.ico?v=2" type="image/x-icon" />
        <link rel="shortcut icon" href="/icon-jamu.ico?v=2" />
        <link rel="apple-touch-icon" href="/icon-jamu.ico?v=2" />
        <meta name="theme-color" content="#b45309" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#fffaf5] text-[#1f1f1f] relative`}>
        {children}
        <FloatingWA />
      </body>
    </html>
  );
}
