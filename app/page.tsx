"use client";
import { useEffect, useMemo, useState } from "react";

type Answer = { id: string; text: string; createdAt: number };
type AppState = { questionHeader: string; answers: (Answer & { reactions?: Record<string, number> })[] };

export default function Home() {
  const [state, setState] = useState<AppState | null>(null);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [cooldownMap, setCooldownMap] = useState<Record<string, number>>({});
  const clientId = useMemo(() => {
    if (typeof window === "undefined") return "";
    const k = "ydp_client_id";
    let v = localStorage.getItem(k);
    if (!v) {
      v = Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem(k, v);
    }
    return v;
  }, []);

  async function fetchState() {
    const res = await fetch("/api/state", { cache: "no-store" });
    setState(await res.json());
  }

  useEffect(() => {
    fetchState();
    const id = setInterval(fetchState, 3000);
    return () => clearInterval(id);
  }, []);

  async function submitAnswer(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      setText("");
      await fetchState();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold">
        {state?.questionHeader ?? "Loading..."}
      </h2>

      <form onSubmit={submitAnswer} className="flex gap-2 items-center">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your answer..."
          className="flex-1 rounded border border-black/10 dark:border-white/20 bg-transparent px-3 py-2"
        />
        <button
          type="submit"
          disabled={submitting || !text.trim()}
          className="rounded bg-black text-white px-4 py-2 disabled:opacity-50 dark:bg-white dark:text-black"
        >
          Submit
        </button>
      </form>

      <div className="mt-4">
        <h3 className="text-lg font-medium mb-2">Everyone's answers</h3>
        {!state?.answers?.length ? (
          <p className="text-sm text-zinc-500">No answers yet.</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {state.answers
              .slice()
              .reverse()
              .map((a) => (
                <div
                  key={a.id}
                  className="relative max-w-[320px] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm shadow-sm bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-100"
                  style={{ borderTopLeftRadius: 4 }}
                >
                  {a.text}
                  <div className="mt-2 flex items-center gap-1">
                    {[
                      "👍",
                      "🎉",
                      "❤️",
                      "😂",
                      "🤯",
                    ].map((emo) => (
                      <button
                        key={emo}
                        onClick={async () => {
                          const key = `${a.id}:${emo}`;
                          const now = Date.now();
                          const until = cooldownMap[key] ?? 0;
                          if (now < until) return;
                          setCooldownMap({ ...cooldownMap, [key]: now + 5000 });
                          await fetch("/api/react", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ answerId: a.id, emoji: emo, clientId }),
                          });
                          fetchState();
                        }}
                        className="rounded-full bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 px-2 py-1 disabled:opacity-50"
                        disabled={(cooldownMap[`${a.id}:${emo}`] ?? 0) > Date.now()}
                        title={`React ${emo}`}
                      >
                        {emo} <span className="opacity-70">{a.reactions?.[emo] ?? 0}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
