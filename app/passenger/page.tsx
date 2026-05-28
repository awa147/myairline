"use client";

import { useState } from "react";

type Result = {
    booking: {
        bookingRef: string;
        passengerName: string;
        email: string;
    };
    flight: {
        flightNo: string;
        origin: string;
        destination: string;
        departTime: string;
        arriveTime: string;
        aircraft: string;
        price: number;
    };
};

export default function PassengerPage() {
    const [name, setName] = useState("");
    const [results, setResults] = useState<Result[]>([]);

    async function searchPassenger() {
        const res = await fetch(
            "/api/passenger?name=" + name
        );

        const data = await res.json();

        setResults(data.results || []);
    }

    return (
        <main className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-8">

                <h1 className="text-4xl font-bold mb-6 text-blue-900">
                    Passenger Lookup
                </h1>

                <div className="flex gap-4 mb-8">

                    <input
                        type="text"
                        placeholder="Enter Passenger Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="flex-1 border p-3 rounded-lg"
                    />

                    <button
                        onClick={searchPassenger}
                        className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg"
                    >
                        Search
                    </button>

                </div>

                <div className="space-y-4">

                    {results.map((item) => (
                        <div
                            key={item.booking.bookingRef}
                            className="border rounded-xl p-5 bg-slate-50"
                        >

                            <h2 className="text-2xl font-bold mb-2">
                                {item.flight.flightNo}
                            </h2>

                            <p>
                                Passenger: {item.booking.passengerName}
                            </p>

                            <p>
                                Booking Ref: {item.booking.bookingRef}
                            </p>

                            <p>
                                {item.flight.origin} to {item.flight.destination}
                            </p>

                            <p>
                                Departure: {item.flight.departTime}
                            </p>

                            <p>
                                Arrival: {item.flight.arriveTime}
                            </p>

                            <p>
                                Aircraft: {item.flight.aircraft}
                            </p>

                            <p className="font-semibold text-blue-900">
                                Price: ${item.flight.price}
                            </p>

                        </div>
                    ))}

                </div>
            </div>
        </main>
    );
}