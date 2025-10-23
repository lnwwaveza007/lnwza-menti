import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_COOKIE = "ydp_admin";

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    if (pathname.startsWith("/admin")) {
        const isAuthed = request.cookies.get(ADMIN_COOKIE)?.value === "1";
        if (!isAuthed && !pathname.startsWith("/admin/login")) {
            const url = new URL("/admin/login", request.url);
            url.searchParams.set("next", pathname);
            return NextResponse.redirect(url);
        }
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};


