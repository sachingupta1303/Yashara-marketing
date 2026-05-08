"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Check, ShieldCheck, Award } from "lucide-react";
import Image from "next/image";

export default function ZaaraHighlight() {
  const { zaaraHighlight } = siteContent;

  return (
    <section id="zaara-brand" className="py-24 bg-brand-green-dark relative overflow-hidden">
      {/* Premium Accents */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-brand-white/5 backdrop-blur-xl rounded-[4rem] border border-white/10 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]">
          <div className="grid lg:grid-cols-2">
            
            {/* Image Side */}
            <div className="relative aspect-square lg:aspect-auto min-h-[500px] bg-brand-white p-12 lg:p-20 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 to-transparent"></div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative w-full h-full"
              >
                <Image
                  src={zaaraHighlight.image}
                  alt="Zaara Premium Rice"
                  fill
                  className="object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.15)]"
                />
              </motion.div>

              {/* Quality Seal */}
              <motion.div 
                initial={{ opacity: 0, rotate: -20, scale: 0.5 }}
                whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                className="absolute top-10 left-10 w-24 h-24 bg-brand-gold rounded-full flex flex-col items-center justify-center text-brand-white shadow-2xl border-4 border-white z-20"
              >
                <Award className="w-8 h-8" />
                <span className="text-[9px] font-black uppercase tracking-widest mt-1">Authentic</span>
              </motion.div>
            </div>

            {/* Content Side */}
            <div className="p-12 lg:p-20 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brand-gold/20 text-brand-gold font-black text-[10px] mb-8 tracking-[0.2em] uppercase border border-brand-gold/30"
              >
                <ShieldCheck className="w-4 h-4" />
                {zaaraHighlight.badge}
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-black text-brand-white mb-8 tracking-tighter leading-tight"
              >
                {zaaraHighlight.title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-brand-white/70 text-lg mb-10 leading-relaxed font-medium"
              >
                {zaaraHighlight.content}
              </motion.p>

              <div className="grid sm:grid-cols-2 gap-y-5 gap-x-8 mb-12">
                {zaaraHighlight.features.map((feature: string, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-6 h-6 bg-brand-gold rounded-full flex items-center justify-center text-brand-white flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                    <span className="text-brand-white/90 font-bold text-sm uppercase tracking-wide">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <a
                  href="#contact"
                  className="inline-flex justify-center items-center gap-3 bg-brand-gold text-brand-green-dark px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-brand-white hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-brand-gold/20"
                >
                  Authorized Distributor Inquiry
                  <ShieldCheck className="w-4 h-4" />
                </a>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
