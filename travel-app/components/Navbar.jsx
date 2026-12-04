"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar({ dark = false }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoaded, setAuthLoaded] = useState(false);
  const [authError, setAuthError] = useState("");
  const text = dark ? "text-[#6B5E51]" : "text-[#F7F4EF]";

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const response = await fetch("/api/user", { cache: "no-store" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load account.");
        if (active) setUser(data.user);
      } catch {
        if (active) setAuthError("Unable to load account details.");
      } finally {
        if (active) setAuthLoaded(true);
      }
    }

    loadUser();
    return () => {
      active = false;
    };
  }, []);

  async function signOut() {
    setAuthError("");

    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("Unable to sign out.");
      setUser(null);
      closeMenu();
      router.push("/");
      router.refresh();
    } catch {
      setAuthError("Unable to sign out. Please try again.");
    }
  }

  return (
    <nav
      className={`${dark ? "relative" : "absolute top-0 left-0 right-0"} z-20 flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-8`}
    >
      <Link
        href="/"
        onClick={closeMenu}
        className={`${text} text-lg font-semibold`}
      >
        Tranquil
      </Link>

      <div className={`hidden items-center gap-6 text-sm md:flex ${text}`}>
        <Link href="/" className="transition-opacity hover:opacity-70">
          Home
        </Link>
        <Link href="/explore" className="transition-opacity hover:opacity-70">
          Explore
        </Link>
        <Link href="/journal" className="transition-opacity hover:opacity-70">
          Journal
        </Link>
        <Link href="/seasons/autumn">Seasons</Link>
        <Link href="/seasons/autumn">Autumn</Link>
        <Link href="/seasons/winter">Winter</Link>
        <Link href="/seasons/spring">Spring</Link>
        <Link href="/seasons/summer">Summer</Link>
      </div>

      {authLoaded && (
        <div className={`hidden items-center gap-3 text-sm md:flex ${text}`}>
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              {user.role === "admin" && (
                <Link
                  href="/admin/new"
                  className="rounded-full bg-[#81C784] px-4 py-2 text-[#F7F4EF]"
                >
                  Add destination
                </Link>
              )}
              <button type="button" onClick={signOut} className="underline">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/signup"
                className="transition-opacity hover:opacity-70"
              >
                Sign up
              </Link>
              <Link
                href="/login"
                className="rounded-full bg-[#6B5E51] px-4 py-2 text-[#F7F4EF] transition-colors hover:bg-[#574b40]"
              >
                Sign in
              </Link>
            </>
          )}
        </div>
      )}

      <button
        type="button"
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden ${dark ? "text-[#6B5E51]" : "text-[#F7F4EF]"}`}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-6 w-6"
          stroke="currentColor"
          strokeWidth="2"
        >
          {menuOpen ? (
            <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
          ) : (
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-4 right-4 top-full flex flex-col gap-1 rounded-2xl bg-[#F7F4EF] p-3 text-[#6B5E51] shadow-xl md:hidden"
        >
          <Link
            href="/"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-sm hover:bg-black/5"
          >
            Home
          </Link>
          <Link
            href="/explore"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-sm hover:bg-black/5"
          >
            Explore
          </Link>
          <Link
            href="/journal"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-sm hover:bg-black/5"
          >
            Journal
          </Link>
          <Link
            href="/seasons/autumn"
            onClick={closeMenu}
            className="rounded-xl px-4 py-3 text-sm hover:bg-black/5"
          >
            Seasons
          </Link>
          {user?.role === "admin" && (
            <Link
              href="/admin/new"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3 text-sm hover:bg-black/5"
            >
              Add destination
            </Link>
          )}
          {authLoaded && (
            user ? (
              <>
                <p className="px-4 py-2 text-sm">Signed in as {user.name}</p>
                <button
                  type="button"
                  onClick={signOut}
                  className="rounded-xl px-4 py-3 text-left text-sm hover:bg-black/5"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/signup"
                  onClick={closeMenu}
                  className="rounded-xl px-4 py-3 text-sm hover:bg-black/5"
                >
                  Sign up
                </Link>
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="mt-1 rounded-xl bg-[#6B5E51] px-4 py-3 text-center text-sm text-[#F7F4EF]"
                >
                  Sign in
                </Link>
              </>
            )
          )}
        </div>
      )}
      {authError && (
        <p role="alert" className="absolute right-4 top-full rounded-lg bg-white px-3 py-2 text-sm text-red-700 shadow">
          {authError}
        </p>
      )}
    </nav>
  );
}
