"use client";

import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/data/content";
import { ShieldCheck, ArrowRight, Award } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const { hero } = siteContent;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % hero.images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [hero.images.length]);

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-brand-green/5 min-h-[90vh] flex items-center"
    >
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-green/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-gold/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-white border border-brand-green/20 text-brand-green-dark font-medium mb-6 shadow-sm">
              <Award className="w-4 h-4 text-brand-gold" />
              <span className="text-sm font-bold tracking-wide uppercase">{hero.smallLine}</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-brand-green-dark leading-tight mb-6 text-balance">
              {hero.headline}
            </h1>
            
            <p className="text-lg md:text-xl text-brand-black/80 mb-8 leading-relaxed max-w-xl text-balance">
              {hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#products"
                className="inline-flex justify-center items-center gap-2 bg-brand-green text-brand-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-green-dark transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-green/20"
              >
                {hero.ctaPrimary}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#products"
                className="inline-flex justify-center items-center px-8 py-4 rounded-full font-bold text-lg text-brand-green-dark bg-brand-white border border-brand-green/20 hover:bg-brand-green/5 transition-all"
              >
                {hero.ctaSecondary}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2">
              {hero.trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-brand-green-dark font-semibold text-sm">
                  <ShieldCheck className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-lg"
          >
            <div className="aspect-[4/5] rounded-[2rem] shadow-2xl relative overflow-hidden bg-brand-green-dark/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  src={hero.images[currentImageIndex]}
                  alt="Premium Rice"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              
              <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
                {hero.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 shadow-md ${
                      idx === currentImageIndex ? "bg-brand-white w-8" : "bg-brand-white/50 hover:bg-brand-white/80"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
