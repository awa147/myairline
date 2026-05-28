"use client";

import { useState } from "react";

export default function ManagePage() {
    const [bookingRef, setBookingRef] = useState("");
    const [message, setMessage] = useState("");

    async function cancelBooking() {
        const res = await fetch("/api/cancel", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ bookingRef }),
        });

        const data = await res.json();

        if (data.success) {
            setMessage("Booking cancelled successfully.");
        } else {
            setMessage(data.message || "Cancellation failed.");
        }
    }

    return (
        <main className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-8">
                <h1 className="text-4xl font-bold mb-6 text-blue-900">
                    Manage Booking
                </h1>

                <input
                    type="text"
                    placeholder="Enter Booking Reference"
                    value={bookingRef}
                    onChange={(e) => setBookingRef(e.target.value)}
                    className="w-full border p-3 rounded-lg mb-6"
                />

                <button
                    onClick={cancelBooking}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
                >
                    Cancel Booking
                </button>

                {message && (
                    <p className="mt-6 text-lg font-semibold">
                        {message}
                    </p>
                )}
            </div>
        </main>
    );
}