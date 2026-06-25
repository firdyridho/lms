"use client";

import { useState, useEffect, useRef } from "react";
import { BookOpen, HelpCircle, MessageSquare, Edit3 } from "lucide-react";

export default function StickyFeatures() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Materi Terstruktur & Berjenjang",
      description: "Video pembelajaran kami disusun berurutan secara sistematis agar Anda tidak bingung. Setiap modul dibangun berdasarkan pemahaman dari modul sebelumnya, meniadakan 'learning gap' yang biasa dialami saat belajar autodidak.",
      bullets: [
        "Kurikulum disetujui ahli industri",
        "Tersedia dari tingkat basic hingga advanced",
        "Studi kasus nyata pada setiap modul",
      ],
    },
    {
      icon: <HelpCircle className="h-6 w-6" />,
      title: "Kuis Instan Pengukur Pemahaman",
      description: "Uji daya ingat dan pemahaman Anda secara langsung. Begitu video selesai diputar, kuis interaktif otomatis tersedia untuk membantu mengunci konsep yang baru saja Anda pelajari di memori jangka panjang.",
      bullets: [
        "Soal pilihan ganda interaktif",
        "Pembahasan lengkap setelah kuis dikerjakan",
        "Minimal skor untuk lanjut ke bab berikutnya",
      ],
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Forum Diskusi Siaga Tutor",
      description: "Jangan biarkan diri Anda bingung terlalu lama. Setiap video dilengkapi kolom tanya jawab aktif tempat Anda bisa berdiskusi langsung dengan tutor kelas serta sesama siswa yang mempelajari materi yang sama.",
      bullets: [
        "Respons tutor kurang dari 24 jam",
        "Bisa melampirkan screenshot kode atau desain",
        "Komunitas belajar yang suportif dan aktif",
      ],
    },
    {
      icon: <Edit3 className="h-6 w-6" />,
      title: "Catatan Belajar Integratif",
      description: "Buat catatan penting langsung di dalam dashboard video player tanpa perlu membuka aplikasi note eksternal. Simpan resume belajar Anda per modul dan unduh sebagai file PDF kapan saja.",
      bullets: [
        "Note taking otomatis tercatat menit videonya",
        "Export ringkasan catatan ke format PDF",
        "Kembali ke menit video tertentu dengan satu klik catatan",
      ],
    },
  ];

  return (
    <section id="fitur" className="py-24 bg-brand-dark-950 border-t border-slate-900 overflow-hidden relative">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left Column: Sticky Title & Description */}
          <div className="lg:w-5/12 lg:sticky lg:top-32 text-left">
            <h2 className="reveal-element text-base font-semibold tracking-wider text-brand-orange-500 uppercase mb-3">
              Fitur Utama
            </h2>
            <h3 className="reveal-element reveal-delay-100 text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Pengalaman Belajar Paling Efektif & Menyenangkan
            </h3>
            <p className="reveal-element reveal-delay-200 text-slate-400 leading-relaxed mb-10">
              Kami merancang setiap detail fitur untuk membantu Anda tetap fokus, memahami materi lebih dalam, dan menyelesaikan kelas dengan hasil nyata.
            </p>

            {/* Steps indicator */}
            <div className="reveal-element reveal-delay-300 space-y-4 hidden lg:block">
              {features.map((feature, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFeature(idx)}
                  className={`flex items-center gap-4 text-left w-full p-4 rounded-xl border transition-all duration-300 ${
                    activeFeature === idx
                      ? "bg-slate-900/60 border-brand-orange-500/30 text-white shadow-md shadow-brand-orange-500/5"
                      : "bg-transparent border-transparent text-slate-500 hover:text-slate-300"
                  }`}
                >
                  <span
                    className={`text-sm font-bold font-mono px-3 py-1.5 rounded-lg transition-colors ${
                      activeFeature === idx
                        ? "bg-brand-orange-500 text-white"
                        : "bg-slate-900 text-slate-500"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-bold text-sm">{feature.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Active Card Display (Interactive) */}
          <div className="lg:w-7/12 w-full text-left">
            {/* Mobile View: List of all cards */}
            <div className="block lg:hidden space-y-8">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 backdrop-blur-md"
                >
                  <div className="p-3 bg-brand-orange-500/10 border border-brand-orange-500/20 text-brand-orange-500 rounded-xl inline-block mb-4">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">
                    0{idx + 1}. {feature.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {feature.description}
                  </p>
                  <ul className="space-y-2.5">
                    {feature.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange-500" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Desktop View: Card details based on selection */}
            <div className="hidden lg:block bg-slate-900/40 border border-slate-800 rounded-3xl p-10 backdrop-blur-md shadow-2xl relative min-h-[460px] flex flex-col justify-between">
              {/* Top border orange glow segment */}
              <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-brand-orange-500/30 to-transparent" />

              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="p-4 bg-brand-orange-500/10 border border-brand-orange-500/20 text-brand-orange-500 rounded-2xl shadow-inner">
                    {features[activeFeature].icon}
                  </div>
                  <span className="text-sm font-bold font-mono text-slate-500">
                    MODUL FITUR 0{activeFeature + 1}
                  </span>
                </div>

                <h4 className="text-2xl font-extrabold text-white mb-4">
                  {features[activeFeature].title}
                </h4>
                
                <p className="text-slate-300 leading-relaxed text-base mb-8">
                  {features[activeFeature].description}
                </p>
              </div>

              <div>
                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
                  Keuntungan Utama:
                </h5>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {features[activeFeature].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm font-medium text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-brand-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.6)]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
