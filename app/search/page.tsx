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
    const [searched, setSearched] = useState(false);

    async function searchFlights() {
        const res = await fetch("/api/schedules?orig=" + orig + "&dest=" + dest);

        const data = await res.json();

        setFlights(data.flights || []);
        setSearched(true);
    }

    return (
        <main
            className="min-h-screen bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1606768666853-403c90a981ad?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
            }}
        >
            <div className="min-h-screen bg-black/60 p-8">

                <div className="max-w-5xl mx-auto">

                    <a
                        href="/"
                        className="text-blue-200 hover:text-white"
                    >
                        Back to home
                    </a>

                    <div className="bg-white/95 rounded-3xl shadow-2xl mt-6 overflow-hidden">

                        <div className="bg-blue-900 text-white p-8">

                            <h1 className="text-5xl font-bold mb-4">
                                Search Flights
                            </h1>

                            <p className="text-blue-100 text-lg">
                                Find regional and international flights operated by Dairy Flat Airline.
                            </p>

                        </div>

                        <div className="p-8">

                            <div className="flex flex-col gap-4 bg-slate-100 p-6 rounded-2xl">

                                <select
                                    value={orig}
                                    onChange={(e) => setOrig(e.target.value)}
                                    className="border border-slate-300 p-4 rounded-xl bg-white"
                                >
                                    <option value="NZNE">Dairy Flat</option>
                                    <option value="YSSY">Sydney</option>
                                    <option value="NZRO">Rotorua</option>
                                    <option value="NZGB">Great Barrier Island</option>
                                </select>

                                <select
                                    value={dest}
                                    onChange={(e) => setDest(e.target.value)}
                                    className="border border-slate-300 p-4 rounded-xl bg-white"
                                >
                                    <option value="YSSY">Sydney</option>
                                    <option value="NZNE">Dairy Flat</option>
                                    <option value="NZRO">Rotorua</option>
                                    <option value="NZGB">Great Barrier Island</option>
                                </select>

                                <button
                                    onClick={searchFlights}
                                    className="bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-semibold p-4"
                                >
                                    Search Flights
                                </button>

                            </div>

                            <div className="mt-8 space-y-6">

                                {searched && flights.length === 0 && (
                                    <p className="text-slate-700">
                                        No flights found for this route.
                                    </p>
                                )}

                                {flights.map((flight) => (

                                    <div
                                        key={flight._id}
                                        className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm"
                                    >

                                        <div className="flex justify-between items-start flex-wrap gap-4">

                                            <div>

                                                <h2 className="text-3xl font-bold text-slate-900">
                                                    {flight.flightNo}
                                                </h2>

                                                <p className="mt-2 text-slate-700">
                                                    {flight.origin} to {flight.destination}
                                                </p>

                                                <p className="text-slate-600">
                                                    Departure: {flight.departTime}
                                                </p>

                                                <p className="text-slate-600">
                                                    Arrival: {flight.arriveTime}
                                                </p>

                                                <p className="text-slate-600">
                                                    Aircraft: {flight.aircraft}
                                                </p>

                                            </div>

                                            <div className="text-right">

                                                <p className="text-sm text-slate-500">
                                                    Price
                                                </p>

                                                <p className="text-4xl font-bold text-blue-900">
                                                    ${flight.price}
                                                </p>

                                            </div>

                                        </div>

                                        <a
                                            href={"/book/" + flight.flightNo}
                                            className="inline-block mt-6 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold"
                                        >
                                            Book this flight
                                        </a>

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