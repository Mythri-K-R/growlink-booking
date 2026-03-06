import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface BookingItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface BookingContextType {
  bookings: BookingItem[];
  addBooking: (item: Omit<BookingItem, 'quantity'>) => void;
  removeBooking: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearBookings: () => void;
  bookingCount: number;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<BookingItem[]>(() => {
    try {
      const saved = localStorage.getItem('balaji-bookings');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('balaji-bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (item: Omit<BookingItem, 'quantity'>) => {
    setBookings(prev => {
      const existing = prev.find(b => b.id === item.id);
      if (existing) {
        return prev.map(b => b.id === item.id ? { ...b, quantity: b.quantity + 1 } : b);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeBooking = (id: string) => setBookings(prev => prev.filter(b => b.id !== id));
  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return removeBooking(id);
    setBookings(prev => prev.map(b => b.id === id ? { ...b, quantity } : b));
  };
  const clearBookings = () => setBookings([]);

  return (
    <BookingContext.Provider value={{ bookings, addBooking, removeBooking, updateQuantity, clearBookings, bookingCount: bookings.reduce((s, b) => s + b.quantity, 0) }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
};
