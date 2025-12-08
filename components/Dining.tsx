import React from "react";
import { Button } from "./ui/button";

export const Dining = () => {
  return (
    <section id="dining" className="py-24 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
             <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
             <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <img 
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" 
              alt="Restaurant Interior" 
              className="rounded-2xl shadow-2xl relative z-10 w-full object-cover h-[500px]"
            />
          </div>
          
          <div className="lg:w-1/2 space-y-8">
            <div>
              <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm">Culinary Delights</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 text-slate-900">Savor the Flavor</h2>
            </div>
            
            <p className="text-slate-600 text-lg leading-relaxed">
              Indulge in a culinary journey at our on-site restaurant. From authentic Kenyan delicacies to international favorites, our chefs prepare every meal with passion and the freshest ingredients. 
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-2 border-amber-500 pl-4">
                <h4 className="font-bold text-slate-900">Breakfast</h4>
                <p className="text-sm text-slate-500">6:30 AM - 10:30 AM</p>
              </div>
              <div className="border-l-2 border-amber-500 pl-4">
                <h4 className="font-bold text-slate-900">Lunch & Dinner</h4>
                <p className="text-sm text-slate-500">11:00 AM - 10:00 PM</p>
              </div>
            </div>

            <Button className="bg-slate-900 text-white hover:bg-amber-500 hover:text-black transition-colors px-8 py-6 rounded-lg text-lg">
              View Menu
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};