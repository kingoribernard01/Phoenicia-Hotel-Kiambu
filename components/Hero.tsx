import React from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Wifi, Waves, Car, Utensils } from "lucide-react";
import { useBooking } from "../context/BookingContext";

const features = [
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description: "High-speed internet in all rooms and public areas.",
  },
  {
    icon: Waves,
    title: "Outdoor Pool",
    description: "Relax in our beautiful outdoor swimming pool.",
  },
  {
    icon: Car,
    title: "Free Parking",
    description: "Secure and complimentary parking for all guests.",
  },
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "Exquisite local and international cuisine.",
  },
];

export const Hero = () => {
  const { openBooking } = useBooking();

  return (
    <div id="home" className="min-h-[100svh] w-full flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className='absolute inset-0 z-0'>
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop" 
          alt="Phoenicia Hotel Exterior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      
      <div className="w-full max-w-7xl space-y-12 relative z-10 pt-20">
        <div className="flex flex-col items-center text-center space-y-8 animate-fade-in-up">
          <Badge variant="secondary" className="backdrop-blur-sm bg-amber-500/20 border border-amber-500/30 text-amber-200 hover:bg-amber-500/30 px-4 py-2 rounded-full uppercase tracking-widest text-xs">
            Welcome to Phoenicia Hotel
          </Badge>
          
          <div className="space-y-6 flex items-center justify-center flex-col ">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight max-w-4xl leading-tight text-white">
              Comfort & <span className="text-amber-400">Convenience</span> <br/>in Kiambu
            </h1>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed">
              Experience a blend of luxury and tranquility at Phoenicia Hotel. 
              Perfect for business travelers and leisure seekers alike, located on Mushroom Road.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center pt-4">
              <Button onClick={() => openBooking()} size="lg" className="h-14 px-8 text-base bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-full shadow-lg hover:shadow-amber-500/20 transition-all duration-300 w-full sm:w-auto">
                Book Your Stay
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base border-white/20 bg-white/5 hover:bg-white/10 text-white rounded-full backdrop-blur-sm w-full sm:w-auto transition-all">
                View Amenities
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto pt-10">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-serif font-medium mb-2 text-white">{feature.title}</h3>
              <p className="text-sm text-slate-300 group-hover:text-slate-200 transition-colors">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-50 hidden md:block text-white">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
        </svg>
      </div>
    </div>
  );
};
