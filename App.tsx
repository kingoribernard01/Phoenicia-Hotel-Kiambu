import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Booking } from './components/Booking';
import { About } from './components/About';
import { Rooms } from './components/Rooms';
import { Amenities } from './components/Amenities';
import { Dining } from './components/Dining';
import { Events } from './components/Events';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Navbar />
      <Hero />
      <Booking />
      <About />
      <Rooms />
      <Amenities />
      <Dining />
      <Events />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;