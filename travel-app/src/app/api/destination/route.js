import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Destination from "@/models/Destination";

export async function GET() {
  await connectDB();
  const destinations = await Destination.find().sort({ createdAt: -1 });
  return NextResponse.json(destinations);
}

export async function POST(request) {
  await connectDB();
  const body = await request.json();
  const destination = await Destination.create(body);
  return NextResponse.json(destination, { status: 201 });
}