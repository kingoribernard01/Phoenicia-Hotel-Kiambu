import React from "react";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowUp } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
             <div className="space-y-2">
                <span className="text-2xl font-serif font-bold text-white tracking-tight">Phoenicia Hotel<span className="text-amber-500">.</span></span>
                <p className="text-sm text-slate-500">Comfort & Convenience in Kiambu.</p>
             </div>
             <p className="text-slate-400 leading-relaxed text-sm">
                A modern sanctuary for business and leisure travelers, offering exquisite dining, comfortable accommodation, and premier event spaces.
             </p>
             <div className="flex gap-4">
                 <a href="#" className="bg-slate-900 p-2 rounded-full hover:bg-amber-500 hover:text-black transition-all"><Facebook size={18} /></a>
                 <a href="#" className="bg-slate-900 p-2 rounded-full hover:bg-amber-500 hover:text-black transition-all"><Instagram size={18} /></a>
                 <a href="#" className="bg-slate-900 p-2 rounded-full hover:bg-amber-500 hover:text-black transition-all"><Twitter size={18} /></a>
             </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Explore</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#home" className="hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#rooms" className="hover:text-amber-500 transition-colors">Accommodation</a></li>
              <li><a href="#amenities" className="hover:text-amber-500 transition-colors">Facilities</a></li>
              <li><a href="#dining" className="hover:text-amber-500 transition-colors">Dining</a></li>
            </ul>
          </div>

          {/* Contact 1 */}
          <div>
             <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
             <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                    <MapPin className="text-amber-500 shrink-0 mt-0.5" size={16} />
                    <span>Mushroom Road, Kiambu County, Kenya</span>
                </li>
                <li className="flex items-start gap-3">
                    <Phone className="text-amber-500 shrink-0 mt-0.5" size={16} />
                    <div className="flex flex-col">
                        <a href="tel:+254715540066" className="hover:text-white transition-colors">+254 715 540 066</a>
                        <a href="tel:+254732995977" className="hover:text-white transition-colors">+254 732 995 977</a>
                    </div>
                </li>
                <li className="flex items-start gap-3">
                    <Mail className="text-amber-500 shrink-0 mt-0.5" size={16} />
                    <a href="mailto:info@phoeniciahotelnairobi.co.ke" className="hover:text-white transition-colors break-words">info@phoeniciahotelnairobi.co.ke</a>
                </li>
             </ul>
          </div>
          
           {/* Newsletter */}
           <div>
              <h3 className="text-white font-bold text-lg mb-6">Newsletter</h3>
              <p className="text-sm mb-4">Subscribe to get the latest updates and offers.</p>
              <form className="space-y-3">
                  <input type="email" placeholder="Your email address" className="w-full bg-slate-900 border border-slate-800 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-amber-500 transition-colors" />
                  <button className="w-full bg-amber-500 text-black font-bold py-3 rounded-lg text-sm hover:bg-amber-600 transition-colors">Subscribe</button>
              </form>
           </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>&copy; {new Date().getFullYear()} Phoenicia Hotel Nairobi. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
      
      {/* Scroll to Top */}
      <button 
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 bg-slate-800 hover:bg-amber-500 hover:text-black p-3 rounded-full transition-all shadow-lg"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};