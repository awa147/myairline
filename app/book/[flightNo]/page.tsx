"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

export default function BookPage() {
    const params = useParams();
    const flightNo = params.flightNo as string;

    const [passengerName, setPassengerName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    async function confirmBooking() {
        const res = await fetch("/api/bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                flightNo,
                passengerName,
                email,
            }),
        });

        const data = await res.json();

        if (data.success) {
            setMessage("Booking successful. Reference: " + data.bookingRef);
        } else {
            setMessage(data.message || "Booking failed.");
        }
    }

    return (
        <main className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-8">
                <h1 className="text-4xl font-bold mb-6 text-blue-900">
                    Book Flight
                </h1>

                <p className="text-xl mb-4">Flight Number: {flightNo}</p>

                <input
                    type="text"
                    placeholder="Passenger Name"
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border p-3 rounded-lg mb-6"
                />

                <button
                    onClick={confirmBooking}
                    className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg"
                >
                    Confirm Booking
                </button>

                {message && (
                    <p className="mt-6 text-lg font-semibold text-green-700">
                        {message}
                    </p>
                )}
            </div>
        </main>
    );
}