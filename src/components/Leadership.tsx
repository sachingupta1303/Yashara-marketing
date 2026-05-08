"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

export default function Leadership() {
  const { leadership } = siteContent;

  return (
    <section id="leadership" className="py-24 bg-brand-green-dark text-brand-white relative overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-gold rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-green-light rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold font-bold text-[10px] mb-6 tracking-[0.2em] uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
            Leading Heads
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mb-6 tracking-tighter text-white"
          >
            {leadership.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-cream/60 text-lg md:text-xl font-medium leading-relaxed"
          >
            {leadership.subtitle}
          </motion.p>
        </div>

        <div className="space-y-32">
          {leadership.members.map((member, index) => (
            <div key={index} className={`grid lg:grid-cols-12 gap-12 lg:gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              
              {/* Image Side */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div className="relative group">
                  {/* Decorative Frame */}
                  <div className={`absolute inset-0 border-2 border-brand-gold/30 rounded-[3rem] -z-10 ${index % 2 === 0 ? 'translate-x-4 translate-y-4' : '-translate-x-4 translate-y-4'}`}></div>
                  
                  <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-brand-green-light/20 bg-brand-green">
                    <Image 
                      src={member.image} 
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-1000"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                    {/* Dark overlay on hover */}
                    <div className="absolute inset-0 bg-brand-green-dark/20 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  
                  {/* Experience Badge */}
                  <div className={`absolute -bottom-6 ${index % 2 === 0 ? '-left-6' : '-right-6'} glass-dark p-6 rounded-3xl border border-brand-gold/30 shadow-2xl`}>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-black text-brand-gold leading-none">{member.experience}</div>
                        <div className="text-[8px] text-white/60 font-bold uppercase tracking-widest mt-1 whitespace-nowrap">{member.experienceLabel}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Content Side */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1 text-right' : 'lg:order-2'}`}
              >
                <h3 className="text-4xl md:text-5xl font-black mb-3 tracking-tighter text-white">
                  {member.name}
                </h3>
                <div className={`text-xl font-bold text-brand-gold mb-8 tracking-wide uppercase flex items-center gap-4 ${index % 2 === 1 ? 'justify-end' : ''}`}>
                  {index % 2 === 0 && <span className="h-[1px] w-12 bg-brand-gold/50"></span>}
                  {member.role}
                  {index % 2 === 1 && <span className="h-[1px] w-12 bg-brand-gold/50"></span>}
                </div>
                
                <div className="space-y-6 relative mb-10">
                  {member.bio.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-brand-cream/80 leading-relaxed font-medium text-lg text-pretty">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className={`flex items-center gap-4 ${index % 2 === 1 ? 'justify-end' : ''}`}>
                  {member.linkedin && (
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-brand-cream hover:bg-brand-gold hover:text-brand-green-dark transition-all duration-300 font-bold text-sm"
                    >
                      LinkedIn Profile
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {index === 0 && (
                     <div className="text-2xl font-display italic text-brand-gold opacity-50">
                        Prem Lal
                     </div>
                  )}
                </div>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
