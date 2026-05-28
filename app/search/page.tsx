"use client";

import { useState } from "react";

type Flight = {
    _id: string;
    flightNo: string;
    origin: string;
    destination: string;
    departTime: string;
    arriveTime: string;
    aircraft: string;
    price: number;
};

export default function SearchPage() {
    const [orig, setOrig] = useState("NZNE");
    const [dest, setDest] = useState("YSSY");
    const [flights, setFlights] = useState<Flight[]>([]);

    async function searchFlights() {
        const res = await fetch(
            "/api/schedules?orig=" + orig + "&dest=" + dest
        );

        const data = await res.json();

        setFlights(data.flights || []);
    }

    return (
        <main className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-8">

                <h1 className="text-4xl font-bold mb-6 text-blue-900">
                    Search Flights
                </h1>

                <div className="grid md:grid-cols-3 gap-4 mb-8">

                    <select
                        value={orig}
                        onChange={(e) => setOrig(e.target.value)}
                        className="border p-3 rounded-lg"
                    >
                        <option value="NZNE">Dairy Flat</option>
                        <option value="YSSY">Sydney</option>
                        <option value="NZRO">Rotorua</option>
                    </select>

                    <select
                        value={dest}
                        onChange={(e) => setDest(e.target.value)}
                        className="border p-3 rounded-lg"
                    >
                        <option value="YSSY">Sydney</option>
                        <option value="NZNE">Dairy Flat</option>
                        <option value="NZRO">Rotorua</option>
                    </select>

                    <button
                        onClick={searchFlights}
                        className="bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 p-3"
                    >
                        Search
                    </button>

                </div>

                <div className="space-y-4">

                    {flights.map((flight) => (
                        <div
                            key={flight._id}
                            className="border rounded-xl p-5 bg-slate-50"
                        >
                            <h2 className="text-2xl font-bold mb-2">
                                {flight.flightNo}
                            </h2>

                            <p>
                                {flight.origin} to {flight.destination}
                            </p>

                            <p>
                                Departure: {flight.departTime}
                            </p>

                            <p>
                                Arrival: {flight.arriveTime}
                            </p>

                            <p>
                                Aircraft: {flight.aircraft}
                            </p>

                            <p className="font-semibold text-blue-900">
                                Price: ${flight.price}
                            </p>
                            <a
                                href={`/book/${flight.flightNo}`}
                                className="inline-block mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
                            >
                                Book Flight
                            </a>
                        </div>
                    ))}

                </div>
            </div>
        </main>
    );
}