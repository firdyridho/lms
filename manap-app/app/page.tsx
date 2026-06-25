"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Comparison from "@/components/Comparison";
import VideoDemo from "@/components/VideoDemo";
import StickyFeatures from "@/components/StickyFeatures";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Home() {
  // Activate scroll animations
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col bg-brand-dark-950 text-slate-100 font-sans antialiased">
      {/* Header Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main className="flex-1">
        {/* Hero Banner */}
        <Hero />
        
        {/* Metrik & Statistik */}
        <Stats />
        
        {/* Perbandingan Belajar */}
        <Comparison />
        
        {/* Demo Video Materi */}
        <VideoDemo />
        
        {/* Detail Fitur Sticky */}
        <StickyFeatures />
        
        {/* Harga & Paket Belajar */}
        <Pricing />
        
        {/* Dinding Testimoni */}
        <Testimonials />
        
        {/* Pertanyaan FAQ */}
        <FAQ />
      </main>

      {/* Footer Navigasi */}
      <Footer />
    </div>
  );
}
