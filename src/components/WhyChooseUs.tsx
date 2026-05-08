"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import * as Icons from "lucide-react";

export default function WhyChooseUs() {
  const { whyChooseUs } = siteContent;

  return (
    <section id="why-us" className="py-24 bg-brand-cream/10 relative overflow-hidden">
      {/* Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-brand-green/[0.03] select-none pointer-events-none uppercase tracking-tighter whitespace-nowrap">
        Why Yashara
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold font-black text-[10px] mb-6 tracking-[0.2em] uppercase"
          >
            Distinctive Advantage
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-brand-green-dark tracking-tighter mb-6 leading-none"
          >
            {whyChooseUs.title}
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {whyChooseUs.reasons.map((reason: any, index: number) => {
            // @ts-expect-error dynamic icon
            const IconComponent = Icons[reason.icon] || Icons.Check;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white p-10 rounded-[3rem] border border-brand-green/5 hover:border-brand-gold/30 hover:shadow-[0_40px_80px_-20px_rgba(31,78,61,0.1)] transition-all duration-500"
              >
                <div className="w-16 h-16 bg-brand-cream/20 rounded-2xl flex items-center justify-center text-brand-green mb-8 group-hover:bg-brand-gold group-hover:text-white transition-all duration-500 shadow-inner">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-brand-green-dark leading-tight group-hover:text-brand-gold transition-colors">
                  {reason.title}
                </h3>
                <div className="mt-6 w-10 h-1 bg-brand-green/10 group-hover:w-full group-hover:bg-brand-gold transition-all duration-500 rounded-full"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
