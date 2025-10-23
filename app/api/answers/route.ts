import { NextResponse } from "next/server";
import { clearAnswers } from "@/lib/store";

export async function DELETE() {
    clearAnswers();
    return NextResponse.json({ ok: true });
}


