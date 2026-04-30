"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import * as Icons from "lucide-react";

export default function WhyChooseUs() {
  const { whyChooseUs } = siteContent;

  return (
    <section id="why-us" className="py-16 bg-brand-cream/50 relative border-t border-brand-green/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-brand-green-dark mb-6"
          >
            {whyChooseUs.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-brand-green mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {whyChooseUs.reasons.map((reason, index) => {
            // @ts-expect-error dynamic icon
            const IconComponent = Icons[reason.icon] || Icons.Check;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-brand-white rounded-[2rem] p-8 hover:-translate-y-2 transition-all duration-300 border border-brand-green/10 hover:border-brand-gold/40 shadow-sm hover:shadow-xl group flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-brand-green/5 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-brand-green group-hover:text-brand-white text-brand-green transition-colors duration-300">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-brand-green-dark group-hover:text-brand-black transition-colors leading-tight">
                  {reason.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
