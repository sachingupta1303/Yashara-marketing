"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { ShieldCheck, Cpu, Droplets, FlaskConical, Package, Truck } from "lucide-react";

const stepIcons = [FlaskConical, Cpu, Droplets, FlaskConical, Package, Truck];

export default function Quality() {
  const { quality } = siteContent;

  return (
    <section id="quality" className="py-24 bg-brand-white relative overflow-hidden">
      {/* Decorative Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/5 text-brand-green font-black text-[10px] mb-6 tracking-[0.2em] uppercase"
          >
            <ShieldCheck className="w-4 h-4" />
            Standard Operating Procedures
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-brand-green-dark tracking-tighter mb-6 leading-none"
          >
            {quality.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-black/50 font-medium text-lg"
          >
            {quality.subtitle}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-brand-green/[0.05] -z-10"></div>
          
          {quality.steps.map((step: any, index: number) => {
            const Icon = stepIcons[index % stepIcons.length];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-brand-cream/10 p-10 rounded-[3rem] border border-brand-green/5 hover:bg-brand-white hover:shadow-[0_30px_60px_rgba(31,78,61,0.08)] hover:border-brand-gold/30 transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-sm group-hover:bg-brand-green group-hover:text-brand-white transition-all duration-500">
                    <Icon className="w-8 h-8" />
                  </div>
                  <span className="text-4xl font-black text-brand-green/10 group-hover:text-brand-gold/20 transition-colors">{step.id}</span>
                </div>
                
                <h3 className="text-xl font-black text-brand-green-dark mb-4 tracking-tight group-hover:text-brand-gold transition-colors">
                  {step.title}
                </h3>
                <p className="text-brand-black/60 text-base leading-relaxed font-medium">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
