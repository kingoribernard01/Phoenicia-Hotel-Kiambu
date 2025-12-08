import React from "react";
import { Quote, Star } from "lucide-react";

export const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Wanjiku",
      role: "Business Traveler",
      text: "A hidden gem in Kiambu! The conference facilities were top-notch, and the staff went above and beyond to ensure our meeting went smoothly. The gardens are perfect for a relaxing break.",
      rating: 5
    },
    {
      name: "James Omondi",
      role: "Weekend Getaway",
      text: "The tranquility here is unmatched. I loved the pool area and the room was incredibly spacious and clean. It feels like a home away from home. Highly recommended!",
      rating: 5
    },
    {
      name: "Emily Clarke",
      role: "International Guest",
      text: "Phoenicia Hotel exceeded my expectations. The food at the restaurant was delicious, offering a great mix of local and international dishes. A truly comfortable stay.",
      rating: 4
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute right-0 top-0 bg-amber-500 w-96 h-96 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute left-0 bottom-0 bg-blue-500 w-96 h-96 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm">Guest Reviews</span>
          <h2 className="text-4xl font-serif font-bold mt-2">What Our Guests Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-amber-500/50 transition-colors duration-300">
              <div className="mb-6 text-amber-500">
                <Quote size={40} className="opacity-50" />
              </div>
              <p className="text-slate-300 mb-6 italic leading-relaxed">"{review.text}"</p>
              
              <div className="flex items-center justify-between border-t border-slate-700 pt-6">
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <p className="text-sm text-slate-400">{review.role}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      className={i < review.rating ? "fill-amber-500 text-amber-500" : "text-slate-600"} 
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};