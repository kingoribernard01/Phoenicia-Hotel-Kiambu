import React, { createContext, useContext, useState } from 'react';

interface BookingContextType {
  isOpen: boolean;
  openBooking: (roomName?: string) => void;
  closeBooking: () => void;
  prefilledRoom: string | null;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prefilledRoom, setPrefilledRoom] = useState<string | null>(null);

  const openBooking = (roomName?: string) => {
    setPrefilledRoom(roomName || null);
    setIsOpen(true);
  };

  const closeBooking = () => {
    setIsOpen(false);
    setPrefilledRoom(null);
  };

  return (
    <BookingContext.Provider value={{ isOpen, openBooking, closeBooking, prefilledRoom }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};