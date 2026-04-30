"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { CheckCircle2, Box, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Products() {
  const { products } = siteContent;

  return (
    <section id="products" className="py-16 bg-brand-cream/30 relative">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-brand-white to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 rounded-full bg-brand-green/10 text-brand-green font-black text-[10px] uppercase tracking-widest mb-4"
          >
            Our Collection
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-green-dark mb-6 tracking-tighter"
          >
            {products.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1.5 bg-brand-gold mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-brand-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(31,78,61,0.15)] transition-all duration-700 group flex flex-col border border-brand-green/5 relative"
            >
              <div className="aspect-[4/5] relative overflow-hidden bg-brand-cream/20 flex-shrink-0 p-10">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative w-full h-full">
                  <Image 
                    src={item.image} 
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain transition-all duration-700 group-hover:scale-110 group-hover:rotate-2 drop-shadow-2xl"
                  />
                </div>
                
                {/* Float Badge */}
                <div className="absolute top-8 left-8">
                  <span className="bg-brand-green/90 backdrop-blur-md text-brand-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] shadow-lg border border-brand-white/20">
                    {item.category}
                  </span>
                </div>
                
                {/* Floating Arrow */}
                <div className="absolute bottom-8 right-8 w-12 h-12 bg-brand-white rounded-full flex items-center justify-center shadow-xl border border-brand-green/5 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <ArrowUpRight className="text-brand-green w-6 h-6" />
                </div>
              </div>

              <div className="p-10 flex flex-col flex-grow relative bg-brand-white">
                <h3 className="text-2xl font-black text-brand-green-dark mb-4 leading-tight group-hover:text-brand-green transition-colors tracking-tight">
                  {item.name}
                </h3>
                <p className="text-brand-black/60 mb-8 flex-grow text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
                
                <div className="bg-brand-cream/50 p-6 rounded-3xl mb-8 border border-brand-green/5 group-hover:border-brand-gold/20 transition-colors">
                  <div className="flex items-center gap-2 mb-4 text-brand-green-dark font-black text-[10px] uppercase tracking-[0.2em]">
                    <Box className="w-4 h-4 text-brand-gold" />
                    Packaging Sizes
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {item.packaging.map((size, idx) => (
                      <span key={idx} className="bg-brand-white px-3 py-1.5 rounded-xl text-[10px] font-black text-brand-green-dark shadow-sm border border-brand-green/10 group-hover:border-brand-gold/20 transition-all">
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="inline-flex items-center gap-3 text-[10px] font-black text-brand-green bg-brand-green/5 px-5 py-3 rounded-2xl mt-auto w-fit border border-brand-green/10 uppercase tracking-widest group-hover:bg-brand-green group-hover:text-brand-white transition-all duration-500">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
