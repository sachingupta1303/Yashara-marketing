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
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-6"
          >
            <div className="relative w-16 h-16 overflow-hidden rounded-2xl border-2 border-brand-white shadow-lg">
              <Image
                src={contact.logoSmall}
                alt="Yashara Marketing Logo"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-brand-green-dark mb-4 tracking-tight"
          >
            {contact.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-brand-black/70 mb-6 font-medium"
          >
            {contact.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-1 bg-brand-gold mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-brand-white p-8 rounded-3xl shadow-sm border border-brand-green/5 flex flex-col gap-6">
              
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-brand-green/5 rounded-xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-brand-white transition-colors duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-green-dark mb-1 text-[10px] uppercase tracking-widest opacity-40">Sales & Hotline</h4>
                  <div className="space-y-0.5">
                    {contact.hotline.map((number: string, idx: number) => (
                      <a key={idx} href={`tel:${number.replace(/[^0-9+]/g, '')}`} className="text-brand-black font-bold text-base block hover:text-brand-gold transition-colors">
                        {number}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-brand-green/5 rounded-xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-brand-white transition-colors duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-green-dark mb-1 text-[10px] uppercase tracking-widest opacity-40">Head Office</h4>
                  <p className="text-brand-black font-bold text-base leading-snug">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-brand-green/5 rounded-xl flex items-center justify-center text-brand-green flex-shrink-0 group-hover:bg-brand-green group-hover:text-brand-white transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-green-dark mb-1 text-[10px] uppercase tracking-widest opacity-40">Email Inquiries</h4>
                  <a href={`mailto:${contact.email}`} className="text-brand-black font-bold text-base break-all hover:text-brand-gold transition-colors">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-brand-green/5">
                <a 
                  href={contact.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#128C7E] transition-all shadow-md shadow-green-500/10 uppercase tracking-widest text-[10px]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </div>

            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-brand-white p-8 md:p-10 rounded-3xl shadow-sm border border-brand-green/5 relative overflow-hidden">
              <div className="mb-8 flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-gold/10 rounded-xl flex items-center justify-center text-brand-gold">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold text-brand-green-dark tracking-tight">Wholesale Inquiry</h3>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Full Name *</label>
                    <input type="text" required className="w-full px-5 py-3.5 rounded-xl border border-brand-green/10 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-sm text-brand-black" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Company Name</label>
                    <input type="text" className="w-full px-5 py-3.5 rounded-xl border border-brand-green/10 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-sm text-brand-black" placeholder="ABC Traders Pvt Ltd" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Phone Number *</label>
                    <input type="tel" required className="w-full px-5 py-3.5 rounded-xl border border-brand-green/10 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-sm text-brand-black" placeholder="+94 7X XXX XXXX" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Email Address *</label>
                    <input type="email" required className="w-full px-5 py-3.5 rounded-xl border border-brand-green/10 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-sm text-brand-black" placeholder="sales@company.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Product Interest</label>
                    <select className="w-full px-5 py-3.5 rounded-xl border border-brand-green/10 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-sm text-brand-black appearance-none cursor-pointer">
                      <option>Zaara Basmati Rice</option>
                      <option>Zaara Biryani Rice</option>
                      <option>Retail Packaging Range</option>
                      <option>Wholesale Bulk Order</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Estimated Quantity</label>
                    <select className="w-full px-5 py-3.5 rounded-xl border border-brand-green/10 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-sm text-brand-black appearance-none cursor-pointer">
                      <option>Less than 500 kg</option>
                      <option>500 kg - 2,000 kg</option>
                      <option>2,000 kg - 10,000 kg</option>
                      <option>Bulk Container Load</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-brand-green-dark uppercase tracking-widest opacity-50 ml-1">Additional Message</label>
                  <textarea rows={3} className="w-full px-5 py-3.5 rounded-xl border border-brand-green/10 bg-brand-cream/10 focus:outline-none focus:border-brand-green transition-all font-bold text-sm text-brand-black resize-none" placeholder="Any specific requirements?"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-green text-brand-white py-4 rounded-xl font-bold text-xs hover:bg-brand-green-dark transition-all flex items-center justify-center gap-3 disabled:opacity-70 uppercase tracking-widest shadow-lg"
                >
                  {isSubmitting ? "Submitting..." : <><Send className="w-4 h-4" /> Send Quote Request</>}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
