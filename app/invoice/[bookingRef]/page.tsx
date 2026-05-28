"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type InvoiceData = {
    booking: {
        bookingRef: string;
        passengerName: string;
        email: string;
        bookedAt: string;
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

export default function InvoicePage() {
    const params = useParams();
    const bookingRef = params.bookingRef as string;

    const [data, setData] = useState<InvoiceData | null>(null);

    useEffect(() => {
        async function loadInvoice() {
            const res = await fetch("/api/invoice/" + bookingRef);
            const json = await res.json();

            if (json.success) {
                setData({
                    booking: json.booking,
                    flight: json.flight,
                });
            }
        }

        loadInvoice();
    }, [bookingRef]);

    if (!data) {
        return <main className="p-8">Loading invoice...</main>;
    }

    return (
        <main className="min-h-screen bg-slate-100 p-8">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-8">
                <h1 className="text-4xl font-bold text-blue-900 mb-6">
                    Booking Invoice
                </h1>

                <p><strong>Booking Reference:</strong> {data.booking.bookingRef}</p>
                <p><strong>Passenger:</strong> {data.booking.passengerName}</p>
                <p><strong>Email:</strong> {data.booking.email}</p>

                <hr className="my-6" />

                <p><strong>Flight:</strong> {data.flight.flightNo}</p>
                <p><strong>Route:</strong> {data.flight.origin} to {data.flight.destination}</p>
                <p><strong>Departure:</strong> {data.flight.departTime}</p>
                <p><strong>Arrival:</strong> {data.flight.arriveTime}</p>
                <p><strong>Aircraft:</strong> {data.flight.aircraft}</p>
                <p className="text-2xl font-bold mt-4 text-blue-900">
                    Total: ${data.flight.price}
                </p>
            </div>
        </main>
    );
}