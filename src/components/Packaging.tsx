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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-brand-green-dark mb-6"
          >
            {packaging.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-brand-black/70 font-medium"
          >
            {packaging.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-brand-green mx-auto rounded-full mt-8"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packaging.options.map((option, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-brand-white rounded-[2.5rem] shadow-md border border-brand-cream-dark hover:shadow-2xl transition-all duration-300 group flex flex-col overflow-hidden"
            >
              <div className="aspect-square relative bg-brand-cream/20 p-10 overflow-hidden">
                <div className="relative w-full h-full">
                  <Image
                    src={option.image}
                    alt={option.title}
                    fill
                    className="object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-lg"
                  />
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-brand-green-dark mb-3 group-hover:text-brand-green transition-colors">
                  {option.title}
                </h3>
                <p className="text-brand-black/70 mb-8 flex-grow text-sm leading-relaxed">
                  {option.description}
                </p>
                
                <div className="pt-6 border-t border-brand-cream-dark mt-auto">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold flex-shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-brand-black/40 uppercase font-black tracking-widest block mb-0.5">Suitable For</span>
                      <span className="text-sm font-bold text-brand-green-dark">{option.suitableFor}</span>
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
