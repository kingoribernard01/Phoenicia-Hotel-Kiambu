import React from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "./ui/button";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-10">
            <div>
              <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-3 text-slate-900">Contact & Location</h2>
              <p className="mt-6 text-slate-600 text-lg leading-relaxed">
                Ready to book your stay or have a question? Reach out to us directly. We look forward to welcoming you to Phoenicia Hotel Kiambu.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="bg-amber-100 p-4 rounded-2xl text-amber-600 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-2">Phone</h4>
                  <a href="tel:+254715540066" className="block text-slate-600 hover:text-amber-600 transition-colors text-lg">+254 715 540 066</a>
                  <a href="tel:+254732995977" className="block text-slate-600 hover:text-amber-600 transition-colors text-lg">+254 732 995 977</a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-amber-100 p-4 rounded-2xl text-amber-600 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-2">Email</h4>
                  <a href="mailto:info@phoeniciahotelnairobi.co.ke" className="text-slate-600 hover:text-amber-600 transition-colors text-lg">
                    info@phoeniciahotelnairobi.co.ke
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-amber-100 p-4 rounded-2xl text-amber-600 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl mb-2">Address</h4>
                  <p className="text-slate-600 text-lg">Mushroom Road, Kiambu County, Kenya</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-100 shadow-lg relative overflow-hidden">
             {/* Decorative blob */}
             <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-200 rounded-full blur-3xl opacity-30"></div>
             
             <div className="relative z-10">
                <h3 className="font-serif font-bold text-2xl text-slate-900 mb-2">Send us a Message</h3>
                <p className="text-slate-500 mb-8">We usually respond within 24 hours.</p>
                
                <form className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full p-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-slate-400" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full p-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-slate-400" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Message</label>
                    <textarea 
                      placeholder="How can we help you?" 
                      rows={4} 
                      className="w-full p-4 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-slate-400 resize-none"
                    ></textarea>
                  </div>
                  
                  <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-6 rounded-xl text-lg shadow-lg group">
                    Send Message <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
             </div>
          </div>

        </div>

        {/* Map Section */}
        <div className="mt-20 h-[400px] w-full bg-slate-200 rounded-3xl overflow-hidden shadow-lg border border-slate-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.948277259253!2d36.84439137405234!3d-1.201736998786938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3fd4b1e1b1b1%3A0x1b1b1b1b1b1b1b1b!2sMushroom%20Road%2C%20Kiambu!5e0!3m2!1sen!2ske!4v1689000000000!5m2!1sen!2ske" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
        </div>
      </div>
    </section>
  );
};