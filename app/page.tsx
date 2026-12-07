import Link from "next/link";

import AuthPanel from "@/components/AuthPanel"

const heading = "font-[family-name:var(--font-display)] tracking-tight";
const mono = "font-[family-name:var(--font-mono)]";

const tiers = [
  {
    title: "Check the edge case",
    text: "A question about your input or output. No code, no direction.",
  },
  {
    title: "Name the pattern",
    text: "A nudge toward the data structure or technique that fits the problem.",
  },
  {
    title: "Find the bug",
    text: "Points at the line that broke, using the exact test case that failed.",
  },
];

const features = [
  {
    title: "Problems are verified first",
    text: "Every generated problem has a reference solution that runs against its test cases before it reaches you. Broken problems get thrown away.",
  },
  {
    title: "See how your code scales",
    text: "Runtime and memory are recorded for each test, so you can compare your solution against the optimal complexity.",
  },
  {
    title: "Practice follows your mistakes",
    text: "Each failed submission is tagged, like an off-by-one or a missing base case. The next problem targets the topics you are weakest in.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className={`${heading} text-lg font-semibold`}>
          DSA Simulator
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="#get-started"
            className="rounded-md px-3 py-2 font-medium hover:bg-[#E4E9F2] focus-visible:outline-2 focus-visible:outline-[#2F5BFF]"
          >
            Log in
          </Link>
          <Link
            href="#get-started"
            className="rounded-md bg-[#14213D] px-4 py-2 font-medium text-white hover:bg-[#1f3159] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5BFF]"
          >
            Sign up
          </Link>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:pt-20">
          <div>
            <h1 className={`${heading} text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl`}>
              Practice problems that are checked before you see them.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#3D4B6B]">
              Pick a topic and a difficulty. The app generates a problem, runs a reference solution
              against every test case, and only then shows it to you. When you get stuck, hints
              unlock in three steps and never hand over the answer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="rounded-md bg-[#2F5BFF] px-6 py-3 font-medium text-white hover:bg-[#2449d1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
              >
                Create free account
              </Link>
              <Link
                href="/login"
                className="rounded-md border border-[#B9C3D9] px-6 py-3 font-medium hover:bg-[#E4E9F2] focus-visible:outline-2 focus-visible:outline-[#2F5BFF]"
              >
                Log in
              </Link>
            </div>
          </div>

          {/* Mock solve screen */}
          <div
            className="overflow-hidden rounded-xl border border-[#B9C3D9] bg-white shadow-[0_20px_50px_-24px_rgba(20,33,61,0.35)]"
            role="img"
            aria-label="Example of the solve screen: a Python solution that fails one test, with the first hint shown"
          >
            <div className="flex items-center justify-between border-b border-[#E1E6F0] px-4 py-2.5 text-sm">
              <span className="font-medium">Two Sum</span>
              <span className={`${mono} text-xs text-[#3D4B6B]`}>Python · Arrays · Easy</span>
            </div>

            <pre className={`${mono} overflow-x-auto bg-[#F8F9FC] p-4 text-[13px] leading-6`}>
{`def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [i, seen[target - n]]
        seen[n] = i`}
            </pre>

            <div className="border-t border-[#E1E6F0] px-4 py-3 text-sm">
              <p className="font-medium text-[#B3261E]">Wrong answer: 4 of 5 tests passed</p>
              <dl className={`${mono} mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs`}>
                <dt className="text-[#3D4B6B]">Input</dt>
                <dd>nums = [2, 7, 11, 15], target = 9</dd>
                <dt className="text-[#3D4B6B]">Expected</dt>
                <dd>[0, 1]</dd>
                <dt className="text-[#3D4B6B]">Got</dt>
                <dd>[1, 0]</dd>
              </dl>
            </div>

            <div className="border-t border-[#E1E6F0] bg-[#FFF8E6] px-4 py-3 text-sm">
              <p className="font-medium">Hint 1 of 3</p>
              <p className="mt-1 text-[#3D4B6B]">
                Re-read the output format. In what order should the two indices be returned?
              </p>
            </div>
          </div>
        </section>

        {/* Hint tiers: this one is a real sequence */}
        <section className="border-y border-[#DDE3EE] bg-white">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className={`${heading} max-w-xl text-3xl font-semibold`}>
              Three hints, always in the same order
            </h2>
            <p className="mt-3 max-w-xl text-[#3D4B6B]">
              You choose when to ask for the next one. Each hint gives away a little more than the
              last, and none of them contain the solution.
            </p>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {tiers.map((tier, i) => (
                <li key={tier.title} className="border-t-2 border-[#2F5BFF] pt-4">
                  <p className={`${mono} text-sm text-[#2F5BFF]`}>Hint {i + 1}</p>
                  <h3 className={`${heading} mt-1 text-xl font-semibold`}>{tier.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#3D4B6B]">{tier.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features: plain list, not cards */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="divide-y divide-[#DDE3EE] border-y border-[#DDE3EE]">
            {features.map((f) => (
              <div key={f.title} className="grid gap-2 py-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
                <h3 className={`${heading} text-2xl font-semibold`}>{f.title}</h3>
                <p className="max-w-xl leading-relaxed text-[#3D4B6B]">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="rounded-xl bg-[#14213D] px-8 py-12 text-white sm:px-12">
            <h2 className={`${heading} max-w-lg text-3xl font-semibold`}>
              Solve your first generated problem in a few minutes
            </h2>
            <Link
              href="/register"
              className="mt-6 inline-block rounded-md bg-white px-6 py-3 font-medium text-[#14213D] hover:bg-[#E4E9F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Create free account
            </Link>
          </div>
        </section>{/* Get started */}
        <section id="get-started" className="mx-auto max-w-6xl scroll-mt-6 px-6 pb-20">
            <div className="grid gap-10 rounded-xl bg-[#14213D] px-6 py-12 text-white sm:px-12 lg:grid-cols-[1fr_420px] lg:items-center">
            <div>
            <h2 className={`${heading} max-w-lg text-3xl font-semibold`}>
            Solve your first generated problem in a few minutes
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#C5CEE3]">
            Create an account, pick a topic and difficulty, and start solving. Your submissions and
            progress are saved to your account.
            </p>
            </div>
            <AuthPanel />
            </div>
        </section>
      </main>

      <footer className="border-t border-[#DDE3EE]">
        <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-[#3D4B6B]">
          DSA Simulator. Built with Next.js, Prisma, Judge0 and Gemini.
        </div>
      </footer>
    </div>
  );
}