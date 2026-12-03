import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Destination from "@/models/Destination";

export async function GET(request, { params }) {
  const { id } = await params;
  await connectDB();
  try {
    const destination = await Destination.findById(id);
    if (!destination) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(destination);
  } catch {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
}