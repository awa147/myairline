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
    const [searched, setSearched] = useState(false);

    async function searchPassenger() {
        const res = await fetch("/api/passenger?name=" + name);
        const data = await res.json();

        setResults(data.results || []);
        setSearched(true);
    }

    return (
        <main
            className="min-h-screen bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://plus.unsplash.com/premium_photo-1679830513869-cd3648acb1db?q=80&w=654&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
            }}
        >
            <div className="min-h-screen bg-black/60 p-8">
                <div className="max-w-5xl mx-auto">
                    <a href="/" className="text-blue-200 hover:text-white">
                        Back to home
                    </a>

                    <div className="bg-white/95 rounded-3xl shadow-2xl mt-6 overflow-hidden">
                        <div className="bg-blue-900 text-white p-8">
                            <h1 className="text-5xl font-bold mb-4">Passenger Lookup</h1>
                            <p className="text-blue-100 text-lg">
                                Find all scheduled flights booked under a passenger name.
                            </p>
                        </div>

                        <div className="p-8">
                            <div className="flex flex-col gap-4 bg-slate-100 p-6 rounded-2xl">
                                <label className="font-semibold text-slate-700">
                                    Passenger Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Example: tian"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="border border-slate-300 p-4 rounded-xl bg-white"
                                />

                                <button
                                    onClick={searchPassenger}
                                    className="bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-semibold p-4"
                                >
                                    Search Passenger Bookings
                                </button>
                            </div>

                            <div className="mt-8 space-y-6">
                                {searched && results.length === 0 && (
                                    <p className="text-slate-700">
                                        No bookings were found for this passenger.
                                    </p>
                                )}

                                {results.map((item) => (
                                    <div
                                        key={item.booking.bookingRef}
                                        className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm"
                                    >
                                        <h2 className="text-3xl font-bold text-slate-900">
                                            {item.flight.flightNo}
                                        </h2>

                                        <p className="mt-3 text-slate-700">
                                            Passenger: {item.booking.passengerName}
                                        </p>

                                        <p className="text-slate-700">
                                            Booking Reference: {item.booking.bookingRef}
                                        </p>

                                        <p className="text-slate-700">
                                            Route: {item.flight.origin} to {item.flight.destination}
                                        </p>

                                        <p className="text-slate-600">
                                            Departure: {item.flight.departTime}
                                        </p>

                                        <p className="text-slate-600">
                                            Arrival: {item.flight.arriveTime}
                                        </p>

                                        <p className="text-slate-600">
                                            Aircraft: {item.flight.aircraft}
                                        </p>

                                        <p className="text-2xl font-bold text-blue-900 mt-3">
                                            Price: ${item.flight.price}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}