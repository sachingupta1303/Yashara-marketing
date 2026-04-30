"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Phone, MapPin, Mail, Send, Building2 } from "lucide-react";
import { useState } from "react";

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
    <section id="contact" className="py-24 bg-brand-green/5 relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-green-light rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/30 rounded-full blur-[120px]"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-brand-green-dark mb-6"
          >
            {contact.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-black/70 mb-8"
          >
            {contact.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-brand-green mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-7xl mx-auto items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-brand-white p-8 rounded-3xl shadow-md border border-brand-green/20 hover:shadow-xl transition-shadow flex flex-col gap-6">
              
              <div className="flex items-start gap-4 pb-6 border-b border-brand-green/10">
                <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-green-dark mb-2">Sales & Hotline</h4>
                  {contact.hotline.map((number, idx) => (
                    <p key={idx} className="text-brand-black/80 font-medium text-lg">{number}</p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4 pb-6 border-b border-brand-green/10">
                <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-green-dark mb-2">Head Office</h4>
                  <p className="text-brand-black/80 font-medium">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-green-dark mb-2">Email Inquiries</h4>
                  <p className="text-brand-black/80 font-medium break-all">{contact.email}</p>
                </div>
              </div>

              <div className="pt-6 mt-2 flex flex-col gap-3">
                <a href={`https://wa.me/${contact.hotline[0].replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-full bg-[#25D366] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-colors">
                  Chat on WhatsApp
                </a>
              </div>

            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-brand-green to-brand-gold rounded-[2.5rem] transform rotate-1 opacity-40 scale-[1.02]"></div>
            
            <div className="relative bg-brand-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-2 border-brand-white backdrop-blur-sm z-10">
              <div className="mb-8 flex items-center gap-3">
                <Building2 className="text-brand-green w-8 h-8" />
                <h3 className="text-3xl font-bold text-brand-green-dark">Wholesale Inquiry</h3>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-brand-green-dark">Full Name *</label>
                    <input type="text" required className="w-full px-4 py-3.5 rounded-xl border-2 border-brand-cream bg-brand-cream/50 focus:outline-none focus:ring-0 focus:border-brand-green transition-colors font-medium text-brand-black" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-brand-green-dark">Company Name</label>
                    <input type="text" className="w-full px-4 py-3.5 rounded-xl border-2 border-brand-cream bg-brand-cream/50 focus:outline-none focus:ring-0 focus:border-brand-green transition-colors font-medium text-brand-black" placeholder="ABC Traders Pvt Ltd" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-brand-green-dark">Phone Number *</label>
                    <input type="tel" required className="w-full px-4 py-3.5 rounded-xl border-2 border-brand-cream bg-brand-cream/50 focus:outline-none focus:ring-0 focus:border-brand-green transition-colors font-medium text-brand-black" placeholder="+94 7X XXX XXXX" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-brand-green-dark">Email Address *</label>
                    <input type="email" required className="w-full px-4 py-3.5 rounded-xl border-2 border-brand-cream bg-brand-cream/50 focus:outline-none focus:ring-0 focus:border-brand-green transition-colors font-medium text-brand-black" placeholder="sales@abctraders.lk" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-brand-green-dark">Product Interest</label>
                    <select className="w-full px-4 py-3.5 rounded-xl border-2 border-brand-cream bg-brand-cream/50 focus:outline-none focus:ring-0 focus:border-brand-green transition-colors font-medium text-brand-black appearance-none">
                      <option>Zaara Basmati</option>
                      <option>Premium Steam Rice</option>
                      <option>Golden Sella Rice</option>
                      <option>Creamy Sella Rice</option>
                      <option>Mixed Wholesale</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-brand-green-dark">Estimated Quantity</label>
                    <select className="w-full px-4 py-3.5 rounded-xl border-2 border-brand-cream bg-brand-cream/50 focus:outline-none focus:ring-0 focus:border-brand-green transition-colors font-medium text-brand-black appearance-none">
                      <option>Less than 1,000 kg</option>
                      <option>1,000 kg - 5,000 kg</option>
                      <option>5,000 kg - 20,000 kg</option>
                      <option>20ft Container Load</option>
                      <option>40ft Container Load</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-brand-green-dark">Additional Message</label>
                  <textarea rows={3} className="w-full px-4 py-3.5 rounded-xl border-2 border-brand-cream bg-brand-cream/50 focus:outline-none focus:ring-0 focus:border-brand-green transition-colors font-medium text-brand-black resize-none" placeholder="Any specific requirements or delivery locations?"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-green text-brand-white py-4 rounded-xl font-bold text-lg hover:bg-brand-green-dark hover:shadow-xl hover:shadow-brand-green/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? "Submitting Request..." : <><Send className="w-5 h-5" /> Submit Quote Request</>}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
