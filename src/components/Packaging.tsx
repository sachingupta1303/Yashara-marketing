"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { PackageSearch, Users } from "lucide-react";

export default function Packaging() {
  const { packaging } = siteContent;

  return (
    <section id="packaging" className="py-24 bg-brand-green/5 relative border-y border-brand-green/10">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-brand-green-dark mb-6"
          >
            {packaging.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-black/70"
          >
            {packaging.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-brand-green mx-auto rounded-full mt-8"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {packaging.options.map((option, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-brand-white p-8 rounded-[2rem] shadow-sm border border-brand-cream-dark hover:shadow-lg transition-shadow group flex flex-col"
            >
              <div className="w-14 h-14 bg-brand-cream-dark rounded-2xl flex items-center justify-center text-brand-green-dark mb-6 group-hover:bg-brand-green group-hover:text-brand-white transition-colors">
                <PackageSearch className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-brand-green-dark mb-4">
                {option.title}
              </h3>
              <p className="text-brand-black/70 mb-8 flex-grow">
                {option.description}
              </p>
              
              <div className="pt-6 border-t border-brand-cream-dark mt-auto">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-brand-black/50 uppercase font-bold tracking-wider block mb-1">Suitable For</span>
                    <span className="text-sm font-medium text-brand-green-dark">{option.suitableFor}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
