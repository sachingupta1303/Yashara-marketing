"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import Image from "next/image";
import { PackageCheck, ArrowRight } from "lucide-react";

export default function Packaging() {
  const { packaging } = siteContent;

  return (
    <section className="py-24 bg-brand-cream/10 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-square rounded-[4rem] bg-white shadow-2xl overflow-hidden border-8 border-brand-cream/30">
              <Image
                src={packaging.image}
                alt="Zaara Packaging Range"
                fill
                className="object-contain p-12"
              />
              
              {/* Overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-green/5 to-transparent"></div>
            </div>
            
            {/* Floating Label */}
            <div className="absolute -top-10 -right-10 bg-brand-gold p-8 rounded-[3rem] shadow-2xl border-4 border-white rotate-6">
              <div className="text-brand-green-dark font-black text-xs uppercase tracking-widest leading-none mb-1">Standard</div>
              <div className="text-white font-black text-2xl uppercase tracking-tighter leading-none">PACKS</div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green font-black text-[10px] mb-8 tracking-[0.2em] uppercase"
            >
              <PackageCheck className="w-4 h-4" />
              Packaging Diversity
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-black text-brand-green-dark tracking-tighter mb-8 leading-none">
              {packaging.title}
            </h2>
            
            <p className="text-brand-black/50 font-medium text-lg mb-10 leading-relaxed">
              {packaging.subtitle}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {packaging.options.map((option: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group flex items-center gap-4 bg-white p-4 rounded-2xl border border-brand-green/5 hover:border-brand-gold/30 hover:shadow-xl hover:shadow-brand-gold/5 transition-all duration-300"
                >
                  <div className="w-16 h-16 relative rounded-xl overflow-hidden bg-brand-cream/20 flex-shrink-0 group-hover:scale-105 transition-transform">
                    {option.image ? (
                      <Image
                        src={option.image}
                        alt={option.title}
                        fill
                        className="object-contain p-2"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[8px] font-black uppercase text-brand-green/30">Pack</div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-black text-brand-green-dark text-sm leading-tight group-hover:text-brand-gold transition-colors">{option.title}</h4>
                    <p className="text-[10px] text-brand-black/40 font-bold uppercase tracking-wider mt-1">{option.suitableFor}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12">
              <a href="#contact" className="inline-flex items-center gap-3 text-brand-green-dark font-black uppercase tracking-[0.2em] text-xs group">
                Inquire about custom packing
                <div className="w-8 h-8 rounded-full border border-brand-green/10 flex items-center justify-center group-hover:bg-brand-green group-hover:text-brand-white transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
