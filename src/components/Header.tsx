"use client";

import { useState, useEffect } from "react";
import { siteContent } from "@/data/content";
import { Menu, X, Phone } from "lucide-react";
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

  // Primary links for desktop
  const primaryLinks = header.navLinks.filter(link =>
    ["Home", "About", "Products", "Zaara Brand", "Quality", "Contact"].includes(link.name)
  );

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "bg-brand-white shadow-[0_2px_20px_rgba(0,0,0,0.08)] py-2"
          : "bg-brand-green-dark py-3"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className={`relative w-9 h-9 md:w-10 md:h-10 overflow-hidden rounded-full border-2 shadow-sm transition-all duration-500 ${
              isScrolled ? "border-brand-green/20" : "border-brand-gold/40"
            }`}>
              <Image
                src={header.logoImage}
                alt="Yashara Marketing Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <span className={`text-base md:text-lg font-bold leading-none block tracking-tight transition-colors duration-500 ${
                isScrolled ? "text-brand-green-dark" : "text-brand-white"
              }`}>
                {header.logoText}
              </span>
              <span className={`text-[8px] md:text-[9px] uppercase font-semibold tracking-[0.15em] block mt-0.5 transition-colors duration-500 ${
                isScrolled ? "text-brand-black/40" : "text-brand-gold/80"
              }`}>
                {header.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {primaryLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-2 text-[13px] font-semibold rounded-lg transition-all duration-300 group ${
                  isScrolled
                    ? "text-brand-black/60 hover:text-brand-green-dark hover:bg-brand-green/5"
                    : "text-brand-white/80 hover:text-brand-white hover:bg-brand-white/10"
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 h-[2px] rounded-full transition-all duration-300 group-hover:w-5 ${
                  isScrolled ? "bg-brand-gold" : "bg-brand-gold"
                }`}></span>
              </a>
            ))}
          </nav>

          {/* Desktop Right Side: Phone + CTA */}
          <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
            <a
              href={`tel:${contact.hotline[0].replace(/[^0-9+]/g, '')}`}
              className={`flex items-center gap-1.5 text-xs font-semibold transition-colors duration-500 ${
                isScrolled ? "text-brand-black/50 hover:text-brand-green" : "text-brand-white/60 hover:text-brand-gold"
              }`}
            >
              <Phone className="w-3 h-3" />
              <span>{contact.hotline[0]}</span>
            </a>
            <a
              href="#contact"
              className={`px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-wider transition-all duration-500 active:scale-95 ${
                isScrolled
                  ? "bg-brand-green text-brand-white hover:bg-brand-green-dark shadow-sm"
                  : "bg-brand-gold text-brand-green-dark hover:bg-brand-white shadow-md"
              }`}
            >
              {header.cta}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
              isScrolled ? "text-brand-green-dark hover:bg-brand-green/5" : "text-brand-white hover:bg-brand-white/10"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileMenuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 w-full bg-brand-white shadow-xl border-t border-brand-green/5"
          >
            <div className="container mx-auto px-4 py-3">
              <div className="flex flex-col gap-0.5">
                {header.navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className="text-brand-green-dark hover:text-brand-green hover:bg-brand-cream/50 font-semibold py-3 px-4 rounded-xl transition-all text-sm"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-brand-green/5 flex flex-col gap-2">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-brand-green text-brand-white text-center py-3.5 rounded-xl font-bold text-sm"
                >
                  {header.cta}
                </a>
                <a
                  href={`tel:${contact.hotline[0].replace(/[^0-9+]/g, '')}`}
                  className="flex items-center justify-center gap-2 text-brand-green-dark font-semibold py-2.5 text-sm"
                >
                  <Phone className="w-4 h-4" />
                  {contact.hotline[0]}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
