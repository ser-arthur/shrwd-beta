import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
    const cookieStore = await cookies();

    // expire the session cookie
    cookieStore.set("shrwd_beta_access", "", {
        maxAge: 0,
        path: "/",
    });

    return NextResponse.json({ success: true });
}