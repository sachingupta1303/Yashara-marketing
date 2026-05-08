"use client";

import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/data/content";
import { ShieldCheck, ArrowRight, Award, Star } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Hero() {
  const { hero } = siteContent;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (hero.images && hero.images.length > 1) {
      const timer = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % hero.images.length);
      }, 3500);
      return () => clearInterval(timer);
    }
  }, [hero.images]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-brand-white"
    >
      {/* Premium Background Elements */}
      <div className="absolute top-0 right-0 w-[60%] h-full bg-brand-green/[0.03] -skew-x-12 translate-x-1/4 pointer-events-none"></div>
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-green/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-brand-green/[0.02] select-none pointer-events-none uppercase tracking-tighter">
        Premium
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-brand-green-dark text-brand-gold font-bold text-[10px] uppercase tracking-[0.2em] mb-8 shadow-xl shadow-brand-green/20 border border-brand-gold/20"
            >
              <div className="flex -space-x-1">
                {[1,2,3].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <span>Sole Authorized Zaara Importer</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-8xl font-black text-brand-green-dark leading-[0.95] mb-8 tracking-tighter text-balance">
              {hero.headline.split(' ').map((word, i) => (
                <span key={i} className={word.toLowerCase() === 'trusted' ? 'text-brand-gold italic' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            
            <p className="text-lg md:text-xl text-brand-black/60 mb-10 leading-relaxed max-w-xl text-balance font-medium border-l-4 border-brand-gold pl-6">
              {hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-14">
              <a
                href="#contact"
                className="group relative inline-flex justify-center items-center gap-3 bg-brand-green text-brand-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest overflow-hidden transition-all hover:bg-brand-green-dark hover:scale-105 active:scale-95 shadow-2xl shadow-brand-green/30"
              >
                <span className="relative z-10">{hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </a>
              <a
                href="#products"
                className="inline-flex justify-center items-center px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest text-brand-green-dark bg-white border-2 border-brand-green/10 hover:bg-brand-green/5 hover:border-brand-green/30 transition-all active:scale-95 shadow-lg shadow-black/5"
              >
                {hero.ctaSecondary}
              </a>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {hero.trustBadges.map((badge: string, index: number) => (
                <div key={index} className="flex items-center gap-3 text-brand-green-dark/60 font-black text-[11px] uppercase tracking-wider">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            {/* Decorative Frames */}
            <div className="absolute -top-10 -right-10 w-32 h-32 border-t-4 border-r-4 border-brand-gold/30 rounded-tr-[3rem]"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 border-b-4 border-l-4 border-brand-green/20 rounded-bl-[3rem]"></div>
            
            <div className="relative z-10 aspect-[4/5] rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(31,78,61,0.15)] overflow-hidden bg-brand-cream/10 border border-brand-green/5 p-4">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/10 to-transparent"></div>
              
              <div className="relative w-full h-full rounded-[3.5rem] overflow-hidden bg-white shadow-inner flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 p-8 flex items-center justify-center"
                  >
                    <Image
                      src={hero.images[currentImageIndex]}
                      alt="Premium Zaara Rice"
                      fill
                      className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
                
                {/* Visual Accent */}
                <div className="absolute bottom-10 right-10 bg-brand-gold text-brand-white w-20 h-20 rounded-full flex items-center justify-center flex-col shadow-2xl border-4 border-white rotate-12">
                   <span className="text-[10px] font-black leading-none">REAL</span>
                   <span className="text-xl font-black leading-none">RICE</span>
                </div>
              </div>
            </div>

            {/* Slider Indicators */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <span className="text-[10px] font-black text-brand-green/30 uppercase tracking-widest">01</span>
              <div className="flex gap-3">
                {hero.images.map((_: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      idx === currentImageIndex 
                        ? "w-12 bg-brand-gold" 
                        : "w-4 bg-brand-green/10"
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] font-black text-brand-green/30 uppercase tracking-widest">03</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
