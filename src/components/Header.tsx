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
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Primary links shown in desktop nav (keep it clean — max 5-6)
  const primaryLinks = header.navLinks.filter(link =>
    ["Home", "About", "Products", "Zaara Brand", "Quality", "Contact"].includes(link.name)
  );

  return (
    <>
      {/* Top Bar — subtle info strip */}
      <div className="fixed top-0 w-full z-[60] bg-brand-green-dark text-brand-white text-[11px] font-semibold tracking-wide">
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center py-2">
          <span className="hidden sm:inline opacity-80">Sole Authorized Importer of Zaara Basmati in Sri Lanka</span>
          <span className="sm:hidden opacity-80 text-[10px]">Official Zaara Importer — Sri Lanka</span>
          <div className="flex items-center gap-4">
            <a href={`tel:${contact.hotline[0].replace(/[^0-9+]/g, '')}`} className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
              <Phone className="w-3 h-3" />
              <span>{contact.hotline[0]}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "top-0 py-3 bg-brand-white/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-b border-brand-green/5"
            : "top-[36px] py-4 bg-brand-white/80 backdrop-blur-md"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center">
            {/* Logo Area */}
            <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
              <div className="relative w-10 h-10 md:w-11 md:h-11 overflow-hidden rounded-full border-2 border-brand-gold/30 shadow-sm transition-all duration-500 group-hover:border-brand-gold group-hover:shadow-md">
                <Image
                  src={header.logoImage}
                  alt="Yashara Marketing Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <span className="text-lg md:text-xl font-bold text-brand-green-dark leading-none block tracking-tight">
                  {header.logoText}
                </span>
                <span className="text-[9px] uppercase font-bold tracking-[0.15em] text-brand-black/40 block mt-0.5">
                  {header.tagline}
                </span>
              </div>
            </a>

            {/* Desktop Navigation — clean, spaced out */}
            <nav className="hidden lg:flex items-center gap-1">
              {primaryLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative px-4 py-2 text-[13px] font-semibold text-brand-black/70 hover:text-brand-green-dark rounded-lg hover:bg-brand-green/5 transition-all duration-300 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-gold rounded-full transition-all duration-300 group-hover:w-6"></span>
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              <a
                href="#contact"
                className="bg-brand-green text-brand-white px-6 py-2.5 rounded-full text-[13px] font-bold hover:bg-brand-green-dark transition-all hover:shadow-lg hover:shadow-brand-green/15 active:scale-[0.97]"
              >
                {header.cta}
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden w-10 h-10 flex items-center justify-center text-brand-green-dark rounded-xl hover:bg-brand-green/5 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={24} />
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
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="lg:hidden absolute top-full left-0 w-full bg-brand-white/98 backdrop-blur-xl shadow-2xl border-t border-brand-green/5 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col gap-1">
                  {header.navLinks.map((link, idx) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="text-brand-green-dark hover:text-brand-green hover:bg-brand-green/5 font-semibold py-3.5 px-5 rounded-xl transition-all text-[15px] active:scale-[0.98]"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-brand-green/5 flex flex-col gap-3">
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="bg-brand-green text-brand-white text-center py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-brand-green/15 active:scale-[0.97] transition-transform"
                  >
                    {header.cta}
                  </a>
                  <a
                    href={`tel:${contact.hotline[0].replace(/[^0-9+]/g, '')}`}
                    className="flex items-center justify-center gap-2 text-brand-green-dark font-semibold py-3 text-sm"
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
    </>
  );
}
