import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manap App - Platform Video Pembelajaran Terstruktur & Premium",
  description: "Bimbel & kursus online premium bebas iklan. Kuasai keahlian IT, Coding, Desain, dan Bisnis lewat video pembelajaran sistematis dan kuis interaktif.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-brand-dark-950 scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-dark-950 text-slate-100 selection:bg-brand-orange-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
