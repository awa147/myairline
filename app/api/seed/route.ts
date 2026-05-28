import { connectDB } from "@/lib/mongodb";

export async function GET() {
    const db = await connectDB();
    const schedules = db.collection("schedules");

    await schedules.deleteMany({});

    const flights = [
        {
            flightNo: "DF101",
            origin: "NZNE",
            destination: "YSSY",
            departTime: "2026-06-05T10:00:00+12:00",
            arriveTime: "2026-06-05T11:30:00+10:00",
            aircraft: "SyberJet SJ30i",
            capacity: 6,
            price: 1200,
            bookings: [],
        },
        {
            flightNo: "DF102",
            origin: "YSSY",
            destination: "NZNE",
            departTime: "2026-06-07T15:00:00+10:00",
            arriveTime: "2026-06-07T20:00:00+12:00",
            aircraft: "SyberJet SJ30i",
            capacity: 6,
            price: 1200,
            bookings: [],
        },
        {
            flightNo: "DF201",
            origin: "NZNE",
            destination: "NZRO",
            departTime: "2026-06-08T07:00:00+12:00",
            arriveTime: "2026-06-08T08:00:00+12:00",
            aircraft: "Cirrus SF50",
            capacity: 4,
            price: 300,
            bookings: [],
        },
    ];

    await schedules.insertMany(flights);

    return Response.json({
        success: true,
        message: "Seed data inserted",
        count: flights.length,
    });
}