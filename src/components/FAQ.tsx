"use client";

import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/data/content";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const { faq } = siteContent;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-brand-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/5 text-brand-green font-black text-[10px] mb-6 tracking-[0.2em] uppercase"
          >
            <HelpCircle className="w-4 h-4" />
            Support Center
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-brand-green-dark tracking-tighter leading-none"
          >
            {faq.title}
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faq.questions.map((item: any, index: number) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`group rounded-3xl overflow-hidden transition-all duration-500 ${isOpen ? 'bg-brand-cream/20 shadow-xl border border-brand-green/10' : 'bg-white border border-brand-green/5 hover:border-brand-green/20'}`}
              >
                <button
                  onClick={() => toggleOpen(index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className={`font-black text-lg md:text-xl pr-8 tracking-tight transition-colors ${isOpen ? 'text-brand-green-dark' : 'text-brand-black/70 group-hover:text-brand-green-dark'}`}>
                    {item.q}
                  </span>
                  <div className={`w-10 h-10 flex-shrink-0 rounded-2xl flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-brand-green text-white rotate-180' : 'bg-brand-cream/50 text-brand-green-dark'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-8 pb-8 text-brand-black/60 text-lg leading-relaxed font-medium">
                        <div className="w-full h-[1px] bg-brand-green/10 mb-6"></div>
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
