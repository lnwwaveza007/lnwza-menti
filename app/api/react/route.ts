import { NextResponse } from "next/server";
import { addReaction } from "@/lib/store";
import { checkAndUpdateCooldown, DEFAULT_REACT_COOLDOWN_MS } from "@/lib/cooldown";

export async function POST(request: Request) {
    const body = await request.json().catch(() => ({}));
    try {
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
        const clientId = String(body.clientId || ip || "anon");
        const answerId = String(body.answerId ?? "");
        const emoji = String(body.emoji ?? "");

        const key = `react:${clientId}:${answerId}:${emoji}`;
        const res = checkAndUpdateCooldown(key, Date.now(), DEFAULT_REACT_COOLDOWN_MS);
        if (!res.ok) {
            return NextResponse.json({ error: "Cooldown active", remainingMs: res.remainingMs }, { status: 429 });
        }

        const count = addReaction(answerId, emoji);
        return NextResponse.json({ count });
    } catch (err) {
        return NextResponse.json(
            { error: err instanceof Error ? err.message : "Invalid input" },
            { status: 400 }
        );
    }
}


