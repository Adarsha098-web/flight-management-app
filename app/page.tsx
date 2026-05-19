"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

export default function Home() {
  const [flights, setFlights] = useState<any[]>([]);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");

  useEffect(() => {
    fetchFlights();
  }, []);

  async function fetchFlights() {
    let query = supabase
      .from("flights")
      .select("*");

    if (origin) {
      query = query.ilike("origin", `%${origin}%`);
    }

    if (destination) {
      query = query.ilike(
        "destination",
        `%${destination}%`
      );
    }

    const { data } = await query;

    setFlights(data || []);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8 text-center text-blue-600">
        Flight Management App
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <div className="grid md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Origin"
            value={origin}
            onChange={(e) =>
              setOrigin(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) =>
              setDestination(e.target.value)
            }
            className="border p-3 rounded-lg"
          />

          <button
            onClick={fetchFlights}
            className="bg-blue-600 text-white rounded-lg px-4 py-3"
          >
            Search Flights
          </button>

        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {flights.map((flight) => (
          <div
            key={flight.id}
            className="bg-white rounded-xl shadow-md p-6 border"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">
                {flight.flight_no}
              </h2>

              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                {flight.status}
              </span>
            </div>

            <p className="text-lg mb-2">
              {flight.origin} → {flight.destination}
            </p>

            <p className="text-gray-600">
              Aircraft: {flight.aircraft_type}
            </p>

            <p className="text-green-600 font-bold mt-4 text-xl">
              ₹ {flight.base_price}
            </p>

            <Link href={`/flight/${flight.id}`}>
              <button
                className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
              >
                Book Now
              </button>
            </Link>

          </div>
        ))}
      </div>
    </main>
  );
}