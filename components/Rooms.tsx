import React from "react";
import { Button } from "./ui/button";
import { Check, ArrowRight } from "lucide-react";
import { useBooking } from "../context/BookingContext";

const rooms = [
  {
    title: "Standard Room",
    price: "KES 5,500",
    period: "/ night",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
    description: "Perfect for solo travelers or couples, offering all essential amenities for a comfortable stay.",
    amenities: ["Free Wi-Fi", "Queen Size Bed", "Hot Shower", "Work Desk", "TV"],
  },
  {
    title: "Deluxe Suite",
    price: "KES 8,500",
    period: "/ night",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
    description: "Spacious suite with a seating area, ideal for families or those seeking extra luxury.",
    amenities: ["Free Wi-Fi", "King Size Bed", "Private Balcony", "Mini Fridge", "Room Service"],
  },
  {
    title: "Executive Room",
    price: "KES 12,000",
    period: "/ night",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025&auto=format&fit=crop",
    description: "The ultimate luxury experience with premium furnishings and panoramic views.",
    amenities: ["High-Speed Wi-Fi", "King Bed", "Lounge Area", "Bathtub", "Premium Views"],
  },
];

export const Rooms = () => {
  const { openBooking } = useBooking();

  return (
    <section id="rooms" className="py-20 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">Accommodation</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 text-slate-900">Stay in Comfort</h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Choose from our range of elegantly designed rooms, each equipped with modern amenities to ensure a restful night's sleep.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 group flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-slate-900 shadow-sm">
                  {room.price} <span className="text-slate-500 font-normal">{room.period}</span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">{room.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{room.description}</p>
                
                <div className="space-y-3 mb-8">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center text-slate-600">
                      <Check className="w-4 h-4 text-amber-500 mr-2 flex-shrink-0" />
                      <span className="text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  onClick={() => openBooking(room.title)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300"
                >
                  Book Now <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
