import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Destination from "@/models/Destination";
import { destinations } from "@/data/destinations";

export async function GET() {
  await connectDB();
  await Destination.deleteMany({});
  const docs = destinations.map(({ id, ...rest }) => rest);
  await Destination.insertMany(docs);
  return NextResponse.json({ inserted: docs.length });
}