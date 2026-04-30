import { siteContent } from "@/data/content";
import { Phone, Mail, MapPin, Globe, MessageCircle } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const { footer, contact } = siteContent;

  return (
    <footer className="bg-brand-green-dark text-brand-white pt-14 pb-8 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-green/20 rounded-full blur-[120px] pointer-events-none translate-y-1/2 translate-x-1/4"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 overflow-hidden rounded-xl border border-brand-white/10">
                <Image
                  src={footer.logoImage}
                  alt="Yashara Marketing Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-xl font-bold text-brand-white leading-tight block">
                  {footer.companyName}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold font-black block mt-0.5">
                  {footer.tagline}
                </span>
              </div>
            </div>
            <p className="text-brand-cream/60 leading-relaxed mb-6 max-w-sm text-sm font-medium">
              {footer.description}
            </p>
            <div className="flex gap-3">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-brand-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-green-dark transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-brand-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-green-dark transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-black mb-6 text-brand-gold uppercase tracking-[0.2em]">Company</h4>
            <ul className="space-y-3">
              {footer.quickLinks.map((link: string, idx: number) => (
                <li key={idx}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-brand-cream/60 hover:text-brand-white transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-black mb-6 text-brand-gold uppercase tracking-[0.2em]">Product Range</h4>
            <ul className="space-y-3">
              {footer.productLinks.map((link: string, idx: number) => (
                <li key={idx}>
                  <a href="#products" className="text-brand-cream/60 hover:text-brand-white transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-black mb-6 text-brand-gold uppercase tracking-[0.2em]">Head Office</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="text-brand-cream/60 leading-relaxed text-sm font-medium">{contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <div className="flex flex-col">
                  {contact.hotline.map((num: string, idx: number) => (
                    <a key={idx} href={`tel:${num.replace(/[^0-9+]/g, '')}`} className="text-brand-cream/60 hover:text-brand-white transition-colors text-sm font-bold">{num}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <a href={`mailto:${contact.email}`} className="text-brand-cream/60 hover:text-brand-white transition-colors break-all text-sm font-medium">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-cream/40 text-[10px] font-medium tracking-wide">
            {footer.copyrightText}
          </p>
          <div className="flex gap-6 text-[10px] text-brand-cream/40 uppercase font-black tracking-widest">
            <a href="#" className="hover:text-brand-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
