import React, { useState, useEffect } from 'react';
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBooking } from "../context/BookingContext";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { openBooking } = useBooking();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Rooms", href: "#rooms" },
    { name: "Amenities", href: "#amenities" },
    { name: "Dining", href: "#dining" },
    { name: "Events", href: "#events" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Handle Navbar background
      setIsScrolled(window.scrollY > 50);

      // Handle Active Section
      const scrollPosition = window.scrollY + 100; // Offset for sticky header

      for (const link of navLinks) {
        const section = document.querySelector(link.href) as HTMLElement;
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
          ) {
            setActiveSection(link.href.substring(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger once on mount to set initial active state
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // Height of the sticky navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-4 text-slate-900" : "bg-transparent py-6 text-white"
    )}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a 
          href="#home" 
          onClick={(e) => scrollToSection(e, "#home")}
          className="text-2xl font-serif font-bold tracking-tight"
        >
          Phoenicia<span className={cn("transition-colors", isScrolled ? "text-amber-600" : "text-amber-400")}>.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={cn(
                "text-sm font-medium transition-all duration-300 relative group",
                activeSection === link.href.substring(1) 
                  ? "text-amber-500 font-semibold" 
                  : (isScrolled ? "text-slate-700 hover:text-amber-600" : "text-white/90 hover:text-white")
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full",
                activeSection === link.href.substring(1) ? "w-full" : "w-0"
              )}></span>
            </a>
          ))}
          <Button 
            onClick={() => openBooking()}
            className={cn(
            "rounded-full px-6 font-semibold shadow-md transition-transform hover:scale-105",
             isScrolled ? "bg-amber-500 hover:bg-amber-600 text-black" : "bg-white text-slate-900 hover:bg-slate-100"
          )}>
            Book Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl lg:hidden p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.href)}
              className={cn(
                "text-lg font-medium py-3 border-b border-slate-50 last:border-0",
                activeSection === link.href.substring(1) ? "text-amber-600 pl-2" : "text-slate-800"
              )}
            >
              {link.name}
            </a>
          ))}
          <Button 
            onClick={() => {
              openBooking();
              setIsMobileMenuOpen(false);
            }}
            className="w-full bg-amber-500 hover:bg-amber-600 text-black h-12 text-lg mt-2"
          >
            Book Now
          </Button>
        </div>
      )}
    </nav>
  );
};
