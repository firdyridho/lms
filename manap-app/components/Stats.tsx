"use client";

import { CheckCircle2, Play, Users, Star } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      icon: <Play className="h-6 w-6 text-brand-orange-500" />,
      value: "500+",
      label: "Video Materi Pembelajaran",
    },
    {
      icon: <Users className="h-6 w-6 text-brand-orange-500" />,
      value: "10K+",
      label: "Siswa Aktif Terdaftar",
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-brand-orange-500" />,
      value: "98%",
      label: "Tingkat Kelulusan Kuis",
    },
    {
      icon: <Star className="h-6 w-6 text-brand-orange-500 fill-brand-orange-500" />,
      value: "4.9/5",
      label: "Rating Kepuasan Belajar",
    },
  ];

  return (
    <section className="relative bg-brand-dark-950 border-y border-slate-900 py-12 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="reveal-element flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 p-4 rounded-xl hover:bg-slate-900/30 transition-all duration-300 border border-transparent hover:border-slate-800/50"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="p-3 bg-brand-orange-500/10 rounded-2xl shadow-inner border border-brand-orange-500/20">
                {stat.icon}
              </div>
              <div>
                <h3 className="text-3xl font-extrabold text-white tracking-tight leading-none mb-1">
                  {stat.value}
                </h3>
                <p className="text-sm font-medium text-slate-400">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
