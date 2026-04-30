"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Truck, Globe } from "lucide-react";
import Image from "next/image";

export default function ExportNetwork() {
  const { exportNetwork } = siteContent;

  return (
    <section id="network" className="py-16 bg-brand-green-dark text-brand-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dot-grid-small" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dot-grid-small)" className="text-brand-gold" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-white/10 text-brand-gold border border-brand-gold/20 font-bold text-[10px] uppercase tracking-widest mb-6">
              <Globe className="w-3.5 h-3.5" />
              <span>Logistics & Distribution</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight tracking-tight">
              {exportNetwork.title}
            </h2>
            
            <p className="text-base md:text-lg text-brand-cream/80 mb-8 leading-relaxed max-w-xl font-medium">
              {exportNetwork.subtitle}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {exportNetwork.points.map((point: string, idx: number) => (
                <div key={idx} className="flex items-center gap-3 bg-brand-white/5 p-4 rounded-xl border border-brand-white/10 hover:bg-brand-white/10 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-brand-white text-sm tracking-tight">{point}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
              <a href="#contact" className="inline-flex justify-center items-center bg-brand-gold text-brand-green-dark font-bold px-8 py-4 rounded-full hover:bg-brand-white transition-colors shadow-lg uppercase tracking-widest text-xs">
                Become a Partner
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-brand-white/5 rounded-3xl p-6 border border-brand-white/10 shadow-2xl relative overflow-hidden group">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image 
                  src={exportNetwork.image} 
                  alt="Distribution Network" 
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
