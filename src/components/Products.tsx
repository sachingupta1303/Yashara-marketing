"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { CheckCircle } from "lucide-react";
import Image from "next/image";

export default function Products() {
  const { products } = siteContent;

  return (
    <section id="products" className="py-16 bg-brand-cream/30 relative">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-brand-white to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold font-bold text-xs mb-4 tracking-widest uppercase"
          >
            Product Range
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-brand-green-dark mb-4 tracking-tight"
          >
            {products.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-1 bg-brand-gold mx-auto rounded-full mt-4"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.items.map((item: any, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-brand-white rounded-2xl p-6 border border-brand-green/10 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col h-full"
            >
              <div className="relative aspect-[4/3] mb-6 overflow-hidden rounded-xl bg-brand-cream/10 p-4 border border-brand-green/5">
                {item.image ? (
                  <Image 
                    src={item.image} 
                    alt={item.name}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-brand-cream/20 rounded-lg text-brand-green/40 text-xs font-bold uppercase tracking-widest">
                    No Image
                  </div>
                )}
                
                {/* Badge */}
                <div className="absolute top-3 right-3 bg-brand-gold text-brand-white text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm z-10">
                  {item.label}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {item.tags.map((tag: string, tagIndex: number) => (
                  <span 
                    key={tagIndex} 
                    className="text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-brand-green/5 text-brand-green-dark border border-brand-green/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-bold text-brand-green-dark mb-3 leading-tight">
                {item.name}
              </h3>
              
              <p className="text-brand-black/60 text-sm mb-6 flex-grow leading-relaxed font-medium">
                {item.description}
              </p>

              <div className="pt-4 border-t border-brand-green/10 flex items-center justify-between mt-auto">
                <div className="text-[10px] font-bold text-brand-green-dark uppercase tracking-wide">
                  {item.sizes}
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-green/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-brand-white transition-colors duration-300">
                  <CheckCircle className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
