import { connectDB } from "@/lib/mongodb";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ bookingRef: string }> }
) {
    try {
        const { bookingRef } = await params;

        const db = await connectDB();
        const schedules = db.collection("schedules");

        const flight = await schedules.findOne({
            "bookings.bookingRef": bookingRef,
        });

        if (!flight) {
            return Response.json({
                success: false,
                message: "Booking not found",
            });
        }

        const booking = flight.bookings.find(
            (b: { bookingRef: string }) => b.bookingRef === bookingRef
        );

        return Response.json({
            success: true,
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
        });
    } catch (error) {
        return Response.json({
            success: false,
            error: String(error),
        });
    }
}