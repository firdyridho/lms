import { BookOpen, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark-950 border-t border-slate-900 pt-20 pb-10 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          {/* Logo & About Column */}
          <div className="md:col-span-5 text-left">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gradient-to-tr from-brand-orange-500 to-orange-600 p-2 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="font-sans font-bold text-xl tracking-tight text-white">
                MANAP<span className="text-brand-orange-500">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              Platform belajar video interaktif berjenjang. Kami membantu Anda menguasai skill digital yang relevan dengan kebutuhan industri masa kini.
            </p>
            <div className="flex gap-4">
              <a
                href="#github"
                className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="GitHub"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="#twitter"
                className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="Twitter / X"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a
                href="#instagram"
                className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-3 text-left">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Navigasi</h4>
            <ul className="space-y-4">
              {["Fitur", "Demo Materi", "Perbandingan", "Paket Belajar", "FAQ"].map((item, idx) => (
                <li key={idx}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="text-sm text-slate-400 hover:text-brand-orange-500 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 text-left">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
              Dapatkan Info Promo & Materi
            </h4>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Daftarkan email Anda untuk menerima informasi kelas baru, diskon promo, dan tips belajar coding/desain gratis tiap minggu.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Email aktif Anda"
                required
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange-500/50 transition-colors"
              />
              <button
                type="submit"
                className="bg-brand-orange-500 hover:bg-orange-600 text-white p-3 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(249,115,22,0.3)] flex items-center justify-center flex-shrink-0"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Manap App. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#privacy" className="hover:text-slate-400 transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#terms" className="hover:text-slate-400 transition-colors">
              Ketentuan Layanan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
