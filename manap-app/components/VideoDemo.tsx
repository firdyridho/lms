"use client";

import { useState } from "react";
import { Play, FileText, Award, Eye, Clock, User2 } from "lucide-react";

interface Lesson {
  title: string;
  duration: string;
  isUnlocked: boolean;
}

interface CourseDemo {
  id: string;
  category: string;
  title: string;
  tutor: string;
  tutorTitle: string;
  description: string;
  duration: string;
  modulesCount: number;
  previewUrl: string; // we can use mock layout colors
  lessons: Lesson[];
}

export default function VideoDemo() {
  const demos: CourseDemo[] = [
    {
      id: "frontend",
      category: "Frontend Web",
      title: "Mastering React & Next.js: Dari Nol Sampai Siap Kerja",
      tutor: "Rian Hendrawan",
      tutorTitle: "Lead Frontend Engineer at TechCorp",
      description: "Pelajari fundamental React, state management modern, routing App Router di Next.js, hingga optimasi performa rendering untuk SEO.",
      duration: "12 Jam Materi",
      modulesCount: 8,
      previewUrl: "bg-gradient-to-tr from-slate-900 via-orange-950/40 to-slate-900",
      lessons: [
        { title: "Pengenalan Ekosistem React & Next.js", duration: "12:15", isUnlocked: true },
        { title: "Cara Kerja Server Component vs Client Component", duration: "18:40", isUnlocked: true },
        { title: "Optimasi State dan Hooks (useState & useEffect)", duration: "25:30", isUnlocked: false },
        { title: "Routing Dinamis dengan Next.js App Router", duration: "22:10", isUnlocked: false },
        { title: "Deployment ke Vercel & Optimasi SEO", duration: "15:45", isUnlocked: false },
      ],
    },
    {
      id: "uiux",
      category: "UI/UX Design",
      title: "Figma UI/UX Masterclass: Mendesain App Modern",
      tutor: "Amanda Safira",
      tutorTitle: "Senior Product Designer",
      description: "Kuasai Figma dari dasar, autolayout v5, variable tokens, prototyping interaktif, hingga teknik serah terima (handoff) desain ke developer.",
      duration: "8.5 Jam Materi",
      modulesCount: 6,
      previewUrl: "bg-gradient-to-tr from-slate-900 via-amber-950/40 to-slate-900",
      lessons: [
        { title: "Memahami Desain Grid & Sistem Layout", duration: "15:20", isUnlocked: true },
        { title: "Mendesain Komponen dengan Auto Layout", duration: "24:10", isUnlocked: true },
        { title: "Memanfaatkan Variables untuk Light/Dark Mode", duration: "19:35", isUnlocked: false },
        { title: "Advanced Prototyping & Smart Animate", duration: "32:15", isUnlocked: false },
        { title: "Handoff Desain dan Kolaborasi Developer", duration: "11:50", isUnlocked: false },
      ],
    },
    {
      id: "marketing",
      category: "Digital Marketing",
      title: "Optimasi SEO & Copywriting Untuk Penjualan Tinggi",
      tutor: "Fadhil R.",
      tutorTitle: "Founder & SEO Strategist",
      description: "Formula menulis copy yang menjual di landing page, optimasi SEO on-page & off-page, riset keyword bervolume tinggi, serta tracking analytics.",
      duration: "10 Jam Materi",
      modulesCount: 7,
      previewUrl: "bg-gradient-to-tr from-slate-900 via-orange-900/30 to-slate-900",
      lessons: [
        { title: "Prinsip Dasar Copywriting yang Menjual", duration: "14:30", isUnlocked: true },
        { title: "Riset Keyword untuk Target Market Indonesia", duration: "21:05", isUnlocked: true },
        { title: "Optimasi SEO On-Page pada Landing Page", duration: "18:50", isUnlocked: false },
        { title: "Membangun Backlink Berkualitas (Off-Page)", duration: "27:15", isUnlocked: false },
        { title: "Menganalisis Performa Website dengan GA4", duration: "16:20", isUnlocked: false },
      ],
    },
    {
      id: "python",
      category: "Python Programming",
      title: "Python Dasar & Analisis Data untuk Pemula",
      tutor: "Budi Santoso",
      tutorTitle: "Data Scientist at GlobalData",
      description: "Belajar sintaksis dasar Python, struktur data (list, dict), manipulasi data menggunakan Pandas, hingga membuat grafik analitik dengan Seaborn.",
      duration: "14 Jam Materi",
      modulesCount: 9,
      previewUrl: "bg-gradient-to-tr from-slate-900 via-yellow-950/30 to-slate-900",
      lessons: [
        { title: "Instalasi Lingkungan & Syntax Python", duration: "11:40", isUnlocked: true },
        { title: "Struktur Data & Kontrol Alur (Looping, If-Else)", duration: "22:15", isUnlocked: true },
        { title: "Manipulasi Tabel Menggunakan Pandas", duration: "28:50", isUnlocked: false },
        { title: "Visualisasi Data dengan Matplotlib & Seaborn", duration: "25:10", isUnlocked: false },
        { title: "Studi Kasus: Membersihkan Data Kotor", duration: "20:30", isUnlocked: false },
      ],
    },
  ];

  const [activeTab, setActiveTab] = useState<string>("frontend");
  const activeDemo = demos.find((d) => d.id === activeTab) || demos[0];

  return (
    <section id="demo" className="py-24 bg-brand-dark-900 overflow-hidden relative border-t border-slate-900">
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="reveal-element text-base font-semibold tracking-wider text-brand-orange-500 uppercase mb-3">
            Cuplikan Materi
          </h2>
          <p className="reveal-element reveal-delay-100 text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Pilih Bidang Ilmu, Mulai Jelajahi Kelasnya
          </p>
          <p className="reveal-element reveal-delay-200 text-slate-400">
            Berikut adalah modul materi terstruktur kami. Coba tonton video pertama di setiap kelas secara gratis.
          </p>
        </div>

        {/* Categories Tabs Selector */}
        <div className="reveal-element flex flex-wrap justify-center gap-3 mb-12">
          {demos.map((demo) => (
            <button
              key={demo.id}
              onClick={() => setActiveTab(demo.id)}
              className={`px-6 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === demo.id
                  ? "bg-gradient-to-r from-brand-orange-500 to-orange-600 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                  : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850"
              }`}
            >
              {demo.category}
            </button>
          ))}
        </div>

        {/* Video Player + Chapters Grid */}
        <div className="reveal-element reveal-delay-100 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Side: Mock Video Player */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-xl relative">
            <div>
              {/* Simulated Screen */}
              <div className={`aspect-video rounded-xl ${activeDemo.previewUrl} border border-slate-850 flex items-center justify-center relative overflow-hidden group cursor-pointer`}>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                {/* Big Play Icon */}
                <div className="w-16 h-16 bg-brand-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Play className="h-6 w-6 fill-white ml-0.5" />
                </div>

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-md flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  <span>Free Preview</span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="mt-6 text-left">
                <h3 className="text-xl font-bold text-white mb-2 leading-snug">{activeDemo.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">{activeDemo.description}</p>
              </div>
            </div>

            {/* Tutor Details */}
            <div className="flex items-center gap-3 pt-5 border-t border-slate-900">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                <User2 className="h-6 w-6 text-slate-400" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white">{activeDemo.tutor}</h4>
                <p className="text-xs text-slate-400">{activeDemo.tutorTitle}</p>
              </div>
            </div>
          </div>

          {/* Right Side: Chapter List */}
          <div className="lg:col-span-5 flex flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-6 shadow-xl text-left">
            <div className="flex items-center justify-between pb-4 border-b border-slate-900 mb-5">
              <div>
                <h4 className="text-base font-bold text-slate-200">Daftar Modul</h4>
                <p className="text-xs text-slate-400">{activeDemo.duration} • {activeDemo.modulesCount} Bab</p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-brand-orange-500">
                <Award className="h-3.5 w-3.5" />
                <span>Sertifikat</span>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 space-y-3 overflow-y-auto max-h-[360px] pr-2">
              {activeDemo.lessons.map((lesson, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 ${
                    lesson.isUnlocked
                      ? "bg-slate-900/60 border-slate-850 hover:bg-slate-900 hover:border-brand-orange-500/30 cursor-pointer"
                      : "bg-slate-950/20 border-slate-950/40 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {lesson.isUnlocked ? (
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                        <Play className="h-4 w-4 fill-emerald-500/20" />
                      </div>
                    ) : (
                      <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-850 text-slate-500">
                        <FileText className="h-4 w-4" />
                      </div>
                    )}
                    <div>
                      <h5 className="text-xs font-bold text-slate-400">BAGIAN 0{idx + 1}</h5>
                      <p className="text-sm font-semibold text-slate-200">{lesson.title}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{lesson.duration}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA for full access */}
            <a
              href="#pricing"
              className="mt-6 w-full text-center bg-slate-900 border border-slate-800 hover:border-brand-orange-500 text-slate-200 hover:text-white font-semibold py-3 px-4 rounded-xl text-sm transition-all duration-300"
            >
              Akses Semua Modul Kelas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
