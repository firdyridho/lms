"use client";

import { useState, useEffect } from "react";
import { Menu, X, BookOpen, ChevronRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Fitur", href: "#fitur" },
    { name: "Demo", href: "#demo" },
    { name: "Perbandingan", href: "#perbandingan" },
    { name: "Paket Belajar", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-brand-dark-950/80 backdrop-blur-md border-b border-slate-800 py-3 shadow-lg"
          : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="bg-gradient-to-tr from-brand-orange-500 to-orange-600 p-2.5 rounded-xl shadow-[0_0_20px_-3px_rgba(249,115,22,0.4)] animate-pulse-glow">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span className="font-sans font-bold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-orange-500 bg-clip-text text-transparent">
              Belajar Bareng Manap<span className="text-brand-orange-500">.</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-brand-orange-500 font-medium text-sm transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#login"
              className="text-slate-300 hover:text-white font-medium text-sm px-4 py-2 transition-colors"
            >
              Masuk
            </a>
            <a
              href="#pricing"
              className="orange-glow-btn bg-gradient-to-r from-brand-orange-500 to-orange-600 hover:from-brand-orange-600 hover:to-orange-700 text-white font-medium text-sm px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-1 shadow-[0_0_20px_-5px_rgba(249,115,22,0.4)] hover:shadow-[0_0_25px_0px_rgba(249,115,22,0.6)]"
            >
              Mulai Belajar
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-brand-dark-950 border-b border-slate-800 transition-all duration-300 origin-top ${isOpen ? "scale-y-100 opacity-100 visible" : "scale-y-0 opacity-0 invisible"
          }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 rounded-lg text-base font-medium text-slate-300 hover:text-brand-orange-500 hover:bg-slate-900 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3 px-3">
            <a
              href="#login"
              onClick={() => setIsOpen(false)}
              className="text-center text-slate-300 hover:text-white font-medium text-base py-2.5 transition-colors"
            >
              Masuk
            </a>
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="text-center bg-gradient-to-r from-brand-orange-500 to-orange-600 text-white font-medium text-base py-3 rounded-xl transition-colors shadow-[0_0_20px_0px_rgba(249,115,22,0.3)]"
            >
              Mulai Belajar
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
