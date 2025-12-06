import { NextResponse } from "next/server";
import { verifyToken } from "./lib/auth";

export function proxy(req) {
    const method = req.method;

  
    if (method === "GET") {
        return NextResponse.next();
    }
    const cookieHeader = req.headers.get("cookie") || "";
    const user = verifyToken({ headers: { cookie: cookieHeader } });

    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    
    return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};