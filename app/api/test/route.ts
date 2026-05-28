import { connectDB } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await connectDB();

    await db.command({ ping: 1 });

    return Response.json({
      success: true,
      message: "MongoDB connected successfully",
    });
  } catch (error) {
    return Response.json({
      success: false,
      error: String(error),
    });
  }
}