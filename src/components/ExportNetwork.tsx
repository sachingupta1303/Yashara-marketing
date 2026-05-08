"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import Image from "next/image";
import { Globe, MapPin, Truck, ShieldCheck } from "lucide-react";

export default function ExportNetwork() {
  const { exportNetwork } = siteContent;

  return (
    <section className="py-24 bg-brand-white relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-green/5 -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold font-black text-[10px] mb-8 tracking-[0.2em] uppercase"
            >
              <Globe className="w-4 h-4" />
              Islandwide Distribution
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-black text-brand-green-dark tracking-tighter mb-8 leading-none">
              {exportNetwork.title}
            </h2>
            
            <p className="text-brand-black/50 font-medium text-lg mb-10 leading-relaxed">
              {exportNetwork.subtitle}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {exportNetwork.points.map((point: string, idx: number) => (
                <div key={idx} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-brand-white transition-all duration-500">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span className="text-brand-green-dark font-bold text-sm uppercase tracking-wide leading-tight mt-3">{point}</span>
                </div>
              ))}
            </div>

            <div className="p-8 bg-brand-cream/10 rounded-[2.5rem] border border-brand-green/5 flex items-center gap-6">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-gold shadow-sm">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-black text-brand-green-dark text-lg leading-tight">National Logistics Hub</h4>
                <p className="text-brand-black/40 text-xs font-bold uppercase tracking-widest mt-1">Operating from Colombo, Serving all districts</p>
              </div>
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-video lg:aspect-square rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white bg-brand-cream/5">
              <Image
                src={exportNetwork.image}
                alt="Distribution Network"
                fill
                className="object-contain p-12"
              />
              
              {/* Trust Badge overlay */}
              <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-sm p-6 rounded-[2rem] shadow-xl border border-brand-green/5 flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center text-brand-white">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-black text-brand-green-dark uppercase tracking-widest">Reliable</div>
                  <div className="text-[10px] font-bold text-brand-black/40 uppercase tracking-tight">Logistics Network</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
