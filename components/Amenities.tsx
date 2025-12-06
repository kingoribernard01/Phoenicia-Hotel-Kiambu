import { Wifi, Waves, Car, Coffee, Shirt, ConciergeBell, Projector, Users, ArrowUpRight } from "lucide-react";

const amenities = [
  { icon: Wifi, title: "High-Speed Wi-Fi", desc: "Seamless connectivity across the entire property." },
  { icon: Waves, title: "Swimming Pool", desc: "A pristine outdoor pool for relaxation and leisure." },
  { icon: Car, title: "Secure Parking", desc: "Ample, secure, and complimentary parking space." },
  { icon: Coffee, title: "Fine Dining", desc: "Restaurant & coffee shop serving global cuisines." },
  { icon: Shirt, title: "Laundry Service", desc: "Professional same-day laundry and dry cleaning." },
  { icon: ConciergeBell, title: "24/7 Front Desk", desc: "Round-the-clock assistance for all your needs." },
  { icon: Projector, title: "Conference Halls", desc: "Modern venues equipped for business events." },
  { icon: Users, title: "Kids Park", desc: "Safe and fun recreational areas for children." },
];

export const Amenities = () => {
  return (
    <section id="amenities" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">Our Facilities</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-3 text-slate-900 mb-6">Designed for Comfort</h2>
            <p className="text-slate-600 text-lg">
              Every detail at Phoenicia Hotel is curated to ensure your stay is as effortless as it is memorable. 
              Enjoy a comprehensive suite of amenities designed for modern travelers.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((item, idx) => (
            <div 
                key={idx} 
                className="group bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="text-amber-500 w-5 h-5" />
              </div>
              
              <div className="w-14 h-14 bg-amber-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                <item.icon className="w-7 h-7 text-amber-600 group-hover:text-white transition-colors duration-300" />
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-600">
                {item.desc}
              </p>
              
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-amber-500 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};