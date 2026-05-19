"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  async function fetchBookings() {
    const { data } = await supabase
      .from("bookings")
      .select("*");

    setBookings(data || []);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8 text-blue-600">
        Booking History
      </h1>

      <div className="grid gap-4">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-2xl font-bold">
              Seat {booking.seat_number}
            </h2>

            <p className="text-gray-600">
              Flight ID: {booking.flight_id}
            </p>

            <p className="text-sm text-gray-500 mt-2">
              {booking.created_at}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}