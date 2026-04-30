"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import * as Icons from "lucide-react";

export default function WhyChooseUs() {
  const { whyChooseUs } = siteContent;

  return (
    <section id="why-us" className="py-16 bg-brand-cream/50 relative border-t border-brand-green/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-brand-green-dark mb-4 tracking-tight"
          >
            {whyChooseUs.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-brand-gold mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {whyChooseUs.reasons.map((reason: any, index: number) => {
            // @ts-expect-error dynamic icon
            const IconComponent = Icons[reason.icon] || Icons.Check;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-brand-white rounded-2xl p-6 transition-all duration-300 border border-brand-green/5 hover:border-brand-gold/30 shadow-sm hover:shadow-md flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-brand-green/5 rounded-xl flex items-center justify-center shadow-inner text-brand-green group-hover:bg-brand-green group-hover:text-brand-white transition-colors duration-300 flex-shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-sm md:text-base font-bold text-brand-green-dark leading-tight">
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
