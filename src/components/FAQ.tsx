"use client";

import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/data/content";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const { faq } = siteContent;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-brand-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-brand-green-dark mb-4 tracking-tight"
          >
            {faq.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-brand-gold mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faq.questions.map((item: any, index: number) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`border rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-brand-green/30 shadow-md bg-brand-cream/20' : 'border-brand-green/5 bg-brand-white hover:border-brand-green/20'}`}
              >
                <button
                  onClick={() => toggleOpen(index)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className={`font-bold text-sm md:text-base pr-4 ${isOpen ? 'text-brand-green-dark' : 'text-brand-black/80'}`}>
                    {item.q}
                  </span>
                  <div className={`w-6 h-6 flex-shrink-0 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-brand-green text-brand-white' : 'bg-brand-cream text-brand-green-dark'}`}>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 text-brand-black/60 text-sm leading-relaxed font-medium">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
