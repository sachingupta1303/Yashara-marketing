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
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative group border-4 border-brand-cream-dark bg-brand-cream/20">
              <Image 
                src={about.image} 
                alt="Our Legacy"
                fill
                className="object-contain p-8 transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 via-transparent to-transparent opacity-60"></div>
              
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-brand-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-brand-green/10">
                <p className="text-sm font-bold text-brand-green-dark text-center uppercase tracking-wider">{about.imageCaption}</p>
              </div>
            </div>
            
            <div className="absolute -z-10 -bottom-6 -left-6 w-full h-full bg-brand-gold/20 rounded-[2rem]"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-brand-green-dark mb-6">
              {about.title}
            </h2>
            <div className="w-20 h-1 bg-brand-green rounded-full mb-8"></div>
            
            <div className="space-y-6 text-lg text-brand-black/70 leading-relaxed mb-12 text-balance">
              {about.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {about.stats.map((stat, idx) => (
                <div key={idx} className="bg-brand-cream/50 p-6 rounded-2xl border border-brand-green/10">
                  <div className="text-3xl font-black text-brand-gold mb-1">{stat.value}</div>
                  <div className="text-sm font-bold text-brand-green-dark uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
