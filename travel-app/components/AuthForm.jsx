"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const data = Object.fromEntries(new FormData(e.currentTarget));
      const res = await fetch(`/api/auth/${isSignup ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Something went wrong.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-[#6B5E51]/10 p-8">
      <h1 className="text-3xl font-bold text-[#6B5E51] mb-1">
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>
      <p className="text-[#78909C] mb-6">
        {isSignup ? "Save places and reserve quiet stays." : "Log in to see your reservations."}
      </p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {isSignup && (
          <input
            type="text"
            name="name"
            placeholder="Full name"
            autoComplete="name"
            required
            className="w-full border border-[#6B5E51]/20 rounded-lg px-4 py-3 text-[#6B5E51] outline-none"
          />
        )}
        <input
          type="email"
          name="email"
          placeholder="Email"
          autoComplete="email"
          required
          className="w-full border border-[#6B5E51]/20 rounded-lg px-4 py-3 text-[#6B5E51] outline-none"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          autoComplete={isSignup ? "new-password" : "current-password"}
          minLength={isSignup ? 8 : undefined}
          required
          className="w-full border border-[#6B5E51]/20 rounded-lg px-4 py-3 text-[#6B5E51] outline-none"
        />
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#81C784] text-[#F7F4EF] py-3 rounded-full font-medium"
        >
          {submitting ? "Please wait..." : isSignup ? "Sign up" : "Log in"}
        </button>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      </form>

      <p className="text-sm text-[#78909C] mt-5 text-center">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link href={isSignup ? "/login" : "/signup"} className="text-[#6B5E51] underline">
          {isSignup ? "Log in" : "Sign up"}
        </Link>
      </p>
    </div>
  );
}