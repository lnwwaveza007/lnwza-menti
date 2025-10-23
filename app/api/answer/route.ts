import { NextResponse } from "next/server";
import { addAnswer } from "@/lib/store";

export async function POST(request: Request) {
    const body = await request.json().catch(() => ({}));
    try {
        const created = addAnswer(String(body.text ?? ""));
        return NextResponse.json(created, { status: 201 });
    } catch (err) {
        return NextResponse.json(
            { error: err instanceof Error ? err.message : "Invalid input" },
            { status: 400 }
        );
    }
}


