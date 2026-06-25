"use client";

import { Play, Shield, GraduationCap, Users } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-36 overflow-hidden bg-brand-dark-950">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Tagline */}
          <div className="reveal-element inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 border border-slate-800 backdrop-blur-md text-xs font-semibold text-brand-orange-500 mb-6 shadow-inner">
            <GraduationCap className="h-4 w-4" />
            <span>Platform Belajar Mandiri #1 di Indonesia</span>
          </div>

          {/* Main Title */}
          <h1 className="reveal-element reveal-delay-100 max-w-4xl text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Kuasai Keahlian Baru Melalui{" "}
            <span className="bg-gradient-to-r from-brand-orange-500 via-orange-500 to-amber-400 bg-clip-text text-transparent text-glow">
              Video Terstruktur
            </span>
          </h1>

          {/* Subtext */}
          <p className="reveal-element reveal-delay-200 max-w-2xl text-base sm:text-lg md:text-xl text-slate-400 leading-relaxed mb-10">
            Akses ratusan video pembelajaran premium bebas iklan yang disusun secara sistematis oleh praktisi industri. Belajar kapan saja, uji pemahaman dengan kuis, dan miliki sertifikat keahlianmu.
          </p>

          {/* Action Buttons */}
          <div className="reveal-element reveal-delay-300 flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto">
            <a
              href="#pricing"
              className="orange-glow-btn bg-gradient-to-r from-brand-orange-500 to-orange-600 hover:from-brand-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-4 rounded-xl text-base shadow-[0_0_30px_0px_rgba(249,115,22,0.4)] transition-all duration-300 text-center"
            >
              Mulai Belajar Sekarang
            </a>
            <a
              href="#demo"
              className="bg-slate-900/80 border border-slate-800 hover:border-brand-orange-500/50 hover:bg-slate-900 text-slate-200 hover:text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-300 text-center flex items-center justify-center gap-2"
            >
              <Play className="h-5 w-5 text-brand-orange-500 fill-brand-orange-500" />
              Tonton Demo Kelas
            </a>
          </div>

          {/* Video Player Dashboard Mockup */}
          <div className="reveal-element reveal-delay-400 w-full max-w-5xl mx-auto rounded-2xl border border-slate-800 bg-slate-950/60 p-2 backdrop-blur-md shadow-2xl relative">
            {/* Glowing border accent */}
            <div className="absolute -inset-[1px] bg-gradient-to-tr from-brand-orange-500/20 via-transparent to-amber-500/10 rounded-2xl pointer-events-none" />

            <div className="bg-brand-dark-900 rounded-xl overflow-hidden aspect-video relative flex flex-col shadow-inner">
              {/* Fake UI Bar */}
              <div className="bg-slate-950/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="text-xs text-slate-500 font-mono">Modul 4: Cara Kerja Flexbox & Grid CSS</div>
                <div className="w-12" />
              </div>

              {/* Fake Video Screen */}
              <div className="flex-1 bg-slate-950 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                {/* Decorative screen mesh */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

                {/* Cover graphic */}
                <div className="absolute inset-0 bg-gradient-to-b from-brand-dark-950/20 via-brand-dark-950/40 to-brand-dark-950/80" />

                {/* Big Glowing Play Button */}
                <div className="relative z-10 w-20 h-20 bg-brand-orange-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(249,115,22,0.6)] group-hover:scale-110 group-hover:bg-orange-600 transition-all duration-300 animate-pulse-glow">
                  <Play className="h-8 w-8 text-white fill-white ml-1" />
                </div>

                {/* Floating tags */}
                <div className="absolute bottom-6 left-6 z-10 flex gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-semibold text-slate-200 backdrop-blur-sm">
                    1080p Ultra HD
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-brand-orange-500/20 border border-brand-orange-500/30 text-xs font-semibold text-brand-orange-500 backdrop-blur-sm">
                    Tanya Jawab Aktif
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Widget: Students Active */}
            <div className="absolute -bottom-8 -left-4 md:-left-8 bg-slate-900/95 border border-slate-800 p-4 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-3 animate-float max-w-xs">
              <div className="p-3 bg-brand-orange-500/20 rounded-xl text-brand-orange-500">
                <Users className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white">10,482+ Siswa</h4>
                <p className="text-xs text-slate-400">Sedang belajar hari ini</p>
              </div>
            </div>

            {/* Floating Widget: Quality Shield */}
            <div className="absolute -top-6 -right-4 md:-right-8 bg-slate-900/95 border border-slate-800 p-4 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-3 animate-float [animation-delay:3s] max-w-xs">
              <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-500">
                <Shield className="h-6 w-6" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white">Akses Selamanya</h4>
                <p className="text-xs text-slate-400">Sekali beli, bebas update</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
