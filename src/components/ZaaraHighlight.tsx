"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Award, CheckCircle } from "lucide-react";
import Image from "next/image";

export default function ZaaraHighlight() {
  const { zaaraHighlight } = siteContent;

  return (
    <section id="zaara" className="py-16 relative overflow-hidden bg-brand-green-dark text-brand-white">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.2),transparent_70%)]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="aspect-[3/4] rounded-[2.5rem] shadow-2xl relative overflow-hidden border border-brand-gold/20 bg-brand-white p-8 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image 
                    src={zaaraHighlight.image} 
                    alt="Zaara Basmati Rice Packaging"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              
              <div className="absolute top-8 -left-8 bg-brand-gold text-brand-green-dark p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20 font-bold border border-brand-white/20">
                <Award className="w-5 h-5" />
                <span className="text-sm uppercase tracking-wider">{zaaraHighlight.badge}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-brand-gold leading-tight tracking-tight">
              {zaaraHighlight.title}
            </h2>
            
            <p className="text-base md:text-lg text-brand-white mb-8 leading-relaxed font-medium">
              {zaaraHighlight.content}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {zaaraHighlight.features.map((feature: string, index: number) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 bg-brand-white/5 border border-brand-white/10 rounded-xl p-4 transition-colors hover:bg-brand-white/10"
                >
                  <CheckCircle className="w-4 h-4 text-brand-gold flex-shrink-0" />
                  <span className="text-xs font-bold text-brand-white/90 uppercase tracking-wide">{feature}</span>
                </div>
              ))}
            </div>
            
            <a 
              href="#contact" 
              className="inline-flex justify-center items-center bg-brand-white text-brand-green-dark font-bold px-10 py-4 rounded-full hover:bg-brand-gold transition-colors shadow-lg uppercase tracking-widest text-xs"
            >
              Request Zaara Quote
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
