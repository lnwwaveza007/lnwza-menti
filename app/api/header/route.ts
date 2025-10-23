import { NextResponse } from "next/server";
import { getState, setQuestionHeader } from "@/lib/store";

export async function GET() {
    const { questionHeader } = getState();
    return NextResponse.json({ questionHeader });
}

export async function PUT(request: Request) {
    const body = await request.json().catch(() => ({}));
    try {
        setQuestionHeader(String(body.questionHeader ?? ""));
        return NextResponse.json({ ok: true });
    } catch (err) {
        return NextResponse.json(
            { error: err instanceof Error ? err.message : "Invalid input" },
            { status: 400 }
        );
    }
}


