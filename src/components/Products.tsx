"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { CheckCircle2, Box } from "lucide-react";

export default function Products() {
  const { products } = siteContent;

  return (
    <section id="products" className="py-24 bg-brand-cream/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-brand-green-dark mb-6"
          >
            {products.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-brand-green mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group border border-brand-green/10 flex flex-col"
            >
              <div className="aspect-[4/3] relative overflow-hidden bg-brand-cream flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-brand-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-green uppercase tracking-wider shadow-sm">
                  {item.category}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-brand-green-dark mb-3 leading-tight">
                  {item.name}
                </h3>
                <p className="text-brand-black/70 mb-6 flex-grow text-sm leading-relaxed">
                  {item.description}
                </p>
                
                <div className="bg-brand-cream/50 p-4 rounded-xl mb-6 border border-brand-cream-dark">
                  <div className="flex items-center gap-2 mb-2 text-brand-green-dark font-bold text-sm">
                    <Box className="w-4 h-4 text-brand-gold" />
                    Packaging Sizes
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.packaging.map((size, idx) => (
                      <span key={idx} className="bg-brand-white px-2 py-1 rounded text-xs font-semibold text-brand-black/60 shadow-sm border border-brand-cream-dark">
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 text-sm font-bold text-brand-green bg-brand-green/10 px-4 py-2 rounded-xl mt-auto w-fit">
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
