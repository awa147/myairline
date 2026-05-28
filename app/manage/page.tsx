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
        <main
            className="min-h-screen bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://plus.unsplash.com/premium_photo-1679830513873-5f9163fcc04a?q=80&w=654&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
            }}
        >
            <div className="min-h-screen bg-black/60 p-8">
                <div className="max-w-3xl mx-auto">
                    <a href="/" className="text-blue-200 hover:text-white">
                        Back to home
                    </a>

                    <div className="bg-white/95 rounded-3xl shadow-2xl mt-6 overflow-hidden">
                        <div className="bg-blue-900 text-white p-8">
                            <h1 className="text-5xl font-bold mb-4">Manage Booking</h1>
                            <p className="text-blue-100 text-lg">
                                Cancel an existing booking using your booking reference.
                            </p>
                        </div>

                        <div className="p-8">
                            <div className="flex flex-col gap-4 bg-slate-100 p-6 rounded-2xl">
                                <label className="font-semibold text-slate-700">
                                    Booking Reference
                                </label>

                                <input
                                    type="text"
                                    placeholder="Example: BK509919"
                                    value={bookingRef}
                                    onChange={(e) => setBookingRef(e.target.value)}
                                    className="border border-slate-300 p-4 rounded-xl bg-white"
                                />

                                <button
                                    onClick={cancelBooking}
                                    className="bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold p-4"
                                >
                                    Cancel Booking
                                </button>
                            </div>

                            {message && (
                                <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-5">
                                    <p className="text-lg font-semibold text-slate-800">
                                        {message}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}