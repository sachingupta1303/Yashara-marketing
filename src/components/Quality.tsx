"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { CheckCircle } from "lucide-react";

export default function Quality() {
  const { quality } = siteContent;

  return (
    <section id="quality" className="py-24 bg-brand-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-brand-green-dark mb-6"
          >
            {quality.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-black/70"
          >
            {quality.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-brand-gold mx-auto rounded-full mt-8"
          ></motion.div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {quality.steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-brand-cream/50 rounded-[2rem] p-8 border border-brand-green/10 hover:border-brand-gold/40 hover:shadow-xl hover:bg-brand-white transition-all duration-300 relative group"
              >
                <div className="absolute top-6 right-6 text-6xl font-black text-brand-green/5 group-hover:text-brand-green/10 transition-colors z-0 select-none">
                  {step.id}
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-brand-green rounded-xl flex items-center justify-center text-brand-white mb-6 shadow-lg shadow-brand-green/20">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-green-dark mb-3">
                    {step.title}
                  </h3>
                  <p className="text-brand-black/70 leading-relaxed">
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
