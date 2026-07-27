import { db } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ code: string }> }
) {
    const { code } = await params;

    const shortLink = await db.shortLink.findUnique({ where: { code } });

    if (!shortLink) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // Fire-and-forget click increment so the redirect isn't delayed.
    db.shortLink
        .update({ where: { id: shortLink.id }, data: { clicks: { increment: 1 } } })
        .catch((error: unknown) => console.error("Failed to increment short link clicks:", error));

    return NextResponse.redirect(shortLink.targetUrl);
}
