"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Star, Award } from "lucide-react";

export default function ZaaraHighlight() {
  const { zaaraHighlight } = siteContent;

  return (
    <section id="zaara" className="py-24 relative overflow-hidden bg-brand-green-dark text-brand-white">
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-green rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-gold/20 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="aspect-[3/4] rounded-t-[5rem] rounded-b-[2rem] shadow-2xl relative z-10 overflow-hidden group border-4 border-brand-gold/20 bg-brand-white">
                <img 
                  src={zaaraHighlight.image} 
                  alt="Zaara Basmati Rice"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-brand-gold/40 rounded-t-[5rem] rounded-b-[2rem] z-0"></div>
              
              <div className="absolute top-10 -left-6 bg-brand-gold text-brand-black p-4 rounded-2xl shadow-xl flex items-center gap-3 z-20 font-bold transform -rotate-6">
                <Award className="w-6 h-6" />
                No.1 Choice
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-brand-gold/20 text-brand-gold font-bold text-sm mb-6 tracking-widest uppercase border border-brand-gold/30">
              {zaaraHighlight.subtitle}
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-black mb-6 text-brand-gold drop-shadow-md">
              {zaaraHighlight.title}
            </h2>
            <p className="text-xl text-brand-cream/80 mb-10 text-balance leading-relaxed border-l-4 border-brand-gold pl-6 py-2">
              {zaaraHighlight.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {zaaraHighlight.features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (index * 0.1) }}
                  className="flex items-center gap-3 bg-brand-white/5 border border-brand-white/10 rounded-xl p-4 backdrop-blur-sm hover:bg-brand-white/10 hover:border-brand-gold/50 transition-all group"
                >
                  <Star className="w-5 h-5 text-brand-gold group-hover:scale-110 transition-transform" fill="currentColor" />
                  <span className="font-semibold text-brand-white/90">{feature}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12">
              <a href="#contact" className="inline-block bg-brand-white text-brand-green-dark font-bold px-8 py-4 rounded-full hover:bg-brand-gold transition-colors">
                Request Zaara Quote
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
