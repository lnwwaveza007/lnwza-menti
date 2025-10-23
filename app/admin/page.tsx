"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [header, setHeader] = useState("");
  const [saving, setSaving] = useState(false);
  const [clearing, setClearing] = useState(false);

  async function loadHeader() {
    const res = await fetch("/api/header", { cache: "no-store" });
    const data = await res.json();
    setHeader(String(data.questionHeader || ""));
  }

  useEffect(() => {
    loadHeader();
  }, []);

  async function saveHeader(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch("/api/header", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionHeader: header }),
      });
    } finally {
      setSaving(false);
    }
  }

  async function clearAll() {
    if (!confirm("Clear all answers? This cannot be undone.")) return;
    setClearing(true);
    try {
      await fetch("/api/answers", { method: "DELETE" });
    } finally {
      setClearing(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-semibold">Back Office</h2>
      <div>
        <form
          action={async () => {
            await fetch("/api/logout", { method: "POST" });
            location.href = "/";
          }}
        >
          <button
            type="submit"
            className="rounded bg-zinc-800 text-white px-3 py-1 text-sm dark:bg-zinc-200 dark:text-black"
          >
            Logout
          </button>
        </form>
      </div>

      <section className="space-y-3">
        <h3 className="text-lg font-medium">Change question header</h3>
        <form onSubmit={saveHeader} className="flex gap-2 items-center">
          <input
            value={header}
            onChange={(e) => setHeader(e.target.value)}
            placeholder="Type question header..."
            className="flex-1 rounded border border-black/10 dark:border-white/20 bg-transparent px-3 py-2"
          />
          <button
            type="submit"
            disabled={saving || !header.trim()}
            className="rounded bg-black text-white px-4 py-2 disabled:opacity-50 dark:bg-white dark:text-black"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </form>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-medium">Answers</h3>
        <button
          onClick={clearAll}
          disabled={clearing}
          className="rounded bg-red-600 text-white px-4 py-2 disabled:opacity-50"
        >
          {clearing ? "Clearing..." : "Clear all answers"}
        </button>
      </section>
    </div>
  );
}


