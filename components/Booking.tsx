import React from "react";
import { Button } from "./ui/button";
import { Calendar as CalendarIcon, Users, ChevronDown } from "lucide-react";
import { useBooking } from "../context/BookingContext";

export const Booking = () => {
  const { openBooking } = useBooking();

  return (
    <section id="booking" className="py-20 bg-amber-50 border-b border-amber-100">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-5xl mx-auto -mt-32 relative z-20 border border-slate-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-bold text-slate-900">Plan Your Stay</h2>
            <p className="text-slate-500 mt-2">Check availability and book your perfect getaway</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Check In</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500">
                  <CalendarIcon size={18} />
                </div>
                <input 
                  type="date" 
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-amber-500 focus:border-amber-500 block pl-10 p-3.5 transition-all outline-none" 
                  placeholder="Select Date"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Check Out</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500">
                  <CalendarIcon size={18} />
                </div>
                <input 
                  type="date" 
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-amber-500 focus:border-amber-500 block pl-10 p-3.5 transition-all outline-none" 
                  placeholder="Select Date"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Guests</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500">
                  <Users size={18} />
                </div>
                <select className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-amber-500 focus:border-amber-500 block pl-10 p-3.5 appearance-none outline-none cursor-pointer">
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>2 Adults, 1 Child</option>
                  <option>Family</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>

            <Button 
                onClick={() => openBooking()}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold h-[50px] rounded-xl text-base shadow-lg shadow-amber-500/20 transition-all hover:translate-y-[-2px]"
            >
              Check Availability
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
