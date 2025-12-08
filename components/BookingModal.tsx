import React, { useEffect, useState } from "react";
import { X, Calendar, Users, User, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { useBooking } from "../context/BookingContext";
import { Button } from "./ui/button";

export const BookingModal = () => {
  const { isOpen, closeBooking, prefilledRoom } = useBooking();
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => setIsAnimating(false), 300);
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && !isAnimating) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    console.log("Booking Request:", data);
    alert(`Thank you! Your request has been received. We will contact you at ${data.email} shortly.`);
    closeBooking();
  };

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ${isOpen ? 'bg-black/70 backdrop-blur-sm opacity-100' : 'bg-black/0 opacity-0 pointer-events-none'}`}>
      <div 
        className={`bg-white w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row transition-all duration-500 ease-out transform ${isOpen ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-8 opacity-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side: Visuals */}
        <div className="hidden md:flex md:w-5/12 bg-slate-900 relative flex-col justify-between p-10 text-white overflow-hidden">
            <div className="absolute inset-0 opacity-60">
                <img 
                    src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1949&auto=format&fit=crop" 
                    alt="Luxury Room" 
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-slate-900/30"></div>
            
            <div className="relative z-10">
                <h3 className="font-serif text-3xl font-bold mb-2">Phoenicia Hotel<span className="text-amber-500">.</span></h3>
                <p className="text-slate-300 text-sm tracking-wide uppercase">Kiambu, Kenya</p>
            </div>

            <div className="relative z-10 space-y-6">
                <div>
                    <h4 className="text-2xl font-serif font-bold mb-3">Best Rates Guaranteed</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">Book directly with us to enjoy exclusive offers, complimentary upgrades when available, and personalized service.</p>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-slate-200">
                        <CheckCircle2 className="text-amber-500 w-5 h-5" />
                        <span>No booking fees</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-200">
                        <CheckCircle2 className="text-amber-500 w-5 h-5" />
                        <span>Free cancellation (up to 24h)</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-200">
                        <CheckCircle2 className="text-amber-500 w-5 h-5" />
                        <span>Welcome drink on arrival</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-7/12 bg-white p-8 md:p-10 relative">
            <button 
                onClick={closeBooking}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors z-20"
            >
                <X size={24} />
            </button>

            <div className="mb-8">
                <span className="text-amber-600 font-bold tracking-wider uppercase text-xs">Reservations</span>
                <h3 className="text-3xl font-serif font-bold text-slate-900 mt-2">Secure Your Stay</h3>
                <p className="text-slate-500 mt-2 text-sm">Fill in your details to check availability. No payment required now.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Check-in</label>
                        <div className="relative group">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors w-4 h-4" />
                            <input 
                                required 
                                type="date" 
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Check-out</label>
                        <div className="relative group">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors w-4 h-4" />
                            <input 
                                required 
                                type="date" 
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Room & Guests */}
                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Room Type</label>
                        <div className="relative">
                            <select 
                                name="roomType"
                                defaultValue={prefilledRoom || "Standard Room"}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all appearance-none"
                            >
                                <option>Standard Room</option>
                                <option>Deluxe Suite</option>
                                <option>Executive Room</option>
                                <option>Family Suite</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Guests</label>
                        <div className="relative group">
                            <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors w-4 h-4" />
                            <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all appearance-none">
                                <option>1 Guest</option>
                                <option>2 Guests</option>
                                <option>3 Guests</option>
                                <option>4+ Guests</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Personal Info */}
                <div className="space-y-4 pt-2">
                    <div className="relative group">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors w-4 h-4" />
                        <input 
                            required 
                            type="text" 
                            name="name"
                            placeholder="Full Name"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-slate-400"
                        />
                    </div>
                    <div className="relative group">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors w-4 h-4" />
                        <input 
                            required 
                            type="email" 
                            name="email"
                            placeholder="Email Address"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-slate-400"
                        />
                    </div>
                </div>

                <Button className="w-full bg-slate-900 hover:bg-amber-500 hover:text-black text-white font-bold py-6 rounded-xl text-lg shadow-xl shadow-slate-900/10 transition-all mt-4 group">
                    Request Booking <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <p className="text-center text-xs text-slate-400 mt-4">
                    By clicking "Request Booking", you agree to our terms of service.
                </p>
            </form>
        </div>
      </div>
    </div>
  );
};
