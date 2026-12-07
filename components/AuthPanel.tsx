"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Mode = "signup" | "login";

const inputClass =
  "mt-1 w-full rounded-md border border-[#B9C3D9] bg-white px-3 py-2.5 text-[#14213D] placeholder:text-[#8A96B0] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2F5BFF]";

export default function AuthPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signup");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  function switchMode(next: Mode) {
    setMode(next);
    setError("");
    setNotice("");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setNotice("");

    const body = Object.fromEntries(new FormData(e.currentTarget));

    if (String(body.password).length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        mode === "signup" ? "/api/v1/register" : "/api/v1/login", // change the login path here if yours differs
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(body),
        }
      );
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.msg ?? "Something went wrong. Try again.");
        return;
      }

      if (mode === "signup") {
        setMode("login");
        setNotice("Account created. Log in to continue.");
      } else {
        router.push("/dashboard");
      }
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl bg-white p-6 text-[#14213D] sm:p-8">
      <div className="flex gap-1 rounded-md bg-[#E4E9F2] p-1 text-sm font-medium">
        {(["signup", "login"] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => switchMode(m)}
            className={`flex-1 rounded px-3 py-2 focus-visible:outline-2 focus-visible:outline-[#2F5BFF] ${
              mode === m ? "bg-white shadow-sm" : "text-[#3D4B6B] hover:text-[#14213D]"
            }`}
          >
            {m === "signup" ? "Sign up" : "Log in"}
          </button>
        ))}
      </div>

      <form key={mode} onSubmit={onSubmit} className="mt-6 space-y-4">
        {mode === "signup" && (
          <div>
            <label htmlFor="username" className="text-sm font-medium">
              Username
            </label>
            <input
              id="username"
              name="username"
              required
              minLength={3}
              autoComplete="username"
              className={inputClass}
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            className={inputClass}
          />
          {mode === "signup" && (
            <p className="mt-1 text-xs text-[#3D4B6B]">Use at least 8 characters.</p>
          )}
        </div>

        <div aria-live="polite" className="min-h-5 text-sm">
          {error && <p className="text-[#B3261E]">{error}</p>}
          {notice && <p className="text-[#1E7A55]">{notice}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-[#2F5BFF] px-6 py-3 font-medium text-white hover:bg-[#2449d1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Please wait..." : mode === "signup" ? "Create account" : "Log in"}
        </button>
      </form>
    </div>
  );
}