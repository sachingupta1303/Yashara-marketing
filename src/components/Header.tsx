"use client";

import { useState, useEffect } from "react";
import { siteContent } from "@/data/content";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { header } = siteContent;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-brand-cream/80 backdrop-blur-sm py-5 border-b border-brand-green/10"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo Area */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-brand-gold font-bold text-2xl italic shadow-md">
            Y
          </div>
          <div>
            <a href="#" className="text-2xl font-bold text-brand-green-dark leading-none block">
              {header.logoText}
            </a>
            <span className="text-[10px] uppercase tracking-widest text-brand-black/50 font-bold block mt-1">
              {header.tagline}
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-6 items-center">
          {header.navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-brand-black/80 hover:text-brand-green transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            className="bg-brand-green text-brand-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-green-dark transition-all hover:shadow-lg hover:shadow-brand-green/20"
          >
            {header.cta}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-brand-green-dark p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-brand-white shadow-2xl border-t border-brand-cream-dark max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col py-4 px-6 gap-2">
            {header.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-brand-black hover:text-brand-green hover:bg-brand-green/5 text-lg font-medium py-3 px-4 rounded-xl transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-brand-green text-brand-white text-center px-6 py-4 mt-4 rounded-xl font-bold text-lg"
            >
              {header.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
