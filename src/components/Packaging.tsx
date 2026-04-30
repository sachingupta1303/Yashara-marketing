"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Users } from "lucide-react";
import Image from "next/image";

export default function Packaging() {
  const { packaging } = siteContent;

  return (
    <section id="packaging" className="py-16 bg-brand-green/5 relative border-y border-brand-green/10">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-brand-green-dark mb-4 tracking-tight"
          >
            {packaging.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-brand-black/70 font-medium"
          >
            {packaging.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-1 bg-brand-green mx-auto rounded-full mt-6"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {packaging.options.map((option: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-brand-white rounded-3xl shadow-sm border border-brand-green/5 hover:shadow-lg transition-all duration-300 group flex flex-col overflow-hidden"
            >
              <div className="aspect-square relative bg-brand-cream/20 p-8 overflow-hidden">
                <div className="relative w-full h-full">
                  {option.image ? (
                    <Image
                      src={option.image}
                      alt={option.title}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-xl bg-brand-cream/30">
                      <span className="text-xs font-bold text-brand-green/50 uppercase tracking-widest">
                        Image coming soon
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-brand-green-dark mb-2 group-hover:text-brand-green transition-colors">
                  {option.title}
                </h3>
                
                <div className="pt-4 border-t border-brand-green/5 mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold flex-shrink-0">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-brand-black/40 uppercase font-black tracking-widest block">Suitable For</span>
                      <span className="text-xs font-bold text-brand-green-dark">{option.suitableFor}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
