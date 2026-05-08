"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import Image from "next/image";
import { Award, Target, Users, Landmark } from "lucide-react";

export default function About() {
  const { about } = siteContent;
  
  const iconMap = [Award, Landmark, Users, Target];

  return (
    <section id="about" className="py-24 bg-brand-cream/10 relative overflow-hidden">
      {/* Decorative Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Image Side with Decorative Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
              <Image 
                src={about.image} 
                alt="Yashara Marketing Legacy"
                fill
                className="object-contain p-8"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 bg-brand-green-dark text-brand-gold p-8 rounded-[2rem] shadow-2xl border-4 border-white z-20">
              <div className="text-4xl font-black leading-none mb-1">30+</div>
              <div className="text-[10px] font-black uppercase tracking-widest opacity-80">Years of<br/>Excellence</div>
            </div>

            {/* Decorative Frame */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border-2 border-brand-gold/20 rounded-[4rem] -z-10 rotate-3"></div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold font-black text-[10px] mb-6 tracking-[0.2em] uppercase">
              Our Legacy
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-brand-green-dark mb-8 tracking-tighter leading-tight">
              {about.title}
            </h2>
            
            <div className="space-y-6 mb-10">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-brand-black/70 leading-relaxed font-medium text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
              {about.stats.map((stat, index) => {
                const Icon = iconMap[index % iconMap.length];
                return (
                  <div key={index} className="flex items-center gap-4 group">
                    <div className="w-14 h-14 bg-white border border-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green shadow-sm group-hover:bg-brand-green group-hover:text-brand-white transition-all duration-500">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-brand-green-dark leading-none mb-1">{stat.value}</div>
                      <div className="text-[10px] font-bold text-brand-black/40 uppercase tracking-widest">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
