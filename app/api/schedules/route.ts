import { connectDB } from "@/lib/mongodb";

export async function GET(request: Request) {
    try {
        const db = await connectDB();
        const schedules = db.collection("schedules");

        const { searchParams } = new URL(request.url);

        const orig = searchParams.get("orig");
        const dest = searchParams.get("dest");

        const query: any = {};

        if (orig) {
            query.origin = orig;
        }

        if (dest) {
            query.destination = dest;
        }

        const flights = await schedules.find(query).toArray();

        return Response.json({
            success: true,
            count: flights.length,
            flights,
        });
    } catch (error) {
        return Response.json({
            success: false,
            error: String(error),
        });
    }
}