import { connectDB } from "@/lib/mongodb";

type Booking = {
    bookingRef: string;
    passengerName: string;
    email: string;
    bookedAt: string;
};

export async function GET(request: Request) {
    try {
        const db = await connectDB();
        const schedules = db.collection("schedules");

        const { searchParams } = new URL(request.url);
        const passengerName = searchParams.get("name");

        if (!passengerName) {
            return Response.json({
                success: false,
                message: "Passenger name is required",
            });
        }

        const flights = await schedules
            .find({
                "bookings.passengerName": passengerName,
            })
            .toArray();

        const results = flights.map((flight) => {
            const bookings = flight.bookings as Booking[];

            const booking = bookings.find(
                (b) => b.passengerName === passengerName
            );

            return {
                booking,
                flight: {
                    flightNo: flight.flightNo,
                    origin: flight.origin,
                    destination: flight.destination,
                    departTime: flight.departTime,
                    arriveTime: flight.arriveTime,
                    aircraft: flight.aircraft,
                    price: flight.price,
                },
            };
        });

        return Response.json({
            success: true,
            count: results.length,
            results,
        });
    } catch (error) {
        return Response.json({
            success: false,
            error: String(error),
        });
    }
}