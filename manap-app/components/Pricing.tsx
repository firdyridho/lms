"use client";

import { useState } from "react";
import { Check, HelpCircle } from "lucide-react";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      description: "Untuk yang baru ingin memulai eksplorasi materi dasar.",
      priceMonthly: 99000,
      priceYearly: 79000,
      features: [
        "Akses ke 100+ Video Materi Dasar",
        "Kuis latihan dasar",
        "Akses Forum Diskusi Publik",
        "Kompatibel di Mobile & Desktop",
      ],
      isPopular: false,
      ctaText: "Mulai Akses Starter",
    },
    {
      name: "Pro",
      description: "Paket lengkap untuk kuasai keahlian hingga siap kerja.",
      priceMonthly: 199000,
      priceYearly: 159000,
      features: [
        "Akses ke Semua 500+ Video Pembelajaran",
        "Kuis & Evaluasi Lengkap Tiap Bab",
        "Source Code & Aset Pendukung Materi",
        "Forum Tanya Jawab Eksklusif dengan Tutor",
        "E-Sertifikat Kelulusan Resmi",
        "Akses Selamanya (Life-time update)",
      ],
      isPopular: true,
      ctaText: "Dapatkan Akses Pro",
    },
    {
      name: "Master",
      description: "Bimbingan intensif portofolio untuk akselerasi karir.",
      priceMonthly: 399000,
      priceYearly: 319000,
      features: [
        "Semua fitur Paket Pro",
        "1-on-1 Review Portofolio & Tugas Mingguan",
        "Prioritas Utama Tanya Jawab Tutor",
        "Grup VIP Diskusi Karir & Lowongan Kerja",
        "Konsultasi Persiapan Interview Kerja",
      ],
      isPopular: false,
      ctaText: "Daftar Mentoring Master",
    },
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="pricing" className="py-24 bg-brand-dark-900 border-t border-slate-900 overflow-hidden relative">
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-brand-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="reveal-element text-base font-semibold tracking-wider text-brand-orange-500 uppercase mb-3">
            Paket Belajar
          </h2>
          <p className="reveal-element reveal-delay-100 text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Investasi Terbaik untuk Masa Depan Karirmu
          </p>
          <p className="reveal-element reveal-delay-200 text-slate-400">
            Pilih paket belajar yang sesuai dengan ritme belajarmu. Dapatkan diskon 20% untuk pembayaran tahunan.
          </p>

          {/* Toggle Billing Selector */}
          <div className="reveal-element reveal-delay-300 mt-10 inline-flex items-center gap-3 bg-slate-950/80 border border-slate-800 p-1.5 rounded-full backdrop-blur-sm">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                !isYearly ? "bg-slate-900 text-white border border-slate-800" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Bayar Bulanan
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                isYearly ? "bg-slate-900 text-white border border-slate-800" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span>Bayar Tahunan</span>
              <span className="bg-brand-orange-500/20 border border-brand-orange-500/30 text-brand-orange-500 text-[10px] font-bold px-2 py-0.5 rounded-md">
                Hemat 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`reveal-element bg-slate-950/50 border rounded-3xl p-8 backdrop-blur-md transition-all duration-300 flex flex-col justify-between relative ${
                plan.isPopular
                  ? "border-brand-orange-500/40 shadow-[0_0_40px_rgba(249,115,22,0.15)] hover:border-brand-orange-500 lg:-translate-y-4"
                  : "border-slate-850 hover:border-slate-800"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-orange-500 to-orange-600 text-white text-[11px] font-extrabold tracking-wider uppercase px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]">
                  Paling Populer
                </div>
              )}

              <div>
                <h4 className="text-xl font-bold text-slate-100 mb-2 text-left">{plan.name}</h4>
                <p className="text-sm text-slate-450 text-left mb-6 leading-relaxed">{plan.description}</p>

                {/* Price Display */}
                <div className="text-left mb-8 flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">
                    {formatPrice(isYearly ? plan.priceYearly : plan.priceMonthly)}
                  </span>
                  <span className="text-sm text-slate-500 font-medium">/bulan</span>
                </div>

                <div className="w-full h-[1px] bg-slate-900 mb-8" />

                {/* Features List */}
                <ul className="space-y-4 text-left">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <div className={`p-0.5 rounded-full mt-0.5 flex-shrink-0 ${
                        plan.isPopular
                          ? "bg-brand-orange-500/20 text-brand-orange-500 border border-brand-orange-500/30"
                          : "bg-slate-900 text-slate-400 border border-slate-850"
                      }`}>
                        <Check className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-slate-300 leading-normal">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call-to-Action Button */}
              <div className="mt-10">
                <button
                  className={`w-full py-4 px-6 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                    plan.isPopular
                      ? "orange-glow-btn bg-gradient-to-r from-brand-orange-500 to-orange-600 hover:from-brand-orange-600 hover:to-orange-700 text-white shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]"
                      : "bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white"
                  }`}
                >
                  {plan.ctaText}
                </button>
                {isYearly && (
                  <p className="text-[11px] text-slate-500 font-semibold mt-3 text-center">
                    Ditagih tahunan sebesar {formatPrice((isYearly ? plan.priceYearly : plan.priceMonthly) * 12)}/tahun
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
