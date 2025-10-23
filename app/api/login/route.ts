import { NextResponse } from "next/server";

const ADMIN_COOKIE = "ydp_admin";
const PASSWORD = process.env.ADMIN_PASSWORD;

export async function POST(request: Request) {
    const body = await request.json().catch(() => ({}));
    const password = String(body.password ?? "");
    if (!PASSWORD) {
        return NextResponse.json({ error: "Server misconfigured: ADMIN_PASSWORD is not set" }, { status: 500 });
    }
    if (password !== PASSWORD) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, "1", { httpOnly: true, sameSite: "lax", path: "/" });
    return res;
}


