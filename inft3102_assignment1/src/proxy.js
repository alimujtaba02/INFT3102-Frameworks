import { NextResponse } from "next/server";
import { verifyToken } from "./lib/auth";

export function proxy(req) {
    const {pathname} = req.nextUrl;
    const method = req.method;

    if (pathname === "/api/auth/login" || pathname === "/api/auth/logout") {
        return NextResponse.next();
    }
  
    if (method === "GET") {
        return NextResponse.next();
    }
    const cookieHeader = req.headers.get("cookie") || "";
    const user = verifyToken({ headers: { cookie: cookieHeader } });

    if (!user) {
        return NextResponse.json({ error: "User permissions do not allow this action" }, { status: 403 });
    }

    
    return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};