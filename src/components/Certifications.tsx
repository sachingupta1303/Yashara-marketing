"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { ShieldCheck } from "lucide-react";

export default function Certifications() {
  const { certifications } = siteContent;

  return (
    <section className="py-20 bg-brand-white relative border-t border-brand-green/10">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3 text-center md:text-left"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-green-dark mb-4">
              {certifications.title}
            </h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto md:mx-0 rounded-full mb-6"></div>
            <p className="text-brand-black/60">
              Committed to maintaining the highest industry standards across our entire supply chain.
            </p>
          </motion.div>

          <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {certifications.badges.map((badge, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-brand-cream/50 border border-brand-cream-dark p-6 rounded-2xl flex flex-col items-center text-center hover:bg-brand-white hover:shadow-lg hover:border-brand-gold/30 transition-all group"
              >
                <div className="w-16 h-16 bg-brand-white rounded-full flex items-center justify-center text-brand-green-dark shadow-sm mb-4 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-brand-green-dark text-sm mb-1">{badge.title}</h4>
                <p className="text-xs text-brand-black/50 uppercase tracking-wider">{badge.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
