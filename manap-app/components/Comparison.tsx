"use client";

import { X, Check, ArrowRight } from "lucide-react";

export default function Comparison() {
  const badPoints = [
    "Materi tersebar acak-acakan di internet",
    "Kualitas video buram & penjelasan membingungkan",
    "Tidak ada ujian/kuis untuk mengukur pemahaman",
    "Bingung harus bertanya ke siapa saat error/bingung",
    "Kehilangan motivasi dan akhirnya menyerah di tengah jalan",
  ];

  const goodPoints = [
    "Kurikulum tersusun rapi dari tingkat pemula hingga mahir",
    "Video kualitas HD bersih dengan visual penjelasan terstruktur",
    "Latihan kuis interaktif di setiap akhir modul video",
    "Forum diskusi aktif & siaga dibimbing oleh tutor langsung",
    "Sertifikat kelulusan resmi untuk menunjang karir profesional",
  ];

  return (
    <section id="perbandingan" className="py-24 bg-brand-dark-950 border-t border-slate-900 overflow-hidden relative">
      {/* Light glow behind right card */}
      <div className="absolute top-1/2 right-[10%] w-[350px] h-[350px] bg-brand-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="reveal-element text-base font-semibold tracking-wider text-brand-orange-500 uppercase mb-3">
            Mengapa Manap App?
          </h2>
          <p className="reveal-element reveal-delay-100 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Metode Belajar Terstruktur yang Menghemat Waktumu
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Card: Without Platform */}
          <div className="reveal-element bg-slate-950/40 border border-red-500/10 rounded-2xl p-8 backdrop-blur-md hover:border-red-500/25 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-red-950/50 border border-red-500/20 text-xs font-bold text-red-400 mb-6">
                BELAJAR AUTODIDAK / ACAK
              </div>
              <h3 className="text-2xl font-bold text-slate-100 mb-2">Tanpa Manap App</h3>
              <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                Menghabiskan waktu berhari-hari mencari modul yang terputus-putus tanpa arah belajar yang jelas.
              </p>
              
              <ul className="space-y-4">
                {badPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-0.5 rounded-full bg-red-950/80 border border-red-500/30 text-red-500 mt-0.5 flex-shrink-0">
                      <X className="h-4 w-4" />
                    </div>
                    <span className="text-sm text-slate-300 leading-normal">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-900/50 flex items-center gap-2 text-sm font-semibold text-red-400">
              <span>Progres Belajar Lambat & Frustrasi</span>
            </div>
          </div>

          {/* Card: With Platform */}
          <div className="reveal-element reveal-delay-100 bg-slate-900/40 border border-brand-orange-500/25 rounded-2xl p-8 backdrop-blur-md hover:border-brand-orange-500/50 transition-all duration-300 flex flex-col justify-between shadow-[0_0_30px_-5px_rgba(249,115,22,0.15)] relative">
            {/* Glowing border glow indicator */}
            <div className="absolute -top-[1px] -left-[1px] -right-[1px] h-[2px] bg-gradient-to-r from-transparent via-brand-orange-500/40 to-transparent" />

            <div>
              <div className="inline-block px-3 py-1 rounded-md bg-brand-orange-500/20 border border-brand-orange-500/30 text-xs font-bold text-brand-orange-500 mb-6">
                BELAJAR TERARAH & PREMIUM
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Dengan Manap App</h3>
              <p className="text-sm text-slate-300 mb-8 leading-relaxed">
                Kurikulum terstandarisasi industri yang memandu Anda langkah-demi-langkah hingga benar-benar paham.
              </p>

              <ul className="space-y-4">
                {goodPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="p-0.5 rounded-full bg-brand-orange-500/20 border border-brand-orange-500/30 text-brand-orange-500 mt-0.5 flex-shrink-0">
                      <Check className="h-4 w-4" />
                    </div>
                    <span className="text-sm text-slate-200 leading-normal font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-900/50 flex items-center justify-between text-sm font-semibold text-brand-orange-500">
              <span className="flex items-center gap-1.5">
                Hemat Waktu & Garansi Paham
              </span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
