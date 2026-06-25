"use client";

import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  avatarColor: string;
  initials: string;
  stars: number;
  review: string;
  course: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: "Aditya Pratama",
      role: "Junior Web Developer at TechSoft",
      avatarColor: "bg-orange-500",
      initials: "AP",
      stars: 5,
      review: "Modul React di Manap App terstruktur banget! Dulu saya nonton tutorial gratis di YouTube malah makin bingung karena materinya lompat-lompat. Di sini saya diajarkan langkah demi langkah sampai paham cara deploy ke Vercel.",
      course: "Mastering React & Next.js",
    },
    {
      name: "Siti Rahma",
      role: "Freelance UI/UX Designer",
      avatarColor: "bg-amber-500",
      initials: "SR",
      stars: 5,
      review: "Fitur Auto Layout di Figma awalnya menakutkan buat saya. Tapi setelah menonton video penjelasan di Manap App yang sangat visual, saya langsung paham praktiknya dalam 20 menit saja. Kursus berbayar terbaik yang pernah saya beli!",
      course: "Figma UI/UX Masterclass",
    },
    {
      name: "Kevin Wijaya",
      role: "Mahasiswa Informatika",
      avatarColor: "bg-yellow-500",
      initials: "KW",
      stars: 5,
      review: "Kuis di akhir modul bener-bener membantu saya mereview ingatan. Penjelasan tutornya santai dan mudah dicerna, nggak kaku kayak dosen di kampus. Tanya jawab di forum diskusi juga cepat direspon oleh tutor.",
      course: "Python Dasar & Analisis Data",
    },
    {
      name: "Fauzan Kamil",
      role: "Digital Marketing Specialist",
      avatarColor: "bg-orange-600",
      initials: "FK",
      stars: 5,
      review: "Dulu sering boncos pas ngiklan dan SEO website hancur. Materi copywriting di sini mengajarkan cara nulis headline yang konversinya tinggi. Sangat recommended bagi pemilik bisnis yang mau naikin sales.",
      course: "Optimasi SEO & Copywriting",
    },
    {
      name: "Dewi Lestari",
      role: "Peralihan Karir (Ex-Admin)",
      avatarColor: "bg-amber-600",
      initials: "DL",
      stars: 5,
      review: "Sebagai orang awam non-IT, belajar coding kerasa susah banget. Tapi Manap App merancang video belajarnya ramah pemula. Catatan belajarnya yang bisa diexport ke PDF ngebantu saya review materi tanpa perlu nonton ulang videonya.",
      course: "Mastering React & Next.js",
    },
    {
      name: "Riko Saputra",
      role: "Graphic Designer",
      avatarColor: "bg-orange-700",
      initials: "RS",
      stars: 5,
      review: "Sangat suka dengan layout dashboard belajarnya. Videonya bersih tanpa iklan sama sekali. Penjelasan materi hands-on, langsung praktik bikin project nyata dari awal sampai jadi portofolio.",
      course: "Figma UI/UX Masterclass",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-brand-dark-950 border-t border-slate-900 overflow-hidden relative">
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-brand-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="reveal-element text-base font-semibold tracking-wider text-brand-orange-500 uppercase mb-3">
            Testimoni Siswa
          </h2>
          <p className="reveal-element reveal-delay-100 text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Ribuan Cerita Sukses Belajar di Manap App
          </p>
          <p className="reveal-element reveal-delay-200 text-slate-400">
            Berikut adalah ulasan jujur dari mereka yang berhasil menguasai skill baru melalui kelas video interaktif kami.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="reveal-element bg-slate-950/40 border border-slate-850 hover:border-brand-orange-500/30 p-6 rounded-2xl backdrop-blur-md transition-all duration-300 flex flex-col justify-between"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div>
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 text-brand-orange-500 fill-brand-orange-500" />
                  ))}
                </div>

                {/* Review Content */}
                <p className="text-sm text-slate-300 leading-relaxed text-left italic mb-6">
                  "{testimonial.review}"
                </p>
              </div>

              {/* Student Bio */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-900/60">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${testimonial.avatarColor} shadow-inner`}>
                  {testimonial.initials}
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white leading-tight">{testimonial.name}</h4>
                  <p className="text-[11px] text-slate-500 mb-1">{testimonial.role}</p>
                  <span className="text-[10px] font-semibold text-brand-orange-500/80 bg-brand-orange-500/10 border border-brand-orange-500/20 px-2 py-0.5 rounded">
                    {testimonial.course}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
