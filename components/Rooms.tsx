import { useState } from "react";
import { Button } from "./ui/button";
import { Check, ArrowRight, Calendar, Users, User, Mail, X } from "lucide-react";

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
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    console.log("Booking Request:", {
      room: selectedRoom?.title,
      price: selectedRoom?.price,
      ...data
    });

    alert(`Thank you! Your booking request for the ${selectedRoom?.title} has been received. We will contact you shortly at ${data.email}.`);
    setSelectedRoom(null);
  };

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
                  onClick={() => setSelectedRoom(room)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300"
                >
                  Book Now <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 relative">
            <div className="bg-slate-900 p-6 flex justify-between items-center text-white">
              <div>
                <h3 className="font-serif text-xl font-bold">Book Your Stay</h3>
                <p className="text-slate-400 text-sm mt-1">{selectedRoom.title} &middot; {selectedRoom.price} {selectedRoom.period}</p>
              </div>
              <button 
                onClick={() => setSelectedRoom(null)} 
                className="text-slate-400 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Calendar size={16} className="text-amber-500" /> Check-in
                  </label>
                  <input required name="checkIn" type="date" className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Calendar size={16} className="text-amber-500" /> Check-out
                  </label>
                  <input required name="checkOut" type="date" className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Users size={16} className="text-amber-500" /> Guests
                </label>
                <select name="guests" className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all text-sm bg-white">
                  <option value="1">1 Adult</option>
                  <option value="2">2 Adults</option>
                  <option value="3">2 Adults, 1 Child</option>
                  <option value="4">2 Adults, 2 Children</option>
                  <option value="family">Family (3+ Adults)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <User size={16} className="text-amber-500" /> Full Name
                </label>
                <input required name="fullName" type="text" placeholder="John Doe" className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all text-sm" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Mail size={16} className="text-amber-500" /> Email Address
                </label>
                <input required name="email" type="email" placeholder="john@example.com" className="w-full p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all text-sm" />
              </div>

              <div className="pt-2">
                <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold h-12 text-base shadow-lg shadow-amber-500/20">
                  Confirm Booking Request
                </Button>
                <p className="text-xs text-slate-500 text-center mt-3">
                  No payment required today. We will confirm availability via email.
                </p>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
