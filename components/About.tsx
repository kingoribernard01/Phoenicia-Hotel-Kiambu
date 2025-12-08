import React from "react";
import { Button } from "./ui/button";
import { ArrowRight, Star, ShieldCheck, Heart, Leaf, Users, Award } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-50/50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-50/80 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4 -z-10" />

      <div className="container mx-auto px-4">
        
        {/* Top Section: Narrative & Collage */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center mb-28">
          
          {/* Narrative Text */}
          <div className="lg:w-1/2 space-y-8 relative">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-amber-600 text-xs font-bold uppercase tracking-widest mb-2">
                <Leaf size={14} />
                <span>Our Heritage</span>
              </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-[1.1]">
              A Sanctuary of <br />
              <span className="text-amber-600">Timeless Elegance</span>
            </h2>

            <div className="text-slate-600 text-lg leading-relaxed space-y-6 font-light">
              <p>
                Phoenicia Hotel is more than a destination; it is an experience curated for the discerning traveler. Located on the serene Mushroom Road in Kiambu, we blend the warmth of Kenyan hospitality with the sophistication of modern luxury.
              </p>
              <p>
                Whether you are seeking a quiet retreat to recharge or a prestigious venue for your corporate events, our doors open to a world where your comfort is our sole obsession.
              </p>
            </div>

            <div className="pt-4">
                <Button className="bg-slate-900 text-white hover:bg-amber-600 rounded-full h-14 px-10 text-base shadow-xl hover:shadow-amber-500/20 transition-all duration-300 group">
                    Discover Our Story <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
            </div>
          </div>

          {/* Image Collage with Floating Stats */}
          <div className="lg:w-1/2 relative w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[550px] aspect-[4/5]">
                {/* Main Image */}
                <img 
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop" 
                    alt="Hotel Exterior"
                    className="w-full h-full object-cover rounded-[2rem] shadow-2xl"
                />
                
                {/* Floating Stat Card 1 */}
                <div className="absolute top-8 -left-4 md:-left-12 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-white/50 animate-fade-in-up">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                            <Award size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-serif font-bold text-slate-900">10+</p>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Years of Excellence</p>
                        </div>
                    </div>
                </div>

                {/* Floating Stat Card 2 */}
                <div className="absolute bottom-8 -right-4 md:-right-8 bg-slate-900/95 backdrop-blur-md p-6 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.2)] border border-slate-700 animate-fade-in-up animation-delay-200">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-white">
                            <Users size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-serif font-bold text-white">5k+</p>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Happy Guests</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
            {[
                {
                    title: "Serene Gardens",
                    desc: "Escape to our lush, manicured gardens designed for tranquility and reflection.",
                    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2032&auto=format&fit=crop",
                    icon: Leaf
                },
                {
                    title: "Executive Meetings",
                    desc: "World-class conference facilities equipped for seamless corporate engagements.",
                    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=2070&auto=format&fit=crop",
                    icon: ShieldCheck
                },
                {
                    title: "Bespoke Service",
                    desc: "Personalized attention from our concierge to ensure your stay is flawless.",
                    image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?q=80&w=1973&auto=format&fit=crop",
                    icon: Star
                }
            ].map((feature, idx) => (
                <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100">
                    {/* Image Area */}
                    <div className="h-64 overflow-hidden relative">
                        <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors z-10" />
                        <img 
                            src={feature.image} 
                            alt={feature.title} 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute top-4 right-4 bg-white p-3 rounded-xl shadow-lg z-20 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                           <feature.icon size={20} />
                        </div>
                    </div>
                    
                    {/* Content Area */}
                    <div className="p-8">
                        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">{feature.title}</h3>
                        <p className="text-slate-600 leading-relaxed text-sm mb-6">{feature.desc}</p>
                        
                        <div className="flex items-center text-sm font-bold text-slate-900 uppercase tracking-wide group/btn cursor-pointer">
                            Learn More 
                            <ArrowRight className="ml-2 w-4 h-4 text-amber-500 transform group-hover:translate-x-2 transition-transform" />
                        </div>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};
