"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const { testimonials } = siteContent;

  return (
    <section className="py-16 bg-brand-cream-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-white rounded-full blur-[120px] opacity-60 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-brand-green-dark mb-6"
          >
            {testimonials.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-brand-gold mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-brand-white p-8 rounded-[2rem] shadow-sm relative group hover:shadow-xl transition-shadow"
            >
              <Quote className="w-12 h-12 text-brand-gold/20 absolute top-6 right-6 group-hover:text-brand-gold/40 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green-dark font-bold text-xl">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-brand-green-dark">{review.author}</h4>
                  <div className="flex text-brand-gold text-sm">
                    ★★★★★
                  </div>
                </div>
              </div>
              
              <p className="text-brand-black/70 italic leading-relaxed relative z-10">
                &quot;{review.quote}&quot;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
