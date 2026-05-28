import { connectDB } from "@/lib/mongodb";

export async function POST(request: Request) {
    try {
        const db = await connectDB();
        const schedules: any = db.collection("schedules");

        const body = await request.json();

        const { flightNo, passengerName, email } = body;

        const flight = await schedules.findOne({ flightNo });

        if (!flight) {
            return Response.json({
                success: false,
                message: "Flight not found",
            });
        }

        if (flight.bookings.length >= flight.capacity) {
            return Response.json({
                success: false,
                message: "This flight is full",
            });
        }

        const bookingRef = "BK" + Math.floor(100000 + Math.random() * 900000);

        const booking = {
            bookingRef,
            passengerName,
            email,
            bookedAt: new Date().toISOString(),
        };

        await schedules.updateOne(
            { flightNo },
            { $push: { bookings: booking } }
        );

        return Response.json({
            success: true,
            bookingRef,
            flightNo,
            passengerName,
            email,
        });
    } catch (error) {
        return Response.json({
            success: false,
            error: String(error),
        });
    }
}