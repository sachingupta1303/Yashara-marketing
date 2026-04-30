"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { CheckCircle } from "lucide-react";

export default function Quality() {
  const { quality } = siteContent;

  return (
    <section id="quality" className="py-16 bg-brand-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-brand-green-dark mb-4 tracking-tight"
          >
            {quality.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-brand-black/70 font-medium"
          >
            {quality.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-1 bg-brand-gold mx-auto rounded-full mt-6"
          ></motion.div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quality.steps.map((step: any, index: number) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-brand-cream/20 rounded-2xl p-6 border border-brand-green/5 hover:border-brand-gold/30 hover:bg-brand-white transition-all duration-300 relative group"
              >
                <div className="absolute top-4 right-4 text-4xl font-black text-brand-green/5 group-hover:text-brand-green/10 transition-colors select-none">
                  {step.id}
                </div>
                <div className="relative">
                  <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center text-brand-white mb-4 shadow-sm group-hover:bg-brand-gold transition-colors">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-green-dark mb-2">
                    {step.title}
                  </h3>
                  <p className="text-brand-black/60 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
