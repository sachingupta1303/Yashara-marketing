"use client";

import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/data/content";
import { ShieldCheck, ArrowRight, Award } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Hero() {
  const { hero } = siteContent;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (hero.images && hero.images.length > 1) {
      const timer = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % hero.images.length);
      }, 3000); // Faster interval as requested
      return () => clearInterval(timer);
    }
  }, [hero.images]);

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-brand-green/5 min-h-[85vh] flex items-center"
    >
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-green/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-white border border-brand-green/10 text-brand-green-dark font-medium mb-6 shadow-sm">
              <Award className="w-4 h-4 text-brand-gold" />
              <span className="text-[10px] font-black tracking-[0.2em] uppercase">Official Importer</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-brand-green-dark leading-[1.1] mb-6 text-balance tracking-tighter">
              {hero.headline}
            </h1>
            
            <p className="text-base md:text-xl text-brand-black/70 mb-10 leading-relaxed max-w-xl text-balance font-medium">
              {hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#contact"
                className="inline-flex justify-center items-center gap-2 bg-brand-green text-brand-white px-10 py-4 rounded-full font-bold text-base hover:bg-brand-green-dark transition-all shadow-xl shadow-brand-green/20"
              >
                {hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#products"
                className="inline-flex justify-center items-center px-10 py-4 rounded-full font-bold text-base text-brand-green-dark bg-brand-white border border-brand-green/10 hover:bg-brand-green/5 transition-all shadow-sm"
              >
                {hero.ctaSecondary}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2">
              {hero.trustBadges.map((badge: string, index: number) => (
                <div key={index} className="flex items-center gap-2 text-brand-green-dark font-bold text-[12px] uppercase tracking-wide">
                  <ShieldCheck className="w-4 h-4 text-brand-gold flex-shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative lg:ml-auto w-full max-w-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="aspect-[4/5] rounded-[3rem] shadow-2xl relative overflow-hidden bg-brand-white p-6 border border-brand-green/10"
            >
              <AnimatePresence mode="wait">
                {hero.images && hero.images.length > 0 ? (
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }} // Faster transition
                    className="relative w-full h-full"
                  >
                    <Image
                      src={hero.images[currentImageIndex]}
                      alt="Premium Zaara Rice"
                      fill
                      className="object-contain"
                      priority
                    />
                  </motion.div>
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-brand-cream/20 rounded-2xl">
                     <span className="text-xs font-bold text-brand-green/30 uppercase tracking-widest">Premium Rice Quality</span>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
            
            {/* Pagination Dots */}
            {hero.images && hero.images.length > 1 && (
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                {hero.images.map((_: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                      idx === currentImageIndex 
                        ? "w-8 bg-brand-gold shadow-lg shadow-brand-gold/30" 
                        : "bg-brand-green/20 hover:bg-brand-green/40"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
