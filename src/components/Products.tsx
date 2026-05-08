"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { CheckCircle, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Products() {
  const { products } = siteContent;

  return (
    <section id="products" className="py-24 bg-brand-white relative">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold font-black text-[10px] mb-6 tracking-[0.2em] uppercase"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse"></div>
              Premium Selection
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black text-brand-green-dark tracking-tighter leading-none"
            >
              {products.title}
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-brand-black/50 font-medium max-w-sm"
          >
            Sourced from the finest paddies and processed with cutting-edge technology to ensure peak aroma and length.
          </motion.p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.items.map((item: any, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col h-full"
            >
              <div className="relative aspect-[4/5] mb-8 overflow-hidden rounded-[3rem] bg-brand-cream/10 border border-brand-green/5 p-8 transition-all duration-700 group-hover:shadow-[0_40px_80px_-20px_rgba(31,78,61,0.1)] group-hover:-translate-y-2">
                <div className="absolute inset-0 bg-white shadow-inner opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="relative w-full h-full">
                  <Image 
                    src={item.image} 
                    alt={item.name}
                    fill
                    className="object-contain transition-all duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                
                {/* Wholesale Badge */}
                <div className="absolute top-6 right-6 bg-brand-green-dark text-brand-gold text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-xl border border-brand-gold/20 z-10">
                  {item.label}
                </div>

                {/* Quick Action Button */}
                <div className="absolute bottom-6 right-6 w-12 h-12 bg-brand-white rounded-full flex items-center justify-center text-brand-green-dark shadow-xl scale-0 group-hover:scale-100 transition-transform duration-500 z-20">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>

              <div className="px-2">
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map((tag: string, tagIndex: number) => (
                    <span 
                      key={tagIndex} 
                      className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-brand-gold/5 text-brand-gold border border-brand-gold/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-black text-brand-green-dark mb-3 leading-none tracking-tight group-hover:text-brand-gold transition-colors">
                  {item.name}
                </h3>
                
                <p className="text-brand-black/60 text-base mb-6 leading-relaxed font-medium line-clamp-2">
                  {item.description}
                </p>

                <div className="pt-6 border-t border-brand-green/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-brand-black/30 uppercase tracking-[0.2em] mb-1">Packaging Sizes</span>
                    <span className="text-sm font-bold text-brand-green-dark uppercase tracking-tight">{item.sizes.replace('Available Sizes: ', '')}</span>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-brand-green/5 flex items-center justify-center text-brand-green transition-all duration-300 group-hover:bg-brand-green group-hover:text-brand-white">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a href="#contact" className="inline-flex items-center gap-4 text-brand-green-dark font-black uppercase tracking-[0.3em] text-xs hover:text-brand-gold transition-colors group">
            Download Product Catalog
            <div className="w-10 h-10 rounded-full border border-brand-green/10 flex items-center justify-center group-hover:border-brand-gold transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
