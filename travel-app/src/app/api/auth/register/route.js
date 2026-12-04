import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { setAuthCookie } from "@/lib/auth";
import User from "@/models/User";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!name || !email || !password) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters." },
      { status: 400 }
    );
  }

  await connectDB();
  const exists = await User.findOne({ email });
  if (exists) {
    return NextResponse.json({ error: "Email already registered." }, { status: 409 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  let user;
  try {
    user = await User.create({ name, email, password: hashedPassword });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ error: "Email already registered." }, { status: 409 });
    }
    throw error;
  }

  const response = NextResponse.json(
    { ok: true, role: user.role },
    { status: 201 }
  );
  return setAuthCookie(response, user._id.toString());
}