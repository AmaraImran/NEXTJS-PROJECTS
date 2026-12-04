import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "./mongodb";
import User from "@/models/User";

function getJwtSecret() {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET must be configured.");
  }

  return process.env.JWT_SECRET;
}

export function signToken(userId) {
  return jwt.sign({ id: userId }, getJwtSecret(), { expiresIn: "7d" });
}

export function setAuthCookie(response, userId) {
  response.cookies.set("token", signToken(userId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}

export async function getUser() {
  const token = (await cookies()).get("token")?.value;
  if (!token) return null;

  let payload;
  try {
    payload = jwt.verify(token, getJwtSecret());
  } catch {
    return null;
  }

  if (!payload || typeof payload !== "object" || typeof payload.id !== "string") {
    return null;
  }

  await connectDB();
  return User.findById(payload.id).select("-password").lean();
}