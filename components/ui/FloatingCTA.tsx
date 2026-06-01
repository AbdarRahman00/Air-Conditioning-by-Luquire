"use client";

import React from "react";
import { useBooking } from "../context/BookingContext";
import { Phone, Calendar } from "lucide-react";

export default function FloatingCTA() {
  const { openBooking } = useBooking();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-3 bg-white/80 backdrop-blur-md border-t border-slate-200 shadow-lg flex gap-3">
      {/* Click to Call */}
      <a
        href="tel:3342649666"
        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-primary text-white py-3 px-4 font-bold shadow-md hover:bg-primary-dark active:scale-[0.98] transition-all text-sm"
      >
        <Phone className="h-4 w-4" />
        <span>Call Now</span>
      </a>

      {/* Trigger Booking Modal */}
      <button
        onClick={openBooking}
        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-accent text-white py-3 px-4 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all text-sm"
      >
        <Calendar className="h-4 w-4" />
        <span>Book Service</span>
      </button>
    </div>
  );
}
