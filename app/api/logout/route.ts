import { NextResponse } from "next/server";

const ADMIN_COOKIE = "ydp_admin";

export async function POST() {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
    return res;
}


