"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function FlightDetails() {
  const seats = Array.from({ length: 30 });

  const [selectedSeat, setSelectedSeat] =
    useState<number | null>(null);

  async function confirmBooking() {
    if (!selectedSeat) {
      alert("Please select a seat");
      return;
    }

    const { data, error } = await supabase
      .from("bookings")
      .insert([
        {
          seat_number: selectedSeat,
        },
      ])
      .select();

    console.log(data);
    console.log(error);

    if (error) {
      alert("Booking failed");
      console.log(error.message);
    } else {
      alert(
        `Seat ${selectedSeat} booked successfully`
      );
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8">
        Select Your Seat
      </h1>

      <div className="grid grid-cols-6 gap-4 max-w-3xl">
        {seats.map((_, index) => (
          <button
            key={index}
            onClick={() =>
              setSelectedSeat(index + 1)
            }
            className={`border rounded-lg p-4 font-bold ${
              selectedSeat === index + 1
                ? "bg-blue-600 text-white"
                : "bg-white hover:bg-blue-100"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <button
        onClick={confirmBooking}
        className="mt-10 bg-green-600 text-white px-8 py-4 rounded-lg"
      >
        Confirm Booking
      </button>
    </main>
  );
}