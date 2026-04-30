import { siteContent } from "@/data/content";
import { Phone, Mail, MapPin, Globe, MessageCircle, AtSign } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const { footer, contact } = siteContent;

  return (
    <footer className="bg-brand-green-dark text-brand-white pt-14 pb-8 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-brand-green/20 rounded-full blur-[150px] pointer-events-none translate-y-1/2 translate-x-1/4"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 pr-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 overflow-hidden rounded-full border border-brand-gold/20 shadow-sm">
                <Image
                  src={footer.logoImage}
                  alt="Yashara Marketing Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-2xl font-bold text-brand-white leading-none block">
                  {footer.companyName}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold block mt-1">
                  {footer.tagline}
                </span>
              </div>
            </div>
            <p className="text-brand-cream/70 leading-relaxed mb-8 max-w-sm">
              {footer.description}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-green-dark transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-green-dark transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-green-dark transition-colors">
                <AtSign className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold mb-6 text-brand-gold uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4">
              {footer.quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-brand-cream/70 hover:text-brand-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold mb-6 text-brand-gold uppercase tracking-widest text-xs">Product Range</h4>
            <ul className="space-y-4">
              {footer.productLinks.map((link, idx) => (
                <li key={idx}>
                  <a href="#products" className="text-brand-cream/70 hover:text-brand-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold mb-6 text-brand-gold uppercase tracking-widest text-xs">Head Office</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="text-brand-cream/70 leading-relaxed text-sm">{contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-gold flex-shrink-0" />
                <div className="flex flex-col">
                  {contact.hotline.map((num, idx) => (
                    <a key={idx} href={`tel:${num.replace(/[^0-9+]/g, '')}`} className="text-brand-cream/70 hover:text-brand-white transition-colors text-sm font-bold">{num}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-gold flex-shrink-0" />
                <a href={`mailto:${contact.email}`} className="text-brand-cream/70 hover:text-brand-white transition-colors break-all text-sm">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-cream/50 text-xs">
            {footer.copyrightText}
          </p>
          <div className="flex gap-6 text-xs text-brand-cream/50 uppercase font-black tracking-widest">
            <a href="#" className="hover:text-brand-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
