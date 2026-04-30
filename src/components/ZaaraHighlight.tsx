"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Star, Award, CheckCircle, Sparkles } from "lucide-react";
import Image from "next/image";

export default function ZaaraHighlight() {
  const { zaaraHighlight } = siteContent;

  return (
    <section id="zaara" className="py-16 relative overflow-hidden bg-brand-green-dark text-brand-white">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.2),transparent_70%)]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-[1px] border-brand-gold/10 rounded-full scale-150"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto lg:mx-0 group">
              {/* Outer Glow */}
              <div className="absolute -inset-4 bg-brand-gold/20 rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              
              <div className="aspect-[3/4] rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden group border-[1px] border-brand-gold/30 bg-brand-white p-10 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image 
                    src={zaaraHighlight.image} 
                    alt="Zaara Basmati Rice Packaging"
                    fill
                    className="object-contain transition-all duration-1000 group-hover:scale-110 drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                  />
                </div>
                
                {/* Overlay Luster */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-black/20 via-transparent to-brand-white/10 pointer-events-none"></div>
              </div>
              
              {/* Decorative Frame */}
              <div className="absolute -bottom-8 -right-8 w-full h-full border-2 border-brand-gold/20 rounded-[3.5rem] -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-700"></div>
              
              <motion.div 
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute top-10 -left-10 glass-dark text-brand-gold p-5 rounded-3xl shadow-2xl flex items-center gap-4 z-20 font-black border-2 border-brand-gold/30 transform transition-all hover:rotate-0 hover:scale-110"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-gold/20 flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest opacity-60">Authorized</div>
                  <div className="text-sm">Sole Importer</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-brand-gold/10 text-brand-gold font-black text-[10px] mb-8 tracking-[0.2em] uppercase border border-brand-gold/20">
              <Sparkles className="w-4 h-4" />
              {zaaraHighlight.subtitle}
            </div>
            
            <h2 className="text-5xl md:text-6xl lg:text-8xl font-black mb-6 text-brand-gold leading-none tracking-tighter drop-shadow-2xl">
              {zaaraHighlight.title}
            </h2>
            
            <p className="text-xl md:text-2xl font-bold text-brand-white mb-6 leading-tight text-balance border-l-4 border-brand-gold pl-6 py-3 bg-brand-white/5 rounded-r-3xl">
              {zaaraHighlight.highlight}
            </p>
            
            <p className="text-base text-brand-cream/60 mb-8 text-balance leading-relaxed font-medium">
              {zaaraHighlight.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {zaaraHighlight.features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                  className="flex items-center gap-4 bg-brand-white/5 border border-brand-white/10 rounded-[1.5rem] p-5 backdrop-blur-md hover:bg-brand-white/10 hover:border-brand-gold/40 transition-all group overflow-hidden relative"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full blur-2xl translate-x-10 -translate-y-10 group-hover:bg-brand-gold/20 transition-all"></div>
                  
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold group-hover:scale-110 group-hover:bg-brand-gold group-hover:text-brand-green-dark transition-all duration-500">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <span className="font-black text-brand-white/90 text-xs uppercase tracking-widest leading-none">{feature}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-10">
              <a href="#contact" className="inline-flex justify-center items-center bg-brand-white text-brand-green-dark font-black px-12 py-6 rounded-full hover:bg-brand-gold transition-all transform hover:-translate-y-2 shadow-[0_20px_40px_rgba(255,255,255,0.1)] uppercase tracking-[0.3em] text-xs">
                Request Zaara Quote
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
