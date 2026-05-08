"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Phone, MapPin, Mail, Send, Building2, MessageCircle, Clock } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function Contact() {
  const { contact } = siteContent;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Quote Request sent successfully! Our team will contact you soon.");
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-brand-cream/10 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            <div className="relative w-24 h-24 overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl rotate-3">
              <Image
                src={contact.logoSmall}
                alt="Yashara Marketing Logo"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-black text-brand-green-dark mb-6 tracking-tighter leading-none"
          >
            {contact.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-brand-black/60 font-medium"
          >
            {contact.subtitle}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-7xl mx-auto items-start">
          
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white p-10 rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(31,78,61,0.1)] border border-brand-green/5 flex flex-col gap-10">
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-white transition-all duration-500 shadow-inner">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-green-dark mb-2 text-[10px] uppercase tracking-widest opacity-40">Direct Line</h4>
                  <div className="space-y-1">
                    {contact.hotline.map((number: string, idx: number) => (
                      <a key={idx} href={`tel:${number.replace(/[^0-9+]/g, '')}`} className="text-brand-black font-black text-lg block hover:text-brand-gold transition-colors tracking-tight">
                        {number}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-white transition-all duration-500 shadow-inner">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-green-dark mb-2 text-[10px] uppercase tracking-widest opacity-40">Location</h4>
                  <p className="text-brand-black font-black text-lg leading-tight tracking-tight">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-white transition-all duration-500 shadow-inner">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-green-dark mb-2 text-[10px] uppercase tracking-widest opacity-40">Email</h4>
                  <a href={`mailto:${contact.email}`} className="text-brand-black font-black text-lg break-all hover:text-brand-gold transition-colors tracking-tight">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="pt-8 border-t border-brand-green/5">
                <a 
                  href={contact.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-black flex items-center justify-center gap-4 hover:bg-[#128C7E] transition-all shadow-xl shadow-green-500/20 uppercase tracking-[0.2em] text-[10px]"
                >
                  <MessageCircle className="w-6 h-6" />
                  WhatsApp Direct
                </a>
              </div>

            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white p-10 md:p-14 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(31,78,61,0.15)] border border-white relative overflow-hidden">
              <div className="mb-10 flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-black text-brand-green-dark tracking-tighter">Wholesale Inquiry</h3>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Full Name *</label>
                    <input type="text" required className="w-full px-6 py-4 rounded-2xl border-2 border-brand-green/5 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-brand-black placeholder:text-brand-black/20" placeholder="e.g. John Perera" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Organization</label>
                    <input type="text" className="w-full px-6 py-4 rounded-2xl border-2 border-brand-green/5 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-brand-black placeholder:text-brand-black/20" placeholder="e.g. ABC Supermarkets" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Contact No *</label>
                    <input type="tel" required className="w-full px-6 py-4 rounded-2xl border-2 border-brand-green/5 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-brand-black placeholder:text-brand-black/20" placeholder="+94 7X XXX XXXX" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Email *</label>
                    <input type="email" required className="w-full px-6 py-4 rounded-2xl border-2 border-brand-green/5 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-brand-black placeholder:text-brand-black/20" placeholder="office@company.lk" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Product Category</label>
                    <select className="w-full px-6 py-4 rounded-2xl border-2 border-brand-green/5 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-brand-black appearance-none cursor-pointer">
                      <option>Zaara Basmati Series</option>
                      <option>Premium Steam Rice</option>
                      <option>Bulk Sella Rice</option>
                      <option>Mixed Portfolio</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Order Volume</label>
                    <select className="w-full px-6 py-4 rounded-2xl border-2 border-brand-green/5 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-brand-black appearance-none cursor-pointer">
                      <option>Wholesale (10+ Bags)</option>
                      <option>Bulk (1,000kg+)</option>
                      <option>Container Load</option>
                      <option>Retail Partnership</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Message</label>
                  <textarea rows={4} className="w-full px-6 py-4 rounded-2xl border-2 border-brand-green/5 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-brand-black resize-none placeholder:text-brand-black/20" placeholder="Specific requirements or delivery locations?"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-green text-brand-white py-6 rounded-3xl font-black text-xs hover:bg-brand-green-dark transition-all flex items-center justify-center gap-3 disabled:opacity-70 uppercase tracking-[0.3em] shadow-2xl shadow-brand-green/20"
                >
                  {isSubmitting ? "Processing..." : <><Send className="w-5 h-5" /> Submit Quote Request</>}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
