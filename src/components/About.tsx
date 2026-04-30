"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import Image from "next/image";

export default function About() {
  const { about } = siteContent;

  return (
    <section id="about" className="py-16 bg-brand-white relative overflow-hidden border-b border-brand-green/10">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-brand-green-dark tracking-tight">
              {about.title}
            </h2>
            
            <div className="space-y-4 mb-8">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-brand-black/70 leading-relaxed font-medium">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="bg-brand-cream/30 border-l-4 border-brand-gold p-5 rounded-r-xl mb-8">
              <p className="text-brand-green-dark font-bold italic">
                "{about.quote}"
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {about.stats.map((stat, index) => (
                <div key={index} className="bg-brand-white border border-brand-green/10 p-4 rounded-xl shadow-sm text-center">
                  <div className="text-2xl font-black text-brand-gold mb-1">{stat.value}</div>
                  <div className="text-[10px] font-bold text-brand-green-dark uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-brand-green/10 bg-brand-cream/10 p-6">
              <Image 
                src={about.image} 
                alt="About Yashara Marketing"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
