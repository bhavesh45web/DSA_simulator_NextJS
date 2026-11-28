"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Code2,
  Brain,
  BarChart3,
  Zap,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

/* ---------- Auth card ---------- */
type Mode = "login" | "signup";

function AuthCard() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signup");
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function switchMode(next: Mode) {
    setMode(next);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`/api/v1/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      if (mode === "signup") switchMode("login");
      else router.push("/dashboard");
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-700 bg-gray-800/80 px-3 py-2.5 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  return (
    <div
      id="auth"
      className="w-full max-w-sm rounded-2xl border border-gray-800 bg-gray-900/80 p-6 shadow-2xl shadow-blue-900/20 backdrop-blur"
    >
      <h2 className="text-xl font-bold">
        {mode === "signup" ? "Create your account" : "Welcome back"}
      </h2>
      <p className="mb-5 mt-1 text-sm text-gray-400">
        {mode === "signup"
          ? "Start practicing in under a minute."
          : "Log in to continue practicing."}
      </p>

      <div className="mb-5 flex rounded-lg bg-gray-800 p-1">
        {(["signup", "login"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => switchMode(m)}
            className={`flex-1 rounded-md py-2 text-sm font-semibold transition ${
              mode === m ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            {m === "signup" ? "Sign up" : "Log in"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && (
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            className={inputClass}
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className={inputClass}
        />
        <input
          name="password"
          type="password"
          placeholder="Password (min 8 characters)"
          value={form.password}
          onChange={handleChange}
          required
          minLength={8}
          className={inputClass}
        />

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 py-2.5 font-semibold transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Please wait..." : mode === "signup" ? "Create account" : "Log in"}
        </button>
      </form>
    </div>
  );
}

/* ---------- Page data ---------- */
const stats = [
  { value: "10+", label: "DSA topics" },
  { value: "3", label: "Difficulty levels" },
  { value: "4", label: "Languages" },
  { value: "24/7", label: "AI feedback" },
];

const features = [
  { icon: Sparkles, title: "AI-generated problems", desc: "Pick topics and difficulty, and get a fresh problem every time. No more running out of questions." },
  { icon: Code2, title: "Solve in the browser", desc: "A full Monaco editor with a resizable split layout. Write, run and test without leaving the page." },
  { icon: Brain, title: "Instant AI feedback", desc: "Get hints and a review after every attempt, so you learn from mistakes instead of repeating them." },
  { icon: BarChart3, title: "Track your progress", desc: "See topic-wise stats and weak areas, and watch your submission history grow over time." },
  { icon: Zap, title: "Fast and focused", desc: "A clean, distraction-free interface built to keep you solving, not clicking around." },
  { icon: ShieldCheck, title: "Your data stays yours", desc: "Secure login with hashed passwords and httpOnly cookie sessions." },
];

const steps = [
  { n: "01", title: "Choose topics", desc: "Select one or many topics and a difficulty that fits you today." },
  { n: "02", title: "Solve the problem", desc: "Write your solution in the in-browser editor in your favorite language." },
  { n: "03", title: "Learn and improve", desc: "Review AI feedback, fix mistakes and level up your skills." },
];

const topics = [
  "Arrays", "Strings", "Linked List", "Stack & Queue", "Trees",
  "Graphs", "Recursion", "Dynamic Programming", "Sorting & Searching", "Hashing",
];

const faqs = [
  { q: "Is it free to use?", a: "Yes. Create an account and start generating problems right away." },
  { q: "Which languages can I use?", a: "JavaScript, Python, C++ and Java are supported in the editor." },
  { q: "How are the problems created?", a: "An AI model generates a new problem based on the topics and difficulty you pick." },
  { q: "Can I track my progress?", a: "Yes. Your submissions and topic-wise performance are saved to your account." },
];

/* ---------- FAQ item ---------- */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-4 text-left font-medium"
      >
        {q}
        <ChevronDown
          className={`h-5 w-5 text-gray-400 transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <p className="px-4 pb-4 text-sm text-gray-400">{a}</p>}
    </div>
  );
}

/* ---------- Page ---------- */
export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 border-b border-gray-900 bg-gray-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold">
            DSA<span className="text-blue-500">Simulator</span>
          </span>
          <div className="hidden gap-6 text-sm text-gray-400 sm:flex">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </div>
          <a
            href="#auth"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-500"
          >
            Get started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
              AI-powered DSA practice
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
              Practice DSA with{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                problems made for you
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-gray-400">
              Generate problems by topic and difficulty, solve them in a real
              code editor, and get instant AI feedback on every attempt.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-gray-400">
              {["No setup needed", "Runs in your browser", "Free to start"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-green-400">✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <AuthCard />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-900 bg-gray-900/40">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-blue-400">{s.value}</div>
              <div className="mt-1 text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Editor preview */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900 shadow-2xl shadow-blue-900/10">
          <div className="flex items-center gap-2 border-b border-gray-800 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <span className="ml-3 text-xs text-gray-500">two-sum.ts</span>
          </div>
          <pre className="overflow-x-auto p-5 text-sm leading-relaxed text-gray-300">
{`function twoSum(nums: number[], target: number) {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need)!, i];
    seen.set(nums[i], i);
  }
  return [];
}`}
          </pre>
          <div className="border-t border-gray-800 bg-gray-950 px-5 py-3 text-sm text-green-400">
            ✓ All test cases passed
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold">Everything you need to improve</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-gray-400">
          One place to generate, solve and learn.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-xl border border-gray-800 bg-gray-900 p-6 transition hover:-translate-y-1 hover:border-blue-500/50"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500/20">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold">How it works</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-xl border border-gray-800 bg-gray-900/60 p-6 text-center">
              <div className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-4xl font-extrabold text-transparent">
                {s.n}
              </div>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Topics */}
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Topics you can practice</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {topics.map((t) => (
            <span
              key={t}
              className="rounded-full border border-gray-700 bg-gray-900 px-4 py-2 text-sm text-gray-300 transition hover:border-blue-500 hover:text-white"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold">Frequently asked questions</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-10 text-center">
          <h2 className="text-3xl font-bold">Ready to level up your DSA?</h2>
          <p className="mt-3 text-blue-100">
            Create a free account and solve your first problem today.
          </p>
          <a
            href="#auth"
            className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-gray-900 hover:bg-gray-100"
          >
            Get started free
          </a>
        </div>
      </section>

      <footer className="border-t border-gray-900 py-8 text-center text-sm text-gray-500">
        © DSA Simulator. Built with Next.js.
      </footer>
    </main>
  );
}