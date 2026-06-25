"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Bagaimana cara kerja sistem belajar di Manap App?",
      answer: "Belajar di Manap App menggunakan media video pembelajaran yang sudah direkam sebelumnya (pre-recorded) dengan standar kualitas audio visual tinggi. Anda bisa belajar kapan pun secara fleksibel sesuai jadwal Anda sendiri. Materi diatur berurutan dan setiap bab dilengkapi kuis evaluasi.",
    },
    {
      question: "Apakah materi pelajaran diperbarui secara berkala?",
      answer: "Ya! Kami memperbarui materi secara berkala untuk mengikuti perkembangan tren industri terbaru. Khusus pemegang akses Paket Pro dan Master, semua pembaruan materi ini bisa dinikmati secara gratis selamanya tanpa perlu membayar biaya tambahan lagi.",
    },
    {
      question: "Bagaimana jika saya bingung atau mengalami error saat mempraktikkan materi?",
      answer: "Jangan khawatir! Di bawah setiap video pembelajaran tersedia forum diskusi khusus. Anda bisa menulis pertanyaan, melampirkan screenshot error, atau melihat diskusi siswa lain. Tutor pendamping kelas kami akan membalas pertanyaan Anda kurang dari 24 jam.",
    },
    {
      question: "Apakah saya akan mendapatkan sertifikat setelah lulus kelas?",
      answer: "Tentu saja! Setelah Anda menonton seluruh rangkaian video pembelajaran dan lulus kuis evaluasi dengan skor minimum yang telah ditentukan, sertifikat kelulusan resmi dalam format digital akan diterbitkan secara otomatis atas nama Anda.",
    },
    {
      question: "Bagaimana sistem pengembalian dana (refund) bekerja?",
      answer: "Kami menawarkan garansi uang kembali 100% dalam waktu 7 hari setelah pembelian. Jika Anda merasa materi yang disajikan tidak sesuai atau tidak memberikan manfaat, hubungi tim support kami melalui email dan dana Anda akan dikembalikan utuh tanpa potongan.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-brand-dark-900 border-t border-slate-900 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="reveal-element text-base font-semibold tracking-wider text-brand-orange-500 uppercase mb-3">
            FAQ
          </h2>
          <p className="reveal-element reveal-delay-100 text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Pertanyaan Yang Sering Diajukan
          </p>
          <p className="reveal-element reveal-delay-200 text-slate-400">
            Punya pertanyaan lain? Tim bantuan kami siap melayani Anda melalui chat support.
          </p>
        </div>

        {/* Accordion List */}
        <div className="reveal-element reveal-delay-300 space-y-4 text-left">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? "bg-slate-950/80 border-brand-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.05)]"
                    : "bg-slate-950/30 border-slate-850 hover:border-slate-800"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-6 focus:outline-none"
                >
                  <span className="font-bold text-slate-200 text-base md:text-lg text-left pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180 text-brand-orange-500" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[300px] opacity-100 border-t border-slate-900" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="p-6 text-sm md:text-base text-slate-450 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
