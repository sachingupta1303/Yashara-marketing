"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Map, Truck, Globe } from "lucide-react";

export default function ExportNetwork() {
  const { exportNetwork } = siteContent;

  return (
    <section id="network" className="py-24 bg-brand-green-dark text-brand-white relative overflow-hidden">
      {/* Decorative background map pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dot-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dot-grid)" className="text-brand-gold" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-white/10 text-brand-gold border border-brand-gold/30 font-medium mb-8">
              <Globe className="w-4 h-4" />
              <span>Logistics & Distribution</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {exportNetwork.title}
            </h2>
            
            <p className="text-xl text-brand-cream/80 mb-10 leading-relaxed max-w-xl">
              {exportNetwork.subtitle}
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {exportNetwork.points.map((point, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-brand-white/5 p-4 rounded-xl border border-brand-white/10">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-brand-white">{point}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-12">
              <a href="#contact" className="inline-block bg-brand-gold text-brand-black font-bold px-8 py-4 rounded-full hover:bg-brand-white transition-colors">
                Become a Partner
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-video lg:aspect-square bg-brand-cream-dark/10 rounded-[3rem] p-4 border border-brand-white/10 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-brand-green/20 backdrop-blur-sm z-10 group-hover:backdrop-blur-none transition-all duration-700"></div>
              <img 
                src={exportNetwork.image} 
                alt="Distribution Network" 
                className="w-full h-full object-cover rounded-[2.5rem] opacity-60 mix-blend-overlay group-hover:opacity-100 group-hover:mix-blend-normal transition-all duration-700"
              />
              
              {/* Map/Network Overlay Placeholder */}
              <div className="absolute inset-0 z-20 flex items-center justify-center flex-col pointer-events-none transition-opacity duration-700 group-hover:opacity-0">
                <Map className="w-24 h-24 text-brand-gold opacity-80 drop-shadow-xl mb-4" />
                <p className="text-brand-white font-bold tracking-widest uppercase text-sm bg-brand-black/50 px-4 py-2 rounded-full backdrop-blur-md">
                  Island-Wide Network
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
