"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Editor from "@monaco-editor/react";
import { authFetch } from "@/lib/authFetch";

const TOPICS = [
  "Arrays",
  "Strings",
  "Hashing",
  "Two Pointers",
  "Sliding Window",
  "Stack",
  "Linked List",
  "Trees",
  "Graphs",
  "Binary Search",
  "Dynamic Programming",
  "Greedy",
];

const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

const LANGUAGES = {
  python: { label: "Python", monaco: "python" },
  javascript: { label: "JavaScript", monaco: "javascript" },
  java: { label: "Java", monaco: "java" },
  cpp: { label: "C++", monaco: "cpp" },
} as const;
type Lang = keyof typeof LANGUAGES;

const STARTERS: Record<Lang, string> = {
  python: `import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    # write your solution here\n\nmain()\n`,
  javascript: `const data = require("fs").readFileSync(0, "utf8").trim().split(/\\s+/);\n\n// write your solution here\n`,
  java: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // write your solution here\n    }\n}\n`,
  cpp: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // write your solution here\n    return 0;\n}\n`,
};


type Problem = {
  title: string;
  description?: string; // older route versions return this name
  constraints: string;
  testCases: { input: string; output: string }[];
  referenceSolution : string,
  optimalBigO : string
};

const heading = "font-[family-name:var(--font-display)] tracking-tight";
const mono = "font-[family-name:var(--font-mono)]";

export default function Workspace() {
  const [topics, setTopics] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [lang, setLang] = useState<Lang>("python");
  const [code, setCode] = useState<Record<Lang, string>>({ ...STARTERS });

  const router = useRouter();


  useEffect(() => {
    //check if it is authenticated user
    const token = localStorage.getItem("token");
    if(!token) {
        router.push("/");
        return;
    }
  }, [])

  function toggleTopic(topic: string) {
    setTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((t) => t !== topic)
        : prev.length < 3
        ? [...prev, topic]
        : prev
    );
  }

  async function generate() {
    setError("");
    setLoading(true);

    try {
      const res = await authFetch("/api/v1/generateProblem", {
        method: "POST",
        body: JSON.stringify({ difficulty, topics }),
      });


      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.msg ?? "Could not generate a problem. Try again.");
        return;
      }

      setProblem(data.output);
      setCode({ ...STARTERS });
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  const statement = problem?.description ?? "";

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top bar: pickers */}
      <header className="border-b border-[#DDE3EE] bg-white">
        <div className="mx-auto max-w-[1400px] px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className={`${heading} text-lg font-semibold`}>DSA Simulator</h1>
          </div>

          <fieldset className="mt-4">
            <legend className="text-sm font-medium">
              Topics <span className="font-normal text-[#3D4B6B]">(pick up to 3)</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {TOPICS.map((t) => {
                const on = topics.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleTopic(t)}
                    className={`rounded-full border px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5BFF] ${
                      on
                        ? "border-[#2F5BFF] bg-[#2F5BFF] text-white"
                        : "border-[#B9C3D9] bg-white hover:bg-[#E4E9F2]"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-4 flex flex-wrap items-end gap-4">
            <fieldset>
              <legend className="text-sm font-medium">Difficulty</legend>
              <div className="mt-2 flex gap-1 rounded-md bg-[#E4E9F2] p-1 text-sm font-medium">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={difficulty === d}
                    onClick={() => setDifficulty(d)}
                    className={`rounded px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-[#2F5BFF] ${
                      difficulty === d ? "bg-white shadow-sm" : "text-[#3D4B6B]"
                    }`}
                  >
                    {d[0] + d.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </fieldset>

            <button
              type="button"
              onClick={generate}
              disabled={loading || topics.length === 0}
              className="rounded-md bg-[#2F5BFF] px-5 py-2.5 font-medium text-white hover:bg-[#2449d1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate problem"}
            </button>

            <div aria-live="polite" className="text-sm">
              {topics.length === 0 && !error && (
                <span className="text-[#3D4B6B]">Pick at least one topic to start.</span>
              )}
              {error && <span className="text-[#B3261E]">{error}</span>}
            </div>
          </div>
        </div>
      </header>

      {/* Split: problem | editor */}
      <main className="mx-auto grid w-full max-w-[1400px] flex-1 gap-4 p-4 sm:p-6 lg:grid-cols-2">
        {/* Problem panel */}
        <section
          aria-label="Problem"
          className="overflow-y-auto rounded-xl border border-[#DDE3EE] bg-white p-6 lg:max-h-[calc(100vh-14rem)]"
        >
          {!problem && !loading && (
            <div className="py-10 text-[#3D4B6B]">
              <p className={`${heading} text-xl font-semibold text-[#14213D]`}>No problem yet</p>
              <p className="mt-2 max-w-sm">
                Choose your topics and difficulty above, then select Generate problem.
              </p>
            </div>
          )}

          {loading && <p className="py-10 text-[#3D4B6B]">Generating your problem...</p>}

          {problem && !loading && (
            <article>
              <h2 className={`${heading} text-2xl font-semibold`}>{problem.title}</h2>
              <p className={`${mono} mt-1 text-xs text-[#3D4B6B]`}>
                {difficulty[0] + difficulty.slice(1).toLowerCase()} · {topics.join(", ")}
              </p>

              <p className="mt-5 whitespace-pre-wrap leading-relaxed">{statement}</p>

              <h3 className="mt-6 text-sm font-semibold">Constraints</h3>
              <p className={`${mono} mt-1 whitespace-pre-wrap text-sm text-[#3D4B6B]`}>
                {problem.constraints}
              </p>

              <h3 className="mt-6 text-sm font-semibold">Examples</h3>
              <div className="mt-2 space-y-3">
                {(problem?.testCases ?? []).slice(0, 2).map((tc, i) => (
                <div key={i} className="rounded-md bg-[#F3F5F9] p-3 text-sm">
                <p className="font-medium">Example {i + 1}</p>
                <p className={`${mono} mt-2 text-xs text-[#3D4B6B]`}>Input</p>
                <pre className={`${mono} whitespace-pre-wrap text-xs`}>{tc.input}</pre>
                <p className={`${mono} mt-2 text-xs text-[#3D4B6B]`}>Output</p>
                <pre className={`${mono} whitespace-pre-wrap text-xs`}>{tc.output}</pre>
            </div>
            ))}

              </div>
            </article>
          )}
        </section>

        {/* Editor panel */}
        <section aria-label="Code editor" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-sm font-medium">
              Language
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="rounded-md border border-[#B9C3D9] bg-white px-2 py-1.5 font-normal focus-visible:outline-2 focus-visible:outline-[#2F5BFF]"
              >
                {(Object.keys(LANGUAGES) as Lang[]).map((l) => (
                  <option key={l} value={l}>
                    {LANGUAGES[l].label}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex gap-2">
              <button
                type="button"
                disabled
                title="Code execution is added in Week 3"
                className="rounded-md border border-[#B9C3D9] px-4 py-2 text-sm font-medium opacity-50"
              >
                Run
              </button>
              <button
                type="button"
                disabled
                title="Code execution is added in Week 3"
                className="rounded-md bg-[#14213D] px-4 py-2 text-sm font-medium text-white opacity-50"
              >
                Submit
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#DDE3EE] bg-white">
            <Editor
              height="52vh"
              language={LANGUAGES[lang].monaco}
              value={code[lang]}
              onChange={(v) => setCode((prev) => ({ ...prev, [lang]: v ?? "" }))}
              theme="light"
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                automaticLayout: true,
                scrollBeyondLastLine: false,
                padding: { top: 12 },
              }}
            />
          </div>

          <div className="rounded-xl border border-[#DDE3EE] bg-white p-4 text-sm">
            <p className="font-medium">Output</p>
            <p className="mt-1 text-[#3D4B6B]">
              Test results will appear here once code execution is connected.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}