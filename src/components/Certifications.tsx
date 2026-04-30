"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { ShieldCheck } from "lucide-react";

export default function Certifications() {
  const { certifications } = siteContent;

  return (
    <section className="py-14 bg-brand-white relative border-t border-brand-green/10">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3 text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-green-dark mb-4 tracking-tight">
              {certifications.title}
            </h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto lg:mx-0 rounded-full mb-6"></div>
            <p className="text-brand-black/60 font-medium">
              Committed to maintaining the highest industry standards across our entire supply chain.
            </p>
          </motion.div>

          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-5 gap-4 w-full">
            {certifications.badges.map((badge: any, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-brand-cream/30 border border-brand-green/5 p-4 rounded-2xl flex flex-col items-center text-center hover:bg-brand-white hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-10 h-10 bg-brand-white rounded-lg flex items-center justify-center text-brand-green-dark shadow-sm mb-3">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" />
                </div>
                <h4 className="font-bold text-brand-green-dark text-[11px] mb-1 leading-tight">{badge.title}</h4>
                <p className="text-[9px] text-brand-black/40 uppercase font-black tracking-widest">{badge.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
