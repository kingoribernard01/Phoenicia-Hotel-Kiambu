import { Button } from "./ui/button";
import { ArrowRight, Star, ShieldCheck, Heart } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 skew-x-12 translate-x-20" />

      <div className="container mx-auto px-4">
        {/* Main Content Split */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
            {/* Text Side */}
            <div className="lg:w-1/2 space-y-8 animate-fade-in-up">
                <div>
                    <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">About Us</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mt-3 text-slate-900 leading-tight">
                        Experience the Essence of <br /><span className="text-amber-600">Kenyan Hospitality</span>
                    </h2>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed">
                    Nestled in the serene landscapes of Kiambu County along Mushroom Road, Phoenicia Hotel Nairobi offers a distinctive blend of comfort, elegance, and traditional warmth. 
                </p>
                <p className="text-slate-600 text-lg leading-relaxed">
                    Whether you are seeking a quiet getaway, a venue for your corporate events, or a family-friendly vacation spot, our doors are open to provide an unforgettable experience characterized by tranquility and top-tier service.
                </p>
                
                <div className="flex items-center gap-8 pt-4">
                    <div className="flex flex-col">
                        <span className="text-4xl font-bold text-slate-900">50+</span>
                        <span className="text-sm text-slate-500 uppercase tracking-wide">Luxury Rooms</span>
                    </div>
                    <div className="w-px h-12 bg-slate-200"></div>
                     <div className="flex flex-col">
                        <span className="text-4xl font-bold text-slate-900">4.8</span>
                        <span className="text-sm text-slate-500 uppercase tracking-wide">Guest Rating</span>
                    </div>
                </div>

                <Button variant="default" className="bg-slate-900 text-white hover:bg-amber-600 rounded-full px-8 py-6 text-base mt-4 transition-all duration-300">
                    Discover More <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
            </div>

            {/* Image Side - Composition */}
            <div className="lg:w-1/2 relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl group">
                     <img 
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop" 
                        alt="Phoenicia Hotel Exterior" 
                        className="w-full h-auto object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                </div>
                {/* Overlapping Image */}
                <div className="absolute -bottom-12 -left-12 w-2/3 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20 hidden md:block group">
                    <img 
                        src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop" 
                        alt="Room Interior" 
                        className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                </div>
                {/* Decorative Pattern */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber-100 rounded-full -z-10 blur-xl opacity-60"></div>
            </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
            {[
                {
                    title: "Tranquil Atmosphere",
                    desc: "Escape the city bustle in our lush gardens and quiet surroundings.",
                    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2032&auto=format&fit=crop",
                    icon: Heart
                },
                {
                    title: "Business Ready",
                    desc: "State-of-the-art conference halls and high-speed connectivity.",
                    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=2070&auto=format&fit=crop",
                    icon: ShieldCheck
                },
                {
                    title: "Premium Service",
                    desc: "Dedicated staff committed to making your stay exceptional.",
                    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop",
                    icon: Star
                }
            ].map((feature, idx) => (
                <div key={idx} className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500">
                    <div className="h-56 overflow-hidden relative">
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80 z-10" />
                        <img 
                            src={feature.image} 
                            alt={feature.title} 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                         <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-sm z-20 text-amber-500 group-hover:scale-110 transition-transform duration-300">
                            <feature.icon size={20} />
                        </div>
                    </div>
                    <div className="p-8 relative z-20 -mt-10 bg-white mx-4 rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                        <h3 className="text-xl font-serif font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">{feature.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};