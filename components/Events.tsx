import React from "react";
import { Button } from "./ui/button";
import { Users, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

export const Events = () => {
  const events = [
    {
      category: "Business",
      title: "Corporate Conferences",
      description: "Elevate your business engagements in our state-of-the-art conference halls. Designed for productivity and innovation, our spaces are equipped with cutting-edge audio-visual technology and high-speed connectivity.",
      capacity: "20 - 200 Guests",
      image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2069&auto=format&fit=crop",
      features: ["Advanced AV Tech", "High-Speed Wi-Fi", "Executive Catering", "Breakout Rooms"]
    },
    {
      category: "Celebration",
      title: "Garden Weddings",
      description: "Create timeless memories in our enchanting lush gardens. Whether it's an intimate ceremony or a grand reception, our scenic backdrop provides the perfect setting for your special day.",
      capacity: "Up to 500 Guests",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop",
      features: ["Scenic Gardens", "Custom Decor", "Bridal Suite", "Gourmet Banquet"]
    },
    {
      category: "Social",
      title: "Private Gatherings",
      description: "From milestone birthdays to family reunions, our versatile venues adapt to your vision. Enjoy personalized service and a vibrant atmosphere that guarantees a celebration to remember.",
      capacity: "Flexible Seating",
      image: "https://images.unsplash.com/photo-1519671482502-9759101d4561?q=80&w=2070&auto=format&fit=crop",
      features: ["Kids Park Access", "Custom Menus", "Music System", "Event Planning"]
    }
  ];

  return (
    <section id="events" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-600 text-xs font-bold uppercase tracking-widest">
            <Sparkles size={12} />
            <span>Event Spaces</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">
            Host <span className="text-amber-600 italic">Extraordinary</span> Events
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Discover venues that inspire. From high-stakes board meetings to fairytale weddings, 
            Phoenicia Hotel sets the stage for your most important moments.
          </p>
        </div>

        {/* Events List */}
        <div className="space-y-32">
          {events.map((event, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20 group`}>
              
              {/* Image Column */}
              <div className="lg:w-1/2 w-full relative">
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl transition-transform duration-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] group-hover:-translate-y-2">
                   <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity"></div>
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute bottom-8 left-8 z-20 bg-white/95 backdrop-blur px-6 py-4 rounded-2xl shadow-lg border-l-4 border-amber-500">
                    <div className="flex items-center gap-3 text-slate-900">
                      <Users className="text-amber-500 w-5 h-5" />
                      <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Capacity</p>
                        <p className="font-bold text-lg leading-none">{event.capacity}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Elements behind image */}
                <div className={`absolute -z-10 w-full h-full border-2 border-amber-100 rounded-[2.5rem] top-6 ${idx % 2 === 1 ? 'left-6' : '-left-6'} hidden md:block transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0 translate-x-2 translate-y-2`}></div>
              </div>
              
              {/* Content Column */}
              <div className="lg:w-1/2 w-full space-y-8">
                <div className="space-y-4">
                  <span className="text-amber-600 font-bold tracking-widest uppercase text-sm flex items-center gap-2">
                    <span className="w-8 h-[2px] bg-amber-600"></span>
                    {event.category}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight">
                    {event.title}
                  </h3>
                  <p className="text-slate-600 text-lg leading-relaxed border-l-2 border-slate-100 pl-6">
                    {event.description}
                  </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {event.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-700 group/feature">
                      <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center group-hover/feature:bg-amber-500 transition-colors duration-300">
                        <CheckCircle2 size={16} className="text-amber-600 group-hover/feature:text-white transition-colors" />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Button className="bg-slate-900 text-white hover:bg-amber-600 rounded-full px-8 py-6 text-base transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 group/btn">
                    Inquire for {event.category}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};