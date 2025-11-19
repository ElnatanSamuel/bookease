"use client";

import React, { createContext, useContext, useState } from "react";

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
  category: string;
  image?: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  specialties: string[];
  rating: number;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  staffId: string;
  staffName: string;
  clientId: string;
  clientName: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  notes?: string;
}

interface BookingContextType {
  bookings: Booking[];
  services: Service[];
  staff: Staff[];
  addBooking: (booking: Omit<Booking, "id">) => void;
  updateBooking: (id: string, updates: Partial<Booking>) => void;
  cancelBooking: (id: string) => void;
  getBookingsByClient: (clientId: string) => Booking[];
  getBookingsByStaff: (staffId: string) => Booking[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

// Mock data
const mockServices: Service[] = [
  {
    id: "1",
    name: "Haircut & Styling",
    description: "Professional haircut with styling consultation",
    duration: 60,
    price: 50,
    category: "Hair",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400",
  },
  {
    id: "2",
    name: "Hair Coloring",
    description: "Full hair coloring service with premium products",
    duration: 120,
    price: 120,
    category: "Hair",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400",
  },
  {
    id: "3",
    name: "Manicure & Pedicure",
    description: "Complete nail care and polish",
    duration: 90,
    price: 70,
    category: "Nails",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400",
  },
  {
    id: "4",
    name: "Facial Treatment",
    description: "Relaxing facial with deep cleansing",
    duration: 75,
    price: 85,
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400",
  },
  {
    id: "5",
    name: "Massage Therapy",
    description: "60-minute therapeutic massage",
    duration: 60,
    price: 90,
    category: "Wellness",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400",
  },
];

const mockStaff: Staff[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Senior Stylist",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=0ea5e9&color=fff",
    specialties: ["Haircut", "Coloring"],
    rating: 4.9,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Nail Specialist",
    avatar: "https://ui-avatars.com/api/?name=Michael+Chen&background=a855f7&color=fff",
    specialties: ["Manicure", "Pedicure"],
    rating: 4.8,
  },
  {
    id: "3",
    name: "Emma Davis",
    role: "Esthetician",
    avatar: "https://ui-avatars.com/api/?name=Emma+Davis&background=10b981&color=fff",
    specialties: ["Facial", "Skincare"],
    rating: 5.0,
  },
  {
    id: "4",
    name: "James Wilson",
    role: "Massage Therapist",
    avatar: "https://ui-avatars.com/api/?name=James+Wilson&background=f59e0b&color=fff",
    specialties: ["Massage", "Wellness"],
    rating: 4.7,
  },
];

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "1",
      serviceId: "1",
      serviceName: "Haircut & Styling",
      staffId: "1",
      staffName: "Sarah Johnson",
      clientId: "client1",
      clientName: "John Doe",
      date: "2024-10-20",
      time: "10:00",
      duration: 60,
      price: 50,
      status: "confirmed",
    },
    {
      id: "2",
      serviceId: "3",
      serviceName: "Manicure & Pedicure",
      staffId: "2",
      staffName: "Michael Chen",
      clientId: "client1",
      clientName: "John Doe",
      date: "2024-10-22",
      time: "14:00",
      duration: 90,
      price: 70,
      status: "pending",
    },
  ]);

  const addBooking = (booking: Omit<Booking, "id">) => {
    const newBooking: Booking = {
      ...booking,
      id: Math.random().toString(36).substr(2, 9),
    };
    setBookings((prev) => [...prev, newBooking]);
  };

  const updateBooking = (id: string, updates: Partial<Booking>) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, ...updates } : booking
      )
    );
  };

  const cancelBooking = (id: string) => {
    updateBooking(id, { status: "cancelled" });
  };

  const getBookingsByClient = (clientId: string) => {
    return bookings.filter((booking) => booking.clientId === clientId);
  };

  const getBookingsByStaff = (staffId: string) => {
    return bookings.filter((booking) => booking.staffId === staffId);
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        services: mockServices,
        staff: mockStaff,
        addBooking,
        updateBooking,
        cancelBooking,
        getBookingsByClient,
        getBookingsByStaff,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
