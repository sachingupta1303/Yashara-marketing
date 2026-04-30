"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Phone, MapPin, Mail, Send, Building2, MessageCircle } from "lucide-react";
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
    <section id="contact" className="py-16 bg-brand-cream/10 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-green/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            <div className="relative w-20 h-20 overflow-hidden rounded-3xl border-4 border-brand-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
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
            className="text-4xl md:text-5xl lg:text-7xl font-black text-brand-green-dark mb-6 tracking-tighter"
          >
            {contact.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-brand-black/60 mb-8 font-medium text-balance"
          >
            {contact.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1.5 bg-brand-gold mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-7xl mx-auto items-start">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-brand-white p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(31,78,61,0.05)] border border-brand-green/5 flex flex-col gap-8">
              
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-brand-white transition-all duration-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-green-dark mb-2 text-xs uppercase tracking-widest opacity-50">Sales & Hotline</h4>
                  <div className="space-y-1">
                    {contact.hotline.map((number, idx) => (
                      <a key={idx} href={`tel:${number.replace(/[^0-9+]/g, '')}`} className="text-brand-black font-black text-xl block hover:text-brand-gold transition-colors tracking-tight">
                        {number}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-brand-white transition-all duration-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-green-dark mb-2 text-xs uppercase tracking-widest opacity-50">Head Office</h4>
                  <p className="text-brand-black font-bold text-lg leading-snug tracking-tight">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-brand-white transition-all duration-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-brand-green-dark mb-2 text-xs uppercase tracking-widest opacity-50">Email Inquiries</h4>
                  <a href={`mailto:${contact.email}`} className="text-brand-black font-black text-lg break-all hover:text-brand-gold transition-colors tracking-tight">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-brand-green/5">
                <a 
                  href={`https://wa.me/${contact.hotline[0].replace(/[^0-9]/g, '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-[#128C7E] transition-all transform hover:-translate-y-1 shadow-xl shadow-green-500/20 uppercase tracking-[0.2em] text-xs"
                >
                  <MessageCircle className="w-6 h-6" />
                  Chat on WhatsApp
                </a>
              </div>

            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="lg:col-span-3 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-green to-brand-gold rounded-[3rem] transform rotate-2 opacity-10 group-hover:rotate-1 transition-transform duration-700"></div>
            
            <div className="relative bg-brand-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-brand-white backdrop-blur-sm z-10">
              <div className="mb-12 flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-brand-green-dark tracking-tighter">Wholesale Inquiry</h3>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-[0.2em] opacity-60 ml-1">Full Name *</label>
                    <input type="text" required className="w-full px-6 py-5 rounded-2xl border-2 border-brand-cream bg-brand-cream/20 focus:outline-none focus:ring-0 focus:border-brand-green transition-all font-bold text-brand-black placeholder:text-brand-black/20" placeholder="John Doe" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-[0.2em] opacity-60 ml-1">Company Name</label>
                    <input type="text" className="w-full px-6 py-5 rounded-2xl border-2 border-brand-cream bg-brand-cream/20 focus:outline-none focus:ring-0 focus:border-brand-green transition-all font-bold text-brand-black placeholder:text-brand-black/20" placeholder="ABC Traders Pvt Ltd" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-[0.2em] opacity-60 ml-1">Phone Number *</label>
                    <input type="tel" required className="w-full px-6 py-5 rounded-2xl border-2 border-brand-cream bg-brand-cream/20 focus:outline-none focus:ring-0 focus:border-brand-green transition-all font-bold text-brand-black placeholder:text-brand-black/20" placeholder="+94 7X XXX XXXX" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-[0.2em] opacity-60 ml-1">Email Address *</label>
                    <input type="email" required className="w-full px-6 py-5 rounded-2xl border-2 border-brand-cream bg-brand-cream/20 focus:outline-none focus:ring-0 focus:border-brand-green transition-all font-bold text-brand-black placeholder:text-brand-black/20" placeholder="sales@abctraders.lk" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-[0.2em] opacity-60 ml-1">Product Interest</label>
                    <div className="relative">
                      <select className="w-full px-6 py-5 rounded-2xl border-2 border-brand-cream bg-brand-cream/20 focus:outline-none focus:ring-0 focus:border-brand-green transition-all font-bold text-brand-black appearance-none cursor-pointer">
                        <option>Zaara Basmati</option>
                        <option>Premium Steam Rice</option>
                        <option>Golden Sella Rice</option>
                        <option>Creamy Sella Rice</option>
                        <option>Mixed Wholesale</option>
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-[0.2em] opacity-60 ml-1">Estimated Quantity</label>
                    <div className="relative">
                      <select className="w-full px-6 py-5 rounded-2xl border-2 border-brand-cream bg-brand-cream/20 focus:outline-none focus:ring-0 focus:border-brand-green transition-all font-bold text-brand-black appearance-none cursor-pointer">
                        <option>Less than 1,000 kg</option>
                        <option>1,000 kg - 5,000 kg</option>
                        <option>5,000 kg - 20,000 kg</option>
                        <option>20ft Container Load</option>
                        <option>40ft Container Load</option>
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-brand-green-dark uppercase tracking-[0.2em] opacity-60 ml-1">Additional Message</label>
                  <textarea rows={4} className="w-full px-6 py-5 rounded-2xl border-2 border-brand-cream bg-brand-cream/20 focus:outline-none focus:ring-0 focus:border-brand-green transition-all font-bold text-brand-black resize-none placeholder:text-brand-black/20" placeholder="Any specific requirements or delivery locations?"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-green text-brand-white py-6 rounded-2xl font-black text-sm hover:bg-brand-green-dark hover:shadow-2xl hover:shadow-brand-green/30 transition-all flex items-center justify-center gap-3 disabled:opacity-70 uppercase tracking-[0.3em] shadow-xl group"
                >
                  {isSubmitting ? "Submitting..." : <><Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Send Quote Request</>}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
