import React from "react";
import { Wifi, Waves, Car, Coffee, Shirt, ConciergeBell, Projector, Users } from "lucide-react";

const amenities = [
  { 
      icon: Wifi, 
      title: "High-Speed Wi-Fi", 
      desc: "Stay connected with fiber-optic internet available throughout the property.",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
  },
  { 
      icon: Waves, 
      title: "Swimming Pool", 
      desc: "Refresh yourself in our crystal-clear outdoor pool surrounded by lush greenery.",
      image: "https://images.unsplash.com/photo-1572331165267-854da2b00ca1?q=80&w=2070&auto=format&fit=crop"
  },
  { 
      icon: Car, 
      title: "Secure Parking", 
      desc: "Complimentary, 24-hour guarded parking for your peace of mind.",
      image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2070&auto=format&fit=crop"
  },
  { 
      icon: Coffee, 
      title: "Fine Dining", 
      desc: "Experience culinary excellence at our on-site restaurant and coffee bar.",
      image: "https://images.unsplash.com/photo-1550966871-3ed3c622771c?q=80&w=2070&auto=format&fit=crop"
  },
  { 
      icon: Shirt, 
      title: "Laundry Service", 
      desc: "Professional same-day laundry and dry cleaning services available.",
      image: "https://images.unsplash.com/photo-1517677208171-0bc5e7e32604?q=80&w=2070&auto=format&fit=crop"
  },
  { 
      icon: ConciergeBell, 
      title: "24/7 Front Desk", 
      desc: "Our dedicated staff is available around the clock to assist you.",
      image: "https://images.unsplash.com/photo-1563911302283-d2bc129e7c1f?q=80&w=2070&auto=format&fit=crop"
  },
  { 
      icon: Projector, 
      title: "Conference Halls", 
      desc: "Modern venues equipped with state-of-the-art audiovisual technology.",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop"
  },
  { 
      icon: Users, 
      title: "Kids Park", 
      desc: "A safe and fun outdoor recreational area for our younger guests.",
      image: "https://images.unsplash.com/photo-1574914629385-d716e4b25c40?q=80&w=1974&auto=format&fit=crop"
  },
];

export const Amenities = () => {
  return (
    <section id="amenities" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">Our Facilities</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-3 text-slate-900 mb-6">Designed for Comfort</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Every aspect of Phoenicia Hotel is crafted to enhance your stay. Explore our world-class amenities designed for the modern traveler.
            </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((item, idx) => (
            <div 
                key={idx} 
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
            >
              {/* Background Image */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="mb-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -translate-y-4 group-hover:translate-y-0 delay-100">
                     <div className="w-10 h-10 rounded-full bg-amber-500/20 backdrop-blur-sm flex items-center justify-center border border-amber-500/50">
                         <item.icon className="w-5 h-5 text-amber-400" />
                     </div>
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                    {item.title}
                </h3>
                
                <p className="text-slate-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 h-0 group-hover:h-auto overflow-hidden">
                  {item.desc}
                </p>
                
                {/* Decorative Line */}
                <div className="w-0 group-hover:w-12 h-1 bg-amber-500 mt-4 transition-all duration-500 delay-200" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
