import { connectDB } from "@/lib/mongodb";

export async function POST(request: Request) {
    try {
        const db = await connectDB();
        const schedules = db.collection("schedules");

        const body = await request.json();
        const bookingRef = body.bookingRef;

        const flight = await schedules.findOne({
            "bookings.bookingRef": bookingRef,
        });

        if (!flight) {
            return Response.json({
                success: false,
                message: "Booking not found",
            });
        }

        await schedules.updateOne(
            { "bookings.bookingRef": bookingRef },
            [
                {
                    $set: {
                        bookings: {
                            $filter: {
                                input: "$bookings",
                                as: "booking",
                                cond: {
                                    $ne: ["$$booking.bookingRef", bookingRef],
                                },
                            },
                        },
                    },
                },
            ]
        );

        return Response.json({
            success: true,
            message: "Booking cancelled successfully",
            bookingRef,
        });
    } catch (error) {
        return Response.json({
            success: false,
            error: String(error),
        });
    }
}