"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { ShieldCheck, Award, Verified, CheckCircle } from "lucide-react";

export default function Certifications() {
  const { certifications } = siteContent;

  return (
    <section className="py-20 bg-brand-white border-t border-brand-green/5 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold font-black text-[10px] mb-6 tracking-[0.2em] uppercase"
            >
              <Verified className="w-4 h-4" />
              Compliance
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-black text-brand-green-dark tracking-tighter mb-6 leading-none">
              {certifications.title}
            </h2>
            <p className="text-brand-black/50 font-medium text-base max-w-sm">
              We adhere to strict international and local standards to ensure food safety and purity.
            </p>
          </div>

          <div className="lg:w-2/3 w-full">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {certifications.badges.map((badge: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-brand-cream/10 p-6 rounded-[2rem] border border-brand-green/5 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl hover:border-brand-gold/30 transition-all duration-500"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-gold shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-black text-brand-green-dark text-[10px] uppercase tracking-wider mb-1 leading-tight group-hover:text-brand-gold transition-colors">{badge.title}</h4>
                  <p className="text-[8px] text-brand-black/40 font-black uppercase tracking-widest">{badge.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
