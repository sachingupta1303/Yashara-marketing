"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const { testimonials } = siteContent;

  return (
    <section className="py-16 bg-brand-cream/20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-brand-green-dark mb-4 tracking-tight"
          >
            {testimonials.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-brand-gold mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.reviews.map((review: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-brand-white p-6 rounded-2xl shadow-sm border border-brand-green/5 relative group hover:shadow-md transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-brand-gold/10 absolute top-4 right-4" />
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-brand-green/5 rounded-full flex items-center justify-center text-brand-green-dark font-bold text-base border border-brand-green/10">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-brand-green-dark text-sm">{review.author}</h4>
                  <div className="flex text-brand-gold gap-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                </div>
              </div>
              
              <p className="text-brand-black/70 italic leading-relaxed text-sm font-medium">
                &quot;{review.quote}&quot;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
