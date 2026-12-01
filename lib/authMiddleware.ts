import { NextRequest, NextResponse } from "next/server";

import { verifyToken } from "./auth";

export async function authMiddleware(req: NextRequest) {
    const authHeader = req.headers.get("authorization");

    if(!authHeader?.startsWith("Bearer")) {
        return NextResponse.json({
            msg : "Not logged in"
        }, 
            {status : 401}
        );
    }

    const token = authHeader.split(" ")[1];

    const payload = verifyToken(token);

    if(!payload) return NextResponse.json({
        msg : "Invalid or expired token"
    },
        {status: 401}
    );

    return payload;
}