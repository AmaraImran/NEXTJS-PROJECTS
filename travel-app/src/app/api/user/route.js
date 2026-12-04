import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";

export async function GET() {
  const user = await getUser();
  return NextResponse.json(
    {
      user: user
        ? {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
          }
        : null,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}