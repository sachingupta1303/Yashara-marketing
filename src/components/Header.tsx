"use client";

import { useState, useEffect } from "react";
import { siteContent } from "@/data/content";
import { Menu, X, Phone, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { header, contact } = siteContent;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const primaryLinks = header.navLinks.filter(link =>
    ["Home", "About", "Products", "Zaara Brand", "Quality", "Contact"].includes(link.name)
  );

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-2xl py-3 border-b border-brand-green/5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
          <a href="#home" className="flex items-center gap-4 group">
            <div className={`relative w-12 h-12 overflow-hidden rounded-2xl border-2 transition-all duration-700 shadow-xl ${
              isScrolled ? "border-brand-green/10 scale-90" : "border-white/20 scale-100"
            }`}>
              <Image
                src={header.logoImage}
                alt="Yashara Marketing Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-black leading-none tracking-tighter transition-colors duration-700 ${
                isScrolled ? "text-brand-green-dark" : "text-brand-green-dark"
              }`}>
                {header.logoText.split(' ')[0]} <span className="text-brand-gold">{header.logoText.split(' ')[1]}</span>
              </span>
              <span className={`text-[8px] uppercase font-black tracking-[0.2em] mt-1 transition-colors duration-700 ${
                isScrolled ? "text-brand-black/40" : "text-brand-black/60"
              }`}>
                {header.tagline}
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2">
            {primaryLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 text-[11px] font-black uppercase tracking-widest rounded-xl transition-all duration-500 group ${
                  isScrolled
                    ? "text-brand-green-dark/70 hover:text-brand-green-dark hover:bg-brand-green/5"
                    : "text-brand-green-dark/80 hover:text-brand-green-dark hover:bg-brand-green/5"
                }`}
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-brand-gold rounded-full transition-all duration-500 group-hover:w-4"></span>
              </a>
            ))}
          </nav>

          {/* Action Area */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[8px] font-black uppercase tracking-widest text-brand-black/40 mb-0.5">Assistance</span>
              <a
                href={`tel:${contact.hotline[0].replace(/[^0-9+]/g, '')}`}
                className={`text-sm font-black transition-colors duration-700 ${
                  isScrolled ? "text-brand-green-dark" : "text-brand-green-dark"
                }`}
              >
                {contact.hotline[0]}
              </a>
            </div>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-700 bg-brand-green text-white hover:bg-brand-green-dark shadow-xl shadow-brand-green/20 hover:-translate-y-1 active:scale-95"
            >
              {header.cta}
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl transition-all ${
              isScrolled ? "bg-brand-green/5 text-brand-green-dark" : "bg-brand-green/5 text-brand-green-dark"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-brand-green/5 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-2">
              {header.navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-brand-green-dark font-black uppercase tracking-widest text-xs py-4 px-6 rounded-2xl hover:bg-brand-green/5 transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-4 pt-8 border-t border-brand-green/5 flex flex-col gap-4">
                 <a href="#contact" className="bg-brand-green text-white text-center py-5 rounded-3xl font-black uppercase tracking-widest text-[10px]">
                    {header.cta}
                 </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
