import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Destination from "@/models/Destination";
import { getUser } from "@/lib/auth";
export async function GET() {
  await connectDB();
  const destinations = await Destination.find().sort({ createdAt: -1 });
  return NextResponse.json(destinations);
}

export async function POST(request) {
    const user = await getUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  await connectDB()
  
  const body = await request.json();
  const destination = await Destination.create(body);
  return NextResponse.json(destination, { status: 201 });
}